package main

import (
	"archive/zip"
	"bufio"
	"bytes"
	"context"
	_ "embed"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"time"

	wails "github.com/wailsapp/wails/v2/pkg/runtime"
)

//go:embed assets/translation_files.zip
var translationFilesZip []byte

type PckExplorerService struct {
	ctx   context.Context
	state *InstallerState
}

func NewPckExplorerService(state *InstallerState) *PckExplorerService {
	return &PckExplorerService{state: state}
}

func (s *PckExplorerService) startup(ctx context.Context) {
	s.ctx = ctx
	wails.LogInfo(s.ctx, "PckExplorerService Iniciado")
}

func (s *PckExplorerService) RunInstallation() {
	wails.LogInfo(s.ctx, "Solicitação de instalação recebida. Iniciando processo em background...")
	go s.startInstallProcess()
}

func (s *PckExplorerService) startInstallProcess() {
	targetPckPath, isDemo, makeBackup, enableDebug, enableFixes := s.state.GetState()
	wails.LogInfo(s.ctx, fmt.Sprintf("Parâmetros de instalação - Path: %s, Demo: %t, Backup: %t, Debug: %t, Fixes: %t", targetPckPath, isDemo, makeBackup, enableDebug, enableFixes))

	gameDir := filepath.Dir(targetPckPath)
	modifiedPckPath := filepath.Join(gameDir, "ModifiedPCK.pck")
	backupPckPath := filepath.Join(gameDir, "UntilThen.pck.bak")

	tempDir, err := os.MkdirTemp("", "untilthen_patcher_*")
	if err != nil {
		s.failAndLog(modifiedPckPath, fmt.Errorf("falha ao criar pasta temporária: %w", err))
		return
	}
	// Garante a limpeza do diretório temporário no final do processo
	defer func() {
		wails.LogInfo(s.ctx, fmt.Sprintf("Limpando diretório temporário: %s", tempDir))
		os.RemoveAll(tempDir)
	}()

	wails.LogInfo(s.ctx, fmt.Sprintf("Diretório temporário criado com sucesso em: %s", tempDir))

	wails.EventsEmit(s.ctx, "install_step", "Extraindo ferramentas de patch...")
	wails.LogInfo(s.ctx, "Iniciando extração do binário pckExplorerBinZip...")
	if err := s.unzipFromMemory(pckExplorerBinZip, tempDir, "", "", false); err != nil {
		s.failAndLog(modifiedPckPath, fmt.Errorf("erro ao extrair ferramentas: %w", err))
		return
	}

	binPath := filepath.Join(tempDir, pckBinName)
	wails.LogInfo(s.ctx, fmt.Sprintf("Caminho do binário definido: %s", binPath))

	if runtime.GOOS != "windows" {
		wails.LogInfo(s.ctx, "Sistema não-Windows detectado, aplicando permissões de execução (0755) ao binário.")
		os.Chmod(binPath, 0755)
	}

	wails.EventsEmit(s.ctx, "install_step", "Preparando arquivos de tradução...")
	translationFilesPath := filepath.Join(tempDir, "patch")

	if isDemo {
		wails.LogInfo(s.ctx, "Modo Demo: extraindo Capítulo 1 da tradução completa...")
		if err := s.unzipFromMemory(translationFilesZip, translationFilesPath, "full/assets/story/1/", "full/", false); err != nil {
			s.failAndLog(modifiedPckPath, fmt.Errorf("erro ao extrair diálogos do capítulo 1: %w", err))
			return
		}

		wails.LogInfo(s.ctx, "Modo Demo: extraindo arquivos específicos da demo...")
		if err := s.unzipFromMemory(translationFilesZip, translationFilesPath, "demo/", "demo/", false); err != nil {
			s.failAndLog(modifiedPckPath, fmt.Errorf("erro ao extrair arquivos da demo: %w", err))
			return
		}
	} else {
		wails.LogInfo(s.ctx, "Modo Completo: extraindo arquivos de tradução...")
		if err := s.unzipFromMemory(translationFilesZip, translationFilesPath, "full/", "full/", false); err != nil {
			s.failAndLog(modifiedPckPath, fmt.Errorf("erro ao extrair arquivos de tradução: %w", err))
			return
		}

		if enableFixes {
			wails.LogInfo(s.ctx, "Otimizações e correções habilitadas: extraindo arquivos de fixes...")
			if err := s.unzipFromMemory(translationFilesZip, translationFilesPath, "fixes/", "fixes/", true); err != nil {
				s.failAndLog(modifiedPckPath, fmt.Errorf("erro ao extrair correções e otimizações: %w", err))
				return
			}
		}
	}

	if enableDebug {
		wails.LogInfo(s.ctx, "Modo Debug habilitado: extraindo arquivos de debug...")
		if err := s.unzipFromMemory(translationFilesZip, translationFilesPath, "debug/", "debug/", false); err != nil {
			s.failAndLog(modifiedPckPath, fmt.Errorf("erro ao extrair arquivos de debug: %w", err))
			return
		}
	}

	wails.LogInfo(s.ctx, fmt.Sprintf("Arquivos de tradução prontos em: %s", translationFilesPath))

	wails.EventsEmit(s.ctx, "install_step", "Aplicando tradução (isso pode levar alguns instantes)...")

	wails.LogInfo(s.ctx, fmt.Sprintf("Iniciando comando: %s -pc %s %s %s 2.2.4.1", binPath, targetPckPath, translationFilesPath, modifiedPckPath))
	cmd := exec.CommandContext(s.ctx, binPath, "-pc", targetPckPath, translationFilesPath, modifiedPckPath, "2.2.4.1")

	// This prevents the console window from appearing on Windows
	cmd.SysProcAttr = getSysProcAttr()

	stdout, _ := cmd.StdoutPipe()
	stderr, _ := cmd.StderrPipe()

	if err := cmd.Start(); err != nil {
		s.failAndLog(modifiedPckPath, fmt.Errorf("falha ao iniciar processo de patch: %w", err))
		return
	}

	wails.LogInfo(s.ctx, "Processo de patch rodando. Aguardando conclusão...")
	go s.streamLogs(stdout, "install_log")
	go s.streamLogs(stderr, "install_log")

	if err := cmd.Wait(); err != nil {
		s.failAndLog(modifiedPckPath, fmt.Errorf("erro executando o patcher: %w", err))
		return
	}

	wails.LogInfo(s.ctx, "Processo de patch concluído com sucesso.")
	wails.EventsEmit(s.ctx, "install_step", "Finalizando instalação...")

	if makeBackup {
		wails.LogInfo(s.ctx, fmt.Sprintf("Realizando backup do PCK original para: %s", backupPckPath))
		os.Remove(backupPckPath) // Remove existing if any
		if err := os.Rename(targetPckPath, backupPckPath); err != nil {
			s.failAndLog(modifiedPckPath, fmt.Errorf("erro no backup: %w", err))
			return
		}
	} else {
		wails.LogInfo(s.ctx, "Backup desativado. Removendo arquivo PCK original...")
		os.Remove(targetPckPath)
	}

	wails.LogInfo(s.ctx, fmt.Sprintf("Renomeando PCK modificado de %s para %s", modifiedPckPath, targetPckPath))
	if err := os.Rename(modifiedPckPath, targetPckPath); err != nil {
		wails.LogError(s.ctx, fmt.Sprintf("Falha ao renomear PCK final: %v", err))
		if makeBackup {
			wails.LogInfo(s.ctx, "Tentando restaurar backup devido à falha de renomeação...")
			os.Rename(backupPckPath, targetPckPath)
		}
		s.failAndLog(modifiedPckPath, fmt.Errorf("erro ao renomear arquivo final: %w", err))
		return
	}

	wails.LogInfo(s.ctx, "Instalação finalizada com sucesso!")
	wails.EventsEmit(s.ctx, "install_success", "Sucesso!")
}

func (s *PckExplorerService) unzipFromMemory(data []byte, dest, filterPrefix, stripPrefix string, stripFirstSubdir bool) error {
	wails.LogInfo(s.ctx, fmt.Sprintf("Descompactando %d bytes para %s (filtro: %q)...", len(data), dest, filterPrefix))
	reader, err := zip.NewReader(bytes.NewReader(data), int64(len(data)))
	if err != nil {
		return err
	}

	createdDirs := make(map[string]bool)
	extracted := 0

	for _, f := range reader.File {
		normalizedName := strings.ReplaceAll(f.Name, "\\", "/")

		if filterPrefix != "" && !strings.HasPrefix(normalizedName, filterPrefix) {
			continue
		}

		if stripPrefix != "" {
			normalizedName = strings.TrimPrefix(normalizedName, stripPrefix)
		}

		if stripFirstSubdir {
			parts := strings.SplitN(normalizedName, "/", 2)
			if len(parts) < 2 {
				continue
			}
			normalizedName = parts[1]
		}

		if normalizedName == "" {
			continue
		}

		fpath := filepath.Join(dest, filepath.FromSlash(normalizedName))

		isDir := f.FileInfo().IsDir() || strings.HasSuffix(normalizedName, "/")

		if isDir {
			if !createdDirs[fpath] {
				if err := os.MkdirAll(fpath, os.ModePerm); err != nil {
					wails.LogError(s.ctx, fmt.Sprintf("Erro ao criar estrutura de diretório para %s: %v", fpath, err))
					return err
				}
				createdDirs[fpath] = true
			}
			continue
		}

		parentDir := filepath.Dir(fpath)
		if !createdDirs[parentDir] {
			if err := os.MkdirAll(parentDir, os.ModePerm); err != nil {
				wails.LogError(s.ctx, fmt.Sprintf("Erro ao criar diretório pai para o arquivo %s: %v", fpath, err))
				return err
			}
			createdDirs[parentDir] = true
		}

		outFile, err := os.OpenFile(fpath, os.O_WRONLY|os.O_CREATE|os.O_TRUNC, f.Mode())
		if err != nil {
			wails.LogError(s.ctx, fmt.Sprintf("Erro ao preparar arquivo %s para escrita: %v", fpath, err))
			return err
		}

		rc, err := f.Open()
		if err != nil {
			outFile.Close()
			wails.LogError(s.ctx, fmt.Sprintf("Erro ao ler arquivo do zip %s: %v", f.Name, err))
			return err
		}

		_, err = io.Copy(outFile, rc)
		outFile.Close()
		rc.Close()

		if err != nil {
			wails.LogError(s.ctx, fmt.Sprintf("Erro ao copiar os dados extraídos para %s: %v", fpath, err))
			return err
		}

		extracted++
	}

	wails.LogInfo(s.ctx, fmt.Sprintf("Descompactação de %d arquivos concluída.", extracted))
	return nil
}

func (s *PckExplorerService) failAndLog(modifiedPck string, err error) {
	wails.LogError(s.ctx, fmt.Sprintf("Falha Crítica na instalação: %v", err))
	wails.EventsEmit(s.ctx, "install_error", err.Error())

	if modifiedPck != "" {
		wails.LogInfo(s.ctx, fmt.Sprintf("Excluindo ModifiedPCK parcial gerado por conta da falha: %s", modifiedPck))
		os.Remove(modifiedPck)
	}

	wails.MessageDialog(s.ctx, wails.MessageDialogOptions{
		Type:    wails.ErrorDialog,
		Title:   "Erro durante a Instalação",
		Message: fmt.Sprintf("Um erro inesperado aconteceu durante a instalação\nUm arquivo de log foi criado em: %s", GetLogFilePath()),
	})
}

func (s *PckExplorerService) streamLogs(pipe io.ReadCloser, eventName string) {
	defer pipe.Close()
	scanner := bufio.NewScanner(pipe)

	var lastLine string
	var lastEmit time.Time

	for scanner.Scan() {
		lastLine = strings.ReplaceAll(scanner.Text(), "\x00", "")
		if time.Since(lastEmit) >= 100*time.Millisecond {
			wails.EventsEmit(s.ctx, eventName, lastLine)
			lastEmit = time.Now()
			lastLine = ""
		}
	}

	if lastLine != "" {
		wails.EventsEmit(s.ctx, eventName, lastLine)
	}
}
