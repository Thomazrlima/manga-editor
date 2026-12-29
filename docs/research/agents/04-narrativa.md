# Relatório do Agente 4: narrativa e universo

**Data:** 2026-12-29. **Entregável:** [`docs/design/narrative.md`](../../design/narrative.md).

## Método

1. Leitura de `PLAN.md` e `canon.md`. Na consulta, `game-design.md` ainda não existia; os detalhes dos casos são propostas a conciliar.
2. Buscas em inglês e japonês sobre redação, *name*, enquetes, pausas, condições de trabalho, assédio, direitos morais, localização e colisão de nomes.
3. Tentativa de abrir oito páginas (Google Arts & Culture, Web Japan, Anime News Network, KAI-YOU, Automaton, Clip Studio, Kodansha Manga Academy e AdverTimes). **Todas falharam por restrição de rede.** Nenhuma fonte foi lida na íntegra; não se tentou contornar.
4. Escrita do elenco a partir de desacordos sobre a página e cálculo do volume de texto por blocos.

Não houve teste com jogadores, entrevista com editores nem leitura sensível.

## Decisões

| Decisão | Motivo |
|---|---|
| Presente próximo, bairro fictício de Tóquio | Crise do impresso e reações em rede ficam plausíveis sem reproduzir empresa real |
| *Faísca*, plataforma da própria editora, como concorrente | Pressão com bons argumentos, sem vilão |
| Oito personagens com retrato; cinco no MVP | Limita arte e texto |
| Contestação com razão, evidência e alternativa | Impede que o autor vire obstáculo |
| 14 variáveis: 12 autorais e 2 gerais | Memória perceptível com texto em camadas |
| Cinco finais por proposta escolhida, sem ranking | O fim é uma decisão, não uma nota |
| Encerrar a revista bem está sempre disponível | Combina com o tema e evita beco sem saída |
| Campanha autoral, sem modo infinito | Respeita o limite de conteúdo feito à mão |

## Alternativas rejeitadas

- **Anos 1990:** custo de pesquisa e perda do conflito digital.
- **Diretor vilão ou sabotagem interna:** resolveria a crise com intriga, não com edição.
- **Mistério sobre a chefia anterior:** disputaria atenção com *O Farol de Sal*.
- **Barra de amizade:** incentivaria agradar, não argumentar.
- **Diálogo próprio para cada combinação:** 109.200 palavras só no corpo das conversas, contra cerca de 38 mil na proposta inteira.
- **Mostrar o conteúdo dos ataques a Ibuki:** acrescenta choque, não decisão.
- **Enquete como juiz:** reduziria a escolha a um número.

## Confiança

| Tema | Nível | Razão |
|---|---|---|
| Conversa, *name* e reunião editorial | Média | Fontes de editora e institucional, vistas só em resumo de busca |
| Enquetes | Média-baixa | Relato de um ex-editor de revista semanal |
| Excesso de trabalho | Média-baixa | Amostra de criadores em geral; resumo de imprensa, sem método lido |
| Rotina de uma revista mensal pequena | **Baixa** | Não foram encontrados números de equipe, espelho ou calendário |
| Direitos e legislação | Média-baixa | Material jurídico em resumo; sem revisão profissional |
| Volume de texto | Média-baixa | A conta fecha; os tamanhos unitários são estimativas |
| Elenco e desacordos | A testar | Trabalho autoral, ainda sem leitores |

## Hipóteses a testar

| ID | Hipótese | Teste | Sinal contrário |
|---|---|---|---|
| HN-01 | Jogadores mudam de ideia por causa do argumento de um autor | Registrar a decisão antes e depois da contestação | Quase ninguém muda, ou todos sempre cedem |
| HN-02 | Autores são lidos como pessoas com razão | Pedir que o jogador resuma a posição de Rin | Resumo do tipo "ela é teimosa" |
| HN-03 | Três níveis de confiança bastam | Comparar roteiros sem mostrar o estado | Ninguém percebe a diferença |
| HN-04 | *Última edição inteira* parece um final digno | Entrevista após o final | Descrita como derrota |
| HN-05 | O tema do assédio é claro sem exibir insultos | Leitura sensível e teste | Confusão entre crítica e ataque |
| HN-06 | 45 palavras por página cabem nos três idiomas | Diagramar uma página densa em cada um | Balões precisam de redesenho |

## Dúvidas para outros agentes

- **Agente 3 (design):** 13 casos e cerca de 78 páginas-base cabem no escopo? A contradição da maré, o braço trocado e a página muda coincidem com as soluções dos casos? A reunião com a dupla consome uma rodada?
- **Agente 5 (arte):** é viável trocar um quadro por edição como consequência? A arte aceita dois traços reconhecíveis nos fundos de *Punho*?
- **Agente 6 (UX):** como explicar por que um final está disponível sem mostrar uma barra?
- **Agente 7 (técnica):** o formato de dados comporta camadas de fala, texto por idioma e escrita vertical?
- **Agente 8 (produção):** há verba para edição de texto, tradução de cerca de 38 mil palavras por idioma e leitura sensível?
- **Agentes 1 e 2 (mercado e público):** inglês antes de japonês se confirma pelos dados?
- **Responsável pelo projeto:** o tema do assédio deve permanecer na edição 4? O jogador deve ter identidade indefinida?

## Fontes

Acesso em 2026-12-29. **Profundidade de todas: resultado de busca.** Os resumos do buscador podem conter erros; reler as páginas antes de qualquer uso público.

| ID | Título | URL | O que sustenta |
|---|---|---|---|
| N-01 | Manga Week: Japan Manga Market Struggles as Digital Sales Stall (ICv2) | https://icv2.com/articles/columns/view/61720/manga-week-japan-manga-market-struggles-as-digital-sales-stall | Mercado japonês de 2025. Os números vieram do resumo conjunto de várias coberturas; outra publicação trazia valor diferente para o impresso |
| N-02 | The Creation of Manga (Web Japan) | https://web-japan.org/trends/09_culture/pop110210.html | Conversa entre artista e editor e *name* |
| N-03 | Kodansha Manga Academy | https://manga-academy.kodansha.com/ | Revisão em reuniões e decisão da chefia com a equipe. Conforme a fonte, varia por redação |
| N-04 | Former Shonen Jump Editor-in-Chief: Readers Can Decide Manga Cancellation in 1st 3 Weeks (Anime News Network, 2017; título reconstituído a partir do endereço) | https://www.animenewsnetwork.com/interest/2017-09-26/former-shonen-jump-editor-in-chief-readers-can-decide-manga-cancellation-in-1st-3-weeks/.121840 | Efeito das enquetes numa revista semanal |
| N-05 | 「吸血鬼すぐ死ぬ」休載の代理原稿として現れたのは…押切蓮介の読切「代原ちゃん」 (Natalie) | https://natalie.mu/comic/news/501687 | Uso de história substituta numa pausa |
| N-06 | 漫画雑誌の「休載」が問題視されなくなった理由 (Real Sound, 2023) | https://realsound.jp/book/2023/01/post-1230260.html | Pausas mais comuns e aceitas; é análise, não estatística |
| N-07 | 締切直前のクリエイター、約3割が睡眠4時間未満の“ショートスリーパー”に (KAI-YOU, 2026) | https://kai-you.net/article/97294 | Sono de 1.077 criadores, pesquisa de Celsys e Kao |
| N-08 | 講談社、「はたらく細胞」著者に謝罪 (ITmedia, 2026-07-03) | https://www.itmedia.co.jp/news/article/2607/03/1260703139/ | Pedido público de desculpas pelas condições de produção. As demais alegações do caso não são tratadas aqui como fatos |
| N-09 | Kodansha Vows Legal Action Against Online Harassment Targeting Yani Neko Manga Author (Anime Hunch) | https://animehunch.com/kodansha-vows-legal-action-against-online-harassment-targeting-yani-neko-manga-author/ | Resposta de editora a ataques on-line. Fonte secundária; falta o comunicado original |
| N-10 | 弁護士ドットコム ニュース: corte de trechos de mangá e direito à integridade (título descritivo) | https://www.bengo4.com/c_1015/c_17/c_1263/n_3286/ | Mudanças sem consentimento. A distinção entre roteiro e arte veio do mesmo resumo, atribuída a um estudo da Universidade de Hokkaido cujo endereço exato não foi confirmado |
| N-11 | Panfleto sobre a lei de transações com autônomos (Ministério da Saúde, Trabalho e Bem-Estar; título descritivo) | https://www.mhlw.go.jp/content/001329767.pdf | Vigência em 2024-11-01 e obrigações gerais. O resumo reuniu vários panfletos oficiais |
| N-12 | 潮 (Fujisan, página de assinatura) | https://www.fujisan.co.jp/product/170/ | Existência da revista mensal *潮* |
| N-13 | Government to Put Japanese Family Names First From Jan. 1 (The Japan Times, 2019; título reconstituído a partir do endereço) | https://www.japantimes.co.jp/news/2019/10/25/national/government-japanese-family-names-first-jan-1/ | Ordem dos nomes em documentos oficiais |
| N-14 | The Page That Got Flipped: How Manga Fought to Keep Its Original Direction (Trusted Translations) | https://www.trustedtranslations.com/how-manga-keep-its-original-direction | Espelhamento de páginas. Fonte comercial; o resumo reuniu mais de uma página |
