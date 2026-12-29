# Plano de validação

> Agente 8, 2026-12-29. Nenhum teste foi feito. Hipóteses e limiares são propostas `[HIPÓTESE]` para decidir, não referências do setor. Os limiares ficam **fixados antes do teste**; mudá-los depois de ver o resultado invalida o portão.

## 1. Hipóteses consolidadas

Reúnem as do [plano](../PLAN.md) (H), [GDD](../design/game-design.md#13-hipóteses-a-testar) (GH), [público](../research/audience.md#9-hipóteses-e-testes-baratos) (PH), [mercado](../research/market.md#9-o-que-faria-mudar-o-veredito), [UX](../design/ux.md#13-aceite-e-teste), [narrativa](../design/narrative.md#11-critérios-de-aceite-da-narrativa), [direção visual](../design/visual-direction.md#10-recomendação) e [arquitetura](../technical/architecture.md#16-provas-de-conceito-após-aprovação).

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
| VH-13 | Escolhas do Caso C, omissões e 4 vales geram decisão real | GH-7, GH-8, GH-9 | V3 |
| VH-14 | Duração e preço são aceitos | H-03, PH-6 | V3 |
| VH-15 | A lógica sobrevive à tradução | PH-8 | V3 |
| VH-16 | A página é o gargalo de custo e cabe no orçamento | H-04 | B-04, F2 |
| VH-17 | A página é nítida e fluida no PC e no Deck | PoC-1 | F1 |
| VH-18 | Há procura fora do círculo de conhecidos | PH-7 | V4 |

## 2. Testes por fase

| Teste | Fase | Material | Pessoas | Duração |
|---|---|---|---|---|
| **V0 papel** | F0 | Caso B; uma página também em versão de montagem (M3), ordem alternada | 16: 8 fãs de dedução que não leem mangá e 8 leitores de mangá | 45 min |
| **V0b imagens** | F0 | Três artes e duas frases, ordem alternada; animação antes/depois desenhada em quadros | 10 (podem ser novas; não reutilizar V0) | 15 min |
| **V1 usabilidade** | F0/F1 | Caso A em telas impressas | 8: 4 leem mangá, 4 não; ao menos 2 com necessidade de acesso | 45 min |
| **V2 fatia** | F2 | Caso B digital com arte final, um Deck físico | 16 novas | 60 min |
| **V3 MVP** | F4 | Três edições; 4 pessoas na versão em inglês | 24 novas | 150 min e contato 7 dias depois |
| **V4 público** | F5 | Página de loja e demo | quem chegar | 4 a 8 semanas |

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
7. **Pedido comportamental:** "Há um próximo caso de 20 min. Quer fazer agora, receber depois ou parar?" Só depois, notas de 1 a 7 e preço máximo.

Facilitador não defende o jogo. Quando possível, uma segunda pessoa codifica as respostas.

## 5. Métricas e limiares

**Continuar:** todos os limiares "continuar" do portão. **Reformular:** algum indicador essencial (★) na faixa intermediária ou pior; muda-se uma coisa e testa-se de novo com gente nova. **Abandonar:** ★ abaixo do piso, ou duas reformulações sem passar.

### G0 (V0, V0b, V1)

| Métrica | Tipo | Continuar | Reformular | Abandonar |
|---|---|---|---|---|
| ★ Querem outro caso (escolhem fazer ou receber), em cada grupo de 8 | diversão | ≥ 5 de 8 em ao menos um grupo | 3 ou 4 de 8 no melhor grupo | ≤ 2 de 8 nos dois grupos |
| ★ Explicam a mudança citando um quadro | compreensão | ≥ 11 de 16 | 7 a 10 | ≤ 6 |
| Descrevem como provar ou convencer | compreensão | ≥ 9 de 16 | 6 a 8 | — (reformular sempre abaixo de 6) |
| Erram a ordem mesmo após o guia | compreensão | ≤ 1 de 8 sem hábito de mangá | 2 ou 3 | — |
| Chamam pista de pegadinha ou a saída de arbitrária | justiça | < 8 de 16 | ≥ 8 | — |
| Encontram a relação entre os quadros na arte A | legibilidade | ≥ 7 de 10 | < 7: rever arte | — |
| Preferem montar a provar | verbo | < 11 de 16 | ≥ 11: adotar mais M3 | — |
| Usabilidade: forma nota / liga página distante / explica perguntar e prescrever | usabilidade | ≥ 6 de 8 em cada | < 6 | — |
| Chamam de formulário, planilha ou aplicativo | usabilidade | ≤ 2 de 8 | ≥ 3 | — |
| Consideram a mentira de Tetsu | descoberta | ≥ 3 de 8 | 1 ou 2 | 0: tirar A1b como solução central |

Se PH-2 falhar e PH-1 passar (só o grupo de dedução quer mais), **continuar** com mangá como cenário, não promessa. Se os dois grupos falharem, não há público primário: é o ★ da primeira linha.

### G1 e G2 (provas e fatia)

| Métrica | Continuar | Reformular | Abandonar |
|---|---|---|---|
| Quadro e memória no Deck e PC mínimo | < 16,7 ms; < 512 MiB | uma semana de correções, depois web + Electron | as duas pilhas falham |
| Validador recusa erros plantados | 10 de 10 | < 10 | — |
| ★ Citam o quadro certo ao explicar o resultado (V2) | ≥ 12 de 16 | 9 a 11 | ≤ 8 |
| ★ Querem outro caso | ≥ 10 de 16 | 7 a 9 | ≤ 6 |
| Terminam o caso sem ajuda da equipe | ≥ 14 de 16 | 11 a 13 | ≤ 10 |
| Nota de diversão (mediana, 1 a 7) | ≥ 5 | 4 | ≤ 3 |
| ★ Custo real por página (média de ≥ 6) | ≤ 13 h | 13 a 17 h: cortar A3b e B3c | > 17 h sem verba: reduzir para E2 ou só demo |

### G3 e G4 (MVP)

| Métrica | Continuar | Reformular | Abandonar a campanha completa |
|---|---|---|---|
| ★ Retenção na sessão: chegam ao epílogo | ≥ 19 de 24 | 15 a 18 | ≤ 14 |
| ★ Retorno: em 7 dias, pedem ou abrem o caso extra oferecido | ≥ 10 de 24 | 6 a 9 | ≤ 5 |
| Contam uma discussão com autor e por que cederam | ≥ 16 de 24 | 11 a 15 | ≤ 10 |
| Chamam autores de obstáculos | < 12 de 24 | ≥ 12: reescrever | — |
| Escolha mais comum no Caso C | ≤ 80% | > 80% | — |
| Omissão igual entre quem viu os quatro problemas | ≤ 70% e a maioria explica | > 70% ou não explica | — |
| Terminam com 2 ou mais vales sem ver uso | < 12 de 24 | ≥ 12: testar 3 vales | — |
| Inglês: provas continuam dedutíveis | 4 de 4 completam | ≥ 1 trava por tradução | — |
| Duração: parte que termina em menos de 120 min | informativo: se > 1/3, não cobrar pelo MVP | — | — |

### G5 (público)

| Métrica | Continuar | Reformular | Abandonar a campanha completa |
|---|---|---|---|
| ★ Listas de desejos em 8 semanas | ≥ 7.000 | 2.000 a 6.999: nova página, nova imagem, mais 8 semanas ou buscar publisher | < 2.000 |
| Demo jogada → lista de desejos | ≥ 15% | 10% a 14% | < 10% (reformular a demo antes) |
| Mediana de jogo na demo | ≥ 25 min | 15 a 24 | < 15 |

Sem telemetria (ADR-08): usar os números agregados que a Steam fornece ao desenvolvedor; confirmar quais antes. O limiar de 7.000 decorre de [roadmap §12](roadmap.md#12-divulgação-sem-presumir-sucesso) e não garante vendas.

## 6. Custo dos testes

Incentivo + horas de facilitação e análise a R$ 90/h + materiais. Cálculo por script `[HIPÓTESE]`.

| Teste | Incentivo | Horas da equipe | Outros | Total |
|---|---:|---:|---:|---:|
| V0 (16 × R$ 60) | R$ 960 | 40 | R$ 200 (impressão) | R$ 4.760 |
| V0b e V1 (V1: 8 × R$ 60; V0b sem incentivo ou somado ao V1) | R$ 480 | 20 | R$ 100 | R$ 2.380 |
| V2 (16 × R$ 80) | R$ 1.280 | 40 | — | R$ 4.880 |
| V3 (24 × R$ 150) | R$ 3.600 | 60 | — | R$ 9.000 |
| V4 (arte de loja) | — | 30 | R$ 1.500 | R$ 4.200 |
| **Total** | **R$ 6.320** | **190 h** | **R$ 1.800** | **R$ 25.220** |

O custo de construir o material (arte e programação) está no [backlog](roadmap.md#6-backlog-do-mvp).

## 7. O que as amostras não provam

Com 8 pessoas, "5 de 8" tem intervalo de 95% de cerca de 31% a 86% (Wilson); com 16, "10 de 16", de 39% a 82%; com 24, "16 de 24", de 47% a 82%. Os limiares servem para achar problema grave e decidir o próximo gasto, **não** para estimar mercado. Quem aceita testar tende a ser mais favorável; incentivo aumenta a gentileza. Por isso o pedido comportamental pesa mais que a nota.
