# Riscos, limitações e propriedade intelectual

> Agente 8, 2026-12-29. Probabilidade (P) e impacto (I): A alto, M médio, B baixo, por julgamento `[INFERÊNCIA]`. Responsáveis são papéis do [roadmap](roadmap.md#4-equipe-e-papéis); a equipe ainda não existe.

## 1. Registro

| ID | Risco | P | I | Sinal de alerta | Mitigação | Responsável |
|---|---|:-:|:-:|---|---|---|
| R-01 | O verbo não diverte; vira jogo dos erros ou revisão de texto | M | A | V0 abaixo de 5 em 8; "formulário" | Papel antes de código; critérios de abandono | Design |
| R-02 | Sem público comum (H-02 só parcialmente apoiada) | A | A | Nenhum grupo pede mais | Testar os dois grupos separados; vender como dedução | Direção |
| R-03 | Vendas não cobrem o custo | A | A | Poucas listas de desejos no V4 | Degraus de gasto; baixo desembolso; publisher ou edital | Direção |
| R-04 | Duração perto das 2 h de reembolso; queixa de preço | A | A | Testadores terminam em menos de 120 min | Não vender o MVP; declarar duração; não alongar artificialmente | Direção |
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

`[FATO]` Existe na Steam *KumaKuma Manga Editor* (M-33), ferramenta de criação. `[INFERÊNCIA]` "Manga Editor" soa como programa e disputaria buscas com ferramentas. Usar apenas como nome de trabalho.

Alternativas para testar no V0b. **Nenhuma está declarada livre.** A coluna "busca na loja" é uma consulta simples à busca da Steam em 2026-12-29 (fonte P-16): não cobre marcas registradas, outras lojas, domínios nem nomes parecidos.

| Candidato | Sentido | Busca na loja | Ressalva |
|---|---|---|---|
| *Tinta Vermelha* | O lápis do editor | nenhum item | Expressão comum; tradução *Red Ink* já tem um jogo com o nome no começo |
| *Red Pencil* | Edição | nenhum item | Expressão genérica em inglês, marca difícil de proteger |
| *Antes da Gráfica* / *Before Print* | Última chance de mudar | nenhum item | Não diz "mangá" nem "dedução" |
| *Última Prova* / *Last Proof* | Prova gráfica e prova lógica | nenhum item | Já é título da edição 6 na narrativa; trocadilho só em português e inglês |
| *Maré: Última Prova* | Revista + prova | não consultado | "Maré" é palavra comum; depende do subtítulo |

Antes de anunciar: busca no INPI, USPTO, EUIPO e J-PlatPat, lojas (Steam, itch.io, consoles, celular), domínios e redes; idealmente, um profissional de marcas. Checar também *Maré*, *Tsuzuki*, os quatro autores e os três títulos fictícios ([narrativa §10](../design/narrative.md#10-localização-e-nomes)).

| ID | Título | URL | Profundidade |
|---|---|---|---|
| P-16 | Busca da loja Steam (API de pesquisa), acesso 2026-12-29 | https://store.steampowered.com/api/storesearch/?term=Red%20Pencil&l=english&cc=US (trocar o termo) | página |

## 4. Propriedade intelectual

- **Obra própria:** nada de autores, obras, logos ou interfaces reais ([canon](../design/canon.md#limites)). Referências entram como princípio escrito.
- **Mecânica:** inspirar-se no gênero é comum; copiar expressão (arte, texto, leiaute distintivo) não. Em dúvida, advogado.
- **Cadeia de direitos:** contrato escrito de cessão ou licença com cada colaborador; autoria, data, esboço e licença por ativo; no Brasil, os direitos morais do autor seguem com ele, o que pede cláusula de crédito. Confirmar com advogado.
- **Terceiros:** fontes OFL com o texto da licença; música, sons e código com licença arquivada.
- **IA:** as propostas visuais desta pré-produção foram desenhadas por código com assistência de IA e não são arte final. Ler a regra vigente de declaração da Steam antes do envio (T-50).
- **Registro:** avaliar registro da marca do nome escolhido antes da página de loja.
