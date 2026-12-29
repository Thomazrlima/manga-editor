# Red Pen: relatório executivo da pré-produção

> Agente 10, 2026-12-29. Avalia só os documentos; não houve teste com jogadores. Outra sessão do responsável está construindo um protótipo em `prototype/` (informação do coordenador, não verificada aqui). `[FATO]` tem fonte ([sources.md](sources.md)), `[INFERÊNCIA]` é dedução, `[HIPÓTESE]` precisa de teste.

## Em uma frase

Vale **testar barato** se é divertido achar um problema numa página de mangá, prová-lo e discutir com o autor. **Não vale aprovar produção**: não há demanda comprovada para este jogo e o cenário base dá prejuízo.

## 1. Diagnóstico de mercado

- `[FATO]` Jogos de documentos e dedução passam com frequência de 5 mil avaliações na Steam; os jogos sobre fazer mangá encontrados vão de 3 a 297 ([mercado](market.md)).
- `[FATO]` Nas buscas feitas, não apareceu jogo de editar a página de mangá de outra pessoa. A ausência não prova oportunidade ([público](audience.md)).
- `[INFERÊNCIA]` Demanda por dedução com provas visuais é sólida; demanda por ser **editor de mangá** não está comprovada. A hipótese de público comum com leitores de mangá está no máximo parcialmente apoiada (o relatório de público diz "parcialmente apoiada"; o de mercado, anterior, "não confirmada").
- `[HIPÓTESE]` MVP com custo econômico base de R$ 473 mil (desembolso R$ 165 mil), contra receita base de R$ 40 mil; equilíbrio de cerca de 35 mil cópias ([roteiro §9 e §10](../production/roadmap.md#9-orçamento)).
- A base de evidência é fraca em design, UX, narrativa e negócio (quase só resumo de buscador). Custos por hora são premissas. Avaliações não são vendas.

## 2. Jogo recomendado e mecânica

**Red Pen** (nome sem verificação de marca): o jogador é editor-chefe de uma revista mensal à beira do cancelamento. Público primário `[HIPÓTESE]`: quem joga dedução no PC, leia mangá ou não. Vender como **dedução em páginas ilustradas**, com a redação como cenário.

1. **Ler** o capítulo. 2. **Marcar** um quadro. 3. **Provar**, ligando duas pontas e um efeito no leitor. 4. **Pedir**: ouvir o autor ou impor (custa confiança). 5. **Publicar** e ver a página e os leitores mudarem.

A pauta tem três linhas e o calendário é curto. O pedido digitado usa dicionário, sem IA generativa; é opcional, sempre confirmado, e não pontua por si. Ideia fora do previsto vira só esboço, sem custo nem publicação (D-11). Detalhes: [GDD](../design/game-design-v1.md), [pedido livre](../design/pedido-livre.md).

## 3. Direção visual

**A, Duas Tintas:** papel-jornal tingido, página em índigo, vermelho reservado ao editor. Recomendada sobre imagens estáticas, não testadas; aprovação é do responsável ([direção visual](../design/visual-direction.md), [mockups](../design/mockups/README.md)).

## 4. MVP

| Entra | Fica fora |
|---|---|
| Três edições curtas com um caso cada (A, B, C) e epílogo; 24 páginas-base, 25 finalizadas | Campanha de 6 edições |
| Marcar, provar, pedir; pauta, dias, confiança; antes e depois; cartas | Vales, compra de assistência, imprevistos, gestão de salários ou mercado |
| Pedido digitado, se passar no teste em papel | IA generativa, desenho ou edição livre de quadros |
| PC (Steam e Deck) como referência; português e inglês | Japonês, chinês, consoles, celular, dublagem, multijogador |

Duração `[HIPÓTESE]`: 60 a 125 min. Proposta: não vender o MVP; demo de um caso e venda só da campanha, se os portões passarem ([roteiro §11](../production/roadmap.md#11-modelos-comerciais-e-o-destino-do-mvp)).

## 5. Primeira versão jogável

Conforme o [plano](../production/plano-primeira-versao.md), **aguardando aprovação**: só o Caso A, no navegador (TypeScript, sem servidor), arte provisória, 15 a 25 min `[HIPÓTESE]`. Etapas: ler; marcar e provar; reunião; pedido digitado; na banca; testar com 5 pessoas. Seguir se 4 de 5 resolverem um problema sem ajuda e quiserem outro caso.

O plano pode estar sendo atualizado pela sessão do protótipo; o resumo acima reflete a versão lida nesta revisão.

Este plano **não coincide** com o roteiro, que manda começar em papel (portão G0) e propõe como primeiro degrau digital a "Última Prova" ou o Caso B ([roteiro §1 e §2](../production/roadmap.md#1-decisões-propostas)). O responsável precisa escolher.

## 6. Riscos principais

| Risco | Resposta |
|---|---|
| O verbo não diverte ou parece jogo dos erros | Testar antes de produzir; critérios de abandono |
| Sem público comum; vendas não cobrem o custo | Vender como dedução; tetos de gasto por degrau |
| Arte: página é o gargalo; um artista para três traços | Medir horas por página nos três estilos |
| Texto atual escrito com IA | Reescrever por pessoa ou declarar na loja |
| Pedido digitado frustra (teste em script: 45 de 70, meta 80%) | Confirmar sempre; cartões; cortar se o acerto ficar abaixo de 60% |

Registro completo: [riscos](../production/risks.md).

## 7. Matrizes multicritério

Notas de 1 a 5 (maior é melhor; custo e risco menores recebem nota maior). **Notas e pesos são julgamentos, não medições.** As notas vêm dos documentos citados; os pesos da mecânica são deste agente (a origem só somava). Sensibilidade por script: pesos iguais, cada critério triplicado, e 100 mil sorteios de pesos (uniforme e ±50% do proposto), com % de vezes em 1º. Ela testa os pesos, não as notas.

### 7.1 Mecânica ([notas do GDD](../design/game-design-v1.md))

M1 marcar e provar; M2 carimbar contra regras; M3 mesa de montagem. Pesos: olhar editorial 20, clareza 15, profundidade 15, custo de conteúdo 15, rejogabilidade 5, risco técnico 10, diferencial 15, prazer tátil 5.

| Cenário | M1 | M2 | M3 |
|---|---:|---:|---:|
| Proposto | **3,85** | 3,05 | 3,50 |
| Pesos iguais | **3,75** | 3,25 | 3,50 |
| % em 1º, uniforme | **58,5** | 20,3 | 21,2 |
| % em 1º, ±50% | **99,9** | 0,0 | 0,1 |

M1 lidera em todos os critérios triplicados, por pouco em clareza (M3 3,62 contra 3,65) e diferencial (3,85 contra 3,88). Sob sorteio amplo, a vantagem é moderada.

### 7.2 Escopo ([notas do roteiro §13](../production/roadmap.md#13-matriz-de-escopo))

E0 "Última Prova"; E1 um caso; E2 dois; E3 três edições; E4 seis. Pesos: aprende cedo 20, testa consequência 20, custo 20, prazo 10, venda 15, duração 10, arte 5.

| Cenário | E0 | E1 | E2 | E3 | E4 |
|---|---:|---:|---:|---:|---:|
| Proposto | 3,20 | **3,40** | **3,40** | 3,30 | 2,80 |
| Pesos iguais | 3,29 | **3,43** | 3,29 | 3,14 | 2,71 |
| Consequência ×3 | 2,57 | 3,00 | 3,57 | **3,79** | 3,43 |
| Venda ×3 | 2,69 | 2,85 | 3,08 | 3,23 | **3,31** |
| % em 1º, uniforme | 0,0 | **59,8** | 6,5 | 10,2 | 23,5 |
| % em 1º, ±50% | 0,0 | **50,1** | 29,7 | 19,4 | 0,8 |

**Não há vencedor estável.** E3 como MVP se apoia no peso da consequência (D-05), não na matriz. E0 nunca lidera porque as notas são iguais às de E1, menos em consequência; elas não captam que E0 é mais barata.

### 7.3 Plataforma ([notas da arquitetura §4](../technical/architecture.md#4-plataforma-inicial))

Pesos: ler e marcar 30, venda premium 20, publicar 20, risco técnico 20, visibilidade 10.

| Cenário | Steam PC/Deck | Web | Switch | Celular |
|---|---:|---:|---:|---:|
| Proposto | **4,70** | 3,10 | 2,90 | 2,30 |
| Pesos iguais | **4,60** | 3,00 | 3,00 | 2,40 |
| % em 1º, uniforme | **99,1** | 0,9 | 0,0 | 0,0 |
| % em 1º, ±50% | **100** | 0,0 | 0,0 | 0,0 |

Estável. Vale para o produto, não para o protótipo, que o plano faz no navegador. A engine segue quase empatada (Godot 4,17; web + Electron 4,17; Unity 4,09).

### 7.4 Direção visual ([notas da direção visual §9](../design/visual-direction.md#9-avaliação-para-a-matriz))

Pesos: legibilidade 25, custo 20, distinção 15, mecânica 15, emoção 10, acessibilidade 10, risco 5.

| Cenário | A | B | C |
|---|---:|---:|---:|
| Proposto | **4,30** | 3,00 | 3,50 |
| Pesos iguais | **4,14** | 3,14 | 3,43 |
| % em 1º, uniforme | **95,7** | 3,3 | 1,0 |
| % em 1º, ±50% | **100** | 0,0 | 0,0 |

Estável frente a pesos; um teste de legibilidade ruim em A mudaria as notas e a conclusão.

## 8. Decisões pendentes do responsável

1. Primeiro passo: plano da primeira versão (Caso A no navegador) ou roteiro (papel primeiro, depois "Última Prova" ou Caso B).
2. Tetos de desembolso e prazos ([roteiro §9.4](../production/roadmap.md#94-tetos-de-desembolso-propostos)) e aceitar o projeto como autoral, com prejuízo esperado.
3. Texto escrito com IA: reescrever ou declarar ([riscos §1.1](../production/risks.md#11-decisão-sobre-texto-feito-com-ia-do-responsável)).
4. Publicar ou não a ideia digitada (hoje: só esboço).
5. Direção visual A.
6. Engine do jogo final (depende de quem programar).
7. Verificação de marca de *Red Pen*, *Maré*, *Tsuzuki* e títulos fictícios.

## 9. Índice

| Tema | Documento |
|---|---|
| Plano mestre | [PLAN.md](../PLAN.md) |
| Mercado e público | [market.md](market.md) · [competitors.csv](competitors.csv) · [audience.md](audience.md) |
| Fontes | [sources.md](sources.md) |
| Design | [canon](../design/canon.md) · [GDD](../design/game-design-v1.md) · [pedido livre](../design/pedido-livre.md) · [narrativa](../design/narrative.md) |
| Arte e UX | [direção visual](../design/visual-direction.md) · [UX](../design/ux.md) · [mockups](../design/mockups/README.md) |
| Técnica e produção | [arquitetura](../technical/architecture.md) · [roteiro](../production/roadmap.md) · [validação](../production/validation.md) · [riscos](../production/risks.md) · [primeira versão](../production/plano-primeira-versao.md) |
| Relatórios | [1 mercado](agents/01-mercado.md) · [2 público](agents/02-publico.md) · [3 game design](agents/03-game-design-v1.md) · [4 narrativa](agents/04-narrativa.md) · [5 arte](agents/05-direcao-de-arte.md) · [6 UX](agents/06-ux-ui.md) · [7 técnica](agents/07-viabilidade-tecnica.md) · [8 produção](agents/08-producao-negocio.md) · [9 crítica](agents/09-revisao-critica.md) · [10 coordenação](agents/10-coordenacao.md) |
