# Pedido livre: o jogador escreve, o jogo entende

Pedido do responsável em 2026-12-29: além de escolher opções, o editor pode **digitar** o que quer ("você deveria desenhar um monstro gigante") e o jogo responde de acordo. Isto é proposta de design; nada foi implementado ou testado. Substitui a exclusão de "texto livre" do [GDD](game-design.md#12-mvp-e-ativos).

## Como aparece para o jogador

1. Ele marca e prova o problema, como sempre. O texto livre entra só no **pedir**.
2. Depois que o autor responde à prova, o bloco de recados abre: o jogador escreve ou segue para as saídas prontas.
3. O jogo devolve o que entendeu: "Um **kaiju** no quadro 3, **bem grande**. É isso?" O jogador confirma ou corrige.
4. O autor responde com a própria personalidade e, se aceitar, mostra um **esboço** com o monstro no quadro.

Digitar nunca é obrigatório: os cartões continuam, inclusive no Steam Deck e por leitor de tela.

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
