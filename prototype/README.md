# Red Pen: prévia jogável

Você é o editor-chefe. Três autores e três edições: toque num quadro, converse com quem desenhou, publique e veja a reação na banca. Abra `index.html` num navegador (celular ou PC). As fontes vêm do Google Fonts; o resto funciona sem internet.

| Arquivo | O que tem |
|---|---|
| `motor.js` | Regras: opções, paciência, pedido escrito, publicação |
| `casos/` | Um arquivo por autor; o formato está em `casos/LEIA.md` |
| `arte.js`, `caso.js` | Arte por peças e texto de *O Farol de Sal* |
| `interprete.js` | Lê o [pedido digitado](../docs/design/pedido-livre.md) por dicionário |
| `jogo.js`, `estilo.css` | Telas, som e navegação |
| `teste.js`, `frases.json` | `node prototype/teste.js` |

## Regras da prévia

- Na edição 1, cada capítulo tem 3 erros de montagem e 1 quadro que parece erro, mas é de propósito; nas edições 2 e 3, 2 erros.
- O jogo não conta os erros nem diz se você acertou antes de publicar.
- A série escolhida para a capa vende ou encalha em dobro.
- A autora tem 3 de paciência. O que for publicado muda o capítulo seguinte.

As regras completas estão no [documento de design](../docs/design/game-design.md).

## Limites

A arte é provisória, as edições 2 e 3 são curtas e falta testar num Android real.
