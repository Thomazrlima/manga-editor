# Game design: Red Pen

> Descreve o jogo como está na [prévia jogável](../../prototype/README.md) em 2026-12-29. Substitui a [primeira proposta](game-design-v1.md). Os números são uma primeira regulagem: ninguém além de quem construiu jogou com atenção suficiente para validá-los.

**Em uma frase:** você é o editor-chefe; três autores entregam capítulos com erros que saltam aos olhos, você resolve conversando, e o que for impresso passa a valer na história.

## 1. Pilares

1. **Entendido de uma olhada.** Sem texto explicativo. Toca no quadro, a conversa abre.
2. **O erro se vê.** Farol aceso quando a fala diz que apagou, faca segurada pela lâmina. Nada de conta de horário ou leitura de rodapé.
3. **Conversa, não formulário.** O autor comenta, responde, discorda e redesenha na sua frente.
4. **O jogo não entrega a resposta.** Sem contador de erros, sem marca de certo, sem pista. O resultado só aparece na banca.
5. **Publicado é cânone.** O que saiu impresso, certo ou errado, vale no capítulo seguinte.

## 2. Fluxo

Capa → **mesa** (um envelope por autor, em qualquer ordem) → **leitura** (da direita para a esquerda) → **conversa** sobre os quadros → **publicar** (com confirmação e carimbo) → **banca** (uma reação de leitor por vez, depois o veredito) → mesa.

Com os três publicados, abre a edição seguinte. A prévia tem **três edições**, e termina num balanço da temporada: o estado da revista e o que cada autor pensa de você.

### A nota da edição

Com os três capítulos publicados, a edição recebe uma nota de 0 a 10:

| Parcela | Peso |
|---|---|
| Tropeços pegos | de 1 (nenhum) a 9 (todos) |
| Acréscimos do editor | +0,5 por final ousado; +0,5 por elemento que combina com a série e −0,5 pelo que não combina (até ±1,5) |
| Mexidas ruins | −0,7 cada |
| Humor da banca | sorteio entre −0,5 e +0,5 |

Combinam: fantasma e desastre no *Farol*; monstro gigante, explosão e máquina no *Punho*; animal e fantasma na *Cozinha*. Nota **abaixo de 3** leva a revista à falência: quem deixa todos os tropeços passarem não chega à segunda edição.

A nota é a única medida da revista: não há mais pilha de exemplares. A tela mostra "de 10" e de onde cada ponto saiu.

### A pista

O botão de lupa aponta um quadro que ainda tem tropeço. Cada pista tira 0,3 da nota.

### O mural

Depois de publicar, os leitores comentam num mural no jeito de uma rede social clara (nome e interface próprios), cada comentário com o quadro de que fala, e o autor responde no fim.

### O que segue na história

O mural termina dizendo o que o próximo capítulo vai herdar, e ao abri-lo aparece "Por causa de você". O autor também muda de postura: **desconfiado** (mexeram no quadro de estilo ou passaram dois tropeços) ou **confiante** (capítulo esgotado), com outras falas.

### A capa

Antes de publicar o primeiro capítulo de cada edição, o editor escolhe qual série vai na capa. Os tropeços dela **contam em dobro** na nota. O autor da capa começa a edição seguinte com 1 de paciência a mais.

## 3. A conversa

Tocar num quadro manda o quadro ao autor, que diz o que quis fazer ali. O jogador pode:

- escolher uma **miniatura** (o quadro já alterado). Quadros do mesmo assunto oferecem as mesmas opções, para a lista não denunciar o erro;
- perguntar **Por quê?** ou dizer **Gostei**, sem custo;
- **escrever**. O pedido é lido por palavras-chave (sem IA). "Não apaga" não apaga. Pedidos como monstro, gato ou fantasma viram elementos no desenho. Pergunta ou reclamação pede confirmação; o que não é entendido o autor diz que não entendeu e lista o que dá para fazer, sem escrever nada no quadro;
- **desfazer**.

### Paciência

Cada autor tem **3** pontos por capítulo.

| Ação | Custo |
|---|---|
| Pedir algo que estraga um quadro certo | 1, já no aviso "tem certeza?" |
| Insistir contra o estilo do autor | 1 |
| Acrescentar um elemento (monstro etc.) | 1 |
| Consertar, perguntar, elogiar, desfazer | 0 |

Sem paciência, o autor para de redesenhar: "vai como está".

## 4. O que há num capítulo

- **Erros de montagem** (3 por capítulo). Na edição 3 são de detalhe: uma cara que não combina com a fala, uma rachadura a menos, um par de hashi a mais. Cada um se resolve num quadro só. Alguns aceitam um **conserto ousado**: em vez de apagar o farol, fazer o personagem mentir.
- **Um quadro de estilo** (edição 1): parece erro, mas é de propósito. O autor defende; insistir publica um quadro pior.
- **Quadros certos**, que podem ser estragados.

## 5. Publicação

O mural mostra cada erro (consertado ou não), cada estrago e cada ideia publicada, na voz de um leitor. No topo vai o veredito do capítulo:

| Resultado | Condição |
|---|---|
| Esgotou | nenhum erro e nenhum estrago |
| Vendeu o de sempre | um tropeço |
| Encalhou | 2 ou mais erros, ou 2 ou mais estragos |

O veredito muda o humor do autor; quem mede a revista é a nota da edição (seção acima).

### O que cresce a cada edição

| Edição | Páginas nos capítulos novos | Ações novas |
|---|---|---|
| 1 | a estreia de cada série | as do quadro |
| 2 | 4 (4 tropeços por série) | chegar perto, espelhar |
| 3 | 5 (5 tropeços por série) | inclinar, preto e branco |

As ações novas são de gosto e não consertam tropeço; três ou mais quadros enfeitados num capítulo viram reclamação. A ordem das opções é embaralhada. Ao abrir um capítulo novo, "Anteriormente" mostra três quadros como saíram impressos. Enquanto o autor responde, o texto aparece aos poucos e a boca mexe.

## 6. Consequência entre edições

| O que aconteceu | Na edição seguinte |
|---|---|
| Um elemento pedido foi publicado | Continua na história, no quadro de abertura |
| Um erro saiu impresso | Vira fato: o Tetsu "raspou" a barba; o punho de vidro passa a ser de Tora; o visitante pede desculpa pela tigela |
| Conserto ousado | A trama segue por ele ("alguém mentiu") |
| O estilo do autor foi violado | Ele reclama e começa com 2 de paciência |
| O capítulo esgotou | Ele chega animado, com 1 de paciência a mais |

O erro que virou fato também muda o que é erro: se o Tetsu raspou, agora o errado é desenhá-lo de barba.

## 7. Autores

| Autor | Série | Gênero e traço | Como reage | Edição 1 | Edição 2 | Edição 3 |
|---|---|---|---|---|---|---|
| Ibuki Natsume | *O Farol de Sal* | Mistério costeiro; noite e sal | Explica pela culpa dos personagens; guarda mágoa | cap. 4, 29 quadros | cap. 5, 9 quadros | cap. 6, 9 quadros |
| Goro Asakawa | *Punho de Vidro* | Ação; traço anguloso, preto chapado, vermelho e vidro | Seco; defende o impacto | cap. 12, 17 quadros | cap. 13, 8 quadros | cap. 14, 9 quadros |
| Rin Tachibana e Saku Morioka | *Cozinha das Nove Luas* | Drama culinário; linha fina, cores quentes | Rin enumera; Saku desvia para comida | cap. 7, 14 quadros | cap. 8, 8 quadros | cap. 9, 9 quadros |

Nomes e mundo: [canon](canon.md) e [narrativa](narrative.md). Os capítulos jogáveis são os do código, não os casos da primeira proposta.

## 8. Apresentação

Identidade [Duas Tintas](../../README.md#identidade-visual-duas-tintas), com a cor de cada série nas telas. O mangá é **colorido**. Arte desenhada por código em SVG, a partir de peças; é provisória. No celular, o quadro em discussão fica grande sobre a conversa; no PC, a conversa fica ao lado da página dupla. Sons sintetizados (com mudo), vibração e animações curtas.

## 9. Fora do jogo por enquanto

Problemas de horário ou de narrativa longa, cartão de efeito, ficha da série, marcar duas pontas para provar, reunião com pauta e prazo em dias. Todos estavam na primeira proposta e saíram por deixarem o jogo difícil de entender.

## 10. O que falta testar

- Uma pessoa nova entende o que fazer sem ajuda?
- Os erros são achados, mas não de primeira em todos?
- O quadro de estilo parece escolha, e não pegadinha?
- A paciência pesa ou passa despercebida?
- O jogador percebe que a edição 2 responde ao que fez?
- Som, vibração e o gesto de voltar num Android real.

## 11. Próximas ideias, sem compromisso

Mais edições; autores que cobram decisões antigas; um segundo quadro como argumento para convencer o autor.
