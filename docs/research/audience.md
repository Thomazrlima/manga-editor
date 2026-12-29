# Público e demanda

> Entregável do Agente 2, 2026-12-29. Fontes `A-xx` listadas com URL e profundidade no [relatório](agents/02-publico.md). Avaliações de jogadores são citadas em trechos curtos, sem autoria. Preços e matriz de concorrentes ficam com o Agente 1.
>
> **Rótulos:** `[FATO]` tem fonte ou contagem reproduzível; `[INFERÊNCIA]` é dedução; `[HIPÓTESE]` precisa de teste.

## 1. Resposta curta

1. **O público primário deve ser quem joga dedução e documentos no PC**, gosta de ler e quer pensar sem relógio. É o único grupo em que encontramos compra comprovada de jogos parecidos em mecânica.
2. **Mangá é um atrativo secundário, não o mercado.** Há muitos leitores, mas não encontramos prova de que comprem um jogo *sobre fazer* mangá. O caso mais próximo, *The Manga Works*, tem 297 avaliações, 69% positivas (A-02).
3. **A combinação de dedução com visual de mangá ou anime vende na Ásia.** Isso apoia parte de H-02. No Ocidente, a sobreposição continua sem prova.
4. **O maior risco comercial visível é a duração.** O MVP estimado em 125 minutos fica quase no limite de 2 horas de uso do reembolso da Steam (A-09). Em *Storyteller*, 52 de 100 avaliações negativas mencionam preço, duração ou rejogabilidade.
5. **Ordem de idiomas sugerida:** inglês e português do Brasil juntos; depois chinês simplificado; japonês somente com adaptação e leitura nativas.

## 2. Método e amostra

### 2.1 O que foi coletado

- **Fonte:** API pública de avaliações da Steam (A-01), com `filter=recent`, `purchase_type=all` e `num_per_page=100`. Uma página por jogo, idioma e voto. O filtro `all` foi descartado porque limita o período: devolvia só 7 negativas em inglês de *Papers, Please*.
- **Amostra principal:** as negativas mais recentes em inglês de 11 jogos, até 100 por jogo. São **945**: 100 cada de *Papers, Please*, *Return of the Obra Dinn*, *The Case of the Golden Idol*, *Strange Horticulture*, *Storyteller*, *Hypnospace Outlaw*, *News Tower* e *The Roottrees are Dead*; 81 de *Lacuna*; 46 de *Headliner: NoviNews*; 18 de *The Manga Works*. Os três últimos são o total disponível.
- **Contraste:** 1.036 positivas em inglês dos mesmos jogos, mais até 100 por voto em português do Brasil e japonês. *Comic Book Tycoon* e *Urban Myth Dissolution Center* foram consultados à parte.
- **Leitura humana:** cerca de 1.000 trechos, dos quais 418 negativos em inglês (até 40 por jogo). A maioria foi lida nos primeiros 200 a 330 caracteres, não na íntegra. *The Manga Works* foi o mais completo: todas em inglês, japonês e português, em trechos de até 700 caracteres.
- **Codificação:** os temas saíram da leitura e viraram expressões regulares, aplicadas ao texto integral das 945 negativas. Uma avaliação pode ter vários temas.

### 2.2 Limites

- São as avaliações **recentes**, não uma amostra aleatória nem a recepção de lançamento. Nas negativas em inglês, o intervalo vai de cerca de um ano (*Obra Dinn*, *Roottrees*) a oito anos (*Headliner*).
- Negativas são minoria. Entre os 11 jogos, a aprovação geral vai de 69% a 98%. Um tema frequente nelas é um risco, não a opinião média.
- Expressões regulares erram. Conferi 20 trechos ao acaso por tema; a coluna "acerto" mostra o resultado. Também deixam passar queixas escritas de outro jeito.
- "Em inglês" é o idioma declarado; há textos em outras línguas. Avaliações não são vendas, e a propensão a avaliar varia por país.

### 2.3 Temas nas negativas em inglês

`[FATO]` Número de avaliações que mencionam cada tema. Nos jogos com 100 avaliações, o número já é a porcentagem.

| Tema | Papers | Obra Dinn | Golden Idol | Strange Hort. | Storyteller | Hypnospace | News Tower | Roottrees | Lacuna (81) | Headliner (46) | Manga Works (18) | **Total (945)** | Acerto |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Tédio ou repetição | 26 | 34 | 13 | 46 | 7 | 26 | 34 | 34 | 22 | 10 | 10 | **262 (28%)** | 19/20 |
| Confuso, obscuro ou frustrante | 16 | 37 | 28 | 33 | 9 | 27 | 16 | 23 | 18 | 4 | 4 | **215 (23%)** | 14/20 |
| Preço, duração ou rejogabilidade | 6 | 10 | 21 | 9 | **52** | 8 | 7 | 11 | 9 | 12 | 0 | **145 (15%)** | 17/20 |
| História fraca | 5 | 10 | 12 | 19 | 1 | 5 | 1 | 18 | 17 | 5 | 0 | **93 (10%)** | 12/20 |
| Interface, controle ou letra | 11 | 14 | 14 | 9 | 2 | 5 | 10 | 6 | 8 | 1 | 2 | **82 (9%)** | 18/20 |
| Fácil demais ou força bruta | 1 | 11 | 8 | 6 | 6 | 1 | 2 | 4 | 4 | 0 | 1 | **44 (5%)** | 18/20 |
| Escolha rasa ou linear | 4 | 7 | 2 | 2 | 0 | 2 | 1 | 2 | 14 | 4 | 0 | **38 (4%)** | 14/20 |
| Pressa, punição ou estresse | 13 | 4 | 0 | 3 | 1 | 1 | 2 | 1 | 3 | 1 | 1 | **30 (3%)** | não conferido |
| Parece trabalho | 12 | 2 | 2 | 1 | 0 | 3 | 0 | 1 | 2 | 0 | 0 | **23 (2%)** | 19/20 |

`[INFERÊNCIA]` Diferenças de poucos pontos não significam nada aqui. Os contrastes que resistem ao erro do método são três: *Storyteller* em preço e duração, *Papers, Please* em pressa e sensação de trabalho, e tédio como queixa geral.

### 2.4 Horas jogadas no momento da avaliação

`[FATO]` Medianas da amostra em inglês, negativas / positivas: *Papers* 2,1 / 7,1; *Obra Dinn* 5,3 / 9,9; *Golden Idol* 5,9 / 9,1; *Strange Horticulture* 4,8 / 7,9; *Storyteller* 3,1 / 7,9; *Hypnospace* 3,5 / 10,5; *Roottrees* 7,3 / 11,9; *Lacuna* 4,7 / 7,0; *Headliner* 1,9 / 6,7; *Manga Works* 5,7 / 11,6; *News Tower* 9,6 / 30,3.

`[INFERÊNCIA]` Quem gosta de dedução costuma relatar de 7 a 12 horas. Um produto de 2 horas ficaria muito abaixo dessa referência. As horas incluem repetição e jogo parado, então não equivalem à duração da campanha.

## 3. Segmentos

### 3.1 Jogadores de dedução e documentos

**Tamanho verificável.** `[FATO]` *Papers, Please* passou de 5 milhões de cópias em dez anos (A-03). Avaliações na Steam: *Papers* 81.308; *Chants of Sennaar* 37.639; *Obra Dinn* 36.376; *Strange Horticulture* 16.588; *Golden Idol* 11.364; *Roottrees* 11.001 (A-02). `[INFERÊNCIA]` São sucessos conhecidos; a lista ignora os muitos jogos do gênero que quase ninguém comprou.

**Onde estão.** Steam, em primeiro lugar. `[FATO]` Há um evento temático próprio, o Steam Detective Fest, realizado em janeiro de 2026, e uma mostra de jogos de raciocínio, o Thinky Direct (A-10). Comunidades da Steam trocam listas de "parecidos com *Obra Dinn*" (A-11). Não obtivemos número de membros de Reddit ou Discord do gênero.

**O que elogiam.** `[FATO]` Dos 100 elogios recentes de cada jogo, mencionam dedução, pistas ou quebra-cabeça: 51 em *Golden Idol*, 44 em *Strange Horticulture* e *Lacuna*, 43 em *Storyteller*, 41 em *Obra Dinn* e 34 em *Roottrees*. O prazer descrito é o de concluir sozinho: "I felt like a genius every time I made connections" (*Roottrees*). Arte, música e atmosfera vêm junto.

**O que criticam:**

| Queixa | Trecho | Consequência para *Manga Editor* |
|---|---|---|
| Espera e trajeto entre provas | "it really does not respect your time" (*Obra Dinn*) | Ir de uma página à outra deve ser imediato; reuniões podem ser aceleradas |
| Relógio | "I'd rather relax and take my time. Instead of racing the clock" (*Papers*) | Apoia a decisão do GDD de não usar tempo real |
| Dever de casa | "more like homework than entertainment" (*Golden Idol*) | Caçar contradições de horário não basta; a consequência humana precisa aparecer cedo |
| Chute | "you can just brute force it" (*Golden Idol*) | Apoia exigir duas pontas e um efeito, mas o protótipo deve medir tentativas |
| Mistério que não paga | "a mystery game that forgot to have a mystery" (*Roottrees*) | A premissa não pode prometer investigação criminal |
| Letra pequena e interface | "the tiny text" (*Strange Horticulture*) | Balões precisam ser legíveis sem lupa, sobretudo no Steam Deck |

**Desejo não atendido.** `[FATO]` Há pedidos espontâneos de mais jogos do tipo: "i wish there were more games like this" (*Obra Dinn*); "Queria mais jogos assim!" (*Roottrees*). `[INFERÊNCIA]` O gênero se consome uma vez, então cada fã volta ao mercado. A nossa interpretação da página, com mais de uma resposta defensável, pode agradar ou irritar quem quer uma solução única. É uma dúvida central do teste.

### 3.2 Simulação e gestão

**Tamanho verificável.** `[FATO]` *Game Dev Tycoon* tem cerca de 45.385 avaliações; *News Tower*, 4.785, com 94% positivas; *Game Dev Story*, 1.549 (A-02).

**O que elogiam.** Crescer, desbloquear e otimizar. A mediana de 30 horas entre os elogios a *News Tower* mostra outra expectativa de duração.

**O que criticam.** Repetição depois das primeiras horas e microgestão.

**Desejo não atendido, o mais relevante para nós.** Parte dos compradores de jogos sobre redação queria **editar**, e não encontrou isso:

- *News Tower*: "I thought this was about managing a newspaper, instead I managed toilet smells and noise"; outra diz que há "very little actual newspaper work involved".
- *Headliner*: "no ability to check facts/sources"; "Having no context or evidence to base your editorial decisions on".

`[INFERÊNCIA]` "Marcar, provar, pedir" responde a essa falta. São poucos comentários, encontrados na leitura e não contados por tema; indicam uma direção, não um mercado.

**Risco.** Quem espera um *tycoon* vai estranhar uma campanha curta, sem economia nem modo infinito. Não usar "gestão" ou "tycoon" como promessa principal.

### 3.3 Leitores de mangá

**Tamanho verificável.**

- `[FATO]` Japão: uma pesquisa de 2026 com 3.000 pessoas de 15 a 69 anos encontrou 51,5% de leitores de mangá (A-12).
- `[FATO]` Estados Unidos: as vendas de mangá em livrarias subiram 8,1% em unidades e 4,6% em valor em 2025 (A-13).
- `[FATO]` Brasil: 676 volumes de mangá lançados em 2025, recorde, segundo a Biblioteca Brasileira de Mangás (A-14). Um artigo atribui aos mangás 46,7% das vendas de quadrinhos, sem período claro (A-15). Na pesquisa Retratos da Leitura de 2024, 10% disseram ler quadrinhos, gibis ou RPG; não há recorte só de mangá (A-14).
- `[FATO]` O fórum r/manga teria cerca de 4,8 milhões de membros, número aproximado de um diretório externo (A-16).

**O que dizem sobre jogos de mangá.** Em *The Manga Works*, quem gosta cita a fantasia: "Bakuman: The Game". Quem rejeita quase nunca rejeita o tema; rejeita a rotina. Em 10 das 18 negativas em inglês aparece tédio ou repetição, e as japonesas e chinesas lidas dizem o mesmo. Uma pessoa que se diz "heavily into manga" contou que iniciou a devolução por achar o jogo "BORING" e depois desistiu dela.

`[INFERÊNCIA]` O tema atrai o clique, mas não segura um jogo em que a página nunca é lida. Nossa diferença, trabalhar na página, ataca exatamente esse vazio. Ainda não sabemos se isso basta para gerar compra.

### 3.4 Artistas e autores independentes

**Tamanho verificável.** `[FATO]` O Comiket 106, em agosto de 2025, reuniu cerca de 23 mil círculos de autores e 250 mil visitas (A-17). A Celsys informa mais de 55 milhões de cópias distribuídas do Clip Studio Paint, contando testes e downloads (A-18); isso **não** é número de artistas ativos. O programa de criação *KumaKuma Manga Editor* tem 841 avaliações na Steam, 76% positivas (A-02).

**O que querem.** `[INFERÊNCIA]` Ferramentas e retorno sobre o próprio trabalho. O jogo não oferece isso.

**Papel recomendado.** Divulgação e controle de qualidade: podem apontar páginas inverossímeis e recomendar o jogo. O tema de respeito à autoria conversa com eles. Transparência sobre arte importa: `[FATO]` três das 40 negativas lidas de *Roottrees* criticam imagens que atribuem a IA.

### 3.5 Barreiras de entrada

| Barreira | Evidência | Gravidade | Resposta |
|---|---|---|---|
| **Duração curta** | 52% das negativas de *Storyteller* falam de preço, duração ou rejogabilidade; MVP de 125 min `[HIPÓTESE]` contra reembolso até 2 h | Alta | Tratar o MVP como demo ou teste, ou ampliar antes de cobrar preço comparável; declarar a duração na loja |
| **Leitura em outro idioma** | "Sem tradução = reembolso" (*News Tower*, português) | Alta | Português no lançamento; texto curto |
| **Leitura em si** | Só 12 de 945 negativas falam em excesso de texto; há relatos de dislexia e letra ruim | Média | O problema aparente é legibilidade e ritmo, não haver texto |
| **Sentido japonês** | Nenhuma evidência nos comparáveis; GH-2 do GDD já prevê o teste | Desconhecida, potencialmente alta | Setas na primeira página; testar com quem nunca leu mangá |
| **Conhecimento de mangá** | O kit de termos (*name*, eixo, virada) é estranho a leigos | Média | Explicar pela página, nunca por glossário obrigatório |
| **Preço** | Queixa ligada à duração, raramente isolada | Média | Decidir depois do Agente 1 e do teste de duração |

## 4. O público de mangá compra jogos assim?

| A favor | Contra |
|---|---|
| `[FATO]` Mistérios com estética de anime vendem: *Magical Girl Witch Trials* tem 36.534 avaliações, 96% positivas (A-02) | `[INFERÊNCIA]` Isso prova interesse por **estilo**, elenco e mistério, não por **editar mangá** |
| `[FATO]` *Urban Myth Dissolution Center*, publicado pela Shueisha Games, passou de 100 mil cópias em 10 dias (A-05) e tem 6.630 avaliações | `[FATO]` *The Manga Works* tem 297; *Game Dev Story*, do mesmo estúdio e com base parecida, 1.549 |
| `[FATO]` *Bakuman*, mangá sobre fazer mangá, tem mais de 15 milhões de exemplares em circulação (A-04): o bastidor interessa a leitores | `[INFERÊNCIA]` Gostar de ler sobre bastidores não é o mesmo que comprar um jogo sobre eles |
| `[FATO]` Uma pesquisa de 2021 diz que quem vê anime tem 1,5 vez mais chance de jogar semanalmente em PC ou console (A-06) | Mede espectadores de anime, não leitores de mangá; os gêneros favoritos citados são RPG japonês, romance visual e cartas |
| `[FATO]` *Guild Tankyudan e Yokoso!*, *Demons' Timeline* e *Death Game no Hokokusho*, deduções japonesas, têm 2.099, 1.623 e 3.185 avaliações, de 96% a 98% positivas (A-02) | `[FATO]` Fora *The Manga Works*, só 15 de 1.927 avaliações em inglês da amostra citam mangá, anime ou romance visual |

**Veredito sobre H-02: parcialmente apoiada.** Dedução com estética de mangá tem público demonstrado no Japão e na China. A versão forte, "leitores de mangá em geral formam o mercado deste jogo", não foi comprovada. No Ocidente, a evidência é fraca nos dois sentidos: quase não se fala de mangá nesses jogos, mas também nenhum deles trata de mangá.

## 5. Demanda real ou falta de concorrentes?

`[FATO]` Buscas em inglês e japonês, e na loja da Steam, não encontraram um jogo em que se edita a página de mangá de outra pessoa (A-19). **A ausência não prova oportunidade.** Pode significar que ninguém pensou nisso, que é caro ou que não interessa.

| Demanda | Evidência | Classificação |
|---|---|---|
| Deduzir com provas visuais | Vários sucessos pagos e pedidos de mais jogos | **Comprovada** |
| Decidir com evidência numa redação | Queixas sobre *Headliner* e *News Tower* | **Indício** |
| Ser mangaká ou viver esse bastidor | *The Manga Works*, *Bakuman* | **Existe, mas pequena em jogos** |
| Ser **editor** de mangá e corrigir páginas | Nenhum pedido espontâneo encontrado | **Não comprovada** |

`[INFERÊNCIA]` O jogo deve ser vendido como dedução em páginas ilustradas, com uma redação de mangá como cenário. Vendê-lo como realização do sonho de ser editor apoia o projeto na demanda que não conseguimos ver.

## 6. Quadro de sinais

| Força | Sinal | Por que conta |
|---|---|---|
| **Forte** | Mercado pago de dedução e documentos, em vários jogos e anos | Compra real, mecânica próxima |
| **Forte** | Rejeição a jogos curtos com preço percebido como alto | Contagem alta e leitura coerente, em inglês e português |
| **Forte** | Tradução ruim quebra jogos de dedução | 64 de 118 avaliações japonesas de *Golden Idol* citam idioma ou tradução; várias descrevem culpado e vítima trocados |
| **Médio** | Estética de anime com mistério vende na China e no Japão | Compra real, mas produto diferente do nosso |
| **Fraco** | Compradores queriam mais trabalho editorial | Poucos comentários |
| **Fraco** | Fãs de anime jogam mais | Pesquisa vista só no buscador, população diferente |
| **Fraco** | Vendas de mangá em alta | Mostra leitores, não jogadores |
| **Ausente** | Pessoas pedindo um jogo de editor de mangá | Busca limitada; Reddit inacessível |
| **Ausente** | Intenção de compra, lista de desejos ou teste do conceito | Nada foi testado |
| **Ausente** | Reação de não leitores ao sentido japonês | Nada foi testado |

## 7. Público recomendado

**Primário:** jogador de PC que terminou ao menos um jogo como *Obra Dinn*, *Golden Idol*, *Strange Horticulture* ou *Roottrees*, lê com prazer e aceita uma experiência finita. Não precisa ler mangá. `[HIPÓTESE]` Subgrupo inicial ideal: os que também leem mangá ou quadrinhos, por entenderem a promessa mais depressa.

**Secundário:** leitores de mangá curiosos por bastidores e já habituados a jogos narrativos. **Divulgadores:** artistas, editores e professores de quadrinhos.

**Quem não é público:**

- quem busca economia, expansão e centenas de horas;
- quem quer desenhar, montar páginas livremente ou publicar o próprio mangá;
- quem quer ação, romance ou histórias de séries famosas;
- quem não quer ler;
- crianças, sem uma avaliação específica de linguagem e temas;
- quem só joga no celular, plataforma fora do escopo atual.

## 8. Mercados e idiomas

### 8.1 Números

`[FATO]` Participação de cada idioma nas avaliações (A-02), comparada com o idioma dos usuários da Steam em novembro de 2026 (A-07). O total é o de `language=all`.

| Jogo | Total | Inglês | Chinês simpl. | Japonês | Português BR | Coreano |
|---|--:|--:|--:|--:|--:|--:|
| **Usuários da Steam** | n/d | **39,5%** | **21,9%** | **2,3%** | **4,3%** | **1,3%** |
| *Papers, Please* | 81.308 | 54,3% | 3,4% | 0,8% | 6,0% | 2,3% |
| *Chants of Sennaar* | 37.639 | 41,7% | 35,1% | 1,1% | 1,8% | 3,4% |
| *Obra Dinn* | 36.376 | 57,8% | 16,3% | 1,7% | 3,5% | 5,2% |
| *Strange Horticulture* | 16.588 | 66,5% | 11,2% | 0,6% | 2,3% | 1,9% |
| *Golden Idol* | 11.364 | 65,8% | 13,5% | 1,9% | 2,5% | 5,1% |
| *Roottrees* | 11.001 | 50,9% | 40,3% | 0,3% | 0,9% | 1,2% |
| *Storyteller* | 9.871 | 48,9% | 13,8% | 0,2% | 6,1% | 1,3% |
| *Hypnospace* (só em inglês) | 5.711 | 90,9% | 1,4% | 0,2% | 2,7% | 0,4% |
| *The Manga Works* | 297 | 18,2% | **46,8%** | 8,4% | 1,7% | 8,4% |
| *Urban Myth D. C.* (Japão) | 6.630 | 11,7% | 25,8% | **37,8%** | 0,8% | 10,3% |
| *Magical Girl Witch Trials* (Japão) | 36.534 | 2,4% | **70,0%** | 13,0% | n/c | n/c |
| *Guild Tankyudan* (Japão) | 2.099 | 0,8% | 31,3% | **55,7%** | n/c | n/c |

n/d: total não informado na fonte. n/c: não consultado.

### 8.2 Ordem recomendada

| Ordem | Idioma | Motivo | Cuidado |
|---|---|---|---|
| 1 | **Inglês** | Maior parcela em quase todos os comparáveis ocidentais | Escrever para leitura rápida; revisão nativa |
| 1 | **Português do Brasil** | Idioma do projeto, custo menor e aprovação de 95% a 100% nos principais comparáveis. O Brasil é bom lugar para testar barato | Parcela de 1% a 6%: ajuda, mas não sustenta o projeto sozinho |
| 2 | **Chinês simplificado** | 11% a 40% na maioria das deduções ocidentais da tabela; quase metade de *The Manga Works* | Exige revisor nativo; decidir após sinal em listas de desejos |
| 3 | **Japonês** | Dedução feita no Japão tem público local e o tema é nativo | Importados ficam entre 0,1% e 2,3%. Erros de tradução e de cultura editorial seriam muito visíveis |
| 4 | Coreano, espanhol, francês e alemão | Parcelas menores; decidir por listas de desejos | Não dividir verba cedo |

`[INFERÊNCIA]` **Localizar este jogo é mais que traduzir.** Pistas ficam nas falas, o tamanho do balão limita o texto e a prova depende da palavra exata. Cada idioma precisa que alguém jogue os casos do início ao fim. A lição de *Golden Idol* é direta: uma avaliação japonesa resume que seria perfeito "se a tradução ficasse decente" (tradução nossa).

No Brasil, `[FATO]` a falta de português aparece mesmo entre quem recomenda: 10 de 103 avaliações de *Hypnospace* e 7 de 38 de *Lacuna* mencionam idioma. A chegada da tradução foi comemorada em *News Tower* e *Roottrees*.

## 9. Hipóteses e testes baratos

As metas são propostas para decidir, não referências do setor. Oito pessoas revelam problemas graves, não estimam mercado.

| ID | Hipótese | Teste mais barato antes de produzir | Sinal para rever |
|---|---|---|---|
| PH-1 | Fãs de dedução se interessam pelo tema | Mostrar uma página do Caso B e uma frase a 8 fãs de dedução que não leem mangá; pedir que expliquem o jogo e digam o que pagariam por ele | Menos de 5 em 8 querem jogar a próxima página |
| PH-2 | Leitores de mangá valorizam **editar**, não só o tema | O mesmo com 8 leitores de mangá; comparar com a ideia de "ser mangaká" | A maioria escolhe desenhar ou administrar |
| PH-3 | Sentido japonês não afasta leigos | Página em papel, sem ajuda e depois com setas (com GH-2 do GDD) | 3 em 8 ainda erram a ordem após a ajuda |
| PH-4 | "Dedução em páginas" atrai mais que "seja editor de mangá" | Duas imagens e duas frases, apresentadas em ordem alternada; medir escolha e motivo | A segunda ganha com clareza entre fãs de dedução |
| PH-5 | Mais de uma solução defensável é prazer, não frustração | Caso em papel; perguntar "dava para saber?" e "sua saída foi justa?" | Metade pede a resposta certa ou chama de arbitrário |
| PH-6 | A duração é aceitável pelo preço | Cronometrar os três casos; só depois perguntar o preço máximo | Jogadores rápidos terminam em menos de 2 h |
| PH-7 | Há procura fora do círculo de conhecidos | Página de loja com arte representativa e uma demo de um caso; observar listas de desejos por idioma | Pouca conversão entre visitantes do gênero; fixar a meta com o Agente 8 antes de publicar |
| PH-8 | A lógica sobrevive à tradução | Traduzir um caso para o inglês e testá-lo com 4 pessoas que não viram o original | Alguma prova deixa de ser dedutível |

**Ordem:** PH-1, PH-2, PH-3 e PH-5 cabem no mesmo teste de papel. PH-4 usa as imagens que já existem. PH-7 vem só depois de o protótipo agradar.

**Condição de abandono ou reformulação:** se PH-1 e PH-2 falharem juntas, não há público primário. Se só PH-2 falhar, o jogo continua, mas mangá passa a ser cenário e estilo, não promessa.

## Apêndice: reprodução

Endereço, trocando `ID`, `IDIOMA` (`english`, `brazilian`, `japanese`, `schinese`, `all`) e `VOTO` (`negative`, `positive`, `all`):

`https://store.steampowered.com/ajaxappreviews/ID?json=1&purchase_type=all&num_per_page=100&filter=recent&language=IDIOMA&review_type=VOTO`

**IDs:** 239030 *Papers*; 653530 *Obra Dinn*; 1677770 *Golden Idol*; 1574580 *Strange Horticulture*; 1624540 *Storyteller*; 844590 *Hypnospace*; 1649950 *News Tower*; 2754380 *Roottrees*; 1364100 *Lacuna*; 918820 *Headliner*; 1921770 *The Manga Works*; 1931770 *Sennaar*; 2089600 *Urban Myth*; 3101040 *Magical Girl Witch Trials*; 4327530 *Guild Tankyudan*; 4198660 *Demons' Timeline*; 5044770 *Death Game no Hokokusho*. Novas avaliações mudam a amostra; os textos não foram guardados no repositório.

**Expressões**, sem diferenciar maiúsculas, uma contagem por avaliação:

```text
preco_duracao: too short|very short|short (game|for)|\bprice|worth (the (price|money|full)|it|\$|full|my|your|\d)|on sale|\$ ?\d|overpriced|expensive|replayab
tedio: tedious|repetitive|repetition|boring|\bbored|\bgrind|\bslog|\bchore|monoton|\bdull\b
trabalho: feels? (too much )?like (a |an |my |doing |i'?m )?(actual |second )?(work|job|homework|chore|paperwork|admin)|homework|paperwork|like work|day job|feels? like i'?m (at )?work
interface: \bui\b|\bux\b|interface|\bcontrols\b|controller|steam ?deck|clunky|\bfont|tiny text|text (is )?(too )?small|clicking and dragging
historia: (story|plot|narrative|writing|ending)[^.!?]{0,60}(weak|boring|lack|predictab|disappoint|bland|shallow|flat|poor|bad|underwhelm|generic|not)|(weak|boring|lackluster|predictable|disappointing|bland|shallow|poor|bad) (story|plot|narrative|writing|ending)
facil: too easy|so easy|brute.?forc|trivial|no challenge|not much challenge|trial and error|very easy|extremely easy
obscuro: obtuse|confus|too (hard|difficult)|vague|unintuitive|no idea what|\bguide\b|walkthrough|google|unclear|frustrat|guess
escolha: (choice|decision)s?[^.!?]{0,60}(matter|shallow|binary|illusion|limited|no effect|little)|railroad|on rails|linear|no depth|lacks? depth
pressa: stress|timer|time limit|the clock|too fast|punish
muita_leitura: too much (reading|text|dialog)|(lot|lots|so much|pages) (of|to) (reading|text|read)|walls? of
dedução (positivas): deduc|detective|\blogic|puzzle|figur(e|ing) (it )?out|clue|piec(e|ing) together
mangá: \bmanga|\banime|visual novel
idioma (japonês): 翻訳|日本語|和訳|誤訳|ローカライズ
idioma (português): portugu|pt-?br|tradu|idioma|ingl[eê]s|localiza
```
