// Entende o pedido digitado em três partes: o alvo (faca, cara, lua...), o valor (pelo cabo,
// chorando...) e a intenção (pedir, proibir, reclamar, perguntar). Sem rede e sem IA.
(() => {
const sem = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])\1{2,}/g, '$1');
// Jeito de digitar no celular.
const GIRIA = { pra: 'para', pro: 'para o', q: 'que', vc: 'voce', ta: 'esta', tah: 'esta', tava: 'estava', n: 'nao', naum: 'nao', tbm: 'tambem', eh: 'e', td: 'tudo', msm: 'mesmo', pq: 'por que', porque: 'por que' };
const limpa = (s) => sem(s).replace(/\bñ\b/g, 'nao').replace(/[a-z]+/g, (w) => GIRIA[w] || w);

// nome: como o autor chama o assunto. alvo: como o editor o cita. v: os valores, cada um com o que o denuncia.
const r = (s) => new RegExp(`\\b(?:${s})`);
const A = {
  faca: { nome: 'a faca', alvo: r('faca|facao|lamina|cabo|dedo'), v: {
    ponta: r('de ponta|faca pontuda'), colher: r('colher'), duas: r('faca a mais|duas facas|segunda faca|mais uma faca|outra faca'),
    sem: r('sem (a )?faca|(guarda|guarde|tira|tire|tirar|remove|remova|some com|esconde)\\w* (a |essa )?faca|larga\\w* (a )?faca|nenhuma faca|faca nenhuma|(nao precisa|nao devia|nao deveria|nao era para) (de |estar com |ter )(a |uma )?faca'),
    cabo: r('(so|apenas) (tem )?uma faca|uma faca so|pelo cabo|no cabo|madeira|perder o dedo|se cortar|segur\\w+ (a faca )?(direito|certo|corretamente|do jeito certo)|lado certo|lado errado da (faca|mao)|vira\\w* (a |essa )?faca|inverte\\w* (a |essa )?faca|arruma a mao .{0,14}faca|segur\\w+ (a |essa )?(faca )?errad\\w+|virada errad\\w+|cortar o dedo|vai (se )?cortar|se machucar|(muda|troca)\\w* a pegada|lamina .{0,10}na mao|jeito (que|de) .{0,14}segur\\w+|cabeca para baixo|dedos? .{0,14}na lamina|esta (segurando|pegando) .{0,14}(pela|na) lamina|mao .{0,8}(esta )?na lamina|cabo'),
    lamina: r('pela lamina|na lamina|pelo fio|pela ponta|lamina') } },
  fogo: { nome: 'o fogo', alvo: r('fogo|fogareu|chama|fogao|caldo|panela|ferv'), v: {
    baixo: r('a?baix\\w+ .{0,14}(fogo|chama)|(fogo|chama)\\b.{0,20}\\b(baix|fraquinh)\\w+|chama mais baix\\w+|baixinh\\w+|fogo (baix\\w+|frac\\w+)|(a)?baix\\w+ o fogo|(diminu|reduz)\\w* o fogo|menos fogo'), alto: r('fogareu|fogo (esta |muito )?(alto|forte)|aument\\w+ o fogo|mais fogo|labareda'),
    apagado: r('(corta|para)\\w* (com )?o fogo|fogo pode parar|apag\\w*|fogao desligado|(acabou|sem) (o )?gas\\b|deslig\\w*|sem fogo|sem chama|fri[oa]\\b|gelad\\w+|nao esquenta'),
    aceso: r('taca\\w* fogo|nao (to |estou )?ve\\w+ (a )?chama|acend\\w*|aces[oa]|lig[ua]\\w*|com fogo|com chama|esquent\\w*|ferv\\w+') } },
  nivel: { nome: 'a tigela', alvo: r('tigela|sopa|caldo|prato|cumbuca|comida|ramen|comer|bebeu|comeu'), v: {
    transbordando: r('entorn\\w*|transbord\\w*|derram\\w+|vaze\\b|vazand\\w+'), quase: r('(?<!(tira|tire|tirar|remove) (es[sz]e |este |o )?)restinho|um gole|um golinho|quase nada'),
    metade: r('metade|meia (tigela|sopa|cumbuca)|meio cheia|quase (vazia|cheia)|(?<!mais )um pouco'),
    vazia: r('ainda (esta )?chei\\w+|(esta )?chei\\w+ ainda|(tira|tire|tirar|remove)\\w* (es[sz]e |este |o )?rest(o|inho)\\b|rasp[ae] (a |o )?(tigela|prato)|(nao|nunca) (\\w+ )?deix\\w+ (nada de )?resto|sem resto|(tigela|prato) .{0,20}limp[oa]\\b|raspad[oa] (a |o )?(tigela|prato)|raspou (a |o )?(tigela|prato)|nao sobrou nada|ja jantou|(tigela|prato) limpinh\\w+|limpou o prato|comida (ja )?acabou|sem sopa nenhuma|tomou tudo|(tira|tire|tirar)\\w* (a |o )?(sopa|comida|caldo)|ainda (tem|esta com) (a )?(sopa|comida|caldo)|vazi\\w*|esvazi\\w*|sem (a )?sopa|sem nada|comeu tudo|bebeu tudo|acabou|terminou|ja (comeu|bebeu)'),
    cheia: r('capricha\\w* (n[ao] )?(sopa|caldo|tigela|comida|prato|porcao)|(tigela|prato) (esta )?precisa(ndo)? de \\w+|serve\\w* (mais|outra)|mais um pouco|complet\\w+ (a |o )?(tigela|prato|cumbuca)|bota mais\\b|cade (o |a )?(ramen|caldo|sopa|comida)|mais (comida|sopa|caldo|ramen)|(poe|ponha|bota|bote|coloca|coloque) (mais )?(a |o )?(comida|sopa|caldo)|(falt\\w+|cade) (o |a )?(caldo|sopa|comida)|chei[ao]|ench\\w+|com sopa|sopa na tigela') } },
  cara: { nome: 'a expressão', alvo: r('lingua\\b|cara\\b|rosto|expressao|feicao|semblante|olhar|boca|olhos\\b|olhinhos'), v: {
    encanto: r('encantad\\w+|maravilhad\\w+|olh\\w+ brilhando'), cansaco: r('bocej\\w+|acabad[oa]|esgotad[oa]|cansad\\w+|exaust\\w+|com sono|de sono|sonolent\\w+'), vergonha: r('vergonha|envergonhad\\w+|corad\\w+|corar|timid\\w+|sem graca'), duvida: r('nao (esta )?entendendo|com duvida|desconfiad\\w+|em duvida|confus\\w+|pe atras|nao acredit\\w+'),
    choro: r('olh\\w+ marejad\\w+|marejad\\w+|em prantos|pranto|desab\\w+|chor\\w+|lagrim\\w+|berreiro|triste\\w*|tristonh\\w+'), raiva: r('brab[oa]|pistola|nervos\\w+|bravao|bravona|cara fechada|cara feia|fecha\\w* a cara|com raiva|raiva|brav\\w+|brig\\w+|furios\\w+|irritad\\w+|zangad\\w+|puto|puta|odio|bufando'),
    deboche: r('(mostr\\w+ a )?lingua( (para |de )?fora)?|deboch\\w+|zombando|zoando|tirando sarro|provocando'),
    riso: r('sorri\\w*|risada|gargalhad\\w+|feliz|alegre|rindo|gargalh\\w+|ri\\b|rir\\b|contente|animad\\w+'), surpresa: r('(cara )?de uau|leva\\w* (um )?susto|queixo caido|cara de susto|boquiabert\\w+|surpres\\w+|espant\\w+|chocad\\w+|olhos? arregalad\\w+'), medo: r('aterroriz\\w+|medao|tremer|tremendo|terror nos olhos|medo|assust\\w+|apavorad\\w+|pavor|susto|desesperad\\w+|se borrando'),
    calma: r('enxug\\w+|sem careta|cara exagerada|tranquil\\w+|serena?o?\\b|calm\\w+|acalm\\w+|seri[ao]\\b|neutr\\w+|normal|sem expressao|inexpressiv\\w+'),
    dor: r('com dor|de dor|sentindo dor|tem que doer|doendo|machucad\\w+'), orgulho: r('orgulh\\w+|confiante|se achando|convencid\\w+|marrent\\w+'), aberta: r('boca aberta') } },
  gesto: { nome: 'o gesto', alvo: r('dedo\\b|gesticul\\w+|gesto|maos?\\b|bracos?\\b|tapa\\w* a boca|acen\\w+'), v: {
    aponta: r('apont\\w+'), peito: r('no peito|no coracao'), queixo: r('no queixo|pensando|pensativ\\w+'), boca: r('na boca|tapa\\w* a boca'), erguida: r('levant\\w+ a mao|mao (erguida|levantada|para cima)|acen\\w+'), parado: r('(guard[ae]|abaix[ae])\\w* (es[sz]e |o )?dedo|gesticulando demais|mao parada|(tira|tire|tirar|remove)\\w* (o |esse )?gesto|(abaix|baix)\\w+ (a |o )?(mao|braco)|bracos? parados?|maos? paradas?|sem gesto') } },
  vista: { nome: 'a posição', alvo: r('posicao|de lado|de frente|de costas|de perfil|virad\\w+|perfil|costas'), v: {
    perfil: r('de perfil|de lado'), costas: r('de costas|as costas'), frente: r('de frente|(vira\\w*|olh\\w+) .{0,12}para (a )?gente'), virar: r('outro lado|vira\\w* (ela|ele)\\b') } },
  atmosfera: { nome: 'o clima', alvo: r('clima|atmosfera|lembranca|flashback|amarelad\\w+|sepia'), v: { limpo: r('(tira|tire|tirar|remove)\\w* (o |a |esse |essa |este )?(amarelad\\w+|sepia)|volta\\w* (para o |ao )presente|(ja|isso) e hoje\\b|sem (a )?(lembranca|clima)|(tira|tire|tirar|remove|remova)\\w* (a |o |esse |essa )?(lembranca|clima|flashback)|nao (e|eh) (mais )?(uma )?lembranca|sem clima'), lembranca: r('lembranca|flashback|anos atras|amarelad\\w+|sepia\\b'), chuva: r('chuvos\\w+|faz chover'), brilho: r('brilhinh\\w+|estrelinhas?'), sombrio: r('terror|assustador|dark|ar pesado|pesadao|sinistr\\w+') } },
  cenario: { nome: 'o cenário', alvo: r('cenario|fundo|lugar'), v: { liso: r('fundo branco|sem (o )?fundo|(tira|tire|remove)\\w* (o |esse )?fundo') } },
  lua: { nome: 'a lua', alvo: r('lua\\b|luar'), v: {
    crescente: r('crescente'), vermelha: r('lua (vermelha|de sangue)|lua .{0,14}vermelh\\w+|lua de vermelho'), duas: r('duas luas|mais uma lua|outra lua'), nova: r('lua (nova|apagada|preta)|apag\\w+ o brilho'),
    sem: r('nada de lua|lua .{0,14}sumir|(esconde|esconda)\\w* (a |essa )?lua|ceu sem lua|sem (a )?lua|nao tem (lua|luar)|sem luar|(tira|tire|tirar|remove|some com)\\w* (a |essa )?lua'),
    minguante: r('minguando|fininh\\w+|minguante|meia lua|lua pela metade|lua menor|minguad\\w+|mingu\\w+'),
    cheia: r('lua cheia|lua redonda|lua inteira|redond\\w+|cheia') } },
  mancha: { nome: 'a mancha', alvo: r('rabisco\\w*|mancha|caderno|pagina|sujeira|borrao|cafe'), v: {
    tinta: r('tinta'), rasgo: r('rasg\\w+'), desenho: r('es[sz]e desenho\\b|rabisco|desenho n[oa] (pagina|caderno)'),
    sem: r('sem (a )?mancha|limp\\w+|(tira|tire|tirar|remove|apaga|some com)\\w* (a |o |essa |esse )?(mancha|sujeira|borrao)|nao (era para|devia|deveria) ter (\\w+ )?mancha'),
    com: r('so (uma |a )?mancha|com (a )?mancha|sujo\\b|(cade|falt\\w+|sumiu|volta|devolve)\\w*.*(mancha|borrao)|suj[ae]\\w*|manchad\\w+') } },
  par: { nome: 'os hashi', alvo: r('hashi|palitinho|palito|talher|par\\b|pares'), v: {
    nenhum: r('(?<!(visitante|ele) (esta )?)sem (os )?(hashi|palit\\w+)|(hashi|palitinho|palito) nenhum'), tres: r('tres par\\w*|sao tres'), cruzado: r('cruz\\w+|em x\\b'),
    um: r('(hashi|palito) extra|um (hashi|palito) so|so (ela|ele) (tem|usa|come com) (o )?(hashi|palit\\w+)|(tira|tire) (o )?(hashi|palito) (extra|a mais|sobrando)|(hashi|palit\\w+) (sobrando|a mais)|so um par|(?<!mais |falt\\w{1,4} )um par|so um(?! (golinho|pouco|restinho))|um so|apenas um|tira\\w* (um|o segundo)|so o dela'), dois: r('um para (ela|a hana) e (um|outro) para (o )?(visitante|ele)|cada um .{0,10}(hashi|palit\\w+)|(visitante|ele) (esta )?sem (o )?(hashi|palit\\w+)|outro par|precisa de (outro|mais um)|falt\\w+ (o |um )?(hashi|palit\\w+|par)|dois|segundo par|mais um par|par a mais') } },
  sombra: { nome: 'a sombra', alvo: r('sombra|vulto|silhueta|cadeira'), v: {
    gato: r('(sombra|vulto) de (um )?gato'), duas: r('duas sombras'),
    sem: r('sem (a )?sombra|(tira|tire|tirar|remove|apaga|some com)\\w* (a |o |essa |esse )?(sombra|vulto|silhueta)|(sombra|vulto|silhueta) .{0,20}(sair|sai\\b|some)|sem silhueta'), com: r('uma sombra so\\b|so uma sombra|sombra demais|com (a )?sombra|(cade|falt\\w+|poe|bota|coloca) (\\w+ )?(a |o |um |uma )?(sombra|vulto)') } },
  barba: { nome: 'a barba', alvo: r('pelos\\b|barba|barbud\\w+|barbei\\w+'), v: {
    sem: r('(tira|tire)\\w* (os )?pelos|barbei[ae]|de barba mas nao|sem ess[ae] barba|sem (a )?barba|(tira|tire|tirar|remove)\\w* (a |essa )?barba|rasp[ae]\\b|barbead\\w+|(faz|faca|fazer) a barba'),
    com: r('barba nel[ea]|tem barba|pelos da barba|cara lisa|sem barba, erro|devia ter barba|com (a )?barba|barbud\\w+|(poe|ponha|bota|coloca|colocar|devolve|cade|volta|perdeu|sumiu)\\w* (com )?(a )?barba|barba (\\w+ )?sumiu|raspou (a )?barba') } },
  hora: { nome: 'o céu', alvo: r('ceu|hora\\b|horario|janela|tempo\\b'), v: {
    entardecer: r('entardec\\w+|fim d[ea] tarde|tardinha|por do sol'), amanhecer: r('amanhecendo|nascer do sol'), tempestade: r('tempestade|temporal|chuva na janela'), nevoa: r('nevoa|neblina|fumac\\w+'),
    noite: r('noite|madrugada|noturn\\w+|anoitec\\w+|escur\\w+|lua\\b'), dia: r('de dia|dia\\b|sol\\b|ensolarad\\w+|amanhec\\w+|manha\\b|clar[oa]\\b|clare\\w+') } },
  farol: { nome: 'o farol', alvo: r('farol|luz|lampada|lanterna|feixe'), v: {
    fraco: r('enfraquec\\w*|(luz|feixe)\\b.{0,20}\\bfra(c|qu)\\w+|fraquinh\\w+|(diminu|reduz|abaix)\\w* a luz'), vermelho: r('vermelh\\w+'),
    apagado: r('queim\\w+|luz morreu|nao (esta )?funciona\\w*|mata (essa |a )?luz|nada de luz|apag\\w*|deslig\\w*|sem (a )?luz|escur\\w+'), aceso: r('(farol|luz|feixe) (\\w+ )?(forte|inteir[oa])|aument\\w+ a luz|(luz|feixe)\\b.{0,14}mais forte|deixa\\w* (mais )?forte|ilumin\\w+|acend\\w*|aces[oa]|lig[ua]\\w*|brilhar|com (a )?luz') } },
  fala: { nome: 'a fala', alvo: r('baloes|mudo\\b|fala\\b|falas|balao|texto|frase|dialogo|legenda|escrito|falando|falar\\b|cala a boca'), v: {
    sem: r('(nao tem|sem) voz\\b|quiet\\w+|(el[ea]) (e|esta) mud[oa]\\b|(apaga|tira|corta)\\w* o que (el[ea] )?(disse|falou)|sem (a )?(fala|balao|texto|frase|legenda)|(tira|tire|tirar|remove|apaga|corta)\\w* (a |o |essa |esse )?(fala|balao|texto|frase|legenda)|calad[oa]|sem baloes|deixa mudo|apaga a frase|em silencio|silencio|cala a boca|ninguem (\\w+ )?falar|falando demais|(dialogo|texto|balao|fala) (esta )?sobrando') , outra: r('(troca|muda)\\w* (a )?(fala|frase)') } },
  dono: { nome: 'o punho de vidro', alvo: r('vidro|punho|mao\\b|braco|soco|cristal'), v: {
    carne: r('mao de carne|mao normal|sem (o )?(punho de )?vidro|tira\\w* (o )?vidro|de carne'), tora: r('tora(?! (nao|sem) )|grandao(?! (nao|sem) )|loiro|gigante dele'), daigo: r('(tora|grandao) .{0,12}(punho|vidro) errado|era (no|do) (daigo|moreno|magr\\w+)|(tora|grandao) (nao (tem|usa|e|era)|sem) .{0,16}vidro|daigo|magr\\w+|moreno|protagonista|de vidro|cristal|(devolve|cade|falt)\\w* (o )?(punho de )?vidro|vidro (sumiu|faltou)|sumiu o vidro') } },
  pose: { nome: 'o Tora', alvo: r('(a|essa|da|na|de) guarda\\b|tora|grandao|grandalhao|gigante|loiro|pose|braco'), v: {
    encarada: r('encar\\w+|parado olhando|so olh\\w+|fica olhando'), bloqueio: r('defesa\\b|(a|essa|da|na|de) guarda\\b|defend\\w+|bloque\\w+'), joelhos: r('joelh\\w+|ajoelh\\w+'), chute: r('chut\\w+'), corrida: r('corre\\w*|corra\\b'), rugido: r('ruge|rugi\\w+|gritando'),
    caindo: r('desacordad\\w+|desmai\\w+|caido|cai\\w*|caindo|caiu|derrub\\w+|nocaute|no chao|pro chao|para o chao|apanhou|tomb\\w+|perdeu'), comemora: r('festa\\b|comemor\\w+|vitoria|ganhou|venceu|braco\\w* para cima'), ataca: r('atac\\w+|pra cima|para cima d[oe]|(partir|parte|vai|ir) para cima|(da|dar) um soco|salt\\w+|pul[ao]\\w*|bate\\w*|(da|dar|solta\\w*|manda\\w*) um golpe') } },
  linhas: { nome: 'as linhas de ação', alvo: r('linha|traco|movimento|velocidade|riscos?\\b'), v: {
    muitas: r('enche de (risco|linha)\\w*|linhas demais|muit\\w+ linhas?|mais linhas|exager\\w+'),
    sem: r('poluid\\w+|limpa\\w* (esse |essa |o |os )?(traco|risco\\w*)|chega de (risco|linha)|menos (risco|linha)\\w*|sem (as )?linha|(tira|tire|tirar|remove)\\w* (as |essas )?linha|(deixa|fica)\\w* (\\w+ )?parad[oa]\\b'), com: r('da movimento|linhas de acao|(muito|tudo|ta|esta) parad[oa]|com (as )?linha|mais movimento|velocidade|(poe|bota|coloca)\\w* (as )?linha') } },
  som: { nome: 'a onomatopeia', alvo: r('silenci\\w+ o quadro|crac\\b|estrondo|onomatopeia|barulho|som\\b|letra\\w* grande|efeitos? sonoros?|essas letras|boom'), v: {
    sem: r('(tira|tire|tirar|remove)\\w* (es[sz]e |o )?(ploc|boo?m)\\b|nem um som|nenhum (som|barulho)|sem efeitos? sonoros?|silenci\\w+|sem (o )?(som|barulho|onomatopeia)|(tira|tire|tirar|remove|apaga|some com)\\w* (o |a |esse |essa |essas |as |muito )?(som|barulho|onomatopeia|boom|crac|estrondo|letras|efeito sonoro)|nao quero (\\w+ )?(som|barulho|onomatopeia|efeito sonoro)|mud[oa]\\b'),
    fraco: r('(som|barulho) (fraco|baixo|menor)|(som|barulho) .{0,14}(grande|alto) demais|ploc|barulhinho'), enorme: r('(som|barulho) (enorme|maior|mais alto)|aument\\w+ o (som|barulho)|boom|estrondo'),
    com: r('com (o )?(som|barulho|onomatopeia)|(poe|bota|coloca)\\w* (o |um |a )?(som|barulho|onomatopeia|efeito sonoro)|(cade|falt\\w+) (o |um )?(som|barulho)') } },
  preto: { nome: 'o quadro preto', alvo: r('preto|quadro|ver o (punho|soco)'), v: {
    mostrar: r('(quero )?ver o (punho|soco)|desenh\\w+ o soco|nao da (para )?ver|mostr\\w+ (o )?soco|clare\\w+|tira\\w* o preto|desenh\\w+ o soco'), preto: r('tudo preto|todo preto|preto|escur\\w+') } },
  rachas: { nome: 'as rachaduras', alvo: r('rachadura|rachad|trinca|racha\\b'), v: {
    1: r('(?<!mais )uma\\b|1\\b|so uma'), 2: r('duas|2\\b|dois'), 3: r('tres|3\\b') } },
  revelar: { nome: 'a porta', alvo: r('porta|quem\\b|pessoa|mao\\b|rosto'), v: {
    rosto: r('mostr\\w+ (o rosto|a cara|quem)|rosto|a cara'), mao: r('so a mao|esconde\\w*|batente') } },
  lado: { nome: 'os lados', alvo: r('lados?\\b|espelhad'), v: {
    lado: r('(troc\\w+|invert\\w+) (os |as )?(lutador\\w*|personage\\w+|dois|eles|de lugar)|(troc\\w+|invert\\w+|vir[ae]\\w*|mud\\w+) (o |os |de )?lados?|lado (errado|certo|contrario|trocado)|(do )?outro lado|ao contrario|invertid\\w+') } },
  enquadra: { nome: 'o enquadramento', alvo: r('enquadr\\w+|camera|angulo|zoom'), v: {
    perto: r('perto|aproxim\\w+|zoom|close|maior|amplia\\w*'), espelho: r('espelh\\w+|inverte o (quadro|desenho)|ao contrario o desenho'),
    inclinado: r('inclin\\w+|entort\\w+|tort[oa]'), cinza: r('preto e branco|sem cor|tira\\w* (a|as) cor(es)?|cinza'), normal: r('(enquadramento )?normal|como antes|sem efeito') } }
};

const CARAS = { furiosa: 'raiva', encanto: 'encanto', sono: 'cansaco', vergonha: 'vergonha', desconfiada: 'duvida', chorando: 'choro', chora: 'choro', bravo: 'raiva', sorriso: 'riso', sorri: 'riso', assustado: 'medo', susto: 'medo', surpresa: 'surpresa', calma: 'calma', serio: 'calma', triste: 'choro', fala: 'aberta', deboche: 'deboche', dor: 'dor', orgulho: 'orgulho' };
// De que assunto e valor é cada opção de quadro.
function chave(op) {
  const m = op.muda || {};
  if (op.id in CARAS) return ['cara', CARAS[op.id]];
  if ('atmosfera' in m) return ['atmosfera', m.atmosfera || 'limpo'];
  if ('ideia' in m) return ['ideia', m.ideia];
  if (/^(cen|feixe)_/.test(op.id)) return op.id.startsWith('cen') ? ['cenario', op.id.slice(4)] : ['farol', op.id === 'feixe_fraco' ? 'fraco' : 'vermelho'];
  if (/^jan_/.test(op.id)) return ['hora', { salaTarde: 'entardecer', salaChuva: 'tempestade', salaNevoa: 'nevoa' }[m.cena]];
  if (/^(gesto|vista)_/.test(op.id)) return op.id.split('_');
  if (op.id === 'calar' || op.id === 'mudo') return ['fala', 'sem'];
  if (op.id === 'mentira' || op.id === 'narra') return ['fala', 'outra'];
  if (op.id === 'combarba' || op.id === 'sembarba') return ['barba', op.id === 'combarba' ? 'com' : 'sem'];
  if (op.id === 'rosto' || op.id === 'mao') return ['revelar', op.id];
  if ('enquadra' in m) return ['enquadra', m.enquadra || 'normal'];
  if ('zoom' in m) return ['enquadra', 'perto'];
  if ('ceu' in m) return ['hora', m.ceu || 'dia'];
  if (m.cena === 'sala' || m.cena === 'salaDia') return ['hora', m.cena === 'sala' ? 'noite' : 'dia'];
  if (m.cena) return ['farol', m.cena === 'apagado' ? 'apagado' : 'aceso'];
  if ('faca' in m) return ['faca', m.faca];
  if ('fogo' in m) return ['fogo', typeof m.fogo === 'string' ? m.fogo : m.fogo ? 'aceso' : 'apagado'];
  if ('nivel' in m) return ['nivel', m.nivel];
  if ('lua' in m) return ['lua', m.lua];
  if ('mancha' in m) return ['mancha', typeof m.mancha === 'string' ? m.mancha : m.mancha ? 'com' : 'sem'];
  if ('par' in m) return ['par', typeof m.par === 'string' ? m.par : m.par ? 'dois' : 'um'];
  if ('sombra' in m) return ['sombra', typeof m.sombra === 'string' ? m.sombra : m.sombra ? 'com' : 'sem'];
  if ('vidro' in m) return ['dono', m.vidro ? m.dono : 'carne'];
  if ('pose' in m) return ['pose', m.pose.split('.')[0]];
  if ('linhas' in m) return ['linhas', typeof m.linhas === 'string' ? m.linhas : m.linhas ? 'com' : 'sem'];
  if ('som' in m) return ['som', typeof m.som === 'string' ? (m.som === 'ploc' ? 'fraco' : 'enorme') : m.som ? 'com' : 'sem'];
  if ('preto' in m) return ['preto', m.preto ? 'preto' : 'mostrar'];
  if ('rachas' in m) return ['rachas', String(m.rachas)];
  return [op.id, op.id];
}

const NEGA = /\b(desfaz\w*|engol\w+|enxug\w+|para com|some com|sumir com|nada de|limp[ae] (?=(a |essa )?(nevoa|neblina))|nao|nao pode (estar|ser|ficar)|sem|nem|nunca|jamais|tira|tire|tirar|remove|remova|remover|para de|parar de|pare de|deixa de (estar|ser|ficar)|menos|chega de|em vez de|ao inves de)\b/;
const QUEIXA = /\bnao (era|deveria|devia|tinha|seria|e para|e|pode)\b|\bera para\b|\b(deveria|devia|tinha que|tem que|precisa|podia|poderia)\b|\bpor que (?=\w)|\bcade\b|\bfalt(a|ou|ando)\b/;
const RUIM = /\b(errad[oa]|estranh[oa]|esquisit[oa]|ruim|fei[oa]|nao faz sentido|nao combina|nao bate|incomoda|problema|absurdo|nada a ver)\b/;
const ELOGIO = /\b(gostei|adorei|amei|otimo|otima|lindo|linda|perfeit[oa]|ficou (bom|boa)|esta (bom|boa|certo|certa|otimo)|show|massa|incrivel)\b/;
const DEMAIS = /\bdemais\b|\bmuito\b.*\bpara\b/;

// O contrário natural de um valor, quando existe: reclamar de um é pedir o outro.
const OPOSTOS = { atmosfera: { lembranca: 'limpo' }, nivel: { cheia: 'vazia', vazia: 'cheia' }, faca: { lamina: 'cabo', cabo: 'lamina' }, som: { enorme: 'fraco', fraco: 'enorme' }, dono: { tora: 'daigo' }, lua: { cheia: 'minguante', minguante: 'cheia' }, fogo: { apagado: 'aceso', aceso: 'apagado', alto: 'baixo', baixo: 'alto' }, hora: { dia: 'noite', noite: 'dia' }, farol: { apagado: 'aceso', aceso: 'apagado' }, barba: { sem: 'com', com: 'sem' }, vista: { costas: 'frente' }, mancha: { sem: 'com', desenho: 'com' } };
const VOCABULARIO = ('sorrindo chorando chorar assustado apagado apagar acende acender noite minguante crescente tigela vazia cheia vidro comemora caindo chuva chovendo barba lamina mancha caderno '
  + 'expressao sombra onomatopeia linhas perfil costas apontando monstro fantasma explosao brilho sombrio lembranca entardecer tempestade neblina raiva triste feliz surpresa vergonha panela caldo joelhos colher').split(' ');
function quase(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}
// Terminações (chora/chorar, cheio/cheia) já casam pelas raízes: só corrige erro no miolo.
// Palavras de verdade que ficam a uma letra de outra: não são erro de digitação.
const PALAVRAS = new Set('calado calada caido corar mancar janela panela canela manha mancha chega cheia chuta chuva fazia vazia pagar apagar barra barba banho marcha mancar corta porta certo perto linha linda limpa limpo sombra lombra pernas pedra poeira praia praga'.split(' '));
const corrige = (t) => t.replace(/[a-z]{5,}/g, (w) => VOCABULARIO.includes(w) || PALAVRAS.has(w) ? w : VOCABULARIO.find((v) => v.slice(0, -1) !== w.slice(0, -1) && quase(w, v) && !v.startsWith(w) && !w.startsWith(v)) || w);
// "Ela não chora", "tira a névoa", "muita linha": o editor recusou o que está no quadro sem dizer o que quer.
// Estes são os valores de descanso de cada assunto, em ordem de preferência.
const NEUTRO = { atmosfera: ['limpo'], cara: ['calma'], gesto: ['parado'], som: ['enorme', 'com'], linhas: ['com', 'sem'], farol: ['aceso'], fogo: ['baixo', 'aceso'], nivel: ['cheia'], faca: ['cabo', 'lamina'], pose: ['encarada', 'ataca', 'bloqueio'], hora: ['noite'], mancha: ['sem'], sombra: ['sem'] };
const MENOS = /\b(demais|muit[oa]s?|diminu\w+|abaix\w+|menos|reduz\w*)\b/;

// Lê a mensagem inteira contra as opções do quadro. ops: [{op, i, k: [assunto, valor], agora: já está assim}].
// Devolve { fazer: [opções], duvida: assunto, ausente: assunto, proibiu, queixa, elogio }.
function entender(texto, ops, assunto) {
  // "Tá no cara errado": ali o cara é gente, não a expressão.
  const t = corrige(limpa(texto)).replace(/\bnao (e|era) para (apontar|brigar|chorar|sorrir|rir|comemorar|chutar|gritar|correr)\b/g, 'para de $2').replace(/\bum para (ela|a hana) e (um|outro) para (o )?(visitante|ele)\b/, 'dois pares').replace(/\bnao (pode|deve|devia|deveria) (ter|haver)\b/g, 'sem').replace(/\b(no|o|do|pro|outro) cara (?=errad|cert)|\boutro cara\b/g, (m) => m.replace('cara', 'lutador')), presentes = [...new Set(ops.map((o) => o.k[0]))];
  const queixa = QUEIXA.test(t) || RUIM.test(t);
  const res = { fazer: [], duvida: null, ausente: null, proibiu: false, queixa, elogio: ELOGIO.test(t) && !queixa, pergunta: queixa || t.includes('?') };
  const cortes = t.split(/[.;!?\n,]+|\bmas\b|\bporem\b|\be (?=tira|tem|deixa|poe|bota|coloca|faz|muda|troca|acende|apaga|quero|com |sem |[oa]s? (?!outr)|um |uma )/).map((x) => x.trim()).filter(Boolean);
  // "que barba é essa? tira": o verbo solto volta para o assunto. "tira o barulho e as linhas": o verbo vale para os dois.
  const partes = [];
  for (const x of cortes) {
    if (partes.length && /^(tira|tire|remove|apaga|some)( (isso|ai|dai|logo))?$/.test(x)) partes[partes.length - 1] = `tira ${partes[partes.length - 1]}`;
    else if (partes.length && /^([oa]s?|um|uma) /.test(x) && /^(tira|tire|remove|remova|some com)\b/.test(partes.at(-1)) && !/\b(e|esta|fica|tem)\b/.test(x)) partes.push(`tira ${x}`);
    else partes.push(x);
  }
  // "Ela tá muito séria, faz sorrir": a primeira metade só descreve, quem manda é a segunda.
  for (let i = partes.length - 2; i >= 0; i--) if (/^((ele|ela|isso|[oa] \w+) )?(esta|ta) /.test(partes[i]) && /^(faz|faca|deixa|poe|ponha|bota|coloca|muda)\b/.test(partes[i + 1])) partes.splice(i, 1);
  // "Tira esse sorriso, ele tá apavorado", "para de comemorar, ele caiu": a segunda metade é o pedido.
  for (let i = partes.length - 2; i >= 0; i--) if (/^(tira|tire|para de|pare de)\b.*\b(sorriso|riso|sorrir|rir|comemor\w+)/.test(partes[i]) && /^(ele|ela|o tora|o gigante) (esta |ja )?(apavorad|assustad|com medo|com raiva|caiu|caido|apagou|desmaiou)/.test(partes[i + 1])) partes.splice(i, 1);
  // "Céu limpo" com névoa no quadro é tirar a névoa.
  if (ops.some((o) => o.agora && o.k[0] === 'hora' && o.k[1] === 'nevoa')) for (let i = 0; i < partes.length; i++) partes[i] = partes[i].replace(/.*(\bceu\b.{0,20}\blimpo\b|\blimp[ae] o ceu\b).*/, 'tira a nevoa');
  // A resposta a uma pergunta do autor vale primeiro para o assunto dela.
  const ordem = assunto && presentes.includes(assunto) ? [assunto, ...presentes.filter((a) => a !== assunto)] : presentes;
  const usados = new Set(), soAssunto = [];
  for (const parte of partes) {
    // Trocar as pessoas de lugar não é espelhar o quadro: sem essa opção, o autor diz que não dá.
    if (!presentes.includes('lado') && /\b(invert|troc)\w* (os |as )?(lutador|personage|dois|eles|de lugar)/.test(parte)) { res.ausente = 'lado'; continue; }
    let citados = ordem.filter((a) => A[a]?.alvo.test(parte));
    // "close na cara" é câmera, "a cara dela de frente" é posição: a cara ali não é o assunto.
    if (/\b(close|zoom|camera|de frente|de costas|de perfil|para a gente)\b/.test(parte)) citados = citados.filter((a) => a !== 'cara');
    if (/\b(chega|chegar) (mais )?perto|\bzoom\b/.test(parte)) citados = citados.filter((a) => a !== 'gesto');
    let achou = false;
    for (const a of ordem) {
      if (usados.has(a)) continue;
      // "O lado errado da faca" fala da faca, não de trocar os lados do quadro.
      if (a === 'lado' && /\b(faca|cabo)\b/.test(parte)) continue;
      // Um valor só vale se o assunto foi citado, ou se nenhum outro assunto do quadro foi.
      if (citados.length && !citados.includes(a)) continue;
      const doAssunto = ops.filter((o) => o.k[0] === a);
      let valor = null, onde = 0, tam = 0, casou = '';
      // Entre dois valores que a frase toca, fica o que o quadro oferece. "Muda para o cabo" aponta o destino.
      const destino = /\b(?:muda|troca|passa|vira|volta)\w* .{0,20}?\bpara (?:o |a )?(.+)$/.exec(parte);
      const achados = Object.entries(A[a]?.v || {}).map(([v, re]) => [v, re.exec(parte), destino && re.test(destino[1])]).filter((x) => x[1]);
      const melhor = achados.find((x) => x[2]) || achados.find((x) => doAssunto.some((o) => o.k[1] === x[0])) || achados[0];
      if (melhor) { valor = melhor[0]; onde = melhor[1].index; tam = melhor[1][0].length; casou = melhor[1][0]; }
      // Palavras próprias da opção (falas inteiras, por exemplo).
      for (const o of doAssunto) for (const p of o.op.palavras || []) {
        const m = new RegExp(`\\b${limpa(p)}${p.length <= 3 ? '\\b' : ''}`).exec(parte);
        if (m && (valor === null || (limpa(p).includes(' ') && m[0].length > tam))) { valor = o.k[1]; onde = m.index; tam = m[0].length; }
      }
      // O nome do lutador só fala do vidro quando a frase fala do vidro ou manda passar: "o Tora tá bravo" não muda o dono.
      if (a === 'dono' && valor !== null && /\b(esquerda|direita)\b|^(?!.*\b(vidro|punho|mao|braco|cristal|soco|passa|muda|troca|poe|bota|coloca|bote|ponha)\b).*\b(tora|daigo|moreno|magr\w+|loiro|grandao)\b\s+(?!errad)\w/.test(parte)) valor = null;
      // "Mais uma rachadura" soma uma à que está no quadro.
      if (a === 'rachas' && !/\bnao\b/.test(parte) && /\bmais (uma|outra|1)\b|\bmais (rachadura|trinca)|\b(aument\w+|falta\w*) .{0,8}(rachadura|trinca)/.test(parte)) { const n = Number(doAssunto.find((o) => o.agora)?.k[1]); if (n && n < 3) valor = String(n + 1), onde = 0, casou = ''; }
      // "O Daigo está no chão" não mexe na pose do Tora.
      if (a === 'pose' && /\bdaigo\b/.test(parte) && !/\b(tora|grandao|gigante|loiro)\b/.test(parte)) valor = null;
      // O vidro sumiu e a frase não diz de quem é: volta para o dono do quadro, não sempre para o Daigo.
      if (a === 'dono' && doAssunto.some((o) => o.semVidro) && !/\b(daigo|moreno|magr\w+|protagonista|tora|grandao|loiro|gigante|tira|tire|carne|estour\w+)\b/.test(parte) && /\b(cade|falt\w+|esquec\w+|devolv\w+|volta\w*|bot[ae]|poe|ponha|coloc\w+|sumiu|sem|de vidro|tem que|aguent\w+)\b/.test(parte)) {
        const dele = doAssunto.find((o) => !o.agora && o.dele);
        if (dele) { res.fazer.push(dele); usados.add(a); achou = true; break; }
      }
      // Com o caldo já derramando, "cheia demais" pede a tigela cheia na medida, não vazia.
      if (a === 'nivel' && doAssunto.some((o) => o.k[1] === 'transbordando' && o.agora) && /chei\w+ demais|muito chei|escorr\w+|(caindo|saindo) para fora/.test(parte)) {
        const medida = doAssunto.find((o) => o.k[1] === 'cheia' && !o.agora);
        if (medida) { res.fazer.push(medida); usados.add(a); achou = true; break; }
      }
      if (valor === null) continue;
      // Sem "medo" no cardápio, cara assustada é a de surpresa, e o contrário.
      const irma = { medo: 'surpresa', surpresa: 'medo' }[valor];
      if (a === 'cara' && irma && !doAssunto.some((o) => o.k[1] === valor) && doAssunto.some((o) => o.k[1] === irma)) valor = irma;
      achou = true;
      // "Ele não tinha barba?" é cobrança de quem sentiu falta, não proibição.
      const antes = /\bnao tinha\b/.test(parte) && t.includes('?') ? '' : parte.slice(0, onde), negado = NEGA.test(antes) !== (DEMAIS.test(parte) && valor !== 'muitas' && a !== 'fala' && !casou.includes('demais'));
      // Se o valor não está entre as opções, é porque o quadro já está assim.
      // Duas opções do mesmo valor (chorando e triste): recusar o que já está no quadro pede outra coisa, não a irmã.
      const alvo = doAssunto.find((o) => o.k[1] === valor && !o.agora), jaE = !alvo || (negado && doAssunto.some((o) => o.k[1] === valor && o.agora));
      const outros = doAssunto.filter((o) => o.k[1] !== valor && !o.agora);
      const contrario = outros.find((o) => o.k[1] === OPOSTOS[a]?.[valor]) || (outros.length === 1 ? outros[0] : null);
      const descanso = contrario || (NEUTRO[a] || []).map((v) => outros.find((o) => o.k[1] === v)).find(Boolean);
      const oposto = outros.find((o) => o.k[1] === OPOSTOS[a]?.[valor]);
      // O vidro "no lutador errado": vai para o outro.
      const trocado = a === 'dono' && /errad|\boutro\b/.test(parte) && doAssunto.find((o) => ['tora', 'daigo'].includes(o.k[1]) && !o.agora);
      // Descreveu o que está lá ("o fogo tá apagado"): é queixa, mas o autor confirma antes.
      const descreve = jaE && !res.elogio && !negado && (/\b(esta|ta|tem|ficou|continua|como|sem)\b/.test(parte) || t.includes('?')) && parte.split(' ').length > 2 && !/\b(suja|rasga|cruza|quero|pinta|acende|acenda|apaga|apague|deixa|deixe|coloca|coloque|poe|ponha|bota|bote|faz|faca|tira|tire|muda|mude|liga|ligue|desliga|desligue|adiciona|quero|enche|esvazia)\b/.test(parte);
      let quer = null;
      if (trocado) quer = trocado;
      // "O Tora não consegue atacar assim": diz o que não dá, não o que ele faz no lugar.
      else if (a === 'pose' && /\bnao (consegue|tem como|da para)\b/.test(parte)) res.duvida = a;
      // Fogão apagado e caldo derramando são defeito: descrever já é reclamar.
      else if (jaE && !res.elogio && !negado && descanso && ((a === 'fogo' && valor === 'apagado') || (a === 'nivel' && valor === 'transbordando')) && /^((o|a|esta|ta|ficou|continua) )*(entorn|derram|vaz|transbord)|\b(fogo|fogao|tigela|sopa|caldo|ela|isso) (esta|ficou|continua) |^(esta|ta) (entorn|derram|vaz|transbord)/.test(parte)) quer = descanso, res.pergunta = true;
      else if (jaE && !res.elogio && (negado || NEGA.test(antes) || MENOS.test(parte)) && !/\bnao pode\b/.test(antes)) quer = descanso, res.pergunta = true;
      // "Não aponta", "ela não pode apontar": qualquer que seja o gesto no quadro, é abaixar a mão.
      else if (negado && a === 'gesto' && descanso?.k[1] === 'parado') quer = descanso;
      else if (queixa) quer = NEGA.test(antes.replace(QUEIXA, '')) || (/\bnao pode\b/.test(antes) && !(jaE && a !== 'pose')) ? null : alvo || (jaE ? (/\b(falt\w+|cade|devolve|volta)\b/.test(parte) ? null : descanso) : contrario);
      else if (/\bnao (esquenta|ferve|cozinha|funciona|da para|faz sentido)\b/.test(parte) && contrario) quer = contrario, res.pergunta = true;
      // Só dizer o que está no quadro ("a lua tá cheia") não é ordem: o autor confirma antes de mexer.
      else if (descreve && descanso && /\?|\b(sem|ainda|continua|como)\b/.test(parte)) quer = descanso, res.pergunta = true;
      else if (negado) {
        if (jaE) quer = descanso;
        // "Fogo alto demais", "não pode segurar pela lâmina", "o Tora não tem vidro": o contrário é o pedido.
        else if (oposto && (DEMAIS.test(parte) || a === 'dono' || /\bnao (pode|deveria|devia)\b|\bmenos\b/.test(antes))) quer = oposto;
        else if (/\bnao (pode|deveria|devia)\b|\bmenos\b/.test(antes)) res.duvida = a;
        else { res.proibiu = true; usados.add(a); break; }
      } else if (alvo) quer = alvo;
      else if (res.elogio) break;
      if (quer) res.fazer.push(quer), usados.add(a);
      else if (!res.duvida) res.duvida = a, res.jaEsta = jaE && !negado && !descreve;
      break;
    }
    if (!achou) soAssunto.push(...citados.map((a) => [a, parte]));
    if (!achou && !citados.length) {
      const fora = Object.keys(A).find((a) => !presentes.includes(a) && a !== 'enquadra' && a !== 'revelar' && A[a].alvo.test(parte));
      if (fora) res.ausente = res.ausente || fora;
    }
  }
  // Citou o assunto sem dizer o que quer: com um só caminho, é ele; com vários, o autor pergunta.
  for (const [a, parte] of soAssunto) {
    if (usados.has(a) || res.elogio) continue;
    const livres = ops.filter((o) => o.k[0] === a && !o.agora), um = livres.length === 1 ? livres[0] : null;
    const atual = Object.keys(A[a].v).find((v) => !livres.some((o) => o.k[1] === v) && ops.some((o) => o.k[0] === a && o.k[1] === v));
    const poe = /\b(da|linhas de acao|precisa de um|volta|perdeu|sumiu|coloca|coloque|poe|ponha|bota|bote|adiciona|devolve|cade|falta|faltou|tem que ter|precisa de)\b/.test(parte);
    const naoQuer = /\b(nao era para ter|nao deveria ter|nao devia ter|nao pode ter|nao e para ter)\b/.test(parte);
    const arruma = /\b(arruma|arrume|corrig\w+|corrij\w+|conserta|conserte|ajeita)/.test(parte);
    // "Ele não tinha barba?": pergunta de quem sentiu falta.
    const cobra = /\bnao tinha\b/.test(parte) && t.includes('?') && livres.find((o) => o.k[1] === 'com');
    const menos = MENOS.test(parte) && (NEUTRO[a] || []).map((v) => livres.find((o) => o.k[1] === v)).find(Boolean);
    const trocado = a === 'dono' && /errad|\boutro\b/.test(parte) && livres.find((o) => ['tora', 'daigo'].includes(o.k[1]));
    const some = /\b(tira|tire|tirar|remov\w+|some com|apag\w+|guard[ae]\w*|larg[ae]\w*|escond\w+|mata\b|nada de|silenci\w+|sobrando|sumir com|da fim|corta|sem ess[ae]s?|sem [oa]s?\b|nao precisa de|nao devia estar com)\b/.test(parte) && livres.find((o) => ['sem', 'nenhum', 'apagado', 'limpo', 'parado', 'carne'].includes(o.k[1]) && !(a === 'dono' && !/vidro/.test(parte)));
    const escolhe = cobra || menos || trocado || some || (naoQuer && livres.find((o) => o.k[1] === 'sem'))
      || (poe && livres.find((o) => ['com', 'aceso'].includes(o.k[1])))
      || (a === 'faca' && (poe || /\b(com a faca|faltou)\b/.test(parte)) && ops.some((o) => o.agora && o.k[0] === 'faca' && ['sem', 'colher'].includes(o.k[1])) && livres.find((o) => o.k[1] === 'cabo'))
      || (arruma && livres.find((o) => o.k[1] === OPOSTOS[a]?.[atual]))
      // Com várias variações no quadro, a queixa vale para o liga/desliga.
      || (queixa && livres.find((o) => ['com', 'aceso', 'apagado'].includes(o.k[1])))
      || (um && !(poe && um.k[1] === 'sem') && (queixa || poe || arruma || NEGA.test(parte) || /\b(muda|mude|troca|troque)/.test(parte)) && um);
    if (escolhe) res.fazer.push(escolhe), usados.add(a);
    else if (!res.duvida && livres.length) res.duvida = a;
  }
  if (res.fazer.length && res.duvida && usados.has(res.duvida)) res.duvida = null;
  return res;
}
globalThis.RP = Object.assign(globalThis.RP || {}, { semantica: { entender, chave, limpa, nome: (a) => A[a]?.nome || 'isso' } });
})();
