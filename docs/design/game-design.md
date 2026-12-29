# Game design preliminar: Red Pen

> Documento de proposta (Agente 3). Nomes seguem [canon.md](canon.md) e o elenco de [narrative.md](narrative.md); são provisórios. Nada aqui foi testado com jogadores.
> Rótulos: `[FATO]` tem fonte (IDs `G-xx`, na [seção 14](#14-fontes)); `[INFERÊNCIA]` é dedução; `[HIPÓTESE]` precisa de teste. As regras e os números do jogo são decisões de design propostas, não descrições do mercado editorial.

**Em uma frase:** o jogador lê páginas de mangá, marca onde a leitura falha, prova isso com outro ponto da própria obra e pede ao autor uma intervenção. Depois vê, na revista impressa, o que os leitores sentiram naquele quadro.

## Índice

1. [Fantasia e pilares](#1-fantasia-e-pilares)
2. [Verbo central e alternativas comparadas](#2-verbo-central-e-alternativas-comparadas)
3. [Gameplay em três escalas](#3-gameplay-em-três-escalas)
4. [Tipos de tarefa editorial](#4-tipos-de-tarefa-editorial)
5. [Qualidade e consequências sem planilha](#5-qualidade-e-consequências-sem-planilha)
6. [Autores, prazo e verba](#6-autores-prazo-e-verba)
7. [Progressão, falha, recompensa e rejogabilidade](#7-progressão-falha-recompensa-e-rejogabilidade)
8. [Caso A: O Farol de Sal](#8-caso-a-o-farol-de-sal)
9. [Caso B: Punho de Vidro](#9-caso-b-punho-de-vidro)
10. [Caso C: Cozinha das Nove Luas](#10-caso-c-cozinha-das-nove-luas)
11. [Conferência das contas](#11-conferência-das-contas)
12. [MVP e ativos](#12-mvp-e-ativos)
13. [Hipóteses a testar](#13-hipóteses-a-testar)
14. [Fontes](#14-fontes)

## 1. Fantasia e pilares

**Fantasia:** "eu enxerguei o que faltava na página, convenci quem a fez, e a história ficou melhor sem deixar de ser dela."

O jogador não desenha nem escreve a obra. O poder dele é ler bem, escolher o que importa e conversar.

| Pilar | O que exige | O que proíbe |
|---|---|---|
| **A prova está na página** | Todo problema pode ser apontado em um quadro, balão ou ficha da série | Problema que só existe em um número oculto |
| **Editar é escolher** | Três pedidos por reunião, dias contados, verba curta | Corrigir tudo sempre |
| **A obra é do autor** | Intenções estranhas podem ser boas; o autor responde e discorda | Tratar toda irregularidade como erro |
| **Você vê o que causou** | A página impressa muda e os leitores reagem a quadros específicos | Resultado que chega apenas como nota ou gráfico |

### Base na prática editorial

- `[FATO]` O *name* reúne esboço, divisão de quadros e falas; é aprovado pelo editor antes da arte final (G-01, G-02).
- `[FATO]` Um editor que trabalha com a *Monthly Afternoon* descreve um ciclo de envio do *name*, comentários e novo envio, repetido enquanto o prazo permitir, com mais intervenção junto a artistas jovens (G-02).
- `[FATO]` O editor Shintaro Kawakubo descreve seu trabalho como devolver perguntas ao autor, que decide a resposta (G-03).
- `[FATO]` Um autor de série mensal relata usar, para 24 páginas, dez dias de *name* e vinte de arte (G-04). É um caso individual, não um padrão do setor.
- `[INFERÊNCIA]` O jogo pode separar mudanças baratas (fala, montagem) de mudanças caras (redesenho, página nova) sem trair a lógica da profissão. Os custos exatos são simplificações.

## 2. Verbo central e alternativas comparadas

### 2.1 Marcar, provar, pedir

1. **Marcar.** Com o lápis vermelho, o jogador seleciona um quadro ou balão. A seleção é por objeto, nunca por pixel.
2. **Provar.** Puxa uma linha da marca até um segundo ponto: outro quadro, outro balão ou uma linha da ficha da série. Em seguida escolhe o efeito no leitor em sete cartões: *contradiz*, *confunde*, *entrega cedo*, *não convence*, *perde força*, *sobra*, *não dá tempo*.
3. **Pedir.** Escolhe a intervenção e a postura:
   - **Perguntar:** exige as duas pontas da prova. O autor encontra a solução e a confiança sobe ou se mantém. Com prova fraca, ele defende a página e a linha da pauta é gasta.
   - **Prescrever:** basta uma marca. O autor cumpre, mesmo que a ideia seja ruim. Se tocar no seu ponto de honra, a confiança cai um nível. Em nenhuma postura a página muda sem ciência do autor.

A **pauta tem três linhas**. O Caso A tem três problemas, para ensinar o verbo; B e C têm **quatro**, e quem enxerga todos precisa deixar um de fora. A pauta nunca diz quantos existem. Em cada reunião, uma única nota pode voltar à mesa sem custo. Essa folga existe para um engano honesto, não para tentativa e erro.

**Exemplo:** o jogador marca "Nove e dez. Foi a essa hora que a luz morreu" (Caso A, P1-Q2), liga a linha ao farol aceso "às nove e meia" (P4-Q1), escolhe *contradiz* e pergunta: "Tetsu errou ou mentiu?"

**Por que exigir prova.** `[FATO]` Os criadores de *The Case of the Golden Idol* relatam que avaliar o quebra-cabeça inteiro só como certo ou errado frustrava, que entradas limitadas facilitavam a força bruta, e que o aviso de "dois ou menos erros" ajudou, mas deixou o jogo mais fácil e curto (G-05). `[FATO]` A equipe de *Lacuna* usou um espaço grande de combinações e consequências posteriores em vez de fim de jogo imediato (G-06). `[INFERÊNCIA]` Duas pontas, um efeito e uma pauta curta devem desencorajar o chute sem punição severa.

**Quando um pedido fica definitivo.** O jogador pode trocar a opção de uma nota já aceita, ouvir de novo a resposta e redistribuir vales até **fechar o calendário**. Não pode criar notas novas depois da reunião. Ao fechar, os vales são gastos, a confiança se move e os pedidos travam; na assinatura da edição só se escolhe a carta.

**Perguntar não obriga a aceitar.** Depois da pergunta sobre A1, Ibuki põe as duas saídas na mesa, e o jogador ainda pode prescrever A1a. A confiança só sobe se ele acolher a resposta do autor. Perguntar e escolher outra saída mantém o nível, sem queda. O mesmo vale para B2.

**Resposta ao jogador.** Na reunião, o autor diz se *enxerga a relação*, não se a solução é ótima: "Vejo. São vinte minutos de diferença" ou "Essas duas coisas não se tocam". A qualidade da solução só aparece na revista.

### 2.2 Alternativas de mecânica central

- **M1. Marcar, provar, pedir:** a proposta acima.
- **M2. Triagem com carimbo:** muitas páginas por dia; aprovar, devolver ou recusar segundo um manual que cresce.
- **M3. Mesa de montagem:** arrastar, cortar, ampliar e reordenar quadros até a página funcionar.

Notas de 1 a 5, em que 5 é sempre melhor (custo e risco menores recebem nota maior). São **julgamento do autor deste documento**, não medições.

| Critério | M1 | M2 | M3 | Motivo resumido |
|---|:--:|:--:|:--:|---|
| Desenvolve olhar editorial | 5 | 2 | 4 | M1 exige explicar; M2 tende a conferir regras |
| Clareza nos primeiros 30 s | 3 | 5 | 4 | Carimbar é imediato; M1 pede três passos |
| Profundidade e soluções defensáveis | 5 | 2 | 4 | M2 reduz quase tudo a sim ou não |
| Baixo custo de conteúdo | 2 | 3 | 1 | M3 precisa que todo recorte plausível funcione |
| Rejogabilidade | 3 | 4 | 3 | M2 permite volume; M1 depende de casos finitos |
| Baixo risco técnico | 4 | 5 | 2 | M3 exige avaliar composições livres |
| Diferencial | 4 | 2 | 5 | M2 seria lido como variação de jogos de inspeção |
| Prazer tátil | 4 | 3 | 5 | Depende de protótipo |
| **Soma sem pesos** | **30** | **26** | **28** | |

**Recomendação: M1, com uma dose de M3.** A montagem aparece apenas como intervenção com prévia pronta (remover, ampliar ou espelhar um quadro específico). A distância entre 30 e 28 é pequena: pesos altos para prazer tátil e diferencial colocam M3 na frente. O protótipo deve comparar as duas em uma página cada.

### 2.3 Por que quatro problemas em três linhas

| Solução | Arte | Efeito | Decisão |
|---|---|---|---|
| Duas linhas, três problemas | Nenhuma | Limita o melhor total a +1, exige novas faixas de estado e pune a primeira descoberta | Rejeitada |
| Quarto problema em todos os casos | Só balões | Complica a primeira lição | Rejeitada |
| **Quarto problema em B e C** | **3 variantes de balões, sem desenho** | Ensina em A e obriga a escolher depois; mantém os totais | **Adotada** |
| Manter três e contar com pistas falsas | Nenhuma | Quem lê melhor nunca escolhe | Rejeitada |

## 3. Gameplay em três escalas

### 30 segundos

O jogador vira a página e algo soa errado. Volta duas páginas, compara os quadros, marca um, puxa a linha até o outro e escolhe *contradiz*. O lápis range e a nota ocupa uma linha da pauta. A satisfação esperada é "eu sabia que tinha lido outra coisa". `[HIPÓTESE]`

### 10 minutos

1. **Leitura limpa (2 min):** o capítulo em página dupla. A única ação é dobrar o canto de uma folha para lembrar o lugar; não há marca, cartão nem pauta. A primeira impressão importa.
2. **Releitura com lápis (4 min):** marcas, comparações e consulta à ficha da série.
3. **Pauta (1 min):** três linhas; em B e C, o que fica de fora?
4. **Reunião (2 min):** o autor contesta, explica uma intenção ou propõe algo.
5. **Prévia (1 min):** a página revisada e os dias ocupados na parede.

### Ciclo de uma edição (35 a 45 min, `[HIPÓTESE]`)

| Momento | Dias | O que o jogador faz |
|---|:--:|---|
| Chegada | 1 | Abre o envelope, lê e faz a reunião |
| Produção | 8 | Fecha o calendário e vê as provas chegarem |
| Fechamento | 1 | Percorre o espelho da revista e assina |
| Banca | fora da conta | Vê a revista impressa, o rastro de leitura e as cartas |

Os dez dias são só a reta final da edição mensal. Não há imprevisto sorteado no MVP: ele acrescentaria uma regra sem prova na página e poderia desfazer um plano correto.

Dos oito dias de produção, o autor já tem alguns comprometidos; o que sobra é o tempo real do caso.

O espelho jogável é o **caderno central de 32 páginas**, que fica sob responsabilidade direta da chefia. O restante da revista, descrito em [narrative.md](narrative.md), chega fechado e não entra nas contas.

**Espelho padrão do caderno central:**

| Páginas | Conteúdo | Total |
|---|---|:--:|
| 1–2 | Sumário e carta do editor | 2 |
| 3–10 | *O Farol de Sal* | 8 |
| 11–18 | *Punho de Vidro* | 8 |
| 19–26 | *Cozinha das Nove Luas* | 8 |
| 27–30 | Tirinhas de reserva | 4 |
| 31–32 | Cartas e próxima edição | 2 |

A revista se lê da direita para a esquerda. Página ímpar fica à esquerda, par à direita, e a virada ocorre **depois de cada ímpar**. O último quadro de uma ímpar cria a espera e o primeiro da par entrega a surpresa. `[FATO]` Um guia de criação chama esses quadros de *hiki-goma* e *mekuri-goma* (G-07). Capítulos começam em ímpar e só crescem ou encolhem em pares, para não deslocar as viradas seguintes.

No MVP, cada edição tem um capítulo em foco. Os outros dois chegam aprovados e aparecem somente no espelho. Capítulos de oito páginas são uma escolha de escopo do jogo, não o tamanho típico de séries mensais.

### A carta do editor

No fechamento, depois das provas, o jogador encontra um espaço vazio no alto da página 2 e três tiras de texto impressas. Arrasta uma até o espaço, ou a seleciona pelo teclado ou controle; pode trocá-la até assinar. Leva menos de um minuto.

As três tiras têm sempre a mesma função: falar **ao leitor**, **pelos autores** ou **sobre a revista**. Exemplo da nº 312:

- **Ao leitor:** "Se algo neste farol não fechar, volte uma página. Depois nos escreva."
- **Pelos autores:** "Há silêncios nesta edição. Foram desenhados com cuidado."
- **Sobre a revista:** "Ainda estamos aqui. Obrigado por abrir."

A frase **não altera valor, eco, confiança, vale nem estado**, e a interface diz isso. Ela aparece na revista impressa e, no epílogo, as três escolhidas ficam lado a lado na estante. São 9 frases no MVP, de até 25 palavras. Nenhuma promete algo que o jogador possa ter descumprido nas páginas.

## 4. Tipos de tarefa editorial

| # | Tarefa | O que o jogador observa | Exemplo | MVP |
|---|---|---|---|:--:|
| 1 | Continuidade factual | Dois fatos incompatíveis | Horário do farol (A) | Sim |
| 2 | Virada e revelação | O que se vê antes de virar | Rosto antecipado (A) | Sim |
| 3 | Motivação | Reação sem causa suficiente | Perdão imediato (A) | Sim |
| 4 | Ordem de balões | Resposta lida antes da pergunta | "Então quebre" (B) | Sim |
| 5 | Espaço e eixo | Quem está onde, quem acertou quem | Troca de lados (B) | Sim |
| 6 | Hierarquia visual | Tamanho do quadro contra importância | Golpe minúsculo (B) | Sim |
| 7 | Texto e imagem | Fala nega ou repete o desenho | Caldo "claro" (C) | Sim |
| 8 | Mediação de coautores | Dois autores querem coisas opostas | Página silenciosa (C) | Sim |
| 9 | Produção e fechamento | O que cabe nos dias e páginas | Três páginas a lápis (C) | Sim |
| 10 | Avaliar proposta nova | Promessa, voz e fôlego de uma série | Escolher uma entre três | Não |
| 11 | Capa e chamada | Qual imagem promete o que a edição cumpre | Capa honesta ou sensacional | Não |
| 12 | Encerrar uma série | Como terminar bem em poucos capítulos | Dois finais possíveis | Não |
| 13 | Ordem da revista | Ritmo entre capítulos | Abrir com ação ou mistério | Não |

`[FATO]` A regra dos 180 graus busca manter clara a posição dos personagens; pode ser quebrada de propósito (G-08). Por isso, no jogo, cruzar o eixo só é problema quando a página não permite entender a troca.

## 5. Qualidade e consequências sem planilha

### O que o jogador vê

**Rastro de leitura.** Na revista impressa, a leitura deixa marcas físicas sobre os quadros:

| Marca | Sentido |
|---|---|
| Dobra para trás | O leitor voltou para entender |
| Marca de polegar | Parou para olhar |
| Risco rápido | Passou sem ler |
| Canto amassado | Virou com pressa, querendo saber |

**Três leitores recorrentes** comentam quadros, nunca notas: **Dona Kiyo** acompanha tudo e lembra de cada detalhe; **Kenta** lê no trem, depressa; **Mei** pegou a revista pela primeira vez. Eles discordam entre si. Um corte pode encantar Kiyo e perder Mei.

**Estado da revista.** A luminária da redação e uma frase da diretoria mostram quatro estados: *Última chance*, *Por um fio*, *Respirando*, *Firme*.

### O que o jogo calcula

O Caso A tem três problemas. B e C têm quatro, dos quais um é o **coração do caso**: B3, o golpe que o título promete, e C3, o fechamento. O coração sempre conta. Entre os outros três, **o pior resultado é descartado**. Assim, deixar um de fora é uma escolha, não uma punição, e ignorar o coração sempre pesa. O leitor afetado ainda comenta o problema deixado na página.

| Tratamento | Valor |
|---|:--:|
| Resolvido na página | +1 |
| Atenuado, ou trocado por uma perda equivalente | 0 |
| Ignorado | −1 |
| Pedido que estraga algo que funcionava | −1 adicional, nunca descartado |

A soma, mais os **ecos** de decisões anteriores, move o estado da revista:

| Total da edição | Efeito |
|---|---|
| +3 ou mais | Sobe um estado |
| −1 a +2 | Mantém |
| −2 ou menos | Desce um estado |

O MVP começa em *Por um fio*. Cair abaixo de *Última chance* encerra a revista. No epílogo não há caso: só resta o eco de C3: positivo sobe um estado, negativo desce um.

**O eco pode encerrar a revista.** Se ela termina a nº 314 em *Última chance*, um eco negativo a encerra no epílogo. Quando as escolhas em curso levam a isso, o jogo avisa antes de fechar o calendário: "Sem a *Cozinha* no mês que vem, não há mês que vem." O jogador ainda pode trocar a decisão.

O jogador não vê os valores. Vê a causa: "Voltei da página 4 para a 1 e a hora não bate." **Teste de aceite proposto:** ao fim da edição, o jogador consegue explicar por que o estado mudou, citando um quadro.

## 6. Autores, prazo e verba

### Prazo

| Trabalho | Dias |
|---|:--:|
| Lote de letra e montagem: até 4 operações (balão, corte, ampliação, espelhamento) | 1 |
| Lote de desenho: até 3 quadros | 1 |
| Página nova, do *name* à arte final | 2 |
| Finalizar página cujo *name* já está aprovado | 1 |

Trabalhos do mesmo autor são sequenciais. Uma dupla tem duas faixas paralelas. Pedir bem inclui agrupar mudanças do mesmo tipo.

### Verba

A verba são **4 vales de papel para as três edições do MVP**, sem reposição.

- 1 vale contrata assistência e retira 1 dia de um trabalho de página ou desenho. Cada bloco de trabalho dura no mínimo 1 dia.
- 1 vale compra uma história de reserva de oito páginas.
- Algumas promessas narrativas cobram 1 vale depois.

### Confiança

Três níveis: **Aberto**, **Cauteloso**, **Fechado**. O jogador percebe pela postura do autor, pela letra dos bilhetes e pelo que ele conta.

| Autor | Estado inicial | Ponto de honra | O que ajuda |
|---|---|---|---|
| Ibuki Natsume | Cauteloso | Lacunas e silêncios | Perguntar sobre intenção |
| Goro Asakawa | Cauteloso | Preto chapado e deformação | Mostrar onde o olho se perde |
| Rin Tachibana | Aberto | Cada palavra | Provar que a imagem já disse |
| Saku Morioka | Aberto | Admitir cansaço em público | Reconhecer o esforço antes do pedido |

**Regra única.** Cada autor tem uma **pergunta-chave**: a dúvida sobre intenção que só ele pode responder. Somente três coisas movem a confiança:

1. Perguntar sobre a questão-chave, com prova completa, **e acolher a resposta** sobe um nível, até *Aberto*. O efeito vale ao fechar o calendário.
2. Prescrever contra o ponto de honra desce um.
3. Esgotar ou expor o autor desce: em C, três dias de desenho levam Saku a *Cauteloso*; quatro, ou publicar seu trabalho inacabado, a *Fechado*.

As outras perguntas bem provadas melhoram a página, mas mantêm a confiança.

| Autor | Pergunta-chave | Resposta que nasce da pergunta |
|---|---|---|
| Ibuki | A1: "Tetsu errou ou mentiu?" | A1b, a mentira. A1a é prescrição e mantém a confiança |
| Goro | B2: "Como eles trocaram de lado?" | B2b, a travessia. B2a e B2c são prescrições e mantêm a confiança |
| Rin | C2: "O que a fala diz que a P6 não disse?" | C2a ou C2b; Rin já começa *Aberta* |
| Saku | C3: "Quanto você consegue desenhar bem?" | C3c, C3d ou C3e; Saku permanece *Aberto* |

*Fechado* recusa novos pedidos na mesma reunião. Se Goro termina *Aberto*, empresta uma pessoa da equipe ao Caso C: **1 vale de assistência grátis**, usado apenas ali. Portanto, acertar B1 ou B3 não basta: é preciso perguntar sobre B2 e não prescrever contra o ponto de honra dele.

**Limite honesto:** com um caso por autor, o MVP prova pouco sobre relações longas. A confiança muda respostas, a ajuda de Goro e o epílogo, não mais que isso.

O cansaço não é recurso a otimizar em silêncio. O jogo avisa antes da escolha e nunca premia o dano à saúde como atalho sem custo.

## 7. Progressão, falha, recompensa e rejogabilidade

**Progressão do olhar.** A: fatos, virada, motivação. B: espaço, ordem, impacto. C: texto contra imagem, conflito humano, produção. Não há atributos do editor que subam: quem melhora é o jogador.

**Dificuldade.** Cresce com a distância entre as provas, a qualidade das pistas falsas e o conflito entre boas soluções, não com relógio em tempo real. `[FATO]` Em *Papers, Please*, as regras de entrada aumentam ao longo do jogo e o salário sofre desconto a partir do terceiro erro do dia (G-09). `[INFERÊNCIA]` A introdução gradual serve aqui; a pressão de segundos prejudicaria a leitura.

**Ajuda opcional.** Yae, a revisora, pode apontar a dupla de páginas onde "um leitor tropeçaria", sem dizer o problema. Não há penalidade, mas o álbum registra a ajuda. O jogador pode ampliar páginas, ouvir as falas em texto simples e jogar sem limite de tempo.

**Falha e recuperação.**

- Nota fraca: o autor contesta; uma por reunião volta de graça.
- Capítulo ruim: publica assim mesmo e o rastro mostra onde falhou.
- *Última chance*: a edição seguinte continua normal e a diretoria explica o que precisa ver.
- Encerramento: a última *Maré* é impressa com tudo que o jogador publicou. Ele pode retomar do início da edição anterior.

**Recompensas.** A página melhor, em comparação antes e depois; cartas; bilhetes e esboços dos autores; a coleção de edições na estante. A maior recompensa é narrativa: ver a escolha voltar.

**Rejogabilidade.** Vem de soluções alternativas, posturas, distribuição dos vales e ecos. Uma segunda partida rende menos descoberta, porque os problemas já são conhecidos. `[HIPÓTESE]` Bastam duas partidas para ver os contrastes principais; o jogo não deve ser vendido como infinito.

## 8. Caso A: O Farol de Sal

**Ensina:** provar, distinguir mistério de erro, proteger uma surpresa.
**Situação:** Maré nº 312, capítulo 4, "A lanterna apagada", de Ibuki Natsume. Oito páginas com arte final. Dos 8 dias de produção, 4 são do *name* do capítulo 5: **restam 4 dias**.

**Ficha da série**

- Cap. 1: Shiho cuida do farol e procura quem apagou a luz. Shun, irmão dela, estava no barco *Andorinha*, que naufragou há três anos; nunca foi encontrado.
- Cap. 1: há uma só chave do farol; o avô Genzo dormia com ela no pescoço.
- Cap. 2: na noite do naufrágio, a luz apagou às 21h10.
- Cap. 2: Genzo usa luva na mão esquerda. Ele desapareceu no mês passado.
- Nota de Natsume: "O sal dentro da lente é a pergunta da série. Resposta no cap. 6."

**Notas de roteiro, que o jogador não vê:**

- "Naquela tarde" (P7-Q2) é a tarde do naufrágio: a chave que Genzo passou a usar no pescoço desde então não abre a porta. É proposital e deve ser retomado em um capítulo futuro.
- Nenhum texto novo fixa a hora do naufrágio nem a ordem entre a escuridão e o barco partido.
- O capítulo 6 sai na nº 314, fora de foco. Para que a resposta do sal não passe em branco, uma carta de Dona Kiyo nessa edição conta como o sal entrou na lente e deixa em aberto quem o levou. A carta não muda contas nem exige arte.

### Página a página

`Q` indica o quadro na ordem de leitura.

| Página | Quadros e falas |
|---|---|
| **P1** esquerda | **Q1** Abertura grande: farol, maré baixa, título. **Q2** Shiho sobe a escada com uma lanterna. SHIHO: "Nove e dez. Foi a essa hora que a luz morreu." |
| **P2** direita | **Q1** Sala da lâmpada, lente coberta de sal. **Q2** Dedo de Shiho no cristal. SHIHO: "Sal do lado de dentro. Com as janelas fechadas." **Q3** O pescador Tetsu à porta. TETSU: "Você não devia subir sozinha." **Q4** SHIHO: "E você não devia ter a chave." |
| **P3** esquerda | **Q1** Tetsu mostra as mãos vazias. TETSU: "A porta estava aberta." **Q2** SHIHO: "Só existe uma chave. Meu avô dormia com ela no pescoço." **Q3** Prateleira: lata de óleo e um lenço azul bordado com onda. **Q4** Tetsu olha para a prateleira. SHIHO: "O que você viu naquela noite?" |
| **P4** direita, lembrança | **Q1** Cais sob chuva. TETSU: "Eu estava no cais às nove e meia." **Q2** O feixe do farol **aceso** corta o mar. TETSU: "Vi o feixe bater na água." **Q3** Escuridão. TETSU: "Aí ele apagou." **Q4** Um barco se parte nas pedras. No casco: *ANDORINHA*. |
| **P5** esquerda | **Q1** De volta à sala. TETSU: "Alguém desceu a escada correndo." **Q2** SHIHO: "Homem ou mulher?" **Q3** TETSU: "Usava um lenço azul." **Q4** À porta, o **rosto nítido** da Sra. Oku, da agência postal. |
| **P6** direita | **Q1** Quadro grande: Oku, cabeça descoberta, olha para a prateleira. OKU: "Vim buscar o meu lenço." **Q2** SHIHO: "Sra. Oku..." **Q3** OKU: "Apaguei a luz para o Genzo descer. Vinte anos, e ele nunca desceu." **Q4** SHIHO: "Então o Tetsu disse a verdade." |
| **P7** esquerda | **Q1** OKU: "Eu não sabia que havia um barco." **Q2** Oku entrega a chave. OKU: "Ele me deu naquela tarde." **Q3** A mão de Shiho fecha sobre a chave. **Q4** Shiho sorri. SHIHO: "Eu perdoo a senhora." |
| **P8** direita | **Q1** As duas acendem a lâmpada. **Q2** O feixe cruza as pedras. **Q3** Uma luva sobre a rocha. SHIHO: "A luva do meu avô. A da mão esquerda." |

Total: 29 quadros (2+4+4+4+4+4+4+3).

### Problemas e provas

| ID | Problema | Primeira ponta | Segunda ponta | Efeito |
|---|---|---|---|---|
| **A1** | O farol brilha vinte minutos depois de ter apagado, e Shiho valida o relato | P4-Q1/Q2 | P1-Q2, ficha cap. 2 ou P6-Q4 | Contradiz |
| **A2** | Oku aparece antes da virada feita para revelá-la | P5-Q4 | P6-Q1 | Entrega cedo |
| **A3** | Shiho perdoa num quadro a mulher ligada ao sumiço do irmão | P7-Q4 | P4-Q4 ou ficha cap. 1 | Não convence |

**Pistas falsas**

| Parece erro | Por que não é | Se for "corrigido" |
|---|---|---|
| Sal dentro da lente, janelas fechadas | Pergunta central, com resposta prevista | Explicar em P2-Q2: −1, o mistério murcha |
| Oku tem a chave "única" | P7-Q2 explica | Cortar P3-Q2: −1, a entrega da chave perde peso |
| Luva esquerda na rocha | Confere com a ficha | Natsume mostra a ficha; gasta uma linha, sem dano |

### Opções e resultados

| Opção | Custo | Imediato | Publicação | Depois |
|---|---|---|---|---|
| **A1a** "às nove e meia" vira "às nove" | 1 op. de letra | Natsume agradece, sem entusiasmo | +1; ninguém tropeça | Assunto encerrado |
| **A1b** Tetsu mentiu: P6-Q4 vira "Então o Tetsu mentiu. Às nove e meia não havia luz nenhuma." | 1 op. de letra | Perguntando: "Eu não tinha percebido que era isso." Prescrevendo: confiança cai um nível | +1; Kiyo cria uma teoria | Na nº 313, pagar 1 vale pela pista de Tetsu dá eco +1; recusar dá −1 |
| **A2a** Redesenhar P5-Q4: só uma mão no batente | 1 quadro de desenho | Prévia deixa a virada escura | +1; canto amassado em P5 | Nenhum |
| **A2b** Remover P5-Q4 e ampliar P5-Q3 | 1 op. de montagem | O capítulo aposta no lenço da P3 | 0; Kiyo adora, Mei pergunta de onde Oku saiu | Nenhum |
| **A3a** Shiho não responde: P7-Q4 redesenhado, sem fala e sem sorriso | 1 quadro de desenho | Natsume: "Posso deixar isso doendo?" | +1; polegar em P7 | Nenhum |
| **A3b** Duas páginas novas entre P7 e P8, com P7-Q4 silencioso | 4 dias, inclui o quadro | A tira de reserva cai de 4 para 2 páginas | +1; melhor cena do capítulo | Eco +1 na nº 314 |
| **A3c** Fala vira "Eu ainda não sei se perdoo." | 1 op. de letra | O texto hesita, mas Shiho sorri | 0; Kenta nem nota, Kiyo estranha | Nenhum |
| Ignorar qualquer um | 0 | Página segue igual | −1 por problema | Cartas citam o quadro |

**Aviso antes de escolher A1b.** Na reunião, Ibuki diz: "Se ele mentiu, a Shiho vai precisar perguntar por quê. No próximo número." A tira do pedido recebe a etiqueta **"Promessa: 1 vale na nº 313, ou fica sem resposta"**, que permanece visível até fechar o calendário. O custo é informado inteiro; a reação dos leitores, não.

**A promessa de Tetsu na nº 313.** Se A1b foi publicada, uma prova de meia página do capítulo 5 chega no envelope, antes do Caso B. Ela remonta dois quadros já desenhados: o cais sob chuva (P4-Q1) e a escuridão (P4-Q3), com balões novos.

- SHIHO: "Às nove e meia não havia farol. O que você viu?"
- TETSU: "Uma lanterna, na água. Achei que ninguém acreditaria."

**Pagar 1 vale** cobre a remontagem do capítulo 5, já aprovado: a cena sai impressa e Kiyo responde com sua teoria. **Recusar** deixa a prova na gaveta; Kiyo pergunta por que ninguém voltou ao assunto. A cena substitui um trecho interno e não muda o número de páginas. O ativo é uma recomposição e uma variante de balões, sem desenho novo.

**As páginas novas de A3b.** P8, direita: **Q1** SHIHO: "Meu irmão estava no *Andorinha*." **Q2** OKU: "Eu sei. Levo flores todo ano. Nunca assinei." **Q3** Silêncio. P9, esquerda: **Q1** SHIHO: "Então suba comigo e acenda." **Q2** A mão de Oku treme sobre a lâmpada. A antiga P8 vira P10 e continua à direita.

### Pacotes conferidos

| Pacote | Dias | Vales | Total |
|---|:--:|:--:|:--:|
| Publicar como está | 0 | 0 | −3 |
| Rápido: A1a + A2b + A3c, um lote de letra | 1 | 0 | +1 |
| Preciso: A1a ou A1b + A2a + A3a | 1 + 1 = 2 | 0 | +3 |
| Só a cena nova: A3b | 4 | 0 | −1 e eco +1 |
| Cena nova e montagem: A1a + A2b + A3b | 1 + 4 − 1 = 4 | 1 | +2 e eco +1 |
| Ambicioso: A1a + A2a + A3b | 1 + 1 + 4 − 2 = 4 | 2 | +3 e eco +1 |

Se sobram dois dias ou mais, Natsume descansa e escreve um bilhete no epílogo. É recompensa narrativa, sem valor oculto.

### Textos de feedback

- **Natsume, prova boa:** "Eu li esta página quarenta vezes e nunca voltei à primeira."
- **Natsume, prova fraca:** "Você marcou o sal porque não entendeu. Eu também não quero que entenda. Ainda."
- **Kiyo, A1 ignorado:** "Se a luz morreu às nove e dez, o que ele viu às nove e meia? Procurei a resposta e acho que é só engano."
- **Kenta, A2a:** "Perdi minha estação. Culpa da mão na porta."
- **Mei, A3 ignorado:** "O irmão dela estava naquele barco e acabou assim, com um sorriso?"

### Análise

**Por que deve divertir:** o mesmo erro vira correção ou mentira, e as duas saídas funcionam. O lenço premia quem olhou a prateleira. O sal ensina a respeitar uma lacuna.
**Onde pode entediar:** ler oito páginas duas vezes antes da primeira ação; caçar horários parece revisão de texto. **Resposta:** permitir dobrar o canto na primeira leitura, para guardar o tropeço, e tratar A2, visual, como primeiro acerto provável.
**Fraqueza conhecida:** o pacote preciso custa pouco e domina o rápido para quem achou tudo. É aceitável em um caso inicial; a tensão vem dos ecos e dos vales guardados.

**Correções avaliadas e recusadas:**

| Mudança | O que melhora | O que estraga |
|---|---|---|
| Dar 3 dias livres, em vez de 4 | Nada no pacote preciso, que usa 2 | A3b fica mais cara e o percurso das grandes cenas passa a exigir 5 vales |
| Fazer A3a valer 0 | +3 exigiria a cena nova | Ensina que gastar supera cortar bem e nega recompensa a quem achou tudo |
| Reduzir a verba para 3 | Sobra 1 vale, não 2, no percurso preciso | Quem gasta em A perde a página dupla de B, sem poder prever isso no primeiro caso |

**Decisão: manter.** O custo baixo recompensa o olhar, que é a primeira lição. Os 2 vales restantes pagam exatamente a troca de A3a por A3b; quem não a faz abre mão de uma cena, não de um acerto. O eco dessa cena só pesa se faltar 1 ponto na nº 314, então a compra é sobretudo narrativa quando tudo vai bem.

## 9. Caso B: Punho de Vidro

**Ensina:** ler espaço, ordem e escala; separar estilo de confusão.
**Situação:** Maré nº 313, capítulo 12, "Terceira rachadura", de Goro Asakawa. Oito páginas com arte final. Dos 8 dias, 5 vão para a capa colorida: **restam 3 dias**.

**Ficha da série**

- O punho **direito** de Daigo é de vidro.
- O vidro racha apenas em golpe em cheio. Na terceira rachadura, quebra.
- Nota de Goro: "Preto total é preto total. Não é falha de impressão."
- Nota de Goro: "Braço cresce quando o golpe assusta."

### Página a página

| Página | Quadros e falas |
|---|---|
| **P1** esquerda | **Q1** Piscina vazia usada como arena. Daigo à direita, diante de uma **porta vermelha**; Tora à esquerda, diante de uma **escada azul**. As cores são indicadas por padrões de retícula e placas: PORTA e ESCADA. Título. **Q2** Punho direito com uma rachadura. DAIGO: "Uma. Ainda dá." |
| **P2** direita | **Q1** Daigo avança da direita para a esquerda. **Q2** Tora bloqueia. TORA: "É só isso?" **Q3** Chute de Tora; Daigo recua. **Q4** Daigo bate as costas na PORTA. |
| **P3** esquerda | **Q1** Os dois frente a frente. Balão no alto à **direita**, com rabicho longo até Tora: "Então quebre." Balão no alto à **esquerda**, com rabicho até Daigo: "Se eu acertar, minha mão quebra." Os rabichos se cruzam. **Q2** Tora ri. **Q3** DAIGO: "Então olha bem." |
| **P4** direita | **Q1** Daigo corre. **Q2** Sem fundo: Daigo agora à esquerda, Tora à direita. **Q3** Close de um punho no abdômen; não se vê de quem. **Q4** Um corpo de costas bate na PORTA. |
| **P5** esquerda | **Q1** Punho com duas rachaduras. DAIGO: "Duas." **Q2** Tora se levanta. TORA: "Minha vez." **Q3** Tora salta, braço enorme em perspectiva. **Q4** Daigo ergue os olhos. |
| **P6** direita | **Q1** Quadro todo preto. **Q2** **Quadro minúsculo:** o punho acerta e estilhaça. **Q3** **Quadro enorme:** espectador grita "Ele acertou!" **Q4** Tora cai. |
| **P7** esquerda | **Q1** Cacos no ar refletem Daigo, sem cenário. DAIGO: "Acertei. E o punho quebrou." **Q2** Tora no chão. TORA: "Você quebrou... por isso?" **Q3** Daigo sem o punho. DAIGO: "Por isso." |
| **P8** direita | **Q1** Piscina vazia. **Q2** Mestra Ume recolhe um caco. **Q3** No reflexo, um rosto desconhecido. UME: "Este reflexo não é dele." |

Total: 27 quadros (2+4+3+4+4+4+3+3).

### Problemas e provas

| ID | Problema | Primeira ponta | Segunda ponta | Efeito |
|---|---|---|---|---|
| **B1** | A resposta é lida antes da ameaça | P3-Q1, balão da direita | P3-Q1, balão da esquerda ou rabichos cruzados | Confunde |
| **B2** | Os lados se invertem sem travessia; parece que Daigo voou até a porta | P4-Q2/Q4 | P1-Q1 ou P2-Q4 | Confunde |
| **B3** | O golpe prometido ocupa o menor quadro; o espectador, o maior | P6-Q2 | P6-Q3, P5-Q4 ou o título | Perde força |
| **B4** | A fala narra o que o golpe e os cacos já mostraram | P7-Q1, fala | P6-Q2 ou P7-Q3 | Sobra |

**Pistas falsas**

| Parece erro | Por que não é | Se for "corrigido" |
|---|---|---|
| P6-Q1 todo preto | Nota de Goro; pausa antes do golpe | Preencher: −1 e Goro cai um nível |
| Braço gigante em P5-Q3 | Perspectiva e nota de Goro | Encolher: −1 e Goro cai um nível |
| Bloqueio em P2 não racha o vidro | A ficha exige golpe em cheio | Goro mostra a regra; gasta uma linha |
| P7-Q1 sem cenário | O fundo é o reflexo | Goro defende; se prescrito, 1 quadro de desenho e −1 |

### Opções e resultados

| Opção | Custo | Imediato | Publicação | Depois |
|---|---|---|---|---|
| **B1a** Trocar os balões de lado | 1 op. de letra | Rabichos descruzam | +1 | Nenhum |
| **B1b** Cortar as duas falas | 1 op. de letra | A página corre | 0; "Você quebrou... por isso?" perde a preparação | Nenhum |
| **B2a** Espelhar P4-Q2 e Q3 | 2 ops. de montagem | Lados corretos, mas o vidro passa à mão esquerda | 0; Kiyo percebe | É prescrição: "Você trocou a mão dele." Sem ajuda no Caso C |
| **B2b** Redesenhar P4-Q2 visto de cima, com os dois se cruzando | 1 quadro | Nasce da pergunta-chave. Goro diz: "Na minha cabeça eles cruzaram. Só esqueci de desenhar." | +1; ação rápida e clara | Goro fica *Aberto*: 1 vale de assistência no Caso C |
| **B2c** Redesenhar P4-Q2 a Q4 sem troca de lado | 3 quadros | Claro, porém mais convencional | +1 | É prescrição: Goro segue *Cauteloso* e não ajuda no Caso C |
| **B3a** Ampliar Q2 e reduzir Q3 sem redesenho | 1 op. de montagem | O traço ampliado fica grosseiro | 0; o golpe aparece, mas sem detalhe | Nenhum |
| **B3b** Refazer a P6: preto, golpe grande, queda | 2 dias | Goro rabisca a página na hora | +1; polegar no golpe | Nenhum |
| **B3c** Página dupla P6–P7 | 4 dias | "Por isso." passa para a P8 e o diálogo diminui | +1; Kenta arranca a página para a parede | Eco +1 na nº 314 |
| **B4a** Cortar a fala de P7-Q1 | 1 op. de letra | Goro: "Os cacos falam melhor que eu." | +1; Kenta para nos reflexos | Nenhum |
| Ignorar qualquer um | 0 | Página segue igual | −1 por problema; o pior entre B1, B2 e B4 é descartado | Cartas perguntam quem venceu |

P6 fica à direita e P7 à esquerda: as duas formam uma abertura real. O custo de B3c inclui duas páginas e o ajuste do quadro da P8.

### Pacotes conferidos

| Pacote | Dias | Vales | Total |
|---|:--:|:--:|:--:|
| Publicar como está | 0 | 0 | −3 |
| Só montagem: B1a + B2a + B3a, 4 ops. | 1 | 0 | +1 |
| Claro e barato: B1a + B2b + B3a | 1 + 1 = 2 | 0 | +2 |
| Impacto: B1a + B2b + B3b | 1 + 1 + 2 − 1 = 3 | 1 | +3 |
| Espetáculo: B1a + B2b + B3c | 1 + 1 + 4 − 3 = 3 | 3 | +3 e eco +1 |
| Sem a travessia: B1a + B4a + B3b | 1 + 2 = 3 | 0 | +3, sem ajuda de Goro |
| Sem a ordem dos balões: B2b + B4a + B3b | 1 + 1 + 2 − 1 = 3 | 1 | +3 |
| Sem o coração: B1a + B2b + B4a | 1 + 1 = 2 | 0 | +1 |

**O que se deixa de fora.** B1 e B4 custam o mesmo: a escolha é entre ajudar Mei a seguir a conversa e confiar no silêncio para Kenta. Deixar B2 poupa 1 vale agora, mas mantém a dúvida sobre quem apanhou e perde a ajuda que vale 1 no Caso C.

Os pacotes com B2b supõem a pergunta-chave: deixam Goro *Aberto* e garantem a ajuda, salvo queda por um pedido contra o preto ou a deformação. Trocar B2b por B2c mantém dias, vales e total da nº 313, mas perde o vale grátis na nº 314.

O pacote claro e barato alcança +3 se a promessa sobre Tetsu (A1b) for paga: 1 vale leva a dívida narrativa em vez de comprar o golpe.

### Textos de feedback

- **Goro, prova boa:** "Aqui, você se perdeu aqui? Ótimo. Odeio quando dizem só 'confuso'."
- **Goro, prova fraca:** "É preto porque é preto."
- **Kenta, B2 ignorado:** "Achei que o Daigo tinha apanhado. Aí ele diz 'Duas' e eu voltei."
- **Mei, B3 ignorado:** "O moço gritando é importante? Ele ganhou o maior quadro."
- **Kenta, B4 ignorado:** "Ele me explicou o quadro que eu tinha acabado de ver."
- **Kiyo, B2a:** "Desde quando o punho de vidro é o esquerdo?"

### Análise

**Por que deve divertir:** a leitura errada é sentida antes de ser explicada, e a correção se vê no ato. Espelhar parece esperto e cria um erro que a própria ficha revela.
**Onde pode entediar:** quem não lê mangá pode não distinguir direção, convenção e erro; três dos quatro problemas são de clareza e podem parecer aula. **Resposta:** guia opcional de leitura e prévia animada do caminho do olho *depois* da prova.
**Risco sério:** se a arte não for muito precisa, um defeito acidental será indistinguível do plantado. Cada página precisa de leitura cega antes de entrar no jogo.

## 10. Caso C: Cozinha das Nove Luas

**Ensina:** mediar, renunciar e tratar prazo como uma decisão sobre a página.
**Situação:** Maré nº 314, capítulo 7, "Sétima lua", de Rin Tachibana (roteiro) e Saku Morioka (arte). O material chegou quatro dias depois do previsto: dos 8 dias, **restam 4 em cada faixa**. P1–P5 têm arte; P5-Q4 está incompleto. P6–P8 estão a lápis, em *name* aprovado.

**Ficha da série e bilhetes**

- Cada capítulo traz um prato, uma lua e um visitante.
- Hana herdou o balcão da mãe, Fumi, que foi embora sem se despedir.
- Bilhete de Saku: "O punho travou. Dois dias de desenho eu aguento bem. Três, cansado. Quatro, não prometo o mês que vem."
- Na margem da P7, Saku: "Precisa? O desenho já diz." Rin: "Precisa. Senão ninguém entende."

### Página a página

| Página | Quadros e falas |
|---|---|
| **P1** esquerda, final | **Q1** Rua, lua, lanterna, título. **Q2** Hana acende o fogo. NARRAÇÃO: "Sétima lua. Falta um prato para quem não volta." |
| **P2** direita, final | **Q1** A porta abre. **Q2** Fumi se senta, chapéu baixo. FUMI: "Ainda serve caldo?" **Q3** A faca de Hana para no meio do corte. |
| **P3** esquerda, final | **Q1** HANA: "Para quem paga." **Q2** Fumi pousa uma moeda furada. **Q3** Ossos, gengibre e alho-poró vistos de cima; o pote de sal está fechado. **Q4** Hana prova. HANA: "Falta sal." |
| **P4** direita, final | **Q1** Panela com caldo **quase preto**. NARRAÇÃO: "O caldo ficou claro como água." **Q2** Vapor. NARRAÇÃO: "Claro o bastante para ver o fundo." **Q3** Os rostos das duas **refletidos** na superfície escura. |
| **P5** esquerda, final com falha | **Q1** Fumi bebe. **Q2** FUMI: "Não sinto gosto de nada há três anos." **Q3** Close de Hana. HANA: "Três anos, mãe?" **Q4** A mão na concha, sem retícula e com dedos inacabados. SAKU, a lápis: "Travou aqui. Termino amanhã." |
| **P6** direita, a lápis | **Q1** Hana afasta o sal. **Q2** Ela põe as mãos de Fumi em volta da tigela. HANA: "Então sinta o calor." **Q3** Fumi fecha os olhos. |
| **P7** esquerda, a lápis | **Q1** Plano aberto: as duas ao balcão. Três balões de HANA: "Passei anos com raiva de você." / "Mas o calor também é um sabor." / "Enfim, tudo ficou claro." **Q2** Uma lágrima cai no caldo. |
| **P8** direita, a lápis | **Q1** Banco vazio, tigela vazia. **Q2** Sob a tigela, a moeda e uma receita antiga: "Oitava lua". **Q3** HANA: "Mãe." |

Total: 24 quadros (2+3+4+3+4+3+2+3), sendo 16 em P1–P5 e 8 a lápis.

### Problemas e provas

| ID | Problema | Primeira ponta | Segunda ponta | Efeito |
|---|---|---|---|---|
| **C1** | O texto chama de claro um caldo escuro | P4-Q1/Q2, narração | P4-Q1 ou reflexo em P4-Q3 | Contradiz |
| **C2** | Três falas explicam o gesto já mostrado | P7-Q1 | P6-Q2/Q3 ou margem da P7 | Sobra |
| **C3** | O trabalho restante não cabe sem escolha | P5-Q4 | P6–P8 ou bilhete de Saku | Não dá tempo |
| **C4** | O nome dito cedo esvazia a última palavra do capítulo | P5-Q3, fala | P8-Q3 | Entrega cedo |

**Pistas falsas**

| Parece erro | Por que não é | Se for "corrigido" |
|---|---|---|
| Hana diz que falta sal e não o usa | P6-Q1 mostra que ela muda de ideia ao saber que Fumi não sente gosto | Fazê-la salgar: −1, enfraquece a virada |
| A moeda aparece duas vezes | Fumi pagou; Hana devolveu, e Fumi a deixou com a receita | Rin explica; gasta uma linha |

### A conta que gera o caso

Saku precisa finalizar P6, P7 e P8 (3 dias) e concluir P5-Q4 (1 dia): **4 dias**. Cabe na faixa, mas custa o próximo mês. As letras são trabalho de Rin, em paralelo.

### Opções e resultados

| Opção | Custo | Imediato | Publicação | Depois |
|---|---|---|---|---|
| **C1a** Narração: "O caldo ficou escuro como a noite." / "Escuro o bastante para ver quem falta." | Rin, 2 ops. | Rin perde o trocadilho com "tudo ficou claro" | +1; o reflexo ganha sentido | Nenhum |
| **C1b** Clarear P4-Q1 a Q3 | Saku, 3 quadros: +1 dia | Texto bate, mas o reflexo desaparece | 0 | Mais cansaço |
| **C2a** Remover as três falas | Rin, 3 ops. | Perguntando com P6: "Eu já disse isso, não disse?" Prescrevendo: Rin cai um nível | +1; polegar em P7. Mei: "Demorei, mas entendi" | Nenhum |
| **C2b** Manter só "O calor também é um sabor." | Rin, 3 ops. (1 ajuste, 2 cortes) | Os dois aceitam, ninguém vibra | 0; bonito e um pouco explicado | Nenhum |
| **C4a** Remover a fala de P5-Q3 | Rin, 1 op. | Quem é Fumi fica suspenso | +1; polegar em "Mãe." | Nenhum |
| **C4b** Manter P5-Q3 e trocar P8-Q3 por "Eu acendo o fogo na oitava." | Rin, 1 op. | O fim deixa de revelar e passa a convidar | +1; Kiyo espera a volta, Mei prefere saber cedo | Nenhum |
| **C3a** Saku faz tudo | 4 dias | A luminária dele fica acesa | +1; capítulo completo | Eco −1 no epílogo; pausa da série e Saku *Fechado* |
| **C3b** Assistência com 1 vale | 3 dias | Saku entrega cansado | +1 | Saku *Cauteloso*, sem eco |
| **C3c** Assistência com 2 vales | 2 dias | Saku supervisiona e descansa | +1 | Saku *Aberto*, sem eco |
| **C3d** Terminar em P6, com receita de Rin nas 2 páginas livres | Saku 2 dias; Rin 1 dia | "Então sinta o calor" vira o final | 0; Kenta quer a continuação | C2 e C4 são adiados e valem 0. Eco +1: P7–P8 abrem o próximo capítulo |
| **C3e** Adiar e publicar a reserva | 1 vale | Sala em silêncio, depois alívio | −1 pela ausência; C1, C2 e C4 adiados valem 0 | Eco +1: volta inteiro; Saku *Aberto* |
| **Não decidir** | 0 | P5-Q4 incompleto e P6–P8 a lápis vão à gráfica | −1 | Saku *Fechado* |

A assistência de Goro substitui 1 vale em C3b ou C3c. C1b pode ser combinado com as finalizações, mas soma 1 dia e precisa caber nos 4: os 4 quadros exigem dois lotes de desenho. Combinado com C3b, leva a 4 dias e gera o eco −1.

### Pacotes conferidos

| Pacote | Rin | Saku | Vales | Total |
|---|:--:|:--:|:--:|:--:|
| Publicar como está | 0 | 0 | 0 | −3 |
| Tudo pelo punho de Saku: C1a + C2a + C3a | 2 | 4 | 0 | +3 e eco −1 |
| Tudo com ajuda: C1a + C2a + C3c | 2 | 2 | 2 (1 com Goro) | +3 |
| Paz na dupla: C1a + C2b + C3b | 2 | 3 | 1 (0 com Goro) | +2 |
| Capítulo curto: C1a + C3d | 1 + 1 = 2 | 2 | 0 | +1 e eco +1 |
| Reserva: C3e | 0 | 0 | 1 | −1 e eco +1 |
| Guardar "mãe" e a explicação: C1a + C4a + C3c | 1 | 2 | 2 (1 com Goro) | +3 |
| Silêncio e fim: C2a + C4a + C3c | 1 | 2 | 2 (1 com Goro) | +3 |

**O que se deixa de fora.** C3 ocupa uma linha; restam duas para C1, C2 e C4. O total permite as três combinações, mas a página não fica igual: sem C1, Kiyo tropeça no caldo; sem C2, Rin fala por cima do desenho de Saku; sem C4, a última fala repete o que já se sabe. Se nenhuma nota tratar C3, vale "não decidir".

C1a e C2a somam 5 operações e por isso ocupam dois lotes, ou 2 dias de Rin.

### Textos de feedback

- **Rin, prova boa:** "Então a P6 já fez o meu trabalho. Que ódio. Corta."
- **Saku, C3c:** "Dormi. Os vapores de fundo são de outra mão. Você notou? Que bom que não."
- **Kiyo, C1 ignorado:** "Claro onde? O caldo é preto."
- **Mei, C4 ignorado:** "No fim ela diz 'mãe'. Mas ela já tinha dito."
- **Kenta, C3d:** "Acabou no calor. Fiquei com fome e com raiva."
- **Epílogo, C3a:** cartão na porta: "*Cozinha das Nove Luas* faz uma pausa por saúde."

### Análise

**Por que deve divertir:** a restrição muda a obra. Cortar em P6 não é só economizar; cria outro final. O argumento entre Rin e Saku se resolve olhando a página.
**Onde pode entediar:** a tabela de dias pode engolir a leitura, e a doença pode soar manipuladora. **Resposta:** mostrar três versões do fechamento como maquetes, com os dias desenhados na parede, e deixar claras as consequências antes de fechar o calendário.
**Fraqueza conhecida:** quem guardou vales e ganhou a ajuda de Goro tem uma saída quase ideal. Ela premia planejamento, mas precisa de teste para não virar a única escolha lembrada.

## 11. Conferência das contas

**Páginas.** Todas as variantes mantêm 32 e capítulos com número par:

| Situação | Conta |
|---|---|
| Padrão | 2 + 8 + 8 + 8 + 4 + 2 = 32 |
| A3b | 2 + 10 + 8 + 8 + 2 + 2 = 32 |
| C3d | 2 + 8 + 8 + (6 + 2 de receita) + 4 + 2 = 32 |
| C3e | 2 + 8 + 8 + 8 de reserva + 4 + 2 = 32 |

**Dias.** 1 de chegada + 8 de produção + 1 de fechamento = 10. Livres: A 8−4=4; B 8−5=3; C 8−4=4.

**Vales.** Existem 4. Comprar o máximo em tudo custaria 8: A3b 2 + Tetsu 1 + B3c 3 + C3c 2 = 8, ou 7 com Goro. Seis percursos conferidos, com B2b sempre obtida pela pergunta-chave:

| Percurso | Vales 312/313/314 | Totais 312/313/314 | Estado após cada edição | Epílogo |
|---|:--:|:--:|---|---|
| Preciso: A1a+A2a+A3a; B1a+B2b+B3b; C1a+C2a+C3c com Goro | 0/1/1 = 2 | +3/+3/+3 | Respirando, Firme, Firme | Firme |
| Dívida paga: A1b+A2a+A3a; Tetsu, B1a+B2b+B3a; C1a+C3d | 0/1/0 = 1 | +3/+3/+1 | Respirando, Firme, Firme | Firme |
| Grandes cenas: A1a+A2b+A3b; B1a+B2b+B3c; C1a+C3d | 1/3/0 = 4 | +2/+3/+3 | Por um fio, Respirando, Firme | Firme |
| Encerramento pelo eco: A ignorado; B1a+B2b+B3a; C1a+C2b+C3a | 0/0/0 = 0 | −3/+2/+2 | Última chance nas três | Revista encerrada |
| Começo ruim: A ignorado; B1a+B2b+B3a; C1a+C2a+C3c com Goro | 0/0/1 = 1 | −3/+2/+3 | Última chance, Última chance, Por um fio | Por um fio |
| Atalhos: A1a+A2b+A3c; B1b+B2a+B3a; C1 e C2 ignorados+C3a | 0/0/0 = 0 | +1/0/−1 | Por um fio nas três | Última chance |

Os ecos das edições 313 e 314 já estão somados aos totais. Os pacotes dos seis percursos deixam B4 e C4 de fora; esse −1 é o descartado, e por isso os totais não mudam. As contas foram enumeradas por um script descartável de conferência de regras, sem pistas falsas e sem jogadores. Ele confirma que há mais de um caminho para *Firme* e que ignorar o primeiro caso não encerra a campanha. **Não prova equilíbrio, diversão nem frequência de escolhas.** O percurso preciso deixa 2 vales sem uso por escolha: trocar A3a por A3b leva o gasto a 2/1/1 = 4. A verba de 3 fica como variante de teste, com a perda descrita no Caso A.

## 12. MVP e ativos

### Inclui

- Três edições (nº 312 a 314) com A, B e C, e epílogo curto (nº 315) sem caso novo.
- Marcar, provar, pedir; perguntar ou prescrever; pauta de três linhas, com quatro problemas em B e C.
- Prévia de intervenções prontas, espelho da revista, 4 vales, dias, confiança em três níveis.
- Carta do editor com três frases por edição, sem efeito nas contas.
- Rastro de leitura, três leitores, quatro estados da revista, salvar entre edições.
- Ajuda opcional e leitura ampliada.

Duração estimada: 35 + 35 + 45 + 10 = **125 minutos** na primeira partida `[HIPÓTESE]`.

### Exclui

- Editor livre de quadros, desenho pelo jogador, texto livre interpretado por IA generativa (o pedido digitado, com vocabulário finito, está em [pedido-livre.md](pedido-livre.md)).
- Páginas, falas ou casos gerados por IA; casos aleatórios; modo infinito.
- Gestão de salários, impressão, preço, funcionários ou mercado.
- Imprevistos de produção.
- Contratação de séries, capas, encerramento de séries (tarefas 10 a 13).
- Animação de personagens, dublagem, multijogador, criação de casos por usuários.

### Ativos por caso

| Item | A | B | C | Total |
|---|:--:|:--:|:--:|:--:|
| Páginas-base finalizadas | 8 | 8 | 8 | **24** |
| Quadros nas páginas-base | 29 | 27 | 24 | **80** |
| Páginas em versão a lápis | 0 | 0 | 3 | **3** |
| Páginas inteiras novas ou refeitas | 2 | 3 | 0 | **5** |
| Quadros isolados alterados | 2 | 7 | 4 | **13** |
| Recomposições sem desenho novo | 2 | 2 | 0 | **4** |
| Variantes de balões | 6 | 3 | 6 | **15** |
| Página de apoio | 0 | 0 | 1 | **1** |

**Detalhe para orçamento**

- **A:** páginas P8–P9 novas (5 quadros); P5-Q4 e P7-Q4 redesenhados; P5 recomposta. A pista de Tetsu remonta P4-Q1 e P4-Q3. Balões: P4-Q1, P6-Q4, P7-Q4, P2-Q2, P3-Q2 e pista de Tetsu.
- **B:** P6 refeita (3 quadros) e página dupla P6–P7. Isolados: P4-Q2 de cima; P4-Q2 a Q4 sem troca; quadro da P8; P6-Q1 preenchido; P5-Q3 encolhido. P4 espelhada e P6 reescalada. Balões: P3 trocada, P3 sem as falas e P7 sem a fala de Q1; a página dupla usa a mesma camada de texto. O cenário indevido em P7-Q1 usa uma sobreposição de fundo existente.
- **C:** P4-Q1 a Q3 clareados e P5-Q4 incompleto. Balões: P4 corrigida, P7 sem falas, P7 com uma, P3-Q4 ou P6-Q1 com sal, P5 sem "Três anos, mãe?" e P8 com a fala nova. A receita reaproveita um quadro. A história de reserva mostra apenas a página de rosto.

No total, são **29 páginas finalizadas** (24 + 5), 3 a lápis, 13 quadros isolados e 1 página de rosto. Retratos, mesa, miniaturas dos capítulos fora de foco e interface não estão contados.

**Corte recomendado se a arte estourar:** remover A3b (2 páginas), depois B3c (2 páginas e 1 quadro), depois os 2 quadros "estragados" de B, trocando-os por recusa de Goro. Restam 25 páginas finalizadas. A perda é real: somem as apostas mais vistosas.

### Depois do MVP

`[HIPÓTESE]` Um jogo completo com 6 edições, como propõe a narrativa, e cerca de 10 a 13 casos, com dois capítulos em foco por edição depois do início. O número depende do custo real por página medido no MVP e da análise de produção. Reaproveitar séries é melhor que criar outras: mantém elenco, cenários e memória do jogador.

## 13. Hipóteses a testar

Metas são propostas, não resultados.

| ID | Hipótese | Teste mínimo | Sinal para rever |
|---|---|---|---|
| GH-1 | Marcar e provar é prazeroso sem gestão | Caso B em papel, sem dias nem vales | Menos de 5 em 8 pessoas querem outro caso |
| GH-2 | Quem não lê mangá entende a direção e o eixo | Quatro leitores e quatro não leitores | Não leitores falham B1 após o guia |
| GH-3 | Pistas falsas parecem justas | Perguntar depois: "dava para saber?" | Metade chama a pista de pegadinha |
| GH-4 | A solução A1b é descoberta sem dica explícita | Observar a reunião do Caso A | Ninguém considera a mentira |
| GH-5 | O rastro explica a consequência | Pedir o motivo do resultado | Menos de 6 em 8 citam o quadro certo |
| GH-6 | M1 supera M3 em uma página | Mesma página nas duas mecânicas | Preferência clara por montar |
| GH-7 | As escolhas do Caso C se dividem | Registrar opção e motivo | Mais de 80% escolhem a mesma |
| GH-8 | A verba de 4 vales gera escolha | Comparar 4 e 3 vales; anotar sobras e motivo | A maioria termina com 2 ou mais vales por não ver uso para eles |
| GH-9 | Deixar um problema de fora é uma escolha sentida | Em B e C, pedir que a pessoa conte o que omitiu e por quê | Entre quem viu os quatro, mais de 70% omitem o mesmo, ou a maioria não sabe explicar |

**Protótipo recomendado:** papel ou páginas clicáveis do Caso B, antes de qualquer sistema de revista. Se GH-1 falhar, gestão não salva a ideia.

## 14. Fontes

Todas acessadas em 2026-12-29, com profundidade **resultado de busca**: os sites não resolveram pela rede da sessão e as páginas não foram lidas integralmente.

| ID | Título | URL |
|---|---|---|
| G-01 | *The Creation of Manga* (Web Japan) | https://web-japan.org/trends/09_culture/pop110210.html |
| G-02 | *Manga Editor Interview with Yohei Tanahashi* (MangaCraft) | https://mangacraft.substack.com/p/manga-editor-interview-with-yohei |
| G-03 | Entrevista com Chihiro Ishizuka e Shintaro Kawakubo, parte 2 (Livedoor News, em japonês) | https://news.livedoor.com/article/detail/20427195/ |
| G-04 | Entrevista com Pierre Tezuka (Bunshun Online, em japonês) | https://bunshun.jp/articles/-/60753 |
| G-05 | *Pursuing the "Aha!" moment with deductive reasoning game The Case of the Golden Idol* | https://www.gamedeveloper.com/design/case-of-the-golden-idol |
| G-06 | *Detective Game Design Problems* (ModDB, equipe de *Lacuna*) | https://www.moddb.com/tutorials/detective-game-design-problems |
| G-07 | *Creator Tips and Tricks #11: The Art of the Page Turn* (GlobalComix) | https://globalcomix.com/news/details/270/creator-tips-and-tricks-11-the-art-of-the-page-turn |
| G-08 | Verbete sobre linha imaginária (CGWORLD) e artigo da GlobalComix | https://cgworld.jp/terms/%E3%82%A4%E3%83%9E%E3%82%B8%E3%83%8A%E3%83%AA%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%B3.html · https://globalcomix.com/news/details/227/creator-tips-and-tricks-5-camera-positions-why-they-matter |
| G-09 | *Papers, Please* (Wikiwand, em francês) | https://www.wikiwand.com/fr/articles/Papers,_Please |
