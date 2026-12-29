# Relatório do Agente 2: público e demanda

**Data:** 2026-12-29. **Entregável:** [`docs/research/audience.md`](../audience.md).

## Método

1. Leitura do plano, da base comum, da visão geral da narrativa e das seções 1, 2, 7, 12 e 13 do GDD.
2. Coleta pela API de avaliações da Steam: 945 negativas e 1.036 positivas em inglês de 11 jogos, mais português e japonês. Totais por idioma de 14 jogos, com a mesma definição, e de mais 4 jogos japoneses em consulta parcial.
3. Leitura de cerca de 1.000 trechos, dos quais 418 negativos em inglês. Temas contados por expressões regulares e conferidos em 20 trechos por tema.
4. Buscas sobre leitores de mangá, vendas, artistas, comunidades e jogos sobre edição.

Nenhum nome ou identificador de jogador foi gravado nos documentos. Nenhum jogador foi entrevistado.

## Achados e confiança

| Achado | Confiança | Motivo |
|---|---|---|
| Dedução e documentos têm público pagante | Alta | Vários jogos, contagens diretas |
| Duração curta com preço alto gera rejeição | Alta | 52 de 100 negativas de *Storyteller*, com leitura coerente em português |
| Tradução é parte da mecânica nesses jogos | Alta | 64 de 118 avaliações japonesas de *Golden Idol* citam idioma ou tradução |
| Dedução com estética de mangá funciona na China e no Japão | Média | Compra real, mas os jogos vendem elenco e mistério, não edição |
| Jogadores de simulação de redação queriam editar mais | Baixa a média | Poucos comentários, coerentes entre dois jogos |
| Leitores de mangá comprariam um jogo de editor | Baixa | Nenhuma prova direta |

## Hipóteses

| ID | Resultado | Explicação |
|---|---|---|
| **H-02** | **Parcialmente apoiada** | Há público comum no Japão e na China quando o jogo é de dedução e tem estética de mangá. Não há prova para o leitor de mangá em geral nem para o Ocidente. O público primário deve ser o de dedução |
| H-01 | Não testada | As avaliações apoiam o prazer de deduzir, mas nenhum comparável usa páginas de mangá. Depende do teste em papel |
| H-03 | Sinal contrário | O MVP de 125 min `[HIPÓTESE]` fica muito abaixo das 7 a 12 horas medianas de quem elogia jogos de dedução e perto do limite de reembolso |
| H-04 | Fora do escopo | Sem evidência nova |

## Limites

- Avaliações recentes, não aleatórias. Avaliações não são vendas.
- Trechos lidos em geral até 200 a 330 caracteres. Um único codificador; "história fraca" acertou 12 de 20 na conferência, então vale só como indício.
- A lista de comparáveis favorece jogos bem-sucedidos. Não mede quantos do gênero fracassaram.
- Sites de imprensa e institutos não abriram nesta rede (A-06 e A-12 a A-15, entre outros). Estão marcados como resultado de busca e **não** contam como leitura da fonte.
- Reddit bloqueado e itch.io não consultado diretamente. Os "sinais ausentes" podem existir nesses lugares.
- Leitura de japonês e chinês sem revisão por falante nativo.

## Dúvidas para outros agentes

1. **Agentes 1 e 8:** o MVP será vendido, usado como demo ou só como teste? A duração muda preço e risco de reembolso.
2. **Agente 3:** soluções igualmente defensáveis agradam a quem procura uma resposta exata? Sugestão: incluir PH-5 no primeiro teste.
3. **Agente 6:** o tamanho dos balões comporta inglês e português no Steam Deck?
4. **Agente 8:** quem revisará chinês e japonês, e quando? Sem revisor nativo, não anunciar esses idiomas.
5. **Coordenação:** a mensagem da loja deve começar por "dedução em páginas ilustradas" ou por "editor de mangá"? A recomendação é a primeira, com teste em PH-4.

## Fontes

Todas acessadas em 2026-12-29.

| ID | Título | URL | Profundidade |
|---|---|---|---|
| A-01 | Steam, textos de avaliações por jogo, idioma e voto | https://store.steampowered.com/ajaxappreviews/1921770?json=1&purchase_type=all&num_per_page=100&filter=recent&language=english&review_type=negative (trocar o ID conforme o apêndice) | API |
| A-02 | Steam, totais de avaliações por idioma. *Game Dev Tycoon* (239820), *Game Dev Story* (1847240) e *KumaKuma* (1020820) lidos no atributo `data-props` da página do jogo | https://store.steampowered.com/ajaxappreviews/1921770?json=1&purchase_type=all&num_per_page=1&filter=recent&language=all&review_type=all e https://store.steampowered.com/app/239820/ | API e página |
| A-03 | Wikipedia, *Papers, Please* | https://en.wikipedia.org/wiki/Papers,_Please | página (trechos sobre vendas) |
| A-04 | Wikipedia, *Bakuman* | https://en.wikipedia.org/wiki/Bakuman | página (trechos sobre vendas) |
| A-05 | Gematsu, *Urban Myth Dissolution Center*, 100 mil em 10 dias | https://gematsu.com/2025/02/urban-myth-dissolution-center-sales-top-100000-in-10-days | resultado de busca |
| A-06 | Advanced Television, anime e eSports (Interpret, 2021) | https://advanced-television.com/?p=187944 | resultado de busca |
| A-07 | Steam Hardware & Software Survey, novembro de 2026 | https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam?l=english | página |
| A-09 | Reembolsos na Steam: 14 dias e menos de 2 horas | https://store.steampowered.com/steam_refunds/?l=brazilian | resultado de busca |
| A-10 | Steam Detective Fest 2026; Thinky Direct 2026 | https://simulationdaily.com/news/steam-detective-fest-2026/ e https://www.gamespress.com/Thinky-Direct-2026-Spotlights-More-Than-40-Upcoming-Puzzle-Games-World | resultado de busca |
| A-11 | Discussões da Steam sobre jogos parecidos | https://steamcommunity.com/app/1677770/discussions/0/5876659925424136789 | resultado de busca |
| A-12 | Automaton, pesquisa com 3.000 pessoas no Japão (Comici) | https://automaton-media.com/en/news/is-japan-really-experiencing-a-manga-readership-decline-survey-of-3000-finds-only-6-7-of-manga-readers-have-dropped-the-medium-over-five-years/ | resultado de busca |
| A-13 | ICv2, mangá nos EUA em 2025 (Circana BookScan) | https://icv2.com/articles/markets/view/61706/manga-week-full-year-2025-circana-bookscan-top-20-manga-graphic-novels | resultado de busca |
| A-14 | Busca sobre mangá no Brasil: 676 volumes (Biblioteca Brasileira de Mangás) e 10% (Retratos da Leitura). O buscador não ligou cada número a uma página; confirmar antes de citar fora daqui | https://www.prolivro.org.br/wp-content/uploads/2025/06/Retratos-da-Leitura_COMPLETO_com2-3capa-1.pdf (página candidata aos 10%) | resultado de busca |
| A-15 | O Vício, mangás e vendas de quadrinhos (BookInfo) | https://ovicio.com.br/mangas-ja-representam-46-das-vendas-de-quadrinhos-no-brasil-diz-pesquisa/ | resultado de busca |
| A-16 | The Hive Index, r/manga | https://thehiveindex.com/communities/r-manga/ | resultado de busca |
| A-17 | Anime News Network, Comiket 106. A origem exata da contagem de círculos não ficou clara no buscador | https://www.animenewsnetwork.com/news/2025-08-17/comic-market-106-draws-250000-attendees-across-2-days/.227726 | resultado de busca |
| A-18 | Gamebiz, Clip Studio Paint, 55 milhões de cópias | https://gamebiz.jp/news/412199 | resultado de busca |
| A-19 | Buscas por jogo de editor de mangá, em inglês e japonês, e na loja da Steam ("manga editor", "漫画家", "編集者") | https://store.steampowered.com/api/storesearch/?term=manga%20editor&cc=us&l=english | API e resultado de busca |

A-08 não foi usado.

**Memória:** nada foi usado nem gravado.
