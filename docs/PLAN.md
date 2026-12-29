# Plano mestre: Red Pen

> Fonte da verdade da pré-produção. Um item só recebe **concluído** com caminho de entregável existente e evidência verificável.

- **Início:** 2026-12-29 (UTC)
- **Fase:** pré-produção. Fora do escopo: engine, scaffolding, backend, frontend funcional e deploy.
- **Portão de saída:** aprovação humana antes de qualquer implementação.

## 1. Perguntas que esta fase responde

1. Existe mercado, e qual é a evidência?
2. Qual é o diferencial demonstrável?
3. Como o jogo funciona em 30 segundos, 10 minutos e uma edição?
4. Qual escopo é realista para um projeto indie?
5. Em que condições a ideia deve ser reformulada ou abandonada?

## 2. Convenções

- **Rótulos:** `[FATO]` tem fonte citada; `[INFERÊNCIA]` é dedução a partir de fatos; `[HIPÓTESE]` ainda precisa de teste.
- **Fontes:** cada agente usa um prefixo próprio de ID (ex.: `M-01`), consolidado em `docs/research/sources.md` com URL e data de acesso.
- **Profundidade da fonte:** `página` (conteúdo lido) ou `resultado de busca` (somente resumo do buscador). Resumo de buscador nunca conta como leitura da fonte primária.
- **Commits:** pequenos, por etapa, feitos pelo coordenador; sem force push.
- **Status:** ⬜ pendente · 🔄 em andamento · ✅ concluído · ⛔ bloqueado

## 3. Etapas

| # | Etapa | Responsável | Depende de | Entregável | Status | Evidência |
|---|---|---|---|---|---|---|
| 0 | Inspeção do repositório e plano mestre | Coordenador | nenhuma | `docs/PLAN.md` | ✅ | Repositório inspecionado: vazio, sem commits nem convenções |
| 1 | Mercado e concorrência | Agente 1 | acesso às lojas | `docs/research/market.md`, `docs/research/competitors.csv` | ✅ | [Mercado](research/market.md), [matriz de concorrentes](research/competitors.csv) e [relatório](research/agents/01-mercado.md). itch.io, consoles e celular só por busca |
| 2 | Público e demanda | Agente 2 | acesso às comunidades | `docs/research/audience.md` | ✅ | [Público](research/audience.md) e [relatório](research/agents/02-publico.md). Avaliações da Steam, sem testes com jogadores |
| 3 | Game design e três casos | Agente 3 | 0 | `docs/design/game-design-v1.md` | ✅ | [GDD](design/game-design-v1.md), com casos A, B e C página a página, e [relatório](research/agents/03-game-design.md). Diversão e equilíbrio não testados |
| 4 | Narrativa e universo | Agente 4 | 0 | `docs/design/narrative.md` | ✅ | [Narrativa](design/narrative.md) e [relatório](research/agents/04-narrativa.md). Fontes só em resultado de busca; conciliada com o GDD |
| 5 | Direção de arte | Agente 5 | 0 | `docs/design/visual-direction.md`, propostas em `docs/design/mockups/` | ✅ | [Direção visual](design/visual-direction.md), quatro imagens em [mockups](design/mockups/) e [relatório](research/agents/05-direcao-de-arte.md). Imagens inspecionadas também pelo coordenador |
| 6 | UX/UI e wireframes | Agente 6 | 3, 5 | `docs/design/ux.md`, `docs/design/mockups/` | ✅ | [UX](design/ux.md), nove wireframes no [índice visual](design/mockups/README.md) e [relatório](research/agents/06-ux-ui.md). Sem teste com jogadores |
| 7 | Viabilidade técnica | Agente 7 | 0 | `docs/technical/architecture.md` | ✅ | [Arquitetura](technical/architecture.md) e [relatório](research/agents/07-viabilidade-tecnica.md). Engine quase empatada; exemplo de dados a revisar contra o GDD na etapa 10 |
| 8 | Produção e negócio | Agente 8 | 1, 3, 5, 7 | `docs/production/roadmap.md`, `validation.md`, `risks.md` | ✅ | [Roteiro](production/roadmap.md), [validação](production/validation.md), [riscos](production/risks.md) e [relatório](research/agents/08-producao-negocio.md). Custos e receitas são hipóteses |
| 9 | Revisão crítica | Agente 9 | 1 a 8 | `docs/research/agents/09-revisao-critica.md` | ✅ | [Revisão crítica](research/agents/09-revisao-critica.md): não aprovar produção; só teste em papel após corrigir R-01 a R-03 |
| 10 | Integração, matrizes e fontes | Agente 10 | 1 a 9 | `docs/research/README.md`, `docs/research/sources.md` | ✅ | [Relatório executivo](research/README.md) com quatro matrizes recalculadas por script e [fontes consolidadas](research/sources.md) (218 linhas, geradas por script) |
| 11 | Revisão final independente | Agente 10 | 10 | `docs/research/agents/10-coordenacao.md` | ✅ | [Revisão final](research/agents/10-coordenacao.md), com links relativos checados por script. Feita pelo mesmo agente da etapa 10; contradições abertas registradas nela |

Cada agente também entrega um relatório independente em `docs/research/agents/`.

## 4. Bloqueios e limitações de acesso

| Data | Limitação | Evidência | Contorno |
|---|---|---|---|
| 2026-12-29 | `store.steampowered.com`, `itch.io`, `docs.godotengine.org`, `www.reddit.com`, `en.wikipedia.org` recusados pela rede da sessão; `steamspy.com` também não resolveu na leitura de páginas | HTTP 403 do proxy (`connect_rejected`) e `ENOTFOUND` | Adiantar etapas que não dependem deles; pedir liberação dos hosts; usar a busca web com profundidade declarada |
| 2026-12-29 | Responsável liberou Steam, itch.io, Wikipedia e docs do Godot. Reddit não pode ser adicionado | Resposta da ferramenta de ambiente | Reddit só por resultado de busca, com profundidade declarada |
| 2026-12-29 | itch.io responde com verificação anti-robô (HTTP 403 do próprio site) | Página "Just a moment..." | Não contornar; usar resultado de busca e declarar a lacuna |

## 5. Decisões

| ID | Decisão | Motivo | Reversível |
|---|---|---|---|
| D-01 | Documentação em português do Brasil | Idioma do responsável | Sim |
| D-02 | Commits diretos em `main` | Repositório vazio e pedido explícito de versionar o plano imediatamente | Sim |
| D-03 | Design, arte e técnica começam antes de mercado | Mercado e público dependem de sites hoje bloqueados | Sim |
| D-05 | MVP com três edições curtas, um caso em cada, mais epílogo | Uma única edição não mostra consequência, que é parte do diferencial | Sim |
| D-06 | Direção visual A, Duas Tintas, como recomendação | Lidera nos cinco cenários de pesos e é a de menor custo estimado; aprovação final é do responsável | Sim |
| D-07 | Lápis editorial vermelho | A direção A depende do vermelho como cor da ação do jogador | Sim |
| D-08 | O responsável é o autor de todos os commits; Claude entra só como coautor e continua enviando para `main` | Pedido do responsável. A autoria dos 13 primeiros commits foi corrigida com um único force push autorizado, sem mudar conteúdo; os hashes anteriores deixaram de valer | Sim |
| D-09 | O jogo se chama **Red Pen** | Escolha do responsável. Sem verificação de marca | Sim |
| D-10 | Pedido livre digitado, interpretado por dicionário e respostas escritas à mão ([proposta](design/pedido-livre.md)) | Pedido do responsável; mantém o jogo sem IA generativa em execução | Sim |
| D-11 | Ideia digitada fora do previsto vira só esboço; não é publicada | Evita exigir página final para cada combinação | Sim |
| D-12 | Construir uma prévia jogável do Caso A antes das demais validações ([plano](production/plano-primeira-versao.md)) | Pedido do responsável. Orçamento deixa de orientar os próximos passos | Sim |
| D-13 | Arte montada por peças desenhadas em código, combinadas conforme o pedido do editor; a biblioteca grande fica para versão posterior | Pedido do responsável | Sim |
| D-14 | Páginas dos mangás coloridas; interface na identidade Duas Tintas | Pedido do responsável ao ver a prévia | Sim |
| D-15 | Na prévia, os problemas são erros de montagem que se veem de relance; saem a questão de horário, o cartão de efeito e a ficha | Pedido do responsável: identificar o horário era muito difícil. Substitui, na prévia, o Caso A do GDD | Sim |
| D-16 | Na prévia, o jogador toca num quadro e edita ali mesmo (botões ou anotação escrita). Saem as duas pontas, a pauta e a reunião | Pedido do responsável: o jogo precisa ser entendido de primeira, sem textos explicativos | Sim |
| D-17 | A edição acontece numa conversa em formato de bate-papo com a autora, que responde mostrando o quadro redesenhado. Substitui os botões de edição do D-16 | Pedido do responsável: manter a conversa com a autora, melhor do que estava | Sim |
| D-18 | Três autores (Natsume, Asakawa, Tachibana e Morioka), mesa com envelopes, paciência, um quadro de estilo por capítulo e resultado só na banca | Pedido do responsável: jogo menos cru e com outros autores, com críticas de front-end, mangá e game design | Sim |
| D-19 | O que é publicado muda o capítulo seguinte (edição 2) | Pedido do responsável: próximo passo 1 | Sim |
| D-20 | O documento de design passa a descrever o jogo atual; a primeira proposta vira `game-design-v1.md` | Pedido do responsável: próximo passo 6 | Sim |
| D-21 | Capa escolhida pelo editor, que conta em dobro; terceira edição com erros de detalhe; o Farol passa a nomear Shun, explicar o avô e não resolver o perdão de graça | O responsável pediu para continuar o roteiro por conta própria; são escolhas do Claude, sujeitas a revisão | Sim |
| D-22 | Personagens ganham perfil, costas e gestos; edições 2 e 3 com 3 páginas e 3 erros; música gerada em código | Pedido do responsável para atacar os pontos fracos do protótipo | Sim |
| D-23 | Nota por edição (erros pegos, acréscimos, mexidas ruins e um pouco de sorte); abaixo de 3 a revista vai à falência; layout próprio para celular deitado | Pedido do responsável; os pesos são escolha do Claude e devem ser calibrados no teste | Sim |
| D-24 | Logo com lápis vermelho; nota de 10 como única medida (sai a pilha); reações num mural de rede social próprio; consequências ditas ao jogador; pista paga na nota; autor desconfiado ou confiante | Pedidos do responsável; os pesos e as falas são escolha do Claude | Sim |
| D-25 | Capítulos 2 e 3 com 4 e 5 páginas; mais ações por edição; opções embaralhadas; "Anteriormente" com o que foi impresso; autor fala com a boca | Pedidos do responsável; o conteúdo das páginas é do Claude | Sim |
| D-26 | Aviso de como jogar na primeira vez, objetivo no cabeçalho, botão "Próxima", arrastar para qualquer lado avança na 1ª página, pergunta e "Está certo" no quadro aberto | Retorno de quem testou: não sabia o que fazer, para que lado virar nem o que responder | Sim |
| D-27 | Dez mudanças do relatório de game design: a página segue o dedo (sem a exceção da 1ª página); prova de teste jogável no lugar do aviso "Você é o editor", com envelopes liberados em ordem (Cozinha, Punho, Farol); conversa em folha inferior com quadro ampliado, miniaturas e fio por quadro; premissa do autor sobre a página; opções em grade e "Deixar assim"; paciência só ao insistir, com hesitações também em quadros errados; eco no mural para toda mudança e boletim por série; pista em três degraus; publicar com miniaturas e capa na mesa a partir da edição 2; aba de enquadrar com pedido do autor. Ajustes sobre o relatório: no 1º capítulo o quadro de estilo existe, mas insistir não custa; o erro da faca passou da Cozinha para a prova, e o capítulo 7 ganhou "Cuidado, está quente" numa tigela vazia; espelhar e inclinar ficaram, cada um com um pedido | Relatório pedido pelo responsável ("as pessoas não estão entendendo, nosso fluxo está ruim"); os ajustes são escolha do Claude. Falta testar com pessoas novas | Sim |
| D-04 | Base comum de nomes e limites em `docs/design/canon.md` | Evita contradição entre agentes paralelos | Sim |

## 6. Hipóteses iniciais a testar

| ID | Hipótese | Quem testa |
|---|---|---|
| H-01 | Encontrar problemas em páginas de mangá é divertido por si só, sem depender de números de gestão | 3, 9 |
| H-02 | Leitores de mangá e fãs de jogos de documentos formam um público alcançável em comum | 1, 2 |
| H-03 | Uma campanha curta feita à mão sustenta o preço pretendido | 3, 8 |
| H-04 | O custo de páginas ilustradas é o principal gargalo de produção | 5, 8 |

## 7. Riscos iniciais

| Risco | Efeito | Resposta inicial |
|---|---|---|
| Custo de arte cresce com o número de casos | Escopo inviável | Reutilizar páginas em várias versões; limitar casos no MVP |
| Decisões com uma única resposta certa | Vira jogo dos erros | Casos com soluções defensáveis e custos distintos |
| Demanda superestimada por falta de concorrentes | Investimento mal direcionado | Critérios de abandono definidos antes do protótipo |

## 8. Registro de progresso

| Data | Etapa | Resultado |
|---|---|---|
| 2026-12-29 | 0 | Repositório inspecionado, plano criado, limitações de rede registradas |
| 2026-12-29 | 4 | Universo, 8 personagens, campanha de 6 edições e recorte de MVP. Pendente: conciliar 13 casos e 78 páginas-base com o GDD |
| 2026-12-29 | 7 | Proposta: Godot 4 e Steam PC/Deck; 32 a 60 semanas-pessoa para o MVP sem arte, roteiro e som [HIPÓTESE]. Escolha de engine depende da experiência de quem programar |
| 2026-12-29 | 3 | Verbo central "marcar, provar, pedir", três casos completos e orçamento de ativos. Divergência com a narrativa sobre o MVP resolvida em D-05; narrativa em ajuste |
| 2026-12-29 | 4 | Narrativa conciliada com D-05: MVP com cerca de 10,5 mil palavras; campanha completa com 10 casos, condicionada à validação. Quatro lacunas devolvidas ao GDD |
| 2026-12-29 | 5 | Três direções na mesma cena e estilos dos três mangás. Recomendada a direção A |
| 2026-12-29 | 3 | Quatro lacunas do GDD fechadas (confiança de Goro, pista de Tetsu, fim da revista, carta do editor) e contas refeitas |
| 2026-12-29 | 6 | Nove wireframes do Caso A e documento de UX. PC como referência, Steam Deck adaptado, celular fora. Regras em aberto devolvidas ao GDD |
| 2026-12-29 | 3 | Seis regras em aberto decididas; quarto problema nos casos B e C, sem desenho novo, para que a pauta obrigue a escolher |
| 2026-12-29 | 4, 6 | Narrativa e UX alinhadas às regras finais. Três ajustes finos no GDD (carta sobre o sal, hora do naufrágio, entrega da chave) ficam para a rodada de correções após a etapa 9 |
| 2026-12-29 | 3 | Três ajustes de coerência no Caso A (chave, hora do naufrágio, resposta do sal) |
| 2026-12-29 | 2 | Demanda por dedução e documentos comprovada; por editor de mangá, não. H-02 parcialmente apoiada. MVP de ~125 min próximo do limite de reembolso |
| 2026-12-29 | 1 | 63 itens comparados. Nenhum concorrente igual encontrado. Veredito: protótipo barato, não produção. Nome público a rever |
| 2026-12-29 | 8 | Portões: papel, um caso, três edições, campanha. Proposta: não vender o MVP. Custo base do MVP estimado em R$ 407 mil (R$ 146 mil sem remunerar fundadores) [HIPÓTESE] |
| 2026-12-29 | 9 | 14 achados. Correções R-01 a R-06 e R-08 (design) e R-02 (portões) em andamento; R-07 e R-11 dependem do responsável |
| 2026-12-29 | Extra | Nome Red Pen, pedido livre e README com identidade visual. Correções R-01 a R-10 retomadas após interrupção por limite de uso |
| 2026-12-29 | 7 | Modelo de dados corrigido (R-10) e módulo de pedido livre; esforço passa a 37,5 a 69 semanas-pessoa [HIPÓTESE] |
| 2026-12-29 | 8 | R-02, R-07, R-08, R-09 e R-11 atendidos. MVP base R$ 462 mil com pedido livre; primeiro degrau menor de ~R$ 61 mil e tetos aguardam aprovação [HIPÓTESE] |
| 2026-12-29 | 3 | R-01, R-03 a R-06 e R-08 corrigidos; vales retirados; 25 páginas finalizadas; pedido livre integrado. Alinhamento dos demais documentos em andamento |
| 2026-12-29 | 6 | Marca e paleta em `docs/design/brand/`, [tela 10](design/mockups/ux-10-pedido-escrito.png) e teste em script do pedido livre: 45 de 70 frases novas certas, abaixo da meta. Publicar ou não a ideia digitada aguarda o responsável |
| 2026-12-29 | 10, 11 | Relatório executivo, matrizes, fontes e revisão final. Custo do esboço alinhado a D-11; não aprovar produção |
| 2026-12-29 | Extra | Prévia jogável em `prototype/`. Nela, a ideia digitada é publicada (variante de D-11), a confirmar pelo responsável depois de jogar |
| 2026-12-29 | Extra | Prévia 2: páginas coloridas de mesmo formato, layout de PC com página dupla, marcação com um toque, pistas e interface refeita na identidade da proposta |
| 2026-12-29 | Extra | Prévia 3: três erros visuais de montagem. O GDD ainda descreve a versão antiga e precisa ser atualizado depois do teste do responsável |
| 2026-12-29 | Extra | Prévia 4: edição direta no quadro. O GDD precisa ser reescrito em torno disso depois que o responsável confirmar |
| 2026-12-29 | Extra | Prévia 5: conversa com a autora em bate-papo |
| 2026-12-29 | Extra | Prévia 6: motor separado dos casos, telas novas, dois autores novos. Falta teste em Android real e reescrever o GDD |
| 2026-12-29 | Extra | Edição 2 com capítulos que lembram o que foi publicado; documento de design reescrito |
| 2026-12-29 | Extra | Capa, edição 3, ajustes na história do Farol e roteiro de teste com 5 pessoas. O teste depende do responsável |
