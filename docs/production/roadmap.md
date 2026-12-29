# Red Pen: roadmap, orçamento e modelo comercial

> Agente 8, 2026-12-29. Pré-produção: nada aqui foi implementado nem testado. Rótulos: `[FATO]` tem fonte (`P-xx`, [seção 14](#14-fontes), ou IDs de outros documentos); `[INFERÊNCIA]` é dedução; `[HIPÓTESE]` é premissa a testar. Testes e limiares: [validation.md](validation.md). Riscos: [risks.md](risks.md).

## 1. Decisões propostas

Todas dependem de aprovação humana (portão de saída do [plano](../PLAN.md)).

1. **Começar em papel.** Nenhum código antes do portão G0. O [pedido livre](../design/pedido-livre.md) também é testado em papel antes de programar.
2. **Primeiro degrau digital: "Última Prova"** (seção 2.1), sujeito à aprovação do responsável.
3. **Medir procura logo depois da fatia vertical** (demo e página de loja), antes de produzir o resto.
4. **Não vender o MVP como produto final.** A duração é de 60 a 125 min `[HIPÓTESE]`; a face pública é uma demo gratuita de um caso.
5. **Projeto autoral com prejuízo esperado.** No cenário base, a preço de mercado do trabalho, nem o MVP nem a campanha se pagam (seção 10). Gasta-se por decisão, dentro dos tetos da seção 9.4.

> Recalculado com o GDD corrigido (sem vales, sem cena extra e página dupla), o [pedido livre](../design/pedido-livre.md) incluído uma vez e o esforço técnico atual (37,5 a 69 semanas-pessoa).

## 2. Fases e portões

| Fase | O que se faz | Portão (critério em [validation.md](validation.md)) | Se não passar |
|---|---|---|---|
| **F0. Papel** | Caso B e um segundo caso em papel; teste de imagens e de nome; telas impressas; pedido livre com uma pessoa no lugar do jogo | **G0:** começam o segundo caso na hora e descrevem "provar" | Uma reformulação; duas falhas encerram |
| **F1. Provas de conceito** | Uma página de arte final **em cada um dos três estilos** e uma extra; PoC-1, PoC-2, PoC-3 | **G1:** nitidez, fluidez, validador, horas por estilo | Plano B técnico ([arquitetura](../technical/architecture.md#16-provas-de-conceito-após-aprovação)); um estilo só |
| **F2. Fatia vertical** | "Última Prova" (ou, se não aprovada, o Caso B com reunião e banca) | **G2:** compreensão, consequência, custo real por página | Reformular ou publicar e parar |
| **D. Demo e loja** | Página de loja, demo de um caso, listas de desejos; nome e contratos resolvidos | **G-demo:** procura fora do círculo de conhecidos | Publicar como obra curta e parar |
| **F3. Produção** | Demais casos, epílogo, salvamento; pedido livre se passou no papel | **G3:** MVP jogável do início ao fim | Cortar na ordem da seção 8 |
| **F4. Teste e idiomas** | Teste do MVP inteiro, inglês, acessibilidade, correções | **G4:** escolhas se dividem, duração medida | Ajustar antes de publicar |

### 2.1 "Última Prova" como primeiro degrau

Proposta da [revisão crítica](../research/agents/09-revisao-critica.md): um caso do farol, um traço só, 8 a 10 páginas, 4 problemas encadeados, um verbo (ligar duas pontas), duas correções à escolha com antes e depois; sem revista, vales, confiança ou pedido livre; web e gratuito. "Última Prova" é nome interno.

| | Última Prova | Fatia do Caso B |
|---|---|---|
| Custo econômico `[HIPÓTESE]` (otimista / base / conservador) | R$ 33 / 61 / 123 mil | R$ 68 / 152 / 311 mil (acumulado até G2) |
| Desembolso sem pagar fundadores | R$ 14 / 23 / 43 mil | ~R$ 57 mil na base |
| Testa o verbo | Sim, isolado | Sim |
| Testa negociação e consequência entre edições | Pouco / não | Parte / não |
| Risco de um artista imitar três traços | Não mede | Não mede além de F1 |

Base do cálculo: 120 h de arte, 240 h de programação, 110 h de design e roteiro, testes, tradução, nome e taxa da loja, contingência de 20%; faixas de 100–150 h, 200–320 h e 90–150 h. Semanas após G0, composição A: cerca de 11. **Avaliação:** recomendo. Custa menos da metade e responde à pergunta que está aberta (ligar duas pontas é divertido?). Perde a consequência entre edições, parte do diferencial, que passa a ser testada só em F3. Exige desenho de caso que ainda não está no GDD. A procura medida por ela vale para um jogo de dedução em páginas, não prova procura pelo jogo de editor.

## 3. Volume de ativos e casos

Três casos no MVP (A, B, C) e epílogo; dez na campanha completa `[HIPÓTESE]`.

| Item (MVP) | Qtd. | Origem | Conferência |
|---|---:|---|---|
| Páginas-base finalizadas | 24 | [GDD §12](../design/game-design-v1.md#12-mvp-e-ativos) | 8 + 8 + 8 ✓ |
| Quadros nas páginas-base | 80 | GDD | 29 + 27 + 24 ✓ |
| Páginas inteiras refeitas | 1 | GDD | 0 + 1 + 0; total finalizado **25** ✓ |
| Páginas a lápis | 3 | GDD | ✓ |
| Quadros isolados alterados | 12 | GDD | 2 + 6 + 4 ✓ |
| Recomposições sem desenho | 4 | GDD | 2 + 2 ✓ |
| Variantes de balões | 15 | GDD | 6 + 3 + 6 ✓ |
| Página de rosto da reserva | 1 | GDD | ✓ |
| Desenhos do pedido livre (20 coisas × 3 traços) | 60 | [pedido livre](../design/pedido-livre.md) | 60 × 2 h = 120 h ✓ |
| Palavras em português, com 20% de margem | ~11.370 + 3.000 | [Narrativa §6.4](../design/narrative.md#64-volume-de-texto) + pedido livre `[HIPÓTESE]` | A narrativa ainda não reflete os cortes; manter até revisar |
| Frases de carta do editor | 9 | GDD | 3 × 3 ✓ |
| Duração da 1ª partida | 60 a 125 min `[HIPÓTESE]` | GDD | (15–35) + (15–35) + (20–45) + 10 ✓ |

| Campanha completa [pós-MVP] | Qtd. | Conferência |
|---|---:|---|
| Páginas-base | 76 | 24 + 12 + 16 + 24 ✓ |
| Páginas finalizadas | ~80 `[HIPÓTESE]` | 76 + cerca de 1 extra por 24 |
| Palavras, com margem | ~35.800 | (9.472 + 20.349) × 1,2 = 35.785 ✓ |

**Arte, cenário base:** cesta de [direção visual §8](../design/visual-direction.md#8-custo-por-ativo) recalculada a 10 h por página: 25 × 10 + 3 × 3 + 12 × 2,5 + 186 = 475 h; itens fora da cesta (quinto retrato, rosto, miniaturas, recomposições, balões, rastro) ~40 h; guia de silhuetas ~10 h. O orçamento usa 525 / 650 / 830 h conforme o custo por página (10 / ~13 / 17 h) e retrabalho, **mais 120 / 130 / 150 h do pedido livre**: 645 / 780 / 980 h.

**Divergências:** a narrativa pede 5 retratos e a cesta visual orça 4 (somei o quinto); a narrativa e a cesta visual ainda não refletem os cortes; o exemplo de disco da arquitetura usa 36 páginas e é ilustrativo. Vale o GDD.

## 4. Equipe e papéis

| Papel | Responde por | Horas no MVP (otimista / base / conservador) `[HIPÓTESE]` |
|---|---|---|
| Programação | Domínio, visor, marcação, pedido livre, ferramentas, Steam | 1.500 / 2.130 / 2.760 (= 37,5 / ~53 / 69 semanas de 40 h, [arquitetura §12](../technical/architecture.md#12-esforço)) |
| Arte | Páginas, quadros, desenhos do pedido, mesa, retratos, capas | 645 / 780 / 980 |
| Roteiro | Falas, cartas, memorandos, dicionário | 190 / 290 / 420 |
| Design e produção | Casos, silhuetas, leitura cega, testes, cronograma | 310 / 476 / 704 |
| Som | 3.200 | 7.000 | 18.000 |
| QA | Percursos, saves, controle, frases | 110 / 200 / 320 |
| Divulgação | Loja, imagens, comunidade | 100 / 200 / 320 |
| **Total** | | **2.895 / 4.146 / 5.624** |

A direção (aprovar portões, contratos, marca, lojas) é do responsável humano. Inglês: tradutor contratado e revisor nativo.

| Composição | Quem | Capacidade semanal assumida `[HIPÓTESE]` |
|---|---|---|
| **A. Dupla + avulsos** | 1 programador-designer (também divulga), 1 ilustrador em tempo quase integral, roteirista avulso | 40 h + 30 h + 10 h |
| **B. Quatro pessoas** | 1,5 programador, ilustrador com assistente parcial, roteirista-designer-produtor-divulgador | 60 h + 50 h + 40 h |

## 5. Calendário relativo

Calculado por script: em cada fase, o papel mais carregado define a duração (horas ÷ capacidade × 1,15), mais semanas de espera (F0 2, F2 2, D 8, F4 3). Horas base (programação, arte, roteiro, design, divulgação): F0 0/30/20/70/0; F1 240/80/0/60/0; F2 460/190/70/60/50; D 120/20/0/20/50; F3 980/410/180/226/40; F4 330/50/20/60/60. F2 usa a fatia do Caso B; com "Última Prova" encurta.

| Fase (cenário base) | A: semanas | A: acumulado | B: semanas | B: acumulado |
|---|---:|---:|---:|---:|
| F0 papel | 5 | 5 | 5 | 5 |
| F1 provas | 9 | 14 | 5 | 10 |
| F2 fatia vertical | 19 | 33 | 11 | 21 |
| D demo e loja | 14 | **47** | 11 | **32** |
| F3 produção | 36 | 83 | 19 | 51 |
| F4 teste e idiomas | 16 | **99** | 10 | **61** |

Com todas as horas na razão da programação (×0,70 e ×1,30): **A: 76 a 124 semanas; B: 49 a 74**. A programação é quase sempre o caminho crítico; o ilustrador deve ser contratado **por entrega**. Não há datas.

## 6. Backlog do MVP

Estimativas em dias-pessoa (programação) ou horas (conteúdo), faixas `[HIPÓTESE]`. A programação (T-01 a T-15) soma 187,5 a 345 dias, ou 37,5 a 69 semanas, os blocos da [arquitetura §12](../technical/architecture.md#12-esforço). Responsáveis: **D** design/produção, **P** programação, **Ar** arte, **R** roteiro, **M** divulgação, **H** responsável humano.

### F0 e conteúdo

| ID | Tarefa | Quem | Faixa | Depende de | Aceite | Teste |
|---|---|---|---|---|---|---|
| B-00 | Pedido livre no papel: uma pessoa responde como o jogo; anotar toda frase escrita | D | 12–24 h | aprovação | Lista de frases e dicionário de rascunho | V0 e V0c ([validation](validation.md)) |
| B-01 | Caso B em papel, com duas versões das páginas alteradas | D, Ar | 30–50 h | aprovação | Problemas e pistas falsas legíveis em esboço | Leitura cega por 2 pessoas; depois V0 |
| B-02 | Teste de imagens e de descrição em uma frase | D | 8–16 h | — | Ordem alternada, respostas registradas | V0b |
| B-03 | Caso A em telas impressas | D, Ar | 16–30 h | G0 | Roteiro de [UX §13.2](../design/ux.md#132-roteiro-de-usabilidade) executável | V1 |
| B-04 | Quatro páginas de arte final, **ao menos uma de cada estilo** (Farol, Punho, Cozinha), para PoC-1 e h/página | Ar | 40–70 h | G0 | Regras de [arquitetura §5.1](../technical/architecture.md#51-resolução); horas anotadas **por estilo** | Leitura cega; cronômetro |
| B-05 | Roteiro final de B (depois A e C) | R, D | 120–260 h | G0 | Cada contestação tem razão, evidência e alternativa | Teste cego de voz (3 de 4 autores) |
| B-06 | Arte final: restante das 25 páginas, 3 a lápis, 12 quadros, variantes | Ar | 300–520 h | B-04, B-05 | Nomes de arquivo fixos; recorte não denuncia o erro | Validador de imagem; leitura cega por página |
| B-07 | Mesa, retratos (5), capas, cenas, interface; guia de silhuetas antes de qualquer página | Ar | 170–250 h | G0 (guia), G1 | Contrastes de [direção visual §7](../design/visual-direction.md#7-legibilidade-e-acessibilidade); cinco pessoas reconhecem cada personagem pela silhueta | Tons de cinza, texto a 200%, teste de silhueta e leitura cega |
| B-08 | Som e música | avulso | 40–120 h | G2 | Licença documentada; tudo desligável | Jogar sem som sem perder informação |
| B-10 | Pedido livre: 20 coisas em 3 traços | Ar | 120–150 h | G-demo, V0c | Desenho funciona sobre qualquer quadro previsto | Revisão em cada caso |
| B-11 | Pedido livre: dicionário PT e EN e respostas dos autores | R, D | 90–240 h | V0c | ≥ 80% de acerto em frases novas; texto digitado nunca repetido | Frases de um grupo que não ajudou a montar |
| B-09 | Tradução para inglês e revisão nativa | avulso | ~11.370 palavras | B-05 estável | Pistas continuam dedutíveis | PH-8: 4 pessoas jogam um caso traduzido |

### Programação

| ID | Tarefa | Quem | Dias | Depende de | Aceite | Teste |
|---|---|---|---|---|---|---|
| T-01 | PoC-1, 2 e 3 (descartáveis) | P | 15–25 | B-04 | Critérios de [arquitetura §16](../technical/architecture.md#16-provas-de-conceito-após-aprovação) | Medição no Deck e PC mínimo; 10 erros plantados |
| T-02 | Domínio e carga de conteúdo | P | 15–25 | G1 | Mesmas decisões dão o mesmo resultado | Unitários; os 6 percursos de [GDD §11](../design/game-design-v1.md#11-conferência-das-contas) |
| T-03 | Visor de página (zoom, camadas, memória) | P | 15–25 | G1 | Quadro < 16,7 ms; texturas < 512 MiB; UX-3 | Perfil na pior cena; capturas em 3 resoluções |
| T-04 | Marcação, ligação e pauta | P | 17,5–30 | T-02, T-03 | UX-1, UX-2, UX-9, UX-11 | Automatizado + percurso por controle |
| T-05 | Comparador antes e depois | P | 5–10 | T-03 | Zoom sincronizado, sem carregamento | Captura comparada |
| T-06 | Conversas | P | 7,5–15 | T-02 | Nenhuma fala contradiz o estado | Simulação de todos os ramos do caso |
| T-07 | Fechamento (C3 obrigatório), banca e rastro | P | 10–20 | T-02, T-04 | 32 páginas em todas as variantes; cinco estados; UX-6, UX-7 | Testes das contas de GDD §11 |
| T-08 | Salvamento e migração | P | 5–10 | T-02 | Gravação segura, 3 cópias, 3 perfis | Matar o processo ao salvar; abrir saves antigos |
| T-09 | Validador e simulador | P | 15–25 | T-02 (antes do 2º caso) | Recusa evidência ausente e caso sem saída | Casos quebrados de propósito |
| T-10 | Ferramenta de autoria | P | 15–30 | 1 caso feito à mão | Polígonos e versões sem editar coordenadas | Montar o Caso C só com ela |
| T-11 | Interface, controle, acessibilidade | P, D | 20–35 | T-04 | UX-4, UX-5, UX-8, UX-10, UX-12 | Só teclado, só controle, 200% |
| T-12 | Idiomas PT e EN | P | 5–10 | T-06 | Todo texto cabe no balão | Validador por idioma |
| T-13 | Steam, exportação, CI | P | 7,5–15 | T-02 | Builds Windows, Linux e web por linha de comando | CI verde de cópia limpa; sobreposição testada |
| T-14 | Correções após testes com jogadores | P, D | 20–40 | V2, V3 | Falhas que bloqueiam zeradas | Repetir o teste que falhou |
| T-15 | Pedido livre: reconhecimento, confirmação, campo de texto | P | 15–30 | T-04, V0c | Cartões sempre disponíveis; funciona offline; controle e leitor de tela | Banco de frases como teste automático; entradas vazias, longas e ofensivas |

### Publicação

| ID | Tarefa | Quem | Faixa | Depende de | Aceite | Teste |
|---|---|---|---|---|---|---|
| L-01 | Nome público e busca de marca (INPI, USPTO, JPO) | H | 8–24 h + taxas | antes da fase D | Parecer registrado | Busca em lojas e bases |
| L-02 | Contratos com cessão de direitos; registro de autoria dos ativos | H | 8–16 h + assessoria | antes de B-06 | Todo ativo com autor e licença | Auditoria da lista |
| L-03 | Página de loja, animação antes/depois, demo, kit de imprensa | M | 60–160 h | G2, L-01 | Duração declarada; declaração de IA conferida | V4 |

## 7. O que o MVP não fará

- Editor livre de quadros, desenho pelo jogador; compreensão de frase qualquer (o pedido livre tem vocabulário finito e só entra se passar no papel).
- IA em execução, casos aleatórios, modo infinito, criação de casos por usuários.
- Salários, impressão, mercado, funcionários, imprevistos sorteados.
- Contratação, capas ou encerramento de séries (tarefas 10 a 13 do GDD).
- Japonês, chinês, consoles, celular, dublagem, multijogador, conquistas elaboradas.
- Reiko em cena, assédio de leitores, história de Nao.
- Telemetria automática (ADR-08) e promessa de ser plenamente jogável por pessoas cegas.

## 8. Cortes se o orçamento estourar

1. Ferramenta de autoria (T-10): até 30 dias.
2. Pedido livre inteiro (B-10, B-11, T-15): cerca de R$ 57 mil na base.
3. Fechamento detalhado (parte de T-07).
4. Arte (GDD §12): trocar os 2 quadros "estragados" de B por recusa de Goro; depois retirar B2c (3 quadros). Restam 7 quadros isolados.
5. Não cortar: visor, marcação, validador, testes com jogadores.

## 9. Orçamento

Câmbio: **R$ 5,65 por dólar** `[HIPÓTESE]`; uma fonte registra fechamento de R$ 5,64 em 23/12/2026 (P-11). Não li a PTAX oficial.

### 9.1 Premissas de custo por hora `[HIPÓTESE]`

| Papel | Otimista | Base | Conservador | Referência |
|---|---:|---:|---:|---|
| Programação, design, roteiro | R$ 60 | R$ 90 | R$ 130 | Sem fonte confiável para hora em jogos |
| Arte | R$ 60 | R$ 90 | R$ 140 | Agregador indica R$ 47 (início) a R$ 176 (experiente) para ilustração em São Paulo (P-09) |
| Som | R$ 80 | R$ 100 | R$ 150 | Sem fonte |
| QA | R$ 30 | R$ 40 | R$ 55 | Sem fonte |
| Divulgação | R$ 50 | R$ 70 | R$ 100 | Sem fonte |

Conferência cruzada: uma pesquisa de 2023 nos EUA dá médias de US$ 95 por página a lápis e US$ 70 de arte-final (P-10), cerca de R$ 930 juntos. A base aqui equivale a ~13 h × R$ 90 = R$ 1.170 por página, sem letreiramento separado. É outro mercado; serve só de ordem de grandeza.

### 9.2 MVP completo (F0 a F4, com a demo)

Aqui "otimista" significa **custo baixo**.

| Item | Otimista | Base | Conservador |
|---|---:|---:|---:|
| Programação | 90.000 | 191.700 | 358.800 |
| Arte (com pedido livre) | 38.700 | 70.200 | 137.200 |
| Design e produção | 18.600 | 42.840 | 91.520 |
| Roteiro | 11.400 | 26.100 | 54.600 |
| Divulgação (trabalho) | 5.000 | 14.000 | 32.000 |
| Som | 3.200 | 7.000 | 18.000 |
| QA | 3.300 | 8.000 | 17.600 |
| Tradução EN (13.370 / 14.370 / 15.870 palavras × US$ 0,10 / 0,12 / 0,14, P-12) | 7.554 | 9.743 | 12.553 |
| Testes com jogadores (inclui pedido livre e silhuetas) e materiais de loja `[HIPÓTESE]` | 7.800 | 10.300 | 14.300 |
| Taxa Steam, US$ 100 (T-46) | 565 | 565 | 565 |
| Steam Deck | 4.000 | 5.000 | 6.000 |
| Software e ativos licenciados | 1.000 | 3.000 | 6.000 |
| Jurídico, contábil, marca | 3.000 | 6.000 | 12.000 |
| Contingência (10% / 20% / 30%) | 19.412 | 78.890 | 228.341 |
| **Total em R$** | **213.531** | **473.338** | **989.479** |
| **Total em US$** | **37.793** | **83.777** | **175.129** |
| **Desembolso em R$ se os fundadores não se pagam em programação, design, QA e divulgação** | **84.941** | **165.490** | **339.583** |

O pedido livre está **somado uma única vez**, dentro das linhas: 120/130/150 h de arte (as 120 h vêm de [pedido-livre.md](../design/pedido-livre.md)), 30/50/80 h de roteiro, 60/100/160 h de design, 30/60/100 h de QA, 2.000/3.000/4.500 palavras, testes, e 3 a 6 semanas de programação já contidas nas 37,5 a 69. As horas de roteiro são de **escrita humana do zero** (~34 a 75 palavras/h), não de revisão de texto de IA (R-07).

Os testes-base custam R$ 25 mil em [validation.md](validation.md#6-custo-dos-testes), mais pedido livre e silhuetas; a linha acima cobre incentivos e materiais, e as horas de facilitação estão em design e produção.

### 9.3 Degraus

| Até onde se gasta (econômico) | Otimista | Base | Conservador |
|---|---:|---:|---:|
| F0 (papel, com pedido livre) | ~R$ 13 mil | ~R$ 17 mil | ~R$ 24 mil |
| "Última Prova" (degrau isolado) | R$ 33 mil | R$ 61 mil | R$ 123 mil |
| Fatia do Caso B até G2 | R$ 73 mil | R$ 163 mil | R$ 333 mil |
| MVP completo | R$ 214 mil | R$ 473 mil | R$ 989 mil |
| Campanha completa, total acumulado | R$ 353 mil | R$ 798 mil | R$ 1,72 milhão |
| Campanha completa, em US$ | 62.465 | 141.320 | 304.725 |

A campanha soma ao MVP: cerca de 55 páginas finalizadas (× 10/13/17 h × 1,25), 24.430 palavras, 8/14/22 semanas de programação, design, QA, som e divulgação. O pedido livre conta só o conteúdo do MVP. `[HIPÓTESE]`, a refazer com o custo medido.

### 9.4 Tetos de desembolso propostos

Para **aprovação do responsável**. Valem dinheiro pago a terceiros, acumulado; atingiu o teto ou o prazo, para e decide.

| Degrau | Teto | Prazo máximo |
|---|---:|---:|
| Até G0 | R$ 10 mil | 10 semanas |
| Até G-demo, com "Última Prova" | R$ 40 mil | 30 semanas |
| Até G-demo, com a fatia do Caso B | R$ 70 mil | 50 semanas |
| MVP (até G4) | R$ 180 mil | 110 semanas |
| Campanha | R$ 380 mil, só com listas de desejos compatíveis ou dinheiro externo | a definir |

## 10. Receita e ponto de equilíbrio

### 10.1 Fórmula

```
líquido por cópia (R$) = preço cheio US$ × f_mix × (1 − imposto de venda) × (1 − reembolso)
                         × 0,70 × (1 − 0,30 × parcela_EUA) × 5,65 × (1 − tributo BR)
receita = líquido por cópia × cópias
equilíbrio = custo ÷ líquido por cópia
```

| Premissa `[HIPÓTESE]` | Conservador | Base | Otimista | Apoio |
|---|---:|---:|---:|---|
| `f_mix`: preço médio obtido (regional e promoções) | 0,55 | 0,65 | 0,75 | Sem fonte para este jogo |
| Imposto de venda retido pela loja (VAT e afins) | 12% | 10% | 8% | P-05 cita 10% a 20% em muitos países |
| Reembolso, MVP | 20% | 12% | 9% | Mediana de 9,5% em pesquisa com ~150 devs (P-03); jogo curto tende a pior |
| Reembolso, campanha | 12% | 10% | 7% | Idem |
| Parte da Valve | 30% | 30% | 30% | P-02; faixas menores só acima de US$ 10 milhões |
| Parcela de vendas nos EUA com retenção de 30% | 40% | 35% | 30% | P-06; Brasil sem tratado com os EUA, a confirmar |
| Tributo efetivo no Brasil | 12% | 8% | 5% | P-07, P-08; depende de anexo e fator R; exportação pode excluir PIS, Cofins e ISS |
| Cópias, MVP (vida útil) | 800 | 3.000 | 10.000 | Estimativas de terceiros dão mediana indie de 500 a 2.000 (P-13) |
| Cópias, campanha | 1.500 | 6.000 | 25.000 | Sem fonte; ver aviso abaixo |

As cópias são a premissa mais frágil. A faixa de 20 a 60 cópias por avaliação aplicada a *The Manga Works* daria 5.900 a 17.800 ([mercado §8](../research/market.md#8-existe-mercado)), um aviso de ordem de grandeza e não uma meta. A maioria dos lançamentos vende pouco.

### 10.2 Resultado (script)

| Produto e cenário de receita | Líquido/cópia | % do preço cheio | Cópias | Receita | Resultado contra custo otimista / base / conservador |
|---|---:|---:|---:|---:|---|
| MVP a US$ 7,99, conservador | R$ 9,48 | 21% | 800 | R$ 7,6 mil | −206 / −466 / −982 mil |
| MVP, base | R$ 13,39 | 30% | 3.000 | R$ 40 mil | −173 / −433 / −949 mil |
| MVP, otimista | R$ 17,15 | 38% | 10.000 | R$ 172 mil | −42 / −302 / −818 mil |
| Campanha a US$ 14,99, conservador | R$ 19,55 | 23% | 1.500 | R$ 29 mil | −324 / −769 / −1.692 mil |
| Campanha, base | R$ 25,70 | 30% | 6.000 | R$ 154 mil | −199 / −644 / −1.567 mil |
| Campanha, otimista | R$ 32,89 | 39% | 25.000 | R$ 822 mil | **+469 / +24** / −899 mil |

O líquido de 21% a 39% do preço cheio fica abaixo da faixa de 40% a 55% estimada por uma ferramenta (P-05), porque aqui também saem retenção dos EUA e tributo brasileiro.

**Ponto de equilíbrio, em cópias (premissas de receita base):**

| Custo a recuperar | MVP a US$ 7,99: otimista / base / conservador | Campanha a US$ 14,99: otimista / base / conservador |
|---|---|---|
| Econômico (todas as horas pagas) | 15.948 / 35.351 / 73.897 | 13.733 / 31.069 / 66.993 |
| Só desembolso (fundadores sem salário) | 6.344 / 12.360 / 25.361 | 6.752 / 13.693 / 28.604 |

Preço do MVP no custo base: US$ 4,99 pede 56.603 cópias; US$ 7,99, 35.351; US$ 9,99, 28.273.

`[INFERÊNCIA]` Só há lucro com vendas muito acima da mediana **e** custo baixo ou base. O projeto faz sentido como obra de baixo desembolso, com financiamento externo (edital, publisher) ou como aposta declarada; não como fonte de renda previsível. Fora da conta: parte de publisher, custo de capital, IR sobre distribuição de lucros, chargebacks além do reembolso.

## 11. Modelos comerciais e o destino do MVP

### Preços de referência (CSV, preço cheio, coletados em 2026-12-29)

| Jogo | US$ | R$ | Avaliações |
|---|---:|---:|---:|
| Magazine Mogul (M-10) | 8,99 | 33,99 | 59 |
| Front Page (M-13) | 8,99 | 30,99 | 28 |
| Duck Detective (M-63) | 9,99 | 32,99 | 6.880 |
| Papers, Please (M-48) | 9,99 | 32,99 | 81.308 |
| Storyteller (M-26) | 14,99 | 43,99 | 9.871 |
| Strange Horticulture (M-65) | 15,99 | 49,99 | 16.588 |
| The Case of the Golden Idol (M-58) | 17,99 | 37,99 | 11.364 |
| The Roottrees are Dead (M-61) | 19,99 | 59,99 | 11.000 |

Sugestão `[HIPÓTESE]`: campanha a US$ 14,99 (R$ 43,99); se o MVP for vendido, US$ 7,99 (R$ 26 a 27).

### Modelos

| Modelo | A favor | Contra | Veredito |
|---|---|---|---|
| Premium do MVP (60–125 min) | Receita cedo | Cabe na janela de reembolso; queixa de duração; equilíbrio de 35 mil cópias na base | Só se não houver como financiar mais, com duração declarada |
| **Demo gratuita de um caso + premium da campanha** | Mede procura antes de gastar; o jogador testa o verbo | Demo custa acabamento; demanda pode não vir | **Recomendado** |
| Episódico (uma edição por vez) | Receita parcial | Consequência entre edições fica presa; cada episódio é mais curto que o reembolso | Rejeitado |
| Acesso antecipado | Financia e testa | Conteúdo finito se gasta na primeira passada | Rejeitado |
| Web gratuita ou "pague quanto quiser" | Alcance e teste barato | Receita quase nula | Só para teste |
| Publisher ou edital | Reduz risco do responsável | Exige fatia vertical; cede parte da receita | Procurar após G2 |

### A tensão da duração

`[FATO]` A Steam reembolsa, a pedido, compras dentro de 14 dias com menos de 2 horas de uso (P-01). `[HIPÓTESE]` O MVP dura de 60 a 125 min: quase toda ou toda a experiência cabe em menos de 2 h, e quem terminar pode pedir o dinheiro de volta. `[FATO]` Em *Storyteller*, 52 de 100 negativas recentes citam preço, duração ou rejogabilidade ([público §2.3](../research/audience.md#23-temas-nas-negativas-em-inglês)).

Não alongar com espera, releitura obrigatória ou fala lenta. As saídas são: não cobrar pelo MVP; cobrar só por algo com mais casos; declarar a duração. Seis edições dariam cerca de 4 h `[HIPÓTESE]`.

**Recomendação:** MVP como **teste fechado**, depois **demo pública de um caso** (15 a 45 min, a cronometrar), logo após G2: "Última Prova" ou o Caso B. Vender apenas a campanha, se os portões passarem; "Última Prova" pode virar série paga de casos curtos se houver procura.

## 12. Divulgação, sem presumir sucesso

- **Promessa principal:** dedução em páginas ilustradas; a redação de mangá é cenário (teste PH-4). Evitar "tycoon" e "gestão".
- **Ativo central:** animação curta de antes e depois, entendida sem texto.
- **Canais:** página na Steam cedo; demo e Steam Next Fest; comunidades de dedução e de quadrinhos, respeitando as regras; artistas como leitores de teste; imprensa e criadores de jogos de raciocínio; português e inglês. Nenhum canal garante alcance.
- **Referência de funil, não meta do projeto:** pesquisa do Next Fest de junho de 2026 indica que a demo mediana levou 19,3% dos jogadores à lista de desejos (P-15). Para jogos com 25 mil ou mais desejos, a conversão mediana na primeira semana foi 0,15 (0,10 acima de US$ 10) (P-14); jogos pequenos podem se comportar de outro modo.
- **Orçamento:** a tabela 9.2 tem trabalho de divulgação e materiais, **sem anúncios pagos**.
- **Listas de desejos e equilíbrio** `[HIPÓTESE]`: vida útil ≈ 3 × a primeira semana (um estudo de cauda longa dá 2,3× do primeiro mês ao fim do 2º ano, P-17) e conversão de 0,10 a 0,15. Recuperar o **desembolso** da campanha pede 30 a 46 mil desejos; o custo econômico, 69 a 104 mil. Os 7.000 de G-demo equivalem a cerca de 2.100 a 3.150 cópias (R$ 54 a 81 mil): **mostram procura, não viabilidade**.

## 13. Matriz de escopo

Notas de 1 a 5, maior é melhor (custo e risco menores, nota maior): julgamento deste agente `[INFERÊNCIA]`. **E1:** um caso, gratuito. **E2:** dois casos e epílogo. **E3:** três edições (D-05). **E4:** seis edições direto.

| Critério | Peso | E1 | E2 | E3 | E4 |
|---|---:|---:|---:|---:|---:|
| Aprende cedo se o verbo funciona | 20 | 5 | 4 | 3 | 1 |
| Testa a consequência (diferencial) | 20 | 2 | 4 | 5 | 5 |
| Custo baixo | 20 | 5 | 4 | 3 | 1 |
| Prazo seguro | 10 | 5 | 4 | 3 | 1 |
| Potencial de venda | 15 | 1 | 2 | 3 | 5 |
| Duração compatível com cobrar | 10 | 1 | 1 | 2 | 5 |
| Risco de arte | 5 | 5 | 4 | 3 | 1 |
| **Média ponderada** | 100 | **3,40** | **3,40** | **3,30** | **2,80** |

| Sensibilidade (script) | E1 | E2 | E3 | E4 |
|---|---:|---:|---:|---:|
| Pesos iguais | 3,43 | 3,29 | 3,14 | 2,71 |
| Foco comercial (5/10/10/5/40/25/5) | 2,10 | 2,45 | 2,95 | **4,00** |
| Foco em validação (35/30/15/10/5/0/5) | **3,90** | **3,90** | 3,60 | 2,40 |
| "Testa consequência" triplicado | 3,00 | 3,57 | **3,79** | 3,43 |
| "Aprende cedo" triplicado | **3,86** | 3,57 | 3,21 | 2,29 |
| "Potencial de venda" triplicado | 2,85 | 3,08 | 3,23 | **3,31** |
| Sorteio uniforme de pesos, 100 mil vezes: % em 1º | 59,6 | 6,8 | 10,2 | 23,5 |
| Pesos ±50% em torno do proposto: % em 1º | 50,1 | 29,8 | 19,4 | 0,7 |

"Última Prova" (E0) nesta matriz, com notas 5, 1, 5, 5, 1, 1, 5, dá **3,20**: perde de E1 só em consequência, e as notas não distinguem que E0 é mais barata que E1.

**Leitura.** E1, E2 e E3 estão praticamente empatadas; a matriz **não** prova que três edições sejam o melhor escopo. E3 lidera quando a consequência pesa muito, que é o argumento de D-05. E4 só vence com foco comercial, e exige gastar antes de saber. Decisão: **E0 ou E1 como portão, E3 como MVP, E4 condicionada**. E2 é a saída se o custo por página medido estourar: perde o Caso C, que testa mediação e prazo.

## 14. Fontes

Acesso em 2026-12-29. "Resultado de busca": só o resumo do buscador foi lido.

| ID | Título | URL | Profundidade |
|---|---|---|---|
| P-01 | Steam Refunds | https://store.steampowered.com/steam_refunds/ | página |
| P-02 | New Valve Agreement Gives Developers a Bigger Share of Profits (Fortune, 2018) | https://fortune.com/2018/12/01/steam-valve-developer-revenue-agreement/ | resultado de busca |
| P-03 | Steam refunds: how many should you expect? (GameDiscoverCo) | https://newsletter.gamediscover.co/p/steam-refunds-how-many-should-you | resultado de busca |
| P-05 | Steam Revenue Share (Steam Page Analyzer); Game refunds and getting to net (Game Developer) | https://www.steampageanalyzer.com/blog/steam-revenue-share-explained · https://www.gamedeveloper.com/business/game-refunds-the-hidden-costs-of-getting-to-net-on-steam-2 | resultado de busca |
| P-06 | Steamworks, Tax FAQ | https://partner.steamgames.com/doc/finance/taxfaq | resultado de busca |
| P-07 | Exportação de serviços no Simples Nacional | https://razonet.com.br/contabilidade-digital/exportacao-de-servicos-no-simples-nacional-quais-tributos-saem-do-das-e-como-declarar | resultado de busca |
| P-08 | Tabela Simples Nacional 2026, serviços | https://agilize.com.br/artigos/tabela-simples-nacional-servicos-2026/ | resultado de busca |
| P-09 | Quanto cobra um ilustrador em São Paulo | https://www.freelasemcrise.com.br/quanto-cobra/ilustrador-artista/sao-paulo | resultado de busca |
| P-10 | Cartoonist Cooperative, 2023 Comics Worker Survey | https://cartoonist.coop/wp-content/uploads/2024/04/coop_US_work_survey_2023_R3.pdf | resultado de busca |
| P-11 | Dólar fecha a R$ 5,64 (23/12/2026) | https://brasil61.com/n/preco-do-dolar-cai-0-10-e-fecha-a-r-5-64-euro-recua-para-r-6-03-bras2617686.amp | resultado de busca |
| P-12 | Allcorrect, Localization Pricing (origem em inglês; o par português–inglês não aparece) | https://allcorrectgames.com/localization-pricing/ | resultado de busca |
| P-13 | Indie Game Sales Statistics (estimativa de terceiro) | https://www.steampageanalyzer.com/blog/indie-game-sales-statistics | resultado de busca |
| P-14 | GameDiscoverCo, State of Steam Wishlist Conversions (2024–2025) | https://gamedevreports.substack.com/p/gamediscoverco-the-state-of-steam | resultado de busca |
| P-17 | GameDiscoverCo, The long tail of Steam | https://gamedevreports.substack.com/p/gamediscoverco-the-long-tail-of-steam | resultado de busca |
| P-15 | Nobody plays demos and that is ok (How To Market A Game) | https://howtomarketagame.com/2026/06/30/nobody-plays-demos-and-that-is-ok/ | resultado de busca |

A taxa de US$ 100 vem de T-46, na [viabilidade técnica](../research/agents/07-viabilidade-tecnica.md#fontes).
