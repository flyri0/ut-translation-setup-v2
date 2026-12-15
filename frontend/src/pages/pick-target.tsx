import { useEffect, useState } from "react"
import {
  FaChevronLeft,
  FaFileArrowDown,
  FaFolderOpen,
  FaFile,
} from "react-icons/fa6"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldGroup,
  FieldContent,
  FieldTitle,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  QuickFind,
  OpenFilePicker,
  CheckFreeSpace,
  SaveSettings,
} from "../../wailsjs/go/main/PickTargetService"
import { BrowserOpenURL } from "../../wailsjs/runtime"
import { toast } from "sonner"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Toaster } from "@/components/ui/sonner"
import { useLocation } from "wouter"

const DEBUG_DOCS_URL =
  "https://github.com/flyri0/ut-translation-setup-v2/blob/main/docs/DEBUG.md"
const FIXES_DOCS_URL =
  "https://github.com/flyri0/ut-translation-setup-v2/blob/main/docs/FIXES.md"

function formatSize(bytes: number): string {
  const gb = bytes / 1024 ** 3
  if (gb >= 1) {
    return `${gb.toFixed(1).replace(".", ",")} GB`
  }
  const mb = Math.ceil(bytes / 1024 ** 2)
  return `${mb} MB`
}

export default function PickTargetPage() {
  const [, navigate] = useLocation()
  const [targetPath, setTargetPath] = useState<string>("")
  const [isDemo, setIsDemo] = useState<boolean>(false)
  const [isBackupChecked, setIsBackupChecked] = useState<boolean>(false)
  const [isDebugChecked, setIsDebugChecked] = useState<boolean>(false)
  const [isFixesChecked, setIsFixesChecked] = useState<boolean>(false)
  const [canBackup, setCanBackup] = useState<boolean>(true)
  const [fileSizeBytes, setFileSizeBytes] = useState<number>(0)
  const [requiredInstallBytes, setRequiredInstallBytes] = useState<number>(0)
  const [requiredBackupBytes, setRequiredBackupBytes] = useState<number>(0)
  const [isSpaceDialogOpen, setIsSpaceDialogOpen] = useState<boolean>(false)
  const [isValid, setIsValid] = useState<boolean>(false)

  async function handleInstallButton() {
    await SaveSettings(
      targetPath,
      isDemo,
      isBackupChecked,
      isDebugChecked,
      isFixesChecked
    )
    navigate("/install")
  }

  async function handleSuccessfulValidation(
    path: string,
    autoFound: boolean,
    isDemo: boolean
  ) {
    setTargetPath(path)
    setIsDemo(isDemo)

    const space = await CheckFreeSpace(path)
    setFileSizeBytes(space.fileSizeBytes)
    setRequiredInstallBytes(space.requiredInstallBytes)
    setRequiredBackupBytes(space.requiredBackupBytes)
    setCanBackup(space.canBackup)

    if (!space.canBackup) {
      setIsBackupChecked(false)
    }

    if (!space.hasSpace) {
      setIsSpaceDialogOpen(true)
      setIsValid(false)
      setIsFixesChecked(false)
    } else {
      setIsValid(true)
      setIsFixesChecked(!isDemo)
      if (autoFound) {
        toast.success("Instalação encontrada", {
          id: "quick-find",
          description: isDemo
            ? "Versão demo do Until Then encontrada na Steam."
            : "Until Then encontrado na Steam.",
          position: "top-center",
        })
      }
    }
  }

  async function handleManualSelect() {
    try {
      const result = await OpenFilePicker()
      if (result.valid) {
        handleSuccessfulValidation(result.path, false, result.isDemo)
      } else if (result.error !== "not_selected") {
        toast.error("Arquivo inválido", {
          position: "top-center",
        })
      }
    } catch {
      // TODO: colocar log aqui
    }
  }

  async function handleRetrySpaceCheck() {
    const space = await CheckFreeSpace(targetPath)

    setFileSizeBytes(space.fileSizeBytes)
    setRequiredInstallBytes(space.requiredInstallBytes)
    setRequiredBackupBytes(space.requiredBackupBytes)
    setCanBackup(space.canBackup)

    if (!space.canBackup) {
      setIsBackupChecked(false)
    }

    if (space.hasSpace) {
      setIsSpaceDialogOpen(false)
      setIsValid(true)
      setIsFixesChecked(!isDemo)
    } else {
      toast.error("Ainda não há espaço suficiente disponivel.", {
        position: "top-center",
      })
    }
  }

  const handleCancelSpaceCheck = () => {
    setIsSpaceDialogOpen(false)
    setTargetPath("")
    setIsValid(false)
    setIsBackupChecked(false)
    setIsDebugChecked(false)
    setIsFixesChecked(false)
    setFileSizeBytes(0)
    setCanBackup(true)
  }

  useEffect(() => {
    const runQuickFind = async () => {
      try {
        const result = await QuickFind()
        if (result.valid) {
          handleSuccessfulValidation(result.path, true, result.isDemo)
        }
      } catch {
        // TODO: put log here
      }
    }

    runQuickFind()
  }, [])

  return (
    <>
      <Toaster />
      <Button
        variant="ghost"
        size="icon"
        onClick={() => navigate("/")}
        aria-label="Voltar"
        className="fixed top-4 left-4 text-muted-foreground hover:cursor-pointer hover:text-foreground"
      >
        <FaChevronLeft />
      </Button>
      <div className="mx-17 flex h-dvh flex-col justify-center pt-6 select-none">
        <FieldGroup>
          <Field>
            <FieldLabel className="mb-1 text-lg font-semibold">
              Configurar instalação
            </FieldLabel>
            <FieldDescription>
              Selecione o arquivo UntilThen.pck na pasta do jogo.
            </FieldDescription>
            <ButtonGroup>
              <InputGroup>
                <InputGroupAddon
                  align="inline-start"
                  className="pointer-events-none"
                >
                  <FaFile />
                </InputGroupAddon>
                <InputGroupInput
                  disabled
                  value={targetPath}
                  placeholder="Nenhum arquivo selecionado"
                  className="truncate"
                />
              </InputGroup>

              <Button
                className="hover:cursor-pointer"
                variant="outline"
                onClick={handleManualSelect}
              >
                <FaFolderOpen />
                Procurar...
              </Button>
            </ButtonGroup>

            <FieldDescription className="h-5">
              {isValid && (
                <span className="font-medium text-emerald-500">
                  Arquivo UntilThen.pck validado com sucesso!
                  {isDemo ? " Versão demo." : ""}
                </span>
              )}
            </FieldDescription>
          </Field>

          <div className="flex flex-col gap-3.5">
            <Field orientation="horizontal">
              <Checkbox
                checked={isBackupChecked}
                disabled={!isValid || !canBackup}
                onCheckedChange={(value: boolean) => setIsBackupChecked(value)}
              />
              <FieldContent>
                <FieldTitle className="flex items-center gap-2">
                  <span
                    className={
                      !isValid
                        ? "opacity-50"
                        : !canBackup
                          ? "line-through opacity-50"
                          : undefined
                    }
                  >
                    Criar cópia de segurança
                  </span>
                  {isValid && !canBackup ? (
                    <span className="text-xs font-normal text-muted-foreground">
                      (Requer {formatSize(requiredBackupBytes)} livres)
                    </span>
                  ) : (
                    fileSizeBytes > 0 && (
                      <span
                        className={`text-xs font-normal text-muted-foreground transition-opacity duration-100 ${
                          isBackupChecked ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        (ocupa {formatSize(fileSizeBytes)} adicionais)
                      </span>
                    )
                  )}
                </FieldTitle>
                <FieldDescription>
                  Guarda o arquivo original caso queira recuperar o idioma
                  padrão depois.
                </FieldDescription>
              </FieldContent>
            </Field>

            <Field orientation="horizontal">
              <Checkbox
                checked={isFixesChecked}
                disabled={!isValid || isDemo}
                onCheckedChange={(value: boolean) => setIsFixesChecked(value)}
              />
              <FieldContent>
                <FieldTitle className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => BrowserOpenURL(FIXES_DOCS_URL)}
                    className={`inline-flex items-center gap-1 hover:cursor-pointer hover:opacity-80 ${
                      !isValid || isDemo ? "opacity-50" : ""
                    }`}
                  >
                    <span
                      className={
                        isValid && isDemo
                          ? "line-through"
                          : "underline underline-offset-4"
                      }
                    >
                      Otimizar e corrigir bugs
                    </span>
                    <span className="text-xs">↗</span>
                  </button>
                  {isValid && isDemo && (
                    <span className="text-xs font-normal text-muted-foreground">
                      (Indisponível na versão demo)
                    </span>
                  )}
                </FieldTitle>
                <FieldDescription>
                  Corrige bugs, melhora o desempenho e traz novas opções
                  gráficas.
                </FieldDescription>
              </FieldContent>
            </Field>

            <Field orientation="horizontal">
              <Checkbox
                checked={isDebugChecked}
                disabled={!isValid}
                onCheckedChange={(value: boolean) => setIsDebugChecked(value)}
              />
              <FieldContent>
                <FieldTitle>
                  <button
                    type="button"
                    onClick={() => BrowserOpenURL(DEBUG_DOCS_URL)}
                    className={`inline-flex items-center gap-1 hover:cursor-pointer hover:opacity-80 ${
                      !isValid ? "opacity-50" : ""
                    }`}
                  >
                    <span className="underline underline-offset-4">
                      Ativar opções de debug
                    </span>
                    <span className="text-xs">↗</span>
                  </button>
                </FieldTitle>
                <FieldDescription>
                  Libera as ferramentas de desenvolvedor no jogo.
                </FieldDescription>
              </FieldContent>
            </Field>
          </div>
        </FieldGroup>

        <Button
          disabled={!isValid}
          onClick={handleInstallButton}
          size="lg"
          className="mt-7 w-full hover:cursor-pointer"
        >
          <FaFileArrowDown />
          Iniciar Instalação
        </Button>

        <AlertDialog
          open={isSpaceDialogOpen}
          onOpenChange={(open) => {
            if (!open) handleCancelSpaceCheck()
          }}
        >
          <AlertDialogContent onOverlayClick={handleCancelSpaceCheck}>
            <AlertDialogHeader>
              <AlertDialogTitle>Espaço em disco insuficiente</AlertDialogTitle>
              <AlertDialogDescription>
                O disco onde o jogo está instalado não tem os{" "}
                <strong>{formatSize(requiredInstallBytes)}</strong> livres
                necessários. Libere espaço nele e tente novamente.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <Button variant="outline" onClick={handleCancelSpaceCheck}>
                Cancelar
              </Button>
              <Button onClick={handleRetrySpaceCheck}>
                Tentar Novamente
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  )
}
