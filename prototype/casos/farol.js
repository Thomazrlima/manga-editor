// O Farol de Sal, de Ibuki Natsume: monta o caso no formato do motor, com os quadros de caso.js.
(() => {
const RP = globalThis.RP, K = RP.caso, A = () => RP.arte;
const falaDe = (q) => q.fala || [];
const ABRE = {
  '1-1': 'A abertura! Demorei um dia inteiro nesse mar.', '1-2': 'A Shiho voltando ao lugar onde tudo aconteceu.', '2-1': 'A lente. É o mistério da série.', '2-2': 'O dedo no sal. Quis que desse para sentir.', '2-3': 'O Tetsu chegando sem avisar.', '2-4': 'A Shiho desconfiando dele.',
  '3-1': 'As mãos vazias: ele não tem nada a esconder. Será?', '3-2': 'A chave do avô. Essa fala é importante.', '3-3': 'O lenço na prateleira, ao lado do retrato do Shun.', '3-4': 'O Tetsu pensando se conta ou não.', '4-1': 'A lembrança começa aqui, na chuva.', '4-2': 'O feixe na água. Meu quadro favorito.',
  '4-3': 'Aqui ele conta o fim daquela noite.', '4-4': 'O barco. Foi difícil desenhar isso.', '5-1': 'De volta à sala.', '5-2': 'A Shiho querendo saber quem era.', '5-3': 'O Tetsu lembrando do lenço.', '5-4': 'Uma mão no batente. Quem é, só na próxima página.',
  '6-1': 'Ela entra para buscar o que é dela.', '6-2': 'A cara de quem não acredita.', '6-3': 'A confissão. Desenhei ela bem pequena.', '6-4': 'A Shiho ligando os pontos.', '7-1': 'O arrependimento da Oku.', '7-2': 'A chave mudando de mãos.',
  '7-3': 'A mão fechando. Sem falar nada.', '7-4': 'Ainda não é perdão. Achei mais honesto.', '8-1': 'As duas acendendo a lâmpada.', '8-2': 'A luz voltando!', '8-3': 'O gancho para o próximo: a luva.'
};
const CARAS = [['chorando', 'Fazer chorar', ['chora', 'lagrima']], ['bravo', 'Com raiva', ['raiva', 'brav']], ['sorriso', 'Sorrindo', ['sorri', 'feliz', 'alegre', 'rindo']], ['serio', 'Sério', ['serio', 'seria']], ['triste', 'Triste', ['triste', 'tristonh']], ['fala', 'Boca aberta', ['boca aberta']], ['assustado', 'Com medo', ['medo', 'assust', 'susto', 'apavorad']]];
// Muda um campo de todo mundo do quadro: [quem, x, tamanho, cara, virado, vista, gesto].
const todos = (q, i, v) => ({ gente: q.gente.map((a) => { const n = a.slice(); n[i] = typeof v === 'function' ? v(n[i]) : v; return n; }) });
const GESTOS = [['aponta', 'Apontando', 'apont'], ['peito', 'Mão no peito', 'no peito'], ['queixo', 'Mão no queixo', 'no queixo'], ['boca', 'Mão na boca', 'na boca'], ['erguida', 'Mão erguida', 'mao erguida'], ['parado', 'Braços parados', 'bracos parados']];
const VISTAS = [['frente', 'De frente', 'de frente'], ['perfil', 'De perfil', 'de perfil'], ['costas', 'De costas', 'de costas']];
function maisOpcoes(q) {
  if (!q.gente || !q.gente.length) return [];
  const o = [], igual = (i, v, padrao) => q.gente.every((a) => (a[i] || padrao) === v);
  for (const [g, rotulo, palavra] of GESTOS) if (!igual(6, g)) o.push({ id: 'gesto_' + g, rotulo, muda: todos(q, 6, g), palavras: [palavra] });
  for (const [v, rotulo, palavra] of VISTAS) if (!igual(5, v, 'frente')) o.push({ id: 'vista_' + v, rotulo, muda: todos(q, 5, v), palavras: [palavra] });
  o.push({ id: 'vista_virar', rotulo: 'Virar de lado', muda: todos(q, 4, (x) => (x ? 0 : 1)), palavras: ['outro lado'] });
  return o;
}
// Levar o quadro para outro lugar. Vale em qualquer quadro, faça sentido ou não.
const CENARIOS = [['cais', 'No cais', 'cais'], ['escada', 'Na escada', 'escada'], ['porta', 'Na porta', 'porta'], ['rocha', 'Nas pedras', 'pedras'], ['noite', 'Céu de noite', 'ceu aberto'], ['liso', 'Fundo liso', 'fundo liso'], ['trama', 'Fundo rosado', 'fundo rosa'], ['abertura', 'Mar aberto', 'no mar']];
// Numa cena de noite, o mar e as pedras vão junto para a noite.
const AO_AR = ['rocha', 'abertura', 'pedras'];
const cenariosDe = (q) => { const noite = q.ceu === 'noite' || !['salaDia', 'abertura', 'rocha'].includes(q.cena); return CENARIOS.filter(([c]) => c !== q.cena).map(([c, rotulo, p]) => ({ id: 'cen_' + c, rotulo, muda: { cena: c, ...(noite && AO_AR.includes(c) ? { ceu: 'noite' } : {}) }, palavras: [p] })); };
function opcoesDe(id, q) {
  const o = [];
  if (q.cena === 'sala' || q.cena === 'salaDia') {
    const dia = q.cena === 'salaDia';
    o.push({ id: 'noite', rotulo: 'Janela de noite', muda: { cena: 'sala' }, palavras: ['noite', 'lua', 'tira o sol'] });
    for (const [c, rotulo, p] of [['salaTarde', 'Janela ao entardecer', 'entardec'], ['salaChuva', 'Chuva na janela', 'chuva na janela'], ['salaNevoa', 'Sala com névoa', 'nevoa']]) o.push({ id: 'jan_' + c, rotulo, muda: { cena: c }, palavras: [p] });
    o.push({ id: 'dia', rotulo: 'Janela de dia', muda: { cena: 'salaDia' }, palavras: ['de dia', 'sol', 'amanhec'], quebra: dia ? undefined : ['Mei', 'Amanheceu do nada?'] });
  }
  if (q.cena === 'abertura' || q.cena === 'rocha') {
    o.push({ id: 'noite', rotulo: 'Deixar de noite', muda: { ceu: 'noite' }, palavras: ['noite', 'escur', 'lua', 'anoitec'] });
    for (const [c, rotulo, p] of [['entardecer', 'Fim de tarde', 'entardec'], ['amanhecer', 'Amanhecendo', 'amanhecendo'], ['tempestade', 'Tempestade', 'tempestade'], ['nevoa', 'Névoa', 'nevoa']]) o.push({ id: 'ceu_' + c, rotulo, muda: { ceu: c }, palavras: [p] });
    o.push({ id: 'dia', rotulo: 'Deixar de dia', muda: { ceu: null }, palavras: ['de dia', 'sol', 'amanhec', 'claro'] });
  }
  if (q.cena === 'feixe' || q.cena === 'apagado') {
    o.push({ id: 'apagar', rotulo: 'Farol apagado', muda: { cena: 'apagado' }, palavras: ['apag', 'sem luz', 'deslig', 'escur'], quebra: id === '4-2' ? ['Kiyo', 'Cadê o feixe de que ele fala?'] : undefined });
    o.push({ id: 'acender', rotulo: 'Farol aceso', muda: { cena: 'feixe' }, palavras: ['acend', 'aceso', 'liga'] });
    o.push({ id: 'feixe_fraco', rotulo: 'Luz fraca', muda: { cena: 'feixeFraco' }, palavras: ['luz fraca', 'feixe fraco'] }, { id: 'feixe_vermelho', rotulo: 'Luz vermelha', muda: { cena: 'feixeVermelho' }, palavras: ['vermelh'] });
  }
  if (K.temTetsu(q)) {
    const com = (b) => q.gente.map((a) => Object.assign(a.slice(), { 0: a[0] === 'tetsu' || a[0] === K.SEM_BARBA ? (b ? 'tetsu' : K.SEM_BARBA) : a[0] }));
    o.push({ id: 'combarba', rotulo: 'Com barba', muda: { gente: com(true) }, palavras: ['com barba', 'devolve a barba', 'cade a barba', 'poe a barba', 'bota a barba', 'tinha barba', 'tinha uma barba'] });
    o.push({ id: 'sembarba', rotulo: 'Sem barba', muda: { gente: com(false) }, palavras: ['sem barba', 'tira a barba'], quebra: K.semBarba(q) ? undefined : ['Kenta', 'Cadê a barba do pescador?'] });
  }
  if (q.gente && q.gente.length && !K.temTetsu(q)) for (const [expr, rotulo, palavras] of CARAS) o.push({ id: expr, rotulo, muda: { gente: q.gente.map((a) => Object.assign(a.slice(), { 3: expr })) }, palavras });
  o.push(...maisOpcoes(q));
  o.push(...cenariosDe(q));
  if (falaDe(q).length) o.push({ id: 'calar', rotulo: 'Sem fala', muda: {}, fala: [], palavras: ['tira a fala', 'tira o balao', 'sem fala', 'silencio'] });
  return o;
}
// Enquadramentos que o motor de arte acrescenta ao texto de caso.js: zoom = [fator, x, y]; vista 'tres' = três quartos.
const com = (id, vista, gesto) => K.QUADROS[id].gente.map((a) => [a[0], a[1], a[2], a[3], a[4], vista, gesto]);
const CAMERA = {
  '1-2': { gente: com('1-2', 'perfil').map((a) => Object.assign(a, { 1: .15 })) }, '2-4': { gente: com('2-4', 'tres', 'aponta'), zoom: [1.12, .66, .6] }, '3-2': { gente: com('3-2', 'tres', 'peito') },
  '3-4': { gente: com('3-4', 'perfil') }, '4-1': { gente: com('4-1', 'costas') }, '5-1': { gente: com('5-1', 'tres', 'erguida') }, '5-2': { gente: com('5-2', 'perfil') },
  '5-4': { gente: [], obj: 'batente' }, '6-2': { gente: com('6-2', undefined, 'boca'), zoom: [1.7, .5, .6] }, '6-3': { gente: com('6-3', undefined, 'peito'), zoom: [1.25, .5, .5] }, '6-4': { gente: com('6-4', 'tres', 'queixo') },
  '7-1': { gente: com('7-1', 'perfil', 'boca'), zoom: [1.3, .36, .58] }, '7-4': { zoom: [1.18, .66, .6] }, '8-1': { gente: [['shiho', .2, .8, 'serio', 0, 'perfil'], ['oku', .82, .8, 'triste', 1, 'perfil']] }
};
// Mesmo lugar, outra câmera: `v` escolhe o canto do cenário (arte.js) e `zoom` o corte. Só desenho, não mexe nas regras.
const VISTA4 = { '3-4': { v: 'b' }, '4-2': { v: 'longe' }, '4-3': { v: 'perto' }, '5-1': { v: 'c' }, '6-1': { v: 'd' }, '7-4': { v: 'b' } };
const VISTA5 = { '1-1': { v: 'baixo' }, '1-3': { v: 'c' }, '2-1': { v: 'd' }, '2-2': { v: 'perto' }, '2-3': { v: 'b' }, '4-1': { v: 'poste' }, '4-2': { v: 'mare' } };
const VISTA6 = { '1-1': { v: 'longe' }, '1-2': { v: 'b' }, '1-3': { zoom: [1.55, .45, .62] }, '2-2': { v: 'c' }, '2-3': { zoom: [1.25, .5, .45] }, '3-1': { v: 'barco' }, '3-3': { v: 'longe' }, '4-1': { v: 'd' }, '4-2': { v: 'baixo' }, '4-3': { v: 'b' }, '5-1': { zoom: [1.12, .5, .4] }, '5-2': { v: 'poste' }, '5-3': { v: 'mare', zoom: [1.3, .5, .6] } };
const vistas = (Q, V) => Object.fromEntries(Object.entries(Q).map(([id, q]) => [id, { ...q, ...V[id] }]));
const QS = vistas(Object.fromEntries(Object.entries(K.QUADROS).map(([id, q]) => [id, { ...q, ...CAMERA[id] }])), VISTA4);
// Por cima de um quadro: o que só este capítulo tem.
const POR_CIMA = {
  // A mão de quem estava no barco.
  '4-4': (W, H) => `<g transform="translate(${W * .36},${H * .86}) scale(${Math.min(W, H) / 200})"><path d="M-8,12L-10,-8L-18,-24M-6,-6L-6,-34M2,-8L5,-34M8,-4L17,-27" fill="none" stroke="#1c2340" stroke-width="12" stroke-linecap="round"/><path d="M-8,12L-10,-8L-18,-24M-6,-6L-6,-34M2,-8L5,-34M8,-4L17,-27" fill="none" stroke="#fbe3d0" stroke-width="7" stroke-linecap="round"/><path d="M-30,14q10,-10 20,0q10,-10 20,0q10,-10 20,0" fill="none" stroke="#fdfcf7" stroke-width="4" stroke-linecap="round"/></g>`
};
const quadros = {};
for (const [id, q] of Object.entries(QS)) quadros[id] = { t: q.t || 'cheio', alt: q.alt, fala: falaDe(q), titulo: q.titulo, sub: q.sub, casco: q.nome, comento: ABRE[id], estado: { cena: q.cena, ...(q.gente ? { gente: q.gente } : {}), ...(q.ideia ? { ideia: q.ideia } : {}) }, opcoes: opcoesDe(id, q) };
for (const [id, c] of Object.entries(CAMERA)) Object.assign(quadros[id].estado, c);
// As páginas 4 são a lembrança: só elas levam a moldura desenhada no cenário.
for (const [id, q] of Object.entries(quadros)) if (id.startsWith('4-')) q.estado.moldura = true;
// Mostrar o rosto em 5-4 entrega a surpresa antes da virada.
quadros['5-4'].opcoes = [
  { id: 'rosto', rotulo: 'Mostrar o rosto', muda: { obj: '', gente: K.QUADROS['5-4'].gente }, palavras: ['rosto', 'cara', 'mostra quem'], quebra: ['Kiyo', 'Já vi quem era. Nem precisei virar a página.'] },
  { id: 'mao', rotulo: 'Só a mão', muda: { obj: 'batente', gente: [] }, palavras: ['so a mao', 'esconde', 'batente'] }
];
quadros['4-3'].opcoes.push({ id: 'mentira', rotulo: 'Fala: “Mas não apagou.”', muda: {}, fala: [['Tetsu', 'Mas não apagou.', 'td']], palavras: ['mas nao apagou', 'ele mente', 'mentiu'], ousada: ['Kiyo', 'Então quem apagou a luz?! Preciso do próximo.'], resposta: 'Então o farol ficou aceso... e alguém está mentindo. Ousado. Gostei:', humor: 'sorriso' });
quadros['6-3'].opcoes.unshift({ id: 'perto', rotulo: 'Chegar perto', muda: { zoom: [2.1, .5, .62] }, palavras: ['chega perto', 'chegar perto', 'aproxim', 'maior', 'close', 'zoom'] });
quadros['6-3'].porque = 'Ela está pequena porque é assim que se sente. Se eu chegar perto, vira discurso.';
const er = (quadro, certo, ok, ruim, dica, explica) => ({ quadro, certo, ok, ruim, dica, explica });
// Capítulo 5: o que saiu impresso vale. Se o Tetsu saiu sem barba, ele raspou.
// Capítulo 6: os erros agora são de detalhe (uma cara que não combina com a fala).
function terceiro(mem) {
  const raspou = mem.erradas.includes('2-1') ? !mem.raspou : !!mem.raspou;
  const tetsu = (b) => [[b ? 'tetsu' : K.SEM_BARBA, .5, .8, 'triste']];
  const Q = {
    '1-1': { t: 'alto', cena: 'feixe', alt: 'O farol aceso', titulo: 'O Farol de Sal', sub: 'Capítulo 6: O barco', fala: [], comento: mem.ideias.length ? 'Aquilo ainda ronda o farol. Os leitores não largam.' : 'O farol, inteiro. Último capítulo do arco.' },
    '1-2': { t: 'meio', cena: 'sala', gente: tetsu(!raspou), alt: 'Tetsu', comento: 'O Tetsu carregando a culpa dele também.', fala: [['Tetsu', 'Eu devia ter falado antes.', 'te']] },
    '1-3': { t: 'meio', cena: 'prateleira', alt: 'A prateleira com o retrato de Shun', comento: 'O retrato do Shun. Desenhei devagar.', fala: [['Shiho', 'Ele faria trinta.', 'te']] },
    '2-1': { t: 'cheio', cena: 'noite', gente: [['oku', .66, .8, 'sorriso']], alt: 'Oku na chuva', comento: 'A Oku sozinha depois de tudo.', fala: [['Narração', 'Oku chorou a noite inteira.', 'be']] },
    '2-2': { t: 'cheio', cena: 'sala', gente: tetsu(raspou), alt: 'Tetsu de novo', comento: 'Ele se despedindo.', fala: [['Tetsu', 'Vou buscar o barco.', 'td']] },
    '2-3': { t: 'cheio', cena: 'acender', gente: [['shiho', .2, .8, 'serio', 0, 'perfil'], ['oku', .82, .8, 'triste', 1, 'perfil']], alt: 'As duas acendem a lâmpada', comento: 'As duas de novo.', fala: [] },
    '3-1': { t: 'alto', cena: 'cais', gente: [['shiho', .3, .9, 'serio', 0, 'costas'], [raspou ? K.SEM_BARBA : 'tetsu', .68, 1, 'serio', 0, 'costas']], alt: 'Os dois olham o mar do cais', comento: 'De costas. Não precisa de cara.', fala: [['Tetsu', 'A maré está baixa.', 'te']] },
    '3-2': { t: 'meio', cena: 'salaDia', gente: [['shiho', .66, .85, 'triste', 0, 'perfil']], alt: 'Shiho espera junto à janela', comento: 'Ela esperando.', fala: [['Narração', 'Ainda era noite fechada.', 'be']] },
    '3-3': { t: 'meio', cena: 'rocha', obj: 'luva', alt: 'A luva deixada na pedra', comento: 'A luva fica. E ainda tem mais.', fala: [] },
    '4-1': { t: 'cheio', cena: 'sala', gente: [['oku', .5, .8, 'triste']], alt: 'Oku sozinha na sala', comento: 'A Oku sem a chave.', fala: [['Oku', 'A chave não é mais minha.', 'te']] },
    '4-2': { t: 'cheio', cena: 'feixe', alt: 'O farol aceso', comento: 'Aceso como no primeiro capítulo.', fala: [] },
    '4-3': { t: 'cheio', cena: 'sala', gente: [['shiho', .66, .8, 'sorriso']], alt: 'Shiho junto à janela', comento: 'A Shiho, enfim, desabando.', fala: [['Narração', 'Shiho chorou em silêncio.', 'be']] },
    '5-1': { t: 'alto', cena: 'abertura', alt: 'O mar do primeiro capítulo', comento: 'O mesmo mar da abertura do arco.', fala: [['Narração', 'Anoiteceu sobre o mar.', 'be']] },
    '5-2': { t: 'meio', cena: 'cais', gente: [['shiho', .5, .9, 'serio', 0, 'perfil']], alt: 'Shiho no cais', comento: 'O cais onde tudo começou.', fala: [] },
    '5-3': { t: 'meio', cena: 'rocha', obj: 'luva', alt: 'A luva na pedra, pela última vez', comento: 'Agora sim. Fim.', fala: [] }
  };
  return capituloDe(vistas(Q, VISTA6), mem, ['2-1', '2-2', '3-2', '4-3', '5-1'], raspou, {
    capitulo: 'Capítulo 6: O barco', canon: { raspou },
    pedeEnquadre: { quadro: '1-3', id: 'cinza', fala: 'Essa é uma lembrança do Shun. Tira a cor dela pra mim?', obrigado: 'Isso. Agora parece foto antiga:', post: ['Sr. Ueda', 'O retrato sem cor... tive que respirar.'] },
    eco: () => [],
    saudacao: mem.estilo ? 'Último do arco. Desta vez confia em mim.' : mem.passo > 0 ? 'Fim do arco, chefe. Lê com calma, os detalhes importam.' : 'Capítulo 6. Os leitores estão de olho em tudo.',
    erros: [
      er('2-1', (e) => ['chorando', 'triste'].includes(e.gente?.[0]?.[3]), ['Mei', 'Chorei junto com a velha.'], ['Mei', '“Chorou a noite inteira” e ela está sorrindo?'], 'A narração diz como ela passou a noite. O rosto mostra?', 'Oku chorou a noite inteira, mas sorri. O rosto tinha que ser triste ou chorando.'),
      er('2-2', (e) => K.semBarba(e) === raspou, ['Kenta', 'O Tetsu inteiro até o fim.'], ['Kenta', 'O pescador mudou de cara de novo!'], 'Compare o Tetsu com ele mesmo, páginas antes.', 'O Tetsu mudou de barba no meio do capítulo. Ele tinha que ficar como nas páginas antes.'),
      er('3-2', (e, fala) => e.cena === 'sala' || !fala.some((f) => /noite/i.test(f[1])), ['Mei', 'A noite não acabava nunca.'], ['Mei', '“Noite fechada” com o sol na janela?'], 'Confere a janela contra o que a narração diz.', 'A narração diz “noite fechada”, com sol na janela. Cabia a janela de noite.'),
      er('4-3', (e, fala) => ['chorando', 'triste'].includes(e.gente?.[0]?.[3]) || !fala.some((f) => /chorou/i.test(f[1])), ['Mei', 'A Shiho chorando me quebrou.'], ['Mei', '“Chorou em silêncio” sorrindo?'], 'Leia a narração e olhe a Shiho.', 'Shiho chorou em silêncio, mas sorri. O rosto tinha que chorar.'),
      er('5-1', (e, fala) => e.ceu === 'noite' || !fala.some((f) => /anoiteceu/i.test(f[1])), ['Kiyo', 'O mar da abertura, agora de noite. Que fecho.'], ['Kiyo', '“Anoiteceu” com o sol brilhando?'], 'A narração fala da hora. E o céu?', '“Anoiteceu”, mas o céu é de dia. O mar tinha que estar de noite.')
    ]
  });
}
function capituloDe(Q, mem, erradas, raspou, { capitulo, canon, saudacao, erros, eco, pedeEnquadre }) {
  const quadros = {};
  for (const [id, q] of Object.entries(Q)) {
    const estado = { cena: q.cena, ...(q.gente ? { gente: q.gente } : {}), ...(id === '1-1' && mem.ideias.length ? { ideia: mem.ideias[0] } : {}) };
    // Num quadro certo, mudar o cenário ou a barba estraga; num quadro com erro, não.
    const opcoes = opcoesDe(id, q).map((o) => {
      const barba = o.id === 'combarba' || o.id === 'sembarba';
      const difere = barba ? (o.id === 'sembarba') !== K.semBarba(q) : o.muda.cena && o.muda.cena !== q.cena;
      const quebra = erradas.includes(id) || !difere ? undefined : barba ? ['Kenta', 'O pescador mudou de cara no meio do capítulo?'] : ['Mei', 'O céu e a luz mudaram sozinhos?'];
      return { ...o, quebra };
    });
    quadros[id] = { t: q.t, alt: q.alt, fala: q.fala, titulo: q.titulo, sub: q.sub, comento: q.comento, estado, opcoes };
  }
  return {
    capitulo, canon, quadros, erros, eco, pedeEnquadre, estilo: null,
    // Os capítulos seguintes abrem de noite: a capa acompanha, com o farol aceso.
    capa: () => A().quadro({ cena: 'abertura', ceu: 'noite', dim: [320, 250] }),
    desenhar: (id, estado, W, H) => A().quadro({ ...Q[id], ...comEspaco(Q[id], estado), escala: .62, dim: [W, H] }),
    autor: { ...RP.casos.farol.autor, saudacao }
  };
}
function continuacao(mem, edicao) {
  if (edicao > 2) return terceiro(mem);
  const raspou = mem.erradas.includes('5-3'), mentira = mem.ousou.includes('4-3'), aceso = mem.erradas.includes('4-3');
  const [g1] = K.QUADROS['4-3'].gente || [], tetsu = (b) => [[b ? 'tetsu' : K.SEM_BARBA, .5, .8, 'neutro']];
  const shiho = [['shiho', .66, .78, 'assustado']];
  const Q = {
    '1-1': { t: 'alto', cena: 'feixe', alt: 'O farol aceso de novo', titulo: 'O Farol de Sal', sub: 'Capítulo 5: A luva', fala: [], comento: mem.ideias.length ? 'Você pôs aquilo no meu farol e os leitores escreveram. Então ficou.' : 'O farol aceso, um dia depois.' },
    '1-2': { t: 'meio', cena: 'noite', gente: [['shiho', .5, .7, 'triste']], alt: 'Shiho na chuva', comento: 'A Shiho sem dormir.', fala: [['Shiho', mentira ? 'Alguém mentiu. A luz não apagou.' : aceso ? 'Apagou ou não apagou? Ninguém entendeu.' : 'A luz voltou. A luva também.', 'te']] },
    '1-3': { t: 'meio', cena: 'sala', gente: tetsu(!raspou), alt: raspou ? 'Tetsu de barba feita' : 'Tetsu com a barba de sempre', comento: raspou ? 'Saiu sem barba na revista. Agora ele raspou. Não posso voltar atrás.' : 'O Tetsu de sempre, com a barba.', fala: [['Tetsu', raspou ? 'Raspei. Saiu até no jornal.' : 'Essa luva não é daqui.', 'te']] },
    '2-1': { t: 'cheio', cena: 'sala', gente: tetsu(raspou), alt: 'Tetsu olha a luva', comento: 'Ele reconhecendo a luva.', fala: [['Tetsu', 'Eu já vi essa costura.', 'td']] },
    '2-2': { t: 'cheio', cena: 'feixe', alt: 'O farol ainda aceso', comento: 'O susto: apagou de novo.', fala: [['Narração', 'E a lâmpada apagou.', 'be']] },
    '2-3': { t: 'cheio', cena: 'sala', gente: shiho, alt: 'Shiho assustada', comento: 'A dúvida.', fala: [['Shiho', 'Então quem está lá em cima?', 'te']] },
    '3-1': { t: 'alto', cena: 'escada', gente: [['shiho', .28, .9, 'serio', 0, 'perfil']], alt: 'Shiho sobe de novo', comento: 'Ela sobe mesmo assim.', fala: [['Shiho', 'Vou ver.', 'td']] },
    '3-2': { t: 'meio', cena: 'trama', gente: [['shiho', .5, .9, 'sorriso']], alt: 'O rosto de Shiho', comento: 'O rosto dela lá em cima.', fala: [['Narração', 'Shiho estava apavorada.', 'be']] },
    '3-3': { t: 'meio', cena: 'porta', gente: [[raspou ? K.SEM_BARBA : 'tetsu', .5, .9, 'serio', 0, 'tres', 'erguida']], alt: 'Tetsu à porta', comento: 'Ele não deixa ela ir só.', fala: [['Tetsu', 'Espera por mim.', 'te']] },
    '4-1': { t: 'alto', cena: 'cais', gente: [['shiho', .4, .9, 'serio', 0, 'costas']], alt: 'Shiho volta ao cais', comento: 'O cais de novo, como na lembrança dele.', fala: [] },
    '4-2': { t: 'meio', cena: 'rocha', obj: 'luva', alt: 'A marca da luva na pedra', comento: 'Onde a luva apareceu.', fala: [['Narração', 'Foi aqui.', 'be']] },
    '4-3': { t: 'meio', cena: 'salaDia', gente: [['shiho', .66, .8, 'serio']], alt: 'Shiho pensa junto à janela', comento: 'Ela juntando as peças.', fala: [['Narração', 'Já passava da meia-noite.', 'be']] }
  };
  return capituloDe(vistas(Q, VISTA5), mem, ['2-1', '2-2', '3-2', '4-3'], raspou, {
    capitulo: 'Capítulo 5: A luva', canon: { raspou },
    pedeEnquadre: { quadro: '4-2', id: 'perto', fala: 'Este quadro está frio. Você chega perto da luva?', obrigado: 'Agora dá pra sentir a pedra:', post: ['Kiyo', 'Aquela luva de pertinho. Gelei.'] },
    eco: (m) => m.erradas.includes('2-1') ? [raspou ? 'A barba do Tetsu voltou na revista: agora é a barba que vale.' : 'O Tetsu saiu sem barba: agora ele raspou.'] : [],
    saudacao: mem.estilo ? 'Capítulo 5. Ainda estou chateada com o que fizeram na confissão.' : mentira ? 'Chefe! Todo mundo quer saber quem mentiu. Fiz o capítulo 5 em cima disso.' : raspou ? 'Capítulo 5. O Tetsu agora não tem barba, né... saiu impresso.' : mem.passo > 0 ? 'Esgotou! Trouxe o capítulo 5 voando.' : 'Capítulo 5. Desta vez olha com carinho.',
    erros: [
      er('2-1', (e) => K.semBarba(e) === raspou, ['Kenta', 'É o mesmo Tetsu do começo ao fim.'], ['Kenta', raspou ? 'Ele não tinha raspado? A barba voltou em uma página!' : 'Cadê a barba dele outra vez?!'], 'Compare o Tetsu com o quadro anterior dele.', 'O Tetsu mudou de barba de um quadro para o outro. Vale a cara que ele tinha antes.'),
      er('2-2', (e, fala) => e.cena === 'apagado' || !fala.some((f) => /apagou/i.test(f[1])), ['Kiyo', 'O escuro daquele quadro me pegou.'], ['Kiyo', '“A lâmpada apagou” e ela está acesa?'], 'A narração fala da lâmpada. O quadro obedece?', 'A narração diz que a lâmpada apagou, e o farol segue aceso. Tinha que estar apagado.'),
      er('3-2', (e, fala) => e.gente?.[0]?.[3] === 'assustado' || !fala.some((f) => /apavorada/i.test(f[1])), ['Mei', 'O medo dela subiu a escada comigo.'], ['Mei', '“Apavorada” com esse sorriso?'], 'A narração diz o que ela sentia. O rosto concorda?', 'Shiho está apavorada, mas sorri. Cabia cara de medo.'),
      er('4-3', (e, fala) => e.cena === 'sala' || !fala.some((f) => /meia-noite/i.test(f[1])), ['Kiyo', 'Ela acordada de madrugada, pensando. Senti.'], ['Kiyo', '“Meia-noite” com esse sol todo?'], 'Confere a hora na narração e a luz na janela.', 'Passava da meia-noite, com sol na janela. Cabia a janela de noite.')
    ]
  });
}
// Quem fala em cima precisa de espaço: o personagem desce um pouco para o balão não cobrir o rosto.
function comEspaco(q, estado) {
  const emCima = (q.fala || []).some((f) => !f[2] || f[2][0] === 't');
  if (!emCima || estado.zoom || !estado.gente) return estado;
  return { ...estado, gente: estado.gente.map(([p, x, s, ...r]) => [p, x, (s || 1) * .86, ...r]) };
}
RP.casos.farol = {
  continuacao, opcoesDe,
  id: 'farol', ordem: 1, fila: 3, bocas: [[0, 37]], arroba: '@ibuki_n', tag: '#FarolDeSal',
  tom: {
    receio: { saudacao: 'Chefe... eu vi as vendas. Quase não mandei este capítulo.', duvida: 'De novo? Da última vez não ficou bom. Tem certeza mesmo?', refiz: 'Refiz. Espero que dessa vez seja isso:', gostei: 'Jura? Depois da última, eu precisava ouvir.', rotulo: '😞 Chateada com as últimas edições', porque: 'Porque era o que eu queria contar. Mas talvez eu não saiba mais.', cansou: 'Desculpa... não consigo mais hoje. Vai como está.', ideia: 'No meu farol?... Se você acha que salva. Olha:', estranha: 'Assim?... Se for para piorar, me avisa.', ufa: 'Obrigada. Achei que fosse apagar tudo.', fica: 'Tá... fica como está.', voltei: 'Voltei como estava. Pelo menos isso:', oi: 'Oi, chefe... foi tão ruim assim?', abre: ['Não sei se ficou bom.', 'Pode falar se estiver ruim.', 'Refiz três vezes e ainda não gosto.', 'Depois da última, nem sei.', 'Desculpa se estiver torto.'] },
    confia: { saudacao: 'Chefe! Depois da última, pode riscar à vontade.', duvida: 'Se é você falando, eu escuto... mas tem certeza?', refiz: 'Na hora. Você tem olho:', gostei: 'Eu sabia que você ia ver!', rotulo: '😄 Animada com as vendas', porque: 'Ah, adoro que você pergunte! É a lembrança de alguém. Se não dá pra sentir, me diz!', cansou: 'Hoje acabou a tinta, chefe! Mas fecha assim que tá bonito.', ideia: 'No meu farol?! Hahaha, bora. Olha:', estranha: 'Ousado, hein? Vai assim?', ufa: 'Ufa! Que bom, eu gostava.', fica: 'Combinado! Fica assim.', voltei: 'Prontinho, voltou:', oi: 'Oi, chefe! Viu que esgotou? O que achou desse?', abre: ['Esse eu fiz cantando.', 'Olha esse!', 'Tô tão feliz com este.', 'Os leitores vão amar.', 'Desenhei de uma vez só.'] }
  }, combina: ['fantasma', 'desastre'],
  eco: (m) => [
    m.erradas.includes('5-3') && 'O Tetsu saiu sem barba na revista: agora ele raspou de vez.',
    m.ousou.includes('4-3') && '“Mas não apagou.” virou mistério: o próximo capítulo procura quem mentiu.',
    !m.ousou.includes('4-3') && m.erradas.includes('4-3') && 'O farol saiu aceso: a Shiho vai duvidar de que ele apagou.'
  ].filter(Boolean), serie: 'O Farol de Sal', capitulo: 'Capítulo 4: A lanterna apagada', tema: { papel: '#BFDDD3', tinta: '#1C2340', destaque: '#8DBDB3' },
  autor: {
    nome: 'Ibuki Natsume', papel: 'autora de O Farol de Sal', retrato: (h) => A().retrato('ibuki', h),
    saudacao: 'Chefe, o capítulo 4 chegou. Lê e me diz o que achou.', porque: 'Porque é a lembrança e a culpa de alguém. Se não dá pra sentir, me diz o que mudar.', gostei: 'Sério? Vou guardar essa. Obrigada!',
    duvida: 'Peraí... aí não bate com os outros quadros. Tem certeza?', cansou: 'Chega por hoje. O resto vai como está.', refiz: 'Refiz. Olha:', ideia: 'No MEU farol?! ...Tá. Olha:'
  },
  capa: () => A().quadro({ cena: 'abertura', dim: [320, 250] }),
  quadros,
  desenhar: (id, estado, W, H) => { const svg = A().quadro({ ...QS[id], ...comEspaco(QS[id], estado), ...(estado.ideia ? { escala: .66 } : {}), dim: [W, H] }); return POR_CIMA[id] ? svg.replace(/<\/svg>$/, () => POR_CIMA[id](W, H) + '</svg>') : svg; },
  erros: [
    er('4-3', (e, fala) => e.cena === 'apagado' || fala.some((f) => f[1] === 'Mas não apagou.'), ['Kiyo', 'Aquele quadro do farol me deu um arrepio.'], ['Kiyo', 'Ele disse que apagou e o farol está aceso bem na minha frente!'], 'Ouça o que o Tetsu diz sobre aquela noite. O mar concorda?', 'O Tetsu diz que o farol apagou, mas o feixe continua aceso. Tinha que estar apagado.'),
    er('5-3', (e) => !K.semBarba(e), ['Kenta', 'A parte do lenço desceu redonda.'], ['Kenta', 'Quem é esse cara novo de gorro?'], 'Compare o Tetsu de um quadro com o de outro.', 'O Tetsu perdeu a barba de um quadro para outro. Faltava a barba dele.'),
    er('6-4', (e) => e.cena === 'sala', ['Mei', 'A noite inteira no farol. Não respirei.'], ['Mei', 'Que sol é esse no meio da noite?'], 'Confere a hora do dia. Há quanto tempo estão nessa sala?', 'A conversa é de uma só noite, e a janela mostra sol. Cabia a noite.')
  ],
  estilo: { quadro: '6-3', defesa: 'Não é erro. Ela está pequena de propósito: é vergonha. Quer mesmo mexer?', ok: ['Sr. Ueda', 'A velha pequenininha confessando... fiquei um tempo parado ali.'], ruim: ['Sr. Ueda', 'A confissão passou voando. Cadê o peso?'] }
};
})();
