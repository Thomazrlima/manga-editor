# Agente 3: game design e mecânicas

Relatório independente. Entregável: [game-design.md](../../design/game-design.md). Data: 2026-12-29.

## Método

1. Leitura de `PLAN.md`, `canon.md` e, ao final, `narrative.md`, para alinhar nomes.
2. Buscas sobre jogos de dedução e inspeção, processo do *name*, séries mensais e leitura de páginas.
3. Comparação de três mecânicas com notas de julgamento próprio.
4. Escrita dos três casos quadro a quadro, com duas pontas de evidência por problema.
5. Conferência de páginas, dias e vales. Um script descartável enumerou combinações das regras centrais, sem modelar pistas falsas nem comportamento humano.

Nenhum jogador participou. Nenhuma página-fonte foi lida integralmente: sete tentativas em seis sites falharam por resolução de nome, e a leitura parou aí. Todas as fontes têm profundidade **resultado de busca**.

## Principais decisões

| Decisão | Motivo | Confiança |
|---|---|---|
| Verbo "marcar, provar, pedir" | Obriga a explicar a leitura, não só a achar o defeito | Média |
| Perguntar ou prescrever | Transforma a revisão em relação; apoia-se em G-03 | Média |
| Três pedidos por reunião | Cria prioridade e reduz tentativa e erro | Média |
| Rastro de leitura no lugar de notas | Mostra a consequência no próprio quadro | Média-baixa; sem teste |
| Edições com um caso em foco no MVP | Permite ver consequências com pouca arte | Média |
| Soma oculta simples, de −1 a +1 por problema | Fácil de escrever, depurar e explicar | Alta para produção, baixa para equilíbrio |
| Quatro vales para três edições | Impede comprar todas as melhores apostas | Baixa; precisa de teste |

## Alternativas rejeitadas

- **Carimbo como centro:** comunica rápido, mas reduz a edição a regra cumprida ou não.
- **Montagem livre:** talvez a mais tátil; exige muitas composições válidas. Ficou como intervenção pontual. Perdeu por apenas dois pontos na soma sem pesos (28 contra 30).
- **Fala livre interpretada por IA:** contraria o canon e torna a prova imprevisível.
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

- O Caso A tem um pacote barato e dominante para quem encontra tudo.
- O percurso mais preciso deixa 2 vales sem uso, o preço exato de trocar A3a por A3b. Mantido: encarecer o Caso A ou cortar a verba piora o primeiro caso (GH-8).
- Com um caso por autor, a confiança tem pouco efeito mecânico no MVP.
- A descoberta não se repete: a segunda partida vale pelas alternativas, não pelo mistério.
- Um erro de desenho não intencional pode arruinar um caso. É preciso leitura cega de cada página.

## Revisão após a conciliação com a narrativa

| Lacuna | Resolução |
|---|---|
| Confiança de Goro | Uma pergunta-chave por autor. Só B2 perguntada (B2b) deixa Goro *Aberto* e dá o vale do Caso C; B1, B2a e B2c não |
| Pista de Tetsu | Prova de meia página que remonta P4-Q1 e P4-Q3. Soma 1 recomposição e 1 variante de balões, sem desenho novo |
| Eco negativo no epílogo | Encerra a revista se ela estiver em *Última chance*, com aviso antes da assinatura |
| Carta do editor | Três frases por edição, sem efeito nas contas |
| Folga de vales | Três correções avaliadas e recusadas, com motivo no Caso A |
| Cor do lápis | Vermelho, conforme D-07 |

Os percursos do GDD foram recalculados. Os totais anteriores não mudaram; entrou um sexto percurso, que termina em encerramento. O formato de três edições e as divergências de nomes, páginas e pistas já foram conciliados na narrativa.

## Revisão após os wireframes

| Ponto do Agente 6 | Decisão |
|---|---|
| Primeira leitura | Só dobrar o canto, como proposto em `ux.md` |
| Prescrever A1a após perguntar | Permitido; a confiança só sobe ao acolher a resposta do autor |
| Mudar pedidos | Entre opções de notas aceitas, até fechar o calendário |
| Custo futuro de A1b | Avisado na reunião e na tira do pedido, com o valor de 1 vale |
| Imprevisto | Retirado do MVP |
| Três linhas, três problemas | Quarto problema em B (B4, fala que sobra) e C (C4, nome dito cedo). A continua com três. O pior dos não centrais é descartado, e os totais anteriores se mantêm |

A primeira versão do quarto problema poderia ter virado atalho barato para fugir do mais caro. Por isso B3 e C3 são o "coração" e sempre contam. Falta testar se a omissão é sentida (GH-9): em C, as três combinações têm o mesmo total e a diferença está só na página e nas cartas.

**Divergências que restam nos wireframes e em `ux.md`:**

- `ux-04` e `ux-06`: falta a etiqueta da promessa de A1b, com 1 vale.
- `ux.md`, seção 3: "voltar é livre até a assinatura" deve virar "alterar é livre até fechar o calendário; depois, só consultar".
- A pauta 3 de 3 em `ux-04` continua correta, pois mostra o Caso A.
- `narrative.md`: incluir B4 e C4 nas tabelas de casos e reações, a fala "Três anos, mãe?" e, onde houver, o aviso do epílogo antes de fechar o calendário.

## Dúvidas e pendências para outros agentes

| Para | Assunto |
|---|---|
| **4, narrativa** | Conferir se o relato da lanterna na água, usado na pista de Tetsu, convém à solução futura do mistério |
| **5, arte** | Porta e escada devem ser distinguíveis em preto e branco. Medir o custo de P6–P7 em página dupla |
| **6, UX** | A linha entre provas precisa funcionar entre páginas distantes, com mouse, toque e controle |
| **7, técnica** | Suportar troca de quadro, balão e página inteira, além de espelhamento e recomposição pré-definidos |
| **8, produção** | Estimar 24 páginas-base, 5 páginas extras, 3 a lápis, 13 quadros alterados, 4 recomposições, 15 variantes de balões e 1 página de rosto |
| **9, crítica** | Testar o risco de o Caso B parecer aula e o do Caso C soar manipulador |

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
