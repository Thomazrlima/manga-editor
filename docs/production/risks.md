# Red Pen: riscos, limitações e propriedade intelectual

> Agente 8, 2026-12-29. Probabilidade (P) e impacto (I): A alto, M médio, B baixo, por julgamento `[INFERÊNCIA]`. Responsáveis são papéis do [roadmap](roadmap.md#4-equipe-e-papéis); a equipe ainda não existe.

## 1. Registro

| ID | Risco | P | I | Sinal de alerta | Mitigação | Responsável |
|---|---|:-:|:-:|---|---|---|
| R-01 | O verbo não diverte; vira jogo dos erros ou revisão de texto | M | A | V0 abaixo de 5 em 8; "formulário" | Papel antes de código; critérios de abandono | Design |
| R-02 | Sem público comum (H-02 só parcialmente apoiada) | A | A | Nenhum grupo pede mais | Testar os dois grupos separados; vender como dedução | Direção |
| R-03 | Vendas não cobrem o custo | A | A | Poucas listas de desejos no V4 | Degraus de gasto; baixo desembolso; publisher ou edital | Direção |
| R-04 | Duração perto das 2 h de reembolso; queixa de preço | A | A | Duração de 60 a 125 min `[HIPÓTESE]`; testadores terminam em menos de 120 | Não vender o MVP; declarar duração; não alongar artificialmente | Direção |
| R-05 | Arte acima de 10–13 h por página | M | A | Média > 13 h nas 6 primeiras | Medir em F1; cortes definidos; pagar por entrega | Arte |
| R-06 | Ilustrador indisponível ou sai no meio | M | A | Atrasos; uma só pessoa conhece o estilo | Guia de estilo, arquivos em camadas, pagamento por marco | Direção |
| R-07 | Defeito acidental se confunde com o plantado | M | A | Testadores marcam coisas não previstas | Leitura cega de cada página; regra anti-pista | Arte e design |
| R-08 | Página ilegível ou com moiré no Deck | M | A | Zoom só para ler falas | Regras de 5.1; PoC-1 | Programação |
| R-09 | Programação além de 60 semanas; ferramenta vira projeto | M | A | F2 passa do dobro do previsto | Teto de 6 semanas para autoria; cortar fechamento detalhado | Programação |
| R-10 | Explosão de variantes e falas contraditórias | M | A | Mais de 4 variantes numa página | Estado finito, validador, simulação | Programação e design |
| R-11 | Tradução quebra provas | M | A | PH-8 trava | Nota ao tradutor, LQA jogando o caso | Roteiro |
| R-12 | Acessibilidade insuficiente | M | M | UX-4 ou UX-5 falham | Critérios desde F2; não prometer demais | Programação |
| R-13 | Concorrente lança proposta parecida | M | M | *Good News* ou similar ganha data | Repetir busca em cada portão; diferencial: prova, autor, antes e depois | Direção |
| R-14 | Temas sensíveis mal tratados (excesso de trabalho, luto) | B | A | Testador relata incômodo ou punição moral | Aviso de conteúdo; leitura sensível paga | Roteiro |
| R-15 | Representação rasa da prática editorial ou do cenário japonês | M | M | Artistas apontam inverossimilhança | Consultor com experiência; revisor nativo antes do japonês | Roteiro |
| R-16 | Tributação, câmbio e retenção diferentes do previsto | M | M | Contador discorda; dólar fora de R$ 5–6,50 | Consultar contador antes de abrir a loja; preencher o formulário fiscal da Steam | Direção |
| R-17 | Contrato sem cessão de direitos | B | A | Arte entregue sem documento | Contrato antes do primeiro traço | Direção |
| R-18 | Uso de IA em arte ou texto gera rejeição ou obrigação não declarada | M | A | Imagem de origem incerta no produto | Arte final humana; mockups gerados com IA não entram; declarar o que houver | Direção |
| R-19 | Nome público confundido ou já registrado | A | M | Busca devolve ferramenta ou marca | Seção 3 | Direção |
| R-20 | Semelhança com obra, revista ou autor real | B | A | Comentário "parece X" | Regras contra cópia; busca reversa; revisão por segunda pessoa | Arte |
| R-21 | Dependência de uma só pessoa (equipe de 1 a 2) e desgaste | A | A | Ritmo cai por semanas; horas extras | Folga de 15% no calendário; portões permitem parar com algo pronto | Direção |
| R-22 | Extensão, engine ou regra de loja muda | M | M | Quebra em atualização; nova política | Fixar versões; reler regras antes de publicar | Programação |
| R-23 | Um só artista precisa imitar três traços; o custo medido num estilo não vale para os outros | A | A | Páginas de um estilo passam de 17 h ou parecem iguais em leitura cega | Uma página de cada estilo em F1; "Última Prova" com um traço; reduzir a um estilo | Arte e direção |
| R-24 | Texto jogável, nomes e frases atuais foram escritos com IA: rejeição do público, proteção autoral fraca, obrigação de declarar na Steam | A | A | Texto dos documentos copiado para o jogo | Ver 1.1; registro de autoria; mockups fora da loja | Direção |
| R-25 | Pedido livre frustra: o jogador espera que o jogo entenda tudo | A | A | Acerto < 80% no V0c; muitos "não entendi" | Confirmar a leitura; cartões sempre; cortar se < 60% | Design |
| R-26 | Pedido livre infla arte, texto e tradução (cada coisa × estilo × idioma) | M | A | Lista passa de 20 coisas | Teto de 20; desenhos reutilizáveis; é o primeiro corte | Design e arte |
| R-28 | Personagens confundidos na silhueta, sobretudo nas duas pontas de A1 | M | A | Testador troca Shiho por Tetsu | Guia de silhuetas e teste com cinco pessoas antes da arte; leitura cega | Arte |
| R-29 | Narrativa, UX, wireframes e cesta de arte ainda com regras antigas; estimativa sobre modelo não provado | M | M | Texto ou tela cita vales ou prescrever | Alinhar antes de G0; recalibrar após PoCs | Design |
| R-27 | Frase ofensiva digitada gera desenho ou resposta indevida | M | M | Teste com entradas hostis falha | Não repetir o texto; vocabulário fechado | Programação |

### 1.1 Decisão sobre texto feito com IA (do responsável)

- **(a) Recomendada:** um roteirista humano reescreve do zero todo texto jogável e de loja, usando os documentos só como especificação, com registro. Está orçado como escrita (160/240/340 h de base, incluindo 30/50/80 h do pedido livre (total 190/290/420 h)), não como revisão.
- **(b)** Manter texto de IA e **declarar** na Steam. Reduz horas, mas expõe aos riscos de R-24.

Nos dois casos, ler a regra oficial antes de publicar (não foi possível acessá-la).

## 2. Limitações da pesquisa

- **Nenhum jogador viu nada.** Diversão, clareza, justiça e duração são hipóteses.
- **Nenhum protótipo, nenhuma página de arte final**: horas por página e esforço de programação não foram medidos.
- **Sem dados de vendas, reembolso ou lista de desejos** de jogos comparáveis; avaliações não são vendas.
- **Orçamento:** quase todo custo por hora é premissa. As poucas referências foram lidas só como resumo do buscador, algumas de agregadores e blogs, outras de outro mercado ou ano.
- **Impostos:** não houve consulta a contador nem leitura da lei ou da documentação fiscal da Valve. Não usar para decidir enquadramento.
- **Câmbio:** fonte secundária; a PTAX oficial não pôde ser lida.
- Fontes recusadas pela rede: documentação da Steamworks, Banco Central, Cartoonist Cooperative, entre outras. Reddit, itch.io, consoles e celular seguem com as lacunas já registradas no [plano](../PLAN.md#4-bloqueios-e-limitações-de-acesso).
- **Viés:** as matrizes têm notas do próprio agente; os documentos foram escritos por agentes e não revisados por profissionais de mangá.

## 3. Nome

O jogo passa a se chamar **Red Pen**. **Não está declarado livre.** O que foi verificado em 2026-12-29:

| Onde | Resultado |
|---|---|
| Busca da loja Steam (P-16), "Red Pen", "RedPen", "The Red Pen" | Nenhum jogo com esse título; "Red Pen" devolve só itens aproximados (pingentes de *Monster Hunter*) |
| Busca web (P-18, só resumo) | Marca REDPEN de aplicativo móvel de busca e organização de informação (Red Pen, Inc., série 87014767); marca de serviços de revisão de texto (Red Pen Enterprises); jogo educativo de navegador *RedPen* (Northern Arizona University). Situação atual das marcas não conferida |

Risco `[INFERÊNCIA]`: expressão comum em inglês, difícil de proteger e de achar nas buscas; há uso em software e em edição. Considerar subtítulo e testar no V0b se comunica o jogo. *Tinta Vermelha* e *Antes da Gráfica* ficam como reservas. "Última Prova" é nome do primeiro degrau, não do jogo.

Antes de anunciar: INPI, USPTO, EUIPO e J-PlatPat, outras lojas, itch.io, domínios e redes; idealmente um profissional de marcas. Checar também *Maré*, *Tsuzuki*, autores e títulos fictícios ([narrativa §10](../design/narrative.md#10-localização-e-nomes)), que não passaram por essa busca. Não usar "Manga Editor" em teste público ou divulgação: colide com *KumaKuma Manga Editor* (M-33). Há jogo na Steam com nome iniciado por *Red Ink* (*RED INK: Treasury Terminal*).

| ID | Título | URL | Profundidade |
|---|---|---|---|
| P-16 | Busca da loja Steam (API), acesso 2026-12-29 | https://store.steampowered.com/api/storesearch/?term=Red%20Pen&l=english&cc=US | página |
| P-18 | Red Pen, Inc. Trademarks (Justia); Red Pen Enterprises; RedPen (NAU) | https://trademark.justia.com/owners/red-pen-inc-3302294 · https://trademarks.justia.com/owners/red-pen-enterprises-llc-2367652 · https://ac.nau.edu/redpen/index.html | resultado de busca |

## 4. Propriedade intelectual

- **Obra própria:** nada de autores, obras, logos ou interfaces reais ([canon](../design/canon.md#limites)). Referências entram como princípio escrito.
- **Mecânica:** inspirar-se no gênero é comum; copiar expressão (arte, texto, leiaute distintivo) não. Em dúvida, advogado.
- **Cadeia de direitos:** contrato escrito de cessão ou licença com cada colaborador; autoria, data, esboço e licença por ativo; no Brasil, os direitos morais do autor seguem com ele, o que pede cláusula de crédito. Confirmar com advogado.
- **Terceiros:** fontes OFL com o texto da licença; música, sons e código com licença arquivada.
- **IA:** as propostas visuais desta pré-produção foram desenhadas por código com assistência de IA e não são arte final. Ler a regra vigente de declaração da Steam antes do envio (T-50).
- **Registro:** avaliar registro da marca do nome escolhido antes da página de loja.
