// Punho de Vidro, de Goro Asakawa: ação. Traço grosso, preto chapado, vermelho e vidro. Arte própria, sem ids de SVG.
(() => {
const RP = globalThis.RP;
const K = '#17121f', W0 = '#fffaf6', RS = '#f2b8b5', RSC = '#fbe0dc', V = '#e2402b', VID = '#7fe3ef', VID2 = '#2fa9c4';
const n = (v) => Math.round(v * 10) / 10;
const st = (w, c = K) => w ? ` stroke="${c}" stroke-width="${w}" stroke-linejoin="miter" stroke-linecap="round"` : '';
const F = (d, c = K, w = 0, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"${st(w)}/>`;
const L = (d, w = 3, c = K, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="miter" opacity="${o}"/>`;
const C = (x, y, r, c = K, w = 0, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}" opacity="${o}"${st(w)}/>`;
const R = (x, y, w, h, c = K, s = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${c}"${st(s)}/>`;
const G = (x, y, s, inner, extra = '') => `<g transform="translate(${n(x)},${n(y)}) scale(${Math.round(s * 1000) / 1000})${extra}">${inner}</g>`;
const rep = (q, f) => Array.from({ length: q }, (_, i) => f(i)).join('');
const svg = (W, H, x) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${x}</svg>`;
const onoma = (t, x, y, s, rot = -10, cor = V) => `<text x="${n(x)}" y="${n(y)}" transform="rotate(${rot} ${n(x)} ${n(y)})" font-family="'Dela Gothic One',Impact,sans-serif" font-size="${n(s)}" text-anchor="middle" fill="${cor}" stroke="${W0}" stroke-width="${n(s / 5)}" stroke-linejoin="miter" paint-order="stroke">${t}</text>`;

// Onomatopeia inteira dentro do quadro: o centro se afasta da borda o quanto a palavra pede.
const dentro = (x, t, s, W) => { const meia = Math.min(W / 2, t.length * s * .45 + s * .2 + W * .03); return Math.max(meia, Math.min(W - meia, x)); };
// ---------- Fundos
const foco = (W, H, x, y, c = K, q = 44, o = 1) => rep(q, (i) => { const a = i / q * 6.283 + (i % 3) * .04, r = Math.max(W, H) * 1.3, r0 = Math.min(W, H) * (.34 + (i * 7 % 5) * .045), d = .012 + (i % 4) * .006; return F(`M${n(x + Math.cos(a) * r0)},${n(y + Math.sin(a) * r0)}L${n(x + Math.cos(a - d) * r)},${n(y + Math.sin(a - d) * r)}L${n(x + Math.cos(a + d) * r)},${n(y + Math.sin(a + d) * r)}Z`, c, 0, o); });
const velozes = (W, H, c = K) => rep(26, (i) => { const y = (i * 37) % H, x = (i * 71) % (W * .6), l = W * (.3 + (i % 4) * .14); return F(`M${n(x)},${n(y)}l${n(l)},${1 + i % 3}l${n(-l)},${1 + i % 2}Z`, c, 0, .8); });
const pontos = (W, H, y0 = 0, c = V, o = .35) => { const p = 11; return `<g fill="${c}" opacity="${o}">` + rep(Math.ceil((H - y0) / p), (j) => rep(Math.ceil(W / p) + 1, (i) => `<circle cx="${i * p + (j % 2) * 5}" cy="${n(y0 + j * p)}" r="${n(.6 + 2.8 * j * p / (H - y0 || 1))}"/>`)) + '</g>'; };
// Gente na beira da piscina: cada cabeça é um sorteio do catálogo, sem repetir.
const publico = (W, y, q = Math.ceil(W / 30)) => `<g opacity=".42">` + rep(q, (i) => G((i + 1) * W / q, y - 22, .3, RP.boneco.cabeca(RP.boneco.sortear('fundo' + i), ['neutro', 'sorriso', 'assustado'][i % 3]))) + `</g><g opacity=".72">` + rep(q, (i) => { const d = RP.boneco.sortear('publico' + i), x = (i + .5) * W / q + (i % 3 - 1) * 5, yy = y - (i % 2) * 7; return F(`M${n(x - 17)},${n(yy + 34)}Q${n(x - 14)},${n(yy + 10)} ${n(x)},${n(yy + 10)}Q${n(x + 14)},${n(yy + 10)} ${n(x + 17)},${n(yy + 34)}Z`, ['#2a2238', V, '#5a4f6e'][i % 3], 2) + G(x, yy, .42, RP.boneco.cabeca(d, ['bravo', 'assustado', 'sorriso', 'neutro'][(i * 7) % 4]), i % 2 ? ' scale(-1,1)' : ''); }) + '</g>';
// Poeira levantada e lascas passando na frente, para o lutador ficar dentro da cena.
const poeira = (x, y, s) => rep(11, (i) => { const dx = (i - 5) * 13 * s, a = (3 + (i * 7) % 6) * s, yy = y - (i % 3) * 7 * s; return F(`M${n(x + dx - a)},${n(yy)}l${n(a * .7)},${n(-a * 1.1)}l${n(a * .9)},${n(a * .5)}l${n(-a * .4)},${n(a * .8)}Z`, i % 3 ? K : W0, 1.6); }) + L(rep(4, (i) => `M${n(x + (i - 2) * 34 * s)},${n(y - 4 * s)}q${n(14 * s)},${n(-16 * s)} ${n(30 * s)},${n(-4 * s)}`), 2.4, K, .7);
const riscos = (W, H, q = 9) => rep(q, (i) => { const y = H * (.1 + (i * .137) % .85), x = i % 2 ? W * (.72 + (i % 3) * .07) : -W * .05, l = W * (.22 + (i % 3) * .08); return F(`M${n(x)},${n(y)}l${n(l)},${n(-H * .025)}l${n(-l)},${n(H * .033)}Z`, K, 0, .75); });
const tinta = (W, H) => L(rep(12, (i) => `M${i * 7},0L0,${i * 7}`) + rep(12, (i) => `M${W - i * 7},${H}L${W},${H - i * 7}`), 1.3, K, .4);
// Piscina vazia: azulejo, escada de um lado e porta listrada do outro.
const azulejos = (W, h) => rep(Math.ceil(W / 34) * Math.ceil(h / 26), (k) => { const c = Math.ceil(W / 34), x = (k % c) * 34, y = Math.floor(k / c) * 26, v = (k * 7 + (k >> 2) * 5) % 11; return (v < 3 ? F(`M${x},${y}h34v26h-34Z`, ['#f7cfca', '#f2b8b5', '#fdeeea'][v]) : '') + (v === 5 ? L(`M${x + 6},${y + 6}l9,7l-3,6l8,5`, 1.2, K, .5) : '') + L(`M${x + 3},${y + 21}V${y + 4}H${x + 22}`, 1.6, W0, .9); });
const fundoPiscina = (W, H, h) => F(`M0,${n(h)}H${W}V${n(h + H * .045)}H0Z`, '#d9566a', 0, .55) + rep(5, (j) => L(`M0,${n(h + (H - h) * (j + 1) * (j + 1) / 30)}H${W}`, 1.3, K, .28)) + L(`M${n(W * .2)},${n(H * .9)}l${n(W * .05)},${n(-H * .03)}l${n(W * .03)},${n(H * .02)}l${n(W * .06)},${n(-H * .02)}M${n(W * .7)},${n(H * .97)}l${n(W * .04)},${n(-H * .04)}l${n(W * .05)},${n(H * .01)}`, 1.8, K, .55) + F(`M${n(W * .28)},0L${n(W * .44)},0L${n(W * .2)},${H}L${n(-W * .02)},${H}ZM${n(W * .66)},0L${n(W * .72)},0L${n(W * .52)},${H}L${n(W * .42)},${H}Z`, W0, 0, .28);
// Nos capítulos 13 e 14 a piscina é outra: CEN desenha a hora do dia atrás dos lutadores.
let CEN = null;
const piscina = (W, H) => { const h = H * .56; return R(0, 0, W, H, RSC) + azulejos(W, h) + L(rep(Math.ceil(W / 34) + 1, (i) => `M${i * 34},0V${n(h)}`) + rep(Math.ceil(h / 26), (j) => `M0,${j * 26}H${W}`), 1.4, V, .35) + R(0, h, W, H - h, W0) + L(`M0,${n(h)}H${W}`, 5) + L(rep(9, (i) => `M${n(W / 2 + (i - 4) * W * .09)},${n(h)}L${n(W / 2 + (i - 4) * W * .28)},${H}`), 1.6, K, .35) + L(`M${n(W * .06)},${n(H * .12)}V${n(h)}M${n(W * .14)},${n(H * .12)}V${n(h)}` + rep(5, (i) => `M${n(W * .06)},${n(H * .18 + i * H * .08)}H${n(W * .14)}`), 4) + R(W * .84, H * .2, W * .11, h - H * .2, W0, 4) + rep(4, (i) => R(W * .84, H * .23 + i * H * .085, W * .11, H * .036, V)) + pontos(W, H, h, K, .16) + fundoPiscina(W, H, h) + (CEN ? CEN(W, H) : ''); };

// ---------- Punho de vidro e mão de carne. Centro em 0,0.
const RACHAS = ['M-4,-26L2,-10L-8,-2L4,8L0,24', 'M26,-8L10,-4L14,6L-2,10L-22,6', 'M-24,-14L-10,-10L-6,-20'];
const dedo = (x, y, w, h) => F(`M${x},${y + 5}L${x + 4},${y}H${x + w - 4}L${x + w},${y + 5}V${y + h - 4}L${x + w / 2},${y + h}L${x},${y + h - 4}Z`, VID, 3) +
  F(`M${x + w * .62},${y + 1}L${x + w},${y + 5}V${y + h - 4}L${x + w / 2},${y + h}L${x + w * .62},${y + h - 9}Z`, VID2) + F(`M${x + 4},${y}H${x + w - 4}L${x + w - 2},${y + 7}L${x + 3},${y + 9}L${x},${y + 5}Z`, '#e4fcff') +
  L(`M${x + 4},${y + 12}V${y + h - 9}`, 2.2, W0) + L(`M${x},${y + h * .58}L${x + w / 2},${y + h * .66}L${x + w},${y + h * .55}`, 1.6);
const vidro = (r = 0) => F('M-28,-18L-22,-26L26,-28L34,-18L33,14L20,29L-14,30L-30,14Z', VID2, 5) + F('M26,-28L34,-18L33,14L20,29L22,6Z', '#1b7d99') +
  [[-28, -27, 15, 34], [-13, -32, 16, 40], [3, -32, 16, 39], [19, -28, 14, 33]].map((d) => dedo(...d)).join('') +
  F('M-30,8L-20,1L6,8L19,6L25,13L18,21L-4,22L-22,19Z', VID, 3) + F('M-22,19L-4,22L18,21L25,13L14,27L-12,28Z', VID2, 2) + F('M-27,8L-19,4L4,10L-8,13Z', '#e4fcff') + F('M10,10L19,8L22,13L16,17L9,15Z', '#e4fcff', 1.6) +
  F('M-14,22L-4,23L-10,30ZM6,22L16,21L10,29Z', '#c8f6fb', 0, .8) + RACHAS.slice(0, r).map((d) => L(d, 6.5) + L(d, 2.2, W0)).join('') +
  rep(3, (i) => G([-37, 39, 32][i], [-27, -31, 31][i], 1, F('M0,-9L2,-2L9,0L2,2L0,9L-2,2L-9,0L-2,-2Z', W0, 1.5)));

// ---------- Lutadores: os presets do Goro, montados com as peças do boneco.js.
const B = RP.boneco;
const LUT = {
  // Daigo: magro, faixa vermelha, regata preta com gola em V.
  daigo: { porte: .94, rosto: [23, 9, 30], olhos: [.95, 2, 1], corte: [0, 0, 0, 4], cabelo: 'curto', corCabelo: K, tomCabelo: K, iris: '#7a3b2e', sobrancelha: 4.4, cabecaGrande: 1, pele: '#f6cdb0', tom: '#e0a68c', camisa: '#2a2238', tomCamisa: K, calca: W0, tomCalca: '#d9d0cf', faixa: V, bota: K,
    detalhe: (p, lado, meio, k) => L(`M${p.n[0] - 11},${p.n[1] - 2}L${meio(p.n, p.q, .34)}L${p.n[0] + 13},${p.n[1] - 1}`, 3.4, V) },
  // Tora: grande, loiro espetado, colete vermelho aberto no peito.
  tora: { porte: 1.4, rosto: [26, 20, 31], olhos: [.75, 3.5, .85], corte: [5, 26, 8, 3], cabelo: 'espetado', corCabelo: '#f3b13c', tomCabelo: '#c9861d', iris: '#2f7d5b', sobrancelha: 6, cicatriz: true, cabecaGrande: 1.1, pele: '#d99a72', tom: '#b4724f', camisa: V, tomCamisa: '#a82a1c', calca: '#2a2238', tomCalca: K, meia: '#2a2238', tomMeia: K, faixa: '#f3b13c', bota: '#3a2f4d',
    detalhe: (p, lado, meio, k) => F(`M${p.n[0] - 15 * k},${p.n[1] - 3}L${meio(p.n, p.q, .72)}L${p.n[0] + 17 * k},${p.n[1] - 2}Z`, '#d99a72', 3) + L(`M${meio(p.n, p.q, .16)}L${meio(p.n, p.q, .6)}M${p.n[0] - 9 * k},${p.n[1] + 12}q9,8 ${9 * k},1q4,9 ${11 * k},-2`, 2.6) }
};
// Cada um atua do seu jeito: o Daigo se segura, o Tora é alto e aberto. O que não está aqui vem do boneco.js.
const rc = (s, o, b, fx = [], olha, tomba = 0) => ({ s, o: Array.isArray(o) ? o : [o, o], b, fx, olha, tomba });
LUT.daigo.caras = {
  sorriso: rc('festa', 'arco', 'sorrisoBom', ['rubor']),
  chorando: rc('suplica', ['aperto', 'agua'], 'choro', ['rios'], 0, 9),
  assustado: rc('altas', 'largo', 'aberta', ['suor', 'hachura']),
  grito: rc('furia', 'foco', 'grito', ['suor'], 0, -8),
  esforco: rc('juntas', ['aperto', 'foco'], 'trincados', ['quente', 'suor'], 0, 8),
  medo: rc('suplica', 'tremulo', 'treme', ['palido', 'suores', 'tremor'], 0, 7),
  decidido: rc('bravas', 'foco', 'apertada', ['suor', 'sangue', 'brilho'], 0, 6)
};
LUT.tora.caras = {
  bravo: rc('bravas', 'firme', 'dentes', ['veia']),
  sorriso: rc('festa', 'arco', 'presa'),
  chorando: rc('suplica', 'aperto', 'urro', ['rios']),
  grito: rc('furia', 'ponto', 'urro', ['veia'], 0, -10),
  furia: rc('furia', 'brasa', 'urro', ['sombra', 'veia'], 0, 9),
  deboche: rc('deboche', 'cerrado', 'presa', [], [3, 0], -14),
  desprezo: rc('uma', 'baixo', 'nojo', [], 0, -18),
  concentracao: rc('pesadas', 'brasa', 'reta', ['sombra'], 0, 10),
  esforco: rc('juntas', 'fenda', 'trincados', ['veia', 'quente'], 0, 8),
  dor: rc('pena', ['aperto', 'ponto'], 'gemido', ['suores', 'tremor'], 0, -12),
  choque: rc('espanto', 'ponto', 'queixo', ['palido', 'susto']),
  medo: rc('altas', 'tremulo', 'trincados', ['palido', 'suores']),
  respeito: rc('retas', 'fecho', 'torta', ['sangue'], 0, 18),
  decidido: rc('furia', 'foco', 'lado', ['veia', 'sangue'], 0, -8)
};
const cabeca = (quem, cara) => B.cabeca(LUT[quem], cara);
// As mãos do Goro, quadro a quadro: [a da frente, a de trás]. É o preset dele; outro autor faz o seu.
// Onde o quadro não diz, vale a mão da pose (boneco.js). bf/bt movem um braço só naquele quadro.
const MAOS = {
  capa: { daigo: ['gancho', 'guarda_aberta'] },
  '1-1': { daigo: ['punho', 'guarda_aberta'], tora: ['punho', 'punho'] },
  '2-1': { daigo: ['punho', 'faca'] },
  '2-2': { daigo: ['punho', 'guarda'], tora: [{ m: 'punho', esp: false }, 'aberta'], daigoBt: [[14, -106], [58, -128]], toraBt: [[2, -94], [48, -104]] },
  '2-3': { tora: ['garra', 'punho'], daigo: ['guarda', 'guarda_aberta'], toraBt: [[-54, -114], [-58, -74]] },
  '3-4': { daigo: [null, 'guarda_aberta'] },
  '4-4': { daigo: ['gancho', 'fechando'], tora: ['tremendo', 'aberta'] },
  '5-3': { daigo: ['quebrado', 'tremendo'], daigoBt: [[-34, -108], [-40, -72]] }
};
// As mãos acompanham o que o quadro conta: a pose do Tora e a cara do Daigo ajoelhado.
const TORA_POSE = { ataca: ['vitoria', 'garra'], comemora: ['vitoria', 'aberta'], caindo: ['tremendo', 'frouxa'], voadora: ['garra', 'punho_palma'] };
// Ajoelhado: o vidro pesa e descansa no chão; a outra mão diz o resto. A de trás apoia atrás dele, espelhada.
const APOIO_F = { m: 'apoio', a: 0 }, APOIO_T = { m: 'apoio', a: 180, esp: true };
const NO_CHAO = { daigoBf: [[46, -64], [62, -22]], daigoBt: [[-42, -54], [-50, -10]] };
const DAIGO_CHAO = { chorando: [APOIO_F, APOIO_T], bravo: [APOIO_F, 'fechando'], assustado: [APOIO_F, { m: 'tremendo', a: 180, esp: true }], sorriso: [APOIO_F, 'relaxada'], neutro: [APOIO_F, 'relaxada'] };
// o: { pose, cara, maos, vidro: bool, rachas, quadro }
let QUADRO = '';
// o: { pose, cara, vista, vidro: bool, rachas, quebrado, mp } — as mãos vêm da tabela do quadro que está sendo desenhado.
function lutador(quem, o = {}) {
  const t = MAOS[o.quadro || QUADRO] || {};
  const maos = o.maos || (o.quebrado ? ['quebrado', 'tremendo'] : QUADRO === '3-3' && quem === 'daigo' ? DAIGO_CHAO[o.cara] : null) || t[quem] || (quem === 'tora' ? TORA_POSE[o.pose] : null) || B.MAOS_DA_POSE[o.pose || 'guarda'] || B.MAOS_DA_POSE.guarda;
  return B.figura(LUT[quem], { ...o, maos: maos.map((x) => x || 'punho'), vidro: (o.vidro || o.quebrado) && { rachas: o.rachas || 0 } });
}
const olhos = (W, H, quem, cara) => B.olhar(LUT[quem], cara, W, H) + L(`M0,${n(H * .045)}H${W}M0,${n(H * .955)}H${W}`, H * .09, K);
// Estrela do impacto, no ponto onde o golpe pega.
const estouro = (x, y, r) => F(rep(16, (i) => `${i ? 'L' : 'M'}${n(x + Math.cos(i * .3927) * (i % 2 ? .45 : 1 + (i % 4) * .12) * r)},${n(y + Math.sin(i * .3927) * (i % 2 ? .4 : .85) * r)}`) + 'Z', W0, 3);
const chao = (x, y, r) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * .16)}" fill="${K}" opacity=".22"/>`;

// Legenda de apresentação, como em mangá de luta; quem tem o vidro leva o punho ao lado do nome.
function nome(x, y, t, s, comVidro) {
  const w = 62, h = comVidro ? 66 : 26;
  return G(x, y, Math.max(.8, s * 1.5), R(-w / 2, -13, w, h, W0, 2.5) + `<text y="5" font-family="'Dela Gothic One',Impact,sans-serif" font-size="14" text-anchor="middle" fill="${K}">${t}</text>` + (comVidro ? G(0, 31, .58, vidro(0)) : ''));
}
// ---------- Encenação: cada quadro muda ângulo de cabeça, enquadramento e corpo.
const cab = (quem, cara, vista, x, y, s, rot = 0, espelho) => `<g transform="translate(${n(x)},${n(y)}) rotate(${rot}) scale(${n(s * LUT[quem].cabecaGrande * (espelho ? -1 : 1))},${n(s * LUT[quem].cabecaGrande)})">${B.cabeca(LUT[quem], cara, vista)}</g>`;
const braco = (d, a, b, c, l) => B.membro(a, b, c, l, d.pele, d.pele, d.tom, d.tom, 4.5);
const punhoDe = (quem, x, y, s, rot = 0) => `<g transform="translate(${n(x)},${n(y)}) rotate(${rot}) scale(${n(s)})">${B.punho(LUT[quem].pele, LUT[quem].tom)}</g>`;
// Ombros vistos de costas, para a câmera ficar atrás de alguém. Base do pescoço em 0,0.
const ombros = (quem, x, y, s, rot = 0) => { const d = LUT[quem]; return G(x, y, s, F('M-12,-14H12L14,2Q46,6 52,28L44,110H-44L-52,28Q-46,6 -14,2Z', d.camisa, 4) + F('M-12,-14H12L13,0Q0,9 -13,0Z', d.pele, 3) + F('M-52,28Q-46,6 -14,2L-24,110H-44Z', d.tomCamisa) + L('M0,12Q-4,50 2,100M-30,24Q-20,34 -8,32M30,24Q20,34 8,32', 2.4, K) + L('M18,8Q40,12 47,30', 3, W0, .6) + cab(quem, 'bravo', 'costas', 0, -34, 1), ` rotate(${rot})`); };
// Chão visto de cima: azulejos grandes fugindo para o alto.
const chaoDeCima = (W, H) => R(0, 0, W, H, RSC) + rep(30, (k) => { const x = (k % 6) * W / 5 - W * .06, y = Math.floor(k / 6) * H / 4.4; return (k * 7) % 5 < 2 ? F(`M${n(x)},${n(y)}h${n(W / 5)}v${n(H / 4.4)}h${n(-W / 5)}Z`, '#f2b8b5', 0, .6) : ''; }) + L(rep(9, (i) => `M${n(W * .5 + (i - 4) * W * .15)},0L${n(W * .5 + (i - 4) * W * .25)},${H}`) + rep(5, (j) => `M0,${n(H * (j + .3) * (j + 4) / 34)}H${W}`), 2.4, V, .45) + L(`M${n(W * .34)},${n(H * .14)}l14,9l-4,10l13,7M${n(W * .7)},${n(H * .62)}l-12,8l6,9`, 2, K, .6);
// Perna do adversário em primeiro plano, de borda a borda.
const perna = (quem, x, y0, y1, s, espelho) => { const d = LUT[quem]; return G(x, y1, s, B.membro([-8, (y0 - y1) / s], [8, -70], [0, -6], [60, 40, 24, 6], d.calca, d.meia ?? d.pele, d.tomCalca, d.tomMeia ?? d.tom, 4) + G(0, 0, 2, F('M-9,-17L8,-17L10,-9Q24,-7 26,0L-10,1Z', d.bota, 2.4) + L('M-9,-12H8', 2.6, d.faixa)), espelho ? ' scale(-1,1)' : ''); };
// Janela dentro do quadro: um detalhe do mesmo instante.
const janela = (x, y, w, h, vb, x2) => `<svg x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${x2}</svg>` + R(x, y, w, h, 'none', 4);
const arranque = (d) => R(-70, -90, 150, 120, W0) + L('M-70,12H80', 4) + L('M-40,30L-26,12M4,30L10,12M52,30L40,12', 2, K, .5) + B.membro([44, -86], [22, -46], [-12, -26], [26, 19, 14, 3], d.calca, d.meia ?? d.pele, d.tomCalca, d.tomMeia ?? d.tom, 3) + `<g transform="translate(-8,-24) rotate(42) scale(1.35)">${F('M-9,-13L8,-13L10,-7Q25,-6 27,5L-11,6Z', d.bota, 3)}${L('M-9,-8H8', 4, d.faixa)}${L('M-9,6H26', 3, W0)}</g>` + poeira(-30, 14, .55) + L('M-58,-52H-30M-62,-36H-38M-56,-20H-42M30,2H60', 3.5);

// De quem é o vidro neste desenho (e.estourado: já virou caco).
const temVidro = (e, quem) => !e.estourado && e.vidro !== false && (e.dono || 'daigo') === quem;
const DESENHOS = {
  '1-1': (W, H) => { const s = Math.min(H / 345, W / (H > W ? 270 : 400)); /* os pés ficam acima da caixa do título, para o punho de vidro aparecer */ return (e) => piscina(W, H) + publico(W, H * .48) + chao(W * .74, H * .86, 62 * s) + chao(W * .27, H * .86, 84 * s) + G(W * .74, H * .86, s, lutador('daigo', { pose: 'encarada', cara: 'firme.4', esc: 1.1, vidro: e.dono === 'daigo' && e.vidro, rachas: 0 }), ' scale(-1,1)') + G(W * .27, H * .86, s, lutador('tora', { pose: 'encarada', cara: 'deboche.3', vidro: e.dono === 'tora' && e.vidro })) + (e.nomes ? nome(W - Math.max(W * .13, 35 * Math.max(.8, s * 1.275)), H * .08, 'DAIGO', s * .85, e.dono === 'daigo' && e.vidro) + nome(Math.max(W * .13, 35 * Math.max(.8, s * 1.275)), H * .08, 'TORA', s * .85, e.dono === 'tora' && e.vidro) : ''); },
  '1-2': (W, H) => (e) => close(W, H, e, 1, 'baixo'),
  '1-3': (W, H) => (e) => olhos(W, H, 'tora', e.cara),
  // De lado, em disparada; a janela mostra o pé que dá o arranque.
  '2-1': (W, H) => (e) => { const s = Math.min(H / 215, W / 270); return R(0, 0, W, H, RS) + (e.linhas ? velozes(W, H) : pontos(W, H, H * .5)) + G(W * .54, H * .98, s, lutador('daigo', { pose: 'corrida.8', cara: 'grito.2', esc: 1.15, vista: 'perfil', incl: 12, vidro: temVidro(e, 'daigo'), quebrado: e.estourado && (e.dono || 'daigo') === 'daigo' }), ' rotate(7)') + janela(W * .03, H * .05, W * .31, H * .47, '-54 -62 100 80', arranque(LUT.daigo)) + (e.som === true ? onoma('DADADA', dentro(W * (e.legenda ? .72 : .2), 'DADADA', Math.min(28, W / 7.5), W), H * (e.legenda ? .14 : .9), Math.min(28, W / 7.5), -8, K) : ''); },

  // Por cima do ombro do Daigo: o direto morre no antebraço do Tora, que nem pisca.
  '2-2': (W, H) => (e) => { const s = Math.min(H / 185, W / 215), tx = W * .66, ty = H * .5 + 124 * s, ix = tx - 16 * s, iy = ty - 116 * s, d = LUT.daigo, k = Math.min(H / 140, W / 200), ox = W * .16, oy = H * .74; return R(0, 0, W, H, W0) + (e.linhas ? foco(W, H, ix, iy, K) : pontos(W, H, H * .3)) + G(tx, ty, s, lutador('tora', { pose: 'apara', vista: 'frente', cara: 'desprezo.5', vidro: temVidro(e, 'tora') })) + braco(d, [ox + 30 * k, oy + 20 * k], [ox + 66 * k, oy + 20 * k], [ix - 36 * s, iy + 14 * s], [30 * k, 21 * k, 14 * k, 5]) + ombros('daigo', ox, oy, k, 8) + (temVidro(e, 'daigo') ? G(ix - 24 * s, iy + 9 * s, s * .66, vidro(0), ' rotate(72)') : punhoDe('daigo', ix - 24 * s, iy + 9 * s, s * 1.1, -18)) + (e.som ? estouro(ix - 4 * s, iy, 17 * s) + (temVidro(e, 'daigo') ? G(ix - 30 * s, iy + 11 * s, s * .62, vidro(0), ' rotate(72)') : punhoDe('daigo', ix - 30 * s, iy + 11 * s, s * 1.05, -18)) + onoma('TAC!', dentro(W * .27, 'TAC!', Math.min(46, W / 5), W), H * .17, Math.min(46, W / 5)) : ''); },

  // De baixo: Tora enorme olha para baixo com o golpe no alto; Daigo, pequeno, ergue o rosto.
  '2-3': (W, H) => (e) => { const s = Math.min(H / 270, W / 320); return R(0, 0, W, H, RSC) + foco(W, H, W * .32, H * .34, V, 40, .75) + chao(W * .82, H * .88, 40 * s) + G(W * .83, H * .88, s * .7, lutador('daigo', { pose: 'bloqueio.3', cara: 'medo.7', esc: 1.2, vista: 'cima', incl: -16, vidro: e.dono === 'daigo' && e.vidro, rachas: 1 }), ' scale(-1,1)') + G(W * .28, H * 1.01, s * 1.04, lutador('tora', { pose: 'arma', cara: 'loucura.2', vista: 'baixo', incl: 14, pes: [1.5, 1.1], mp: e.dono === 'tora' ? [.95, 1] : [1.25, 1], vidro: e.dono === 'tora' && e.vidro })) + onoma('VUUUM', dentro(W * .8, 'VUUUM', Math.min(30, W / 9), W), H * .2, Math.min(30, W / 9), 8, K); },

  // De frente e de perto quando ataca: o braço gira em cima do leitor.
  '3-1': (W, H) => (e) => { const s = Math.min(H / 255, W / 210), at = e.pose === 'ataca', cai = e.pose === 'caindo'; return R(0, 0, W, H, V) + foco(W, H, W * .5, H * .45, K, 36) + G(W * (at ? .48 : .5), H * (at ? 1.2 : (cai ? .9 : 1) - (e.legenda ? .16 : 0)), s * (at ? 1.26 : e.legenda ? .9 : 1), lutador('tora', { pose: e.pose, vista: at ? 'frente' : 'cima', cara: e.pose === 'comemora' ? 'orgulho.2' : cai ? 'dor.4' : 'furia.6', mp: at ? [1.35, 1] : undefined })) + (at ? L(`M${n(W * .67)},${n(H * .03)}q${n(W * .24)},${n(H * .08)} ${n(W * .24)},${n(H * .42)}M${n(W * .73)},${n(H * -.02)}q${n(W * .24)},${n(H * .1)} ${n(W * .25)},${n(H * .4)}`, 6, W0) : ''); },
  '3-2': (W, H) => (e) => close(W, H, e, 2, 'perfil'),
  // Do alto, por entre as pernas do Tora.
  '3-3': (W, H) => (e) => { const s = Math.min(H / 190, W / 200); return chaoDeCima(W, H) + chao(W * .5, H * .84, 58 * s) + G(W * .49, H * .87, s * .92, lutador('daigo', { pose: 'joelhos', vista: 'baixo', incl: 8, esc: 1.45, cara: e.cara, vidro: temVidro(e, 'daigo'), rachas: 2, quebrado: e.estourado && (e.dono || 'daigo') === 'daigo' })) + perna('tora', W * .07, -10, H * .97, s * .95) + perna('tora', W * .94, -10, H * 1.03, s * 1.05, true) + onoma('HAA...', W * .3, H * .23, Math.min(22, W / 7), -10, K); },
  // Bem de frente: o rosto em cima, o punho na lente.
  // Se o vidro passou para o Tora, o punho do Daigo é de carne e o Tora aparece atrás, com o vidro no braço dele.
  '3-4': (W, H) => (e) => { const s = Math.min(H / 130, W / 154), x = W * .5, dele = e.dono === 'tora' && e.vidro; return R(0, 0, W, H, K) + foco(W, H, x, H * .5, RS, 40, .8) + (dele ? G(W * (W > H ? .84 : .76), H * (W > H ? 1.02 : .8), s * .58, lutador('tora', { pose: 'encarada', cara: 'raiva.9', vidro: true, rachas: 0 })) : '') + G(x - 24 * s, H * .3 + 172 * s, s, lutador('daigo', { pose: 'encarada', vista: 'frente', cara: e.cara || 'bravo' })) + punhoNaCara(x + 14 * s, H * .76, s * 1.12, dele ? { dono: 'daigo', vidro: false } : e); },
  // Atacando: ele no alto, a sola vindo, e a nuca do Daigo grande no primeiro plano.
  '4-1': (W, H) => (e) => { const s = Math.min(H / 270, W / 240), ar = e.pose === 'ataca', cai = e.pose === 'caindo', h = H * .82; return R(0, 0, W, H, W0) + pontos(W, H, 0, V, .5) + foco(W, H, W * .56, H * .34, K, 30) + F(`M0,${H}V${n(h)}H${W}V${H}Z`, RSC) + L(`M0,${n(h)}H${W}` + rep(7, (i) => `M${n(W * .5 + (i - 3) * W * .1)},${n(h)}L${n(W * .5 + (i - 3) * W * .28)},${H}`), 2.4, K, .6) + chao(W * .66, H * .92, (ar ? 46 : 80) * s) + G(W * (ar ? .62 : .66), H * (ar ? .78 : cai ? .76 : .92), s * (ar ? .94 : .9), lutador('tora', { pose: ar ? 'mergulho' : e.pose, vista: ar ? 'baixo' : 'cima', incl: ar ? -6 : 0, pes: ar ? [2.1, 1] : undefined, cara: e.pose === 'comemora' ? 'sorriso' : cai ? 'apagado.3' : 'raiva.9' })) + ombros('daigo', W * .2, H * .72, s * 1.5, 14) + (ar ? L(`M${n(W * .55)},${n(H * .9)}V${n(H * .77)}M${n(W * .68)},${n(H * .87)}V${n(H * .76)}M${n(W * .84)},${n(H * .86)}V${n(H * .72)}`, 4) : ''); },

  // Rosto inteiro virado para cima; a sombra dele chegando.
  '4-2': (W, H) => (e) => { const s = Math.min(H / 66, W / 80); return R(0, 0, W, H, RS) + foco(W, H, W * .5, H * .55, K, 30, .55) + F(`M${n(W * .5 - 30 * s)},${H}L${n(W * .5 - 14 * s)},${n(H * .5 + 20 * s)}H${n(W * .5 + 14 * s)}L${n(W * .5 + 30 * s)},${H}Z`, LUT.daigo.camisa, 5) + cab('daigo', e.cara, 'cima', W * .5, H * .56, s, -9) + F(`M0,0H${W}V${n(H * .1)}L${n(W * .72)},${n(H * .2)}L${n(W * .6)},${n(H * .07)}L${n(W * .4)},${n(H * .18)}L0,${n(H * .3)}Z`, K, 0, .55); },
  '4-3': (W, H) => (e) => e.preto ? R(0, 0, W, H, K) + L(`M8,8H${W - 8}V${H - 8}H8Z`, 1.5, W0, .25) : R(0, 0, W, H, RSC) + foco(W, H, W * .5, H * .55) + G(W * .5, H * .6, Math.min(W, H) / 100, vidro(2)) + onoma('VUUM', W * .5, H * .2, Math.min(30, W / 5)),
  // O queixo: a cabeça do Tora joga para trás, o Daigo de perfil empurra de baixo.
  '4-4': (W, H) => (e) => { const s = Math.min(H / 270, W / 320), d = LUT.daigo, t = LUT.tora, X = (v) => W * .5 + (v - 160) * s, Y = (v) => H * .5 + (v - 135) * s, qx = X(128), qy = Y(150), vt = e.dono === 'tora' && e.vidro;
    const mao = (x, y, k, rot, quem, vd) => vd ? G(x, y, k * s, vidro(quem === 'daigo' ? e.rachas ?? 2 : 0), ` rotate(${rot})`) : punhoDe(quem, x, y, k * s * 1.7, rot - 90);
    return R(0, 0, W, H, V) + foco(W, H, qx, qy, K, 46) +
      F(`M${n(X(56))},${n(Y(146))}L${n(X(112))},${n(Y(140))}L${n(X(150))},${n(Y(190))}L${n(X(128))},${n(Y(290))}H${n(X(20))}L${n(X(34))},${n(Y(190))}Z`, t.camisa, 4) + F(`M${n(X(78))},${n(Y(146))}L${n(X(108))},${n(Y(150))}L${n(X(96))},${n(Y(214))}Z`, t.pele, 3) + braco(t, [X(84), Y(178)], [X(26), Y(162)], [X(46), Y(212)], [38 * s, 28 * s, 20 * s, 6]) + mao(X(48), Y(222), 1.05, 180, 'tora', vt) +
      cab('tora', 'apagado.5', 'cima', X(102), Y(96), 2.15 * s / t.cabecaGrande, -26) + estouro(qx, qy, 46 * s) +
      F(`M${n(X(232))},${n(Y(196))}Q${n(X(290))},${n(Y(190))} ${n(X(316))},${n(Y(240))}V${n(Y(290))}H${n(X(196))}Z`, d.camisa, 4) +
      braco(d, [X(236), Y(218)], [X(196), Y(250)], [X(146), Y(182)], [38 * s, 28 * s, 19 * s, 6]) + L(`M${n(X(176))},${n(Y(226))}L${n(X(152))},${n(Y(190))}`, 19 * s, V) +
      mao(X(140), Y(172), 1.05, -34, 'daigo', e.dono === 'daigo' && e.vidro) +
      cab('daigo', 'esforco.11', 'perfil', X(246), Y(158), 1.6 * s, 14, true) + (e.som === true ? onoma('CRAC!', X(196), e.legenda ? H * .17 : Y(260), Math.min(46, W / 6), -8, K) : ''); },

  '5-1': (W, H) => (e) => { const x = W * .5, y = H * .5, s = Math.min(W, H) / 200; return R(0, 0, W, H, K) + foco(W, H, x, y, W0, 52, .9) + rep(22, (i) => { const a = i * 2.4, r = (26 + (i * 17) % 80) * s; return G(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r, s * (.5 + (i % 4) * .35), F('M-10,-4L4,-14L13,3L-2,10Z', i % 3 ? VID : '#c8f6fb', 3) + L('M-3,-6L5,-9', 2, W0), ` rotate(${i * 49})`); }) + G(x, y, s * .9, vidro(3)) + onoma('PAAAM', W * .5, H * (e.legenda ? .16 : .92), Math.min(46, W / 6), -4, VID); },
  // Comemorando: de baixo, da cintura para cima, queixo no ar.
  '5-2': (W, H) => (e) => { const s = Math.min(H / 250, W / 160), com = e.pose === 'comemora', cai = e.pose === 'caindo', outra = String(e.pose).includes('.') && e.pose; return R(0, 0, W, H, RSC) + (com ? foco(W, H, W * .5, H * .45, '#f3b13c', 30, .8) : velozes(W, H, V)) + G(W * .5, H * (cai ? .82 : com ? 1.24 : .98), s * (com ? 1.3 : 1), lutador('tora', { pose: cai ? 'caindo' : com ? 'comemora' : outra || 'mergulho', vista: com ? 'cima' : cai ? 'cima' : outra ? 'frente' : 'baixo', incl: com ? -10 : 0, cara: com ? 'riso.7' : cai ? 'apagado.8' : 'furia.12' })) + (cai ? onoma('DOOM', W * .5, e.legenda ? Math.max(Math.min(34, W / 4) * 1.1, H * .13) : H * .93, Math.min(34, W / 4), -4, K) : com ? onoma('É!!', dentro(W * .84, 'É!!', Math.min(38, W / 5), W), H * .22, Math.min(38, W / 5), 8) : ''); },
  // Meio corpo, cabeça baixa sobre o pulso.
  '5-3': (W, H) => (e) => { const s = Math.min(H / 150, W / 150); return piscina(W, H) + publico(W, H * .46) + G(W * .4, H * .42 + 164 * s, s, lutador('daigo', { pose: 'pulso', vista: 'baixo', incl: 16, esc: 1.12, cara: e.cara, ...((e.dono || 'daigo') === 'daigo' ? { quebrado: true } : { maos: ['tremendo', 'tremendo'] }) })); }
};
function close(W, H, e, rachas, vista = 'baixo') {
  const d = LUT[e.dono], deitado = W > H, perfil = vista === 'perfil', s = deitado ? H / 92 : W / 80, x = W * (deitado ? (perfil ? .72 : .73) : (perfil ? .66 : .62)), y = H * (deitado ? (perfil ? .45 : .5) : .65);
  const cara = rachas === 1 ? 'firme.9' : 'esforco.5'; const rosto = deitado ? cab(e.dono, cara, vista, W * (perfil ? .25 : .24), H * (perfil ? .48 : .5), H / (perfil ? 80 : 96), perfil ? 6 : 8) : cab(e.dono, cara, vista, W * (perfil ? .36 : .42), H * .26, W / 74, perfil ? 6 : 12);
  return R(0, 0, W, H, e.dono === 'tora' ? '#f6c86a' : RS) + foco(W, H, x, y, K, 34, .9) + (deitado && !perfil ? F(`M${n(W * .02)},${n(H)}C${n(W * .03)},${n(H * .76)} ${n(W * .12)},${n(H * .72)} ${n(W * .19)},${n(H * .7)}L${n(W * .2)},${n(H * .6)}H${n(W * .29)}L${n(W * .3)},${n(H * .7)}C${n(W * .4)},${n(H * .72)} ${n(W * .47)},${n(H * .78)} ${n(W * .48)},${n(H)}Z`, K, 3) + F(`M${n(W * .2)},${n(H * .62)}H${n(W * .29)}L${n(W * .3)},${n(H * .72)}L${n(W * .245)},${n(H * .82)}L${n(W * .19)},${n(H * .72)}Z`, d.pele, 3) : '') + rosto + G(x, y, s, braco(d, [perfil ? 34 : -24, 82], [perfil ? 14 : -8, 46], [-2, 14], [46 * d.porte, 32 * d.porte, 24 * d.porte, 6]) + L(perfil ? 'M-3,36L20,32M1,45L23,42' : 'M-19,36L8,42M-20,45L7,51', 6, d.faixa === V ? K : d.faixa) + (e.vidro ? vidro(rachas) : `<g transform="scale(1.7)">${B.mao('punho_frente', d)}</g>`)) + (rachas ? onoma(rachas === 1 ? 'TRINC' : 'TRAC!', e.legenda ? dentro(W * (deitado ? .5 : .7), 'TRINC', Math.min(26, W / 7), W) : W * (deitado ? .24 : .3), H * (!e.legenda ? .93 : deitado ? .18 : .12), Math.min(26, W / 7), -8, K) : '');
}
function punhoNaCara(x, y, s, e) { const d = LUT[e.dono]; return G(x, y, s, braco(d, [46, 62], [26, 40], [2, 12], [22, 24, 30, 4]) + (e.vidro ? `<g transform="scale(1.15)">${vidro(2)}</g>` : `<g transform="scale(2.1)">${B.mao('punho_frente', d)}</g>`)); }

// ---------- Autor
const retrato = (h = 'neutro') => {
  const susto = h === 'assustado', feliz = h === 'sorriso', triste = h === 'triste';
  const olho = (x) => feliz ? L(`M${x - 8},2q8,-9 16,0`, 4) : susto ? C(x, 2, 7, W0, 3) + C(x, 2, 2) : F(`M${x - 9},-1H${x + 9}L${x + 5},6H${x - 6}Z`, W0, 2.6) + C(x, 2, 3);
  return `<svg viewBox="-86 -86 172 172" aria-hidden="true">${R(-86, -86, 172, 172, RSC)}${F('M-70,86C-66,50 -40,42 -18,40H18C40,42 66,50 70,86Z', K, 4)}${F('M-20,40L0,62L20,40Z', '#d9a07c', 3)}${F('M-38,-26L-30,-50H30L38,-26L36,14L18,40H-18L-36,14Z', '#e3ab84', 4.5)}${F('M-44,-22C-50,-72 50,-72 44,-22L30,-40H-30Z', V, 4.5)}${F('M40,-28L64,-12L48,-6L58,8L38,-10Z', V, 4)}${F('M-30,18L-16,28H16L30,18L18,42H-18Z', '#9b938f', 0, .9)}${olho(-16)}${olho(16)}${L(susto ? 'M-30,-20L-8,-22M8,-22L30,-20' : triste ? 'M-30,-9L-8,-18M8,-18L30,-9' : h === 'serio' ? 'M-30,-18L-6,-8M6,-8L30,-18' : 'M-30,-14L-8,-12M8,-12L30,-14', 7)}${L('M2,4L-5,18H3', 3)}${feliz ? F('M-14,25H14L8,35H-8Z', W0, 3) : susto ? F('M-7,26H7L5,37H-5Z', '#7c2f45', 3) : triste ? L('M-10,34L0,29L10,34', 3.6) : L('M-12,31H12', 3.6)}${F('M36,-44L62,-66L68,-60L42,-38Z', '#f3b13c', 3)}</svg>`;
};

// ---------- Opções: o mesmo assunto oferece a mesma lista.
const op = (id, rotulo, muda, palavras, extra) => ({ id, rotulo, muda, palavras, ...extra });
const PUNHO = (e) => [
  op('daigo', 'Vidro no Daigo', { dono: 'daigo', vidro: true }, ['vidro no daigo', 'punho no daigo', 'punho de vidro', 'devolve o vidro', 'daigo']),
  op('tora', 'Vidro no Tora', { dono: 'tora', vidro: true }, ['vidro no tora', 'punho no tora', 'troca o dono']),
  op('carne', 'Mão de carne', { dono: 'daigo', vidro: false }, ['mao de carne', 'mao normal', 'sem vidro', 'tira o vidro'])
];
const POSE = () => [
  op('comemora', 'Tora comemora', { pose: 'comemora' }, ['comemor', 'vitoria', 'bracos para cima']),
  op('ataca', 'Tora ataca', { pose: 'ataca' }, ['atac', 'salta', 'pula', 'gira o braco']),
  op('caindo', 'Tora cai', { pose: 'caindo' }, ['cai', 'derrub', 'nocaute', 'no chao', 'tomba']),
  op('encara', 'Tora encara', { pose: 'encarada.5' }, ['encar']), op('defende', 'Tora defende', { pose: 'bloqueio.3' }, ['defend', 'bloque']),
  op('joelhos', 'Tora de joelhos', { pose: 'joelhos.2' }, ['joelho', 'ajoelh']), op('chuta', 'Tora chuta', { pose: 'chute.2' }, ['chut']),
  op('corre', 'Tora corre', { pose: 'corrida.4' }, ['corre', 'correndo']), op('ruge', 'Tora ruge', { pose: 'rugido.2' }, ['ruge', 'rugido', 'grit'])
];
const CARA = () => [
  op('bravo', 'Com raiva', { cara: 'bravo' }, ['raiva', 'brav', 'furios']),
  op('susto', 'Assustado', { cara: 'assustado' }, ['assust', 'medo', 'susto']),
  op('sorri', 'Sorrindo', { cara: 'sorriso' }, ['sorri', 'ri']),
  op('chora', 'Chorando', { cara: 'chorando' }, ['chor', 'lagrima']),
  op('deboche', 'Debochando', { cara: 'deboche.2' }, ['deboch']), op('dor', 'Com dor', { cara: 'dor.2' }, ['com dor', 'doendo']),
  op('serio', 'Sério', { cara: 'firme.2' }, ['serio']), op('orgulho', 'Orgulhoso', { cara: 'orgulho.2' }, ['orgulh'])
];
const LINHAS = () => [
  op('semlinha', 'Sem linhas de ação', { linhas: false }, ['sem linha', 'tira as linhas', 'menos linha']),
  op('comlinha', 'Com linhas de ação', { linhas: true }, ['com linha', 'velocidade', 'mais movimento']),
  op('muitalinha', 'Linhas demais', { linhas: 'muitas' }, ['muita linha', 'mais linha', 'exagera'])
];
const SOM = () => [
  op('semsom', 'Sem onomatopeia', { som: false }, ['sem som', 'sem onomatopeia', 'tira o som', 'tira o barulho']),
  op('comsom', 'Com onomatopeia', { som: true }, ['com som', 'onomatopeia', 'barulho']),
  op('somfraco', 'Som fraquinho', { som: 'ploc' }, ['som fraco', 'ploc', 'barulhinho']), op('somgritado', 'Som enorme', { som: 'BOOOM' }, ['som enorme', 'som maior', 'boom', 'estrondo'])
];
const QUEBRA = {
  punho: ['Kenta', 'Peraí, de quem é o punho de vidro agora?'], pose: ['Mei', 'O grandão está fazendo o quê? Perdi a luta.'],
  cara: ['Mei', 'Essa cara não combina com o que está acontecendo.'], linhas: ['Kenta', 'Parece foto de álbum. Cadê o movimento?'], som: ['Kenta', 'O soco saiu no mudo.']
};
// Num quadro certo, qualquer opção que mude o desenho "quebra"; a cara só quando a tabela diz.
function lista(assuntos, estado, erro, calar) {
  const out = [];
  for (const [nome, f] of assuntos) for (const o of f(estado)) {
    const difere = Object.entries(o.muda).some(([k, v]) => estado[k] !== v);
    out.push(!erro && difere && nome !== 'cara' ? { ...o, quebra: QUEBRA[nome] } : o);
  }
  if (calar) out.push(op('calar', 'Sem fala', {}, ['tira a fala', 'tira o balao', 'sem fala', 'silencio'], { fala: [] }));
  return out;
}
const punho = ['punho', PUNHO], pose = ['pose', POSE], cara = ['cara', CARA], linhas = ['linhas', LINHAS], som = ['som', SOM];
const D = { dono: 'daigo', vidro: true };
const q = (t, alt, comento, estado, assuntos, extra = {}) => ({ t, alt, comento, estado, fala: extra.fala || [], ...extra, opcoes: lista(assuntos, estado, extra.erro, !!extra.fala) });
const quadros = {
  '1-1': q('alto', 'Numa piscina vazia, Daigo, do punho de vidro, encara Tora, o loiro', 'Arena montada. Magro de um lado, parede do outro. Dá pra pesar os dois?', { ...D, nomes: true }, [punho], { titulo: 'Punho de Vidro', sub: 'Capítulo 12: Terceira rachadura' }),
  '1-2': q('meio', 'O punho de vidro com uma rachadura', 'Primeira rachadura. O leitor tem que contar junto.', D, [punho], { fala: [['Daigo', 'Uma. Ainda dá.', 'te']] }),
  '1-3': q('meio', 'Os olhos de Tora', 'Olho do Tora. Sem fundo, sem conversa.', { cara: 'bravo' }, [cara]),
  '2-1': q('meio', 'Daigo dispara', 'Ele sai correndo. Sente o vento?', { linhas: true, som: true }, [linhas, som]),
  '2-2': q('meio', 'Tora bloqueia o primeiro soco', 'Bloqueio seco. O braço do grandão nem mexe.', { linhas: true, som: true }, [linhas, som]),
  '2-3': q('alto', 'Tora arma o golpe de cima; Daigo fecha a guarda', 'O grandão arma por cima, o magro fecha. Passei a noite nesse.', { dono: 'tora', vidro: true }, [punho], { erro: true }),
  '3-1': q('cheio', 'Tora gira o braço', 'Virada. Agora o gigante bate.', { pose: 'ataca' }, [pose], { fala: [['Tora', 'Minha vez.', 'te']] }),
  '3-2': q('meio', 'O punho com duas rachaduras', 'Duas. Falta uma e acabou o braço dele.', D, [punho], { fala: [['Daigo', 'Duas.', 'te']] }),
  '3-3': q('meio', 'Daigo de joelhos', 'No chão. Sem fôlego. Cara grande, quadro pequeno.', { cara: 'chorando' }, [cara]),
  '3-4': q('cheio', 'Daigo ergue o punho para a câmera', 'Punho na cara do leitor. Última carta.', { dono: 'daigo', vidro: false, cara: 'bravo' }, [punho], { erro: true, fala: [['Daigo', 'Só mais um.', 'te']] }),
  '4-1': q('cheio', 'Tora salta sobre Daigo', 'Ele vem de cima. Visto de baixo, pra esmagar.', { pose: 'ataca' }, [pose]),
  '4-2': q('meio', 'Daigo olha para cima', 'Olhou. Entendeu. Prende a respiração.', { cara: 'assustado' }, [cara]),
  '4-3': { t: 'meio', alt: 'Um quadro inteiramente preto', comento: 'Preto. Chapado. Antes da pancada.', porque: 'O olho fecha antes do soco. Se a pancada não pesar, a culpa é do quadro seguinte.', fala: [], estado: { preto: true }, opcoes: [
    op('mostrar', 'Mostrar o soco', { preto: false }, ['mostra o soco', 'mostrar o soco', 'desenha', 'tira o preto', 'clareia']),
    op('preto', 'Quadro todo preto', { preto: true }, ['preto', 'escur', 'apaga tudo'])
  ] },
  '4-4': q('cheio', 'O punho de vidro acerta o queixo de Tora', 'O soco. O capítulo inteiro é pra esse quadro.', { ...D, som: true }, [punho, som]),
  '5-1': { t: 'alto', alt: 'O punho explode em cacos', comento: 'Estilhaçou. Terceira rachadura.', fala: [], estado: {}, opcoes: [op('mudo', 'Sem fala', {}, ['silencio'], { fala: [] }), op('narra', 'Fala: “Três.”', {}, ['tres', 'conta', 'narra'], { fala: [['Daigo', 'Três.', 'te']] })] },
  '5-2': q('meio', 'Tora depois do golpe', 'E o grandão, depois de levar aquilo no queixo.', { pose: 'comemora' }, [pose], { erro: true }),
  '5-3': q('meio', 'Daigo olha o pulso sem punho', 'O preço. Ganhou e ficou sem a mão.', { cara: 'neutro' }, [cara], { fala: [['Daigo', 'Valeu.', 'te']] })
};
// Acabamento por cima do desenho: o que passa na frente de quem luta.
function frente(id, e, W, H) {
  if (e.preto) return '';
  const s = Math.min(W, H) / 200, luta = ['2-1', '2-2', '2-3', '3-1', '4-4'].includes(id);
  return (['2-3', '3-1'].includes(id) ? poeira(W * .3, H * .99, s) + poeira(W * .8, H * 1.01, s * .7) : '') + (luta && e.linhas !== false ? riscos(W, H) : '') + (e.linhas === 'muitas' ? riscos(W, H) + velozes(W, H) : '') + (id === '5-1' ? '' : tinta(W, H)) +
    (typeof e.som === 'string' ? onoma(e.som, W * .5, H * (e.som === 'ploc' ? (e.legenda ? .14 : .2) : .3), e.som === 'ploc' ? Math.min(22, W / 7.5) : Math.min(72, W / 5.6), -10, K) : '');
}
// estado.fundo: nos quadros de passagem, a arena aparece atrás da luta (entra logo depois da cor de fundo).
const ARENA = {
  publico: (W, H) => publico(W, H * .5),
  azulejo: (W, H) => `<g opacity=".4">` + azulejos(W, H * .7) + L(rep(Math.ceil(W / 34) + 1, (i) => `M${i * 34},0V${n(H * .7)}`) + rep(Math.ceil(H * .7 / 26), (j) => `M0,${j * 26}H${W}`), 1.6, K, .5) + '</g>',
  borda: (W, H) => L(`M${n(W * .08)},0V${n(H * .7)}M${n(W * .2)},0V${n(H * .7)}` + rep(6, (i) => `M${n(W * .08)},${n(H * .1 + i * H * .11)}H${n(W * .2)}`), 4, K, .55) + R(W * .82, H * .05, W * .12, H * .65, W0, 3) + rep(4, (i) => R(W * .82, H * .1 + i * H * .15, W * .12, H * .07, V)) + L(`M0,${n(H * .7)}H${W}`, 4, K, .5)
};
const desenhar = (id, estado, W, H) => {
  QUADRO = id;
  // estado.abre: abertura das outras arenas (noite de refletores, pôr do sol), com os dois braços à vista.
  if (id === '1-1' && ARENAS[estado.abre]) return svg(W, H, ARENAS[estado.abre](W, H, estado) + tinta(W, H) + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : ''));
  let x = DESENHOS[id](W, H)(estado);
  if (ARENA[estado.fundo]) x = x.replace(/<rect [^>]*\/>/, (m) => m + ARENA[estado.fundo](W, H));
  return svg(W, H, x + frente(id, estado, W, H) + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : ''));
};

// ---------- Capítulos 13 e 14: revanche à noite, sob refletores; a última luta ao pôr do sol, com chuva de papel.
const refletores = (W, H) => R(0, 0, W, H * .56, '#1c2350') .replace('/>', ' opacity=".78"/>') + [.14, .86].map((p) => F(`M${n(W * p)},${n(H * .05)}L${n(W * (p - .2))},${n(H * .9)}H${n(W * (p + .2))}Z`, '#fff3c4', 0, .28) + R(W * p - 12, H * .02, 24, 12, '#fff3c4', 2.4)).join('');
const papeis = (W, H) => R(0, 0, W, H * .56, '#f08a3c').replace('/>', ' opacity=".55"/>') + C(W * .5, H * .46, Math.min(W, H) * .16, '#ffd27a', 0, .9) + rep(34, (i) => F(`M${(i * 67) % W},${(i * 41) % Math.round(H)}l7,3l-3,8l-7,-4Z`, [V, W0, '#f3b13c'][i % 3], 1));
const NOITES = {
  13: { ceu: refletores, luz: ['#22306e', .14], cores: { [RSC]: '#d5d8f2', [RS]: '#aab2e0', [V]: '#3b3f8f', [W0]: '#e4e7fa' },
    q: { '1-3': [1.12, .5, .45], '2-1': [1.12, .62, .5], '2-2': [1.1, .5, .5], '3-1': [1.14, .45, .55], '3-2': [1.18, .5, .55], '3-3': [1.3, .5, .4], '4-1': [1.12, .6, .45], '4-2': [1.18, .5, .55], '4-3': [1.2, .4, .5] } },
  14: { ceu: papeis, luz: ['#ff7a2f', .14], cores: { [RSC]: '#ffe0b8', [RS]: '#f6b98a', [V]: '#8f2a4a', [W0]: '#fff1dc' },
    q: { '2-1': [1.1, .5, .5], '2-2': [1.15, .5, .5], '3-1': [1.12, .5, .4], '3-2': [1.14, .5, .5], '3-3': [1.2, .45, .45], '4-1': [1.16, .4, .45], '4-2': [1.22, .5, .6], '4-3': [1.14, .55, .55], '5-1': [1.18, .5, .6], '5-2': [1.14, .5, .55], '5-3': [1.25, .5, .5] } }
};
// Aberturas próprias: os dois braços ficam à vista, porque o dono do vidro é o que se mexe.
const ARENAS = {
  // 13: frente a frente em diagonal, o grande em cima, o magro embaixo.
  13: (W, H, e) => { const s = Math.min(H / 260, W / (H > W ? 230 : 320)); return R(0, 0, W, H, '#1c2350') + F(`M0,0H${W}V${n(H * .34)}L0,${n(H * .72)}Z`, '#d9566a') + F(`M0,${n(H * .72)}L${W},${n(H * .34)}V${H}H0Z`, '#3b3f8f') + foco(W, H, W * .5, H * .53, W0, 30, .35) + G(W * .27, H * .67, s * .76, lutador('tora', { pose: 'encarada', cara: 'raiva.9', vidro: e.dono === 'tora' && e.vidro })) + G(W * .74, H * .77, s * .98, lutador('daigo', { pose: 'encarada', cara: 'firme.4', vidro: e.dono === 'daigo' && e.vidro, rachas: 0 }), ' scale(-1,1)') + L(`M0,${n(H * .72)}L${W},${n(H * .34)}`, 7, W0); },
  // 14: a piscina inteira vista do alto, os dois pequenos, cada um no seu canto.
  14: (W, H, e) => { const s = Math.min(H / 380, W / 440); return chaoDeCima(W, H).replace(RSC, '#ffd9ae') + R(0, 0, W, H, '#ff7a2f').replace('/>', ' opacity=".18"/>') + publico(W, H * .2) + chao(W * .24, H * .64, 74 * s) + chao(W * .76, H * .93, 56 * s) + G(W * .24, H * .64, s, lutador('tora', { pose: 'encarada', vista: 'cima', cara: 'firme.2', vidro: e.dono === 'tora' && e.vidro })) + G(W * .76, H * .93, s * 1.1, lutador('daigo', { pose: 'encarada', vista: 'cima', cara: 'firme.4', vidro: e.dono === 'daigo' && e.vidro, rachas: 0 }), ' scale(-1,1)') + papeis(W, H).replace(/^<rect[^>]*><circle[^>]*>/, ''); }
};
// `id` é o quadro do capítulo; `d` é o desenho dele, feito com CEN ligado.
function outraLuta(cap, id, estado, W, H, desenho) {
  const l = NOITES[cap], fim = estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : '';
  if (id === '1-1') return svg(W, H, ARENAS[cap](W, H, estado) + tinta(W, H) + fim);
  CEN = l.ceu; let x; try { x = desenho(); } finally { CEN = null; }
  // A primeira cor é a do fundo. O quadro preto continua preto.
  x = x.replace(/fill="(#[0-9a-f]{6})"/, (m, c) => `fill="${l.cores[c] || c}"`);
  const [zoom, cx, cy] = l.q[id] || [1, .5, .5], z = x.includes('<text') ? Math.min(zoom, 1.03) : zoom, lim = (v) => Math.min(1 - .5 / z, Math.max(.5 / z, v));
  return svg(W, H, x + `<rect width="${W}" height="${H}" fill="${l.luz[0]}" opacity="${l.luz[1]}"/>` + fim).replace(`0 0 ${W} ${H}`, [W * (lim(cx) - .5 / z), H * (lim(cy) - .5 / z), W / z, H / z].map(n).join(' '));
}
// Capítulo 13: o que saiu impresso vale. Se o Tora apareceu com o vidro, agora o vidro é dele também.
const RACHADURAS = () => [1, 2, 3].map((r) => op('r' + r, ['Uma rachadura', 'Duas rachaduras', 'Três rachaduras'][r - 1], { rachas: r }, [['uma rachadura', 'so uma'], ['duas'], ['tres']][r - 1]));
// Capítulo 14: erros de contagem e de cara.
function terceiro(mem) {
  const dono = mem.erradas.includes('2-1') ? (mem.dono === 'tora' ? 'daigo' : 'tora') : mem.dono || 'daigo';
  const rachas = ['rachas', RACHADURAS];
  const conta = (e, n, erro, fala) => {
    const x = q('meio', 'O punho de vidro', erro ? 'Segunda. O leitor conta junto.' : 'Primeira rachadura do novo.', { dono, vidro: true, rachas: n }, [rachas], { fala, erro });
    if (!erro) x.opcoes = x.opcoes.map((o) => o.muda.rachas !== n ? { ...o, quebra: ['Kenta', 'A conta das rachaduras embolou.'] } : o);
    return x;
  };
  const Q = {
    '1-1': q('alto', 'A piscina, última vez', mem.ideias.length ? 'Aquilo voltou. O público manda.' : 'Última luta.', { dono, vidro: true, ...(mem.ideias.length ? { ideia: mem.ideias[0] } : {}) }, [punho], { titulo: 'Punho de Vidro', sub: 'Capítulo 14: A última conta' }),
    '1-2': conta(1, 1, false, [['Daigo', 'Uma.', 'te']]),
    '1-3': conta(2, 1, true, [['Daigo', 'Duas.', 'te']]),
    '2-1': q('cheio', 'O soco', 'O último soco.', { dono, vidro: true, som: true }, [punho, som]),
    '2-2': q('meio', 'Os olhos de Tora', 'O olho dele antes de cair.', { cara: 'sorriso' }, [cara], { erro: true, fala: [['Narração', 'Tora teve medo.', 'te']] }),
    '2-3': q('meio', 'O punho explode', 'Três. Acabou.', {}, [], {}),
    '3-1': q('alto', 'Tora depois do golpe', 'A queda. O quadro que encerra tudo.', { pose: 'comemora' }, [pose], { erro: true, fala: [['Narração', 'Tora foi ao chão.', 'te']] }),
    '3-2': q('meio', 'Daigo de joelhos', 'Ele desaba junto.', { cara: 'chorando' }, [cara]),
    '3-3': q('meio', 'Daigo olha o pulso', 'Sem punho. E não acabou.', { cara: 'neutro' }, [cara], { fala: [['Daigo', 'Acabou?', 'te']] }),
    '4-1': q('alto', 'Tora levanta e salta', 'Claro que ele levanta.', { pose: 'ataca' }, [pose]),
    '4-2': q('meio', 'Os olhos de Daigo', 'Sem punho e sem saída.', { cara: 'sorriso' }, [cara], { erro: true, fala: [['Narração', 'O susto travou o Daigo.', 'te']] }),
    '4-3': q('meio', 'Daigo dispara sem o punho', 'Corre assim mesmo.', { linhas: true, som: true }, [linhas, som]),
    '5-1': q('alto', 'Daigo cai de joelhos', 'O fim de verdade.', { cara: 'sorriso' }, [cara], { erro: true, fala: [['Narração', 'Daigo chorou no chão.', 'te']] }),
    '5-2': q('meio', 'A piscina, os dois', 'Como no começo.', { dono, vidro: true }, [punho]),
    '5-3': q('meio', 'Os olhos de Tora', 'Respeito. Fim do arco.', { cara: 'bravo' }, [cara])
  };
  // Com o vidro no Tora, quem fica sem punho no fim não é o Daigo.
  if (dono === 'tora') {
    Object.assign(Q['3-3'], { alt: 'Daigo olha a mão', comento: 'A mão dele treme. E não acabou.' });
    Q['4-2'].comento = 'Sem fôlego e sem saída.';
    Object.assign(Q['4-3'], { alt: 'Daigo dispara', comento: 'Corre assim mesmo, de mão nua.' });
  }
  const BASE = { '1-1': '1-1', '2-1': '4-4', '2-2': '1-3', '2-3': '5-1', '3-1': '5-2', '3-2': '3-3', '3-3': '5-3', '4-1': '4-1', '4-2': '4-2', '4-3': '2-1', '5-1': '3-3', '5-2': '1-1', '5-3': '1-3' };
  return {
    capitulo: 'Capítulo 14: A última conta', canon: { dono }, quadros: Q, estilo: null, eco: () => [],
    pedeEnquadre: { quadro: '4-1', id: 'inclinado', fala: 'Entorta esse salto. Quero o leitor tonto.', obrigado: 'Isso! Girou tudo:', post: ['Kenta', 'O salto torto me deu vertigem!'] },
    desenhar: (id, estado, W, H) => outraLuta(14, id, estado, W, H, () => BASE[id] ? DESENHOS[BASE[id]](W, H)({ dono, ...estado, ...(id === '2-1' ? { rachas: 2 } : {}), ...(['3-2', '3-3', '4-3', '5-1'].includes(id) ? { estourado: true } : {}) }) : close(W, H, estado, estado.rachas, id === '1-3' ? 'perfil' : 'baixo')),
    autor: { ...RP.casos.punho.autor, saudacao: mem.passo > 0 ? 'Fim do arco. Conta as rachaduras comigo.' : 'Último capítulo. Olha os detalhes desta vez.' },
    erros: [
      { quadro: '1-3', dica: 'Conta as rachaduras junto com o Daigo.', explica: 'Daigo conta “duas”, mas o vidro só tem uma rachadura. Faltava a segunda.', certo: (e, fala) => e.rachas === 2 || !fala.some((f) => /duas/i.test(f[1])), ok: ['Kiyo', 'Uma, duas... eu contei junto.'], ruim: ['Kiyo', 'Ele diz “duas” e só tem uma rachadura.'] },
      { quadro: '2-2', dica: 'A narração fala do que o Tora sentiu. O olho mostra?', explica: 'A narração diz que o Tora teve medo, e ele sorri. O olho tinha que ser de susto.', certo: (e, fala) => e.cara === 'assustado' || !fala.some((f) => /medo/i.test(f[1])), ok: ['Mei', 'O medo dele me arrepiou.'], ruim: ['Mei', '“Teve medo” sorrindo desse jeito?'] },
      { quadro: '3-1', dica: 'A narração diz onde ele foi parar. Ele está lá?', explica: 'O Tora foi ao chão, mas aparece comemorando. Ele tinha que estar caindo.', certo: (e, fala) => e.pose === 'caindo' || !fala.some((f) => /ch[aã]o/i.test(f[1])), ok: ['Kenta', 'Senti o chão tremer.'], ruim: ['Kenta', '“Foi ao chão” de braços para cima?'] },
      { quadro: '4-2', dica: 'Que cara faz alguém travado de susto?', explica: 'O susto travou o Daigo, mas ele sorri. Cabia cara de assustado.', certo: (e, fala) => e.cara === 'assustado' || !fala.some((f) => /susto/i.test(f[1])), ok: ['Kiyo', 'O olho do Daigo arregalado. Travei junto.'], ruim: ['Kiyo', '“O susto travou” e ele está sorrindo?'] },
      { quadro: '5-1', dica: 'Leia a narração e olhe o rosto dele.', explica: 'A narração diz que Daigo chorou, e ele sorri. O rosto tinha que chorar.', certo: (e, fala) => e.cara === 'chorando' || !fala.some((f) => /chorou/i.test(f[1])), ok: ['Mei', 'Terminou chorando. Eu também.'], ruim: ['Mei', '“Chorou no chão” com esse sorriso?'] }
    ]
  };
}
function continuacao(mem, edicao) {
  if (edicao > 2) return terceiro(mem);
  const doTora = mem.erradas.includes('2-3'), ganhou = mem.erradas.includes('5-2');
  const dono = doTora ? 'tora' : 'daigo', outro = doTora ? 'daigo' : 'tora';
  const BASE = { '1-1': '1-1', '1-2': '1-2', '1-3': '1-3', '2-1': '4-4', '2-2': '5-2', '3-1': '3-1', '3-2': '3-3', '3-3': '1-3', '4-1': '4-1', '4-2': '4-2', '4-3': '1-3' };
  const Q = {
    '1-1': q('alto', 'A piscina outra vez', mem.ideias.length ? 'Os leitores pediram aquilo de volta. Toma.' : 'Mesma piscina. Semana seguinte.', { dono, vidro: true, ...(mem.ideias.length ? { ideia: mem.ideias[0] } : {}) }, [punho], { titulo: 'Punho de Vidro', sub: 'Capítulo 13: Vidro novo' }),
    '1-2': q('meio', 'O punho de vidro novo', doTora ? 'Vocês deram vidro pro Tora. Então é dele. Aguentem.' : 'Vidro novo no Daigo. Sem rachadura.', { dono, vidro: true }, [punho], { fala: [[doTora ? 'Tora' : 'Daigo', doTora ? 'Agora é meu.' : 'Novo em folha.', 'te']] }),
    '1-3': q('meio', 'Os olhos de Tora', ganhou ? 'Ele acha que ganhou. Saiu na revista, né.' : 'Ele perdeu. Olha a cara.', { cara: ganhou ? 'sorriso' : 'bravo' }, [cara], { fala: [['Tora', ganhou ? 'Eu ganhei.' : 'Revanche.', 'te']] }),
    '2-1': q('cheio', 'O primeiro soco da revanche', 'O soco novo.', { dono: outro, vidro: true, som: true }, [punho, som], { erro: true }),
    '2-2': q('alto', 'Tora depois do soco', 'E cai.', { pose: 'comemora' }, [pose], { erro: true, fala: [['Narração', 'E o gigante caiu.', 'te']] }),
    '3-1': q('alto', 'Tora volta a atacar', 'Ele levanta. Claro que levanta.', { pose: 'ataca' }, [pose], { fala: [['Tora', 'De novo.', 'te']] }),
    '3-2': q('meio', 'Daigo de joelhos', 'O Daigo sentiu essa.', { cara: 'sorriso' }, [cara], { erro: true, fala: [['Narração', 'Daigo chorou de dor.', 'te']] }),
    '3-3': q('meio', 'Os olhos de Tora', 'Gancho para o fim.', { cara: 'bravo' }, [cara]),
    '4-1': q('alto', 'Tora salta outra vez', 'O mesmo salto da primeira luta. De propósito.', { pose: 'ataca' }, [pose]),
    '4-2': q('meio', 'Daigo olha para cima', 'Ele já viu esse salto.', { cara: 'assustado' }, [cara], { fala: [['Daigo', 'De novo, não.', 'te']] }),
    '4-3': q('meio', 'Os olhos de Tora no ar', 'O grandão hesita.', { cara: 'sorriso' }, [cara], { erro: true, fala: [['Narração', 'Tora ficou com medo.', 'te']] })
  };
  return {
    capitulo: 'Capítulo 13: Vidro novo', canon: { dono }, quadros: Q, estilo: null,
    pedeEnquadre: { quadro: '4-1', id: 'espelho', fala: 'Ele tem que vir do outro lado desta vez. Espelha pra mim?', obrigado: 'Agora sim, pelo lado cego:', post: ['Mei', 'Ele veio pelo outro lado! Nem eu vi.'] },
    eco: (m) => m.erradas.includes('2-1') ? [`O vidro saiu no outro lutador: agora é do ${dono === 'tora' ? 'Daigo' : 'Tora'}.`] : [],
    // O vidro é novo: sem as rachaduras do capítulo anterior.
    desenhar: (id, estado, W, H) => outraLuta(13, id, estado, W, H, () => (id === '1-2' ? close(W, H, estado, 0) : DESENHOS[BASE[id]](W, H)({ dono, ...estado, rachas: 0 })) + frente(BASE[id], estado, W, H)),
    autor: { ...RP.casos.punho.autor, saudacao: mem.estilo ? 'Mexeram no meu preto. Capítulo 13. Lê e não inventa.' : doTora ? 'O Tora saiu com o vidro. Agora é dele. Capítulo 13.' : ganhou ? 'Todo mundo acha que o Tora ganhou. Capítulo 13: revanche.' : mem.passo > 0 ? 'Esgotou. Sentiram o soco. Capítulo 13.' : 'Capítulo 13. Desta vez pega o que eu perdi.' },
    erros: [
      { quadro: '2-1', dica: 'Na revanche, de quem é o punho?', explica: 'O punho de vidro trocou de dono. Ele fica com quem o tinha na última página impressa.', certo: (e) => e.dono === dono && e.vidro, ok: ['Kenta', 'O vidro continuou com o mesmo dono. Que soco.'], ruim: ['Kenta', doTora ? 'O vidro não era do Tora agora?' : 'De novo o punho de vidro trocando de braço!'] },
      { quadro: '2-2', dica: 'Releia a narração. Ele caiu?', explica: '“O gigante caiu”, mas o Tora comemora. Ele tinha que estar caindo.', certo: (e, fala) => e.pose === 'caindo' || !fala.some((f) => /caiu/i.test(f[1])), ok: ['Mei', 'Caiu de verdade. Ouvi o chão.'], ruim: ['Mei', '“O gigante caiu” e ele está comemorando?'] },
      { quadro: '3-2', dica: 'A narração fala de dor. O rosto fala de quê?', explica: 'Daigo chorou de dor, mas está sorrindo. O rosto tinha que chorar.', certo: (e, fala) => e.cara === 'chorando' || !fala.some((f) => /chorou/i.test(f[1])), ok: ['Kiyo', 'O Daigo chorando... doeu.'], ruim: ['Kiyo', '“Chorou de dor” rindo?'] },
      { quadro: '4-3', dica: 'Um lutador com medo faz essa cara?', explica: 'A narração diz que o Tora ficou com medo, e ele sorri. Cabia cara de susto.', certo: (e, fala) => e.cara === 'assustado' || !fala.some((f) => /medo/i.test(f[1])), ok: ['Kenta', 'O olho do Tora tremendo no ar!'], ruim: ['Kenta', '“Ficou com medo” sorrindo?'] }
    ]
  };
}
RP.casos.punho = {
  lutadores: LUT, continuacao,
  id: 'punho', ordem: 2, fila: 2, bocas: [[0, 30]], arroba: '@goro_asakawa', tag: '#PunhoDeVidro',
  tom: {
    receio: { saudacao: '...Vi os números. Vai com calma na caneta, chefe.', duvida: 'Da última vez doeu. Vai mesmo?', refiz: 'Fiz. Olha antes de reclamar.', gostei: 'Tá... respirei.', rotulo: '😞 De cabeça baixa: a última foi mal', porque: 'Era o golpe. Pelo visto não chegou em ninguém.', cansou: 'Não sai mais nada. Imprime.', ideia: 'Tá valendo tudo agora, né. Toma:', estranha: 'Assim? ... Você que sabe.', ufa: 'Menos mal.', fica: 'Tá.', voltei: 'Voltou.', oi: 'Fala. Já sei que foi mal.', abre: ['...', 'Não me cobra.', 'Tentei.', 'Ninguém comprou a última.', 'Minha mão pesou.'] },
    confia: { saudacao: 'Chefe! Manda. O que você riscar eu refaço.', duvida: 'Você costuma acertar. Mesmo assim: vai?', refiz: 'Feito! Voando:', gostei: 'É ISSO! Vamos.', rotulo: '🔥 Pegando fogo: esgotou!', porque: 'PORQUE O SOCO TEM QUE CHEGAR! Sentiu?', cansou: 'Gastei tudo! Vai assim que tá quente!', ideia: 'NA PISCINA?! HA! Toma:', estranha: 'Opa. Coragem. Vai?', ufa: 'Boa! Esse eu queria.', fica: 'Fechado!', voltei: 'De volta:', oi: 'CHEFE! Esgotou! Manda ver.', abre: ['OLHA ESSE!', 'Aqui o chão treme.', 'Esse saiu voando.', 'Esse é o meu.', 'Sente isso.'] }
  }, combina: ['kaiju', 'explosao', 'maquina'],
  eco: (m) => [
    m.erradas.includes('2-3') && 'O Tora saiu com o punho de vidro: agora o vidro é dele.',
    m.erradas.includes('5-2') && 'O Tora saiu comemorando: todo mundo acha que ele ganhou.'
  ].filter(Boolean), serie: 'Punho de Vidro', capitulo: 'Capítulo 12: Terceira rachadura', tema: { papel: RS, tinta: K, destaque: V },
  autor: {
    nome: 'Goro Asakawa', papel: 'autor de Punho de Vidro', retrato,
    saudacao: 'Chefe, o punho de vidro é do Daigo. Tora é o loiro. Lê rápido.', porque: 'Porque o soco precisa chegar no corpo antes da cabeça.', gostei: 'Sentiu? Bom. Era só isso que eu queria.',
    duvida: 'Espera. Isso troca o golpe. Vai mesmo?', cansou: 'Minha mão acabou. Vai do jeito que está.', refiz: 'Pronto. Olha.', ideia: 'Na minha piscina? ...Tá. Aguenta.'
  },
  capa: () => svg(320, 250, R(0, 0, 320, 250, V) + foco(320, 250, 190, 120, K, 40) + G(92, 318, 1.3, lutador('daigo', { quadro: 'capa', pose: 'guarda' })) + G(226, 126, 2.1, braco(LUT.daigo, [-64, 74], [-36, 40], [-6, 6], [30, 24, 20, 4]) + vidro(2)) + onoma('CRAC', 232, 232, 40, -8, VID)),
  quadros, desenhar,
  erros: [
    { quadro: '2-3', dica: 'Quem é o dono do vidro? Olhe os dois braços.', explica: 'O vidro foi parar no braço do Tora. O punho de vidro é do Daigo.', certo: (e) => e.dono === 'daigo' && e.vidro, ok: ['Kenta', 'O choque dos dois! Vidro contra osso, doeu em mim.'], ruim: ['Kenta', 'Desde quando o TORA tem punho de vidro?!'] },
    { quadro: '3-4', dica: 'Ele pede só mais um. Um o quê? Olhe a mão.', explica: 'Daigo ergue uma mão de carne para o último golpe. Faltava o punho de vidro.', certo: (e) => e.dono === 'daigo' && e.vidro, ok: ['Kiyo', 'Ele erguendo o punho rachado... eu sabia que era o último.'], ruim: ['Kiyo', 'Cadê o vidro? É uma mão normal!'] },
    { quadro: '5-2', dica: 'Pense em quem acabou de levar o golpe.', explica: 'O Tora leva o soco e aparece comemorando. Ele tinha que estar caindo.', certo: (e) => e.pose === 'caindo', ok: ['Mei', 'A queda dele parecia um prédio.'], ruim: ['Mei', 'Levou o soco e está comemorando? Quem ganhou?'] }
  ],
  estilo: { quadro: '4-3', defesa: 'O preto fica. Ele olhou pra cima, você vira o olho, e o olho fecha antes da pancada. Mexe mesmo assim?', ok: ['Sr. Ueda', 'No quadro preto eu fechei os olhos sem querer.'], ruim: ['Sr. Ueda', 'O soco veio sem susto. Faltou um respiro antes.'] }
};
})();
