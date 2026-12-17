# O que exatamente são as correções e otimizações?

Antes, vamos separar: as correções são feitas em cima, não da tradução, mas de bugs presentes no jogo. Isso, pois após o lançamento da DLC alguns problemas foram introduzidos na versão base.

As otimizações se concentram em balancear melhor os presets mais baixos além de algumas melhorias de eficiência gerais, sem contar as novas opções gráficas adicionadas. É **extremamente recomendável** habilitar se você tem um computador mais antigo ou simples.

> **Atenção:** Se você joga no **Alto** ou **Ultra** em 100% de resolução, o visual continua praticamente idêntico ao original. Sério, não muda nada para você.

> **Atenção 2:** Os benchmarks ainda estão bem prematuros embora os ganhos sejam evidentes. Já adianto que, em resolução nativa e presets abaixo do alto, você ganha aproximadamente **+11% a +16% de FPS** de graça.

## O que isso muda?

Tudo que é incluso se divide em quatro ramos:
- Correções de bugs do jogo original;
- Novas opções de vídeo (tela cheia sem bordas e escala de resolução 3D);
- Presets gráficos mais bem equilibrados (abaixo do alto);
- Pequenas otimizações de shaders, CPU, espelhos e luz;
- Leve redução do tamanho do .pck (~114 MB a menos).

## Correções de Bugs

Arruma problemas presentes no jogo base, alguns introduzidos antes ou depois da DLC.

### Problemas pré-DLC

- **Textos desalinhados no celular:** Você não estava ficando louco, sempre esteve desalinhado. E não, nunca foi da tradução (o inglês também foi vítima), mas por conta dos acentos isso foi intensificado. Agora foi corrigido!
- **Scroll bugado nas redes sociais:** Corrige aquele problema chato do mouse ficar prendendo o scroll. É difícil de explicar, mas confia em mim: você não quer passar por isso.

### Problemas pós-DLC

- **Nome do capítulo na tela de carregamento:** Restaura a exibição do título/número do capítulo ao trocar de um capítulo para o outro.
	- ([Antes da DLC](https://youtu.be/yHGLHQg_hM8?si=nTT7f8mmyXejWxhU&t=12700) | Depois: [1](https://youtu.be/cq5HHmuGidg?si=XTwGaEvAZxPNOyym&t=3072), [2](https://youtu.be/HnBi7gG6GwA?si=R6HH_LUofMJYnq-G&t=1363), [3](https://www.youtube.com/live/j-87becqEEE?si=bqajnVGqnDKn1nnQ&t=7040))
- **Desaparecimento dos emojis:** Sim, após a DLC eles sumiram. Foi consertado ainda em versões passadas através da tradução.
	- ([Antes da DLC](https://youtu.be/yHGLHQg_hM8?si=uSaakaEFZwWwps4h&t=26596) | Depois: [1](https://youtu.be/RE9SCmDWYgI?si=iwz7SNUOkgX8SoDB&t=7014), [2](https://youtu.be/xTWHaru-l58?si=nsct61Ss9OerlbQe&t=764), [3](https://youtu.be/VfnAykde5jU?si=AiEKJlMn6_u8NaLk&t=14715))
- **Minigame quebrado:** Não detalharei por questão de spoilers, mas deixava todo mundo confuso e agora está funcionando! Assista por sua conta e risco.
	- ([Antes da DLC](https://youtu.be/yHGLHQg_hM8?si=JV6JaYdTcZGHp9cb&t=62422) | Depois: [1](https://youtu.be/nL-9RUVitoE?si=v9YhJqtwjfhHB2nv&t=54785), [2](https://youtu.be/pbrnFcFVN6Q?si=BVwIkp6XPvxOnxqs&t=3745), [3](https://youtu.be/oX-MxOC9Pu8?si=h93Nrwdg9oWyo5A6&t=2268))

## E o resto?

É bastante coisa! Vou detalhar melhor todas as mudanças quando eu puder.

## Benchmarks

> Também vai ter... *em breve!*

Por enquanto só testes rápidos feitos com o meu próprio computador. Os testes foram feitos na cena "Partida de Xadrez" (1.7b), pois conta com efeitos mais pesados de iluminação.

Meu computador tem uma RTX 4060 (8GB de VRAM), Ryzen 7 5700X e 32GB (2x16GB) DDR4 de 3200MHz. Foi medido com o CapFrameX no Windows.

### Resolução nativa

| Preset                   | Jogo Padrão |  Otimizado  |  Ganho   |
| :----------------------- | :---------: | :---------: | :------: |
| Muito Baixo (FXAA) |   348 FPS   |   399 FPS   |   +15%   |
| Baixo (TAA)        |   311 FPS   |   360 FPS   |   +16%   |
| Médio (MSAA 2x)    |   211 FPS   |   234 FPS   |   +11%   |
| Alto (MSAA 2x)     |   171 FPS   |   172 FPS   |   +1%    |
| Ultra (MSAA 2x)    |   158 FPS   |   159 FPS   |   +1%    |

### Alterando a escala de resolução 3D

| Configuração         | Padrão (100%) | Com Escala 3D | Ganho |
| -------------------- | :-----------: | :-----------: | :---: |
| Baixo (FXAA, 85%)    |    311 FPS    |    412 FPS    | +32%  |
| Médio (MSAA 2x, 75%) |    211 FPS    |    357 FPS    | +70%  |
| Alto (MSAA 2x, 85%)  |    171 FPS    |    220 FPS    | +29%  |
| Alto (MSAA 2x, 75%)  |    171 FPS    |    261 FPS    | +53%  |

### Visualização em gráfico

> "Não sei ler números..."

Não se preocupe, se delicie com os olhos, então! 🫡

```mermaid
xychart-beta
    title "Padrão (Verde) x Otimizado (Azul)"
    x-axis ["Muito Baixo", "Baixo", "Médio", "Médio 75%", "Alto", "Alto 85%", "Alto 75%"]
    y-axis "FPS Médio" 0 --> 450
    bar [399, 360, 234, 357, 172, 220, 261]
    bar [348, 311, 211, 211, 171, 171, 171]
```

Por enquanto, é isso. Se notar qualquer bug visual ou comportamento estranho, me avise, por favor!
