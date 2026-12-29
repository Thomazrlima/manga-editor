# Agente 1: mercado e concorrência

Relatório independente. Entregáveis: [market.md](../market.md) e [competitors.csv](../competitors.csv). Data: 2026-12-29.

## Método

1. Leitura do plano, do canon e das seções 1, 2 e 12 do GDD.
2. Buscas na loja da Steam em cinco idiomas e buscas na web, inclusive por jogos anunciados.
3. Coleta de preço, data e avaliações por API, conferindo o nome devolvido para cada appid.
4. Leitura do trecho inicial de avaliações positivas e negativas, sobretudo as negativas.
5. Classificação em cinco grupos e validação do CSV com o parser do Python: 63 linhas, 17 colunas, nenhuma célula vazia, IDs de fonte únicos.

**Definição de avaliações:** `language=all`, `purchase_type=all`. O caminho `/appreviews/` redireciona para a página inicial; usamos `/ajaxappreviews/`.

## Achados

| Achado | Confiança |
|---|---|
| Não encontramos jogo em que se prove um problema em página de mangá e se negocie com o autor | Média; itch.io, celular e lojas asiáticas pouco cobertos |
| O papel de editor-chefe já é ocupado, sobretudo por jornais | Alta |
| Dedução e documentos têm público pagante em PC | Alta |
| Jogos com tema de criação de mangá têm volume pequeno na Steam | Alta para a amostra; média para o mercado |
| Repetição, escolhas sem efeito, pouca duração e chute são as queixas recorrentes | Média; amostra de trechos |
| *Good News* e *Bestseller Tycoon* são as ameaças mais próximas ainda não lançadas | Média; só descrição da loja |
| O nome "Manga Editor" colide com ferramenta existente e confunde a categoria | Alta para a colisão, média para o efeito |

**Veredito:** seguir para protótipo barato. A evidência não autoriza previsão de vendas nem produção completa.

## Hipóteses

| ID | Situação | Motivo |
|---|---|---|
| H-02, público comum | Não confirmada | Os dois públicos existem separados; nenhum dado mostra a interseção |
| H-01, diversão sem gestão | Apoio indireto | Jogos de dedução vão bem sem gestão, e *Do Not Feed the Monkeys* é criticado pela gestão extra. Falta teste |
| H-03, campanha curta sustenta o preço | Parcial | Obras curtas são aprovadas, mas a duração é cobrada, sobretudo a US$ 14,99 |
| H-04, custo de arte | Não avaliada | Fora do alcance desta pesquisa |
| "Não há concorrente porque ninguém fez jogo de editor" | Refutada | Há vários, inclusive quatro lançamentos entre agosto e dezembro de 2026 com publicação ou edição como tema |
| "Reordenar quadros é inédito" | Refutada | *FRAMED* e *Storyteller* |

## Recomendações às outras etapas

- **Game design:** não destacar a prova antes do jogador (*Orwell*), explicar a causa do resultado (*The Newspapers of the day*) e variar a pergunta a cada edição (*News Tower*).
- **UX:** releitura instantânea (*Obra Dinn*), texto grande (*Strange Horticulture*) e teste real no Steam Deck (*Papers, Please*).
- **Produção:** não precificar 125 minutos como campanha completa e avaliar chinês simplificado.
- **Marca:** trocar o nome público.

## Limites

- Nenhum jogo foi jogado.
- Avaliações foram lidas em trechos, com amostras pequenas em títulos pouco avaliados.
- itch.io, lojas de console e de celular só por resultado de busca.
- Jogos conhecidos estão super-representados em documentos e dedução.
- Mecânicas de títulos muito conhecidos combinam descrição da loja, avaliações e conhecimento geral.

## Dúvidas em aberto

1. Quem gosta de *Golden Idol* aceita ler página de mangá, inclusive no sentido japonês?
2. *Good News* pede correção de texto livre, escolha entre opções ou marcação? A loja não esclarece.
3. Há protótipos de edição de mangá no itch.io ou em lojas japonesas de celular?
4. A baixa escala dos jogos de mangá vem do tema, da qualidade ou da divulgação?

## Fontes

Todas acessadas em 2026-12-29.

### Gerais

| ID | Título | URL | Profundidade |
|---|---|---|---|
| M-01 | Steam, detalhes de aplicativos (preço, data, descrição), Estados Unidos e Brasil | https://store.steampowered.com/api/appdetails | API |
| M-02 | Steam, totais e textos de avaliações | https://store.steampowered.com/ajaxappreviews/ | API |
| M-03 | Steam, busca rápida da loja | https://store.steampowered.com/api/storesearch/ | API |
| M-04 | Steam, página de resultados de busca | https://store.steampowered.com/search/ | página |
| M-05 | Wikipedia: *Papers, Please* (vendas), *Return of the Obra Dinn*, *The Case of the Golden Idol*, *Storyteller*, *Framed*, *Game Dev Tycoon*, *Her Story*, *The Westport Independent* (plataformas); trechos consultados | https://en.wikipedia.org/wiki/Papers,_Please · https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn · https://en.wikipedia.org/wiki/The_Case_of_the_Golden_Idol · https://en.wikipedia.org/wiki/Storyteller_(video_game) · https://en.wikipedia.org/wiki/Framed_(video_game) · https://en.wikipedia.org/wiki/Game_Dev_Tycoon · https://en.wikipedia.org/wiki/Her_Story_(video_game) · https://en.wikipedia.org/wiki/The_Westport_Independent | página |
| M-06 | Textos sobre estimativa de vendas por avaliação | https://www.steampageanalyzer.com/blog/steam-review-to-sales-multiplier · https://www.gamedeveloper.com/business/using-steam-reviews-to-estimate-sales | resultado de busca |
| M-07 | *Seeker Eye* (Gematsu e Push Square) | https://www.gematsu.com/2026/08/mages-announces-occult-suspense-visual-novel-seeker-eye-for-ps5-switch · https://www.pushsquare.com/news/2026/10/this-new-ps5-visual-novel-is-absolutely-bursting-with-style | resultado de busca |
| M-08 | *The Manga Works* e *Magazine Mogul* em outras lojas | https://apps.apple.com/app/id1140419709 · https://www.dekudeals.com/items/the-manga-works · https://www.xbox.com/en-US/games/store/_/9P5XBMG9BWJL · https://store.playstation.com/en-id/concept/10000359 · https://apps.apple.com/au/app/magazine-mogul/id929537562 | resultado de busca |
| M-09 | Jogos de edição e censura no itch.io | https://scottking.itch.io/the-contrarian-press · https://yuehan-wang.itch.io/out-of-context · https://eastbayimmersivegames.itch.io/editors-edge · https://affroriffo.itch.io/the-proofreader | resultado de busca |

### Por jogo

Dados obtidos por M-01 e M-02 para cada appid. O endereço é o da página pública correspondente.

| ID | Título | URL | Profundidade |
|---|---|---|---|
| M-10 | *Magazine Mogul* | https://store.steampowered.com/app/2054800/ | API |
| M-11 | *Games Mag Tycoon* | https://store.steampowered.com/app/5403670/ | API |
| M-12 | *News Tower* | https://store.steampowered.com/app/1649950/ | API |
| M-13 | *Front Page* | https://store.steampowered.com/app/4075840/ | API |
| M-14 | *The Newspapers of the day* | https://store.steampowered.com/app/3930370/ | API |
| M-15 | *THE EDITOR* | https://store.steampowered.com/app/2310920/ | API |
| M-16 | *Editor's Hell* | https://store.steampowered.com/app/2171750/ | API |
| M-17 | *The Westport Independent* | https://store.steampowered.com/app/352240/ | API |
| M-18 | *Good News* | https://store.steampowered.com/app/3069820/ | API |
| M-19 | *Bestseller Tycoon* | https://store.steampowered.com/app/4824430/ | API |
| M-20 | *Comic Company Manager* | https://store.steampowered.com/app/1612950/ | API |
| M-21 | *Comic Book Tycoon* | https://store.steampowered.com/app/1237080/ | API |
| M-22 | *Publisher Tycoon* | https://store.steampowered.com/app/517300/ | API |
| M-23 | *News Tycoon* | https://store.steampowered.com/app/581220/ | API |
| M-24 | *Comic Book Store Simulator* | https://store.steampowered.com/app/3354220/ | API |
| M-25 | *FRAMED Collection* | https://store.steampowered.com/app/322450/ | API |
| M-26 | *Storyteller* | https://store.steampowered.com/app/1624540/ | API |
| M-27 | *Gorogoa* | https://store.steampowered.com/app/557600/ | API |
| M-28 | *The Manga Works* | https://store.steampowered.com/app/1921770/ | API |
| M-29 | *Keep Drawing: Webtoon Tycoon* | https://store.steampowered.com/app/4871300/ | API |
| M-30 | *The Fable: Manga Build Roguelike* | https://store.steampowered.com/app/3187880/ | API |
| M-31 | *ComicKingdom* | https://store.steampowered.com/app/3423550/ | API |
| M-32 | *MangaCo* | https://store.steampowered.com/app/3931290/ | API |
| M-33 | *KumaKuma Manga Editor* | https://store.steampowered.com/app/1020820/ | API |
| M-34 | *Manga Maker Comipo* | https://store.steampowered.com/app/262490/ | API |
| M-35 | *Anime Studio Story* | https://store.steampowered.com/app/1933970/ | API |
| M-36 | *Anime Studio Tycoon* | https://store.steampowered.com/app/1217340/ | API |
| M-37 | *Game Dev Story* | https://store.steampowered.com/app/1847240/ | API |
| M-38 | *Game Dev Tycoon* | https://store.steampowered.com/app/239820/ | API |
| M-39 | *Mad Games Tycoon* | https://store.steampowered.com/app/341000/ | API |
| M-40 | *Mad Games Tycoon 2* | https://store.steampowered.com/app/1342330/ | API |
| M-41 | *City Game Studio: Your Game Dev Adventure Begins* | https://store.steampowered.com/app/726840/ | API |
| M-42 | *Plot Twist* | https://store.steampowered.com/app/3217130/ | API |
| M-43 | *Drafting Tales* | https://store.steampowered.com/app/976030/ | API |
| M-44 | *Moviehouse – The Film Studio Tycoon* | https://store.steampowered.com/app/1576280/ | API |
| M-45 | *Filmmaker Tycoon* | https://store.steampowered.com/app/778010/ | API |
| M-46 | *Scriptorium: Master of Manuscripts* | https://store.steampowered.com/app/3119540/ | API |
| M-47 | *Not For Broadcast* | https://store.steampowered.com/app/1147550/ | API |
| M-48 | *Papers, Please* | https://store.steampowered.com/app/239030/ | API |
| M-49 | *Not Tonight* | https://store.steampowered.com/app/733790/ | API |
| M-50 | *Contraband Police* | https://store.steampowered.com/app/756800/ | API |
| M-51 | *Death and Taxes* | https://store.steampowered.com/app/1166290/ | API |
| M-52 | *Headliner: NoviNews* | https://store.steampowered.com/app/918820/ | API |
| M-53 | *HEADLINER* | https://store.steampowered.com/app/680980/ | API |
| M-54 | *Beholder* | https://store.steampowered.com/app/475550/ | API |
| M-55 | *Orwell: Keeping an Eye On You* | https://store.steampowered.com/app/491950/ | API |
| M-56 | *Passed by Censor* | https://store.steampowered.com/app/4957320/ | API |
| M-57 | *Return of the Obra Dinn* | https://store.steampowered.com/app/653530/ | API |
| M-58 | *The Case of the Golden Idol* | https://store.steampowered.com/app/1677770/ | API |
| M-59 | *The Rise of the Golden Idol* | https://store.steampowered.com/app/2716400/ | API |
| M-60 | *Her Story* | https://store.steampowered.com/app/368370/ | API |
| M-61 | *The Roottrees are Dead* | https://store.steampowered.com/app/2754380/ | API |
| M-62 | *The Operator* | https://store.steampowered.com/app/1771980/ | API |
| M-63 | *Duck Detective: The Secret Salami* | https://store.steampowered.com/app/2637990/ | API |
| M-64 | *The Incident at Galley House* | https://store.steampowered.com/app/3641000/ | API |
| M-65 | *Strange Horticulture* | https://store.steampowered.com/app/1574580/ | API |
| M-66 | *Chinatown Detective Agency* | https://store.steampowered.com/app/1172190/ | API |
| M-67 | *Lacuna – A Sci-Fi Noir Adventure* | https://store.steampowered.com/app/1364100/ | API |
| M-68 | *Hypnospace Outlaw* | https://store.steampowered.com/app/844590/ | API |
| M-69 | *Do Not Feed the Monkeys* | https://store.steampowered.com/app/658850/ | API |
| M-70 | *Tiny Bookshop* | https://store.steampowered.com/app/2133760/ | API |
| M-71 | *The Republia Times* | https://en.wikipedia.org/wiki/The_Republia_Times | página |
| M-72 | *Bakuman* | https://en.wikipedia.org/wiki/Bakuman | página |
| M-73 | *Wagamama High Spec* | https://store.steampowered.com/app/575480/ | API |
