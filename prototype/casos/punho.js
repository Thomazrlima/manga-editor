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

// ---------- Fundos
const foco = (W, H, x, y, c = K, q = 44, o = 1) => rep(q, (i) => { const a = i / q * 6.283 + (i % 3) * .04, r = Math.max(W, H) * 1.3, r0 = Math.min(W, H) * (.34 + (i * 7 % 5) * .045), d = .012 + (i % 4) * .006; return F(`M${n(x + Math.cos(a) * r0)},${n(y + Math.sin(a) * r0)}L${n(x + Math.cos(a - d) * r)},${n(y + Math.sin(a - d) * r)}L${n(x + Math.cos(a + d) * r)},${n(y + Math.sin(a + d) * r)}Z`, c, 0, o); });
const velozes = (W, H, c = K) => rep(26, (i) => { const y = (i * 37) % H, x = (i * 71) % (W * .6), l = W * (.3 + (i % 4) * .14); return F(`M${n(x)},${n(y)}l${n(l)},${1 + i % 3}l${n(-l)},${1 + i % 2}Z`, c, 0, .8); });
const pontos = (W, H, y0 = 0, c = V, o = .35) => { const p = 11; return `<g fill="${c}" opacity="${o}">` + rep(Math.ceil((H - y0) / p), (j) => rep(Math.ceil(W / p) + 1, (i) => `<circle cx="${i * p + (j % 2) * 5}" cy="${n(y0 + j * p)}" r="${n(.6 + 2.8 * j * p / (H - y0 || 1))}"/>`)) + '</g>'; };
// Piscina vazia: azulejo, escada de um lado e porta listrada do outro.
const piscina = (W, H) => { const h = H * .56; return R(0, 0, W, H, RSC) + L(rep(Math.ceil(W / 34) + 1, (i) => `M${i * 34},0V${n(h)}`) + rep(Math.ceil(h / 26), (j) => `M0,${j * 26}H${W}`), 1.4, V, .35) + R(0, h, W, H - h, W0) + L(`M0,${n(h)}H${W}`, 5) + L(rep(9, (i) => `M${n(W / 2 + (i - 4) * W * .09)},${n(h)}L${n(W / 2 + (i - 4) * W * .28)},${H}`), 1.6, K, .35) + L(`M${n(W * .06)},${n(H * .12)}V${n(h)}M${n(W * .14)},${n(H * .12)}V${n(h)}` + rep(5, (i) => `M${n(W * .06)},${n(H * .18 + i * H * .08)}H${n(W * .14)}`), 4) + R(W * .84, H * .2, W * .11, h - H * .2, W0, 4) + rep(4, (i) => R(W * .84, H * .23 + i * H * .085, W * .11, H * .036, V)) + pontos(W, H, h, K, .16); };

// ---------- Punho de vidro e mão de carne. Centro em 0,0.
const RACHAS = ['M-4,-26L2,-10L-8,-2L4,8L0,24', 'M26,-8L10,-4L14,6L-2,10L-22,6', 'M-24,-14L-10,-10L-6,-20'];
const vidro = (r = 0) => F('M-22,-24L8,-30L28,-16L31,10L16,27L-14,29L-29,12L-31,-10Z', VID, 4.5) + F('M8,-30L28,-16L31,10L16,27L6,4Z', VID2) + F('M-22,-24L8,-30L6,4L-18,-4Z', '#c8f6fb') + L('M-31,-10L-18,-4L6,4L31,10M-18,-4L-14,29M6,4L16,27M8,-30L6,4', 2) + L('M-20,-15L-12,-22M-23,-7l3,-3', 4, W0) + RACHAS.slice(0, r).map((d) => L(d, 6.5) + L(d, 2, W0)).join('') + rep(3, (i) => G([-34, 36, 30][i], [-26, -28, 30][i], 1, F('M0,-9L2,-2L9,0L2,2L0,9L-2,2L-9,0L-2,-2Z', W0, 1.5)));
const carne = (pele) => F('M-22,-18L-12,-27L20,-24L28,-12L28,16L14,25L-16,24L-25,10Z', pele, 4.5) + L('M-10,-26L-9,-4M4,-26L5,-3M17,-24L18,-3M-24,0L2,2L14,12L-4,13', 3);
const membro = (d, w, c) => L(d, w + 8) + L(d, w, c);

// ---------- Lutadores. Pés em 0,0; olham para a direita.
const LUT = {
  daigo: { pele: '#f6cdb0', peito: K, calca: W0, faixa: V, larg: 1 },
  tora: { pele: '#d99a72', peito: V, calca: K, faixa: '#f3b13c', larg: 1.45 }
};
const POSES = {
  guarda: { c: [6, -168], p: [0, -138], q: [0, -82], bf: [[30, -108], [50, -136]], bt: [[-28, -108], [2, -118]], pf: [[24, -44], [32, 0]], pt: [[-18, -42], [-34, 0]] },
  corre: { c: [50, -148], p: [30, -124], q: [-2, -80], bf: [[68, -112], [104, -126]], bt: [[-8, -132], [-46, -110]], pf: [[44, -56], [40, -4]], pt: [[-30, -48], [-74, -34]] },
  soco: { c: [22, -166], p: [12, -136], q: [-6, -80], bf: [[58, -130], [104, -136]], bt: [[-18, -104], [10, -114]], pf: [[34, -44], [46, 0]], pt: [[-24, -40], [-54, 0]] },
  joelhos: { c: [24, -116], p: [8, -92], q: [-8, -42], bf: [[36, -58], [48, -18]], bt: [[-24, -54], [-28, -14]], pf: [[30, -16], [6, 0]], pt: [[-30, 0], [-64, -2]] },
  comemora: { c: [0, -170], p: [0, -138], q: [0, -82], bf: [[46, -152], [52, -208]], bt: [[-46, -152], [-52, -208]], pf: [[26, -42], [40, 0]], pt: [[-26, -42], [-40, 0]] },
  ataca: { c: [2, -164], p: [0, -134], q: [-4, -80], bf: [[48, -168], [34, -216]], bt: [[-40, -118], [-60, -150]], pf: [[36, -70], [22, -28]], pt: [[-30, -48], [-62, -22]] },
  caindo: { c: [-10, -168], p: [0, -136], q: [2, -82], bf: [[42, -150], [70, -180]], bt: [[-44, -144], [-72, -170]], pf: [[34, -48], [60, -30]], pt: [[-6, -38], [6, 4]] }
};
function cabeca(quem, cara) {
  const d = LUT[quem], bravo = cara === 'bravo', susto = cara === 'assustado', feliz = cara === 'sorriso', choro = cara === 'chorando';
  const cabelo = quem === 'tora' ? F('M-28,4L-40,-14L-28,-14L-38,-36L-18,-30L-20,-54L-2,-36L10,-58L16,-34L36,-44L28,-20L40,-18L28,-2Z', '#f3b13c', 4) : '';
  const olho = (x) => feliz || choro ? L(`M${x - 6},${choro ? -4 : -1}q6,${choro ? 7 : -8} 12,0`, 3.6) : susto ? C(x, -2, 6, W0, 3) + C(x, -2, 1.8) : F(`M${x - 7},-5L${x + 7},-3L${x + 4},4L${x - 5},3Z`, W0, 2.6) + C(x + 1, 0, 2.8);
  return cabelo + F('M-25,-16L-18,-28L16,-28L26,-14L24,10L10,27L-6,27L-22,12Z', d.pele, 4.5) + (quem === 'daigo' ? F('M-25,-16L-18,-29L16,-29L26,-14L14,-20L2,-16L-12,-21Z', K) : '') + olho(-7) + olho(13) +
    L(bravo || cara === 'neutro' ? 'M-18,-13L1,-7M9,-7L23,-13' : susto ? 'M-16,-16L0,-18M9,-18L22,-16' : 'M-16,-11L0,-13M9,-13L22,-11', bravo ? 6 : 4) +
    (feliz ? F('M-8,10L16,10L12,20L-2,20Z', W0, 3) : susto || choro ? F('M-4,11L10,11L8,22L-2,22Z', '#7c2f45', 3) : bravo ? F('M-8,13L14,11L12,19L-6,20Z', W0, 3) + L('M-7,16L13,15', 1.5) : L('M-4,15H10', 3.4)) +
    (choro ? F('M-13,2q-6,14 0,18q6,-4 0,-18M19,2q-6,14 0,18q6,-4 0,-18', VID, 2) : '');
}
// o: { pose, cara, vidro: bool, rachas, quebrado }
function lutador(quem, o = {}) {
  const d = LUT[quem], p = POSES[o.pose || 'guarda'], k = d.larg, P = (a) => a.join(',');
  const braco = (b) => membro(`M${P(p.p)}L${P(b[0])}L${P(b[1])}`, 13 * k, d.pele) + L(`M${P(b[0])}L${P([(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2])}`, 3, d.faixa);
  const perna = (q) => membro(`M${P(p.q)}L${P(q[0])}`, 20 * k, d.calca) + membro(`M${P(q[0])}L${P(q[1])}`, 12 * k, d.pele) + F(`M${q[1][0] - 10},${q[1][1] - 6}h24l6,10h-30Z`, K, 2);
  const mao = (b, deVidro) => G(b[1][0], b[1][1], o.quebrado && b === p.bf ? 1.7 : .8 * (deVidro ? 1.12 : .85), o.quebrado && b === p.bf ? F('M-14,6L-10,-12L-2,-2L4,-20L10,-4L18,-10L14,10Z', VID, 4) + rep(5, (i) => F(`M${14 + i * 9},${-20 + (i * 17) % 38}l8,3l-6,7Z`, VID, 2.4)) : deVidro ? vidro(o.rachas || 0) : carne(d.pele));
  const [px, py] = p.p, [qx, qy] = p.q, m = 22 * k;
  const fig = braco(p.bt) + mao(p.bt) + perna(p.pt) + perna(p.pf) + F(`M${px - m},${py - 6}L${px + m},${py - 6}L${qx + 14 * k},${qy + 4}L${qx - 14 * k},${qy + 4}Z`, d.peito, 4.5) + L(`M${qx - 14 * k},${qy}H${qx + 14 * k}`, 8, d.faixa) + (quem === 'tora' ? L(`M${px - m + 6},${py + 6}l14,10M${px + m - 6},${py + 6}l-14,10M${px - 14},${py + 26}l10,8`, 5) : '') +
    G(p.c[0], p.c[1], quem === 'tora' ? 1.12 : 1, cabeca(quem, o.cara || 'bravo')) + braco(p.bf) + mao(p.bf, o.vidro);
  return o.pose === 'caindo' ? `<g transform="translate(12,-6) translate(0,-90) rotate(-68) scale(.82) translate(0,90)">${fig}</g>` : fig;
}
const olhos = (W, H, quem, cara) => R(0, 0, W, H, K) + G(W / 2 - Math.min(W / 62, H / 60) * 2, H * .6, Math.min(W / 58, H / 56), cabeca(quem, cara)) + L(`M0,${n(H * .14)}H${W}M0,${n(H * .2)}H${n(W * .7)}M${n(W * .3)},${n(H * .93)}H${W}`, 2, RS, .7);

// Legenda de apresentação, como em mangá de luta; quem tem o vidro leva o punho ao lado do nome.
function nome(x, y, t, s, comVidro) {
  const w = 62, h = comVidro ? 66 : 26;
  return G(x, y, Math.max(.8, s * 1.5), R(-w / 2, -13, w, h, W0, 2.5) + `<text y="5" font-family="'Dela Gothic One',Impact,sans-serif" font-size="14" text-anchor="middle" fill="${K}">${t}</text>` + (comVidro ? G(0, 31, .58, vidro(0)) : ''));
}
// ---------- Quadros
const DESENHOS = {
  '1-1': (W, H) => { const s = Math.min(H / 330, W / 420); return (e) => piscina(W, H) + G(W * .72, H * .93, s, lutador('daigo', { vidro: e.dono === 'daigo' && e.vidro, rachas: 0 }), ' scale(-1,1)') + G(W * .28, H * .93, s * 1.1, lutador('tora', { vidro: e.dono === 'tora' && e.vidro })) + (e.nomes ? nome(W * .74, H * .14, 'DAIGO', s, e.dono === 'daigo' && e.vidro) + nome(W * .3, H * .14, 'TORA', s, e.dono === 'tora' && e.vidro) : ''); },
  '1-2': (W, H) => (e) => close(W, H, e, 1),
  '1-3': (W, H) => (e) => olhos(W, H, 'tora', e.cara),
  '2-1': (W, H) => (e) => R(0, 0, W, H, RS) + (e.linhas ? velozes(W, H) : pontos(W, H, H * .5)) + G(W * .45, H * .88, Math.min(H / 250, W / 230), lutador('daigo', { pose: 'corre', vidro: true })) + (e.som ? onoma('DADADA', W * .5, H * .16, Math.min(30, W / 6.5), -8, K) : ''),
  '2-2': (W, H) => (e) => { const s = Math.min(H / 260, W / 190); return R(0, 0, W, H, W0) + (e.linhas ? foco(W, H, W * .5, H * .42, K) : pontos(W, H, H * .3)) + G(W * .2, H * .96, s, lutador('daigo', { pose: 'soco', vidro: true })) + G(W * .92, H * .96, s, lutador('tora', {}), ' scale(-1,1)') + (e.som ? onoma('TAC!', W * .5, H * .24, Math.min(46, W / 4)) : ''); },
  '2-3': (W, H) => (e) => { const s = Math.min(H / 280, W / 310); return R(0, 0, W, H, RSC) + foco(W, H, W * .5, H * .4, V, 40, .75) + G(W * .76, H * .96, s, lutador('daigo', { pose: 'guarda', vidro: e.dono === 'daigo' && e.vidro, rachas: 1 }), ' scale(-1,1)') + G(W * .3, H * .96, s, lutador('tora', { pose: 'ataca', vidro: e.dono === 'tora' && e.vidro })) + onoma('VUUUM', W * .72, H * .2, Math.min(34, W / 8), 8, K); },
  '3-1': (W, H) => (e) => R(0, 0, W, H, V) + foco(W, H, W * .5, H * .45, K, 36) + G(W * .5, H * (e.pose === 'caindo' ? .9 : .98), Math.min(H / 255, W / 210), lutador('tora', { pose: e.pose, cara: e.pose === 'comemora' ? 'sorriso' : e.pose === 'caindo' ? 'assustado' : 'bravo' })) + (e.pose === 'ataca' ? L(`M${n(W * .7)},${n(H * .12)}q${n(W * .14)},${n(H * .1)} ${n(W * .1)},${n(H * .34)}M${n(W * .76)},${n(H * .06)}q${n(W * .16)},${n(H * .12)} ${n(W * .12)},${n(H * .4)}`, 6, W0) : ''),
  '3-2': (W, H) => (e) => close(W, H, e, 2),
  '3-3': (W, H) => (e) => piscina(W, H) + G(W * .5, H * .93, Math.min(H / 190, W / 150), lutador('daigo', { pose: 'joelhos', cara: e.cara, vidro: true, rachas: 2 })) + onoma('HAA...', W * .35, H * .16, Math.min(22, W / 7), -10, K),
  '3-4': (W, H) => (e) => { const s = Math.min(H / 130, W / 190), x = W * .5, tem = e.dono === 'daigo'; return R(0, 0, W, H, K) + foco(W, H, x, H * .55, RS, 40, .8) + G(x - 46 * s, H + 92 * s, s, lutador('daigo', { pose: 'guarda', cara: e.cara || 'bravo' })) + punhoNaCara(x + 34 * s, H * .68, s * 1.25, e); },
  '4-1': (W, H) => (e) => R(0, 0, W, H, W0) + pontos(W, H, 0, V, .5) + foco(W, H, W * .5, H * .4, K, 30) + G(W * .5, H * (e.pose === 'caindo' ? .9 : .99), Math.min(H / 235, W / 200), lutador('tora', { pose: e.pose, cara: e.pose === 'comemora' ? 'sorriso' : e.pose === 'caindo' ? 'assustado' : 'bravo' })),
  '4-2': (W, H) => (e) => olhos(W, H, 'daigo', e.cara),
  '4-3': (W, H) => (e) => e.preto ? R(0, 0, W, H, K) + L(`M8,8H${W - 8}V${H - 8}H8Z`, 1.5, W0, .25) : R(0, 0, W, H, RSC) + foco(W, H, W * .5, H * .55) + G(W * .5, H * .6, Math.min(W, H) / 100, vidro(2)) + onoma('VUUM', W * .5, H * .2, Math.min(30, W / 5)),
  '4-4': (W, H) => (e) => { const s = Math.min(H / 190, W / 300); return R(0, 0, W, H, V) + foco(W, H, W * .46, H * .42, K, 46) + G(W * .2, H + 40 * s, s * 1.15, lutador('tora', { cara: 'assustado', vidro: e.dono === 'tora' && e.vidro })) + G(W * .84, H + 36 * s, s * 1.1, lutador('daigo', { pose: 'soco', vidro: e.dono === 'daigo' && e.vidro, rachas: e.rachas ?? 2 }), ' scale(-1,1)') + (e.som ? onoma('CRAC!', W * .45, H * .95, Math.min(46, W / 6), -8, K) : ''); },
  '5-1': (W, H) => () => { const x = W * .5, y = H * .5, s = Math.min(W, H) / 200; return R(0, 0, W, H, K) + foco(W, H, x, y, W0, 52, .9) + rep(22, (i) => { const a = i * 2.4, r = (26 + (i * 17) % 80) * s; return G(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r, s * (.5 + (i % 4) * .35), F('M-10,-4L4,-14L13,3L-2,10Z', i % 3 ? VID : '#c8f6fb', 3) + L('M-3,-6L5,-9', 2, W0), ` rotate(${i * 49})`); }) + G(x, y, s * .9, vidro(3)) + onoma('PAAAM', W * .5, H * .92, Math.min(46, W / 6), -4, VID); },
  '5-2': (W, H) => (e) => R(0, 0, W, H, RSC) + (e.pose === 'comemora' ? foco(W, H, W * .5, H * .45, '#f3b13c', 30, .8) : velozes(W, H, V)) + G(W * .5, H * (e.pose === 'caindo' ? .82 : .96), Math.min(H / 250, W / 160), lutador('tora', { pose: e.pose, cara: e.pose === 'comemora' ? 'sorriso' : e.pose === 'caindo' ? 'chorando' : 'bravo' })) + (e.pose === 'caindo' ? onoma('DOOM', W * .5, H * .93, Math.min(34, W / 4), -4, K) : e.pose === 'comemora' ? onoma('É!!', W * .5, H * .2, Math.min(38, W / 3.6), -10) : ''),
  '5-3': (W, H) => (e) => piscina(W, H) + G(W * .42, H * .97, Math.min(H / 230, W / 170), lutador('daigo', { pose: 'guarda', cara: e.cara, quebrado: true }))
};
function close(W, H, e, rachas) {
  const d = LUT[e.dono], s = Math.min(W, H) / 92, x = W * .5, y = H * .5;
  return R(0, 0, W, H, e.dono === 'tora' ? '#f6c86a' : RS) + foco(W, H, x, y, K, 34, .9) + G(x, y, s, membro('M-8,70L-2,14', 30 * d.larg, d.pele) + L('M-20,42L14,48M-22,52L12,58M-24,62L10,68', 6, d.faixa === V ? K : d.faixa) + (e.vidro ? G(0, 0, 1, vidro(rachas)) : G(0, 0, 1, carne(d.pele)))) + (rachas ? onoma(rachas === 1 ? 'TRINC' : 'TRAC!', W * .68, H * .92, Math.min(26, W / 7), -8, K) : '');
}
function punhoNaCara(x, y, s, e) { return G(x, y, s, membro('M-40,60L0,10', 24, LUT[e.dono].pele) + (e.vidro ? vidro(2) : carne(LUT[e.dono].pele))); }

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
  op('caindo', 'Tora cai', { pose: 'caindo' }, ['cai', 'derrub', 'nocaute', 'no chao', 'tomba'])
];
const CARA = () => [
  op('bravo', 'Com raiva', { cara: 'bravo' }, ['raiva', 'brav', 'furios']),
  op('susto', 'Assustado', { cara: 'assustado' }, ['assust', 'medo', 'susto']),
  op('sorri', 'Sorrindo', { cara: 'sorriso' }, ['sorri', 'ri']),
  op('chora', 'Chorando', { cara: 'chorando' }, ['chor', 'lagrima'])
];
const LINHAS = () => [
  op('semlinha', 'Sem linhas de ação', { linhas: false }, ['sem linha', 'tira as linhas', 'menos linha']),
  op('comlinha', 'Com linhas de ação', { linhas: true }, ['com linha', 'velocidade', 'mais movimento'])
];
const SOM = () => [
  op('semsom', 'Sem onomatopeia', { som: false }, ['sem som', 'sem onomatopeia', 'tira o som', 'tira o barulho']),
  op('comsom', 'Com onomatopeia', { som: true }, ['com som', 'onomatopeia', 'barulho'])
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
  '3-3': q('meio', 'Daigo de joelhos', 'No chão. Sem fôlego. Deixei pequeno de cara grande.', { cara: 'chorando' }, [cara]),
  '3-4': q('cheio', 'Daigo ergue o punho para a câmera', 'Punho na cara do leitor. Última carta.', { dono: 'daigo', vidro: false, cara: 'bravo' }, [punho], { erro: true, fala: [['Daigo', 'Só mais um.', 'te']] }),
  '4-1': q('cheio', 'Tora salta sobre Daigo', 'Ele vem de cima. Visto de baixo, pra esmagar.', { pose: 'ataca' }, [pose]),
  '4-2': q('meio', 'Daigo olha para cima', 'Olhou. Entendeu. Prende a respiração.', { cara: 'assustado' }, [cara]),
  '4-3': { t: 'meio', alt: 'Um quadro inteiramente preto', comento: 'Preto. Chapado. Antes da pancada.', porque: 'O olho fecha antes do soco. Se ela não pesar, a culpa é do quadro seguinte.', fala: [], estado: { preto: true }, opcoes: [
    op('mostrar', 'Mostrar o soco', { preto: false }, ['mostra o soco', 'mostrar o soco', 'desenha', 'tira o preto', 'clareia']),
    op('preto', 'Quadro todo preto', { preto: true }, ['preto', 'escur', 'apaga tudo'])
  ] },
  '4-4': q('cheio', 'O punho de vidro acerta o queixo de Tora', 'O soco. O capítulo inteiro é pra esse quadro.', { ...D, som: true }, [punho, som]),
  '5-1': { t: 'alto', alt: 'O punho explode em cacos', comento: 'Estilhaçou. Terceira rachadura.', fala: [], estado: {}, opcoes: [op('mudo', 'Sem fala', {}, ['silencio'], { fala: [] }), op('narra', 'Fala: “Três.”', {}, ['tres', 'conta', 'narra'], { fala: [['Daigo', 'Três.', 'te']] })] },
  '5-2': q('meio', 'Tora depois do golpe', 'E o grandão, depois de levar aquilo no queixo.', { pose: 'comemora' }, [pose], { erro: true }),
  '5-3': q('meio', 'Daigo olha o pulso sem punho', 'O preço. Ganhou e ficou sem a mão.', { cara: 'neutro' }, [cara], { fala: [['Daigo', 'Valeu.', 'te']] })
};
const desenhar = (id, estado, W, H) => svg(W, H, DESENHOS[id](W, H)(estado) + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : ''));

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
  const BASE = { '1-1': '1-1', '2-1': '4-4', '2-2': '1-3', '2-3': '5-1', '3-1': '5-2', '3-2': '3-3', '3-3': '5-3', '4-1': '4-1', '4-2': '4-2', '4-3': '2-1', '5-1': '3-3', '5-2': '1-1', '5-3': '1-3' };
  return {
    capitulo: 'Capítulo 14: A última conta', canon: { dono }, quadros: Q, estilo: null, eco: () => [],
    pedeEnquadre: { quadro: '4-1', id: 'inclinado', fala: 'Entorta esse salto. Quero o leitor tonto.', obrigado: 'Isso! Girou tudo:', post: ['Kenta', 'O salto torto me deu vertigem!'] },
    desenhar: (id, estado, W, H) => {
      const d = BASE[id] ? DESENHOS[BASE[id]](W, H)(id === '2-1' ? { ...estado, rachas: 2 } : estado) : close(W, H, estado, estado.rachas);
      return svg(W, H, d + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : ''));
    },
    autor: { ...RP.casos.punho.autor, saudacao: mem.passo > 0 ? 'Fim do arco. Conta as rachaduras comigo.' : 'Último capítulo. Olha os detalhes desta vez.' },
    erros: [
      { quadro: '1-3', dica: 'Conta as rachaduras junto com o Daigo.', certo: (e, fala) => e.rachas === 2 || !fala.some((f) => /duas/i.test(f[1])), ok: ['Kiyo', 'Uma, duas... eu contei junto.'], ruim: ['Kiyo', 'Ele diz “duas” e só tem uma rachadura.'] },
      { quadro: '2-2', dica: 'A narração fala do que o Tora sentiu. O olho mostra?', certo: (e, fala) => e.cara === 'assustado' || !fala.some((f) => /medo/i.test(f[1])), ok: ['Mei', 'O medo dele me arrepiou.'], ruim: ['Mei', '“Teve medo” sorrindo desse jeito?'] },
      { quadro: '3-1', dica: 'A narração diz onde ele foi parar. Ele está lá?', certo: (e, fala) => e.pose === 'caindo' || !fala.some((f) => /ch[aã]o/i.test(f[1])), ok: ['Kenta', 'Senti o chão tremer.'], ruim: ['Kenta', '“Foi ao chão” de braços para cima?'] },
      { quadro: '4-2', dica: 'Que cara faz alguém travado de susto?', certo: (e, fala) => e.cara === 'assustado' || !fala.some((f) => /susto/i.test(f[1])), ok: ['Kiyo', 'O olho do Daigo arregalado. Travei junto.'], ruim: ['Kiyo', '“O susto travou” e ele está sorrindo?'] },
      { quadro: '5-1', dica: 'Leia a narração e olhe o rosto dele.', certo: (e, fala) => e.cara === 'chorando' || !fala.some((f) => /chorou/i.test(f[1])), ok: ['Mei', 'Terminou chorando. Eu também.'], ruim: ['Mei', '“Chorou no chão” com esse sorriso?'] }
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
    desenhar: (id, estado, W, H) => svg(W, H, (id === '1-2' ? close(W, H, estado, 0) : DESENHOS[BASE[id]](W, H)({ ...estado, rachas: 0 })) + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : '')),
    autor: { ...RP.casos.punho.autor, saudacao: mem.estilo ? 'Mexeram no meu preto. Capítulo 13. Lê e não inventa.' : doTora ? 'O Tora saiu com o vidro. Agora é dele. Capítulo 13.' : ganhou ? 'Todo mundo acha que o Tora ganhou. Capítulo 13: revanche.' : mem.passo > 0 ? 'Esgotou. Sentiram o soco. Capítulo 13.' : 'Capítulo 13. Desta vez pega o que eu perdi.' },
    erros: [
      { quadro: '2-1', dica: 'Na revanche, de quem é o punho?', certo: (e) => e.dono === dono && e.vidro, ok: ['Kenta', 'O vidro continuou com o mesmo dono. Que soco.'], ruim: ['Kenta', doTora ? 'O vidro não era do Tora agora?' : 'De novo o punho de vidro trocando de braço!'] },
      { quadro: '2-2', dica: 'Releia a narração. Ele caiu?', certo: (e, fala) => e.pose === 'caindo' || !fala.some((f) => /caiu/i.test(f[1])), ok: ['Mei', 'Caiu de verdade. Ouvi o chão.'], ruim: ['Mei', '“O gigante caiu” e ele está comemorando?'] },
      { quadro: '3-2', dica: 'A narração fala de dor. O rosto fala de quê?', certo: (e, fala) => e.cara === 'chorando' || !fala.some((f) => /chorou/i.test(f[1])), ok: ['Kiyo', 'O Daigo chorando... doeu.'], ruim: ['Kiyo', '“Chorou de dor” rindo?'] },
      { quadro: '4-3', dica: 'Um lutador com medo faz essa cara?', certo: (e, fala) => e.cara === 'assustado' || !fala.some((f) => /medo/i.test(f[1])), ok: ['Kenta', 'O olho do Tora tremendo no ar!'], ruim: ['Kenta', '“Ficou com medo” sorrindo?'] }
    ]
  };
}
RP.casos.punho = {
  continuacao,
  id: 'punho', ordem: 2, fila: 2, bocas: [[0, 30]], arroba: '@goro_asakawa', tag: '#PunhoDeVidro',
  tom: {
    receio: { saudacao: 'Vai com calma na caneta, chefe.', duvida: 'Da última vez doeu. Vai mesmo?', refiz: 'Fiz. Olha antes de reclamar.', gostei: 'Tá... respirei.' },
    confia: { saudacao: 'Chefe! Manda. O que você riscar eu refaço.', duvida: 'Você costuma acertar. Mesmo assim: vai?', refiz: 'Feito! Voando:', gostei: 'É ISSO! Vamos.' }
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
  capa: () => svg(320, 250, R(0, 0, 320, 250, V) + foco(320, 250, 190, 120, K, 40) + G(92, 318, 1.3, lutador('daigo', { pose: 'guarda' })) + G(226, 126, 2.1, membro('M-60,70L-6,8', 30, LUT.daigo.pele) + vidro(2)) + onoma('CRAC', 232, 232, 40, -8, VID)),
  quadros, desenhar,
  erros: [
    { quadro: '2-3', dica: 'Quem é o dono do vidro? Olhe os dois braços.', certo: (e) => e.dono === 'daigo' && e.vidro, ok: ['Kenta', 'O choque dos dois! Vidro contra osso, doeu em mim.'], ruim: ['Kenta', 'Desde quando o TORA tem punho de vidro?!'] },
    { quadro: '3-4', dica: 'Ele pede só mais um. Um o quê? Olhe a mão.', certo: (e) => e.dono === 'daigo' && e.vidro, ok: ['Kiyo', 'Ele erguendo o punho rachado... eu sabia que era o último.'], ruim: ['Kiyo', 'Cadê o vidro? É uma mão normal!'] },
    { quadro: '5-2', dica: 'Pense em quem acabou de levar o golpe.', certo: (e) => e.pose === 'caindo', ok: ['Mei', 'A queda dele parecia um prédio.'], ruim: ['Mei', 'Levou o soco e está comemorando? Quem ganhou?'] }
  ],
  estilo: { quadro: '4-3', defesa: 'O preto fica. Ele olhou pra cima, você vira o olho, e o olho fecha antes da pancada. Mexe mesmo assim?', ok: ['Sr. Ueda', 'No quadro preto eu fechei os olhos sem querer.'], ruim: ['Sr. Ueda', 'O soco veio sem susto. Faltou um respiro antes.'] }
};
})();
