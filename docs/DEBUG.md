# O que são as opções de debug?

São ferramentas que os desenvolvedores criaram durante a criação do jogo, são quase cheats. Claro, não é destinado aos jogadores e elas ficam desativadas por padrão, mas dei um jeito e aqui estamos nós. 😜

Lembrando que, ao ativar, a única inclusão obrigatória é a dos atalhos -- basta não apertar. De resto, é tudo opcional, você usa o que quer.

> **Atenção:** Não é aconselhável ativar caso seja sua primeira vez jogando. Pode conter spoilers -- a depender da sua definição disso.

> **Atenção 2:** Alguns recursos podem estar faltando. Ainda estou testando e em breve trarei atualizações. Com o tempo devo ir melhorando.

## O que isso adiciona?

Muita coisa. Tchau!

Mentira, aqui está um resumo das funcionalidades:

- Liberar todas as cenas;
- Definir o ato atual;
- Console de debug;
- Modo de câmera livre;
- Acelerar/desacelerar jogo;
- Monitor de FPS/desempenho;
- Pular diálogos só que melhor.

Você também pode instalar na versão demo, mas algumas dessas funcionalidades são perdidas nela (ex: definir o ato atual, já que nem o primeiro ela tem).

## Dentro das Configurações

Só tem duas, ambas são prefixadas com "(Debug)" e estão na aba "Jogo".

- **(Debug) Liberar todas as cenas:** desbloqueia todas as cenas sem modificar o seu save, ao desativar o jogo volta a considerar o seu progresso atual.
- **(Debug) Definir ato:** te permite alternar entre um dos três atos do jogo. Ainda não testei, então faça por sua conta e risco. Só está disponível no jogo completo.

## Dentro do Jogo

### Atalhos

No momento em que você ativa as opções de debug eles já passam a funcionar. Nem todos são excludentes, nada te impede de usar dois simultaneamente.

#### Seguráveis

- **Shift** ou **P**: Avança balões de fala/pensamento;
- **7**: Desacelera o jogo em 0.2x;
- **8**: Desacelera o jogo em 0.5x;
- **9**: Acelera o jogo em 2.5x;
- **0**: Acelera o jogo em 25x.

#### Apertáveis

- **F9**: Abre ou fecha o console de debug;
- **F3**: Alterna o monitor de FPS / desempenho;
  - **1ª vez:** Mostra informações resumidas;
  - **2ª vez:** Mostra informações detalhadas;
  - **3ª vez:** Oculta o monitor.

### Câmera Livre (FreeCam)

Dada a quantidade de customização aqui, vai receber uma seção própria. É quase um modo foto, bem interessante!

Para usar, basta abrir uma cena jogável, abrir o **Console de Debug (F9)**, digitar `fc on` e `Enter`. Se quiser voltar ao modo normal, basta realizar o mesmo processo digitando `fc off` em vez disso.

#### Controles da Câmera

- **Botão Direito** + **Mouse**: gira a câmera;
- **Botão Direito** + **W/A/S/D**: se movimenta pelo cenário;
  - **Q** / **E**: sobe e desce, respectivamente;
  - **Shift / Alt**: mais rápido e mais devagar, respectivamente.
- **Botão do Meio** + **Mouse**: orbita em torno do lugar que você aponta;
- **Botão do Meio** + **Shift** + **Mouse**: arrasta a câmera verticalmente e horizontalmente;
- **Scroll do Mouse**: aproxima e afasta o zoom;
- **`.` (ponto do teclado)**: abre ou fecha o Menu da Câmera Livre.

#### Menu da Câmera Livre

Aqui você tem três abas: câmera, gráficos e prof. de campo. Uma breve descrição de cada uma:

**Câmera:**
- **Travar rotação:** impede a câmera de girar com o mouse;
- **Campo de visão:** mesma coisa do Minecraft, ajusta a abertura da lente;
- **Velocidades:**
  - **Vel. da câmera:** velocidade do "voo" em geral (com exceção do arrasto);
  - **Vel. de arrasto:** velocidade do arrasto (que usa o **Botão do Meio**, **Shift** e **Mouse**);
  - **Sens. do mouse:** sensibilidade do mouse ao fazer qualquer giro de câmera.
- **Alcance mín.:** distância mínima de renderização da câmera (objetos mais próximos que ele deixam de ser visíveis);
- **Alcance máx.:** distância máxima de renderização da câmera (objetos mais distantes que ele deixam de ser visíveis).

**Gráficos:**
- **Reflexos (SSR):** Ativa ou desativa os reflexos do jogo;
- **Oclusão (SSAO):** Ativa ou desativa a oclusão (sombras suaves);
- **Brilho:** Essa é fácil, né?
- **Intensidade do Brilho:** Ainda mais fácil.

**Profundidade de Campo:**
- **Desfoque:**
  - **Desfoque perto:** ativa o desfoque começando do primeiro plano;
  - **Desfoque fundo:** ativa o desfoque começando do fundo.
- **Distância:**
  - **Dist. perto:** define o ponto de corte, de frente para trás, começando do primeiro plano;
  - **Dist. fundo:** define o ponto de corte, de frente para trás, começando do fundo;
- **Suavização:**
  - **Suaviz. perto:** suavidade da transição entre a área nítida e borrada;
  - **Suaviz. fundo:** suavidade da transição entre a área nítida e... você já entendeu, né?
- **Intensidade:** grau de desfoque, é a única opção dessa aba que não está atrelada nem à perto, nem à longe, vale para ambas.

Agora, faça a sua arte! Deixe o Ridel orgulhoso. 🫡

### Comandos do Console

Como já mencionado, basta apertar **F9** para abrir. Já dentro, você pode usar:

- **Enter**: executar algum comando (se a linha estiver vazia ele fecha);
- **Ctrl** + **Enter**: quebra a linha;
- **Alt** + **↑/↓**: navega pelo histórico.

> "Beleza, mas comandos, que é bom, nada. E daí?"

Acalme-se, pequeno gafanhoto, agora as coisas vão começar a ficar interessantes.

#### Comandos gerais

- `fc on` / `fc off`: ativa ou desativa a Câmera Livre;
- `unlock_scenes` / `lock_scenes`: desbloqueia ou bloqueia todas as cenas;
  - `unlock_scene [key]` / `lock_scene [key]`: desbloqueia ou bloqueia uma cena específica a partir da chave dela;
    - exemplo: `unlock_scene 1.4`
  - Não foi testado, mas acredito que seja direto no seu save, cuidado.
- `clear` / `reset buffer`: limpa a tela e o histórico do console;
- `get config [prop]`: lê a configuração em questão;
- `set config [prop] [value]`: altera a configuração em questão.

#### Lista de `[prop]`'s

Inclusive, são bem úteis para o Modo de Câmera Livre. Para usar, você precisa alterar o valor dessas propriedades. Exemplo: `set config hide_npcs true`.

- `hide_ingame_ui`: oculta a interface do jogo;
- `hide_bubbles`: oculta os balões de diálogos/pensamento;
- `hide_phone`: oculta o celular;
- `hide_player`: oculta o personagem do jogador;
- `hide_story_characters`: oculta os personagens da história;
- `hide_npcs`: oculta os npc's;
- `hide_cursor`: oculta o cursor do mouse.

#### Comandos de cena

Todos esses começam com "**$**".

- `$ change_scene [key]`: pula direto para qualquer cena;
- `$ next_scene`: avança para a próxima cena;
- `$ go_to_main_menu`: volta para o menu principal;
- `$ quit_game`: especialmente útil se você acabou de terminar o primeiro ato.

---

As imagens e mais detalhes ainda existirão. Por enquanto, isso é tudo!

Agradeço pela atenção, caro internauta. Boa sorte em sua vida. 🫡
