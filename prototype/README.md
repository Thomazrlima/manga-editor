# Red Pen: prévia jogável

Você é o editor-chefe. Três autores e cinco edições: toque num quadro, converse com quem desenhou, publique e veja a reação na banca. Abra `index.html` num navegador (celular ou PC). As fontes vêm do Google Fonts; o resto funciona sem internet.

| Arquivo | O que tem |
|---|---|
| `motor.js` | Regras: opções, paciência, pedido escrito, publicação |
| `casos/` | Um arquivo por autor; o formato está em `casos/LEIA.md` |
| `arte.js`, `caso.js` | Arte por peças e texto de *O Farol de Sal* |
| `interprete.js, semantica.js (lê o pedido; corpus.js testa as frases), boneco.js (bonecos por peças, usados na luta)` | Lê o [pedido digitado](../docs/design/pedido-livre.md) por dicionário |
| `jogo.js`, `estilo.css` | Telas, som e navegação |
| `teste.js`, `frases.json` | `node prototype/teste.js` |

## Regras da prévia

- A primeira partida começa com uma **prova de teste** de uma página (com "Pular"). Na estreia, os envelopes chegam um por vez: Cozinha, Punho, Farol.
- A página segue o dedo; arrastar para a direita avança, como no mangá. Teclas ← e → no PC.
- Na edição 1, cada capítulo tem 3 erros de montagem e 1 quadro que parece erro, mas é de propósito; as edições 2 a 5 têm 4, 5, 6 e 6 erros, sorteados pela semente salva com o jogo (`temporada.js`), e a partir da 3ª o número não é dito. As regras acumuladas e a bíblia de cada série (`regras.js`, `consulta.js`) ficam no botão de livro. Cada edição tem nota mínima maior; na primeira vez abaixo dela vem um aviso, na segunda a revista fecha.
- O jogo não diz se você acertou antes de publicar.
- A autora tem 3 de paciência, que só sai quando você insiste num aviso ou põe algo novo. O que for publicado muda o capítulo seguinte.
- A lupa dá pista em três degraus: a inquietação do autor (grátis), a página (−0,1) e o quadro (−0,3).
- Da edição 2 em diante há a aba de enquadrar e a capa (arrastar o envelope até a moldura), que conta em dobro.
- No fim de cada edição sai uma nota de 0 a 10. Abaixo de 3, a revista vai à falência.
- O pedido digitado aceita uma letra errada em palavras longas; "ajuda" lista o que o quadro permite.
- A música é gerada na hora, uma por série, e segue o botão de som.

As regras completas estão no [documento de design](../docs/design/game-design.md).

## Limites

A arte é provisória, as edições 2 a 5 são mais curtas que a primeira e falta testar num Android real.

## O que o autor entende

- Pergunta ou reclamação ("não era pra estar de noite?") vira uma confirmação antes de mexer.
- O que ele não entende, ele diz que não entendeu e lista o que dá para fazer. O texto digitado nunca vai para o quadro.
