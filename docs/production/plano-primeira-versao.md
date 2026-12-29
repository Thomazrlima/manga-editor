# Plano da primeira versão jogável

Objetivo: chegar o mais rápido possível a algo que se jogue no navegador e responda a uma pergunta: **é divertido achar o problema, provar e discutir com o autor?** Este plano aguarda aprovação; nada foi implementado.

## Recorte

Um caso só, o Caso A (*O Farol de Sal*), cujo roteiro já está no [GDD](../design/game-design.md#8-caso-a-o-farol-de-sal). Cerca de 15 a 25 minutos de jogo `[HIPÓTESE]`.

| Entra | Fica para depois |
|---|---|
| Ler as 8 páginas e ampliar quadros | Casos B e C |
| Marcar, ligar duas pontas, escolher um dos 4 cartões | Edições seguintes e promessa a cumprir |
| Pauta de 3 linhas e conversa com Ibuki | Calendário completo, espelho da revista |
| Ouvir ou impor | Salvamento, controle, Steam Deck |
| Pedido digitado com dicionário pequeno (inclui kaiju) | Outros idiomas, som |
| Página alterada e reação de três leitores | Arte final |

## Técnica

Navegador, TypeScript, sem servidor. Textos e regras ficam em arquivos de dados, reaproveitáveis. É uma escolha para o protótipo: a [arquitetura](../technical/architecture.md) recomenda Godot para o jogo final, e essa decisão continua aberta. A arte é provisória, desenhada em SVG a partir dos wireframes.

## Etapas

| # | Etapa | O que é feito | Pronto quando |
|---|---|---|---|
| 1 | Ler | Base do projeto, mesa, 8 páginas, sentido da direita para a esquerda, zoom | Dá para ler o capítulo inteiro |
| 2 | Marcar e provar | Lápis vermelho, fio entre duas pontas, cartões, pauta | Os 3 problemas e as pistas falsas respondem certo |
| 3 | Reunião | Falas de Ibuki, propostas, imposição, confiança, dias | Os pacotes do GDD dão os mesmos totais, por teste automático |
| 4 | Pedido digitado | Dicionário, confirmação "você quis dizer?" com correção por um toque, esboço do kaiju | Confirmação funciona; o acerto em frases novas é medido (hoje cerca de 2/3 no [teste em script](../design/pedido-livre.md#teste-do-algoritmo), meta de 80%) |
| 5 | Na banca | Página alterada, rastro de leitura, cartas, resultado | Do começo ao fim sem travar |
| 6 | Testar com gente | Link privado, 5 pessoas, anotar o que fazem e digitam | Decisão: seguir, mudar ou parar |

Cada etapa termina com versão jogável, teste e commit. A ordem permite parar na etapa 3 e já testar o verbo central.

## Como decidir depois do teste

- **Seguir** (Casos B e C): pelo menos 4 de 5 pessoas resolvem um problema sem ajuda e dizem querer outro caso.
- **Mudar:** entendem, mas acham que é caça a erros.
- **Parar ou repensar:** não entendem o "provar" depois de duas tentativas de ajuste.

Cinco pessoas é uma amostra pequena: serve para achar falhas, não para provar demanda.
