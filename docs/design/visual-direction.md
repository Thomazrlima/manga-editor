# Direção visual

**Recomendação:** direção A, *Duas Tintas*. O jogo inteiro parece impresso, e o vermelho do editor é a única cor que entra na página do autor. É a mais legível das três, a mais barata na estimativa e a que melhor representa o ato de editar. A decisão final cabe ao responsável; as três propostas estão abaixo com a mesma cena.

Rótulos: **[FATO]** tem fonte `V-nn` na seção 11; **[INFERÊNCIA]** é dedução; **[HIPÓTESE]** ainda precisa de teste. As propostas são imagens estáticas originais, não telas funcionais.

## 1. O que a arte precisa resolver

O jogador passa a maior parte do tempo olhando uma página em preto e branco e decidindo o que fazer com ela. Daí vêm quatro exigências:

1. A página é o objeto mais legível da tela. O estilo da mesa nunca compete com ela.
2. A marca do editor se distingue do desenho do autor à primeira vista, sobre branco e sobre preto.
3. O autor está presente como pessoa, não como barra de humor.
4. Uma equipe de 1 a 4 pessoas consegue produzir tudo à mão.

### A cena comum

As três propostas mostram a mesma página de *O Farol de Sal*. No quadro 1 o farol está aceso, "às nove e meia". No quadro 2 Shiho diz que a luz morreu às nove e dez. O editor liga os dois pontos e pergunta: "Erro ou mentira?" Ibuki Natsume devolve a pergunta: "Quer que eu corrija ou quer que alguém na história repare?"

A página, os textos, a lupa, a mão com lápis, a revista, a xícara e Natsume se repetem nas três. Mudam material, luz, linha, cor e enquadramento. A contradição vem do problema A1 do [documento de design](game-design.md#8-caso-a-o-farol-de-sal), onde ocupa páginas diferentes. Aqui ela foi condensada numa só página para demonstração, que não substitui as oito páginas do caso.

## 2. Referências como princípios

| Referência | O que se sabe | Princípio aproveitado | O que não será levado |
|---|---|---|---|
| *Papers, Please* | [FATO] Uma exposição do Cooper Hewitt descreve gráficos de inspiração soviética e paleta muito limitada (V-03) | Poucas cores deixam o documento em primeiro plano | Pixel art, clima de fronteira, cabine, carimbo de aprovado e negado como gesto central |
| *Return of the Obra Dinn* | [FATO] A imagem usa 1 bit, e o pontilhado precisou ser projetado sobre uma esfera para a câmera móvel (V-01, V-02) | Restrição forte cria identidade. [INFERÊNCIA] Trama presa à tela e imagem em movimento brigam, então a retícula deve ficar presa ao objeto | Render 3D em 1 bit e molduras do jogo |
| *The Rise of the Golden Idol* | [FATO] Segundo a Thinky Games, a pintura digital manteve os detalhes legíveis do close ao panorama (V-04) | Testar cada pista em todos os níveis de zoom | Caricatura grotesca e painel de palavras |
| *Strange Horticulture* | [FATO] Jogos de tabuleiro influenciaram a sensação tátil da interface (V-05) | Ferramentas são objetos com peso e lugar na mesa | Loja ocultista e composição do balcão |
| Revistas de mangá | [FATO] Usam papel-jornal reciclado, e o papel tingido separa seções (V-06) | A cor do papel identifica a série | Capas, logotipos e grades de revistas existentes |
| Papel de manuscrito | [FATO] Guias de papel B4 dão folha de 257 × 364 mm, quadro interno de 180 × 270 mm e corte em 220 × 310 mm (V-07) | Proporção da página e margens que o jogador aprende a respeitar | Papel de marca comercial |
| Impressão em risografia | [FATO] O MCAD informa que cada cor é uma camada e que um desvio de poucos milímetros é típico (V-08) | Sombra como segunda chapa deslocada | Desalinhamento sobre texto ou evidência |
| Rotina editorial | [FATO] O editor revisa o esboço e devolve comentários (V-10), e especifica fonte, tamanho e posição das falas (V-09, V-15) | Marca, recado e letreiramento são ações visíveis | Ferramentas e interfaces de editoras reais |

## 3. Direção A: Duas Tintas

[![Mesa editorial em duas tintas, com a página ao centro](mockups/arte-a-duas-tintas.png)](mockups/arte-a-duas-tintas.svg)

[SVG](mockups/arte-a-duas-tintas.svg) · [PNG](mockups/arte-a-duas-tintas.png)

**Ideia.** O mundo do jogo é uma página da própria *Maré*. A mesa é vista de cima, chapada, impressa em índigo e vermelho sobre papel tingido. O mar sobe pela mesa em faixas de retícula conforme o prazo aperta.

| Aspecto | Definição |
|---|---|
| Material | Papel-jornal tingido, tinta chapada e retícula. Grão leve só no fundo |
| Luz | Não há fonte de luz. Volume vem de trama, sombra vem de chapa deslocada |
| Paleta | Índigo `#1C2340`, vermelho `#E2402B`, vermelho de texto `#B3261A`, papel `#FDFCF7`, verde-água `#BFDDD3`, base de corte `#8DBDB3`, rosa `#F2B8B5`, amarelo `#F3D98B` |
| Papel | Verde-água para *O Farol de Sal*, rosa para *Punho de Vidro*, amarelo para *Cozinha das Nove Luas* |
| Tipografia | Dela Gothic One em títulos, Zen Kaku Gothic New na interface, Klee One em falas e recados |
| Linha | Contorno índigo firme, 3 px em 1600 × 900. Marca do editor em pincel de 6 a 7 px |
| Iconografia | Silhuetas cheias de ferramentas reais, em uma tinta, com um corte em branco |
| Ilustração | Formas grandes, dois tons e uma trama por área |
| Personagens | Busto recortado, dois a três tons, expressão nos olhos e na postura. Pele é papel ou trama, conforme a pessoa: branco não pode virar o padrão do elenco |
| Cenários | Vistas de cima e cartões ilustrados. Quase nenhuma perspectiva |
| Transições | A tela troca como folha na prensa: entra o índigo, depois o vermelho |
| Animação | Poses com poucos quadros, 8 a 12 por segundo. A marca nasce pelo traçado |
| Tom | Ágil, gráfico, bem-humorado, com urgência de gráfica |

**Regra de cor.** O documento de design fala em lápis azul; esta proposta usa vermelho. Sobre a página índigo, o vermelho se separa por matiz, enquanto o azul se confunde com a tinta. Se o lápis azul for mantido por fidelidade ao ofício, a página precisa voltar ao preto neutro. É uma decisão pendente entre design e arte. Dentro da página do autor, vermelho pertence somente ao editor. Na proposta, ele também aparece na capa, na xícara e nas chapas de sombra. Em produção, esse uso externo deve cair durante a análise para não disputar atenção com as marcas.

**Limite do conceito.** "Duas tintas" descreve o desenho. Os papéis tingidos e a base de corte acrescentam tons chapados, sem simular um processo gráfico real.

**Riscos.** Pode ficar fria nas conversas com autores. A retícula pode cintilar em zoom ou vídeo comprimido. O gosto por impressão retrô é comum em design independente, então a identidade depende do mar, do papel por série e da regra do vermelho, e não do grão.

## 4. Direção B: Lâmpada das Onze

[![Mesa editorial pintada à noite, sob luz quente](mockups/arte-b-lampada-das-onze.png)](mockups/arte-b-lampada-das-onze.svg)

[SVG](mockups/arte-b-lampada-das-onze.svg) · [PNG](mockups/arte-b-lampada-das-onze.png)

**Ideia.** Última página da noite. Uma luminária de latão ilumina a mesa, chove no porto e Natsume espera do outro lado enquanto o editor lê.

| Aspecto | Definição |
|---|---|
| Material | Guache escuro, pincelada seca, madeira e latão |
| Luz | Uma lâmpada quente contra noite azul. O que importa entra na luz |
| Paleta | Noite `#0C1626`, azul de chuva `#1D3A4C`, madeira `#5B3524`, latão `#C98D43`, luz `#FFE3A0`, papel `#FBF2DC`, vermelho `#A52A1C`, vermelho claro `#FF7A5C` |
| Papel | Creme, com sombra de borda e brilho desigual |
| Tipografia | Shippori Mincho em títulos, BIZ UDPGothic na interface, Zen Kurenaido em recados. Klee One permanece nas falas |
| Linha | Quase ausente na mesa. Forma definida por massa e pincelada |
| Iconografia | Objetos pintados. Ícones pequenos precisam de versão simplificada |
| Ilustração | Pintura de ambiente, com bordas perdidas fora do foco |
| Personagens | Meio corpo, luz lateral, gestos pequenos de mãos e olhar |
| Cenários | Sala com profundidade: estante, janela, porto, chuva |
| Transições | A lâmpada diminui, o ambiente escurece e reacende em outro lugar |
| Animação | Contínua e lenta: vapor, chuva, papel que assenta, reflexo nos óculos |
| Tom | Íntimo, melancólico, adulto |

**Riscos.** Penumbra e página disputam prioridade: iluminar parte da folha altera justamente o preto e branco que o jogador precisa julgar. Cada nova pose exige repintura de luz. A mesa de madeira com lâmpada quente é uma imagem familiar em jogos de investigação [INFERÊNCIA], o que reduz a distinção.

## 5. Direção C: Maquete de Papel

[![Teatro de papel recortado com a página em um suporte](mockups/arte-c-maquete-de-papel.png)](mockups/arte-c-maquete-de-papel.svg)

[SVG](mockups/arte-c-maquete-de-papel.svg) · [PNG](mockups/arte-c-maquete-de-papel.png)

**Ideia.** A redação é um teatro de papel montado sobre a mesa. O mar são tiras recortadas, os recados descem por fios e uma linha vermelha liga duas evidências com alfinetes.

| Aspecto | Definição |
|---|---|
| Material | Cartolina, papelão ondulado, acetato, linha e alfinete |
| Luz | Dia claro vindo de cima e da esquerda. Sombras reais entre camadas |
| Paleta | Pêssego `#F4D3BF`, céu `#CFE3F3`, azuis `#7FA9CF` `#4F7FB2` `#335F94` `#234673`, amarelo `#F0B530`, vermelho `#D2402F`, verde `#5D8A63`, papelão `#C99E69`, marinho `#24304F` |
| Papel | Fibra visível e borda branca do corte em toda peça |
| Tipografia | M PLUS Rounded 1c em títulos e interface, Yusei Magic em recados. Klee One permanece nas falas |
| Linha | Sem contorno. O limite é a borda do corte e sua sombra |
| Iconografia | Peças destacáveis, reconhecíveis pela silhueta |
| Ilustração | Camadas simples, três a cinco por elemento |
| Personagens | Bonecos articulados com trocas de olhos, boca e braços |
| Cenários | Palco frontal com fundo, meio e frente |
| Transições | O cenário dobra, fecha e abre como livro de armar |
| Animação | Articulada, em passos, com pequeno balanço ao parar |
| Tom | Caloroso, lúdico, artesanal |

**Riscos.** O tom infantil pode contradizer o drama e o caso de mistério. Há muita cor em volta da página. Camadas, dobras e sombras aumentam a montagem e pedem cuidado de desempenho e ordenação. Papel recortado também tem precedentes conhecidos em jogos.

## 6. Três mangás, uma revista

[![Página-exemplo de cada mangá fictício](mockups/estilos-mangas.png)](mockups/estilos-mangas.svg)

[SVG](mockups/estilos-mangas.svg) · [PNG](mockups/estilos-mangas.png)

| | *O Farol de Sal* | *Punho de Vidro* | *Cozinha das Nove Luas* |
|---|---|---|---|
| Autoria | Ibuki Natsume | Goro Asakawa | Rin Tachibana e Saku Morioka |
| Traço | Pincel que engrossa e afina | Anguloso, irregular, pesado | Fino, regular, curvo |
| Preto | Grandes massas de noite | Recortes duros, contraste total | Quase ausente, só em detalhes |
| Trama | Grossa, para névoa e luz | Pouca, trocada por linhas de velocidade | Miúda, para calor e ar |
| Quadros | Retos, silenciosos, um sangrado | Inclinados, invadidos por som e estilhaços | Cantos redondos e respiro |
| Rosto | Contido, com sombra hachurada | Duro, fragmentado em planos | Redondo, poucos sinais |
| Motivo | Luz, sal, degrau | Vidro, rachadura, impacto | Lua, círculo, vapor |
| Defeito típico a editar | Contradição que pode ser erro ou pista | Leitura espacial confusa pelo excesso de energia | Texto que contradiz ou repete o desenho; quadro inacabado |

**O que mantém a unidade:** mesma proporção de folha, mesmo branco, mesma família nas falas, mesmo número de página e, na direção A, mesmo índigo impresso. A onomatopeia pode mudar de fonte porque pertence ao desenho.

**Ordem de leitura.** As páginas seguem da direita para a esquerda. Os balões usam português horizontal. [HIPÓTESE] Uma indicação discreta no primeiro caso basta para quem não tem esse hábito.

**Economia de produção.** A versão com problema e a versão corrigida compartilham o mesmo arquivo em camadas. Uma correção redesenha um quadro ou uma camada, não a página inteira.

## 7. Legibilidade e acessibilidade

O contraste foi calculado com a fórmula de luminância relativa da WCAG, em script, com truncamento em duas casas. O cálculo usa cores puras: grão, multiplicação, sombra e brilho podem alterar o valor final. **[FATO]** A referência é 4,5:1 para texto comum, 3:1 para texto grande (V-11) e 3:1 para objetos gráficos necessários à compreensão (V-16).

| Direção | Par | Cores | Contraste | Leitura |
|---|---|---|---|---|
| A | Texto em papel | `#1C2340` / `#FDFCF7` | 14,99 | Serve para texto |
| A | Texto em verde-água | `#1C2340` / `#BFDDD3` | 10,63 | Serve para texto |
| A | Texto em rosa | `#1C2340` / `#F2B8B5` | 9,01 | Serve para texto |
| A | Texto em amarelo | `#1C2340` / `#F3D98B` | 11,07 | Serve para texto |
| A | Recado do editor em papel | `#B3261A` / `#FDFCF7` | 6,37 | Serve para texto |
| A | Marca em papel | `#E2402B` / `#FDFCF7` | 4,08 | Só marca ou texto grande |
| A | Marca no preto da página | `#E2402B` / `#1C2340` | 3,66 | Só marca ou texto grande |
| A | Marca em verde-água | `#E2402B` / `#BFDDD3` | 2,89 | Insuficiente: exige contorno índigo |
| A | Marca na base de corte | `#E2402B` / `#8DBDB3` | 2,01 | Insuficiente: só decoração |
| B | Recado do autor | `#241A1C` / `#ECDCB4` | 12,47 | Serve para texto |
| B | Recado do editor | `#8A1E14` / `#F4E7C4` | 7,50 | Serve para texto |
| B | Marca em papel | `#A52A1C` / `#FBF2DC` | 6,38 | Serve para texto |
| B | Vermelho escuro no preto da página | `#A52A1C` / `#1A1614` | 2,52 | Insuficiente: trocar pelo claro |
| B | Vermelho claro no preto da página | `#FF7A5C` / `#1A1614` | 7,00 | Serve para texto |
| B | Texto claro em madeira | `#FBF2DC` / `#5B3524` | 9,51 | Serve para texto |
| C | Texto em papel | `#24304F` / `#FFFAF0` | 12,53 | Serve para texto |
| C | Texto em amarelo | `#24304F` / `#F0B530` | 7,05 | Serve para texto |
| C | Aro em papel | `#D2402F` / `#FFFDF6` | 4,57 | Serve para texto |
| C | Aro no preto da página | `#D2402F` / `#22222A` | 3,39 | Só marca ou texto grande |
| C | Aro em amarelo | `#D2402F` / `#F0B530` | 2,51 | Insuficiente: evitar |

**Exigências para qualquer direção**

- As falas têm cerca de 11 a 13 px na página inteira em 1600 × 900. Isso serve para ver a composição, não para ler. Aproximar um quadro precisa ser um gesto básico, com fala em pelo menos 20 px, e deve existir transcrição em fonte de interface.
- Texto de interface em 18 px ou mais em 1080p [HIPÓTESE, a testar também em tela portátil].
- A marca nunca depende só do vermelho: tem forma própria e item na lista de anotações.
- Grão e efeitos de luz ficam fora da página e podem ser desligados.
- Modo de movimento reduzido troca deslocamentos por corte seco. **[FATO]** A W3C associa animação não essencial a reações vestibulares, como tontura e náusea (V-12).
- A retícula não muda de escala durante o zoom em movimento. Testar em 100%, 150%, 200% e vídeo comprimido.
- Falta testar daltonismo com simulação e com pessoas.

### Fontes tipográficas

**[FATO]** Os arquivos foram baixados do repositório público do Google Fonts e examinados por script (V-13). O teste cobriu letras acentuadas e pontuação do português, hiragana, katakana e os kanji de nível 1 e 2 da JIS X 0208.

| Família | Uso | Licença declarada | Português | Kana | Kanji nível 1 / 2 |
|---|---|---|---|---|---|
| Dela Gothic One | Títulos A | OFL | Completo | Faltam ゕ e ゖ | Completos |
| Zen Kaku Gothic New | Interface A | OFL | Completo | Faltam ゕ e ゖ | Completos |
| Klee One | Falas e recados | OFL | Completo | Completo | Completos |
| Shippori Mincho | Títulos B | OFL | Completo | Completo | Completos |
| BIZ UDPGothic | Interface B, leitura alternativa | OFL | Completo | Completo | Completos |
| Zen Kurenaido | Recados B | OFL | Completo | Faltam ゕ e ゖ | Completos |
| M PLUS Rounded 1c | Títulos e interface C | OFL | Completo | Completo | 2965 de 2965 / 1943 de 3390 |
| Yusei Magic | Recados C | OFL | Completo | Faltam seis raros | Completos |

A cobertura confirma que os caracteres existem, não que o resultado agrada. Composição vertical, espaçamento e tamanho pequeno em japonês estão a verificar com leitor nativo. Os SVGs embutem só os caracteres usados; se o visualizador bloquear fontes embutidas, entram as genéricas, e o PNG é a referência.

## 8. Custo por ativo

**[HIPÓTESE]** Todas as horas abaixo são estimativas de trabalho humano, sem medição. Incluem esboço, acabamento e uma rodada de ajuste. Não incluem roteiro, programação ou gestão.

Como referência externa, **[FATO]** a quadrinista Colleen Doran relata cerca de 6 horas numa página simples e 17 numa complexa, e avisa que tende a subestimar (V-14). As 10 horas usadas aqui ficam nesse intervalo, sem prova de que valham para esta equipe.

| Ativo | Qtd. na cesta | A (h/un.) | B (h/un.) | C (h/un.) |
|---|---:|---:|---:|---:|
| Página finalizada de mangá | 29 | 10 | 10 | 10 |
| Página em versão a lápis | 3 | 3 | 3 | 3 |
| Quadro isolado redesenhado | 13 | 2,5 | 2,5 | 2,5 |
| Cenário da mesa | 1 | 24 | 50 | 44 |
| Retrato-base de autor | 4 | 5 | 14 | 10 |
| Expressão adicional | 12 | 1 | 3,5 | 2 |
| Ferramenta interativa | 8 | 2 | 5 | 4 |
| Capa da *Maré* | 3 | 6 | 14 | 10 |
| Cena entre edições | 4 | 8 | 22 | 18 |
| Transição animada | 5 | 4 | 12 | 14 |
| Kit de interface e ícones | 1 | 20 | 30 | 30 |
| Preparação técnica do estilo | 1 | 24 | 16 | 20 |
| **Total da cesta** | | **517,5 h** | **755,5 h** | **693,5 h** |
| **Total sem as páginas** | | **186 h** | **424 h** | **362 h** |

As quantidades de páginas, versões a lápis e quadros vêm do [documento de design](game-design.md) em sua versão atual. As demais são suposições para comparar direções. As páginas consomem 331,5 horas em qualquer opção e, em cada direção, custam mais que qualquer outro item da tabela. Se cada página finalizada custar 17 horas em vez de 10, a cesta sobe 203 horas, mais que a diferença entre A e C. Isso reforça a hipótese H-04 do plano: o gargalo é a página, não a mesa.

## 9. Avaliação para a matriz

Notas de 1 a 5, maior é melhor. São julgamento da direção de arte sobre imagens estáticas [INFERÊNCIA], não resultado de teste com jogadores. O coordenador pode trocar pesos e notas.

| Critério | Peso | A | B | C | Razão principal |
|---|---:|---:|---:|---:|---|
| Legibilidade da página | 25 | 5 | 3 | 4 | A não ilumina nem enfeita a folha |
| Custo de produção | 20 | 4 | 2 | 2 | Estimativas da seção 8 |
| Distinção | 15 | 4 | 3 | 4 | B se apoia em imagem mais familiar |
| Apoio à mecânica | 15 | 5 | 3 | 4 | Em A, editar é acrescentar uma tinta; em C, a linha une evidências |
| Presença emocional dos autores | 10 | 3 | 5 | 4 | B tem corpo, silêncio e luz |
| Acessibilidade | 10 | 4 | 3 | 4 | A tem pares fortes, mas depende de controlar a trama |
| Risco técnico baixo | 5 | 4 | 3 | 2 | C soma camadas, dobras e sombras |
| **Média ponderada** | 100 | **4,30** | **3,00** | **3,50** | |

| Cenário de pesos | A | B | C |
|---|---:|---:|---:|
| Pesos iguais | 4,14 | 3,14 | 3,43 |
| Distinção em 35, custo e legibilidade menores | 4,20 | 3,10 | 3,70 |
| Emoção em 35, custo em 10, legibilidade em 15 | 3,90 | 3,60 | 3,70 |
| Custo ignorado, demais proporcionais | 4,38 | 3,25 | 3,88 |

No segundo e no terceiro cenário, os pesos seguem a ordem da tabela: 15, 10, 35, 15, 10, 10, 5 e 15, 10, 15, 10, 35, 10, 5. A só perde para B quando a presença emocional passa de cerca de 45% do peso total. A escolha é estável frente aos pesos, mas não frente a notas erradas: um teste de legibilidade ruim em A mudaria a conclusão.

## 10. Recomendação

Seguir com **A, Duas Tintas**, com três ajustes já previstos:

1. **Reforçar as pessoas.** Conversas importantes usam retrato grande, mãos e pausa, com o silêncio de B e sem sua pintura. É a resposta à menor nota de A.
2. **Ligar evidências com uma linha**, ideia que funcionou em C, desenhada com a tinta vermelha.
3. **Recolher o vermelho decorativo** durante a análise.

**Teste antes de aprovar.** Mostrar as três imagens a 8 a 12 pessoas do público, em ordem alternada, e pedir que localizem o problema da página e digam que jogo imaginam. Rever A se menos de 7 em cada 10 encontrarem a relação entre os quadros 1 e 2, ou se a maioria descrever o jogo como aplicativo de design. Os limites são [HIPÓTESE] e a amostra só aponta tendências.

**Motivos para escolher outra.** B faz sentido se o jogo virar drama de personagens com poucas páginas. C faz sentido se o público-alvo for familiar e o tom mais leve.

### Regras contra cópia

- Nenhum personagem, logotipo, página, uniforme, golpe, moldura ou interface de obra real, nem como provisório.
- Referência entra no quadro como princípio escrito. Não se decalca, não se pinta por cima e não se pede "no estilo de" artista ou obra.
- Cada personagem precisa se distinguir por silhueta, motivo e gesto sem recorrer a arquétipo de série famosa. *Punho de Vidro* exige atenção maior porque ação tem convenções muito repetidas.
- Capas da *Maré* não reproduzem tarja, posição de logotipo ou cores associadas a uma revista existente.
- Todo ativo guarda autoria, data, esboço e licença. Fontes entram com o texto da OFL.
- Revisão por uma segunda pessoa e busca reversa de imagem antes de publicar. Os títulos e nomes ainda precisam de verificação de marca.
- As propostas deste documento foram desenhadas por código, com assistência de IA nesta pré-produção. A arte final do jogo deve ser feita por ilustrador; a política de divulgação cabe ao responsável.

## 11. Fontes

Acesso em 2026-12-29. "Resultado de busca" significa que só o resumo do buscador foi lido, porque a rede bloqueou a página.

| ID | Título | URL | Profundidade |
|---|---|---|---|
| V-01 | Lucas Pope on the challenge of creating Obra Dinn's 1-bit aesthetic | https://www.pcgamer.com/lucas-pope-on-the-challenge-of-creating-obra-dinns-1-bit-aesthetic | resultado de busca |
| V-02 | Return of the Obra Dinn: spherical mapped dithering | https://dev.to/arkacoc13/return-of-the-obra-dinn-spherical-mapped-dithering-for-a-1bpp-first-person-game-9h8 | resultado de busca |
| V-03 | Papers, Please, Designing Peace, Cooper Hewitt | https://exhibitions.cooperhewitt.org/designing-peace/_papers-please_/ | resultado de busca |
| V-04 | How The Case of the Golden Idol developers made one of the decade's best detective games, twice | https://thinkygames.com/features/how-the-case-of-the-golden-idol-developers-made-one-of-the-decades-best-detective-games-twice/ | resultado de busca |
| V-05 | Strange Antiquities, entrevista | https://www.pockettactics.com/strange-antiquities/interview | resultado de busca |
| V-06 | Manga Magazines: A Staple of Childhood in Japan | https://web-japan.org/trends/11_culture/pop202503_manga-magazines.html | resultado de busca |
| V-07 | Manga Paper; Manga Genkou Youshi | https://madegooddesigns.com/tools/manga-paper/ e https://b4comics.com/blogs/news/manga-genkou-youshi-manga-drawing-paper | resultado de busca |
| V-08 | MCAD RISO: Making a Risograph print | https://intranet.mcad.edu/sites/default/files/docs/riso-info.pdf | resultado de busca |
| V-09 | Reportagem da Nlab sobre envio de originais | https://nlab.itmedia.co.jp/cont/articles/3276196/ | resultado de busca |
| V-10 | Manga Editor Interview with Yohei Tanahashi | https://mangacraft.substack.com/p/manga-editor-interview-with-yohei | resultado de busca |
| V-11 | Understanding SC 1.4.3 Contrast (Minimum) | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | resultado de busca |
| V-12 | Understanding SC 2.3.3 Animation from Interactions | https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions | resultado de busca |
| V-13 | Google Fonts, metadados e arquivos das famílias | https://github.com/google/fonts/tree/main/ofl | página (arquivos `METADATA.pb` e `.ttf` lidos via raw.githubusercontent.com) |
| V-14 | How Long Does it Take to Draw a Comic Book Page? | https://colleendoran.substack.com/p/how-long-does-it-take-to-draw-a-comic | resultado de busca |
| V-15 | Reportagem do Koubo sobre especificação de letreiramento | https://koubo.jp/article/72678 | resultado de busca |
| V-16 | Understanding SC 1.4.11 Non-text Contrast | https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html | resultado de busca |
