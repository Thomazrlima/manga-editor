# Red Pen: prévia jogável

Caso A, *O Farol de Sal*, do começo ao fim. Abra `index.html` num navegador (celular ou PC). As fontes vêm do Google Fonts; o resto funciona sem internet.

| Arquivo | O que tem |
|---|---|
| `arte.js` | Motor de arte: monta personagens, cenários e objetos a partir de peças em SVG |
| `caso.js` | Quadros, falas, os três erros de montagem, saídas e leitores |
| `interprete.js` | Lê o [pedido digitado](../docs/design/pedido-livre.md) por dicionário |
| `jogo.js`, `estilo.css` | Telas |
| `teste.js`, `frases.json` | `node prototype/teste.js -v` |

## O que difere do desenho atual

- Os problemas são **erros de montagem visíveis** (farol aceso quando a fala diz que apagou, barba que some, sol no meio da noite), no lugar dos problemas de horário e de narrativa do [GDD](../docs/design/game-design.md#8-caso-a-o-farol-de-sal). O cartão de efeito e a ficha da série saíram.

- Uma ideia fora do previsto, como o kaiju, **é publicada**. A decisão D-11 dizia "só esboço"; a prévia testa a variante. Ela não soma nem tira ponto.
- Não há dias de desenho nem custo.
- As páginas são **coloridas**, a pedido do responsável. A direção aprovada antes ([Duas Tintas](../docs/design/visual-direction.md)) previa páginas em índigo sobre papel; a interface continua seguindo essa identidade.
- Todas as páginas têm o mesmo formato (4:7).
- A arte continua provisória.

## Atalhos no PC

`←` `→` viram a página · `Z` amplia o quadro sob o ponteiro · `F` ficha · `P` pista · `R` avança (marcar, chamar a autora) · `Enter` abre o envelope.

## Limite do interpretador

As frases de `frases.json` foram escritas por quem escreveu as regras, então o acerto nelas não mede o que um jogador vai digitar. O único teste com frases inéditas, em um script anterior, acertou 45 de 70.
