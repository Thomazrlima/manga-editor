// Bonecos montados por peças: porte, rosto, olhos, cabelo, roupa e pose. Cada autor combina as
// suas num "preset"; um capítulo novo (ou gerado) só precisa escolher peças. Sem ids de SVG.
(() => {
const K = '#17121f', W0 = '#fffaf6';
const n = (v) => Math.round(v * 10) / 10;
const F = (d, c, w = 0, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"${w ? ` stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''}/>`;
const L = (d, w = 3, c = K, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const C = (x, y, r, c = K, w = 0) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}"${w ? ` stroke="${K}" stroke-width="${w}"` : ''}/>`;
// ---------- O catálogo do Goro: peças que só ele usa. Farol e cozinha terão os seus.
const G = (x, y, s, inner, rot = 0) => `<g transform="translate(${n(x)},${n(y)})${rot ? ` rotate(${n(rot)})` : ''} scale(${n(s * 100) / 100})">${inner}</g>`;
const P = (p) => `${n(p[0])},${n(p[1])}`;
const soma = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const normal = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], d = Math.hypot(x, y) || 1; return [-y / d, x / d]; };
const angulo = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;

// Um osso com carne: largo numa ponta, fino na outra, com o volume do músculo no meio.
function osso(a, b, la, lb, musculo = 0) {
  const v = normal(a, b), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return `M${P(soma(a, v, la / 2))}Q${P(soma(m, v, (la + lb) / 4 + musculo))} ${P(soma(b, v, lb / 2))}A${n(lb / 2)},${n(lb / 2)} 0 0 0 ${P(soma(b, v, -lb / 2))}Q${P(soma(m, v, -(la + lb) / 4 - musculo * .45))} ${P(soma(a, v, -la / 2))}A${n(la / 2)},${n(la / 2)} 0 0 0 ${P(soma(a, v, la / 2))}Z`;
}
// Sombra chapada do lado de baixo do osso.
function sombra(a, b, la, lb, c) {
  let v = normal(a, b); if (v[1] < 0 || (v[1] === 0 && v[0] > 0)) v = [-v[0], -v[1]];
  return F(`M${P(soma(a, v, la * .5))}L${P(soma(b, v, lb * .5))}L${P(soma(b, v, lb * .08))}Q${P(soma([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], v, (la + lb) * .1))} ${P(soma(a, v, la * .08))}Z`, c);
}
// Membro de dois ossos: primeiro o contorno inteiro, depois as cores, para a junta não ter emenda.
function membro(a, b, c, larg, cor1, cor2, tom1, tom2, linha) {
  const s1 = osso(a, b, larg[0], larg[1], larg[3]), s2 = osso(b, c, larg[1] * 1.08, larg[2], larg[3] * .7);
  return L(s1, linha * 2) + L(s2, linha * 2) + F(s1, cor1) + sombra(a, b, larg[0], larg[1], tom1) + F(s2, cor2) + sombra(b, c, larg[1], larg[2], tom2) + C(b[0], b[1], larg[1] * .36, cor2);
}
// Traços curtos e paralelos no lado da sombra, como na tinta.
function hachura(a, b, larg) {
  let v = normal(a, b); if (v[1] < 0 || (v[1] === 0 && v[0] > 0)) v = [-v[0], -v[1]];
  return L(Array.from({ length: 5 }, (_, i) => { const q = soma([a[0] + (b[0] - a[0]) * (.2 + i * .13), a[1] + (b[1] - a[1]) * (.2 + i * .13)], v, larg * .46); return `M${P(q)}L${P(soma(soma(q, v, -larg * (.34 - i * .03)), [b[0] - a[0], b[1] - a[1]], .07))}`; }).join(''), 1.1, K, .65);
}
// Punho fechado apontando para +x.
const punho = (pele, tom) => F('M-13,-13Q2,-20 15,-14Q21,-11 20,-4L20,9Q19,17 8,17L-6,16Q-15,13 -15,2Z', pele, 4) + F('M-13,6Q0,12 19,8Q18,17 8,17L-6,16Q-12,14 -13,6Z', tom) + L('M8,-15V-3M14,-13L14,-2M1,-16V-4M20,-1H-1Q-7,0 -5,7L6,9', 2.6);
const bota = (cor, faixa) => F('M-9,-17L8,-17L10,-9Q24,-7 26,0L-10,1Z', cor, 4) + L('M-9,-12H8', 4, faixa);

// ---------- Poses. Pés em 0,0; o lutador olha para a direita. ombro da frente/de trás saem do pescoço.
const POSES = {
  guarda: { c: [8, -172], n: [1, -143], q: [-5, -84], bf: [[34, -106], [47, -140]], bt: [[-33, -108], [-2, -128]], pf: [[25, -46], [35, -2]], pt: [[-28, -44], [-39, -2]] },
  corre: { c: [54, -150], n: [33, -128], q: [-5, -82], bf: [[68, -96], [104, -116]], bt: [[-6, -136], [-48, -114]], pf: [[48, -62], [42, -8]], pt: [[-36, -52], [-80, -34]] },
  soco: { c: [30, -168], n: [16, -141], q: [-10, -82], bf: [[68, -134], [116, -142]], bt: [[-24, -108], [8, -124]], pf: [[38, -48], [50, -2]], pt: [[-32, -44], [-60, -2]] },
  joelhos: { c: [30, -120], n: [12, -97], q: [-12, -44], bf: [[42, -58], [54, -14]], bt: [[-24, -52], [-30, -10]], pf: [[34, -18], [4, -6]], pt: [[-34, -6], [-72, -6]] },
  comemora: { c: [0, -176], n: [0, -147], q: [0, -85], bf: [[50, -154], [52, -212]], bt: [[-50, -154], [-52, -212]], pf: [[24, -44], [40, -2]], pt: [[-24, -44], [-40, -2]] },
  ataca: { c: [8, -170], n: [-1, -142], q: [-8, -83], bf: [[52, -172], [28, -224]], bt: [[-48, -122], [-72, -158]], pf: [[42, -72], [24, -28]], pt: [[-36, -48], [-68, -20]] },
  caindo: { c: [-16, -172], n: [-3, -143], q: [5, -85], bf: [[46, -152], [76, -184]], bt: [[-48, -146], [-78, -174]], pf: [[38, -52], [64, -32]], pt: [[-10, -40], [8, 0]] },
  // Golpes: n = base do pescoço, q = quadril; bf/pf vêm na frente, bt/pt atrás. [cotovelo, mão], [joelho, pé].
  direto: { c: [44, -160], n: [30, -135], q: [-8, -80], bf: [[84, -138], [138, -138]], bt: [[-6, -104], [28, -118]], pf: [[40, -52], [52, -2]], pt: [[-42, -40], [-76, -2]] },
  gancho: { c: [20, -152], n: [10, -126], q: [-8, -72], bf: [[46, -112], [52, -176]], bt: [[-28, -94], [4, -110]], pf: [[36, -40], [42, -2]], pt: [[-38, -38], [-56, -2]] },
  chute: { c: [-26, -166], n: [-18, -138], q: [-2, -84], bf: [[10, -116], [36, -140]], bt: [[-52, -116], [-70, -84]], pf: [[48, -100], [108, -122]], pt: [[-12, -44], [-20, -2]] },
  voadora: { c: [-30, -176], n: [-20, -150], q: [-2, -100], bf: [[6, -130], [30, -156]], bt: [[-54, -156], [-86, -176]], pf: [[46, -92], [100, -74]], pt: [[-10, -54], [-50, -50]] },
  joelhada: { c: [6, -182], n: [-2, -155], q: [-6, -100], bf: [[34, -140], [30, -184]], bt: [[-38, -128], [-30, -166]], pf: [[46, -112], [20, -66]], pt: [[-24, -54], [-40, -10]] },
  bloqueio: { c: [-12, -160], n: [-16, -133], q: [-8, -78], bf: [[26, -112], [20, -166]], bt: [[8, -100], [34, -150]], pf: [[24, -40], [30, -2]], pt: [[-36, -40], [-52, -2]] },
  esquiva: { c: [-52, -124], n: [-38, -103], q: [-2, -62], bf: [[-10, -74], [18, -100]], bt: [[-70, -76], [-62, -114]], pf: [[36, -40], [52, -2]], pt: [[-34, -30], [-44, -2]] },
  preparo: { c: [-8, -158], n: [-12, -132], q: [-4, -78], bf: [[22, -116], [52, -134]], bt: [[-58, -138], [-46, -96]], pf: [[36, -46], [46, -2]], pt: [[-32, -36], [-46, -2]] },
  agachado: { c: [22, -102], n: [10, -80], q: [-14, -40], bf: [[44, -52], [62, -76]], bt: [[-24, -36], [-6, -4]], pf: [[34, -36], [30, -2]], pt: [[-46, -30], [-40, -2]] },
  rugido: { c: [-6, -176], n: [-4, -147], q: [0, -85], bf: [[48, -112], [62, -72]], bt: [[-52, -112], [-64, -72]], pf: [[32, -44], [48, -2]], pt: [[-32, -44], [-48, -2]] },
  lancado: { c: [-62, -108], n: [-40, -96], q: [10, -92], bf: [[-44, -136], [-70, -160]], bt: [[-56, -64], [-92, -52]], pf: [[46, -112], [76, -92]], pt: [[40, -62], [78, -52]] },
  cansado: { c: [26, -140], n: [14, -117], q: [-8, -72], bf: [[28, -76], [34, -34]], bt: [[-14, -74], [-4, -34]], pf: [[24, -40], [30, -2]], pt: [[-28, -38], [-38, -2]] },
  encarada: { c: [2, -180], n: [-1, -150], q: [-2, -86], bf: [[34, -116], [28, -76]], bt: [[-36, -116], [-30, -76]], pf: [[18, -44], [26, -2]], pt: [[-18, -44], [-26, -2]] }
};

// ---------- Peças do rosto. Cada peça sai de medidas, não de um desenho pronto: trocar um número dá outra.
// Cabeça de uns 56 de altura, centro em 0,0, em três quartos para a direita.
// rosto: [largura da testa, largura do queixo, altura do queixo]
const rostoDe = ([l, q, h]) => `M${-l},-14C${-l},-35 ${l + 3},-37 ${l + 3},-12L${l + 2},${n(h * .25)}L${n(q + 9)},${n(h * .72)}L${n(q * .45 + 4)},${h}L${n(-q * .45 + 2)},${h - 1}L${n(-q - 7)},${n(h * .58)}L${-l},6Z`;
// Cabelo espetado: [pontas, comprimento, penteado para trás, franja]
function espetado([pontas, alto, varrido, franja], c, t) {
  const p = [];
  for (let i = 0; i <= pontas; i++) {
    const a = Math.PI * (1.04 + i / pontas * .92), r = 27 + (i % 2 ? alto : alto * .62) + (i % 3) * 3;
    p.push([Math.cos(a) * r * 1.08 - varrido * (1 - i / pontas * .5), Math.sin(a) * r - 6]);
    if (i < pontas) { const m = Math.PI * (1.04 + (i + .5) / pontas * .92); p.push([Math.cos(m) * 29, Math.sin(m) * 24 - 9]); }
  }
  const franjas = Array.from({ length: franja }, (_, i) => { const x = 26 - (i + 1) * 42 / franja; return `L${n(x + 19 / franja)},${-9 - (i % 2) * 4}L${n(x)},-21`; }).join('');
  return F(`M-25,3L${p.map(P).join('L')}L29,-13${franjas}L-19,5Z`, c, 2.8) +
    F(`M-25,3L${p.slice(0, 3).map(P).join('L')}L-19,-20L-19,5Z`, t) +
    p.filter((_, i) => i % 2 === 0 && i > 1).map(([x, y]) => L(`M${n(x * .82)},${n(y * .82 - 3)}L${n(x * .62)},${n(y * .62 - 6)}`, 2, '#fffaf6', .7)).join('');
}
const CABELOS = {
  espetado: (d) => espetado(d.corte, d.corCabelo, d.tomCabelo),
  curto: (d) => (d.faixa && !d.semFaixa ? L('M-22,-17Q-42,-18 -52,-4M-22,-14Q-36,-4 -38,12', 7) + L('M-22,-17Q-42,-18 -52,-4M-22,-14Q-36,-4 -38,12', 3.4, d.faixa) : '') +
    F(`M-25,2L-27,-18Q-22,-41 3,-40Q28,-40 29,-16${Array.from({ length: d.corte[3] || 4 }, (_, i) => { const q = d.corte[3] || 4, x = 29 - (i + 1) * 43 / q; return `L${n(x + 26 / q)},${-21 - (i % 2) * 2}L${n(x)},${-12 - (i % 3) * 3}`; }).join('')}L-16,-2Z`, d.corCabelo, 2.8) +
    (d.semFaixa ? '' : L('M-25,-19Q0,-27 28,-19', 10) + L('M-25,-19Q0,-27 28,-19', 5.6, d.faixa)) + L('M-12,-35Q2,-38 14,-34M-17,-30Q-10,-33 -6,-32', 2, '#8d84a8')
};

// Sobrancelhas, olhos e boca de cada expressão.
const EXPRESSOES = {
  bravo: { sob: 'M-18,-12L0,-4M8,-4L24,-13', olho: 'firme', boca: 'dentes' },
  neutro: { sob: 'M-17,-10L0,-9M8,-9L23,-11', olho: 'firme', boca: 'reta' },
  assustado: { sob: 'M-18,-15L-1,-19M9,-19L24,-15', olho: 'arregalado', boca: 'aberta' },
  sorriso: { sob: 'M-17,-12Q-9,-17 0,-13M9,-13Q16,-17 23,-12', olho: 'risonho', boca: 'riso' },
  chorando: { sob: 'M-18,-8L0,-15M9,-15L24,-8', olho: 'apertado', boca: 'choro' }
};
function olho(x, tipo, iris, [alt, inc, ir] = [1, 0, 1], lado = 1) {
  if (tipo === 'risonho') return L(`M${x - 7},1Q${x},-8 ${x + 7},1`, 3);
  if (tipo === 'apertado') return L(`M${x - 7},-3L${x + 6},0L${x - 6},4`, 2.8);
  if (tipo === 'arregalado') return `<ellipse cx="${x}" cy="0" rx="7" ry="${n(7 + alt)}" fill="${W0}" stroke="${K}" stroke-width="2"/>` + C(x + 1, 0, 1.8 * ir, K);
  const t = inc * lado;
  return F(`M${x - 8},${n(-4 * alt + t)}L${x + 8},${n(-3 * alt - t)}Q${x + 6},${n(6 * alt)} ${x},${n(5 * alt)}Q${x - 6},${n(5 * alt)} ${x - 8},${n(-4 * alt + t)}Z`, W0, 1.4) + C(x + 2, .4, 3.4 * ir * Math.min(1, alt + .1), iris) + C(x + 2, .4, 1.5 * ir) + C(x + 3.4, -1.2, 1, W0) + L(`M${x - 9},${n(-4.4 * alt + t)}L${x + 9},${n(-3 * alt - t)}`, 3.2);
}
const BOCAS = {
  dentes: F('M-6,13L16,11L13,21L-3,22Z', W0, 2.8) + L('M-3,17L13,16M3,12V21M9,12V21', 1.4),
  reta: L('M-2,16Q5,14 14,16', 3.2),
  aberta: F('M0,12Q6,8 13,12Q14,25 6,25Q-1,24 0,12Z', '#6d2238', 2.8),
  riso: F('M-7,11Q5,14 18,10Q14,25 5,25Q-4,23 -7,11Z', '#6d2238', 2.8) + F('M-5,12Q5,15 16,11L14,15Q5,18 -3,16Z', W0),
  choro: F('M-4,22Q4,8 16,20Q6,17 -4,22Z', '#6d2238', 2.8)
};
function cabeca(d, cara = 'neutro') {
  const e = EXPRESSOES[cara] || EXPRESSOES.neutro;
  return F(rostoDe(d.rosto), d.pele, 3) + F('M-21,-12Q-12,4 -13,13L-4,25L-16,16L-21,4Z', d.tom) + L('M-18,6L-12,12M-18,11L-12,17M-15,17L-9,23', 1, K, .55) + L('M14,6L22,3M15,9L20,8', 1, K, .5) +
    F('M-22,-3Q-31,-6 -30,4Q-29,13 -20,11Z', d.pele, 2.2) + L('M-27,1Q-23,0 -23,6', 1.8) +
    olho(-8, e.olho, d.iris, d.olhos, 1) + olho(15, e.olho, d.iris, d.olhos, -1) + L(e.sob, d.sobrancelha) + L('M6,-2L9,7L3,8', 1.8) + BOCAS[e.boca] +
    (cara === 'chorando' ? F('M-13,5Q-19,18 -14,25Q-7,20 -13,5ZM19,5Q13,18 18,25Q25,20 19,5Z', '#7fe3ef', 2) : '') +
    (cara === 'assustado' ? F('M27,-13Q33,-2 28,1Q21,-1 27,-13Z', '#7fe3ef', 2) + L('M-19,7L-13,13M-15,5L-9,11', 1.4) : '') +
    (cara === 'bravo' && d.cicatriz ? L('M17,6L26,14M19,13L24,8', 2.4) : '') +
    CABELOS[d.cabelo](d);
}

// Qualquer lutador novo é um sorteio entre as peças; o mesmo número dá sempre o mesmo.
const CATALOGO = {
  testa: [21, 23, 25, 27], queixo: [8, 13, 18, 22], altura: [27, 30, 33],
  olhoAlt: [.6, .8, 1, 1.2], olhoInc: [-2, 0, 2, 3.5], olhoIris: [.8, 1, 1.25],
  sobrancelha: [3, 4.4, 6], iris: ['#7a3b2e', '#2f7d5b', '#3b4a9c', '#8a6a1f', '#5a3d7a'],
  pele: [['#f6cdb0', '#e0a68c'], ['#d99a72', '#b4724f'], ['#b87a55', '#92573a'], ['#f9ddc4', '#e6b394']],
  cabelo: [[K, K], ['#f3b13c', '#c9861d'], ['#c4412f', '#8f2a1e'], ['#5a3a2e', '#3a241c'], ['#d8d3c8', '#a9a397']],
  pontas: [4, 5, 6, 7], comprimento: [8, 16, 24, 30], varrido: [-8, 0, 10, 18], franja: [2, 3, 4, 5]
};
function sortear(semente) {
  let h = 0; for (const ch of String(semente)) h = (Math.imul(h, 131) + ch.charCodeAt(0) + 7) >>> 0;
  const um = (lista) => { h = (Math.imul(h ^ (h >>> 15), 2246822519) + 3266489917) >>> 0; return lista[h % lista.length]; };
  const [pele, tom] = um(CATALOGO.pele), [corCabelo, tomCabelo] = um(CATALOGO.cabelo);
  return { pele, tom, corCabelo, tomCabelo, iris: um(CATALOGO.iris), cabelo: um(['espetado', 'curto']), semFaixa: true, faixa: '#e2402b',
    rosto: [um(CATALOGO.testa), um(CATALOGO.queixo), um(CATALOGO.altura)], olhos: [um(CATALOGO.olhoAlt), um(CATALOGO.olhoInc), um(CATALOGO.olhoIris)],
    sobrancelha: um(CATALOGO.sobrancelha), corte: [um(CATALOGO.pontas), um(CATALOGO.comprimento), um(CATALOGO.varrido), um(CATALOGO.franja)] };
}

// ---------- A figura inteira. o: { pose, cara, mao(deFrente) → desenho próprio no lugar do punho }
function figura(d, o = {}) {
  const p = POSES[o.pose] || POSES.guarda, k = d.porte;
  const v = normal(p.q, p.n), lado = v[0] > 0 ? v : [-v[0], -v[1]];
  const of = soma(p.n, lado, 19 * k), ot = soma(p.n, lado, -19 * k), qf = soma(p.q, lado, 8 * k), qt = soma(p.q, lado, -8 * k);
  of[1] += 7; ot[1] += 7;
  const braco = (ombro, [cot, m], deFrente) => {
    const s = deFrente ? 1 : .92, propria = o.mao?.(deFrente);
    return membro(ombro, cot, m, [19 * k * s, 13 * k * s, 9 * k * s, 4 * k], d.pele, d.pele, d.tom, d.tom, 3) + hachura(ombro, cot, 13 * k * s) +
      L(`M${P([(cot[0] * 2 + m[0]) / 3, (cot[1] * 2 + m[1]) / 3])}L${P([(cot[0] + m[0] * 4) / 5, (cot[1] + m[1] * 4) / 5])}`, 10 * k * s, d.faixa) +
      G(m[0], m[1], (deFrente ? 1.08 : .9) * (.62 + k * .38), propria ?? punho(d.pele, d.tom), propria != null ? 0 : angulo(cot, m));
  };
  const perna = (quadril, [joelho, pe]) => membro(quadril, joelho, pe, [27 * k, 16 * k, 9 * k, 3 * k], d.calca, d.meia ?? d.pele, d.tomCalca, d.tomMeia ?? d.tom, 3) + hachura(quadril, joelho, 20 * k) + G(pe[0], pe[1] + 2, .7 + k * .3, bota(d.bota, d.faixa));
  // Tronco: ombros largos, cintura fina.
  const c1 = soma(p.n, lado, 25 * k), c2 = soma(p.n, lado, -25 * k), w1 = soma(p.q, lado, 14 * k), w2 = soma(p.q, lado, -14 * k);
  const meio = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const tronco = `M${P(c1)}Q${P(soma(meio(c1, w1, .45), lado, 4 * k))} ${P(w1)}L${P(w2)}Q${P(soma(meio(c2, w2, .45), lado, -4 * k))} ${P(c2)}Q${P([p.n[0], p.n[1] - 13])} ${P(c1)}Z`;
  const fig = braco(ot, p.bt, false) + perna(qt, p.pt) + perna(qf, p.pf) +
    L(osso(p.n, p.c, 20 * k, 17 * k), 6) + F(osso(p.n, p.c, 20 * k, 17 * k), d.tom) +
    F(tronco, d.camisa, 3.2) + F(`M${P(c2)}Q${P(meio(c2, w2, .4))} ${P(w2)}L${P(meio(w2, w1, .34))}Q${P(meio(p.n, p.q, .5))} ${P(meio(c2, c1, .3))}Z`, d.tomCamisa) + hachura(meio(c2, w2, .1), meio(c2, w2, .9), 16 * k) +
    d.detalhe(p, lado, meio, k) +
    L(`M${P(soma(w2, [0, -2]))}L${P(soma(w1, [0, -2]))}`, 12 * k) + L(`M${P(soma(w2, [0, -2]))}L${P(soma(w1, [0, -2]))}`, 6 * k, d.faixa) +
    G(p.c[0], p.c[1], d.cabecaGrande, cabeca(d, o.cara || 'bravo')) + braco(of, p.bf, true);
  return o.pose === 'caindo' ? `<g transform="translate(12,-6) translate(0,-90) rotate(-68) scale(.82) translate(0,90)">${fig}</g>` : fig;
}

// ---------- O olhar, de muito perto: o quadro de tensão do mangá de luta.
function olhar(d, cara, W, H) {
  const e = EXPRESSOES[cara] || EXPRESSOES.neutro, s = Math.min(W / 150, H / 112), x = W / 2, y = H * .54;
  const grande = (cx, espelho) => {
    const dentro = e.olho === 'risonho' ? L('M-24,6Q0,-18 24,4', 7) + L('M-16,12L-19,18M-4,9L-5,16', 2.4)
      : e.olho === 'apertado' ? L('M-22,-6Q0,8 22,-2', 7) + L('M-18,4L-22,12M-6,8L-7,16M8,7L10,15', 2.6) + F('M-6,10Q-18,34 -6,44Q8,34 -6,10Z', '#7fe3ef', 3)
        : e.olho === 'arregalado' ? F('M-24,-4Q0,-26 25,-6Q20,20 0,20Q-20,18 -24,-4Z', W0, 4) + C(1, -1, 8, d.iris, 2.6) + C(1, -1, 3) + C(4, -4, 2, W0)
          : F('M-25,-8L24,-4Q18,15 0,15Q-18,13 -25,-8Z', W0, 3) + C(3, 1, 12, d.iris, 3) + L('M3,-9V-4M3,6V12M-8,1H-3M9,1H14M-5,-7L-1,-3M11,9L7,5', 1.8) + C(3, 1, 5) + C(8, -3, 3.4, W0) + L('M-27,-9L26,-4', 8) + L('M-18,16Q-4,20 10,17', 2.4);
    return G(cx, 6, 1, espelho ? `<g transform="scale(-1,1)">${dentro}</g>` : dentro);
  };
  const sob = { bravo: 'M-62,-34L-12,-11M12,-11L62,-34', neutro: 'M-58,-24L-14,-21M14,-21L58,-24', assustado: 'M-60,-30L-16,-42M16,-42L60,-30', sorriso: 'M-58,-25Q-38,-38 -16,-27M16,-27Q38,-38 58,-25', chorando: 'M-60,-18L-14,-35M14,-35L60,-18' }[cara] || 'M-58,-24L-14,-21M14,-21L58,-24';
  const trama = Array.from({ length: 9 }, (_, i) => `M${-74 + i * 5},${22 + (i % 2) * 3}l-7,13M${40 + i * 5},${22 + (i % 2) * 3}l-7,13`).join('');
  const mecha = d.cabelo === 'espetado' ? 'M-90,-80H90V-52L62,-44L66,-62L38,-40L40,-60L12,-36L6,-60L-18,-42L-22,-64L-46,-42L-52,-62L-90,-40Z' : 'M-90,-80H90V-50L60,-54L48,-38L36,-55L20,-36L4,-56L-10,-34L-24,-55L-40,-40L-52,-56L-90,-46Z';
  return `<rect width="${W}" height="${H}" fill="${d.pele}"/>` + G(x, y, s,
    F('M-90,-80H90V-34Q0,-4 -90,-34Z', d.tom, 0, .75) + grande(-37, false) + grande(37, true) + L(sob, d.sobrancelha * 1.7) +
    L('M2,6Q8,28 -4,34', 3) + (cara === 'bravo' ? L('M-7,-24L-3,-12M7,-24L3,-12', 3) : '') +
    (cara === 'assustado' ? F('M66,-18Q78,8 66,14Q52,8 66,-18Z', '#7fe3ef', 3) + L('M-70,28L-60,42M-60,26L-50,40M-50,28L-42,40', 2.6) : '') +
    (cara === 'sorriso' ? L('M-68,30l10,8M-58,28l10,8M50,36l10,-8M60,38l10,-8', 2.6, '#c4533f') : '') +
    L(trama, 1.2, K, .45) + F(mecha, d.corCabelo, 3));
}

globalThis.RP = Object.assign(globalThis.RP || {}, { boneco: { figura, cabeca, olhar, osso, membro, punho, sortear, CATALOGO, POSES, EXPRESSOES } });
})();
