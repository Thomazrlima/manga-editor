# Red Pen: prévia jogável

O capítulo de *O Farol de Sal* tem **3 erros de montagem**. Toque num quadro, converse com a autora para consertar, e publique. Abra `index.html` num navegador (celular ou PC). As fontes vêm do Google Fonts; o resto funciona sem internet.

| Arquivo | O que tem |
|---|---|
| `arte.js` | Motor de arte: monta personagens, cenários e objetos a partir de peças em SVG |
| `caso.js` | Quadros, falas, os três erros e os leitores |
| `interprete.js` | Lê o [pedido digitado](../docs/design/pedido-livre.md) por dicionário |
| `conversa.js` | As falas da autora e o que cada recado faz |
| `jogo.js`, `estilo.css` | Telas |
| `teste.js`, `frases.json` | `node prototype/teste.js` |

## A conversa

Tocar num quadro manda o quadro para a autora. O jogador escreve ou usa uma frase pronta, e ela responde com o quadro redesenhado. Se o pedido criar um erro novo, ela pergunta antes de fazer. No PC a conversa fica ao lado do mangá.

## O que se pode mudar num quadro

Janela (noite ou dia), farol (aceso ou apagado), barba, expressão, fala e elementos como o kaiju. Um recado que ela não entende como mudança fica preso no quadro em vermelho.

## O que difere do desenho atual

O [GDD](../docs/design/game-design.md) descreve provar um problema com duas pontas e um cartão de efeito, e uma reunião com pauta. A prévia **não faz isso**: cada erro está num quadro só, e tudo se resolve na conversa. As páginas são coloridas e a arte é provisória.

## Atalhos no PC

`←` `→` viram a página · `Enter` envia o recado.
