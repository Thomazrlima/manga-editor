# Red Pen: plano de validação

> Agente 8, 2026-12-29. Nenhum teste foi feito. Hipóteses e limiares são propostas `[HIPÓTESE]` para decidir, não referências do setor. Os limiares ficam **fixados antes do teste**; mudá-los depois de ver o resultado invalida o portão.

## 1. Hipóteses consolidadas

Reúnem as do [plano](../PLAN.md) (H), [GDD](../design/game-design-v1.md#13-hipóteses-a-testar) (GH), [público](../research/audience.md#9-hipóteses-e-testes-baratos) (PH), [mercado](../research/market.md#9-o-que-faria-mudar-o-veredito), [UX](../design/ux.md#13-aceite-e-teste), [narrativa](../design/narrative.md#11-critérios-de-aceite-da-narrativa), [direção visual](../design/visual-direction.md#10-recomendação) e [arquitetura](../technical/architecture.md#16-provas-de-conceito-após-aprovação).

| ID | Hipótese | Origem | Teste |
|---|---|---|---|
| VH-01 | Marcar e provar é prazeroso sem gestão | H-01, GH-1 | V0 |
| VH-02 | O jogo é entendido como provar e convencer, não como jogo dos erros, ferramenta ou gestão | mercado §9, UX etapa 8 | V0, V0b |
| VH-03 | Há público primário: fãs de dedução e/ou leitores de mangá | H-02, PH-1, PH-2 | V0 |
| VH-04 | "Dedução em páginas" atrai mais que "seja editor de mangá" | PH-4 | V0b |
| VH-05 | Quem não lê mangá entende ordem e eixo | GH-2, PH-3 | V0, V1 |
| VH-06 | Problemas e pistas falsas parecem justos; mais de uma saída é prazer | GH-3, PH-5 | V0, V2 |
| VH-07 | A mentira de Tetsu (A1b) é descoberta sem dica | GH-4 | V1 |
| VH-08 | Provar (M1) agrada mais que montar (M3) | GH-6 | V0 |
| VH-09 | A interface se usa sem ajuda | UX §13.2 | V1, V2 |
| VH-10 | A consequência é compreendida: a pessoa cita o quadro | GH-5 | V2 |
| VH-11 | A direção A é legível e não parece aplicativo de design | visual §10 | V0b |
| VH-12 | Os autores são pessoas, não obstáculos | narrativa §11 | V2, V3 |
| VH-13 | Escolhas do Caso C e omissões no B geram decisão sentida | GH-7, GH-9 | V0, V3 |
| VH-14 | Duração e preço são aceitos | H-03, PH-6 | V3 |
| VH-15 | A lógica sobrevive à tradução | PH-8 | V3 |
| VH-16 | A página é o gargalo de custo e cabe no orçamento | H-04 | B-04, F2 |
| VH-17 | A página é nítida e fluida no PC e no Deck | PoC-1 | F1 |
| VH-18 | Há procura fora do círculo de conhecidos | PH-7 | V4 |
| VH-19 | Escrever o pedido acrescenta algo e um dicionário finito o entende | GH-11, [pedido livre](../design/pedido-livre.md) | V0, V0c |
| VH-21 | Impor é uma escolha real | GH-8 | V0, V3 |
| VH-22 | Quatro cartões bastam no Caso A | GH-10 | V1 |
| VH-23 | Personagens se distinguem pela silhueta | GDD §12 | antes da arte final |
| VH-20 | Um artista entrega três estilos dentro do custo | revisão R-09 | F1 |

## 2. Testes por fase

| Teste | Fase | Material | Pessoas | Duração |
|---|---|---|---|---|
| **V0 papel** | F0 | Caso B; uma página também em versão de montagem (M3), ordem alternada | 16: 8 fãs de dedução que não leem mangá e 8 leitores de mangá | 45 min |
| **V0c pedido livre** | F0 | Caso B em papel; dicionário montado com as frases do V0 | 8 novas | 30 min |
| **V0b imagens** | F0 | Três artes, duas frases e o nome *Red Pen*, ordem alternada; animação antes/depois desenhada em quadros | 10 (podem ser novas; não reutilizar V0) | 15 min |
| **V1 usabilidade** | F0/F1 | Caso A em telas impressas | 8: 4 leem mangá, 4 não; ao menos 2 com necessidade de acesso | 45 min |
| **V2 fatia** | F2 | Caso B digital com arte final, um Deck físico | 16 novas | 60 min |
| **V3 MVP** | F4 | Três edições; 4 pessoas na versão em inglês | 24 novas | 150 min e contato 7 dias depois |
| **V4 público** | D (logo após G2) | Página de loja e demo | quem chegar | 4 a 8 semanas |

Cada teste usa pessoas que não viram o caso: quem conhece a solução não serve.

## 3. Recrutamento

- **Perfis:** dedução = terminou ao menos um entre *Obra Dinn*, *Golden Idol*, *Strange Horticulture*, *Roottrees* ou parecido. Mangá = leu ao menos três volumes no último ano. Registrar quem é os dois.
- **Onde:** comunidades de dedução e de quadrinhos (respeitando regras), grupos de universidade, cursos de desenho, lojas de quadrinhos. Amigos e familiares só em ensaio do roteiro, fora da contagem.
- **Triagem:** formulário curto, sem coletar mais dados que o necessário; consentimento para gravar tela ou áudio; apagar gravações após a análise. Só adultos.
- **Incentivo:** vale de R$ 60 a 150 conforme a duração `[HIPÓTESE]`.
- **Convocar 25% a mais** para cobrir faltas.

## 4. Roteiro

1. Consentimento; "testamos o jogo, não você". Não explicar o conceito.
2. Mostrar o material e pedir que pense em voz alta. Não ajudar durante três minutos; registrar toda ajuda.
3. Leitura limpa; marcar; provar; pedir. Anotar tempo até a primeira nota, tentativas, cartões mal entendidos.
4. Reunião com o autor (pessoa da equipe com falas fixas no papel).
5. Mostrar a consequência e perguntar: "O que mudou? Por quê? Mostre onde."
6. Perguntas neutras: "Conte o que é este jogo." · "O que cansou?" · "Dava para saber?" · "Sua saída foi justa?" · "Conte uma discussão com um autor."
7. **Pedido comportamental:** "Há um próximo caso de 20 min (Caso A em papel). Quer fazer agora ou parar?" Só conta quem **começa** na hora. Só depois, notas de 1 a 7 e preço máximo.

Facilitador não defende o jogo. Quando possível, uma segunda pessoa codifica as respostas.

## 5. Métricas e limiares

**Continuar:** todos os limiares "continuar" do portão. **Reformular:** algum indicador essencial (★) na faixa intermediária ou pior; muda-se uma coisa e testa-se de novo com gente nova. **Abandonar:** ★ abaixo do piso, ou duas reformulações sem passar.

### G0 (V0, V0b, V1)

| Métrica | Tipo | Continuar | Reformular | Abandonar |
|---|---|---|---|---|
| ★ **Começam** o segundo caso na hora, por grupo de 8 | diversão | ≥ 5 de 8 em ao menos um grupo | melhor grupo com 3 ou 4 (uma vez só) | ≤ 2 de 8 nos dois, ou falhar de novo |
| ★ Explicam a mudança citando um quadro | compreensão | ≥ 11 de 16 | 7 a 10 | ≤ 6 |
| Descrevem como provar ou convencer | compreensão | ≥ 9 de 16 | 6 a 8 | — (reformular sempre abaixo de 6) |
| Erram a ordem mesmo após o guia | compreensão | ≤ 1 de 8 sem hábito de mangá | 2 ou 3 | — |
| Chamam pista de pegadinha ou a saída de arbitrária | justiça | < 8 de 16 | ≥ 8 | — |
| Encontram a relação entre os quadros na arte A | legibilidade | ≥ 7 de 10 | < 7: rever arte | — |
| Preferem montar a provar | verbo | < 11 de 16 | ≥ 11: adotar mais M3 | — |
| Usabilidade: forma nota / liga página distante / explica ouvir e impor | usabilidade | ≥ 6 de 8 em cada | < 6 | — |
| Chamam de formulário, planilha ou aplicativo | usabilidade | ≤ 2 de 8 | ≥ 3 | — |
| Explicam os vinte minutos com a mentira **antes da reunião** (registrar antes de mostrar saídas) | descoberta | ≥ 3 de 8 | 1 ou 2 | 0: tirar A1b como solução central |

| Impor (GH-8, V0): há quem imponha e saiba o custo | escolha | entre 2 e 12 de 16 impõem e citam o custo | 0, 1, ou > 12 sem notar: rever a regra | — |
| Cartões (GH-10, V1): 4 pessoas com quatro, 4 com três | interface | com quatro, ≥ 3 de 4 acham palavra sem eliminar | senão: ajustar cartões | — |
| Silhuetas: cinco pessoas novas nomeiam ou descrevem cada quadro | legibilidade | nenhuma confusão entre dois personagens | qualquer confusão: redesenhar | — |

Se PH-2 falhar e PH-1 passar (só o grupo de dedução quer mais), **continuar** com mangá como cenário, não promessa. Se os dois grupos falharem, não há público primário: é o ★ da primeira linha.

Pela conta binomial, com interesse real de 30%, 50% e 70%, "≥ 5 em um dos dois grupos" passa em 11%, 59% e 96% das vezes. É um filtro grosso: aos 50% ainda é quase cara ou coroa.

**Pedido livre (V0c):** seguir se ≥ 9 de 16 no V0 quiserem digitar de novo **e** o dicionário acertar ≥ 80% das frases do V0c; cortar se ≤ 3 de 16 quiserem digitar ou o acerto ficar abaixo de 60%; no intervalo, ampliar o dicionário e repetir uma vez.

**Teto:** desembolso até G0 acima de R$ 10 mil para e decide ([roadmap §9.4](roadmap.md#94-tetos-de-desembolso-propostos)).

### G1 e G2 (provas e fatia)

| Métrica | Continuar | Reformular | Abandonar |
|---|---|---|---|
| Quadro e memória no Deck e PC mínimo | < 16,7 ms; < 512 MiB | uma semana de correções, depois web + Electron | as duas pilhas falham |
| Validador recusa erros plantados | 10 de 10 | < 10 | — |
| ★ Citam o quadro certo ao explicar o resultado (V2) | ≥ 12 de 16 | 9 a 11 | ≤ 8 |
| ★ Começam o segundo caso na hora | ≥ 10 de 16 | 7 a 9 | ≤ 6 |
| Terminam o caso sem ajuda da equipe | ≥ 14 de 16 | 11 a 13 | ≤ 10 |
| Nota de diversão (mediana, 1 a 7) | ≥ 5 | 4 | ≤ 3 |
| ★ Custo real por página (média, e uma de cada estilo) | ≤ 13 h | 13 a 17 h: cortar quadros de B (GDD §12) | algum estilo > 17 h: um estilo só |

### G3 e G4 (MVP)

| Métrica | Continuar | Reformular | Abandonar a campanha completa |
|---|---|---|---|
| ★ Retenção na sessão: chegam ao epílogo | ≥ 19 de 24 | 15 a 18 | ≤ 14 |
| ★ Retorno: em 7 dias, pedem ou abrem o caso extra oferecido | ≥ 10 de 24 | 6 a 9 | ≤ 5 |
| Contam uma discussão com autor e por que cederam | ≥ 16 de 24 | 11 a 15 | ≤ 10 |
| Chamam autores de obstáculos | < 12 de 24 | ≥ 12: reescrever | — |
| Escolha mais comum no Caso C | ≤ 80% | > 80% | — |
| Omissão igual entre quem viu os quatro problemas | ≤ 70% e a maioria explica | > 70% ou não explica | — |
| Impõem ao menos uma vez e citam o custo | 2 a 18 de 24 | fora disso: rever a regra | — |
| Inglês: provas continuam dedutíveis | 4 de 4 completam | ≥ 1 trava por tradução | — |
| Duração medida (hipótese: 60 a 125 min) | informativo: se > 1/3 termina em menos de 120 min, não cobrar pelo MVP | — | — |

### G-demo (público, antes de F3)

| Listas de desejos em 8 semanas ★ | Decisão |
|---|---|
| < 2.000 | Publicar como obra curta e parar |
| 2.000 a 6.999 | Publicar como obra curta; só seguir com dinheiro externo |
| 7.000 a 29.999 | Pode produzir o MVP como **projeto autoral com prejuízo esperado**, dentro do teto |
| ≥ 30.000 | Compatível com recuperar o desembolso da campanha (não o custo econômico, que pede ≥ 69.000) |

| Métrica da demo | Continuar | Reformular | Abandonar |
|---|---|---|---|
| Demo jogada → lista de desejos | ≥ 15% | 10% a 14% | < 10% |
| Mediana de jogo ÷ duração medida no V2 | ≥ 2/3 | 1/3 a 2/3 | < 1/3 |

Sem telemetria (ADR-08): usar os agregados que a Steam fornece; confirmar quais antes. Cálculo em [roadmap §12](roadmap.md#12-divulgação-sem-presumir-sucesso).

## 6. Custo dos testes

Incentivo + horas de facilitação e análise a R$ 90/h + materiais. Cálculo por script `[HIPÓTESE]`.

| Teste | Incentivo | Horas da equipe | Outros | Total |
|---|---:|---:|---:|---:|
| V0 (16 × R$ 60) | R$ 960 | 40 | R$ 200 (impressão) | R$ 4.760 |
| V0b e V1 (V1: 8 × R$ 60; V0b sem incentivo ou somado ao V1) | R$ 480 | 20 | R$ 100 | R$ 2.380 |
| V2 (16 × R$ 80) | R$ 1.280 | 40 | — | R$ 4.880 |
| V3 (24 × R$ 150) | R$ 3.600 | 60 | — | R$ 9.000 |
| V4 (arte de loja) | — | 30 | R$ 1.500 | R$ 4.200 |
| **Total (sem pedido livre)** | **R$ 6.320** | **190 h** | **R$ 1.800** | **R$ 25.220** |

O pedido livre (V0c e frases) soma R$ 1,5 / 2 / 3 mil e o teste de silhuetas ~R$ 300, ambos na linha de testes do [orçamento](roadmap.md#9-orçamento). O custo de construir o material (arte e programação) está no [backlog](roadmap.md#6-backlog-do-mvp).

## 7. O que as amostras não provam

Com 8 pessoas, "5 de 8" tem intervalo de 95% de cerca de 31% a 86% (Wilson); com 16, "10 de 16", de 39% a 82%; com 24, "16 de 24", de 47% a 82%. Os limiares servem para achar problema grave e decidir o próximo gasto, **não** para estimar mercado. Quem aceita testar tende a ser mais favorável; incentivo aumenta a gentileza. Por isso o pedido comportamental pesa mais que a nota.
