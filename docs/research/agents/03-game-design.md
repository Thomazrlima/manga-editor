# Agente 3: game design e mecânicas

Relatório independente. Entregável: [game-design-v1.md](../../design/game-design-v1.md). Data: 2026-12-29.

## Método

1. Leitura de `PLAN.md`, `canon.md` e, ao final, `narrative.md`, para alinhar nomes.
2. Buscas sobre jogos de dedução e inspeção, processo do *name*, séries mensais e leitura de páginas.
3. Comparação de três mecânicas com notas de julgamento próprio.
4. Escrita dos três casos quadro a quadro, com duas pontas de evidência por problema.
5. Conferência de páginas, dias, totais e estados. Um script descartável enumerou combinações das regras centrais, sem modelar pistas falsas nem comportamento humano.

Nenhum jogador participou. Nenhuma página-fonte foi lida integralmente: sete tentativas em seis sites falharam por resolução de nome, e a leitura parou aí. Todas as fontes têm profundidade **resultado de busca**.

## Principais decisões

| Decisão | Motivo | Confiança |
|---|---|---|
| Verbo "marcar, provar, pedir" | Obriga a explicar a leitura, não só a achar o defeito | Média |
| Ouvir ou impor, sempre com prova | Muda quem escolhe a solução; impor custa confiança. Apoia-se em G-03 | Média |
| Três pedidos por reunião | Cria prioridade e reduz tentativa e erro | Média |
| Rastro de leitura no lugar de notas | Mostra a consequência no próprio quadro | Média-baixa; sem teste |
| Edições com um caso em foco no MVP | Permite ver consequências com pouca arte | Média |
| Soma oculta simples, de −1 a +1 por problema | Fácil de escrever, depurar e explicar | Alta para produção, baixa para equilíbrio |
| Sem vales no MVP | Eram uma moeda a mais que quase não disputava nada | Média-alta |
| Quatro problemas em três linhas e três dias, no Caso B | Clareza, impacto e confiança não cabem juntos | Média; precisa de teste |

## Alternativas rejeitadas

- **Carimbo como centro:** comunica rápido, mas reduz a edição a regra cumprida ou não.
- **Montagem livre:** talvez a mais tátil; exige muitas composições válidas. Ficou como intervenção pontual. Perdeu por apenas dois pontos na soma sem pesos (28 contra 30).
- **Fala livre interpretada por IA:** contraria o canon e torna a prova imprevisível. O pedido escrito usa dicionário (D-10).
- **Relógio em tempo real:** atrapalha a leitura, que é o prazer pretendido.
- **Barras de qualidade e vendas:** convidam a otimizar números em vez de reler a página.
- **Fim de jogo ao errar um caso:** pune a exploração. O MVP permite recuperar.

## Hipóteses prioritárias

1. Marcar e provar diverte sem gestão (GH-1). É o teste que decide a continuidade.
2. Pessoas que não leem mangá entendem direção e eixo com um guia curto (GH-2).
3. Pistas falsas parecem justas, não pegadinhas (GH-3).
4. O jogador liga o resultado a um quadro específico (GH-5).
5. As opções do Caso C dividem os jogadores (GH-7).

## Pontos fracos conhecidos

- No Caso A os dias não pressionam; a troca é entre a melhor virada e a confiança.
- No Caso C, sem a ajuda de Goro, o capítulo curto é a melhor saída nas contas.
- Com um caso por autor, a confiança tem pouco efeito mecânico no MVP.
- A descoberta não se repete: a segunda partida vale pelas alternativas, não pelo mistério.
- Um erro de desenho não intencional pode arruinar um caso. É preciso leitura cega de cada página.

## Correções após a revisão crítica

Substituem as regras das rodadas anteriores de conciliação (pergunta-chave, vales e descarte do pior problema).

| Achado | Correção no GDD |
|---|---|
| R-01 | Toda nota exige duas pontas e um cartão. Ouvir ou impor só muda quem escolhe a solução; impor sempre custa um nível de confiança |
| R-03 | C3 é decisão obrigatória, fora da pauta. "Não decidir" deixou de existir |
| R-04 | Pares e cartões aceitos por problema; prova incompleta, fraca, fora de foco e completa; perguntas neutras; saídas só depois da resposta do autor |
| R-05 | Vales retirados. O descarte também saiu: todos os problemas contam. Novo estado *Maré alta* mantém algo a ganhar na nº 314. A promessa de Tetsu ocupa uma linha da pauta |
| R-06 | Guia de silhuetas, pistas sem cor, quatro cartões em A e seis no total; GH-10 compara três e quatro |
| R-08 | Faixa de 60 a 125 min `[HIPÓTESE]` |
| D-10 | Pedido por escrito integrado ao "pedir", sem mudar sua regra de pontuação |

Contas refeitas: páginas, dias, totais, estados e seis percursos. A3b, B3c e C3b saíram do MVP. São 25 páginas finalizadas, em vez de 29, e 12 quadros isolados, em vez de 13.

## O que os outros documentos precisam alinhar

**Narrativa (`narrative.md`)**

- Trocar perguntar e prescrever por ouvir e impor; toda imposição custa confiança.
- Usar as perguntas neutras e a ordem resposta, depois saídas. A fala sobre Tetsu se corrigir ou Shiho desconfiar só pode vir após "São vinte minutos".
- A2a passa a ser imposição; A2b, proposta de Ibuki.
- Retirar vales, A3b, B3c e C3b, com seus ecos e textos. A promessa de Tetsu custa 1 linha da pauta; deixá-la sem resposta custa confiança.
- Criar o fecho *Maré alta*. C3e não tem mais eco; C3d só tem se C1a foi feito.
- Lenço "com uma onda", sem cor. Conferir se a lanterna na água serve à solução futura.
- Incluir reações ao pedido livre.

**UX (`ux.md` e wireframes)**

- Retirar a marca solitária e os vales; mostrar "ouvir" e "impor", com aviso de queda de confiança.
- `ux-03` e `ux-09`: quatro cartões no Caso A, seis no total; sem *não dá tempo*.
- `ux-04`: pergunta neutra, resposta do autor, bloco de recados e só então as saídas. A1a e A1b são propostas.
- `ux-05`: indicar que A2a é imposição. `ux-06`: retirar vales e a cena nova; mostrar a etiqueta da promessa.
- Criar os estados "fora de foco" e "fechamento obrigatório" e a luminária em *Maré alta*.
- Falas do lenço e silhuetas de Shiho e Tetsu.
- O percurso ilustrado, A1b + A2a + A3a, continua com 2 dias, total +3 e subida a *Respirando*.

**Produção (`roadmap.md`, `validation.md`, `risks.md`)**

- Recalcular com 25 páginas finalizadas, 3 a lápis, 12 quadros isolados, 4 recomposições, 15 variantes de balões e 1 página de rosto.
- Somar as 120 h do pedido livre, o guia de silhuetas e o teste cego.
- Usar a faixa de 60 a 125 min.
- G0: contar quem começa o segundo caso na hora; registrar a explicação de A1 antes da reunião; incluir GH-8, GH-10 e GH-11.

**Outros**

- **Arte:** adotar o guia de silhuetas; retirar a página dupla do custo.
- **Técnica:** modelar pares e cartões alternativos, propostas por autor, imposição, promessa na pauta, fechamento obrigatório e vocabulário do pedido livre.
- **`pedido-livre.md`:** o bloco abre após a resposta do autor e antes das saídas; uma ideia fora do caso, se aceita, custa 1 quadro.

## Fontes

Acesso em 2026-12-29; profundidade **resultado de busca** em todas.

| ID | O que sustenta | Título e URL |
|---|---|---|
| G-01 | *Name* aprovado pelo editor antes da arte | [The Creation of Manga](https://web-japan.org/trends/09_culture/pop110210.html) |
| G-02 | Ciclos de comentário em torno do *name* | [Manga Editor Interview with Yohei Tanahashi](https://mangacraft.substack.com/p/manga-editor-interview-with-yohei) |
| G-03 | Editor que trabalha por perguntas | [Entrevista com Ishizuka e Kawakubo, parte 2](https://news.livedoor.com/article/detail/20427195/) |
| G-04 | Caso mensal: 24 páginas, 10 dias de *name*, 20 de arte | [Entrevista com Pierre Tezuka](https://bunshun.jp/articles/-/60753) |
| G-05 | Retorno parcial e força bruta | [The Case of the Golden Idol](https://www.gamedeveloper.com/design/case-of-the-golden-idol) |
| G-06 | Espaço de combinações e consequência tardia | [Detective Game Design Problems](https://www.moddb.com/tutorials/detective-game-design-problems) |
| G-07 | Quadros antes e depois da virada | [The Art of the Page Turn](https://globalcomix.com/news/details/270/creator-tips-and-tricks-11-the-art-of-the-page-turn) |
| G-08 | Regra dos 180 graus e quebra proposital | [CGWORLD](https://cgworld.jp/terms/%E3%82%A4%E3%83%9E%E3%82%B8%E3%83%8A%E3%83%AA%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%B3.html) e [GlobalComix](https://globalcomix.com/news/details/227/creator-tips-and-tricks-5-camera-positions-why-they-matter) |
| G-09 | Regras crescentes e desconto por erros | [Papers, Please, Wikiwand em francês](https://www.wikiwand.com/fr/articles/Papers,_Please) |

**Não encontrado:** fonte confiável sobre calendário padrão de revista mensal, divisão do espelho em cadernos, custo de histórias de reserva ou regras de confirmação dadas pelo criador de *Return of the Obra Dinn*. Por isso o GDD não faz afirmações factuais sobre esses pontos.
