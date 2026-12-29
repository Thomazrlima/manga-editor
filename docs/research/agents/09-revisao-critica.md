# Agente 9: teste de originalidade e revisão crítica

Data: 2026-12-29. Revisão de `docs/PLAN.md`, `research/`, `design/` (com PNGs), `technical/` e `production/`. Nenhum jogador viu nada; o "jogar" abaixo é leitura das regras. Não editei outros arquivos.

## Veredito

**Não aprovar para produção.** Aprovar somente o teste em papel (F0), depois de corrigir R-01 a R-03 (mudanças de texto e regra, baratas).

- **Originalidade:** não achei jogo de editar página de mangá alheia com prova e negociação. A combinação continua sem concorrente encontrado, o que não prova demanda.
- **Design:** o verbo anunciado, "marcar, provar, pedir", é opcional pelas próprias regras (R-01).
- **Negócio:** os documentos gastam quase todo o orçamento antes de medir demanda (R-02).

## Achados

### Bloqueiam

**R-01. "Prescrever" elimina o "provar".**
- Evidência: `design/game-design-v1.md` §2.1: "**Prescrever:** basta uma marca. O autor cumpre, mesmo que a ideia seja ruim. Se tocar no seu ponto de honra, a confiança cai um nível." `design/ux.md` §7.3: "Ou leve só a marca, para prescrever."
- Jogada: no Caso B, marcar três quadros e prescrever B1a, B4a e B3b dá +3, com 3 dias e 0 vale (tabela "Sem a travessia"). Nenhuma toca o preto chapado ou a deformação de Goro. Não há segunda ponta nem cartão. No Caso A, A1a, A2a e A3a por prescrição também dão +3.
- O menu de opções aparecer para uma marca solitária ainda confirma que ali há problema: é um detector de erros por chute.
- Do outro lado, com prova completa não há razão para prescrever: perguntar nunca baixa a confiança e ainda permite escolher qualquer saída. A escolha de postura não tem troca.
- Correção: retirar "prescrever" com uma marca. Toda nota exige duas pontas; a postura só muda **quem escolhe a solução** (o autor propõe, ou você impõe e paga em confiança sempre). Se mantiver a marca solitária, ela não abre opções prontas e vale no máximo 0.
- Quem: Agente 3; depois 6 (UX) e 4 (narrativa).

**R-02. A demanda só é medida depois de gastar quase tudo, e os limiares não protegem a decisão.**
- Evidência: `production/roadmap.md` §2: a demo pública (F5/G5) vem depois de F3 (Casos A e C) e F4 (inglês). §9.3: até a fatia vertical, R$ 152 mil; MVP até G5, R$ 407 mil. §10.2: receita base do MVP, R$ 40 mil, e a recomendação é nem vendê-lo. A demo tem **um** caso, que já existe em G2.
- `validation.md` G5: "Continuar" com 7.000 listas de desejos. Pela conversão citada no roadmap §12 (0,10 a 0,15), são cerca de 700 a 1.050 vendas na primeira semana. O equilíbrio base da campanha é 29.051 cópias (13.494 só o desembolso). Passar no portão não indica viabilidade.
- G0: "querem outro caso" conta "fazer **ou receber** depois". Pedir para receber não custa nada. Com 8 por grupo e ≥ 5 em **um** dos dois, um conceito que só metade quer passa em 59% das vezes; o piso de abandono (≤ 2 nos dois) dispara em 2%. Com interesse real de 30%, abandona em 30% (conta binomial).
- Não há critério de abandono por dinheiro (teto de gasto ou data).
- Correção: levar a demo e a página de loja para logo após G2, antes de F3. Contar em G0 só quem **começa** o segundo caso na hora. Fixar teto de desembolso por degrau. Declarar quantas listas de desejos seriam compatíveis com o equilíbrio, ou dizer que o projeto é autoral e perde dinheiro por decisão.
- Quem: Agente 8 e responsável.

**R-03. Armadilha no Caso C: o aviso de prazo chega quando já não dá para agir.**
- Evidência: GDD §10: "Se nenhuma nota tratar C3, vale 'não decidir'", que dá −1 e **Saku Fechado**. §2.1: "Não pode criar notas novas depois da reunião." `ux.md` §7.4: o varal só avisa "Estas páginas vão à gráfica assim" **antes de fechar o calendário**, ou seja, depois da reunião.
- O jogador precisa adivinhar que um problema de produção se registra como "efeito no leitor" (*não dá tempo*) e ocupa uma das três linhas. P5-Q4 incompleto é visível, mas a regra não é.
- Correção: C3 é uma decisão obrigatória fora da pauta (todos decidem o fechamento), ou a reunião não encerra sem ela. Isso também libera a linha para C1, C2 e C4 (rever R-05).
- Quem: Agentes 3 e 6.

### Corrigir antes de aprovar

**R-04. O jogo entrega a solução depois da prova, e a regra de acerto não existe.**
- Evidência: GDD §6 e `ux-04-pauta-reuniao.png`: o botão já traz "Tetsu errou ou mentiu?", e Natsume diz "Se ele mentiu..." antes de qualquer escolha. GH-4 e o G0 ("Consideram a mentira de Tetsu"; 0 tira A1b) passam a ser impossíveis de falhar, porque a tela escreve a hipótese.
- Não há regra para os **sete cartões**: o GDD nunca diz se o cartão errado torna a prova fraca, nem define "prova fraca" ou "prova completa". Se o cartão vale, há ambiguidade (*sobra* ou *entrega cedo* em C4; *confunde* ou *perde força* em B3) e tentativa. Se não vale, é enfeite de um passo.
- Correção: tabela por problema com pares aceitos e cartões aceitos (mais de um). Pergunta-chave com texto neutro ("O que aconteceu às nove e meia?"); as saídas só depois da resposta do autor. No teste, medir se a pessoa diz "mentiu" **antes** da reunião.
- Quem: Agentes 3 e 6.

**R-05. Verba, omissão e terceira edição quase não têm efeito.**
- Evidência (GDD §9 a §11): +3 nas três edições custa **1 vale de 4** (A preciso, 0; B1a+B4a+B3b, 0; C1a+C2a+C3b, 1; com Goro o saldo é o mesmo). O documento mostra 2 como o percurso preciso.
- A revista começa em *Por um fio*. Dois +3 (nº 312 e 313) já dão *Firme*, o teto. Na nº 314 um bom jogador não tem nada a ganhar no estado; o pior seria descer um degrau.
- Em B e C o pior dos três não centrais é descartado: achar 3 de 4 dá a nota máxima. A omissão que GH-9 quer "sentida" só muda uma carta.
- No B, B1a+B2b+B3b (+3) gasta 1 vale e devolve 1 (Goro, *Aberto*): domina quem achou B2.
- Correção: cortar vales e dias do MVP (preferível), ou dar aos vales um segundo uso que dispute de verdade e tirar o teto antes da nº 314.
- Quem: Agente 3.

**R-06. Pistas e leitura com risco de injustiça.**
- Tetsu (P4-Q1) e Shiho (P1-Q2) aparecem como a **mesma silhueta encapuzada** em `ux-03`, `ux-04` e `ux-09`. É esboço, mas é o tipo de confusão não planejada que o GDD §9 chama de risco sério, justamente no par de evidências de A1.
- "Lenço azul", "porta vermelha", "escada azul": cor como pista em página preto e branco. A UX resolve o lenço pelo bordado; porta e escada dependem de placas.
- Sete cartões com nomes abstratos, oito páginas lidas duas vezes antes da primeira ação e direção japonesa: três barreiras no mesmo primeiro quarto de hora.
- Acessibilidade: o leitor de tela não cobre os problemas visuais (assumido em `ux.md` §11); falta dizer isso na página de loja e avaliar dislexia na letra das falas.
- Correção: guia de personagem por silhueta antes da arte; testar A com 3 ou 4 cartões.
- Quem: Agentes 5 e 6.

**R-07. Dependência de IA sem plano para o texto.**
- Evidência: `visual-direction.md` §10 e `risks.md` §4 tratam da **arte**. Mas roteiros, falas, cartas, nomes e frases da carta do editor em `game-design-v1.md` e `narrative.md` também foram escritos com IA, e o orçamento os trata como base (`narrative.md` §6.3). O GDD §12 exclui "Páginas, falas ou casos gerados por IA": contradiz o uso dessas falas.
- Implicação (só fontes secundárias, R-F04 a R-F06): o que foi feito com IA e chega ao jogador, no jogo, na loja ou na divulgação, entra na declaração de IA da Steam, com texto público na página. Ferramentas de eficiência, como assistente de código, em geral não. Fontes divergem sobre conceito refeito à mão. Texto ou desenho muito próximo de saída de IA também pode ter proteção autoral fraca (consultar advogado).
- O público observa: `audience.md` §3.4 registra rejeição a imagens atribuídas a IA.
- Correção: decidir agora entre (a) reescrever todo texto jogável por roteirista humano, com registro, e não publicar mockups; ou (b) declarar. Orçar a reescrita como escrita, não revisão. Mockups usados em V0b e V4 não vão para loja. Liberar `partner.steamgames.com` e ler a regra oficial.
- Quem: responsável; Agentes 4 e 8.

**R-08. Duração sem base e com contas que não conversam.**
- Evidência: GDD §3 soma 10 minutos no ciclo de leitura a prévia e declara 35 a 45 por edição. `ux.md` §2 soma de 24,5 a 39 min no primeiro caso. As 24 páginas-base têm **240 palavras** (contei: 133, 38, 69), o que é pouquíssima leitura.
- Todo o raciocínio sobre reembolso, preço e "demo de ~35 min" depende desses números.
- Correção: tratar como faixa (60 a 125 min `[HIPÓTESE]`) até cronometrar em papel.
- Quem: Agentes 3 e 8.

**R-09. Gargalo de arte subestimado no registro de riscos.**
- Evidência: um ilustrador (`roadmap.md` §4) precisa fazer três traços distintos (`visual-direction.md` §6), mais mesa e retratos, com páginas "muito precisas" e leitura cega. Não há risco registrado sobre um artista imitar três autores. O G2 mede custo por página num só estilo (B), e A e C podem custar outro valor.
- O conteúdo é consumido uma vez: 29 páginas finalizadas para uma sessão de cerca de 2 horas.
- Correção: medir ao menos uma página de cada estilo em F1, ou reduzir o MVP a um estilo.
- Quem: Agentes 5 e 8.

**R-10. O modelo de dados não representa o GDD.**
- Evidência: `architecture.md` §6.3 tem polígonos fixos e `minimo_evidencias`, sem pares alternativos, linha de ficha como ponta, cartões de efeito, postura ou vales; dá −1 de relação por "redesenhar", regra que o GDD não tem. §9.2 bloqueia ou alerta quando uma opção domina, e o próprio Caso A admite pacote dominante.
- As 32 a 60 semanas-pessoa partem de um modelo incompleto.
- Correção: reescrever o exemplo com o Caso A inteiro e rodar as regras antes de estimar.
- Quem: Agente 7.

**R-11. Nome e marca.** "Manga Editor" colide com *KumaKuma Manga Editor* (confirmado, R-F01). *Maré*, *Tsuzuki*, autores e títulos fictícios não passaram por INPI ou equivalente. Não usar o nome de trabalho em teste público nem em repositório de divulgação. *Red Ink* já tem jogo anunciado (*RED INK: Treasury Terminal*), como o relatório suspeitava. Quem: responsável.

### Menores

**R-12. Concorrentes ausentes do CSV.** Não mudam o veredito: *Above the Fold* (2018, jornal, US$ 13,99, 26 avaliações); *Jobsworth Weekly* (anunciado; editor-chefe de boletim com diretrizes); *The Aronian Truth* (previsto para 29/01/2027; ler e publicar artigos). Há ainda um jogo de fórum em texto sobre ser editor de mangá (R-F07), pequeno sinal de interesse que `audience.md` não registrou. Quem: Agente 1.

**R-13. Incoerências e pontas soltas.** 5 retratos (`narrative.md`) contra 4 (`visual-direction.md`), já apontado e não corrigido; `architecture.md` usa 36 páginas e cita telemetria, apesar do ADR-08; `narrative.md` §4.2 ainda diz "a definir na etapa 8"; `market.md` §8 sugere US$ 9,99 e o roadmap US$ 7,99 para o MVP; a tabela de `market.md` §3 omite o jogo gratuito no mínimo e na mediana de preço editorial sem avisar (com ele, mediana US$ 9,49). Quem: Agente 10.

**R-14. Base de evidência fraca.** Quase todas as fontes de design, UX, narrativa e negócio são "resultado de busca". Os custos por hora, que definem o orçamento, não têm fonte confiável. Quem: Agente 10 deve dizer isso no índice.

## O que conferi e está certo

- **Steam, 22 jogos lançados ou listados do CSV** (avaliações, percentual, preço em US$ e R$, data): *Magazine Mogul, Games Mag Tycoon, News Tower, Front Page, Storyteller, FRAMED, The Manga Works, Keep Drawing, The Fable, Game Dev Tycoon, Papers Please, Golden Idol, Obra Dinn, Duck Detective, Roottrees, Not For Broadcast, Newspapers of the day, Scriptorium, KumaKuma, THE EDITOR, Strange Horticulture, Orwell*. Diferenças só de 1 ou 2 avaliações. *Good News* e *Bestseller Tycoon* seguem sem lançamento.
- CSV: 63 linhas; 59 lançados na Steam, 17 com menos de 100 avaliações; 21 diretos, 17 lançados, mediana 71; medianas de avaliações por grupo; razão R$/US$ de 1,9 a 4,0, mediana 3,2.
- *The Manga Works* por idioma: 139 chinês, 54 inglês, 25 japonês, 5 português, total 297. *Roottrees*: 40% chinês.
- `audience.md`, refeito com as mesmas expressões nas negativas recentes: *Storyteller* 52 de 100 em preço; *Papers* 6 em preço e 26 em tédio; *Manga Works* 10 de 18 em tédio.
- GDD: quadros 29+27+24; páginas 32 nas quatro variantes; percursos "Atalhos" e "Encerramento pelo eco"; soma de texto 9.472; 240 palavras nas páginas.
- Direção visual: cesta de 517,5 h, páginas 331,5 h.
- Roadmap: totais R$ 182.588, 407.369 e 853.397; líquido por cópia R$ 9,48, 13,39, 17,15 e 25,70; equilíbrio ~30,4 mil, ~10,9 mil e ~29 mil; matriz de escopo 3,40, 3,40, 3,30, 2,80.
- Validação: custo de testes R$ 25.220; intervalos de Wilson.
- Matriz de mecânicas 30, 26, 28.
- Os documentos são francos sobre falta de teste, prejuízo provável e matrizes empatadas.

## O que não consegui verificar

- Regra oficial de IA da Steam (`partner.steamgames.com` fora da rede da sessão).
- itch.io (anti-robô, não contornado), Reddit, consoles e celular.
- Composição do custo da campanha completa (R$ 747 mil): as premissas publicadas não bastam para refazer.
- Matrizes de arquitetura, UX e direção visual, contrastes, simulação de daltonismo e calendário (salvo checagem parcial).
- Amostras de 8 dos 11 jogos de `audience.md`; horas por hora de trabalho; qualquer coisa sobre diversão.
- Marcas registradas.

## Condições para abandonar ou reformular

| Condição (fixar antes do teste) | Ação |
|---|---|
| Menos de 5 em 8 **começam** o segundo caso na hora, nos dois grupos | Reformular uma vez; repetiu, abandonar |
| Mais da metade das notas certas é feita sem segunda ponta, quando permitido | Reformular o verbo (R-01) |
| Média de tentativas ou chutes por problema resolvido acima de 2, ou cartão "certo" por sorte | Cortar cartões |
| Maioria descreve como jogo dos sete erros ou revisão | Abandonar o tema de gestão; reformular como dedução |
| Página média acima de 17 h em qualquer estilo | Um estilo só |
| Demo após G2 não atinge o número de listas definido junto com o teto de gasto | Publicar como obra curta e parar |
| Desembolso até G0 acima de R$ 20 mil, ou até a demo acima do teto do responsável | Parar e decidir |

## Alternativa mais barata que eu defenderia

**"Última Prova": um caso só, um traço só, sem revista.**

- 8 a 10 páginas do mistério do farol (melhor ponte entre dedução e mangá), com 4 problemas encadeados.
- Verbo único: ligar duas pontas. Sem vales, dias, confiança, estado da revista, três leitores ou prescrever.
- Provada a relação, a autora responde e o jogador escolhe entre duas correções; a página muda na tela (antes e depois).
- Web primeiro, gratuito, com página de loja para listas de desejos. Se houver procura, vira série paga de casos curtos; a camada editorial só entra se os jogadores pedirem.
- Ordem de grandeza `[HIPÓTESE]`: ~120 h de arte, ~240 h de programação, ~110 h de design e roteiro, a R$ 90: **cerca de R$ 40 a 50 mil** se tudo for pago, contra R$ 152 mil até a fatia vertical e R$ 407 mil até o MVP.

Ela perde a consequência entre edições, que é parte do diferencial. Vale a troca enquanto ninguém souber se ligar duas pontas numa página de mangá é divertido.

## Fontes

Acesso em 2026-12-29.

| ID | Fonte | URL | Profundidade |
|---|---|---|---|
| R-F01 | Steam, busca da loja (termos em EN, JA, ZH, KO e nomes candidatos) | https://store.steampowered.com/api/storesearch/ e https://store.steampowered.com/search/results/?term= | página (API) |
| R-F02 | Steam, detalhes e avaliações por appid | https://store.steampowered.com/api/appdetails?appids=ID e https://store.steampowered.com/ajaxappreviews/ID?json=1&language=all&purchase_type=all | página (API) |
| R-F03 | Fichas de *Above the Fold*, *Jobsworth Weekly*, *The Aronian Truth* | https://store.steampowered.com/app/835910/ · https://store.steampowered.com/app/2749340/ · https://store.steampowered.com/app/5611840/ | página (API) |
| R-F04 | Steam AI Disclosure: What to Declare | https://getplaytests.dev/guides/steam-ai-disclosure | resultado de busca |
| R-F05 | Pre-generated and live content | https://vgkami.com/steam-ai-disclosure-how-pre-generated-and-live-content-differ/ | resultado de busca |
| R-F06 | Steam AI Disclosure Rules (IndieForGames) | https://indieforgames.com/steam-ai-disclosure-rules/ | resultado de busca |
| R-F07 | Don't Miss Your Deadline! (Manga Editor Quest) | https://forums.sufficientvelocity.com/threads/dont-miss-your-deadline-manga-editor-quest.102124/ | resultado de busca |
