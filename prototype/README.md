# Red Pen: prévia jogável

O capítulo de *O Farol de Sal* tem **3 erros de montagem**. Toque num quadro, conserte ali mesmo ou escreva sua anotação, e publique. Abra `index.html` num navegador (celular ou PC). As fontes vêm do Google Fonts; o resto funciona sem internet.

| Arquivo | O que tem |
|---|---|
| `arte.js` | Motor de arte: monta personagens, cenários e objetos a partir de peças em SVG |
| `caso.js` | Quadros, falas, os três erros e os leitores |
| `interprete.js` | Lê o [pedido digitado](../docs/design/pedido-livre.md) por dicionário |
| `jogo.js`, `estilo.css` | Telas |
| `teste.js`, `frases.json` | `node prototype/teste.js -v` |

## O que se pode mudar num quadro

Janela (noite ou dia), farol (aceso ou apagado), barba, expressão, fala e elementos como o kaiju. A anotação escrita muda o desenho quando é entendida; quando não é, fica presa no quadro em vermelho.

## O que difere do desenho atual

O [GDD](../docs/design/game-design.md) descreve provar um problema com duas pontas e um cartão de efeito, e conversar com a autora numa reunião. A prévia **não faz isso**: cada erro está num quadro só, e a edição é direta. As páginas são coloridas e a arte é provisória.

## Atalhos no PC

`←` `→` viram a página · `Esc` fecha o quadro.
