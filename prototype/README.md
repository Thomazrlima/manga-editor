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

- Na edição 1, cada capítulo tem 3 erros de montagem e 1 quadro que parece erro, mas é de propósito; nas edições 2 e 3, também 3 erros.
- O jogo não conta os erros nem diz se você acertou antes de publicar.
- O pedido digitado aceita uma letra errada em palavras longas; "ajuda" lista o que o quadro permite.
- A música é gerada na hora, uma por série, e segue o botão de som.
- No fim de cada edição sai uma nota de 0 a 10. Abaixo de 3, a revista vai à falência.
- Os tropeços da série escolhida para a capa contam em dobro na nota.
- A lupa dá uma pista (custa 0,3). Depois de publicar, os leitores comentam num mural, e o que saiu impresso volta no capítulo seguinte.
- A autora tem 3 de paciência. O que for publicado muda o capítulo seguinte.

As regras completas estão no [documento de design](../docs/design/game-design.md).

## Limites

A arte é provisória, as edições 2 e 3 são mais curtas que a primeira e falta testar num Android real.

## O que o autor entende

- Pergunta ou reclamação ("não era pra estar de noite?") vira uma confirmação antes de mexer.
- O que ele não entende, ele diz que não entendeu e lista o que dá para fazer. O texto digitado nunca vai para o quadro.
