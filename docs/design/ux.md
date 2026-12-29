# Experiência de uso e interface

> Proposta do Agente 6. As regras vêm do [GDD](game-design.md); a aparência, da direção A em [visual-direction.md](visual-direction.md). As telas são **wireframes estáticos**. Nada aqui é software nem foi testado com jogadores.
> Rótulos: `[FATO]` tem fonte `U-xx` na [seção 14](#14-fontes); `[INFERÊNCIA]` é dedução; `[HIPÓTESE]` precisa de teste. Regras de interface sem rótulo são decisões propostas.

## 1. O que a interface precisa conseguir

1. **A página manda.** Durante a análise, nenhum objeto cobre a página, exceto a marca do próprio jogador.
2. **Marcar é apontar, não mirar.** A unidade é o quadro ou o balão. Clicar em qualquer parte dele basta.
3. **Ler é sempre possível.** Toda fala pode ser ampliada ou lida em texto de interface.
4. **Os objetos explicam o estado.** Dias são folhas no varal; a pauta tem três linhas impressas. Não há barra, porcentagem nem nota.
5. **Custo visível antes de fechar o calendário; surpresa só na banca.** Custo em dias e risco humano aparecem antes. Reação de leitores, não.

## 2. Jornada: da abertura à primeira edição publicada

Todas as telas mostram **um mesmo percurso**, o pacote preciso do Caso A: A1b (Tetsu mentiu), A2a (só a mão no batente, imposta) e A3a (Shiho não responde). O GDD dá 2 dias e total +3, o que leva a revista de *Por um fio* a *Respirando*. As durações são `[HIPÓTESE]`.

| # | Passo | O que a pessoa faz | O que a tela responde | Tempo |
|---|---|---|---|---|
| 1 | Abertura | Ajusta o conforto, lê o aviso de conteúdo, abre o envelope | O texto muda no próprio cartão, como amostra | 1 min |
| 2 | Mesa | Olha os dias e a ficha; abre o capítulo | O maço cresce até ocupar a mesa | 1 min |
| 3 | Primeira leitura | Vira as páginas; pode apenas dobrar um canto | O guia mostra a direção só na primeira dupla | 2 a 4 min |
| 4 | Releitura | Marca um quadro, puxa o fio, escolhe o efeito | A nota ocupa uma linha da pauta | 6 a 10 min |
| 5 | Reunião | Ouve a resposta à prova; escreve um recado, se quiser; aceita ou impõe uma saída | A autora reconhece ou contesta a relação, e só depois surgem as saídas | 4 a 6 min |
| 6 | Versões | Compara a página atual com as possíveis | Troca no mesmo lugar, com o custo em trabalho | 2 a 4 min |
| 7 | Prazo | Confere o varal, troca opções se quiser e fecha o calendário | Folhas ocupadas e livres se rearrumam | 2 min |
| 8 | Fechamento | Percorre as 32 páginas, cola a frase da carta, assina | Os pedidos já estão travados; só a carta ainda muda | 3 a 5 min |
| 9 | Banca | Abre a revista e segue os rastros até os quadros | Três leitores comentam; a luminária muda | 3 a 5 min |
| 10 | Estante | Guarda a nº 312 | A lombada entra na estante e o jogo salva | menos de 1 min |

O jogo salva a cada nota, pedido e virada de fase. Sair no meio nunca custa trabalho.

## 3. Mapa de navegação

```mermaid
flowchart TD
  A["Abertura"] --> M["Mesa editorial"]
  A --> E["Estante"]
  A --> C["Conforto de leitura"]
  M --> L1["Primeira leitura"] --> L2["Leitura e anotação"]
  L2 -->|"uma nota ou mais"| R["Reunião"]
  R --> V["Comparar versões"] --> R
  R -.->|"só consultar as páginas"| L2
  R --> P["Prazo e produção"]
  P -->|"trocar opção, antes de fechar"| V
  P -->|"fechar o calendário"| S["Espelho da edição"]
  S -->|"assinar"| B["Banca"]
  B --> E
  E -->|"próximo envelope"| M
  M -.-> F["Ficha da série"]
  L2 -.-> F
  R -.-> F
```

- **Alterar é livre até fechar o calendário; depois, só consultar.** O que ainda pode mudar em cada fase:

| Fase | Notas | Opção de cada pedido | Recado escrito | Carta do editor |
|---|---|---|---|---|
| Releitura | Criar, trocar, apagar | Ainda não existe | Ainda não aparece | Ainda não aparece |
| Reunião | Uma volta gratuita à mesa | Escolher | Depois da resposta do autor | Ainda não aparece |
| Prazo, antes de fechar | Nenhuma nota nova | Trocar e ouvir de novo a resposta | Só para trocar uma saída já aceita | Ainda não aparece |
| Depois de fechar | Só consultar | Só consultar | Só consultar | Trocar até assinar |

- Encerrar a reunião e fechar o calendário pedem uma confirmação que diz o que trava. A segunda também lista promessas e riscos para o autor.
- **Conforto** (F1) e **Ficha** (F) abrem por cima de qualquer tela e devolvem o foco ao mesmo ponto.
- Do quadro ao pedido são no máximo três níveis: página, nota, reunião.

## 4. Telas

Clique na imagem para abrir o SVG.

### 4.1 Abertura

[![Abertura com capa da Maré, envelope e cartão de conforto](mockups/ux-01-abertura.png)](mockups/ux-01-abertura.svg)

O envelope é o botão principal. O **conforto de leitura** fica na primeira tela, não escondido em opções, porque ler é o jogo. As três vagas tracejadas da estante prometem uma história de tamanho conhecido. O aviso de conteúdo cita excesso de trabalho e luto, como pede a narrativa.

### 4.2 Mesa editorial

[![Mesa com capítulo, ficha, dias, espelho e luminária](mockups/ux-02-mesa-editorial.png)](mockups/ux-02-mesa-editorial.svg)

Um só destino em destaque: ler o capítulo. Em volta estão os fatos que já valem: 4 dias livres e 4 comprometidos, os dois outros capítulos aprovados e o estado *Por um fio*. O bilhete de Yae é a ajuda opcional. Os objetos têm etiqueta escrita, pois um ícone sozinho não garante que a pessoa entenda.

### 4.3 Leitura e anotação

[![Páginas 5 e 4 abertas, fio vermelho até a página 1 e quatro cartões](mockups/ux-03-leitura-anotacao.png)](mockups/ux-03-leitura-anotacao.svg)

É a tela mais importante. O jogador marcou o farol aceso (página 4, quadro 2) e ligou a marca à fala da página 1, presa à direita. O cartão *contradiz* está em foco, ainda não escolhido. A pauta descreve **onde** estão as pontas, nunca o que há de errado. A página 1 fica presa do lado direito porque, neste sentido de leitura, o que veio antes está à direita. O Caso A mostra quatro cartões; *confunde* e *sobra* chegam no Caso B, sem espaço vazio que os anuncie.

### 4.4 Reunião

A conversa tem uma ordem fixa: **pergunta neutra, resposta, recado opcional, saídas**. Assim, quem percebe sozinho que Tetsu pode ter mentido tem a chance de escrever isso antes de o jogo mostrar a ideia.

**Primeiro, a resposta e o bloco de recados.**

[![Natsume responde; o recado sobre um monstro gigante aguarda confirmação](mockups/ux-04-pauta-reuniao.png)](mockups/ux-04-pauta-reuniao.svg)

A pergunta "O que aconteceu às nove e meia?" não sugere erro nem mentira. A prova continua à vista. No bloco, "você deveria desenhar um monstro gigante" virou "Um kaiju na página 4, quadro 2, bem grande. É isso?". Cada parte entendida é um cartão que se troca sem redigitar. A tela diz que nada foi pedido ainda. Quem não quer escrever segue direto para *Ouvir as saídas dela*. A [seção 7.5](#75-pedido-por-escrito) detalha o recado.

**Depois, as saídas.**

[![Duas saídas propostas por Natsume, com Ouvir escolhido](mockups/ux-04b-saidas.png)](mockups/ux-04b-saidas.svg)

*Ouvir* e *Impor* só mudam quem escolhe a solução; a prova exigida é a mesma. "Às nove" (A1a) e a mentira de Tetsu (A1b) são **ambas propostas da autora**, então nenhuma custa confiança e não há o que impor nesta nota. Com A1b em foco, Natsume avisa do próximo número e aparece a etiqueta **"Promessa: 1 linha da pauta na nº 313, ou fica sem resposta"**. A tela não diz qual opção a aproxima do editor nem prevê a reação dos leitores.

### 4.5 Comparar versões

[![Três versões da página 5 e o primeiro quadro da página 6](mockups/ux-05-comparar-versoes.png)](mockups/ux-05-comparar-versoes.svg)

Compara a página atual, A2a e A2b no mesmo tamanho. Os cantos vermelhos cercam o que muda. Ao lado fica o que o leitor verá depois da virada, já que esse é o sentido do problema A2. O custo aparece em trabalho (1 quadro ou 1 operação); a tela **não** prevê reação nem indica a melhor opção.

A tela também separa **proposta** de **imposição**: A2b veio de Natsume; A2a é escolha do editor, com o aviso "Você impõe: a confiança cai um nível" antes de confirmar. O aviso usa amarelo e texto, não vermelho.

### 4.6 Prazo e produção

[![Varal com dez folhas de dias e pedidos na mesa](mockups/ux-06-prazo-producao.png)](mockups/ux-06-prazo-producao.svg)

Dez folhas no varal: chegada, um dia de letra, um de desenho, dois de folga, quatro do capítulo 5 e fechamento. Cada folha mostra o quadro que será feito. A mesa diz por que dois quadros cabem em um dia. A etiqueta da promessa a Tetsu continua presa ao pedido. *Com Natsume* resume, em palavras, o que aproxima e o que afasta. *Ao fechar* lista o que trava. Os dois dias sem pedido ficam como folga: a tela não cobra que sejam usados.

### 4.7 Espelho da edição

[![Trinta e duas miniaturas, carta do editor e assinatura](mockups/ux-07-espelho-edicao.png)](mockups/ux-07-espelho-edicao.svg)

As 32 páginas seguem da direita para a esquerda: 1–2 abertura, 3–10 *Farol*, 11–18 *Punho*, 19–26 *Cozinha*, 27–30 tirinhas, 31–32 cartas e próxima edição. O canto dobrado marca as ímpares das séries, depois das quais há virada. A **carta do editor** usa as três frases do GDD e diz que não altera resultado. As miniaturas de *Punho* e *Cozinha* são recortes ilustrativos, não os roteiros dos casos B e C.

### 4.8 Banca e resultados

[![Revista impressa com rastro de leitura e três recados](mockups/ux-08-banca-resultados.png)](mockups/ux-08-banca-resultados.svg)

Dois rastros previstos no GDD para este pacote: canto amassado na página 5 e marca de polegar na página 7. Um selo com iniciais liga cada recado ao quadro. A luminária passa de *Por um fio* a *Respirando*, na lista de cinco estados que termina em *Maré alta*. A fala de Kenta é do GDD e a da diretoria vem da narrativa. **As de Kiyo e Mei são textos provisórios desta proposta**, porque o GDD descreve suas reações a A1b e A3a sem escrevê-las.

### 4.9 Steam Deck

[![Anotação em 1280 por 800 com quadro ampliado](mockups/ux-09-steam-deck.png)](mockups/ux-09-steam-deck.svg)

Em 1280 × 800, a página inteira vira mapa e o quadro ampliado vira o lugar de leitura. A segunda ponta fica presa no canto e as falas das duas pontas estão em texto. A barra de baixo só mostra botões do controle ativo.

### 4.10 Variante: ideia publicada

[![O kaiju adaptado por Natsume em uma prévia de página](mockups/ux-10-pedido-escrito.png)](mockups/ux-10-pedido-escrito.svg)

Tela feita pela coordenação. Mostra a alternativa **ainda não aprovada** em que a ideia digitada chega à revista e ocupa uma linha da pauta. A regra atual é a de 4.4: a ideia vira só esboço. A decisão está em [pedido-livre.md](pedido-livre.md#decisão-em-aberto-publicar-a-ideia).

## 5. Aprender jogando no Caso A

Não há tela de tutorial. Cada lição aparece quando fica útil, uma vez, e pode ser relida na ficha.

| Momento | Lição | Como aparece | Some quando |
|---|---|---|---|
| Primeira dupla | Ler da direita para a esquerda | Faixa no alto da página e números discretos nos quadros | A pessoa vira a primeira página |
| Fim da primeira leitura | Marcar | O lápis rola até a folha. "Marque um quadro que fez você parar." | Há uma marca |
| Primeira marca | Provar | O fio sai da marca e fica solto. "Ligue ao que faz você pensar assim." | Há duas pontas |
| Segunda ponta | Efeito | Os quatro cartões do Caso A sobem pela borda | Um cartão é escolhido |
| Primeira nota | Pauta | A nota desce até a linha 1 | A linha é preenchida |
| Primeira resposta do autor | Escrever é opcional | O bloco de recados abre. "Escreva a sua ideia ou ouça as dela." | Há um recado ou as saídas aparecem |
| Primeira escolha | Ouvir e impor | Cada saída diz de quem veio; o aviso de confiança aparece ao apontar uma imposição | A reunião continua |
| Primeira pista falsa | Nem tudo é erro | Natsume defende o sal com a nota da ficha | A ficha é aberta ou fechada |
| Primeiro prazo | Agrupar trabalho | Os dois quadros de desenho caem na mesma folha | O calendário fecha |

**Primeiro acerto.** A2 é o mais visual: na página 5 se vê o rosto que a página 6 pretendia revelar. A interface não aponta para ele. Se, após a segunda volta pelo capítulo, não houver marca, o bilhete de Yae balança uma vez. Pedir ajuda mostra a dupla de páginas, sem o problema.

**Sem contaminar a primeira leitura.** A única ação é **dobrar o canto** (tecla D ou o canto da folha), como define o GDD. A dobra guarda o lugar onde a pessoa tropeçou. Não há marca, cartão nem pauta. Na releitura, as folhas dobradas aparecem na fita de páginas.

**Quem já conhece mangá** pode desligar o guia na abertura e não perde nada.

## 6. Hierarquia visual

| Ordem | Elemento | Recurso |
|---|---|---|
| 1 | Página do autor | Maior área, preto e branco, sem inclinação durante a análise |
| 2 | Marca e fio | Vermelho com contorno de papel, cantos em L e pontas numeradas |
| 3 | Próxima ação | Etiqueta índigo cheia, uma por tela |
| 4 | Foco atual | Anel duplo, amarelo entre linhas índigo |
| 5 | Contexto | Papéis menores nas bordas |
| 6 | Mesa e mar | Retícula clara, sem informação necessária |

O vermelho na interface pertence ao lápis: marca, fio, mudança pedida e assinatura. **O foco nunca é vermelho**, para que "estou aqui" não se confunda com "marquei isto". Texto não fica direto sobre a retícula forte; recebe uma tira de papel.

## 7. Marcar, provar, pedir em detalhe

### 7.1 Fluxo

1. **Escolher.** O quadro sob o cursor ganha uma linha fina. Um clique marca o quadro; um segundo clique no mesmo lugar alterna entre quadro e balão.
2. **Primeira ponta.** Aparecem os cantos em L e o número 1. O fio segue o cursor.
3. **Procurar.** As páginas viram normalmente com o fio na mão. Não é preciso manter o botão pressionado.
4. **Segunda ponta.** Outro quadro, balão ou linha da ficha. Aparece o número 2.
5. **Efeito.** Quatro cartões no Caso A, seis no jogo; um é escolhido.
6. **Nota.** Vai para a próxima linha livre. A leitura continua de onde parou.
7. **Reunião.** O autor responde. O jogador escreve um recado, se quiser, e aceita ou impõe uma saída.

**Toda nota precisa de duas pontas e um cartão.** A ordem das pontas não importa. Uma marca sozinha pode ficar na página enquanto se procura a outra ponta, mas não ocupa a pauta.

`[FATO]` A WCAG 2.2 pede que uma função de arrastar também funcione com um único ponteiro sem arrasto (U-05). Por isso, **clicar nas duas pontas é o método principal** e arrastar é um atalho.

### 7.2 Prova que cruza páginas distantes

O caso A1 vai da página 4 à página 1. Três recursos evitam ida e volta de memória:

- **Quadro preso.** Ao sair da dupla, a ponta 1 vira um recorte preso à borda. Fica à direita se a página é anterior e à esquerda se é posterior.
- **Fita de páginas.** Oito miniaturas em ordem de leitura; as que têm ponta mostram o número. Clicar salta sem soltar o fio.
- **Lado a lado.** Com as duas pontas escolhidas, a tecla Z amplia ambas na mesma altura.

O recorte preso tem o mesmo zoom, a mesma transcrição e a mesma marca da página. Quando a prova é uma linha da ficha, o papel da ficha ocupa esse lugar.

### 7.3 Estados

| Estado | O que se vê | Texto proposto | O que a pessoa pode fazer |
|---|---|---|---|
| **Vazio** | Três linhas tracejadas, cartões recolhidos | "Releia. Marque o que fez você parar." | Marcar, ampliar, chamar Yae |
| **Incompleta: uma ponta** | Fio solto e número 1; a pauta segue vazia | "Falta ligar a outra ponta." | Continuar ou soltar |
| **Incompleta: sem cartão** | Duas pontas; a linha espera o efeito | "Falta o efeito em quem está lendo." | Escolher um cartão |
| **Nota pronta** | Linha preenchida com ícone e nome do efeito. Não significa que a prova esteja certa | "Página 4 com página 1: contradiz." | Editar ou retirar antes da reunião |
| **Completa, na reunião** | O autor reconhece a relação; o bloco de recados abre | Resposta própria do caso | Escrever ou ouvir as saídas |
| **Fraca, na reunião** | A tira fica cinza com um traço; nenhuma saída aparece | "Essas duas coisas não se tocam." | Usar a volta gratuita ou perder a linha |
| **Fora de foco, na reunião** | O fio continua firme e só o cartão se solta | "Vejo as duas. Mas o que isso faz com quem lê?" | Trocar o cartão, se a volta gratuita ainda existir; senão, a linha é gasta |
| **Pista falsa** | O autor defende a página e a linha é gasta | Fala própria do caso | Aceitar a defesa ou impor a "correção", com aviso |
| **Imposição** | Papel amarelo sob a saída, antes de confirmar | "Você impõe: a confiança cai um nível." | Confirmar ou voltar |
| **Pauta cheia** | Terceira linha ocupada; o quarto fio fica preso à borda | "São três linhas. Qual sai para esta entrar?" | Trocar uma nota ou deixar a quarta nota à margem (seção 7.4) |
| **Desfazer** | A última ação volta: efeito, ponta 2, ponta 1 | Sem texto; som curto e papel que se move | Repetir com Ctrl+Y |
| **Pedido repetido** | O segundo pedido no mesmo quadro mostra os dois | "Este quadro já tem um pedido. Escolha um." | Trocar ou cancelar |
| **Não cabe no prazo** | A folha excedente fica fora do varal | "Falta 1 dia." | Mudar pedidos |
| **Fechamento obrigatório, Caso C** | Cartão separado da pauta, aberto desde o início. Sair fica indisponível enquanto não houver escolha | "Como está o punho?" E, ao sair: "Falta decidir como o capítulo termina." | Escolher já ou tratar as notas antes |
| **Risco de encerrar a revista** | Folha de aviso antes de fechar o calendário | "Sem a *Cozinha* no mês que vem, não há mês que vem." | Voltar ou fechar assim mesmo |
| **Erro do sistema** | Folha de aviso simples, com texto de interface | "Não deu para salvar. Sua última nota está segura na memória. Tentar de novo?" | Tentar de novo ou continuar |

**A interface não valida a prova antes da reunião.** Dizer "fraca" ou "fora de foco" na hora transformaria os cartões em jogo de tentativa. O estado incompleto, por outro lado, é aviso de forma, não de conteúdo, e aparece sempre. A volta gratuita é **uma por reunião**, para qualquer dos dois casos, e aparece escrita na pauta até ser usada.

**Uma prova pode aceitar mais de um caminho,** e mais de um cartão. Em A1, a segunda ponta pode ser P1-Q2, a ficha do capítulo 2 ou P6-Q4. Nenhuma dessas alternativas recebe aviso de que há uma "melhor".

### 7.4 Quando há mais problemas do que linhas

Só o Caso B tem quatro problemas para três linhas, com três dias livres. Todos contam na publicação, inclusive o que ficou de fora. Se A1b saiu na nº 312, a promessa a Tetsu também pode ocupar uma das linhas. A interface ajuda a escolher sem contar por quem lê:

1. **Nunca diz quantos problemas existem.** Não há "3 de 4". O contador fala só de linhas: "3 de 3 linhas".
2. **A quarta nota não se perde.** Se for completa, fica presa à margem enquanto a pessoa decide.
3. **Trocar é comparar quadros.** As três notas e a da margem aparecem lado a lado com recortes e efeitos. Arrastar, ou escolher uma linha, troca as duas. A troca é livre até a reunião.
4. **A tela não aponta a mais importante.** Todas têm o mesmo tamanho.
5. **A promessa entra como as outras.** A tira de Tetsu fica ao lado da pauta. Colocá-la ocupa uma linha; deixá-la fora mostra "Fica sem resposta. A confiança de Natsume cai."
6. **Antes da reunião, uma pergunta:** "Esta nota fica de fora do número. Seguir assim?" Ela aparece só se houver algo na margem.
7. **Depois da reunião, a margem fecha.** A nota que ficou de fora vai para o caderno e pode ser relida ao lado das cartas na banca.

No **Caso C**, as três notas cabem. O conflito está no fechamento do capítulo: um cartão próprio, fora da pauta, que não pede prova e precisa de uma escolha antes de a reunião terminar.

`[HIPÓTESE]` A omissão deve ser sentida como escolha, não como falta de espaço. Isso corresponde à GH-9 do GDD.

### 7.5 Pedido por escrito

As regras e o dicionário estão em [pedido-livre.md](pedido-livre.md). O recado só abre depois de uma prova completa. Antes disso, escrever não substitui marcar.

| Situação | O que se vê | O que a pessoa pode fazer |
|---|---|---|
| **Vazio** | Linha para escrever e "escrever é opcional" | Escrever ou ouvir as saídas |
| **Entendido** | Uma frase completa e um cartão para cada parte: "Um kaiju na página 4, quadro 2, bem grande. É isso?" | Confirmar, trocar um cartão ou reescrever |
| **Ambíguo** | O autor pergunta qual das duas leituras, em dois cartões | Escolher uma ou reescrever |
| **Não entendido** | O autor pede para explicar de outro jeito e as saídas prontas aparecem. A linha não é gasta | Reescrever ou escolher uma saída |
| **Igual a uma proposta** | A saída correspondente sobe para a frente, como proposta | Confirmar, sem custo de confiança |
| **Igual a uma saída não proposta** | O aviso de imposição da seção 7.3 | Confirmar ou voltar |
| **Ideia fora do caso** | O autor opina. Se aceitar, desenha um esboço sobre o quadro. A tela avisa: "O problema dos vinte minutos continua." | Ficar com a ideia ou tratar o problema |

Exemplo do monstro, depois de confirmar: Natsume diz "Se aparece um monstro, ninguém mais pergunta quem apagou a luz." Goro, em outro caso, diria "Um monstro? No meio da piscina? ...Deixa eu rabiscar."

- **A confirmação é obrigatória.** No teste em script descrito em [pedido-livre.md](pedido-livre.md#teste-do-algoritmo), 16 de 70 frases novas foram entendidas errado.
- **Corrigir não exige redigitar.** Isso reduz o custo do erro e permite montar o pedido inteiro sem teclado, no Deck ou com leitor de tela.
- **O texto digitado não aparece na fala de ninguém** e não sai do computador. O autor responde à ideia reconhecida.
- **Escrever não rende vantagem escondida.** A mesma saída vale o mesmo por cartão ou por escrito.
- **Se a promessa for grande demais, o recado frustra.** O texto de ajuda diz "Escreva uma ideia curta para este quadro", e não "peça o que quiser".

**A conciliar.** O GDD diz que a ideia aceita ocupa o pedido da nota e 1 quadro de desenho; a decisão D-11 e a tabela de [pedido-livre.md](pedido-livre.md#decisão-em-aberto-publicar-a-ideia) dizem que o esboço não custa nada nem é publicado. O wireframe 4.4 para antes desse ponto. Os cartões também diferem: *o quê, tamanho e onde* em 4.4; *fazer, o quê e onde* em 4.10. O ideal é mostrar só as partes que a frase trouxe.

## 8. Leitura, zoom e transcrição

Na página inteira, as falas dos wireframes medem de 10 a 12 px em 1600 × 900 e de 8 a 10 px no Deck. Isso serve para ver composição, não para ler. A solução tem três camadas:

| Camada | Para quê | Como funciona |
|---|---|---|
| **Página ou dupla** | Ritmo, virada, peso dos quadros | Encaixe na altura disponível |
| **Quadro ampliado** | Ler e examinar | Z ou X leva o quadro à área livre. O balão deve ter pelo menos 20 px de fonte. Setas seguem quadro a quadro na ordem do autor |
| **Falas em texto** | Ler sem depender da letra da página | T abre as falas do quadro ou da página, em fonte de interface escalável, com quem fala e a ordem |

- Quadro muito largo que não chega a 20 px é percorrido em duas partes, com sobreposição, começando pela direita.
- Entre os níveis fixos há zoom livre pela roda ou pinça, sempre centrado no cursor.
- O zoom não esconde a marca nem muda sua espessura.
- A lupa da arte conceitual vira forma do cursor, não uma janela permanente: ela cobriria a página.
- O quadro ampliado mostra uma faixa dos vizinhos, porque isolá-lo esconderia problemas de ritmo.

`[FATO]` Leitores digitais já usam leitura guiada por quadro em telas pequenas; uma análise aponta que esse modo pode cortar parte do quadro e perder contexto (U-08). `[INFERÊNCIA]` Aqui a página inteira precisa ficar a um toque de distância, pois tamanho e posição são evidências.

**Conta com os wireframes.** A fala de P4-Q2 aparece com 12 px na tela 4.3 e com 24 px no quadro ampliado da tela 4.9. Na escala de 2048 px de largura proposta em [architecture.md](../technical/architecture.md), a menor letra usada equivale a 45 px, acima do mínimo de 40 px definido lá.

**Limite da transcrição.** Ela reproduz falas, narrações e textos do desenho, como *ANDORINHA*. Não comenta contradição, ordem estranha nem expressão. Em *Punho de Vidro*, os balões de P3-Q1 são o problema: a transcrição deve seguir a posição na página, não a ordem pretendida.

## 9. Da direita para a esquerda

1. **Antes:** a faixa "a leitura começa à direita e segue para cá", com seta apontando para a esquerda.
2. **Na primeira dupla:** números pequenos nos quadros, em ordem, na margem.
3. **Depois:** a faixa some; continua disponível em Conforto e no botão de ajuda.
4. **Sempre:** no teclado e no controle, **esquerda avança**. A fita e o espelho usam a mesma direção.

Pode-se inverter as setas para quem se confunde, mas a página nunca é espelhada: isso mudaria a mão de Daigo e o lado das viradas. Texto de interface e ordem de foco seguem o português, da esquerda para a direita. Somente páginas, quadros, fita e espelho usam a ordem do mangá.

A numeração também precisa de cuidado: a página 5 do capítulo é a 7 do caderno. Na análise vale a do capítulo; no espelho aparecem as duas.

## 10. Controles

| Ação | Mouse | Teclado | Controle ou Deck |
|---|---|---|---|
| Próximo quadro / anterior | Clique | ← / → | L1 / R1 |
| Quadro acima ou abaixo | Clique | ↑ / ↓ | Direcional |
| Próxima página / anterior | Borda esquerda / direita | PgDn / PgUp | L2 / R2 |
| Marcar ou ligar | Clique | Enter | A |
| Alternar quadro e balão | Segundo clique | Tab | Direcional pressionado para baixo em quadro já marcado |
| Ampliar quadro | Duplo clique ou roda | Z | X |
| Mover no zoom | Arrastar ou beirar a borda | Shift + setas | Analógico direito |
| Falas em texto | Etiqueta | T | Botão Visualizar |
| Ficha da série | Etiqueta | F | Y |
| Escolher efeito | Clique no cartão | 1 a 4 no Caso A; 1 a 6 depois | Direcional e A |
| Soltar, desfazer um passo | Clique direito | Ctrl+Z | B |
| Refazer | Etiqueta | Ctrl+Y | L3 |
| Pauta ou reunião | Etiqueta | R | Botão Menu |
| Ouvir as saídas | Etiqueta | O, fora do campo de texto | X, na reunião |
| Escrever um recado | Clique no campo | Tab até o campo; Enter confirma, Esc sai | A no campo abre o teclado virtual; os cartões montam o pedido sem ele |
| Trocar versão no lugar | Etiqueta | Espaço | X, em Comparar |
| Conforto | Etiqueta | F1 | Botão Menu, segunda aba |
| Dobrar canto, na primeira leitura | Canto da folha | D | A |

- Toda ação é remapeável. Clique duplo, clique direito e roda têm equivalente em etiqueta.
- Dentro do campo de texto, atalhos de uma letra ficam desligados.
- Nada exige segurar botão, repetir toques ou pressionar duas teclas para jogar, exceto mover o zoom pelo teclado, que também aceita seguir quadro a quadro.
- Os símbolos trocam quando a última entrada muda. `[FATO]` A lista da Valve pede símbolos do Deck ou do Xbox 360/One e que mouse e teclado não apareçam quando não são a entrada ativa (U-01).
- O direcional nunca sai para um item fora da tela, e listas simples dão a volta. `[FATO]` As diretrizes do Xbox pedem navegação completa por teclado e controle digital, sequência coerente e foco sempre visível (U-03).

## 11. Acessibilidade

| Tema | Decisão | Verificação |
|---|---|---|
| **Cor** | Marca tem cantos em L, número e contorno de papel; efeito tem ícone e nome; leitor tem iniciais. Fio pode ser vermelho, azul ou preto com contorno | Percurso completo em tons de cinza |
| **Texto** | 100, 125, 150 e 200%; em 200% os cartões viram lista e os papéis abrem em coluna | Nenhuma frase cortada em 200% |
| **Letra dos bilhetes** | Klee One pode ser trocada por Zen Kaku Gothic New | A confiança do autor aparece também em palavras |
| **Movimento** | "Reduzido" troca deslocamento, balanço e virada por corte seco | Nenhuma informação só na animação |
| **Retícula** | Pode sair da mesa. Dentro da página é arte; se cintilar, há uma versão em cinza liso | Teste em 100, 150 e 200% |
| **Leitor de tela** | Interface, falas, pauta, reunião, ficha e cartas com nome, papel e estado | Percurso só com leitor até a reunião |
| **Som** | Nenhuma pista só sonora; volumes separados | Jogar sem som |
| **Tempo** | Nenhum relógio em segundos. Falas esperam a pessoa | Deixar cada tela parada por dez minutos |
| **Memória** | A nota guarda as pontas; ao voltar, a mesa resume "onde você parou" | Retomar após um dia |
| **Precisão** | Alvos de 44 px ou mais; tolerância em volta de quadros pequenos | Marcar o menor quadro sem mira fina |
| **Escrita** | Sempre opcional. Erros de digitação são tolerados e a correção é por cartões | Concluir a nº 312 sem digitar |
| **Pistas** | Nenhuma depende de cor: o lenço tem uma onda bordada. Shiho usa capuz pontudo; Tetsu, gorro e ombros largos | Reconhecer os dois em miniatura e em cinza |

`[FATO]` Diretrizes de acessibilidade em jogos recomendam não passar informação essencial apenas por cor, permitir remapear controles e usar fonte padrão legível (U-04). `[FATO]` A referência do Xbox lista 26 px de altura para texto em console a 1080p e 18 px para PC, com ampliação até 200% (U-02). `[FATO]` A WCAG 2.2 pede alvos de 24 × 24 px no nível AA e 44 × 44 px no AAA, com exceções (U-06).

### Daltonismo: conta feita, teste pendente

`[FATO]` Uma meta-análise estima deficiência de visão vermelho-verde em cerca de 8% dos homens e 0,4% das mulheres de ascendência europeia (U-07). Para esta proposta, as cores passaram por uma simulação em script, com as matrizes de Machado et al. (2009) em severidade máxima, seguida da fórmula de contraste da WCAG. As matrizes foram digitadas de memória e devem ser conferidas na fonte. É cálculo sobre cores puras, **não teste com pessoas**.

| Par | Normal | Protanopia | Deuteranopia | Tritanopia |
|---|---:|---:|---:|---:|
| Marca vermelha no papel | 4,09 | 5,69 | 3,45 | 4,01 |
| Marca vermelha no preto da página | 3,67 | **2,57** | 4,41 | 3,70 |
| Azul alternativo `#1F6FD1` no papel | 4,81 | 4,22 | 5,22 | 4,18 |
| Azul alternativo no preto da página | 3,12 | 3,47 | **2,91** | 3,55 |
| Contorno de papel no preto da página | 14,99 | 14,62 | 15,21 | 14,85 |

`[INFERÊNCIA]` Sozinho, o vermelho cai abaixo de 3:1 sobre o preto em um dos casos, e o azul em outro. Por isso o **contorno de papel é obrigatório**, não enfeite. Todos os wireframes o usam.

### Limite honesto para pessoas cegas

A interface pode ser lida por leitor de tela, mas vários problemas são visuais. Uma descrição neutra de P5-Q4 ("a Sra. Oku à porta, rosto nítido") permite resolver A2; a de "quem está de que lado", em *Punho de Vidro*, pode ficar longa ou entregar a resposta. O MVP não deve ser anunciado como plenamente jogável sem visão. `[FATO]` Godot 4.5 trouxe suporte experimental a leitor de tela para controles de interface (U-09).

## 12. Telas e plataformas

### 12.1 Adaptação

| Formato | Arranjo |
|---|---|
| **1920 × 1080** | Mesmo desenho, 1,2 vez maior. A dupla ocupa cerca de 1130 × 800 px; as falas ficam entre 12 e 15 px na página inteira |
| **1600 × 900** | Referência destes wireframes |
| **1280 × 800, Deck** | Uma página como mapa e um quadro ampliado. Pauta abre por botão. Texto de interface de 17 px ou mais no wireframe |
| **3440 × 1440** | A página não passa da altura útil; a sobra lateral recebe a ficha e a segunda ponta |
| **Tablet, depois do MVP** | Paisagem parecida com o PC; retrato mostra uma página. Toque marca, segundo toque liga, pinça amplia. Sem gesto de sobrevoo |
| **Celular, não recomendado** | Só leitura quadro a quadro com página em miniatura. Comparar ritmo e duas pontas exigiria outra interface |

`[FATO]` Para o Deck, a Valve pede que o menor caractere não fique abaixo de 9 px em 1280 × 800 e recomenda o suporte a essa resolução (U-01). A tela 4.9 cumpre isso no texto de interface. As falas da **miniatura** ficam perto ou abaixo do limite, portanto o quadro ampliado e as falas em texto precisam estar abertos por padrão. A exigência só pode ser confirmada na avaliação da Valve e em aparelho físico.

### 12.2 Comparação de plataformas pela experiência

Notas de 1 a 5; 5 é melhor. São julgamento deste agente `[INFERÊNCIA]`, só sobre uso. Venda, custo técnico e publicação estão em [architecture.md](../technical/architecture.md) e devem entrar separadamente na matriz geral.

| Critério | Peso | PC | Navegador no PC | Steam Deck | Tablet | Console na TV | Celular |
|---|---:|---:|---:|---:|---:|---:|---:|
| Ler página e quadro | 25 | 5 | 5 | 3 | 4 | 3 | 1 |
| Marcar e ligar evidências | 25 | 5 | 5 | 4 | 4 | 3 | 2 |
| Conforto em sessão de 35 a 45 min | 15 | 5 | 4 | 4 | 4 | 4 | 2 |
| Recursos de acessibilidade | 15 | 4 | 3 | 3 | 3 | 4 | 3 |
| Pouca adaptação da interface | 20 | 5 | 4 | 4 | 3 | 3 | 1 |
| **Média ponderada** | 100 | **4,85** | **4,35** | **3,60** | **3,65** | **3,30** | **1,70** |

| Cenário (pesos na ordem da tabela) | PC | Navegador | Deck | Tablet | TV | Celular |
|---|---:|---:|---:|---:|---:|---:|
| Pesos iguais | 4,80 | 4,20 | 3,60 | 3,60 | 3,40 | 1,80 |
| Leitura em primeiro: 40/20/15/10/15 | 4,90 | 4,50 | 3,50 | 3,75 | 3,25 | 1,55 |
| Acessibilidade em primeiro: 20/20/15/30/15 | 4,70 | 4,10 | 3,50 | 3,55 | 3,45 | 1,95 |

**Recomendação:** desenhar para PC e adaptar ao Deck desde o começo. O navegador serve à demo de um caso. Tablet empata com o Deck em uso, mas exige toque e outra loja; fica para depois. Celular fica fora. PC lidera e celular fica por último nos quatro cenários; a ordem entre Deck, tablet e TV é sensível às notas.

## 13. Aceite e teste

### 13.1 Critérios de aceite

| ID | Critério |
|---|---|
| UX-1 | Marcar, ligar e escolher efeito exige no máximo 3 ações quando as pontas estão na mesma dupla |
| UX-2 | Ligar páginas distantes não exige lembrar nem segurar botão |
| UX-3 | Toda fala chega a 20 px de fonte no quadro ampliado, em 1600 × 900 e 1280 × 800 |
| UX-4 | Percurso completo da nº 312 só com teclado e só com controle |
| UX-5 | Percurso compreensível em tons de cinza e com texto em 200% |
| UX-6 | Nenhuma tela mostra valor de qualidade, confiança ou soma de pontos |
| UX-7 | Dias, promessas, imposições e risco para o autor aparecem antes de fechar o calendário |
| UX-8 | O foco está sempre visível e volta ao lugar depois de fechar uma folha |
| UX-9 | O jogo não valida a prova antes da reunião |
| UX-10 | Desfazer funciona em cada passo até a reunião; as opções mudam até fechar o calendário |
| UX-11 | A interface nunca revela o número de problemas nem qual nota pesa mais |
| UX-12 | Na primeira leitura, a única ação sobre a página é dobrar o canto |
| UX-13 | Nenhuma saída, nem a ideia de mentira, aparece antes da resposta do autor e do bloco de recados |
| UX-14 | Todo recado é confirmado antes de virar pedido, e nenhum recado não entendido gasta a linha |
| UX-15 | O percurso completo pode ser feito sem digitar |
| UX-16 | Toda imposição avisa a queda de confiança antes de confirmar |

### 13.2 Roteiro de usabilidade

**Material:** páginas do Caso A e telas impressas ou trocadas por uma pessoa da equipe. Não exige software. **Pessoas:** 8, sendo 4 que leem mangá e 4 que não leem; ao menos 2 com alguma necessidade de acesso. Duração de 45 min. A amostra encontra problemas, não mede o público. Metas são `[HIPÓTESE]`.

| Etapa | Pedido à pessoa | O que observar | Meta |
|---|---|---|---|
| 1. Abertura, 3 min | "Deixe a tela confortável e comece." | Encontra o texto maior? | 7 de 8 sem ajuda |
| 2. Ordem, 5 min | "Aponte a ordem dos quadros da página 5." | Acerto antes e depois da faixa | Todos após a faixa |
| 3. Leitura, 7 min | "Leia e conte a história." | Onde volta, amplia ou desiste | Conta quem era Oku |
| 4. Marcar, 8 min | "Mostre algo que incomodou e prove." | Entende as duas pontas? Lê os cartões? | 6 de 8 formam uma nota |
| 5. Página distante, 5 min | "Ligue a página 4 à página 1." | Perde a primeira ponta? | 6 de 8 sem voltar atrás |
| 6. Reunião, 5 min | Antes das saídas: "O que houve às nove e meia?" Depois: "Resolva com Natsume." | Chega sozinha à mentira? Escreve ou vai aos cartões? Diferencia ouvir de impor? | 6 de 8 explicam a diferença com suas palavras |
| 7. Banca, 5 min | "Por que a luminária mudou?" | Cita um quadro ou inventa um número? | 6 de 8 citam o quadro |
| 8. Conversa, 7 min | "Que jogo é este? O que cansou?" | Usa "formulário", "planilha", "aplicativo"? | No máximo 2 de 8 |

**Não ajudar** durante três minutos. Registrar a primeira interpretação dos quatro cartões antes de explicá-los. Repetir as etapas 4 e 5 no Deck físico quando houver protótipo. Copiar cada recado como foi escrito: as frases alimentam o dicionário do pedido livre.

**Sinais para refazer:** a maioria acha que o cartão é resposta de múltipla escolha; alguém não lê mangá e desiste antes da página 4; o fio é confundido com desenho do autor; ou a pauta vira o centro da atenção no lugar da página.

## 14. Fontes

Acesso em 2026-12-29. Todas com profundidade **resultado de busca**: os sites da Valve, Xbox, W3C e Game Accessibility Guidelines foram tentados e a rede os bloqueou.

| ID | Título | URL |
|---|---|---|
| U-01 | Steamworks Documentation: Steam Deck compatibility | https://partner.steamgames.com/doc/steamdeck/compat |
| U-02 | XAG 101: Text display | https://devdocs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display.md |
| U-03 | XAG 112: UI navigation; XAG 113: UI focus handling | https://devdocs.xbox.com/gaming/accessibility/xbox-accessibility-guidelines/112 · https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/113 |
| U-04 | Game Accessibility Guidelines, nível básico | https://gameaccessibilityguidelines.com/basic/ |
| U-05 | What's New in WCAG 2.2 (2.5.7, Dragging Movements) | https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ |
| U-06 | Understanding SC 2.5.8: Target Size (Minimum) | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| U-07 | Worldwide prevalence of red-green color deficiency | https://pubmed.ncbi.nlm.nih.gov/22472762/ |
| U-08 | Exploring New Ways of Reading Comics; The best UX for comics so far | https://bookriot.com/2017/12/05/new-ways-reading-comics/ · https://uxdesign.cc/the-best-ux-for-comics-so-far-b0c75bc76c03 |
| U-09 | Godot 4.5 release | https://godotengine.org/releases/4.5/ |

O buscador não identificou qual dos dois artigos de U-08 contém a ressalva sobre perda de contexto; a frase deve ser conferida antes de citação externa.
