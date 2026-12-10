# 🇧🇷 Tradução PT-BR: Until Then

<img src="docs/utbr-icon.png" align="right" width="165" alt="Tradução PT-BR: Until Then" />

Instalador da tradução feita por fãs para *Until Then*, desenvolvida com carinho para que mais pessoas possam desfrutar desse jogo em nosso belíssimo português!

- **Download:** [Última versão (Releases)](https://github.com/flyri0/ut-translation-setup-v2/releases/latest)
- **Documentação:** [Bíblia de Tradução](https://app.notion.com/p/B-blia-de-Tradu-o-Until-Then-30d34b5540198077b691d65adaab9bf6) · [Opções de Debug](docs/DEBUG.md)
- **Comunidade & Suporte:** [Discord](https://discord.com/invite/6PHQvSDaHk) · [Tópico na Steam](https://steamcommunity.com/app/1574820/discussions/0/601896014188679619/) · [Guia na Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=3558134914)

<br clear="right"/>

## ⚙️ Sobre o Instalador

> "Por que um instalador? Eu sei passar arquivos de lá pra cá, não é tão difícil!"

Boa pergunta! Não é só por conveniência, embora também seja um atrativo. Acontece que jogos feitos na [**Godot Engine**](https://github.com/godotengine/godot) empacotam todos os seus recursos em um único arquivo `.pck`.

> "Ótimo! Me veja um desses `.pck`, então, por favor!"

Não tão rápido! Este arquivo pesa 3,24 GB... sozinho ele representa ~97,3% do tamanho do jogo. Em alguns lugares isso se chama pirataria e certamente não é a melhor saída. Por conta disso e mais um pouco que o instalador existe, ele automatiza o processo de aplicar **apenas os arquivos modificados** diretamente sobre o seu `.pck`, poupando a sua internet e meu réu primário.

Desenvolvido em **Go** com **Wails** e **React**, o instalador compila tudo em um único executável. Por baixo dos panos, ele:

1. Procura o `UntilThen.pck` nas pastas da Steam (ou manualmente, caso não encontre) e identifica se é versão completa ou a de demonstração;
2. Verifica se o disco em questão tem espaço livre suficiente (limpe esse disco!);
3. Checa se foi solicitado fazer backup do arquivo original e/ou ativar as [opções de debug](docs/DEBUG.md);
4. Extrai o [`Godot PCK Explorer`](https://github.com/DmitriySalnikov/GodotPCKExplorer) e todos os arquivos necessários em uma pasta temporária. Ocorre na seguinte ordem: `full` -> `demo` -> `debug`;
5. Gera um novo `.pck` substituindo os arquivos modificados;
6. Faz backup (se solicitado) e fica no lugar do `.pck` original. [Tipo isso](https://www.youtube.com/watch?v=0gU35Tgtlmg), com a diferença que dá certo.

## 🐧 Suporte para Linux (Dependências)

O instalador utiliza uma interface baseada em **WebView**. Embora a maioria das distribuições modernas já possua as bibliotecas necessárias, caso o instalador não abra ou apresente erros de "shared libraries" (como o `libwebkit2gtk-4.1.so.0`), instale a dependência correspondente à sua distro:

### **Ubuntu / Debian / Linux Mint**

```bash
sudo apt update && sudo apt install libwebkit2gtk-4.1-0
```

### **Fedora**

```bash
sudo dnf install webkit2gtk4.1
```

### **Arch Linux / Manjaro**

```bash
sudo pacman -S webkit2gtk-4.1
```

### **openSUSE (Tumbleweed / Leap)**

```bash
sudo zypper install libwebkit2gtk-4_1-0
```

## 🛠️ Como compilar
### Eu preciso?
Depende, você quer? Porque precisar, ninguém precisa. 

Caso só queira baixar e abrir bonitinho as [releases](https://github.com/flyri0/ut-translation-setup-v2/releases) são compiladas automaticamente via [Github Actions](https://github.com/flyri0/ut-translation-setup-v2/blob/main/.github/workflows/desktop-build.yaml). Mas fique à vontade para fazer por conta própria!

### Você vai precisar:
- [Go](https://go.dev/dl/) 1.25 ou superior;
- [Node.js](https://nodejs.org/) 22 ou superior;
- [Wails CLI v2](https://wails.io/docs/gettingstarted/installation):
  ```bash
  go install github.com/wailsapp/wails/v2/cmd/wails@latest
  ```
- **Linux (adicional para compilar):** `gcc`, `pkg-config`, `libgtk-3-dev` e `libwebkit2gtk-4.1-dev` (ou equivalentes da sua distro, veja aí).

### E agora?
Depois das dependências fica fácil:
```bash
git clone https://github.com/flyri0/ut-translation-setup-v2.git
cd ut-translation-setup-v2
wails build
```
O `wails build` compila e gera o executável dentro de `build/bin/` com o nome de `ut-translation-setup-v2.exe`.

## 🗑️ E se eu quiser apagar?

Descer é mais fácil que subir, né? Não se preocupe, você pode voltar ao idioma quando quiser. Tem duas alternativas:

1. **Usando o backup:** Abra a pasta do jogo (botão direito no jogo na Steam > Propriedades > Arquivos instalados > Explorar), exclua o arquivo `UntilThen.pck` e renomeie `UntilThen.pck.bak` para `UntilThen.pck`. Pronto!
2. **Pela Steam:** Clique com o botão direito no jogo (dentro de sua biblioteca) > Propriedades > Arquivos instalados > Verificar integridade dos arquivos. Ele vai começar a reinstalar o arquivo todo. 🫡

## 👥 Créditos

- **Bernardo Hoffmann (PitterG4)** — Direção do Projeto, Tradução, Revisão e Instalador
- **Gabriel Araújo (Percival)** — Tradução e Revisão
- **Cecília (Ceci)** — Tradução e Revisão
- **Eduarda Albuquerque (Yubi)** — Tradução e Revisão
- **Lucas Silva (Lucasxt)** — Tradução
- **Francisco Lyrio (flyri0)** — Desenvolvimento do Instalador

### 🤝 Agradecimentos Especiais

- **[Francisco Lyrio (flyri0)](https://github.com/flyri0)**: Esse cara é um herói!! Pegou a ideia do instalador inicial, reconstruiu em Python/PyQt e depois reconstruiu *de novo* em Go + Wails (qual será, né?).
- **[Dmitriy Salnikov](https://github.com/DmitriySalnikov)**: Um agradecimento gigantesco por criar o [Godot PCK Explorer](https://dmitriysalnikov.itch.io/godot-pck-explorer) e o [Inkcpp Localization Editor](https://dmitriysalnikov.itch.io/inkcpp-localization-editor). Sem eles, quase tudo utilizado aqui seria impossível -- ou insanamente difícil. Sério, você é incrível! `=^)`
- **[Artemiuiui (GameVerbal)](https://t.me/GameVerbal)**: Pela imensa ajuda com toda a parte técnica da interface do jogo, fornecendo o arquivo sem o qual seria impossível traduzir a UI.

*(Os créditos completos com maiores detalhes estão na [Bíblia de Tradução](https://app.notion.com/p/B-blia-de-Tradu-o-Until-Then-30d34b5540198077b691d65adaab9bf6)! Dê uma olhada.)*

## ⚖️ Aviso Legal

Este é um projeto **não oficial** feito por fãs e não possui fins lucrativos. Todos os direitos sobre o jogo *Until Then* pertencem aos seus respectivos desenvolvedores e editores. Por favor, apoie os criadores originais comprando o jogo oficial em sua plataforma de preferência.

## 🔐 Code signing policy

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

Consulte a política completa em [Code signing policy](docs/CODE_SIGNING_POLICY.md).
