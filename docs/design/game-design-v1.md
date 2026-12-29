# Game design preliminar: Red Pen

> **Versão antiga, substituída em 2026-12-29** pelo [documento de design atual](game-design.md). Fica aqui porque outros relatórios citam as suas seções.

> Documento de proposta (Agente 3). Nomes seguem [canon.md](canon.md) e o elenco de [narrative.md](narrative.md); são provisórios. Nada aqui foi testado com jogadores.
> Rótulos: `[FATO]` tem fonte (IDs `G-xx`, na [seção 14](#14-fontes)); `[INFERÊNCIA]` é dedução; `[HIPÓTESE]` precisa de teste. As regras e os números do jogo são decisões de design propostas, não descrições do mercado editorial.

**Em uma frase:** o jogador lê páginas de mangá, marca onde a leitura falha, prova isso com outro ponto da própria obra e pede ao autor uma intervenção. Depois vê, na revista impressa, o que os leitores sentiram naquele quadro.

## Índice

1. [Fantasia e pilares](#1-fantasia-e-pilares)
2. [Verbo central e alternativas comparadas](#2-verbo-central-e-alternativas-comparadas)
3. [Gameplay em três escalas](#3-gameplay-em-três-escalas)
4. [Tipos de tarefa editorial](#4-tipos-de-tarefa-editorial)
5. [Qualidade e consequências sem planilha](#5-qualidade-e-consequências-sem-planilha)
6. [Autores e prazo](#6-autores-e-prazo)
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
| **Editar é escolher** | Três notas por reunião e dias contados | Corrigir tudo sempre |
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
2. **Provar.** Puxa uma linha até um segundo ponto: outro quadro, outro balão ou uma linha da ficha da série. Depois escolhe um cartão com o efeito no leitor.
3. **Pedir.** O autor responde à prova. Só então o jogador escolhe o que mudar, em um cartão ou por escrito.

**Toda nota exige duas pontas e um cartão.** Uma marca solitária não entra na pauta nem abre soluções. A ordem das pontas não importa.

A **pauta tem três linhas** e não diz quantos problemas existem. O Caso A tem três. O Caso B tem quatro, em três dias, e obriga a deixar algo de fora. No Caso C as três notas cabem; o conflito está no **fechamento**, decisão obrigatória fora da pauta.

#### O que vale como prova

| Situação | Definição | Resposta |
|---|---|---|
| **Incompleta** | Falta uma ponta ou o cartão | Não entra na pauta; aviso de forma |
| **Fraca** | O par de pontas não está na tabela do caso | "Essas duas coisas não se tocam." Gasta a linha e **não abre soluções** |
| **Fora de foco** | O par está certo, mas o cartão não é aceito | "Vejo as duas. Mas o que isso faz com quem lê?" A nota volta à mesa, se a volta gratuita ainda não foi usada; senão, gasta a linha |
| **Completa** | Par e cartão estão na tabela | O autor reconhece o problema e propõe saídas |

Cada reunião tem **uma volta gratuita**, para nota fraca ou fora de foco. As tabelas dos casos aceitam mais de um par e mais de um cartão. O julgamento só ocorre na reunião; a tela de anotação avisa apenas o que está incompleto.

São seis cartões: *contradiz*, *confunde*, *entrega cedo*, *não convence*, *perde força* e *sobra*. O Caso A usa quatro (*contradiz*, *entrega cedo*, *não convence*, *perde força*); os outros dois entram no Caso B. *Não dá tempo* saiu, porque prazo não é efeito no leitor.

#### Ouvir ou impor

A prova é igual nas duas posturas. Só muda **quem escolhe a solução**:

- **Ouvir:** o autor propõe uma ou duas saídas, segundo o próprio gosto. Aceitar não custa confiança.
- **Impor:** o jogador escolhe uma saída que o autor não propôs. Ele cumpre, e a confiança **sempre cai um nível**. Vale quando a proposta do autor é fraca, não cabe nos dias ou protege demais a obra. Também permite "corrigir" o que ele acabou de defender, e estragar a página.

Em nenhuma postura a página muda sem ciência do autor.

**Exemplo:** o jogador liga "Nove e dez. Foi a essa hora que a luz morreu" (P1-Q2) ao farol aceso "às nove e meia" (P4-Q1) e escolhe *contradiz*. A pergunta que aparece é neutra: "O que aconteceu às nove e meia?" Ibuki responde: "São vinte minutos. A Shiho não reparou. Eu também não." Só depois surgem as saídas. Nenhum texto anterior sugere que Tetsu mentiu.

#### Pedir por escrito

O bloco de recados fica aberto desde a resposta do autor, **antes de as saídas aparecerem**. Quem escreve "o Tetsu mentiu" mostra que chegou lá sozinho. O funcionamento está em [pedido-livre.md](pedido-livre.md); aqui valem estas ligações:

| O texto corresponde a | Resultado |
|---|---|
| Saída prevista que o autor proporia | Igual a ouvir: mesmos custo, valor e confiança |
| Saída prevista que ele não proporia | Aviso de que é imposição, antes de confirmar |
| Ideia reconhecida, mas fora do caso, como um kaiju | O autor dá sua opinião. Se aceitar, faz só o esboço, que não é publicado, não custa quadro nem gera carta (D-11). O problema continua sem solução |
| Nada reconhecido | O autor pede para explicar e mostra os cartões, sem gastar a linha |

O pedido livre não dá ponto por si. Pontua apenas quando coincide com uma solução prevista para o problema provado. O jogador sempre confirma o que o jogo entendeu. Digitar nunca é obrigatório.

**Por que exigir prova.** `[FATO]` Os criadores de *The Case of the Golden Idol* relatam que avaliar o quebra-cabeça inteiro só como certo ou errado frustrava, que entradas limitadas facilitavam a força bruta, e que o aviso de "dois ou menos erros" ajudou, mas deixou o jogo mais fácil e curto (G-05). `[FATO]` A equipe de *Lacuna* usou um espaço grande de combinações e consequências posteriores em vez de fim de jogo imediato (G-06). `[INFERÊNCIA]` Duas pontas, um cartão e uma pauta curta devem desencorajar o chute sem punição severa.

**Quando um pedido fica definitivo.** O jogador pode trocar a saída de uma nota já aceita até **fechar o calendário**. Não pode criar notas novas depois da reunião. Ao fechar, a confiança se move e os pedidos travam; na assinatura só se escolhe a carta.

**Resposta ao jogador.** O autor diz se *enxerga a relação*, não se a solução é ótima. A qualidade da solução só aparece na revista.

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

### 2.3 De onde vem a renúncia

| Solução | Efeito | Decisão |
|---|---|---|
| Vales de verba | Mais uma moeda; o melhor total custava 1 de 4 | **Retirada do MVP** |
| Descartar o pior de quatro problemas | A omissão deixava de pesar | **Retirada** |
| Quatro problemas, três linhas e três dias no Caso B | Clareza, impacto e confiança não cabem juntos | **Adotada** |
| Promessa anterior ocupa uma linha da pauta | O passado disputa espaço com o presente | **Adotada** |

## 3. Gameplay em três escalas

### 30 segundos

O jogador vira a página e algo soa errado. Volta duas páginas, compara os quadros, marca um, puxa a linha até o outro e escolhe *contradiz*. O lápis range e a nota ocupa uma linha da pauta. A satisfação esperada é "eu sabia que tinha lido outra coisa". `[HIPÓTESE]`

### 10 minutos

1. **Leitura limpa (2 min):** o capítulo em página dupla. A única ação é dobrar o canto de uma folha para lembrar o lugar; não há marca, cartão nem pauta. A primeira impressão importa.
2. **Releitura com lápis (4 min):** marcas, comparações e consulta à ficha da série.
3. **Pauta (1 min):** três linhas; em B, o que fica de fora?
4. **Reunião (2 min):** o autor responde à prova; o jogador ouve, impõe ou escreve.
5. **Prévia (1 min):** a página revisada e os dias ocupados na parede.

### Ciclo de uma edição (15 a 45 min, `[HIPÓTESE]`)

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

A frase **não altera valor, eco, confiança nem estado**, e a interface diz isso. Ela aparece na revista impressa e, no epílogo, as três escolhidas ficam lado a lado na estante. São 9 frases no MVP, de até 25 palavras. Nenhuma promete algo que o jogador possa ter descumprido nas páginas.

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

**Estado da revista.** A luminária da redação e uma frase da diretoria mostram cinco estados: *Última chance*, *Por um fio*, *Respirando*, *Firme* e *Maré alta*.

### O que o jogo calcula

**Todos os problemas contam**, inclusive os que ficaram fora da pauta: três em A, quatro em B, e três mais o fechamento em C.

| Tratamento | Valor |
|---|:--:|
| Resolvido na página | +1 |
| Atenuado, ou trocado por uma perda equivalente | 0 |
| Ignorado | −1 |
| B3 ignorado: a promessa que dá título ao capítulo | −2 |
| Pedido que estraga algo que funcionava | −1 adicional |

A soma, mais os **ecos**, move o estado da revista:

| Total da edição | Efeito |
|---|---|
| +2 ou mais | Sobe um estado |
| −1 a +1 | Mantém |
| −2 ou menos | Desce um estado |

O MVP começa em *Por um fio*. Dois bons números levam a *Firme*, não ao teto: a nº 314 ainda pode subir a *Maré alta* ou perder terreno. No epílogo, o eco de C3 move até um estado.

**A revista pode acabar.** Cair abaixo de *Última chance* encerra a *Maré*, em uma edição ou pelo eco do epílogo. Se o fechamento escolhido em C pode causar isso, o jogo avisa antes de fechar o calendário: "Sem a *Cozinha* no mês que vem, não há mês que vem."

O jogador não vê os valores. Vê a causa: "Voltei da página 4 para a 1 e a hora não bate." **Teste de aceite proposto:** ao fim da edição, o jogador consegue explicar por que o estado mudou, citando um quadro.

## 6. Autores e prazo

### Prazo

| Trabalho | Dias |
|---|:--:|
| Lote de letra e montagem: até 4 operações (balão, corte, ampliação, espelhamento) | 1 |
| Lote de desenho: até 3 quadros | 1 |
| Página refeita, do *name* à arte final | 2 |
| Finalizar página cujo *name* já está aprovado | 1 |

Trabalhos do mesmo autor são sequenciais. Uma dupla tem duas faixas paralelas. Pedir bem inclui agrupar mudanças do mesmo tipo.

**Papel dos dias em cada caso.** Em A, ensinam a agrupar e não pressionam. Em B, impedem que travessia, golpe e todos os ajustes de letra caibam juntos. Em C, representam o corpo de Saku. Não há verba nem vales no MVP.

### Confiança

Três níveis: **Aberto**, **Cauteloso**, **Fechado**. O jogador percebe pela postura do autor, pela letra dos bilhetes e pelo que ele conta.

| Autor | Estado inicial | Ponto de honra | O que ajuda |
|---|---|---|---|
| Ibuki Natsume | Cauteloso | Lacunas e silêncios | Perguntar sobre intenção |
| Goro Asakawa | Cauteloso | Preto chapado e deformação | Mostrar onde o olho se perde |
| Rin Tachibana | Aberto | Cada palavra | Provar que a imagem já disse |
| Saku Morioka | Aberto | Admitir cansaço em público | Reconhecer o esforço antes do pedido |

**O que move a confiança:**

1. Aceitar a proposta do autor na **questão-chave** sobe um nível, até *Aberto*.
2. **Impor sempre desce um nível** por pedido. O ponto de honra muda a fala, não o tamanho da queda.
3. Romper uma promessa desce um: em 313, deixar Tetsu sem resposta.
4. Esgotar o autor desce: três dias de desenho levam Saku a *Cauteloso*; quatro, a *Fechado*.

As outras notas mantêm o nível. O efeito é somado ao fechar o calendário, com piso em *Fechado* e teto em *Aberto*. Quem termina *Fechado* se despede no epílogo sem combinar o mês seguinte.

| Autor | Pergunta neutra da questão-chave | Resposta antes das saídas | Proposta que sobe a confiança |
|---|---|---|---|
| Ibuki | A1: "O que aconteceu às nove e meia?" | "São vinte minutos. A Shiho não reparou. Eu também não." | A1b |
| Goro | B2: "Onde cada um está nesta página?" | "Na minha cabeça eles cruzaram. Só esqueci de desenhar." | B2b |
| Rin | C2: "O que a página 7 precisa dizer?" | "Que ela perdoou. Ou a página 6 já disse?" | C2a ou C2b; já começa *Aberta* |

No fechamento de C, a pergunta a Saku é "Como está o punho?".

**Ajuda de Goro.** Se ele termina *Aberto*, empresta Nao Shirakawa ao Caso C e poupa **dois dias** a Saku. É a única forma de publicar o capítulo inteiro sem esgotá-lo. Basta uma imposição no Caso B para perdê-la.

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

**Rejogabilidade.** Vem de soluções alternativas, posturas, renúncias e ecos. Uma segunda partida rende menos descoberta, porque os problemas já são conhecidos. `[HIPÓTESE]` Bastam duas partidas para ver os contrastes principais; o jogo não deve ser vendido como infinito.

## 8. Caso A: O Farol de Sal

**Ensina:** provar, distinguir mistério de erro, proteger uma surpresa.
**Situação:** Maré nº 312, capítulo 4, "A lanterna apagada", de Ibuki Natsume. Oito páginas com arte final. Dos 8 dias de produção, 4 são do *name* do capítulo 5: **restam 4 dias**, mais do que o caso exige.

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
| **P3** esquerda | **Q1** Tetsu mostra as mãos vazias. TETSU: "A porta estava aberta." **Q2** SHIHO: "Só existe uma chave. Meu avô dormia com ela no pescoço." **Q3** Prateleira: lata de óleo e um lenço bordado com uma onda grande. **Q4** Tetsu olha para a prateleira. SHIHO: "O que você viu naquela noite?" |
| **P4** direita, lembrança | **Q1** Cais sob chuva. TETSU: "Eu estava no cais às nove e meia." **Q2** O feixe do farol **aceso** corta o mar. TETSU: "Vi o feixe bater na água." **Q3** Escuridão. TETSU: "Aí ele apagou." **Q4** Um barco se parte nas pedras. No casco: *ANDORINHA*. |
| **P5** esquerda | **Q1** De volta à sala. TETSU: "Alguém desceu a escada correndo." **Q2** SHIHO: "Homem ou mulher?" **Q3** TETSU: "Usava um lenço. Com uma onda." **Q4** À porta, o **rosto nítido** da Sra. Oku, da agência postal. |
| **P6** direita | **Q1** Quadro grande: Oku, cabeça descoberta, olha para a prateleira. OKU: "Vim buscar o meu lenço." **Q2** SHIHO: "Sra. Oku..." **Q3** OKU: "Apaguei a luz para o Genzo descer. Vinte anos, e ele nunca desceu." **Q4** SHIHO: "Então o Tetsu disse a verdade." |
| **P7** esquerda | **Q1** OKU: "Eu não sabia que havia um barco." **Q2** Oku entrega a chave. OKU: "Ele me deu naquela tarde." **Q3** A mão de Shiho fecha sobre a chave. **Q4** Shiho sorri. SHIHO: "Eu perdoo a senhora." |
| **P8** direita | **Q1** As duas acendem a lâmpada. **Q2** O feixe cruza as pedras. **Q3** Uma luva sobre a rocha. SHIHO: "A luva do meu avô. A da mão esquerda." |

Total: 29 quadros (2+4+4+4+4+4+4+3).

### Problemas e provas

| ID | Problema | Uma ponta | Outra ponta | Cartões aceitos |
|---|---|---|---|---|
| **A1** | O farol brilha vinte minutos depois de ter apagado, e Shiho valida o relato | P4-Q1 ou Q2 | P1-Q2, ficha cap. 2 ou P6-Q4 | *Contradiz*, *não convence* |
| **A2** | Oku aparece antes da virada feita para revelá-la | P5-Q4 | P6-Q1 ou P5-Q3 | *Entrega cedo*, *perde força* |
| **A3** | Shiho perdoa num quadro a mulher ligada ao sumiço do irmão | P7-Q4 | P4-Q4, P7-Q1 ou ficha cap. 1 | *Não convence*, *contradiz* |

**Pistas falsas**

| Parece erro | Por que não é | O que acontece |
|---|---|---|
| Sal dentro da lente, janelas fechadas | Pergunta central, com resposta prevista | P2-Q1 com P2-Q2: Natsume defende. Impor uma explicação: −1, o mistério murcha |
| Oku tem a chave "única" | P7-Q2 explica | P3-Q2 com P7-Q2: Natsume aponta a resposta. Impor o corte de P3-Q2: −1 |
| Luva esquerda na rocha | Confere com a ficha | Prova fraca: gasta uma linha, sem dano |

Nos três casos, os pares citados nas pistas falsas são reconhecidos com qualquer cartão. O autor defende a página e a linha é gasta. Só então aparece a opção de impor a "correção".

### Opções e resultados

| Opção | Custo | Imediato | Publicação | Depois |
|---|---|---|---|---|
| **A1a** "às nove e meia" vira "às nove" | 1 op. de letra | **Proposta.** Natsume agradece, sem entusiasmo; a confiança se mantém | +1; ninguém tropeça | Assunto encerrado |
| **A1b** Tetsu mentiu: P6-Q4 vira "Então o Tetsu mentiu. Às nove e meia não havia luz nenhuma." | 1 op. de letra | **Proposta.** "Então ela tem que desconfiar. Gostei mais dele agora." Confiança sobe | +1; Kiyo cria uma teoria | Promessa na nº 313 |
| **A2a** Redesenhar P5-Q4: só uma mão no batente | 1 quadro | **Imposição.** "Está bem. Mas eu confiava em quem viu o lenço." | +1; canto amassado em P5 | Confiança −1 nível |
| **A2b** Remover P5-Q4 e ampliar P5-Q3 | 1 op. de montagem | **Proposta.** O capítulo aposta no lenço da P3 | 0; Kiyo adora, Mei pergunta de onde Oku saiu | Nenhum |
| **A3a** Shiho não responde: P7-Q4 redesenhado, sem fala e sem sorriso | 1 quadro | **Proposta.** "Posso deixar isso doendo?" | +1; polegar em P7 | Nenhum |
| **A3c** Fala vira "Eu ainda não sei se perdoo." | 1 op. de letra | **Imposição.** O texto hesita, mas Shiho sorri | 0; Kenta nem nota, Kiyo estranha | Confiança −1 nível |
| Ignorar qualquer um | 0 | Página segue igual | −1 por problema | Cartas citam o quadro |

**As saídas de A1.** Depois da resposta, Natsume pergunta: "Acerto a hora ou deixo a Shiho desconfiar?" A tela só mostra as duas nesse momento. Em teste, anota-se **antes da reunião** a explicação que a pessoa dá para os vinte minutos.

**Aviso de A1b.** Antes de confirmar, Natsume diz: "Então alguém vai ter que perguntar por quê. No próximo número." A tira recebe a etiqueta **"Promessa: 1 linha da pauta na nº 313, ou fica sem resposta"**, visível até fechar o calendário.

**A promessa de Tetsu na nº 313.** Se A1b foi publicada, uma prova de meia página do capítulo 5 chega no envelope, antes do Caso B. Ela remonta dois quadros já desenhados: o cais sob chuva (P4-Q1) e a escuridão (P4-Q3), com balões novos.

- SHIHO: "Às nove e meia não havia farol. O que você viu?"
- TETSU: "Uma lanterna, na água. Achei que ninguém acreditaria."

**Cumprir** ocupa uma das três linhas da pauta da nº 313, porque é uma conversa a menos com Goro: a cena sai impressa, Kiyo responde com sua teoria e o eco vale +1. Não gasta dias de Goro. **Deixar sem resposta** vale 0 e desce a confiança de Ibuki um nível; Kiyo pergunta por que ninguém voltou ao assunto. A cena substitui um trecho interno e não muda o número de páginas. O ativo é uma recomposição e uma variante de balões, sem desenho novo.

### Pacotes conferidos

| Pacote | Dias | Total | Ibuki ao fim |
|---|:--:|:--:|---|
| Publicar como está | 0 | −3 | *Cauteloso* |
| Rápido: A1a + A2b + A3c | 1 | +1 | *Fechado* |
| Confiar na autora: A1b + A2b + A3a | 1 + 1 = 2 | +2 | *Aberto* |
| Proteger a virada: A1b + A2a + A3a | 1 + 1 = 2 | +3 | *Cauteloso* |
| Correção: A1a + A2a + A3a | 1 + 1 = 2 | +3 | *Fechado* |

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
**A troca do caso.** Impor A2a dá a melhor virada e custa confiança; aceitar A2b deixa Mei para trás e mantém a autora por perto. As duas sobem o estado. Os dias quase não pesam: é a primeira lição, não um defeito a esconder.
**Fraqueza conhecida:** com um só caso de Ibuki, a confiança tem efeito narrativo, no epílogo e na promessa.

**Fora do MVP:** a conversa em duas páginas novas entre Shiho e Oku (antiga A3b). Sem vales, ela ocuparia os quatro dias e só renderia uma opção pior; cortá-la poupa duas páginas.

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
| **P1** esquerda | **Q1** Piscina vazia usada como arena. Daigo à direita, diante de uma **porta listrada**; Tora à esquerda, diante de uma **escada de grade**. Placas: PORTA e ESCADA. Título. **Q2** Punho direito com uma rachadura. DAIGO: "Uma. Ainda dá." |
| **P2** direita | **Q1** Daigo avança da direita para a esquerda. **Q2** Tora bloqueia. TORA: "É só isso?" **Q3** Chute de Tora; Daigo recua. **Q4** Daigo bate as costas na PORTA. |
| **P3** esquerda | **Q1** Os dois frente a frente. Balão no alto à **direita**, com rabicho longo até Tora: "Então quebre." Balão no alto à **esquerda**, com rabicho até Daigo: "Se eu acertar, minha mão quebra." Os rabichos se cruzam. **Q2** Tora ri. **Q3** DAIGO: "Então olha bem." |
| **P4** direita | **Q1** Daigo corre. **Q2** Sem fundo: Daigo agora à esquerda, Tora à direita. **Q3** Close de um punho no abdômen; não se vê de quem. **Q4** Um corpo de costas bate na PORTA. |
| **P5** esquerda | **Q1** Punho com duas rachaduras. DAIGO: "Duas." **Q2** Tora se levanta. TORA: "Minha vez." **Q3** Tora salta, braço enorme em perspectiva. **Q4** Daigo ergue os olhos. |
| **P6** direita | **Q1** Quadro todo preto. **Q2** **Quadro minúsculo:** o punho acerta e estilhaça. **Q3** **Quadro enorme:** espectador grita "Ele acertou!" **Q4** Tora cai. |
| **P7** esquerda | **Q1** Cacos no ar refletem Daigo, sem cenário. DAIGO: "Acertei. E o punho quebrou." **Q2** Tora no chão. TORA: "Você quebrou... por isso?" **Q3** Daigo sem o punho. DAIGO: "Por isso." |
| **P8** direita | **Q1** Piscina vazia. **Q2** Mestra Ume recolhe um caco. **Q3** No reflexo, um rosto desconhecido. UME: "Este reflexo não é dele." |

Total: 27 quadros (2+4+3+4+4+4+3+3).

### Problemas e provas

| ID | Problema | Uma ponta | Outra ponta | Cartões aceitos |
|---|---|---|---|---|
| **B1** | A resposta é lida antes da ameaça | P3-Q1, balão da direita | P3-Q1, balão da esquerda, ou P3-Q3 | *Confunde*, *entrega cedo* |
| **B2** | Os lados se invertem sem travessia; parece que Daigo voou até a porta | P4-Q2, Q3 ou Q4 | P1-Q1, P2-Q4 ou P5-Q1 | *Confunde*, *contradiz* |
| **B3** | O golpe prometido ocupa o menor quadro; o espectador, o maior | P6-Q2 | P6-Q3, P5-Q4 ou o título em P1-Q1 | *Perde força*, *confunde* |
| **B4** | A fala narra o que o golpe e os cacos já mostraram | P7-Q1, fala | P7-Q1, desenho, P6-Q2 ou P7-Q3 | *Sobra*, *perde força* |

**Pistas falsas**

| Parece erro | Por que não é | Se for "corrigido" |
|---|---|---|
| P6-Q1 todo preto | Nota de Goro; pausa antes do golpe | Goro defende. Impor o preenchimento: −1 e confiança −1 nível |
| Braço gigante em P5-Q3 | Perspectiva e nota de Goro | Goro defende. Impor a redução: −1 e confiança −1 nível |
| Bloqueio em P2 não racha o vidro | A ficha exige golpe em cheio | Prova fraca; gasta uma linha |
| P7-Q1 sem cenário | O fundo é o reflexo | Goro defende. Impor um fundo: 1 quadro, −1 e confiança −1 nível |

### Opções e resultados

| Opção | Custo | Imediato | Publicação | Depois |
|---|---|---|---|---|
| **B1a** Trocar os balões de lado | 1 op. de letra | **Proposta.** Rabichos descruzam | +1 | Nenhum |
| **B1b** Cortar as duas falas | 1 op. de letra | **Imposição.** A página corre | 0; "Você quebrou... por isso?" perde a preparação | Confiança −1 nível |
| **B2a** Espelhar P4-Q2 e Q3 | 2 ops. de montagem | **Imposição.** "Você trocou a mão dele." | 0; os lados fecham, mas o vidro passa à esquerda | Confiança −1 nível |
| **B2b** Redesenhar P4-Q2 visto de cima, com os dois se cruzando | 1 quadro | **Proposta** da questão-chave | +1; ação rápida e clara | Confiança sobe; *Aberto*, Goro ajuda em C |
| **B2c** Redesenhar P4-Q2 a Q4 sem troca de lado | 3 quadros | **Imposição.** Claro, porém mais convencional | +1 | Confiança −1 nível |
| **B3a** Ampliar Q2 e reduzir Q3 sem redesenho | 1 op. de montagem | **Imposição.** "Ampliado, meu traço parece carvão." | 0; o golpe aparece, mas grosseiro | Confiança −1 nível |
| **B3b** Refazer a P6: preto, golpe grande, queda | 2 dias | **Proposta.** Goro rabisca a página na hora | +1; polegar no golpe | Nenhum |
| **B4a** Cortar a fala de P7-Q1 | 1 op. de letra | **Proposta.** "Os cacos falam melhor que eu." | +1; Kenta para nos reflexos | Nenhum |
| Ignorar | 0 | Página segue igual | −1 cada; **−2 em B3** | Cartas perguntam quem venceu |

### Pacotes conferidos

| Pacote | Dias | Total | Goro ao fim |
|---|:--:|:--:|---|
| Publicar como está | 0 | −5 | *Cauteloso* |
| **O golpe:** B1a + B4a + B3b, sem B2 | 1 + 2 = 3 | +2, sobe | *Cauteloso*, sem ajuda |
| **A travessia:** B1a + B2b + B4a, sem B3 | 1 + 1 = 2 | +1, mantém | *Aberto*, ajuda em C |
| **Os dois grandes:** B2b + B3b, sem B1 e B4 | 1 + 2 = 3 | 0, mantém | *Aberto*, ajuda em C |
| **Os dois grandes e Tetsu:** o anterior mais a promessa | 3 | +1, mantém | *Aberto*, ajuda em C |
| Travessia e ampliação: B1a + B2b + B3a | 1 + 1 = 2 | +1, mantém | *Cauteloso*, sem ajuda |
| Só montagem: B1a + B2a + B3a | 1 | 0, mantém | *Fechado* |

**A troca do caso.** B2b e B3b já ocupam os três dias, então nenhum ajuste de letra cabe com eles. Só o pacote do golpe sobe a revista, e ele deixa no ar quem apanhou. Conservar a ajuda de Goro impede a subida agora, mas permite publicar o Caso C inteiro. Nenhum percurso obtém os dois. Quem cumpre a promessa de Tetsu também não sobe nesta edição.

**Fora do MVP:** a página dupla P6–P7 (antiga B3c), que exige quatro dias.

### Textos de feedback

- **Goro, prova boa:** "Aqui, você se perdeu aqui? Ótimo. Odeio quando dizem só 'confuso'."
- **Goro, prova fraca:** "É preto porque é preto."
- **Kenta, B2 ignorado:** "Achei que o Daigo tinha apanhado. Aí ele diz 'Duas' e eu voltei."
- **Mei, B3 ignorado:** "O moço gritando é importante? Ele ganhou o maior quadro."
- **Kenta, B4 ignorado:** "Ele me explicou o quadro que eu tinha acabado de ver."
- **Kiyo, B2a:** "Desde quando o punho de vidro é o esquerdo?"

### Análise

**Por que deve divertir:** a leitura errada é sentida antes de ser explicada, e a correção se vê no ato. Espelhar parece esperto e cria um erro que a própria ficha revela.
**Onde pode entediar:** quem não lê mangá pode não distinguir direção, convenção e erro; dois dos quatro problemas são de clareza e podem parecer aula. **Resposta:** guia opcional de leitura e prévia animada do caminho do olho *depois* da prova.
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

| ID | Problema | Uma ponta | Outra ponta | Cartões aceitos |
|---|---|---|---|---|
| **C1** | O texto chama de claro um caldo escuro | P4-Q1 ou Q2, narração | P4-Q1, desenho, ou reflexo em P4-Q3 | *Contradiz*, *confunde* |
| **C2** | Três falas explicam o gesto já mostrado | P7-Q1 | P6-Q2, P6-Q3 ou margem da P7 | *Sobra*, *perde força* |
| **C4** | O nome dito cedo esvazia a última palavra do capítulo | P5-Q3, fala | P8-Q3 | *Entrega cedo*, *perde força*, *sobra* |

**C3, o fechamento, não precisa ser descoberto.** A reunião começa pelo punho de Saku e só termina com uma das saídas escolhida. Não usa linha da pauta, prova nem cartão. O jogador pode deixar a escolha em aberto enquanto trata as notas e voltar a ela antes de sair.

**Pistas falsas**

| Parece erro | Por que não é | Se for "corrigido" |
|---|---|---|
| Hana diz que falta sal e não o usa | P6-Q1 mostra que ela muda de ideia ao saber que Fumi não sente gosto | Rin defende. Impor o sal: −1 e confiança de Rin −1 nível |
| A moeda aparece duas vezes | Fumi pagou; Hana devolveu, e Fumi a deixou com a receita | Prova fraca; gasta uma linha |

### A conta que gera o caso

Saku precisa finalizar P6, P7 e P8 (3 dias) e concluir P5-Q4 (1 dia): **4 dias**. Cabe na faixa, mas custa o próximo mês. As letras são trabalho de Rin, em paralelo.

### Opções e resultados

| Opção | Custo | Imediato | Publicação | Depois |
|---|---|---|---|---|
| **C1a** Narração: "O caldo ficou escuro como a noite." / "Escuro o bastante para ver quem falta." | Rin, 2 ops. | **Proposta** de Saku; Rin perde o trocadilho com "tudo ficou claro" | +1; o reflexo ganha sentido | Nenhum |
| **C1b** Clarear P4-Q1 a Q3 | Saku, 3 quadros: +1 dia | **Proposta** de Rin, que quer salvar a frase | 0; o texto bate, mas o reflexo desaparece | Mais cansaço |
| **C2a** Remover as três falas | Rin, 3 ops. | **Proposta** de Saku. Rin: "A página 6 já disse, não disse?" | +1; polegar em P7. Mei: "Demorei, mas entendi" | Nenhum |
| **C2b** Manter só "O calor também é um sabor." | Rin, 3 ops. (1 ajuste, 2 cortes) | **Proposta** de Rin | 0; bonito e um pouco explicado | Nenhum |
| **C4a** Remover a fala de P5-Q3 | Rin, 1 op. | **Proposta** de Rin | +1; polegar em "Mãe." | Nenhum |
| **C4b** Manter P5-Q3 e trocar P8-Q3 por "Eu acendo o fogo na oitava." | Rin, 1 op. | **Proposta** de Rin; o fim convida em vez de revelar | +1; Kiyo espera a volta | Nenhum |
| Ignorar C1, C2 ou C4 | 0 | Página segue igual | −1 cada | Cartas citam o quadro |

**Fechamento, escolha obrigatória**

| Saída | Dias de Saku | Publicação | Depois |
|---|:--:|---|---|
| **C3a** Saku faz tudo | 4 | +1; capítulo completo | Eco −1; pausa da série e Saku *Fechado* |
| **C3c** Nao ajuda, só com Goro *Aberto* | 4 − 2 = 2 | +1; capítulo completo | Saku *Aberto*, sem eco |
| **C3d** Terminar em P6, com receita de Rin nas 2 páginas livres (Rin, 1 dia) | 2 | 0; Kenta quer a continuação. C2 e C4 adiados valem 0 | **Eco +1 se C1a foi feito**: o último rosto que se vê é o reflexo no caldo. Sem isso, nenhum eco |
| **C3e** Adiar e publicar uma reserva pronta | 0 | −1 pela ausência. C1, C2 e C4 adiados valem 0 | Sem eco; Saku *Aberto* |

C1b acrescenta um dia, porque soma quatro quadros isolados e exige dois lotes. Assim, não cabe com C3a; com C3c ou C3d, leva Saku a três dias e a *Cauteloso*. A antiga assistência parcial (C3b) saiu com os vales. Não existe mais a saída "não decidir".

### Pacotes conferidos

| Pacote | Rin | Saku | Total | Eco |
|---|:--:|:--:|:--:|:--:|
| Tudo pelo punho de Saku: C1a + C2a + C4a + C3a | 2 | 4 | +4, sobe | −1 |
| Tudo com ajuda: C1a + C2a + C4a + C3c | 2 | 2 | +4, sobe | 0 |
| Paz na dupla: C1a + C2b + C4a + C3c | 2 | 2 | +3, sobe | 0 |
| Capítulo curto: C1a + C3d | 1 + 1 = 2 | 2 | +1, mantém | +1 |
| Capítulo curto sem ler o caldo: C3d | 1 | 2 | −1, mantém | 0 |
| Reserva: C3e | 0 | 0 | −1, mantém | 0 |
| Completo sem nenhuma nota: C3a | 0 | 4 | −2, desce | −1 |

C1a, C2a e C4a somam 6 operações: dois lotes, ou 2 dias de Rin.

**A troca do caso.** Sem Goro, escolhe-se entre o capítulo inteiro às custas de Saku, um final mais cedo ou a ausência. Pelas contas, o capítulo curto é a melhor saída sem ajuda; o que o jogador perde são duas páginas que acabou de ajudar a resolver. GH-7 verifica se essa perda basta para dividir as escolhas.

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
**Fraqueza conhecida:** quem tem a ajuda de Goro recebe uma saída claramente melhor. Ela foi paga na nº 313, quando a revista deixou de subir; o teste precisa mostrar se o jogador percebe essa ligação.

## 11. Conferência das contas

**Páginas.** Todas as variantes mantêm 32 e capítulos com número par:

| Situação | Conta |
|---|---|
| Padrão | 2 + 8 + 8 + 8 + 4 + 2 = 32 |
| C3d | 2 + 8 + 8 + (6 + 2 de receita) + 4 + 2 = 32 |
| C3e | 2 + 8 + 8 + 8 de reserva + 4 + 2 = 32 |

**Dias.** 1 de chegada + 8 de produção + 1 de fechamento = 10. Livres: A 8−4=4; B 8−5=3; C 8−4=4.

**Percursos.** A coluna de estado mostra o fim de cada edição, a partir de *Por um fio*:

| Percurso | Totais 312/313/314 | Estados | Epílogo |
|---|:--:|---|---|
| Golpe e final curto: A1b+A2a+A3a; B1a+B4a+B3b; C1a+C3d | +3/+2/+1 | Respirando, Firme, Firme | Eco +1: *Maré alta* |
| Golpe e punho de Saku: igual até 313; C1a+C2a+C4a+C3a | +3/+2/+4 | Respirando, Firme, Maré alta | Eco −1: *Firme* |
| Ajuda de Goro: A1b+A2a+A3a; Tetsu+B2b+B3b; C1a+C2a+C4a+C3c | +3/+1/+4 | Respirando, Respirando, Firme | *Firme* |
| Começo ruim: A ignorado; B1a+B4a+B3b; C1a+C3d | −3/+2/+1 | Última chance, Por um fio, Por um fio | Eco +1: *Respirando* |
| Atalhos: A1a+A2b+A3c; B1b+B2a+B3a; C3e | +1/−1/−1 | Por um fio nas três | *Por um fio* |
| Encerramento: A ignorado; B1a+B2b+B4a; C1a+C2b+C3a, sem C4 | −3/+1/+1 | Última chance nas três | Eco −1: revista encerrada |

O +1 de Tetsu já está no total da nº 313. No primeiro percurso, a promessa sem resposta reduz a confiança de Ibuki.

Todas as combinações centrais foram enumeradas por um script descartável, sem pistas falsas, pedido livre ou jogadores. Ele confirma que, na nº 313, o máximo é +2 sem a ajuda de Goro e +1 com ela; que todos os cinco estados e o encerramento são alcançáveis; e que um começo ruim tem recuperação. **Não prova equilíbrio, diversão nem frequência de escolhas.**

## 12. MVP e ativos

### Inclui

- Três edições (nº 312 a 314) com A, B e C, e epílogo curto (nº 315) sem caso novo.
- Marcar, provar, pedir; ouvir ou impor; pedido por cartão ou por escrito; pauta de três linhas, com quatro problemas em B e fechamento obrigatório em C.
- Prévia de intervenções prontas, espelho da revista, dias, confiança em três níveis.
- Carta do editor com três frases por edição, sem efeito nas contas.
- Rastro de leitura, três leitores, cinco estados da revista, salvar entre edições.
- Ajuda opcional e leitura ampliada.

Duração da primeira partida: **60 a 125 minutos** `[HIPÓTESE]`. A conta soma 15–35 min em A, 15–35 em B, 20–45 em C e 10 no epílogo. São palpites até cronometrar o teste em papel; as páginas têm pouco texto, e quase todo o tempo depende da releitura.

### Exclui

- Editor livre de quadros, desenho pelo jogador, texto livre interpretado por IA generativa (o pedido digitado, com vocabulário finito, está em [pedido-livre.md](pedido-livre.md)).
- Páginas, falas ou casos gerados por IA durante o jogo; casos aleatórios; modo infinito.
- Vales, compra de assistência, cena extra de Shiho e Oku e página dupla de Goro.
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
| Páginas inteiras refeitas | 0 | 1 | 0 | **1** |
| Quadros isolados alterados | 2 | 6 | 4 | **12** |
| Recomposições sem desenho novo | 2 | 2 | 0 | **4** |
| Variantes de balões | 6 | 3 | 6 | **15** |
| Página de apoio | 0 | 0 | 1 | **1** |

**Detalhe para orçamento**

- **A:** P5-Q4 e P7-Q4 redesenhados; P5 recomposta. A pista de Tetsu remonta P4-Q1 e P4-Q3. Balões: P4-Q1, P6-Q4, P7-Q4, P2-Q2, P3-Q2 e pista de Tetsu.
- **B:** P6 refeita (3 quadros). Isolados: P4-Q2 de cima; P4-Q2 a Q4 sem troca; P6-Q1 preenchido; P5-Q3 encolhido. P4 espelhada e P6 reescalada. Balões: P3 trocada, P3 sem as falas e P7 sem a fala de Q1. O cenário indevido em P7-Q1 usa uma sobreposição de fundo existente.
- **C:** P4-Q1 a Q3 clareados e P5-Q4 incompleto. Balões: P4 corrigida, P7 sem falas, P7 com uma, P3-Q4 ou P6-Q1 com sal, P5 sem "Três anos, mãe?" e P8 com a fala nova. A receita reaproveita um quadro. A história de reserva mostra apenas a página de rosto.

No total, são **25 páginas finalizadas** (24 + 1), 3 a lápis, 12 quadros isolados e 1 página de rosto. Retratos, mesa, miniaturas dos capítulos fora de foco e interface não estão contados.

O **pedido livre** acrescenta 20 desenhos de coisas em três traços, estimados em 120 h em [pedido-livre.md](pedido-livre.md) `[HIPÓTESE]`. Eles ficam fora desta tabela e do orçamento atual.

**Corte recomendado se a arte estourar:** trocar os 2 quadros "estragados" de B por recusa de Goro, depois retirar B2c (3 quadros). Restam 7 quadros isolados.

**Texto.** As falas destes documentos foram rascunhadas com IA. Se serão reescritas por uma pessoa ou declaradas na loja é decisão do responsável, ainda pendente (R-07).

### Guia de silhuetas, antes de qualquer página

Cada personagem precisa ser reconhecido em preto chapado, sem rosto nem cor, no menor quadro em que aparece.

| Personagem | Forma que o distingue |
|---|---|
| Shiho | Cabeça descoberta, rabo de cavalo alto, casaco curto, lanterna |
| Tetsu | Gorro rente, ombros largos, capa comprida |
| Oku | Coque baixo, corpo pequeno e curvo; de lenço só na noite do crime |
| Genzo | Luva na mão esquerda, barba |
| Daigo | Magro, cabelo raspado, punho direito facetado |
| Tora | Muito largo, tranças, faixas nos dois braços |
| Hana | Lenço na cabeça, avental, mangas dobradas |
| Fumi | Chapéu largo, casaco longo |

- **Nenhuma pista depende de cor.** O lenço tem uma onda bordada; a porta é listrada; a escada é de grade.
- Em A1, Shiho (P1-Q2) e Tetsu (P4-Q1) não podem usar capuz nem ter o mesmo contorno, porque os dois quadros são a prova.
- **Aceite:** cinco pessoas que não conhecem o caso nomeiam ou descrevem os personagens de cada quadro só pela silhueta. Uma confusão entre dois deles devolve o desenho.
- A leitura cega também anota defeitos não plantados. Cada um é corrigido ou entra na tabela de provas.
- As falas têm letra alternativa de leitura fácil, a testar com pessoas com dislexia. A página de loja deve dizer que os problemas visuais não são plenamente acessíveis por leitor de tela.

### Depois do MVP

`[HIPÓTESE]` Um jogo completo com 6 edições, como propõe a narrativa, e cerca de 10 a 13 casos, com dois capítulos em foco por edição depois do início. O número depende do custo real por página medido no MVP e da análise de produção. Vales, a cena de Shiho e Oku e a página dupla podem voltar se os testes pedirem mais gestão. Reaproveitar séries é melhor que criar outras: mantém elenco, cenários e memória do jogador.

## 13. Hipóteses a testar

Metas são propostas, não resultados.

| ID | Hipótese | Teste mínimo | Sinal para rever |
|---|---|---|---|
| GH-1 | Marcar e provar é prazeroso sem gestão | Caso B em papel, sem dias | Menos de 5 em 8 pessoas começam outro caso na hora |
| GH-2 | Quem não lê mangá entende a direção e o eixo | Quatro leitores e quatro não leitores | Não leitores falham B1 após o guia |
| GH-3 | Pistas falsas parecem justas | Perguntar depois: "dava para saber?" | Metade chama a pista de pegadinha |
| GH-4 | A mentira de Tetsu é descoberta sem dica | Antes da reunião, perguntar o que explica os vinte minutos | Ninguém considera a mentira antes de ver as saídas |
| GH-5 | O rastro explica a consequência | Pedir o motivo do resultado | Menos de 6 em 8 citam o quadro certo |
| GH-6 | M1 supera M3 em uma página | Mesma página nas duas mecânicas | Preferência clara por montar |
| GH-7 | As escolhas do Caso C se dividem | Registrar opção e motivo | Mais de 80% escolhem a mesma |
| GH-8 | Impor é uma escolha real | Registrar imposições e o motivo | Ninguém impõe, ou quase todos impõem A2a sem notar o custo |
| GH-9 | Deixar um problema de fora é uma escolha sentida | No Caso B, pedir que a pessoa conte o que omitiu e por quê | Entre quem viu os quatro, mais de 70% omitem o mesmo, ou a maioria não sabe explicar |
| GH-10 | Quatro cartões bastam no Caso A | Metade joga com quatro, metade com três (sem *perde força*) | O cartão certo sai por eliminação, ou a pessoa não acha palavra para o que viu |
| GH-11 | Escrever o pedido acrescenta algo | Conforme o teste em [pedido-livre.md](pedido-livre.md) | Quase todos preferem os cartões |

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
