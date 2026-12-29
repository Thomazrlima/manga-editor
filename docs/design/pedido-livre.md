# Pedido livre: o jogador escreve, o jogo entende

Pedido do responsável em 2026-12-29: além de escolher opções, o editor pode **digitar** o que quer ("você deveria desenhar um monstro gigante") e o jogo responde de acordo. Isto é proposta de design; nada foi implementado ou testado. Substitui a exclusão de "texto livre" do [GDD](game-design.md#12-mvp-e-ativos).

## Como aparece para o jogador

1. Ele marca e prova o problema, como sempre. O texto livre entra só no **pedir**.
2. Depois que o autor responde à prova, o bloco de recados abre: o jogador escreve ou segue para as saídas prontas.
3. O jogo devolve o que entendeu: "Um **kaiju** no quadro 3, **bem grande**. É isso?" O jogador confirma ou corrige.
4. O autor responde com a própria personalidade e, se aceitar, mostra um **esboço** com o monstro no quadro.

Digitar nunca é obrigatório: os cartões continuam, inclusive no Steam Deck e por leitor de tela.

[![O pedido digitado, o que a autora entendeu e a prévia com o kaiju](mockups/ux-10-pedido-escrito.png)](mockups/ux-10-pedido-escrito.svg)

A tela mostra uma **variante ainda não aprovada**, em que a ideia pode ser publicada (ver [decisão em aberto](#decisão-em-aberto-publicar-a-ideia)). Os três cartões, *fazer*, *o quê* e *onde*, servem para corrigir a leitura com um toque ou para montar o pedido sem teclado.

## Algoritmo

Sem IA generativa e sem internet, como pede a [base comum](canon.md). O jogo não inventa resposta: reconhece a intenção e escolhe conteúdo feito à mão.

```text
texto
 1. normalizar   minúsculas, sem acentos, sem pontuação
 2. reconhecer   expressões do dicionário, da mais longa para a mais curta
                 "monstro gigante", "kaiju", "bicho enorme" -> CRIATURA_COLOSSAL
 3. tolerar erro distância de edição 1 (2 em palavras longas): "gigamte" -> "gigante"
 4. preencher    ação (adicionar, tirar, aumentar, trocar), coisa,
                 modificador (grande, mais, menos), negação (não, sem, nada de)
                 alvo = o quadro já marcado
 5. decidir      nada reconhecido -> autor pede para explicar e mostra os cartões
                 mais de uma leitura -> autor pergunta qual das duas
                 uma leitura -> confirmar com o jogador
 6. responder    resposta do caso > resposta geral do autor para a coisa > recusa educada
```

Exemplo: "você deveria desenhar um monstro gigante" vira `ação=adicionar, coisa=CRIATURA_COLOSSAL, alvo=quadro marcado`.

## Três níveis de resposta

| Nível | Quando | O que o jogador recebe | Custo |
|---|---|---|---|
| 1. Do caso | A ideia faz sentido naquele problema | Página alterada e consequência escrita à mão | Alto, poucas |
| 2. Da coisa | Ideia reconhecida, mas fora do previsto | Esboço com o desenho da coisa sobre o quadro e a opinião do autor | Médio, reutilizável |
| 3. Não entendi | Fora do dicionário | Pergunta do autor e cartões | Baixo |

Goro e o kaiju: "Um monstro? No meio da piscina? ...Deixa eu rabiscar." Natsume: "Se aparece um monstro, ninguém mais pergunta quem apagou a luz."

Uma ideia fora do caso que o autor aceite ocupa o trabalho de 1 quadro, conforme o [GDD](game-design.md). O pedido livre **não dá ponto por si**. Só pontua quando coincide com uma solução prevista para o problema provado. Uma ideia aceita que atrapalha a história aparece no rastro de leitura e nas cartas.

## Decisão em aberto: publicar a ideia

A regra atual (D-11) é que uma ideia fora do previsto vira **só esboço**. A alternativa é deixar o kaiju chegar à revista:

| | Só esboço (atual) | Ideia publicada (variante) |
|---|---|---|
| O jogador vê | O rabisco do autor na reunião | O quadro impresso e a reação dos leitores |
| Custa no jogo | Nada | Uma linha da pauta e um dia de desenho; no máximo uma por edição |
| Vale | Nada | Não conserta problema. Se combina com a série, pode render eco +1 na edição seguinte; se quebra, −1 `[HIPÓTESE]` |
| Produção | Desenhos já previstos abaixo | Acabamento final e encaixe por quadro: mais horas, não orçadas |

A resposta continua sendo do autor. Na variante, Natsume só aceitaria adaptando: "Na névoa, coberto de sal. E ninguém na cena comenta."

## Teste do algoritmo

Um script descartável, fora do repositório, leu frases em português. Os números são da primeira vez em que viu cada frase; as regras foram corrigidas entre as rodadas.

| Rodada | Frases | Certas | Viraram pergunta | Entendidas errado |
|---|:--:|:--:|:--:|:--:|
| 1 | 34 | 21 | 5 | 8 |
| 2 | 36 | 24 | 4 | 8 |

- "Você deveria desenhar um monstro gigante" funciona, e também "moonstro gigamte", "kaijuu" e "um lagarto do tamanho de um prédio".
- **Cerca de dois terços de acerto, abaixo dos 80% exigidos.** Entender errado é comum, então a confirmação do passo 5 é indispensável. Vários erros da rodada 2 foram só de tamanho e se resolvem trocando um cartão.
- Regras que o teste pediu: vírgula, ponto e "mas" separam trechos, e a negação vale só no seu ("sem monstro, quero um tsunami"); comparação não é pedido ("o farol parece um monstro"); som parecido conta como erro de digitação ("jigante").
- Ainda falha com gíria: "um monstro de bom" virou pedido.

A mesma IA escreveu as regras e as frases, então isto não substitui o teste com jogadores.

## Limites

- O jogo reconhece um vocabulário finito. Ele não entende qualquer frase.
- O texto digitado não é repetido em falas, para não ecoar ofensas, e não sai do computador.
- Cada idioma precisa de dicionário e testes próprios.

## Alternativas

| Opção | A favor | Contra | Decisão |
|---|---|---|---|
| Dicionário e regras | Previsível, leve, testável, funciona offline | Entende só o que foi cadastrado | **Recomendada** |
| Modelo local de similaridade escolhendo entre respostas escritas | Aceita mais paráfrases | Maior, mais difícil de depurar | Avaliar se o teste mostrar muitas falhas |
| Modelo de linguagem gerando resposta ou desenho | Aceita quase tudo | Sem coerência garantida, custo, declaração na Steam, contraria a proposta | Rejeitada |

## Escopo e custo `[HIPÓTESE]`

MVP: 20 coisas desenháveis (kaiju, explosão, chuva, fogo, multidão, animal...), em 3 traços, a cerca de 2 h por desenho: **120 h de arte**, além de dicionário, respostas e testes. Essas horas **não estão** no [orçamento](../production/roadmap.md) atual.

## Teste antes de programar

No papel, uma pessoa faz o papel do jogo. Registrar tudo que os jogadores escrevem. Isso mostra se querem digitar e quais palavras usam.

- **Seguir** se a maioria quiser digitar de novo e o dicionário montado com essas frases acertar ao menos 80% das frases de um segundo grupo.
- **Cortar** se quase todos preferirem os cartões ou o acerto ficar abaixo de 60%.
