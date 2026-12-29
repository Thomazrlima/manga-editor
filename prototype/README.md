# Red Pen: prévia jogável

Caso A, *O Farol de Sal*, do começo ao fim. Abra `index.html` num navegador (celular ou PC). As fontes vêm do Google Fonts; o resto funciona sem internet.

| Arquivo | O que tem |
|---|---|
| `arte.js` | Motor de arte: monta personagens, cenários e objetos a partir de peças em SVG |
| `caso.js` | Quadros, falas, provas, saídas, leitores e contas do [GDD](../docs/design/game-design.md#8-caso-a-o-farol-de-sal) |
| `interprete.js` | Lê o [pedido digitado](../docs/design/pedido-livre.md) por dicionário |
| `jogo.js`, `estilo.css` | Telas |
| `teste.js`, `frases.json` | `node prototype/teste.js -v` |

## O que difere do desenho atual

- Uma ideia fora do previsto, como o kaiju, **é publicada**. A decisão D-11 dizia "só esboço"; a prévia testa a variante. Ela não soma nem tira ponto.
- Não há dias de desenho nem custo.
- A arte é provisória.

## Limite do interpretador

As frases de `frases.json` foram escritas por quem escreveu as regras, então o acerto nelas não mede o que um jogador vai digitar. O único teste com frases inéditas, em um script anterior, acertou 45 de 70.
