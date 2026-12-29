# Mercado e concorrência

Data da coleta: 2026-12-29. Rótulos: `[FATO]` tem fonte, `[INFERÊNCIA]` é dedução, `[HIPÓTESE]` precisa de teste. Os códigos M-01, M-02 etc. estão no [relatório do agente](agents/01-mercado.md). Os 63 jogos e ferramentas comparados estão em [competitors.csv](competitors.csv).

## 1. Diagnóstico

1. **Há público demonstrado para os ingredientes, não para a combinação.** `[FATO]` Jogos de documentos e de dedução passam com frequência de 5 mil avaliações na Steam. Os jogos sobre fazer mangá que encontramos vão de 3 a 297. `[INFERÊNCIA]` O verbo pesa mais que o tema: "mangá" sozinho não sustenta a aposta.
2. **O diferencial existe, mas é mais estreito do que "ser editor".** `[FATO]` Vários jogos já colocam o jogador como editor-chefe, sobretudo de jornal. Não encontramos nenhum em que se leiam páginas de mangá, se prove um problema e se negocie a mudança com o autor. Isso é ausência em nossas buscas, não prova de inexistência.
3. **A janela está mais concorrida.** `[FATO]` Entre agosto e dezembro de 2026 saíram *The Newspapers of the day*, *Front Page*, *Keep Drawing: Webtoon Tycoon* e *Games Mag Tycoon*. *Bestseller Tycoon* está previsto para março de 2027 e *Good News*, sem data, promete corrigir rascunhos de redatores.
4. **Veredito: seguir para protótipo barato, não para produção.** O mercado justifica testar o verbo. Não justifica prever vendas.

## 2. Método e critérios

**Buscas.** Consultamos a loja da Steam em inglês, japonês, chinês, coreano e português, com termos como *manga editor*, *manga magazine*, *comic publisher*, *publishing*, *proofreader*, *censor*, *編集*, *漫画編集者*, *漫画编辑* e *quadrinhos*. Coreano e português não devolveram resultados. Completamos com buscas na web sobre jogos anunciados, consoles, celular e itch.io.

**Inclusão.** Entrou quem atende a pelo menos um critério:

- o jogador edita, seleciona ou publica conteúdo;
- o tema é a produção de mangá ou quadrinhos;
- quadros ou páginas são objetos manipuláveis;
- a mecânica central é conferir documentos ou provar uma dedução.

**Direto** é quem ocupa o papel editorial, encena a criação de mangá ou quadrinhos, ou usa quadros como verbo. São 21, dos quais 17 já lançados na Steam, com mediana de 71 avaliações. Os demais são indiretos: disputam atenção e orientam o design. A classificação é julgamento nosso.

**Medidas.**

- **Avaliações:** total e percentual positivo com `language=all` e `purchase_type=all`, o que inclui chaves ativadas fora da Steam. Os números podem ser maiores que os exibidos na página da loja.
- **Preço:** valor cheio nos Estados Unidos e no Brasil, sem a promoção vigente.
- **Queixas:** até 30 avaliações por jogo e tipo, das quais lemos o trecho inicial (cerca de 200 a 420 caracteres) de 5 a 16. Nos jogos grandes, a amostra é em inglês; nos pequenos, em qualquer idioma. São temas que apareceram na amostra, não frequências. Quando havia poucas negativas, dizemos quantas lemos.

## 3. Panorama por grupo

`[FATO]` Calculado sobre os itens do CSV já lançados na Steam (M-01, M-02).

| Grupo | Itens | Avaliações: menor, mediana, maior | Preço cheio em US$: menor, mediana, maior |
|---|:--:|---|---|
| Editorial, revista e quadrinhos | 18 | 0 · 110 · 21.381 | 2,99 · 9,99 · 24,99 |
| Mangá | 7 | 3 · 253 · 841 | 2,99 · 7,99 · 49,99 |
| Produção criativa e gestão | 14 | 37 · 1.472 · 45.374 | 7,99 · 13,99 · 24,99 |
| Julgamento de documentos | 7 | 3 · 15.660 · 81.308 | 5,99 · 12,99 · 29,99 |
| Investigação e dedução | 13 | 165 · 9.180 · 36.376 | 9,99 · 17,99 · 24,99 |

**Não leia as medianas como desempenho típico.** Nos dois últimos grupos escolhemos quase só jogos conhecidos. Nos dois primeiros procuramos todos os que existiam, inclusive os esquecidos. A diferença mistura mercado e forma de escolha.

O grupo de mangá inclui duas ferramentas, *KumaKuma Manga Editor* e *Manga Maker Comipo*, que têm os maiores volumes do grupo e não são jogos. O maior preço, US$ 49,99, é de uma delas.

`[FATO]` No Brasil, o preço cheio em reais equivale a cerca de 1,9 a 4,0 vezes o valor em dólares, com mediana de 3,2. Um jogo de US$ 14,99 aparece a R$ 43,99 (*Storyteller*); um de US$ 19,99, entre R$ 37,99 e R$ 59,99.

## 4. Fichas dos concorrentes mais importantes

### 4.1 Editorial, revista e quadrinhos

**News Tower** (M-12) · 2025 · US$ 24,99 · 4.785 avaliações · 93,8% positivas
- **Mecânica:** construir a sede, enviar repórteres e compor o jornal da semana.
- **Forças:** apresentação e um começo viciante.
- **Queixas:** semanas que se repetem, metade final sem novidade, custos que disparam e melhorias espalhadas. Até uma avaliação positiva diz ter forçado a segunda metade.
- **Lição:** `[INFERÊNCIA]` o tema editorial pode atrair público grande quando embrulhado em gestão visual. O cansaço vem quando cada edição pede a mesma ação.

**Storyteller** (M-26) · 2023 · US$ 14,99 · 9.871 avaliações · 89,5% positivas
- **Mecânica:** preencher quadros com cenários e personagens até a história cumprir o título.
- **Forças:** regra compreendida de imediato, humor e encanto.
- **Queixas:** a mais insistente é a duração. Há relatos de 100% em cerca de três horas e de preço alto para isso. Outra foi o conteúdo que chegou antes à versão da Netflix; uma avaliação positiva posterior diz que ele enfim saiu na Steam.
- **Lição:** é a melhor evidência de que alterar uma narrativa quadro a quadro atrai gente. Também é o alerta mais direto para um MVP de 125 minutos.

**FRAMED Collection** (M-25) · 2018 · US$ 9,99 · 3.544 avaliações · 93,5% positivas
- **Mecânica:** reordenar quadros animados para mudar a fuga do personagem.
- **Forças:** conceito, música e arte.
- **Queixas:** curto, linear e com cenas de solução óbvia. Só cinco negativas vieram em inglês.
- **Lição:** reorganizar quadros **não é inédito**. O projeto não deve se vender por isso.

**Front Page** (M-13) · dezembro de 2026 · US$ 8,99 · 28 avaliações · 96,4% positivas
- **Mecânica:** escolher matérias e anúncios da primeira página de cada dia.
- **Forças:** dilemas, seis finais e detalhes que reagem às escolhas.
- **Queixas:** recomeçar do primeiro dia para ver outro final. A única negativa o acha menos profundo que *The Westport Independent*.
- **Lição:** consequência visível agrada, mas quatro semanas e 28 avaliações não medem alcance.

**The Newspapers of the day** (M-14) · agosto de 2026 · US$ 15,99 · 16 avaliações · 75% positivas
- **Mecânica:** escolher matérias, cortar palavras e diagramar uma página por dia sob censura colonial.
- **Forças:** o tema, elogiado até em negativas.
- **Queixas:** efeitos numéricos incompreensíveis, falhas e digitação cansativa (quatro negativas lidas).
- **Lição:** quando o jogador não entende por que um corte mudou o resultado, a edição perde o sentido.

**THE EDITOR** (M-15) · 2023 · US$ 11,99 · 71 avaliações · 90,1% positivas
- **Mecânica:** escrever a manchete e editar a foto da capa em um mistério político.
- **Queixas:** nas três negativas lidas, pouco foco no ato de editar, subtítulos sem sentido em inglês e um travamento.
- **Lição:** há quem compre a promessa de editar e reclame quando ela não é cumprida.

**The Westport Independent** (M-17) · 2016 · gratuito hoje · 355 avaliações · 76,9% positivas
- **Mecânica:** remover e editar conteúdo do jornal sob censura.
- **Lição:** jogadores de *Front Page* ainda o usam como referência. Não obtivemos amostra suficiente de queixas.

**Magazine Mogul** (M-10) · 2022 na Steam · US$ 8,99 · 59 avaliações · 96,6% positivas
- **Mecânica:** montar edições de uma revista local por combinações e pontos.
- **Queixa lida:** repete *Game Dev Story* com nova aparência.
- **Lição:** aprovação alta não significa alcance.

### 4.2 Mangá

**The Manga Works** (M-28) · 2022 na Steam · US$ 8,99 · 297 avaliações · 69,4% positivas
- **Mecânica:** o jogador é o mangaká. Combina gêneros e cenas, junta conhecimento e cumpre a publicação em série. O editor é personagem.
- **Forças:** tema querido e a sensação de prazo.
- **Queixas:** rotina repetitiva, vendas altas que rendem pouco dinheiro, pausas constantes a cada capítulo, dependência de guias e pouca liberdade. Várias comparam a experiência a um expediente exaustivo.
- **Idiomas:** `[FATO]` 139 das 297 avaliações são em chinês simplificado, 54 em inglês, 25 em japonês e 5 em português do Brasil.
- **Lição:** quem procura o tema já critica combinações e números. Uma avaliação em japonês pede que o assunto seja refeito.

**Keep Drawing: Webtoon Tycoon** (M-29) · dezembro de 2026 · US$ 7,99 · 3 avaliações
- **Mecânica:** criar um webtoon, ler comentários do público ("a história arrasta"), decidir a mudança e imprimir uma revista própria.
- **Lição:** aproxima-se do ciclo publicar, ouvir e corrigir. Pela descrição, a correção é distribuição de foco, não intervenção em página. É cedo para medir recepção.

**The Fable: Manga Build Roguelike** (M-30) · 2025 · US$ 9,99 · 253 avaliações · 91,7% positivas
- **Mecânica:** colocar quadros de mangá na página para produzir golpes.
- **Queixas:** curto, e controles confusos no Steam Deck até a pessoa se acostumar.
- **Lição:** compor página de mangá já foi usado como sistema de combate, com boa recepção e volume modesto, mesmo com obra licenciada.

### 4.3 Produção criativa e gestão

**Game Dev Tycoon** (M-38) · 2013 na Steam · US$ 9,99 · 45.374 avaliações · 95,2% positivas
- **Forças:** acessível, relaxante, difícil de largar no começo.
- **Queixas:** descobrir quais controles deslizantes maximizar, notas que parecem aleatórias e criatividade punida.
- **Lição:** o molde funciona em escala, mas esconde a causa do resultado, justamente o que o rastro de leitura do Manga Editor pretende mostrar.

**Not For Broadcast** (M-47) · 2022 · US$ 24,99 · 12.806 avaliações · 93,8% positivas
- **Mecânica:** cortar entre câmeras e censurar um telejornal ao vivo.
- **Forças:** até as negativas elogiam a mixagem de vídeo e o elenco.
- **Queixas:** sátira política tida como simplista e tarefas extras que impedem acompanhar a história.
- **Lição:** é a melhor prova de que **editar** pode ser prazeroso como ato. Distrações sobre a leitura custam caro.

**Scriptorium: Master of Manuscripts** (M-46) · 2026 · US$ 14,99 · 1.396 avaliações · 97,7% positivas
- **Mecânica:** compor páginas de manuscritos medievais a pedido de clientes.
- **Queixas:** parece álbum de adesivos, com campanha fraca e itens sem nome.
- **Lição:** a página como brinquedo tem público, inclusive sem dedução.

### 4.4 Julgamento de documentos

**Papers, Please** (M-48) · 2013 · US$ 9,99 · 81.308 avaliações · 97,3% positivas
- **Mecânica:** comparar documentos e regras, apontar divergências e carimbar.
- **Forças:** tensão, tom e dilemas.
- **Queixas:** parece trabalho, o relógio cansa e os controles no Steam Deck não funcionam bem.
- **Vendas:** `[FATO]` 5 milhões de unidades em todas as plataformas até o décimo aniversário (M-05). É uma exceção, não uma referência de projeção.

**Not Tonight** (M-49) · 2018 · US$ 19,99 · 2.839 avaliações · 81,8% positivas
- **Queixas:** mecânicas esgotadas antes da metade, erros na validação das identidades e salvamento ruim.
- **Lição:** imitar o carimbo não basta. Quando o jogo pune uma leitura correta, a confiança acaba.

**Orwell: Keeping an Eye On You** (M-55) · 2016 · US$ 9,99 · 15.660 avaliações · 90,1% positivas
- **Mecânica:** ler documentos e levar trechos destacados até a ficha de uma pessoa.
- **Queixas:** os trechos já vêm marcados, então quase não há dedução, e a supervisão comenta cada clique.
- **Lição:** é o parente mais próximo de ligar um balão à ficha da série. O Manga Editor não deve destacar a prova antes de o jogador achá-la.

### 4.5 Investigação e dedução

**The Case of the Golden Idol** (M-58) · 2022 · US$ 17,99 · 11.364 avaliações · 97,6% positivas
- **Mecânica:** coletar palavras nas cenas e preencher a explicação.
- **Queixas:** parte dos casos cede à gramática e à força bruta, há pistas soltas, e a navegação no Steam Deck é incômoda.
- **Lição:** `[INFERÊNCIA]` duas pontas mais efeito ajudam contra o chute, mas sete cartões de efeito ainda permitem tentativa.
- **Continuação:** *The Rise of the Golden Idol* (M-59) tem 4.306 avaliações e 92,2%. As negativas citam interface mais pesada e casos com menos em jogo.

**Return of the Obra Dinn** (M-57) · 2018 · US$ 19,99 · 36.376 avaliações · 96,6% positivas
- **Forças:** dedução que faz o jogador se sentir inteligente.
- **Queixas:** esperas, deslocamento lento, impossibilidade de saltar entre cenas pelo caderno e enjoo visual.
- **Lição:** reler uma página precisa ser instantâneo.

**Duck Detective: The Secret Salami** (M-63) · 2024 · US$ 9,99 · 6.880 avaliações · 94,7% positivas
- **Queixas:** cerca de 90 minutos de jogo, deduções que viram chute e dificuldade irregular.
- **Lição:** a obra curta pode ser bem recebida nessa faixa de preço, com reclamação previsível de duração.

**Strange Horticulture** (M-65) · 2022 · US$ 15,99 · 16.588 avaliações · 94,4% positivas
- **Forças:** organizar e rotular, clima de loja.
- **Queixas:** mesma ação o tempo todo, letras pequenas, sensação de trabalho.
- **Lição:** uma mesa calma, sem corrida, também encontra público.

## 5. O que separa sucessos de fracassos

São associações observadas na amostra. Não provam causa: verba, época, divulgação e editora não foram controladas.

| Grupo | Onde foi bem | Onde foi mal | Leitura para o projeto |
|---|---|---|---|
| Editorial e quadrinhos | Verbo claro em uma imagem (*FRAMED*, *Storyteller*) ou mundo vivo (*News Tower*) | *News Tycoon* (35,8%) e *Comic Book Tycoon* (42,6%): produto inacabado, resultado sem explicação | Mostrar a página mudando nos primeiros segundos |
| Mangá | Traço e regra ligados à forma do mangá (*The Fable*) | *The Manga Works* (69,4%): repetição e economia travada | Tema atrai; rotina e números afastam |
| Gestão criativa | Progressão constante e muitos sistemas (*Mad Games Tycoon 2*) | *Moviehouse* (37,6%), *Filmmaker Tycoon* (25,5%), *Plot Twist* (45,9%): menus sem recompensa ou fim vazio | Não disputar quantidade de sistemas |
| Documentos | Regra que cresce, tensão e consequência (*Papers, Please*) | *Not Tonight* (81,8%, bom, mas atrás do modelo): repetição e validação injusta | Cada edição precisa mudar a pergunta |
| Dedução | Prova que o jogador monta sozinho, história forte | *Chinatown Detective Agency* (72,1%, 165 avaliações): pesquisa virou tarefa | Descoberta deve gerar ação e fechamento |

Quatro queixas atravessam os grupos:

1. **Repetição.** Aparece em quase todos os jogos de mesa de trabalho.
2. **Escolhas sem efeito.** *Death and Taxes*, *The Operator* e *HEADLINER* são cobrados por isso.
3. **Duração contra preço.** *Storyteller*, *Duck Detective*, *The Operator* e *FRAMED*.
4. **Chute ou validação injusta.** *Golden Idol*, *Duck Detective*, *Gorogoa* e *Not Tonight*.

O GDD responde às quatro no papel. Só um teste com jogadores mostra se a resposta funciona.

## 6. Ameaças ao diferencial

| Ameaça | Situação | O que já ocupa | O que não encontramos nela |
|---|---|---|---|
| *Good News* (M-18) | Anunciado, sem data | Editor-chefe que **corrige rascunhos de redatores fracos**, com penalidade por erro | Páginas desenhadas, prova em duas pontas, autor que discorda |
| *Bestseller Tycoon* (M-19) | Março de 2027 | Editora de livros: ler amostras, contratar, dar direção ao original | Pedido sobre um trecho; a direção é divisão de verba |
| *Games Mag Tycoon* (M-11) | Lançado em 10/12/2026, sem avaliações | "Você é o editor-chefe" de revista, com prazo e cartas de leitores | Edição de páginas alheias |
| *Keep Drawing* (M-29) | Lançado em 06/12/2026 | Quadrinho em série, reação do leitor, revista própria | Correção na página |
| *The Newspapers of the day* (M-14) | Lançado em 14/08/2026 | Cortar palavras e diagramar | Mangá, conversa com o autor da página |
| *FRAMED*, *Storyteller*, *The Fable* | Lançados | Mexer em quadros | Papel de editor e obra de outra pessoa |
| *Passed by Censor* (M-56) | Lançado em 11/11/2026 | Riscar linhas de cartas e mudar a história | Melhorar a obra |

As leituras de *Good News*, *Bestseller Tycoon*, *Games Mag Tycoon* e *Keep Drawing* vêm das páginas da loja. Não jogamos nenhum.

**Diferencial que resta.** `[INFERÊNCIA]` "Prove o problema na página desenhada, convença quem a fez e veja a versão impressa mudar." Três partes o sustentam: evidência visual, autor com vontade própria e comparação entre antes e depois. "Seja o editor-chefe" e "reorganize quadros" não são novidades.

**Pistas falsas descartadas.** Um resumo de busca dizia que *Wagamama High Spec* tem um editor de mangá como protagonista. A página da loja mostra que ele é o roteirista. *Seeker Eye*, previsto para fevereiro de 2027 no Japão, tem uma pessoa editora de revista ocultista, segundo resultado de busca (M-07), mas é romance visual de mistério.

**Risco de nome.** `[FATO]` Já existe na Steam *KumaKuma Manga Editor* (M-33), uma ferramenta. `[INFERÊNCIA]` "Manga Editor" soa como programa de criação e tende a competir com ferramentas nas buscas. O nome público deve ser outro.

## 7. Consoles, celular e itch.io

- **Consoles e celular.** `[FATO]` *Return of the Obra Dinn* saiu para Switch, PS4 e Xbox One; *The Case of the Golden Idol*, para consoles e celular; *Storyteller*, para Switch e celular pela Netflix (M-05). `[INFERÊNCIA]` Jogos de dedução com sucesso costumam migrar depois do PC. Não encontramos vendas por plataforma, e portar não prova demanda.
- **The Manga Works fora da Steam.** Resultados de busca indicam versões para iOS, Switch, PS4 e Xbox. O preço seria de US$ 5,99 no iOS e US$ 14,00 no Switch, com nota 4,2 em 48 avaliações na App Store (M-08). São retratos de datas diferentes.
- **Mangá em console antigo.** `[FATO]` *Bakuman.: Mangaka e no Michi* saiu para Nintendo DS no Japão em 2011 (M-72). Não verificamos a mecânica em detalhe.
- **itch.io.** O site bloqueou a leitura automática e não contornamos. Por resultado de busca (M-09), há jogos pequenos de jornal e censura, como *The Contrarian Press*, *Out of Context*, *Editor's Edge* e *The Proofreader*. Não apareceu um de edição de mangá. **Esta é a maior lacuna da busca por concorrentes**, porque protótipos semelhantes costumam nascer ali.
- **Origem do subgênero.** `[FATO]` *The Republia Times*, de Lucas Pope, é um jogo gratuito de navegador de 2012 em que se edita um jornal (M-71).

## 8. Existe mercado?

**Resposta curta:** existe um mercado para jogos de leitura atenta, dedução e julgamento. Não sabemos se existe um para edição de mangá.

**O que a evidência sustenta**

- `[FATO]` Dedução e documentos têm vários títulos acima de 5 mil avaliações, com aprovação acima de 90%, inclusive lançamentos recentes: *The Roottrees are Dead* (2025, 11.000) e *The Incident at Galley House* (julho de 2026, 5.784).
- `[FATO]` Manipular quadros sustentou jogos com milhares de avaliações: *Gorogoa*, *Storyteller* e *FRAMED*.
- `[FATO]` *News Tower* reuniu 4.785 avaliações com tema editorial a US$ 24,99.
- `[INFERÊNCIA]` Se o público vier, virá mais provavelmente de fãs de dedução do que de fãs de gestão de mangá.

**O que ela não sustenta**

- Que leitores de mangá comprem este jogo. Popularidade do mangá não é demanda por um simulador editorial.
- Que a falta de concorrente idêntico seja oportunidade. Pode ser falta de interesse, ou tentativas que não chegaram ao mercado.
- Que a média dos grupos sirva de meta. *Papers, Please* e *Obra Dinn* são exceções.
- Qualquer número de vendas, receita ou lista de desejos para o Manga Editor.

**Ordem de grandeza, só como aviso.** `[HIPÓTESE]` Fontes secundárias falam em 20 a 60 cópias por avaliação na Steam (M-06, resultado de busca). Aplicada a *The Manga Works*, a faixa daria de 5.900 a 17.800 cópias na Steam. Pela mesma conta, 60 avaliações corresponderiam a 1.200 a 3.600. O multiplicador varia com preço, idade, idioma e chaves, por isso não deve entrar em orçamento.

**Preço.** `[INFERÊNCIA]` Os 125 minutos previstos para o MVP cabem mais perto de US$ 9,99 que de US$ 14,99, pelas reclamações de *Storyteller* e *Duck Detective*. A campanha completa pode mirar a faixa de US$ 14,99 a US$ 19,99, comum em dedução. A decisão pertence à etapa 8.

**Sobre H-02** (público comum entre leitores de mangá e fãs de jogos de documentos): **não confirmada**. Só vimos que os dois lados existem separadamente. *The Manga Works* tem quase metade das avaliações em chinês simplificado, e *The Roottrees are Dead*, 40%. `[INFERÊNCIA]` Chinês simplificado merece entrar na conta de localização, ciente de que o jogo depende muito de texto.

## 9. O que faria mudar o veredito

Metas propostas, não padrões do setor.

| Teste | Sinal para seguir | Sinal para reformular |
|---|---|---|
| Protótipo do Caso B | 5 de 8 pessoas pedem outro caso (GH-1) | Acham os erros, mas não ligam para a mudança |
| Descrição em uma frase, sem ajuda | A maioria cita "provar" ou "convencer" | A maioria descreve como jogo dos erros, ferramenta ou gestão |
| Fãs de dedução e leitores de mangá em grupos separados | Ao menos um grupo pede para continuar | Nenhum dos dois se reconhece |
| Imagem animada de antes e depois | Pessoas entendem a causa sem texto | Precisam de explicação |

Convém repetir a busca por concorrentes antes de anunciar o jogo e jogar *Good News*, *Bestseller Tycoon* e *Front Page* assim que possível.

## 10. Viés de sobrevivência

- **Escolha.** Partimos de pistas famosas. Incluímos de propósito jogos pequenos e mal recebidos, mas isso não torna a amostra representativa.
- **Volume.** Dos 59 itens já lançados na Steam, 17 têm menos de 100 avaliações. Entre documentos e dedução, quase não procuramos os esquecidos. As buscas por *inspector* e *papers please* mostraram muitos com pouca ou nenhuma nota.
- **Invisíveis.** Projetos cancelados, retirados da loja ou restritos a feiras não aparecem.
- **Quem escreve.** Avaliações vêm de quem comprou e quis opinar. Não representam quem viu a página e foi embora.
- **Tempo.** Jogos antigos acumularam anos de promoções. Comparar o total de 2013 com o de dezembro de 2026 engana.

## 11. Lacunas

- itch.io lido só por resultado de busca.
- Lojas da Nintendo, PlayStation, Xbox, Apple e Google sem leitura direta. O mercado japonês e chinês de celular ficou quase descoberto.
- Nenhum jogo foi jogado. Mecânicas vêm de páginas da loja, avaliações e, nos títulos mais conhecidos, conhecimento geral.
- Avaliações em chinês, japonês e coreano foram lidas no original sem revisão de falante nativo.
- Sem dados de vendas, reembolsos, listas de desejos ou gasto com divulgação.
- Células marcadas "não verificado" no CSV indicam amostra insuficiente, não ausência de qualidade ou de problema.
