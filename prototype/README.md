# Red Pen: prévia jogável

Você é o editor-chefe. Três autores, um capítulo cada: toque num quadro, converse com quem desenhou, publique e veja a reação na banca. Abra `index.html` num navegador (celular ou PC). As fontes vêm do Google Fonts; o resto funciona sem internet.

| Arquivo | O que tem |
|---|---|
| `motor.js` | Regras: opções, paciência, pedido escrito, publicação |
| `casos/` | Um arquivo por autor; o formato está em `casos/LEIA.md` |
| `arte.js`, `caso.js` | Arte por peças e texto de *O Farol de Sal* |
| `interprete.js` | Lê o [pedido digitado](../docs/design/pedido-livre.md) por dicionário |
| `jogo.js`, `estilo.css` | Telas, som e navegação |
| `teste.js`, `frases.json` | `node prototype/teste.js` |

## Regras da prévia

- Cada capítulo tem 3 erros de montagem e 1 quadro que parece erro, mas é de propósito.
- O jogo não conta os erros nem diz se você acertou antes de publicar.
- A autora tem 3 de paciência. Pedir algo que estraga um quadro custa 1; insistir contra o estilo dela também.
- A revista começa com 3 exemplares (de 0 a 5). Capítulo limpo sobe um; 2 ou mais tropeços descem um; em 0, fecha.

## O que difere do desenho atual

O [GDD](../docs/design/game-design.md) ainda descreve o jogo anterior (provas com duas pontas, cartões de efeito, reunião). Os capítulos de Goro e de Rin e Saku são propostas novas, diferentes dos casos B e C de lá. A arte é provisória e não há consequência de um capítulo para o outro.
