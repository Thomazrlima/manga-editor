# Viabilidade técnica e arquitetura proposta

> Documento de pré-produção. Nada aqui foi implementado, e os trechos de dados são ilustrativos.
> Rótulos: `[FATO]` tem fonte citada; `[INFERÊNCIA]` é dedução; `[HIPÓTESE]` precisa de teste.
> Os IDs `T-xx` estão descritos, com URL e profundidade de leitura, em [07-viabilidade-tecnica.md](../research/agents/07-viabilidade-tecnica.md#fontes).
> Nomes e limites vêm de [canon.md](../design/canon.md). Se o GDD divergir deste documento em regra de jogo, vale o GDD.

## 1. Conclusão

1. **O jogo é viável para 1 a 4 pessoas.** Não há física, rede nem 3D. O trabalho difícil está em mostrar páginas grandes com nitidez, manter dezenas de variantes coerentes e provar que cada caso pode ser resolvido.
2. **Engine recomendada: Godot 4 com GDScript tipado, confiança média-baixa.** Na matriz, Godot e web/TypeScript com Electron **empatam em 4,17**. O desempate é o risco de Steam e Steam Deck. Se a pessoa que vai programar domina TypeScript e não conhece Godot, a escolha pode se inverter.
3. **Plataforma inicial: PC pela Steam (Windows e Linux/Steam Deck).** Uma demo web com um caso serve para testes. Consoles e celular ficam para depois.
4. **O conteúdo deve ser independente da engine:** páginas em PNG, casos em JSON, textos em PO. Isso reduz o custo de trocar de engine após as provas de conceito.
5. **Página = base + recortes de variante + texto vivo.** Guardar uma imagem inteira por versão multiplicaria memória, disco e trabalho de arte.
6. **O validador de casos vem antes do segundo caso.** Ele detecta problema sem evidência, decisão sem consequência e caso sem saída.

## 2. Requisitos derivados do jogo

| Ação do jogador | Requisito técnico | Meta verificável [HIPÓTESE] |
|---|---|---|
| Ler a página | Imagem grande, página simples e dupla, sentido de leitura por obra | Lettering legível em 1080p e no Deck, com zoom quando necessário |
| Ampliar e arrastar | Zoom contínuo no cursor ou foco, sem moiré na retícula | Quadro abaixo de 16,7 ms no PC mínimo escolhido |
| Marcar um problema | Regiões poligonais por página, categoria e par de evidências (página 7 contra página 9) | Acerto igual em qualquer zoom, resolução e forma de entrada |
| Comparar versões | Duas versões com zoom e posição sincronizados, alternância no mesmo lugar | Troca sem tela de carregamento |
| Conversar com autores | Diálogo que lê marcações, decisões e relação | Nenhuma fala contradiz o estado do caso |
| Fechar a edição | Ordenar capítulos, contar páginas, aplicar prazo e orçamento | Mesmo estado e mesmas decisões dão o mesmo resultado |
| Ver consequências | Decisões mudam páginas, cartas e relações | Toda consequência aponta para a decisão que a causou |
| Voltar outro dia | Salvamento automático entre versões do jogo | Saves antigos abrem após atualização |

Limites que simplificam o projeto: conteúdo finito, nenhuma IA em execução, nenhum servidor e nenhuma conta.

## 3. Engines e pilhas

### 3.1 Situação atual

| Opção | Linguagem | Licença e custo | Versão verificada |
|---|---|---|---|
| **Godot** | GDScript, C#, C++ | MIT, sem royalty [FATO T-04] | 4.8 saiu em 10/12/2026; 4.7.2 existe como tag estável; 4.7 e 4.8 recebem correções [FATO T-01, T-02, T-03] |
| **Unity** | C# | Personal grátis abaixo de US$ 200 mil de receita e captação em 12 meses; Pro a US$ 2.310 por assento/ano pré-pago ou US$ 210 por mês [FATO T-16] | O manual já lista a versão 6.6 [FATO T-18] |
| **Ren'Py** | Linguagem própria e Python | Maior parte MIT; partes sob LGPL impõem condições à distribuição [FATO T-19] | Tag 8.6.2; o changelog do ramo principal descreve a 8.7.0 [FATO T-20] |
| **Web + Electron** | TypeScript | MIT (Electron, PixiJS) e Apache-2.0 (TypeScript) [FATO T-26, T-52] | Electron 45.8.2, PixiJS 8.24.0, TypeScript 7.1.2 [FATO T-26, T-52] |
| **Defold** | Lua | Licença própria, gratuita; proíbe vender a engine como produto [FATO T-33] | Tags 1.14.x [FATO T-33] |

A Unity cancelou a taxa por instalação segundo sua página em chinês, lida só por resumo de busca. É preciso confirmar nos termos em vigor antes de adotá-la [FATO T-16].

**Tauri** foi descartado como empacotador principal. Ele usa a webview de cada sistema: WebView2 no Windows, WebKitGTK no Linux, WKWebView no macOS [FATO T-30]. O jogo teria de ser testado em três motores de renderização, o que pesa em um jogo baseado em nitidez de imagem [INFERÊNCIA]. Electron leva o próprio Chromium.

### 3.2 Imagens grandes e zoom

- **Godot.** O modo *Lossless* guarda WebP ou PNG no disco e usa muita memória de vídeo. A documentação recomenda evitar *VRAM Compressed* em 2D por causa dos artefatos [FATO T-05]. *Mipmaps* melhoram a imagem reduzida e custam cerca de 33% a mais de memória [FATO T-05].
- **Armadilha.** O *texture streaming* da 4.8 parece feito para este caso, mas não serve: é experimental, só atende texturas em 3D e não funciona no renderizador *Compatibility* [FATO T-06]. O controle de memória terá de ser nosso (seção 5.4).
- **Unity** tem o ferramental de textura mais maduro [INFERÊNCIA, não testado].
- **Web.** PixiJS trabalha com texturas na GPU; o navegador decodifica os formatos comuns. O controle de memória também seria nosso [INFERÊNCIA].
- **Ren'Py** é forte em imagem e texto. Uma mesa de trabalho com zoom, polígonos e comparação foge do seu uso central, mesmo com o `Canvas` novo da 8.7.0 [INFERÊNCIA a partir de T-20].

### 3.3 Texto e japonês

| Opção | Texto vertical | Furigana (ruby) |
|---|---|---|
| Godot | `TextLine` tem orientação vertical; `Label` e `RichTextLabel` não expõem essa propriedade na referência [FATO T-09] | Nenhuma menção na referência de `RichTextLabel` [FATO T-09]; exigiria componente próprio |
| Ren'Py | Suporte documentado [FATO T-23] | Suporte documentado [FATO T-23] |
| Web | `writing-mode` do CSS [FATO T-31] | Elemento `<ruby>` do HTML [FATO T-32] |
| Unity e Defold | Não verificado | Não verificado |

Isto só importa se houver edição em japonês. Português e inglês usam texto horizontal, inclusive dentro dos balões. O japonês fica fora do MVP e ganha uma prova de conceito própria.

### 3.4 Acessibilidade

- **Godot:** leitor de tela no Windows, macOS e Linux, com Android na 4.8. Cada `Control` aceita nome e descrição acessíveis [FATO T-08]. A documentação não cita a exportação web [FATO T-08].
- **Unity:** suporte nativo no Windows e no macOS a partir da 6.3. As fontes vistas não citam Linux [FATO T-18].
- **Ren'Py:** é o mais pronto, com leitura em voz e modo de leitor de tela [FATO T-22].
- **Web:** HTML semântico é a base mais forte para interface, mas a página desenhada em *canvas* precisa de descrição paralela em qualquer opção [INFERÊNCIA].

### 3.5 Exportação

| Opção | Steam e Deck | Web | Consoles | Celular |
|---|---|---|---|---|
| Godot | Exportação nativa para Windows e Linux; integração Steam por GodotSteam, hoje no Codeberg [FATO T-43] | WebGL 2.0; uma thread por padrão; **C# não exporta para web** [FATO T-07] | Ver abaixo | Nativo; iOS exige macOS com Xcode [FATO T-15] |
| Unity | Maduro [INFERÊNCIA] | Possível, não avaliado | Exige Pro ou chave do fabricante [FATO T-17] | Maduro [INFERÊNCIA] |
| Ren'Py | Distribuição para Steam prevista na documentação [FATO T-20] | Sem threads; carga de imagem pode travar quadros [FATO T-21] | Só ports de terceiros encontrados [FATO T-25] | iOS "em andamento" [FATO T-24] |
| Web + Electron | Binários para Windows, macOS e Linux [FATO T-27]; sobreposição da Steam é o ponto fraco | Melhor opção | Nenhuma rota oficial encontrada | Navegador ou empacotador |

**Consoles com Godot.** Em 04/12/2026 a W4 Games doou sua tecnologia de port à Godot Foundation. O acesso será gratuito para quem tem licença do fabricante, com implantação "em algum momento de 2027". PS5 e Xbox Series estão confirmados; para Switch a fundação ainda trabalha no suporte [FATO T-10]. Até lá existem empresas de port [FATO T-11]. Não se deve prometer data de console.

**Steam com Electron.** `steamworks.js` não publica versão no npm desde agosto de 2024 [FATO T-28], e há relatos de sobreposição ausente e de falhas no Deck, quase todos de 2022 a 2024 [FATO T-29]. Existe uma alternativa ativa, `steamworks-ffi-node`, de dezembro de 2026, mas a sobreposição para Electron está marcada como experimental [FATO T-56]. O risco é real, embora menor do que os relatos antigos sugerem.

### 3.6 Matriz ponderada

Notas de 1 a 5, julgamento deste agente [INFERÊNCIA]. Nada foi medido em protótipo.

| Critério | Peso | Godot | Unity | Ren'Py | Web + Electron | Defold |
|---|---:|---:|---:|---:|---:|---:|
| Páginas grandes, zoom e camadas | 20 | 4 | 5 | 3 | 4 | 4 |
| Interface densa, texto e japonês | 15 | 4 | 4 | 4 | 5 | 2 |
| Acessibilidade | 10 | 4 | 3 | 5 | 5 | 2 |
| Steam e Steam Deck | 15 | 5 | 5 | 4 | 3 | 4 |
| Demo web | 8 | 3 | 3 | 3 | 5 | 5 |
| Consoles e celular no futuro | 7 | 4 | 5 | 2 | 1 | 4 |
| Licença e previsibilidade de custo | 10 | 5 | 3 | 4 | 5 | 4 |
| Testes, automação e uso com agentes | 10 | 4 | 3 | 3 | 5 | 3 |
| Maturidade e ecossistema | 5 | 4 | 5 | 4 | 4 | 3 |
| **Total ponderado** | **100** | **4,17** | **4,09** | **3,58** | **4,17** | **3,43** |

As notas de Defold têm confiança baixa: só licença, tags e introdução foram lidas. As de Unity vêm de resumos de busca.

**Sensibilidade**

| Cenário | Godot | Unity | Ren'Py | Web + Electron | Defold |
|---|---:|---:|---:|---:|---:|
| Pesos iguais | 4,11 | 4,00 | 3,56 | 4,11 | 3,44 |
| Web prioritária (web 20, Steam 8, console 2) | 3,98 | 3,85 | 3,56 | **4,51** | 3,55 |
| Steam e console prioritários (Steam 22, console 15) | 4,27 | **4,36** | 3,48 | 3,71 | 3,50 |
| Acessibilidade e japonês prioritários (22 e 25) | 4,12 | 3,91 | 3,88 | **4,48** | 2,98 |
| Nota de Steam do Electron cai para 2 | **4,17** | 4,09 | 3,58 | 4,02 | 3,43 |
| Nota de Steam do Electron sobe para 4 | 4,17 | 4,09 | 3,58 | **4,32** | 3,43 |

Pesos completos dos três cenários reponderados, na ordem da tabela de critérios: web 20/15/10/8/20/2/10/10/5; Steam e console 18/12/7/22/3/15/8/8/7; acessibilidade e japonês 15/25/22/10/5/3/7/8/5.

**Leitura.** A matriz não elege uma vencedora. Ela mostra que a decisão depende de quanto se confia em Electron na Steam. Godot é recomendada por três razões:

1. O destino comercial é a Steam, e as fraquezas de Godot (japonês vertical, demo web) atingem alvos secundários. A fraqueza do Electron atinge o principal.
2. Existe um caminho anunciado para consoles.
3. Editor visual, animação, áudio e entrada por controle vêm no mesmo pacote.

**O que inverteria a escolha:** equipe fluente em TypeScript e sem prática em Godot; a versão web virar o produto principal; o japonês entrar no lançamento; ou a PoC-1 falhar. O plano B é web + Electron.

## 4. Plataforma inicial

| Critério | Peso | Steam PC/Deck | Web (itch.io) | Switch | Celular |
|---|---:|---:|---:|---:|---:|
| Adequação a ler e marcar páginas | 30 | 5 | 3 | 3 | 2 |
| Modelo de venda premium | 20 | 5 | 2 | 4 | 2 |
| Facilidade de publicar e atualizar | 20 | 4 | 5 | 1 | 3 |
| Risco técnico baixo | 20 | 5 | 3 | 3 | 2 |
| Visibilidade | 10 | 4 | 2 | 4 | 3 |
| **Total** | **100** | **4,70** | **3,10** | **2,90** | **2,30** |

Notas de julgamento [INFERÊNCIA]. Venda e visibilidade devem ser revistas com os dados dos Agentes 1 e 2. Com pesos iguais, a ordem se mantém no topo: 4,60; 3,00; 3,00; 2,40.

- **Steam:** taxa de US$ 100 por produto, recuperável após US$ 1.000 de receita bruta ajustada [FATO T-46].
- **Steam Deck:** controles físicos dão acesso a todo o conteúdo, sem o jogador mudar configurações. Texto de interface com no mínimo 9 px de altura a 1280×800, sendo 12 px o recomendado [FATO T-45].
- **Web:** usuários citam limites do itch.io de 1.000 arquivos, 500 MB por ZIP e 200 MB por arquivo, com relatos divergentes [FATO T-48]. A página oficial não pôde ser lida. A demo mira menos de 100 MB, longe de qualquer desses valores.
- **Celular:** a tela pequena ataca justamente a leitura da página. Exigiria outra interface.

## 5. Páginas: camadas, variantes e orçamento

### 5.1 Resolução

**Proposta:** arte original em alta resolução e página de jogo de **2048 × 2900 px**; página dupla de 4096 × 2900 px.

- O guia do Clip Studio indica 600 dpi para manuscrito monocromático, e B4 mede 257 × 364 mm [FATO T-51]. Isso dá cerca de 6071 × 8598 px, ou 199 MiB por página em RGBA (6071 × 8598 × 4 ÷ 2²⁰). É grande demais para o jogo, mas bom como arquivo-mestre.
- Celulares e web costumam não exibir texturas acima de 4096 × 4096 [FATO T-05]. A página dupla proposta fica no limite.

**Contas de legibilidade**, com 960 px úteis em 1080p e 700 px no Deck [HIPÓTESE sobre a altura da interface]:

| Tela | Escala da página inteira | Zoom até 1:1 | Letra na página para aparecer com 9 px | Para 12 px | Retícula de 8 px aparece com |
|---|---:|---:|---:|---:|---:|
| Deck (700 px) | 0,241 | 4,14× | 37,3 px | 49,7 px | 1,93 px |
| 1080p (960 px) | 0,331 | 3,02× | 27,2 px | 36,2 px | 2,65 px |
| 4K (1920 px) | 0,662 | 1,51× | 13,6 px | 18,1 px | 5,30 px |

Regras para a arte:

- Letra de diálogo com pelo menos **40 px** de altura na página de jogo; ideal, 50 px.
- Retícula com período de **10 px ou mais**. Abaixo de 2 px na tela, os pontos viram cinza ou moiré.
- Nenhuma evidência obrigatória menor que 24 px no menor lado, valor a calibrar na PoC-1.

### 5.2 Modelo em camadas

```text
Página composta (o que o jogador vê)
├── 5. Interface: marcações, lupa, foco           (vetor, nunca gravada na arte)
├── 4. Texto dos balões                           (texto vivo, por idioma)
├── 3. Recortes por idioma: onomatopeias          (imagem com transparência)
├── 2. Recortes de variante: rosto, objeto, painel (imagem com transparência)
└── 1. Base: arte da página                       (imagem opaca, única)
```

Uma **versão** é uma lista de recortes ativos mais uma lista de textos, não outra imagem. A página 9 "original" e a "refeita" compartilham a base e diferem em um recorte. Uma nova base só se justifica quando a diagramação inteira muda.

Texto vivo permite tradução, tamanho ajustável, leitura por voz e casos de lettering sem redesenhar. O custo é que cada idioma precisa caber no balão, o que o validador confere.

**Regra anti-pista:** o recorte não pode denunciar o erro por diferença de traço, cor, borda ou nitidez. Exportar a base com o erro original já integrado, e usar recorte só para a correção, reduz esse risco.

### 5.3 Memória e disco

**Uma página na memória de vídeo.** 2048 × 2900 × 4 bytes = 22,66 MiB. Com *mipmaps* (×4/3) = **30,21 MiB**.

| Formato | Conta | Por página |
|---|---|---:|
| RGBA8 com mipmaps, usado no orçamento | 2048 × 2900 × 4 × 4/3 | 30,21 MiB |
| Um canal com mipmaps, se a engine permitir | 2048 × 2900 × 1 × 4/3 | 7,55 MiB |
| Comprimido na GPU a 1 byte/px | 2048 × 2900 × 1 × 4/3 | 7,55 MiB, com artefatos |

**Pior cena: comparar duas versões.** Três recortes de 12% da área por página:

| Item | Conta | MiB |
|---|---|---:|
| Duas bases | 2 × 30,21 | 60,4 |
| Seis recortes | 2 × 3 × 0,12 × 30,21 | 21,8 |
| Duas páginas vizinhas com recortes | igual às linhas acima | 82,2 |
| 24 miniaturas de 512 × 725 | 24 × 1,89 | 45,3 |
| Retratos, mesa e fontes [HIPÓTESE] | reserva | 64,0 |
| **Total** | | **273,7** |

Teto proposto: **512 MiB** de texturas no PC e 256 MiB na web, onde as vizinhas ficam em meia resolução. Na abordagem ingênua, 36 páginas com quatro imagens inteiras cada, todas carregadas, ocupariam 36 × 4 × 30,21 = **4.350 MiB**.

**Disco.** Foi feita uma medição de ordem de grandeza com três páginas sintéticas de 2048 × 2900, geradas por script com traços aleatórios e retícula. Não são arte real [HIPÓTESE até medir páginas do estúdio].

| Página sintética | PNG 1 canal | WebP sem perda | WebP q90 |
|---|---:|---:|---:|
| Leve (10% retícula) | 0,78 MiB | 0,54 MiB | 0,78 MiB |
| Média (30%) | 2,08 MiB | 1,66 MiB | 2,09 MiB |
| Densa (55%) | 2,82 MiB | 2,55 MiB | 2,73 MiB |

Nesse teste, WebP sem perda ficou **menor** que com perda, porque preto e branco com bordas duras comprime mal em métodos fotográficos. A decodificação levou de 60 a 89 ms por página na máquina de pesquisa. São 4 a 6 quadros a 60 fps, portanto a carga deve ser antecipada.

Estimativa de pacote, com 3 MiB por página (base 2,0, recortes 0,7, storyboard 0,3) [HIPÓTESE]:

| Escopo ilustrativo | Páginas | Imagens |
|---|---:|---:|
| Demo web, 1 caso | 12 | 36 MiB |
| MVP, 3 casos | 36 | 108 MiB |
| Jogo completo, 12 casos de 16 páginas | 192 | 576 MiB |

O disco não é gargalo. O gargalo é desenhar. As quantidades servem só para a conta; o GDD define o escopo.

### 5.4 Política de carga

1. Miniaturas do caso inteiro ficam carregadas.
2. Página atual e vizinhas entram em resolução cheia, por carga em segundo plano, recurso existente em Godot [FATO T-14].
3. Páginas distantes saem da memória pela ordem de uso mais antigo, respeitando o teto.
4. Enquanto a página cheia não chega, a miniatura ampliada ocupa o lugar. Nunca uma tela vazia.
5. Na web, a exportação padrão usa uma só thread [FATO T-07]. A carga pode travar quadros [INFERÊNCIA]; a demo deve carregar o caso inteiro na abertura.

## 6. Arquitetura proposta

### 6.1 Módulos

| Módulo | Responsabilidade | Não faz |
|---|---|---|
| **Domínio** | Estado do caso e da edição, regras, consequências | Não conhece tela, arquivo nem Steam |
| **Conteúdo** | Carrega casos, textos e páginas; resolve versões | Não decide regra |
| **Visor de página** | Composição, zoom, regiões, comparação, memória | Não sabe se a marcação está certa |
| **Mesa editorial** | Fluxo ler, marcar, conversar, decidir | Não altera estado sem passar pelo domínio |
| **Conversas** | Executa diálogo e envia comandos ao domínio | Não guarda estado próprio |
| **Fechamento** | Monta a edição, prazo e orçamento | |
| **Persistência** | Salva, migra e recupera | |
| **Plataforma** | Steam, web, conquistas, nuvem | O jogo funciona sem ela |
| **Ferramentas** | Validador, simulador e autoria de casos | Não vão no jogo final |

O domínio é puro e determinístico: recebe comando, devolve eventos. Assim o mesmo código serve ao jogo, aos testes e ao simulador de casos.

### 6.2 Fluxo de dados

```mermaid
flowchart LR
  subgraph Producao["Produção"]
    ART["Arte mestre em camadas"] --> EXP["Exportação de base e recortes"]
    ROT["Caso em JSON"] --> VAL["Validador e simulador"]
    TXT["Textos PO e diálogos"] --> VAL
    EXP --> VAL
  end
  VAL -->|aprovado| PAC["Pacote de conteúdo"]
  subgraph Jogo
    PAC --> CON["Conteúdo"]
    CON --> VIS["Visor de página"]
    CON --> DOM["Domínio"]
    VIS -->|região marcada| MESA["Mesa editorial"]
    CONV["Conversas"] -->|comando| DOM
    MESA -->|comando| DOM
    DOM -->|eventos| MESA
    DOM -->|eventos| CONV
    DOM -->|eventos| FEC["Fechamento da edição"]
    FEC -->|comando| DOM
    DOM --> SAV["Persistência"]
  end
```

### 6.3 Exemplo ilustrativo de caso editorial

Trecho para mostrar a forma dos dados. O conteúdo do Caso A é definido pelo GDD e pode ser outro.

```json
{
  "schema": 1,
  "id": "farol_de_sal_c01",
  "obra": "farol_de_sal",
  "leitura": "direita_para_esquerda",
  "paginas": [
    { "id": "p07", "tamanho": [2048, 2900], "base": "p07_base.png",
      "descricao": "farol_c01.p07.desc",
      "baloes": [ { "id": "b1", "caixa": [1410, 220, 420, 300], "texto": "farol_c01.p07.b1" } ] },
    { "id": "p09", "tamanho": [2048, 2900], "base": "p09_base.png",
      "descricao": "farol_c01.p09.desc",
      "recortes": [ { "id": "lampada_apagada", "arquivo": "p09_lampada.png", "pos": [620, 340] } ],
      "baloes": [] }
  ],
  "versoes": [
    { "id": "v1", "recortes": [], "textos": {} },
    { "id": "v2_arte", "recortes": ["p09/lampada_apagada"], "textos": {} },
    { "id": "v2_fala", "recortes": [], "textos": { "p07/b1": "farol_c01.p07.b1_alt" } }
  ],
  "problemas": [
    { "id": "luz_do_farol", "categoria": "continuidade", "gravidade": 3,
      "evidencias": [
        { "pagina": "p07", "poligono": [[1410,220],[1830,220],[1830,520],[1410,520]] },
        { "pagina": "p09", "poligono": [[600,320],[980,320],[980,760],[600,760]] }
      ],
      "minimo_evidencias": 2,
      "presente_em": ["v1"] }
  ],
  "decisoes": [
    { "id": "resolver_luz", "requer": ["problema_marcado:luz_do_farol"],
      "opcoes": [
        { "id": "redesenhar", "custo": { "dias": 3 }, "versao": "v2_arte",
          "efeitos": [ { "tipo": "relacao", "autor": "natsume", "valor": -1 } ] },
        { "id": "mudar_fala", "custo": { "dias": 1 }, "versao": "v2_fala",
          "efeitos": [ { "tipo": "marca", "id": "misterio_enfraquecido" } ] },
        { "id": "publicar_assim", "custo": { "dias": 0 }, "versao": "v1",
          "efeitos": [ { "tipo": "marca", "id": "leitores_notam_luz" } ] }
      ] }
  ]
}
```

Pontos importantes:

- **IDs estáveis, nunca texto.** Saves, traduções e telemetria apontam para eles.
- **Coordenadas em pixels da página de jogo.** O visor converte toque ou cursor para esse espaço. A margem de tolerância é medida em pixels de tela.
- **Evidência pode ser um par.** Isso separa o jogo de um "jogo dos erros": o problema está na relação entre dois quadros.
- **Não existe campo "resposta certa".** Há custos, efeitos e marcas.
- **Efeitos são uma lista fechada.** Script livre dentro do caso impediria a validação automática.

Marcação sem correspondência é aceita como "observação" e o autor responde a ela. O jogo não apita certo ou errado na hora, para não premiar varredura de cliques.

## 7. Dados narrativos

| Opção | Pontos fortes | Pontos fracos aqui |
|---|---|---|
| **ink** | MIT, editor próprio (Inky), compilador de linha de comando [FATO T-34] | Em Godot, `godot-ink` exige C# [FATO T-35], e C# não exporta para web [FATO T-07]. `inkgd` é GDScript puro, mas não tem versão oficial para Godot 4.2+ [FATO T-36] |
| **Yarn Spinner** | Núcleo MIT, usado em jogos aclamados, segundo o próprio projeto [FATO T-37] | A versão C# para Godot não tem suporte oficial [FATO T-38]. A versão GDScript está em acesso antecipado e usa licença própria, que exige esforço para que ferramentas de IA não enviem o código a treinamento [FATO T-39] |
| **Dialogue Manager** | MIT, para Godot 4.6+, sem estado próprio e com tradução [FATO T-40] | Preso ao Godot; mantido sobretudo por uma pessoa [INFERÊNCIA] |
| **Formato próprio** | Controle total | Reinventa ramificação, editor e tradução |

**Proposta:** casos em JSON próprio e conversas em **Dialogue Manager**. Ele não guarda estado, e o jogo precisa que marcações, relações e prazos vivam só no domínio. O diálogo consulta condições (`relacao.natsume`, `marcou.luz_do_farol`) e emite comandos de uma lista permitida.

No plano B, a escolha muda para ink com `inkjs`, que está ativo [FATO T-53].

## 8. Salvamento e versionamento

- **Conteúdo do save:** versão do formato, versão do conteúdo, estado do domínio e registro de decisões. Nunca textos nem imagens.
- **Formato:** JSON em `user://`, padrão documentado em Godot [FATO T-55]. Um save deve ficar abaixo de 1 MB.
- **Gravação segura:** escrever em arquivo temporário, conferir e então substituir. Manter as três últimas cópias.
- **Quando:** após cada decisão e a cada mudança de tela. Três perfis.
- **Migração:** uma função por salto (1→2, 2→3), com saves reais guardados como teste. Um caso já iniciado mantém suas regras; conteúdo novo vale para casos futuros.
- **Remoção de ID:** proibida após publicar. O ID vira "aposentado", com substituto declarado.
- **Nuvem:** Steam Auto-Cloud exige configurar cota e quantidade de arquivos, e um único caminho-raiz para compartilhar saves entre sistemas [FATO T-47].
- **Web:** armazenamento do navegador pode ser apagado; a demo avisa e oferece exportar o arquivo.

## 9. Conteúdo: importação, validação e autoria

### 9.1 Fluxo de um caso

1. Roteiro do caso e tabela de problemas, em documento.
2. Storyboard rústico importado como página provisória. **O caso é jogado antes da arte final.**
3. Arte final exportada com nomes fixos: `p09_base`, `p09_lampada`.
4. Marcação de regiões na ferramenta.
5. Validação automática, leitura humana e teste com jogador.

### 9.2 Validador automático

| Grupo | Exemplos de regra | Resultado |
|---|---|---|
| Estrutura | Esquema válido, IDs únicos, referências existentes | Bloqueia |
| Imagem | Tamanho, perfil de cor, recorte dentro da página, nome no padrão | Bloqueia |
| Evidência | Todo problema tem polígono em página presente na versão; área mínima; evidência visual não fica coberta por balão | Bloqueia |
| Decisão | Toda opção tem custo ou efeito; duas opções nunca são idênticas; toda marca é usada depois | Bloqueia |
| Solução | Do início se chega a um fechamento; existe caminho dentro do prazo; nenhuma opção domina todas as outras em custo e efeito | Bloqueia ou alerta |
| Texto | Tradução completa, texto cabe no balão em cada idioma, fonte tem os caracteres | Alerta na produção, bloqueia no lançamento |
| Acessibilidade | Toda página tem descrição; nenhuma categoria depende só de cor | Bloqueia |

O esquema básico pode ser conferido com JSON Schema; `jsonschema` para Python é MIT e está na versão 4.26.0 [FATO T-54]. As regras de solução devem usar o próprio domínio do jogo, sem tela, para não existirem duas versões da regra. Seis decisões com quatro opções dão 4⁶ = 4.096 combinações, o que permite testar todas em um caso. Entre casos, o número explode e usa-se amostragem.

**O validador não sabe** se o problema é interessante, justo ou visível para uma pessoa. Isso exige teste humano.

### 9.3 Ferramenta de autoria

Começar pequeno: um plugin de uso interno que abre a página, desenha polígonos, liga evidências, alterna versões e roda o validador. JSON continua editável à mão. Não construir editor de nós, editor de diálogo nem ferramenta pública de mods no MVP. Construir a ferramenta só depois de um caso ter sido feito à mão, quando a dor real estiver clara.

## 10. Interface, acessibilidade e idiomas

**Acessibilidade no MVP**

- Tudo acessível por mouse, teclado e controle, com remapeamento.
- Navegação quadro a quadro como alternativa ao arrasto. Marcar por quadro, sem mira fina.
- Texto de interface escalável até 200%. Página legível em painel de texto ao lado, com o conteúdo dos balões.
- Contraste de 4,5:1 em texto comum e 3:1 em texto grande, seguindo as diretrizes do Xbox [FATO T-49].
- Categorias com ícone e forma além da cor; opção sem movimento; prazo sem tempo real.

**Limite honesto.** Descrever uma falha visual para leitor de tela sem entregar a resposta é um problema de design em aberto. O MVP não deve se anunciar como plenamente jogável por pessoas cegas.

**Idiomas**

- Português e inglês no MVP. Textos em PO, formato aceito por Godot e por plataformas de tradução [FATO T-12]. Chaves com contexto e captura do balão.
- Onomatopeia desenhada usa recorte por idioma, com número controlado.
- Trocadilho ou erro de lettering que só funciona em um idioma deve ser sinalizado na criação do caso.
- Fontes japonesas são grandes e exigem licença verificada. Reservar para depois da PoC-4.

## 11. Testes e integração contínua

| Nível | O que cobre | Ferramenta proposta |
|---|---|---|
| Domínio | Regras, custos, efeitos, determinismo | GUT ou gdUnit4 |
| Conteúdo | Validador em todos os casos | Execução sem tela |
| Saves | Abrir saves de todas as versões publicadas | Arquivos guardados |
| Visual | Capturas em 1280×800, 1080p e 4K | Comparação com tolerância e olho humano |
| Desempenho | Tempo de quadro e memória na pior cena | PC mínimo e Deck físicos |
| Jogador | Clareza, justiça, diversão | Sessões observadas |

**Versão de Godot.** GUT 9.7.1 declara suporte à 4.7 [FATO T-41]. gdUnit4 6.2 lista até a 4.7.1, e o suporte à 4.8 está no ramo principal, ainda sem tag vista [FATO T-42]. Por isso a proposta é fixar a **4.7.2** nas provas de conceito e reavaliar a 4.8 no início da produção.

**CI a cada mudança:** verificação de formato e tipos, testes de domínio, validador, teste de saves e exportação para Windows, Linux e web. Godot aceita exportação e scripts sem tela pela linha de comando [FATO T-13]. Envio à Steam só por ação humana. Arquivos-mestre de arte ficam em Git LFS ou armazenamento à parte, com cópia de segurança.

## 12. Esforço

`[HIPÓTESE]` Semanas de trabalho de uma pessoa com experiência, para o MVP de três casos. Não inclui arte, roteiro, som, marketing nem aprendizado da engine. Agentes de programação podem reduzir partes, mas nenhum desconto foi aplicado, por falta de medição.

| Bloco | Mínimo | Máximo |
|---|---:|---:|
| Provas de conceito | 3 | 5 |
| Domínio e carga de conteúdo | 2 | 4 |
| Visor de página | 3 | 5 |
| Marcação e decisão | 3 | 5 |
| Comparador de versões | 1 | 2 |
| Conversas | 1,5 | 3 |
| Fechamento da edição | 2 | 4 |
| Salvamento e migração | 1 | 2 |
| Validador e simulador | 2 | 4 |
| Ferramenta de autoria | 3 | 6 |
| Interface, controle e acessibilidade | 4 | 7 |
| Idiomas | 1 | 2 |
| Steam, exportação e CI | 1,5 | 3 |
| Correções após testes com jogadores | 4 | 8 |
| **Total** | **32** | **60** |

A 4,33 semanas por mês, são **7,4 a 13,9 meses** de uma pessoa em tempo integral. Para reduzir, cortar primeiro a ferramenta de autoria e depois o fechamento detalhado. O visor, a marcação e o validador não devem ser cortados. As PoCs devem recalibrar esta tabela.

## 13. Decisões propostas

Todas aguardam aprovação humana.

### ADR-01: Godot 4 com GDScript tipado
- **Decisão:** Godot, com 4.7.2 nas provas de conceito.
- **Alternativas:** web + Electron (plano B, empatada na matriz); Unity (mais madura em console, com assinatura Pro para esse fim); Ren'Py (melhor em texto e leitor de tela, longe da mesa interativa); Defold (pouco investigada).
- **Por que não C#:** impede a exportação para web.
- **Rever se:** PoC-1 falhar ou a equipe dominar TypeScript.

### ADR-02: Steam primeiro, web como demo
- **Alternativas:** web como produto; lançamento simultâneo em Switch.
- **Consequência:** controle e tela de 1280×800 entram nos critérios desde o começo.

### ADR-03: Base, recortes e texto vivo
- **Alternativas:** imagem inteira por versão (simples, porém cara em memória e arte); vetor (inadequado para retícula e pintura).
- **Consequência:** exige disciplina de exportação e a regra anti-pista.

### ADR-04: Página de jogo de 2048 × 2900, sem perda e com mipmaps
- **Alternativas:** 600 dpi integral (199 MiB por página); compressão na GPU (artefatos); blocos carregados por zoom (só se a PoC-1 mostrar necessidade).

### ADR-05: Casos em JSON com efeitos em lista fechada
- **Alternativas:** recursos nativos da engine (prendem o conteúdo); script por caso (não validável); planilha (frágil para polígonos).

### ADR-06: Conversas em Dialogue Manager, estado só no domínio
- **Alternativas:** ink, Yarn Spinner, formato próprio.
- **Rever se:** o roteirista preferir escrever em ink ou houver mudança de engine.

### ADR-07: Validador e simulador obrigatórios na integração
- **Alternativa:** revisão manual, aceitável só no primeiro caso.

### ADR-08: Sem rede no jogo
- **Decisão:** dados de teste ficam em arquivo local, enviado pelo testador por vontade própria.
- **Alternativa:** telemetria automática, que traria consentimento, servidor e obrigações de privacidade.

## 14. Agentes de programação e pessoas

As linhas abaixo são [INFERÊNCIA], a confirmar nas PoCs.

| Trabalho | Agente faz com boa confiança | Como verificar |
|---|---|---|
| Domínio, custos e efeitos | Sim, com regra escrita | Testes e simulação exaustiva por caso |
| Validador e migração de saves | Sim | Casos quebrados de propósito são recusados; saves antigos abrem |
| Carga, formatos e exportação | Sim | CI verde a partir de cópia limpa |
| Telas comuns e remapeamento | Em parte | Percurso completo só com teclado e só com controle |
| Visor, zoom e retícula | Em parte | Medição em aparelho real e olho humano |
| Integração com Steam | Em parte | Teste com conta real, sobreposição e nuvem em dois sistemas |

| Exige pessoas | Critério |
|---|---|
| Decidir se um problema é justo e interessante | Jogadores o encontram e explicam com palavras próprias |
| Arte, expressão e narrativa visual | Aprovação da direção de arte |
| Voz dos autores e diálogos | Leitura em voz alta e edição |
| Tradução e adequação cultural | Revisor nativo |
| Sensação de zoom, som e ritmo | Sessão observada |
| Acessibilidade | Teste com pessoas que usam os recursos |
| Licenças, contratos e lojas | Responsável humano assina |

**Regras de trabalho com agentes:** tarefa pequena, critério de aceite escrito antes, versões e APIs conferidas na documentação da versão fixada, e nenhum teste alterado para passar sem revisão. A engine muda a cada poucos meses, portanto exemplos de memória podem estar vencidos.

**Declaração na Steam.** Segundo a imprensa, desde janeiro de 2026 o formulário se concentra em conteúdo gerado por IA que chega ao jogador e dispensa ferramentas internas de eficiência [FATO T-50]. O texto oficial precisa ser lido antes do envio. Qualquer arte, texto ou tradução gerada por IA no produto deve ser tratada como declarável.

## 15. Riscos técnicos

| Risco | Prob. | Impacto | Resposta | Sinal de alerta |
|---|---|---|---|---|
| Moiré ou letra ilegível na página reduzida | Alta | Alto | Regras de 5.1, mipmaps, PoC-1 com arte real | Jogador amplia só para ler falas |
| Recorte denuncia o erro | Média | Alto | Erro integrado à base; teste cego | Acerto alto sem explicação |
| Explosão de variantes | Média | Alto | Limite de recortes por página; estado finito por caso | Mais de quatro variantes em uma página |
| Efeitos cruzados entre casos geram contradição | Média | Alto | Marcas declaradas; simulação por amostragem | Fala citando fato que não ocorreu |
| Travadas ao virar página, sobretudo na web | Média | Médio | Carga antecipada; demo carrega tudo no início | Quadro acima de 50 ms |
| Ferramenta de autoria vira projeto próprio | Média | Médio | Só após um caso manual; teto de seis semanas | Pedido de editor genérico |
| Extensão de terceiros para de ser mantida | Média | Médio | Camada fina; versões fixadas e copiadas | Sem suporte à versão estável |
| Atualização da engine quebra o projeto | Média | Médio | Fixar versão; atualizar em marco planejado | Testes de captura mudam |
| Port de console atrasa | Média | Baixo no MVP | Não prometer data | Fundação sem acesso aberto em 2027 |
| Japonês exige componente próprio | Alta, se entrar | Médio | PoC-4 antes de prometer | |

## 16. Provas de conceito após aprovação

São descartáveis e não viram base do produto. Prazos `[HIPÓTESE]`.

| PoC | Pergunta | Aprovada se | Prazo |
|---|---|---|---|
| **1. Página** | Uma página real fica nítida e fluida? | Quatro páginas de arte real, zoom e comparação; quadro abaixo de 16,7 ms no Deck e no PC mínimo; texturas abaixo de 512 MiB; cinco pessoas leem sem reclamar de moiré | 1 a 2 semanas |
| **2. Caso** | Os dados suportam decisões reais? | Um caso com storyboard rústico, três soluções e consequências; validador recusa dez erros plantados | 1 a 2 semanas |
| **3. Entrega** | Exporta e roda onde importa? | Builds Windows, Linux e web a partir da linha de comando; percurso só com controle no Deck; sobreposição da Steam testada | 1 semana |
| **4. Japonês** (opcional) | Vertical com furigana é viável? | Seis balões aprovados por leitor nativo | 0,5 a 1 semana, fora do total |

**Ordem:** PoC-2 pode começar em papel, junto com o teste de diversão. PoC-1 precisa de arte real.

**Se a PoC-1 falhar:** tentar textura de um canal, blocos por zoom e página menor, por no máximo uma semana. Se persistir, repetir a PoC-1 em web + Electron com os mesmos arquivos.

## 17. Perguntas ao responsável

1. Quem vai programar, e com que experiência em Godot, C# ou TypeScript? **É a resposta que mais pode mudar a ADR-01.**
2. O japonês é meta de lançamento, de pós-lançamento ou apenas ambientação?
3. Haverá acesso a um Steam Deck físico para as provas de conceito?
4. Consoles são desejo ou requisito comercial?
