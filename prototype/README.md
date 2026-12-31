# Red Pen: prévia jogável

Você é o editor-chefe. Três autores, cinco edições e, depois delas, um plantão sem fim: toque num quadro, converse com quem desenhou, publique e veja a reação na banca. Abra `index.html` num navegador (celular ou PC). As fontes vêm do Google Fonts; o resto é local, sem servidor e sem IA rodando.

| Arquivo | O que tem |
|---|---|
| `motor.js` | Regras: opções, clima com o autor, pedido escrito, publicação, notas |
| `temporada.js` | Sorteia os erros das edições 2 em diante e as edições do plantão |
| `carreira.js` | Capítulo limpo e sequência, leitura por tipo de erro, carimbos e reabrir a edição falida |
| `regras.js`, `consulta.js` | Bilhete de cada edição, regras acumuladas, bíblia da série, nota mínima |
| `vendas.js` | Invenções como aposta: encaixe, sorte e exemplares |
| `vozes.js` | Falas de cada autor |
| `casos/` | Um arquivo por autor; o formato está em `casos/LEIA.md` |
| `arte.js`, `caso.js`, `boneco.js` | Desenho feito por código |
| `interprete.js`, `semantica.js` | Lê o [pedido digitado](../docs/design/pedido-livre.md) por dicionário |
| `jogo.js`, `estilo.css` | Telas e navegação |
| `som.js` | Efeitos sonoros sintetizados |
| `acesso.js` | Teclado, foco nas janelas e dicas do rato. Atalhos: setas viram a página, 1–9 escolhem a carta, P publica, R abre as regras, Esc fecha |
| `teste.js`, `corpus.js`, `frases.json` | `node prototype/teste.js` |

## Regras da prévia

- A primeira partida começa com uma **prova de teste** de uma página (com "Pular"). Na estreia, os envelopes chegam um por vez.
- A página segue o dedo; arrastar para a direita avança, como no mangá. Teclas ← e → no PC.
- Na edição 1, cada capítulo tem 3 erros. As edições 2 a 5 têm 4, 5, 6 e 6 por capítulo, sorteados pela semente salva com o jogo, e há alarmes falsos.
- O jogo não diz se você acertou antes de publicar. Depois, o resultado explica cada erro que passou.
- O autor faz o que você pede sem pedir confirmação; o clima com ele pesa na edição seguinte.
- Pedir uma invenção (monstro, bicho, fantasma, robô, onda, explosão) é uma aposta que mexe na nota e nas vendas.
- A lupa dá pista em três degraus: a inquietação do autor (grátis), a página (−0,1) e o quadro (−0,3).
- A nota mínima sobe de 3 a 5,5 na temporada e até 7,5 no plantão. Na primeira vez abaixo dela vem um aviso; na segunda, a revista fecha.
- O recorde de vendas fica guardado mesmo quando se recomeça.
- Na falência dá para reabrir a própria edição uma vez (erros sorteados de novo, o aviso continua valendo) ou recomeçar do zero.
- Capítulo limpo (tudo pego, nada estragado, nenhuma pista paga) conta para uma sequência: +2% nas vendas por capítulo, até 20%. A nota não muda.
- No fim de cada edição, a leitura por tipo de erro; no balanço, a temporada somada e os carimbos.

As regras completas estão no [documento de design](../docs/design/game-design.md).

## Limites

A arte é provisória, a dificuldade ainda não foi testada com jogadores e falta testar num Android real.

## O que o autor entende

- Um pedido ou uma reclamação clara ("não era pra estar de noite?", "ela não chora") é feito na hora; "desfaz" volta um passo.
- Num pedido vago ("arruma a faca"), ele pergunta como. O texto digitado nunca vai para o quadro.
