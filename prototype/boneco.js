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
// Volume do braço ou da perna: fio de luz em cima, traço do músculo e dobra na junta.
function volume(a, b, c, larg) {
  const lado = (p, q) => { let v = normal(p, q); if (v[1] > 0 || (v[1] === 0 && v[0] < 0)) v = [-v[0], -v[1]]; return v; };
  const em = (p, q, t, v, d) => P(soma([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], v, d));
  const u = lado(a, b), w = lado(b, c);
  return L(`M${em(a, b, .16, u, larg[0] * .3)}Q${em(a, b, .45, u, larg[0] * .48)} ${em(a, b, .76, u, larg[1] * .27)}M${em(b, c, .2, w, larg[1] * .33)}L${em(b, c, .72, w, larg[2] * .28)}`, larg[1] * .13, W0, .7) +
    L(`M${em(a, b, .3, u, -larg[0] * .05)}Q${em(a, b, .62, u, larg[0] * .2)} ${em(a, b, .86, u, -larg[1] * .1)}M${em(a, b, .91, u, larg[1] * .3)}L${em(b, c, .1, w, -larg[1] * .1)}M${em(b, c, .16, w, -larg[1] * .18)}L${em(b, c, .36, w, larg[1] * .1)}`, 1.3, K, .7);
}
function membro(a, b, c, larg, cor1, cor2, tom1, tom2, linha) {
  const s1 = osso(a, b, larg[0], larg[1], larg[3]), s2 = osso(b, c, larg[1] * 1.08, larg[2], larg[3] * .7);
  return L(s1, linha * 2) + L(s2, linha * 2) + F(s1, cor1) + sombra(a, b, larg[0], larg[1], tom1) + F(s2, cor2) + sombra(b, c, larg[1], larg[2], tom2) + C(b[0], b[1], larg[1] * .36, cor2) + volume(a, b, c, larg);
}
// Traços curtos e paralelos no lado da sombra, como na tinta.
function hachura(a, b, larg) {
  let v = normal(a, b); if (v[1] < 0 || (v[1] === 0 && v[0] > 0)) v = [-v[0], -v[1]];
  return L(Array.from({ length: 5 }, (_, i) => { const q = soma([a[0] + (b[0] - a[0]) * (.2 + i * .13), a[1] + (b[1] - a[1]) * (.2 + i * .13)], v, larg * .46); return `M${P(q)}L${P(soma(soma(q, v, -larg * (.34 - i * .03)), [b[0] - a[0], b[1] - a[1]], .07))}`; }).join(''), 1.1, K, .65);
}
// ---------- Mãos. Peças escolhidas pelo nome. Pulso em 0,0, dedos para +x, polegar do lado de cima (-y).
// As "de frente" (frente: true) ficam centradas no pulso e não giram com o antebraço.
const punho = (pele, tom) => F('M-13,-13Q2,-20 15,-14Q21,-11 20,-4L20,9Q19,17 8,17L-6,16Q-15,13 -15,2Z', pele, 4) + F('M-13,6Q0,12 19,8Q18,17 8,17L-6,16Q-12,14 -13,6Z', tom) + L('M8,-15V-3M14,-13L14,-2M1,-16V-4M20,-1H-1Q-7,0 -5,7L6,9', 2.6);
// Um dedo é um traço grosso com contorno; a palma é pintada de novo por cima para a raiz não ter emenda.
const dd = (d, w, c) => L(d, w + 6, K) + L(d, w, c);
const com = (palma, dedos, pele) => F(palma, pele, 6.5) + dedos.map(([d, w]) => dd(d, w, pele)).join('') + F(palma, pele);
const MAOS = {
  punho: { desenho: (p, t) => `<g transform="translate(13,0)">${punho(p, t)}</g>` },
  // Nós dos dedos na cara de quem olha.
  punho_frente: { frente: true, desenho: (p, t) => F('M-18,-9Q-18,-17 -10,-17L14,-17Q21,-16 21,-8L19,11Q16,19 6,19L-9,18Q-18,15 -19,6Z', p, 4.5) +
    [-18, -8, 2, 12].map((x, i) => { const y = -18 + [1, 0, 0, 2][i]; return F(`M${x},-7Q${x - 1},${y} ${x + 5},${y}Q${x + 11},${y} ${x + 10},-7V0Q${x + 5},6 ${x},0Z`, p, 3) + F(`M${x + 7},${y + 3}Q${x + 11},${y + 6} ${x + 10},-7V0Q${x + 8},3 ${x + 6},3Z`, t) + L(`M${x + 2.5},-6q2.5,2 5,0`, 1.6); }).join('') +
    F('M-19,5Q-12,1 4,7Q11,10 9,15Q6,19 -2,17L-13,14Q-19,11 -19,5Z', p, 3.2) + L('M2,11q4,0 5,3', 1.8) + F('M11,7L19,5L18,12Q15,18 8,18Z', t) },
  // Palma fechada à mostra: os dedos dobrados voltando sobre ela.
  punho_palma: { desenho: (p, t) => F('M-2,-9Q4,-17 18,-16L26,-15Q35,-13 30,-7Q37,-3 31,1Q37,5 31,9Q34,17 23,17L8,15L-2,8Z', p, 4) + F('M-2,3L8,15L23,17Q30,17 31,12L14,12Z', t) + L('M30,-7H16M31,1H17M31,9H18M18,-15Q11,-3 18,12', 2.6) + dd('M1,7Q11,8 18,2L23,-4', 7.5, p) + L('M20,-4l4,3', 1.8) },
  // Dorso: quatro nós na ponta, polegar por baixo do indicador.
  punho_costas: { desenho: (p, t) => dd('M7,9Q14,19 24,15', 6.5, p) + F('M-2,-9Q10,-13 22,-16Q34,-18 31,-9Q39,-6 32,-1Q39,3 32,7Q36,15 26,15Q14,14 -2,8Z', p, 4) + F('M-2,3Q10,8 31,9Q34,15 26,15Q14,14 -2,8Z', t) + L('M32,-9H25M33,-1H26M32,7H25', 2.6) + L('M22,-14q5,3 2,6M23,-6q5,3 2,6M23,2q5,3 1,6', 2.2) + L('M3,-4L17,-8M3,0L18,0', 1.4, K, .55) },
  // Punho erguido e apertado: visto de frente, comprido, com o polegar atravessado e os riscos do aperto.
  vitoria: { frente: true, desenho: (p, t) => F('M-13,13L-16,-11Q-16,-21 -8,-18Q-6,-25 1,-19Q6,-25 10,-18Q18,-21 18,-11L17,6Q15,17 3,17L-8,16Z', p, 4.5) + F('M9,-15L18,-11L17,6Q15,17 3,17L9,9Z', t) + L('M-8,-17V-4M1,-18V-5M10,-17V-4M-13,-6q2,2 5,1M-6,-6q3,2 6,0M3,-6q3,2 6,0', 2.6) + dd('M-12,7Q-3,-2 11,2', 8, p) + L('M8,0l4,3', 1.8) + L('M-23,-21l-7,-5M-24,-8h-8M25,-21l7,-5M26,-8h8M1,-31v-7', 2.6) },
  aberta: { desenho: (p, t) => com('M-1,-8L9,-11Q20,-12 22,-6L23,6Q21,12 12,12L-1,8Z', [['M9,-6L14,-19L20,-24', 6], ['M19,-7L33,-15', 6.2], ['M20,-1L37,-2', 6.4], ['M20,5L35,10', 6], ['M16,9L27,19', 5.4]], p) + L('M8,-6Q10,3 6,7M18,-5Q14,1 17,8', 1.8, K, .75) },
  // Espalmada: dedos juntos, a mão que para um golpe.
  espalmada: { desenho: (p, t) => com('M-1,-9Q8,-13 18,-11L20,9Q10,13 -1,8Z', [['M16,-9L33,-10', 6], ['M16,-2L37,-2', 6], ['M16,5L35,6', 6], ['M16,11L28,13', 5]], p) + dd('M4,-7Q11,-16 20,-17', 6, p) + F('M-1,3Q9,9 20,6L20,9Q10,13 -1,8Z', t) + L('M7,-4Q12,0 10,6', 1.8, K, .75) },
  relaxada: { desenho: (p, t) => com('M-1,-8Q10,-11 19,-7L20,7Q10,12 -1,7Z', [['M17,-4Q28,-5 31,4', 6], ['M16,3Q26,4 26,13', 6], ['M12,8Q19,10 17,17', 5.6]], p) + dd('M6,-5Q15,-10 23,-4', 6.2, p) + L('M8,2Q14,4 15,9', 1.8, K, .7) },
  // Garra: dedos abertos e dobrados, com unha.
  garra: { desenho: (p, t) => com('M-1,-9Q9,-13 19,-10L21,9Q11,13 -1,8Z', [['M10,-8L12,-21L23,-20', 5.6], ['M17,-8L30,-17L37,-7', 5.8], ['M19,0L34,-2L37,9', 5.8], ['M17,8L28,14L27,23', 5.4]], p) + L('M23,-20l5,2M37,-7l1,6M37,9l-2,6M27,23l-3,5', 2.8) + L('M6,-4L14,-2M6,3L14,4', 1.8, K, .7) },
  // Garra vinda na direção de quem lê.
  garra_frente: { frente: true, desenho: (p, t) => com('M-12,-6Q-10,-15 2,-15Q15,-14 15,-2Q14,12 2,15Q-10,15 -12,6Z', [['M-8,4L-21,2L-23,-8', 7], ['M-9,-8L-18,-20L-11,-25', 6.6], ['M0,-11L2,-27L11,-27', 6.6], ['M10,-9L21,-18L25,-9', 6.4], ['M12,3L23,4L23,13', 6]], p) + F('M-11,7Q0,17 13,8Q11,14 2,15Q-7,16 -11,7Z', t) + L('M-7,-3Q0,3 10,-4M-4,-8Q-1,0 -6,8', 2) + L('M-23,-10l3,4M-13,-26l3,4M9,-27l-3,4M24,-10l-4,3M23,11l-4,-1', 2.4) },
  apontando: { desenho: (p, t) => F('M-2,-9Q8,-13 18,-11L22,3Q21,13 12,14L-1,8Z', p, 4) + dd('M13,-7L40,-8', 6.6, p) + dd('M15,1H22', 5.6, p) + dd('M13,8H19', 5.4, p) + dd('M5,-7Q14,-8 20,-1', 5.6, p) + F('M-1,4L13,11L12,14L-1,8Z', t) },
  // Pegando: o polegar por cima e os dedos por baixo, fechando um C.
  agarrando: { desenho: (p, t) => com('M-1,-9Q8,-12 14,-8L13,9Q8,12 -1,8Z', [['M6,-8Q18,-24 31,-14', 7], ['M7,6Q17,22 31,15', 8], ['M10,3Q21,13 33,6', 6]], p) + L('M7,-4Q12,1 8,6', 1.8, K, .7) + F('M-1,3Q6,8 13,6L13,9Q8,12 -1,8Z', t) },
  // Guarda fechada: punho em pé, visto do lado do polegar.
  guarda: { desenho: (p, t) => F('M-2,-9Q6,-15 18,-14Q31,-16 28,-8Q34,-4 29,0Q34,4 29,8Q32,17 20,17L-2,9Z', p, 4) + F('M-2,3Q10,11 29,9Q31,16 20,17L-2,9Z', t) + L('M28,-8H17M29,0H18M29,8H18M17,-12Q13,0 18,14', 2.6) + dd('M4,-7Q8,-19 22,-18', 7.5, p) + L('M19,-20l4,1', 1.8) },
  // Guarda aberta: pronta para aparar, dedos meio dobrados.
  guarda_aberta: { desenho: (p, t) => com('M-1,-8Q8,-12 17,-10L19,9Q10,13 -1,8Z', [['M15,-8Q27,-13 32,-6', 6], ['M16,0Q29,-3 33,5', 6], ['M15,7Q26,7 27,14', 5.6]], p) + dd('M4,-7Q7,-19 17,-20', 6, p) + F('M-1,3Q8,9 19,6L19,9Q10,13 -1,8Z', t) },
  // Lâmina: a mão reta que corta o ar, para correr e golpear.
  faca: { desenho: (p, t) => F('M-2,-9L14,-11L37,-10Q43,-8 39,-3Q46,0 39,3Q43,8 34,9L20,11L-2,8Z', p, 4) + F('M-2,3Q14,9 37,6Q38,9 34,9L20,11L-2,8Z', t) + L('M39,-3H18M39,3H19', 2.6) + L('M22,-7H32M22,0H33', 1.3, K, .45) + dd('M3,-6Q10,-15 22,-14', 6.5, p) },
  // Apoiada no chão: dedos esparramados, achatados pela perspectiva, e a linha do contato.
  apoio: { desenho: (p, t) => L('M2,15H40', 4, K, .35) + com('M-2,-6Q8,-10 18,-4Q23,4 18,10L4,11L-4,5Z', [['M6,6L-4,13', 6], ['M16,7L23,14', 5.6], ['M18,2L34,11', 5.8], ['M17,-3L37,3', 5.8]], p) + L('M4,-4Q11,-2 12,5', 2, K, .75) + F('M-4,3L5,8L18,8L18,10L4,11L-4,5Z', t) + L('M38,-6l6,-5M41,3h7', 2.4) },
  // Tremendo: aberta e sem força, com o traço dobrado em volta.
  tremendo: { desenho: (p, t) => com('M-1,-8Q10,-11 19,-8L20,8Q10,12 -1,7Z', [['M9,-7L12,-17L19,-18', 5.6], ['M17,-6L27,-11L34,-8', 5.6], ['M18,0L29,0L35,4', 5.8], ['M17,7L25,10L29,17', 5.4]], p) + L('M24,-18q5,-3 9,1M38,-14l5,5M42,1q4,4 1,9M36,18l-5,6M5,15q5,5 11,3M7,-20q3,-6 9,-5', 2.4) },
  // Frouxa: o pulso cedeu e os dedos pendem.
  frouxa: { desenho: (p, t) => com('M-2,-7Q10,-9 17,-1L18,9Q11,13 6,9L-2,6Z', [['M14,1Q24,6 22,20', 5.8], ['M9,5Q16,12 12,23', 5.8], ['M5,6Q8,12 3,19', 5.4]], p) + dd('M7,-3Q19,-2 27,9L27,14', 5.8, p) + L('M4,0Q10,1 12,6', 1.8, K, .7) },
  // Meio fechada: juntando força antes de virar punho.
  fechando: { desenho: (p, t) => com('M-1,-9Q9,-13 19,-11L21,9Q10,13 -1,8Z', [['M17,-8Q33,-13 33,-3Q33,1 27,0', 5.8], ['M19,1Q35,-1 33,9Q31,13 26,9', 5.8], ['M16,9Q28,12 24,19', 5.4]], p) + dd('M6,-8Q10,-19 22,-17', 6.4, p) + F('M-1,3Q10,10 20,6L21,9Q10,13 -1,8Z', t) + L('M38,-12l5,-4M40,6h6', 2.2) }
};

// ---------- Mãos de vidro: o mesmo facetado do punho do Daigo, em outras posições. rachas: 0 a 3.
const VID = '#7fe3ef', VID2 = '#2fa9c4', BRI = '#e4fcff';
const lasca = (x, y, s) => G(x, y, s, F('M0,-9L2,-2L9,0L2,2L0,9L-2,2L-9,0L-2,-2Z', W0, 1.5));
const trinca = (ds, r) => ds.slice(0, r).map((d) => L(d, 4.6) + L(d, 1.7, W0)).join('');
const P2 = (d, c, w = 0) => F(d, c, w).replace(/stroke-linejoin="round"/, 'stroke-linejoin="miter"');
const VIDROS = {
  // De lado: o soco que vai. Quatro nós na ponta e o polegar atravessado.
  punho: (r) => P2('M-4,-14L6,-25L32,-28L47,-22L42,-14L50,-9L43,-2L50,3L43,10L48,16L37,26L10,25L-4,13Z', VID, 4.5) + P2('M-4,4L14,11L29,13L31,25L10,25L-4,13Z', VID2) +
    [-26, -14, -2, 10].map((y, i) => P2(`M${27 + (i % 2)},${y + 1}L40,${y}L${47 - (i === 0 ? 1 : 0)},${y + 4}L42,${y + 12}L29,${y + 12}Z`, i % 2 ? VID : BRI, 2.6) + P2(`M36,${y + 8}L44,${y + 8}L42,${y + 12}L31,${y + 12}Z`, VID2)).join('') +
    P2('M2,3L12,-6L26,-3L30,6L21,12L9,11Z', VID, 3.2) + P2('M12,-4L23,-2L25,3L13,2Z', BRI) + L('M7,-20L23,-22M1,-10V-2', 3, W0) +
    trinca(['M17,-27L22,-12L11,-6L19,3', 'M49,3L34,-2L38,9L24,23', 'M-2,-8L10,-11L15,-19'], r) + lasca(2, -30, .9) + lasca(54, 19, .8),
  // Em pé, nós para cima: gancho e punho erguido.
  gancho: (r) => P2('M-3,-13L12,-24L32,-22L43,-12L42,15L31,24L8,19L-3,10Z', VID, 4.5) +
    [-22, -10, 2, 13].map((y, i) => P2(`M26,${y + 1}L34,${y - 1}L${44 - (i % 2) * 2},${y + 4}L42,${y + 11}L27,${y + 11}Z`, i % 2 ? VID : BRI, 2.6)).join('') +
    P2('M-3,2L14,9L27,24L8,19L-3,10Z', VID2) + P2('M5,-14L19,-19L26,-6L17,4L9,0Z', VID, 3) + P2('M8,-12L17,-16L19,-10L11,-7Z', BRI) + L('M2,-9V3', 3, W0) +
    trinca(['M30,-21L18,-7L27,2L18,19', 'M42,3L26,6L18,-1L2,8', 'M2,-15L13,-8L11,4'], r) + lasca(46, -23, .9) + lasca(0, -22, .7),
  // Pousado no chão, pesado demais para o braço.
  apoio: (r) => L('M-2,22H50', 5, K, .35) + P2('M-3,-10L10,-18L35,-14L47,-2L46,13L38,20L6,20L-3,9Z', VID, 4.5) + P2('M-3,6L18,11L46,7L46,13L38,20L6,20L-3,9Z', VID2) +
    [6, 17, 28].map((x, i) => P2(`M${x},8L${x + 10},6L${x + 12},20L${x + 1},20Z`, i % 2 ? VID : BRI, 2.4)).join('') + P2('M10,-13L30,-11L36,0L20,1Z', BRI, 2.4) + L('M4,-8L2,3', 3, W0) +
    trinca(['M28,-15L22,-2L32,6L28,19', 'M47,1L32,-1L24,8L8,6', 'M0,-11L11,-3L8,8'], r) + L('M50,14l8,-4M52,20h8', 2.4) + lasca(44, -17, .8),
  // Depois da terceira: o que sobra preso no pulso.
  quebrado: () => P2('M-4,-11L10,-14L8,-5L22,-13L17,-2L29,1L16,5L23,14L9,9L8,15L-4,10Z', VID, 4) + P2('M-4,3L16,5L23,14L9,9L8,15L-4,10Z', VID2) + P2('M-1,-9L7,-10L5,-3L0,-2Z', BRI) +
    [[31, -12, 20], [37, 8, 75], [28, 20, 140], [45, -4, 200]].map(([x, y, g], i) => G(x, y, 1 - i * .1, P2('M-5,-3L5,-2L-1,6Z', VID, 2.4), g)).join('') + lasca(38, -16, .6)
};
// Nomes que nasceram no vidro e, em carne, viram outra peça.
const EM_CARNE = { gancho: 'punho_palma' };
// Uma mão pronta. o: { pele, tom, vidro, rachas }. 'frente' com vidro é o punho de sempre, desenhado pelo autor (o.frente).
function mao(nome, o = {}) {
  if (o.vidro) return (VIDROS[nome] || VIDROS.punho)(o.rachas || 0);
  return (MAOS[nome] || MAOS[EM_CARNE[nome]] || MAOS.punho).desenho(o.pele, o.tom);
}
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
  arma: { c: [10, -166], n: [2, -139], q: [-6, -80], bf: [[58, -168], [70, -222]], bt: [[-46, -110], [-10, -112]], pf: [[40, -46], [52, -2]], pt: [[-40, -40], [-58, -2]] },
  mergulho: { c: [6, -166], n: [-4, -140], q: [-18, -92], bf: [[40, -172], [34, -222]], bt: [[-56, -140], [-82, -176]], pf: [[46, -96], [46, -44]], pt: [[-44, -50], [-86, -70]] },
  apara: { c: [0, -166], n: [0, -138], q: [0, -80], bf: [[52, -106], [-22, -112]], bt: [[-46, -100], [-54, -56]], pf: [[30, -42], [42, -2]], pt: [[-30, -42], [-42, -2]] },
  soqueixo: { c: [8, -150], n: [-2, -124], q: [-20, -72], bf: [[50, -128], [92, -190]], bt: [[-40, -92], [-14, -112]], pf: [[30, -40], [36, -2]], pt: [[-48, -36], [-66, -2]] },
  pulso: { c: [14, -164], n: [4, -139], q: [-6, -82], bf: [[34, -94], [62, -128]], bt: [[-30, -102], [-20, -66]], pf: [[20, -44], [28, -2]], pt: [[-22, -44], [-32, -2]] },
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
    p.filter((_, i) => i % 2 === 1).map(([x, y]) => L(`M${n(x * .86 + 3)},${n(y * .86 - 1)}Q${n(x * .6 + 4)},${n(y * .55 - 8)} ${n(x * .34 + 2)},${n(y * .34 - 13)}`, 1.5, K, .75)).join('') +
    L('M-14,-21L-9,-31M0,-23L3,-34M13,-22L18,-31', 1.6, t) +
    p.filter((_, i) => i % 2 === 0 && i > 1).map(([x, y]) => L(`M${n(x * .82)},${n(y * .82 - 3)}L${n(x * .62)},${n(y * .62 - 6)}`, 2, '#fffaf6', .7)).join('');
}
const CABELOS = {
  espetado: (d) => espetado(d.corte, d.corCabelo, d.tomCabelo),
  curto: (d) => (d.faixa && !d.semFaixa ? L('M-22,-17Q-42,-18 -52,-4M-22,-14Q-36,-4 -38,12', 7) + L('M-22,-17Q-42,-18 -52,-4M-22,-14Q-36,-4 -38,12', 3.4, d.faixa) : '') +
    F(`M-25,2L-27,-18Q-22,-41 3,-40Q28,-40 29,-16${Array.from({ length: d.corte[3] || 4 }, (_, i) => { const q = d.corte[3] || 4, x = 29 - (i + 1) * 43 / q; return `L${n(x + 26 / q)},${-21 - (i % 2) * 2}L${n(x)},${-12 - (i % 3) * 3}`; }).join('')}L-16,-2Z`, d.corCabelo, 2.8) +
    (d.semFaixa ? '' : L('M-25,-19Q0,-27 28,-19', 10) + L('M-25,-19Q0,-27 28,-19', 5.6, d.faixa)) + L('M-12,-35Q2,-38 14,-34M-17,-30Q-10,-33 -6,-32', 2, '#8d84a8') + L('M-20,-32Q-8,-41 8,-37M10,-38Q22,-34 26,-24M-24,-14L-22,-4M-6,-30L-2,-23M9,-31L14,-24', 1.3, '#8d84a8') + L('M-21,-17L-17,-21M20,-21L23,-17', 1.6)
};

// ---------- Peças do rosto: olhos, sobrancelhas, bocas e efeitos, combináveis entre si.
// Uma expressão é uma receita { o: [olho esq, olho dir], s: sobrancelhas, b: boca, fx: [efeitos] }.
// Peça nova = uma linha na sua tabela; expressão nova = uma receita.
const AGUA = '#7fe3ef', BOCA = '#6d2238', LINGUA = '#e8707a', SANGUE = '#c22a1e', FRIO = '#3b4a9c';

// Olho aberto sai de medidas: abre (altura), inc (inclina), iris, pup (pupila), tampa (pálpebra caída),
// olha [x, y], brilhos. Os outros são traços (f = função do lado: 1 esquerdo, -1 direito).
const OLHOS = {
  firme: {}, cerrado: { abre: .55, inc: 2 }, fenda: { abre: .34, inc: 2.6, iris: .8 }, tampa: { tampa: .55 },
  foco: { abre: .8, iris: .72, pup: 1.3, brilhos: 2 }, agua: { abre: 1.25, iris: 1.3, brilhos: 3, agua: true },
  lado: { tampa: .35, olha: [-4, 0] }, baixo: { tampa: .6, olha: [0, 2.4] },
  largo: { redondo: [7, 8], pup: 1.2 }, ponto: { redondo: [8.5, 10], pup: .7 }, tremulo: { redondo: [7, 8.5], pup: 1.5, treme: true, olha: [-2, 1] },
  arco: { f: () => L('M-7,2Q0,-9 7,2', 3.6) }, fecho: { f: () => L('M-7,-2Q0,5 7,-2', 3.2) }, linha: { f: (l) => L(`M-8,${l}L8,${-l}`, 3.6) },
  aperto: { f: (l) => L(`M${-7 * l},-5L${6 * l},0L${-7 * l},5`, 3.4) },
  branco: { f: (l) => F(`M-8,${-4 + l}L8,${-4 - l}Q7,7 0,7Q-7,7 -8,${-4 + l}Z`, W0, 2.6) },
  xis: { f: () => L('M-6,-5L6,5M6,-5L-6,5', 3.8) },
  espiral: { f: () => C(0, 0, 8, W0, 1.6) + L('M0,0Q3,-3 3,1Q2,5 -3,3Q-7,-2 -2,-5Q6,-8 7,1Q6,8 -2,8', 2) },
  brasa: { f: (l) => F(`M-9,${-2 + 2.5 * l}L9,${-2 - 2.5 * l}Q2,8 -9,${-2 + 2.5 * l}Z`, W0, 1.4) }
};
function olho(x, nome, d, lado, olha) {
  const p = OLHOS[nome] || OLHOS.firme, [alt, inc, ir] = d.olhos || [1, 0, 1];
  if (p.f) return G(x, 0, 1, p.f(lado));
  const [gx, gy] = olha || p.olha || [0, 0];
  if (p.redondo) return G(x, 0, 1, `<ellipse cx="0" cy="0" rx="${p.redondo[0]}" ry="${n(p.redondo[1] + alt - 1)}" fill="${W0}" stroke="${K}" stroke-width="2.4"/>` + C(1 + gx, gy, 1.9 * ir * p.pup, K) + (p.treme ? L('M-9,8q2,3 4,0q2,3 4,0q2,3 4,0', 1.3) : ''));
  const a = alt * (p.abre || 1), t = (inc + (p.inc || 0)) * lado, r = 3.4 * ir * (p.iris || 1) * Math.min(1, a + .15);
  const topo = p.tampa ? [n(-4 * a * (1 - p.tampa) + t * .5), n(-3.4 * a * (1 - p.tampa) - t * .5)] : [n(-4 * a + t), n(-3 * a - t)];
  return G(x, 0, 1, F(`M-8,${topo[0]}L8,${topo[1]}Q6,${n(6 * a)} 0,${n(5.4 * a)}Q-6,${n(5 * a)} -8,${topo[0]}Z`, W0, 1.4) +
    C(2 + gx, .4 + gy, r, d.iris) + C(2 + gx, .4 + gy, 1.5 * ir * (p.pup || 1) * Math.min(1, a + .2)) + C(3.4 + gx, -1.2 + gy, 1, W0) + (p.brilhos > 1 ? C(gx, 2 + gy, .8, W0) : '') + (p.brilhos > 2 ? C(4 + gx, 2 + gy, 1.3, W0) : '') +
    L(`M-9,${n(topo[0] - .4)}L9,${topo[1]}`, p.tampa ? 3.8 : 3.2) + (p.agua ? F(`M-7,${n(4 * a)}Q0,${n(9 * a)} 7,${n(3 * a)}Q0,${n(6 * a)} -7,${n(4 * a)}Z`, AGUA, 1.2) : ''));
}

// Sobrancelha: [esqFora, esqDentro, dirDentro, dirFora, arco]. Só alturas; serve de perto e de longe.
const SOBRANCELHAS = {
  retas: [-10, -9, -9, -11], bravas: [-12, -4, -4, -13], furia: [-16, -2, -2, -17], altas: [-15, -18, -19, -15], espanto: [-17, -20, -21, -17, -4],
  festa: [-12, -13, -13, -12, -5], pena: [-8, -15, -15, -8], suplica: [-7, -18, -18, -7, 2], juntas: [-11, -6, -6, -12], pesadas: [-8, -6, -6, -9],
  uma: [-9, -7, -17, -16], deboche: [-15, -16, -5, -10], soltas: [-11, -13, -13, -11, -2], caidas: [-7, -11, -11, -7]
};
const sobrancelhas = ([a, b, c, e, arco = 0], larg) => L(`M-18,${a}Q-9,${n((a + b) / 2 + arco)} 0,${b}M8,${c}Q16,${n((c + e) / 2 + arco)} 24,${e}`, larg);

const dentes = (d, riscos = '') => F(d, W0, 2.6) + (riscos ? L(riscos, 1.4) : '');
const BOCAS = {
  reta: L('M-2,16Q5,14 14,16', 3.2),
  dentes: dentes('M-6,13L16,11L13,21L-3,22Z', 'M-3,17L13,16M3,12V21M9,12V21'),
  aberta: F('M0,12Q6,8 13,12Q14,25 6,25Q-1,24 0,12Z', BOCA, 2.8),
  riso: F('M-7,11Q5,14 18,10Q14,25 5,25Q-4,23 -7,11Z', BOCA, 2.8) + F('M-5,12Q5,15 16,11L14,15Q5,18 -3,16Z', W0),
  choro: F('M-6,23Q-4,11 6,11Q16,11 18,22Q12,18 6,20Q0,18 -6,23Z', BOCA, 2.8) + F('M0,13Q6,11 12,13L11,15H1Z', W0),
  apertada: L('M-3,17L2,14.5H11L15,18', 3.6) + L('M2,21H9', 1.6),
  trincados: dentes('M-10,12Q4,8 21,11L17,23Q4,19 -7,24Z', 'M-8,17Q4,14 19,16.5M-3,11.5V20M3,10V19M9,10V19M15,10.5V20') + L('M-10,12L-13,9M21,11L24,8', 2),
  urro: F('M-7,10Q5,5 18,8Q22,29 8,30Q-9,31 -7,10Z', BOCA, 3.2) + F('M-6,11Q5,7 17,9L16,14Q5,11 -5,15Z', W0, 1.4) + F('M-2,26Q7,19 15,26Q11,29 6,29Q1,29 -2,26Z', LINGUA) + F('M-3,25L3,23L9,23L15,25L13,27Q6,25 0,28Z', W0),
  grito: F('M-9,13L19,9Q19,27 6,28Q-7,28 -9,13Z', BOCA, 3.2) + F('M-8,13.5L18,10L17,16L-6,18Z', W0, 1.4) + L('M-1,13V17M6,12V16.5M12,11V16', 1.2),
  bico: F('M5,12Q11,11 12,18Q11,24 6,23Q1,22 1,17Q2,12 5,12Z', BOCA, 2.8),
  queixo: F('M-1,9Q8,7 14,9L16,30Q8,35 -2,31Z', BOCA, 3) + F('M0,10Q8,8 13,10V14H0Z', W0, 1.2),
  treme: F('M-6,18q3,-7 6,-3q3,-6 6,-2q3,-5 6,0q3,-3 6,3q-4,6 -7,2q-3,5 -6,1q-3,5 -6,1q-2,3 -5,-2Z', BOCA, 2.4),
  ofega: F('M-3,14Q6,10 15,13Q17,24 8,26Q-2,26 -3,14Z', BOCA, 2.8) + F('M0,23Q5,18 12,20Q14,27 9,29Q2,29 0,23Z', LINGUA, 1.8),
  lado: dentes('M-4,17Q8,17 20,7Q18,19 9,21Q1,22 -4,17Z', 'M6,17L7,21M13,13.5L14,19') + L('M20,7L23,5M-4,17L-7,16', 2.4),
  presa: F('M-10,10Q5,16 22,6Q19,26 6,27Q-6,26 -10,10Z', BOCA, 3) + dentes('M-8,11.5Q5,17 20,8L18,14Q5,21 -6,17Z') + F('M-5,13L-1,22L2,15ZM13,13L15,21L18,10Z', W0, 1.6),
  gargalha: F('M-11,10Q5,13 22,8Q21,31 7,31Q-9,31 -11,10Z', BOCA, 3.2) + F('M-9,11Q5,14 20,9L19,15Q5,19 -8,16Z', W0, 1.4) + F('M-3,28Q6,20 15,27Q11,30 6,30Q0,31 -3,28Z', LINGUA),
  nojo: L('M-5,21Q0,14 6,15L17,13', 3.4) + L('M17,13L19,10M2,21H8', 1.8),
  leve: L('M-3,14Q5,21 15,13', 3.2),
  torta: L('M2,19Q6,15 9,17Q13,19 18,13', 3.2),
  suspiro: F('M0,15Q6,12 13,14Q11,22 6,22Q1,21 0,15Z', BOCA, 2.4) + F('M1,15.5Q6,13.5 12,15L11,17H2Z', W0),
  mole: F('M-5,16Q6,10 17,17Q14,24 5,23Q-4,23 -5,16Z', BOCA, 2.8) + F('M6,21Q15,18 17,24Q18,32 12,32Q6,31 6,21Z', LINGUA, 2),
  sorrisoBom: dentes('M-5,13Q6,16 17,12Q13,22 5,22Q-2,21 -5,13Z'),
  sopro: F('M3,14Q9,12 11,17Q10,22 5,21Q1,19 3,14Z', BOCA, 2.6) + L('M-4,17H-1M13,17H16', 2),
  gemido: F('M-9,20Q-3,11 7,13Q14,8 20,12Q19,24 8,25Q-1,28 -9,20Z', BOCA, 3) + F('M-6,18Q0,13 7,15Q13,11 18,13L17,17Q11,16 7,19Q0,18 -4,21Z', W0, 1.4) + L('M20,12L24,9M-9,20L-13,22', 2.4)
};
// Boca de cena é maior, para se ler no celular; as de sempre ficam do tamanho que eram.
for (const k of ['riso', 'choro', 'trincados', 'urro', 'grito', 'queixo', 'treme', 'ofega', 'lado', 'presa', 'gargalha', 'mole', 'sorrisoBom', 'gemido']) BOCAS[k] = G(6, 17, 1.18, `<g transform="translate(-6,-17)">${BOCAS[k]}</g>`);

const gota = (x, y, s) => G(x, y, s, F('M0,-9Q8,2 5,6Q0,11 -5,6Q-8,2 0,-9Z', AGUA, 2.2) + L('M-2,3L-1,6', 1.6, W0));
// atras = some sob o cabelo; frente = passa por cima; fundo = sombra no rosto, antes dos olhos.
const EFEITOS = {
  sombra: { fundo: F('M-23,-20H28L27,4L20,7L16,2L9,8L3,2L-4,8L-10,3L-16,7L-23,2Z', K, 0, .62) + L('M-17,4v8M-12,5v6M21,6v7', 1.4, K, .6) },
  palido: { fundo: F('M-23,-22H28V0Q3,-8 -22,2Z', '#7f8fd0', 0, .55), frente: L('M-15,-17v13M-9,-19v11M-3,-18v12M3,-19v9M19,-18v13M25,-16v12', 1.8, FRIO) },
  rubor: { fundo: `<ellipse cx="-13" cy="10" rx="8" ry="5" fill="#e2402b" opacity=".45"/><ellipse cx="22" cy="9" rx="6" ry="5" fill="#e2402b" opacity=".45"/>` + L('M-18,12l4,-5M-13,12l4,-5M19,11l3,-4', 1.4, SANGUE) },
  quente: { fundo: F('M-22,-6Q2,-12 27,-6L26,6Q2,2 -22,8Z', '#e2402b', 0, .28) },
  suor: { frente: gota(29, -11, 1.1) },
  suores: { frente: gota(30, -12, 1.2) + gota(-24, -13, .9) + gota(23, 12, .7) + gota(-21, 14, .65) },
  veia: { frente: G(20, -24, 1.25, L('M-7,-2Q-2,-2 -2,-7M2,-7Q2,-2 7,-2M7,2Q2,2 2,7M-2,7Q-2,2 -7,2', 5.6, W0) + L('M-7,-2Q-2,-2 -2,-7M2,-7Q2,-2 7,-2M7,2Q2,2 2,7M-2,7Q-2,2 -7,2', 3, SANGUE)) },
  rios: { frente: F('M-14,4Q-9,3 -4,5Q-8,16 -7,30Q-13,33 -17,30Q-12,17 -14,4ZM10,5Q15,3 20,4Q19,17 24,28Q19,32 14,29Q15,16 10,5Z', AGUA, 2) + L('M-11,9Q-13,18 -12,26M15,10Q16,19 19,25', 1.6, W0) + gota(-24, 24, .7) + gota(31, 21, .7) },
  lagrima: { frente: gota(22, 10, .8) },
  sangue: { frente: F('M15,17Q18,16 19,19L18,29Q15,32 14,28Z', SANGUE, 1.4) },
  roxo: { fundo: `<ellipse cx="15" cy="1" rx="11" ry="9" fill="#5a3d7a" opacity=".75"/>` },
  galo: { frente: G(-15, -37, 1, F('M-9,4Q-10,-9 0,-9Q10,-9 9,4Z', '#e8707a', 2.6) + L('M-5,-3L3,3M3,-3L-5,3', 2, W0)) },
  vapor: { frente: G(34, 17, 1, F('M-8,0Q-8,-7 -1,-5Q3,-11 9,-6Q17,-6 14,1Q17,8 8,7Q4,11 -1,6Q-9,8 -8,0Z', W0, 2)) },
  estrelas: { frente: [[-27, -34, 1.1], [3, -49, .85], [33, -31, 1]].map(([x, y, s]) => G(x, y, s, F('M0,-10L3,-3L10,-3L4,2L6,9L0,5L-6,9L-4,2L-10,-3L-3,-3Z', '#f3b13c', 2.4))).join('') },
  susto: { frente: L('M-33,-27L-41,-33M-35,-14L-45,-16M32,-29L40,-36M36,-17L46,-20', 3.4) },
  tremor: { frente: L('M-35,-4q-5,5 0,10q-5,5 0,10M36,-4q5,5 0,10q5,5 0,10', 2.4) },
  brilho: { frente: G(26, -5, 1, F('M0,-9L2,-2L9,0L2,2L0,9L-2,2L-9,0L-2,-2Z', W0, 1.6)) },
  hachura: { fundo: L('M-19,7L-13,13M-15,5L-9,11', 1.4) },
  interroga: { frente: G(34, -26, 1, L('M-6,-8Q-5,-16 2,-15Q10,-13 5,-6Q1,-3 1,1M1,8v.5', 7.5, W0) + L('M-6,-8Q-5,-16 2,-15Q10,-13 5,-6Q1,-3 1,1M1,8v.5', 4)) }
};

// As cinco que o jogador pede (bravo, assustado, sorriso, chorando, neutro) e as outras que a cena usa.
// tomba: a cabeça inclina (negativo = queixo para cima), o que se lê de longe.
const r = (s, o, b, fx = [], olha, tomba = 0) => ({ s, o: Array.isArray(o) ? o : [o, o], b, fx, olha, tomba });
const EXPRESSOES = {
  neutro: r('retas', 'firme', 'reta'), bravo: r('bravas', 'firme', 'dentes'), assustado: r('altas', 'largo', 'aberta', ['suor', 'hachura']),
  sorriso: r('festa', 'arco', 'riso'), chorando: r('suplica', 'aperto', 'choro', ['rios']),
  furia: r('furia', 'fenda', 'urro', ['veia', 'quente'], 0, 9), esforco: r('juntas', 'cerrado', 'trincados', ['quente', 'vapor'], 0, 7),
  grito: r('furia', 'firme', 'grito'), dor: r('pena', ['aperto', 'tremulo'], 'gemido', ['suores', 'tremor'], 0, -11),
  choque: r('espanto', 'ponto', 'queixo', ['palido', 'susto'], 0, -6), medo: r('suplica', 'tremulo', 'treme', ['palido', 'suores', 'tremor']),
  exausto: r('caidas', 'tampa', 'ofega', ['suores', 'vapor'], 0, 16), deboche: r('deboche', 'tampa', 'lado', [], [3, 0], -13),
  gargalhada: r('festa', 'arco', 'gargalha', ['lagrima'], 0, -17), desprezo: r('uma', 'lado', 'nojo', [], 0, -15),
  concentracao: r('juntas', 'foco', 'sopro', ['vapor'], 0, 9), duvida: r('uma', ['cerrado', 'largo'], 'torta', ['interroga'], [-3, -1], 13),
  alivio: r('pena', 'fecho', 'suspiro', ['vapor', 'suor'], 0, -9), nocaute: r('caidas', 'branco', 'mole', ['roxo', 'sangue', 'estrelas'], 0, 17),
  tonto: r('uma', 'espiral', 'treme', ['galo', 'estrelas'], 0, -12), respeito: r('soltas', 'fecho', 'leve', [], 0, 18),
  decidido: r('bravas', 'foco', 'dentes', ['suor', 'sangue', 'brilho']),
  vazio: r('soltas', 'baixo', 'reta', [], 0, 13)
};
// ---------- Variedade: mais peças e, por emoção, as combinações que fazem sentido entre si.
const par = (s) => L(s, 3.4);
Object.assign(OLHOS, {
  meia: { tampa: .28 }, pesado: { tampa: .72 }, arregalo: { abre: 1.35, iris: .75 }, grande: { abre: 1.3, iris: 1.2, brilhos: 2 },
  miudo: { abre: .75, iris: .6 }, obliquo: { abre: .7, inc: 3.4 }, triste: { abre: .85, inc: -2.6 }, umido: { abre: .9, inc: -2, agua: true, brilhos: 3 },
  canto: { tampa: .2, olha: [4, 0] }, alto: { olha: [1, -2.6] }, ponto2: { redondo: [6.5, 7], pup: .55 }, oval: { redondo: [6, 9.5], pup: 1 },
  contente: { f: () => L('M-8,3Q0,-6 8,3M-5,6l-2,3M3,6l1,3', 3) }, cerra2: { f: (l) => L(`M${-8},${2 * l}Q0,-1 8,${-2 * l}M-5,4l-2,3M4,4l2,3`, 3.2) },
  aperto2: { f: (l) => L(`M${-8 * l},-6L${5 * l},1L${-8 * l},3M${-4 * l},6L${5 * l},3`, 3.2) }, traco: { f: () => L('M-8,0H8', 3.8) }
});
Object.assign(SOBRANCELHAS, {
  brava2: [-14, -2, -7, -10], brava3: [-10, -7, -2, -15], vee: [-19, -5, -5, -20, 3], calmas: [-11, -12, -12, -11], altissimas: [-21, -23, -23, -21, -3],
  pena2: [-6, -17, -13, -9], pena3: [-9, -13, -17, -5], curvas: [-9, -15, -15, -9, -6], baixas: [-6, -5, -5, -7], tortas: [-17, -10, -12, -8, 3], unidas: [-13, -1, -1, -14, 4], frouxas: [-6, -9, -14, -8]
});
const bo = (d, fill = BOCA) => F(d, fill, 2.8);
Object.assign(BOCAS, {
  linha: par('M0,17H13'), bicuda: par('M2,19Q7,12 13,18'), muxoxo: par('M-3,20Q6,12 17,19'), meio: par('M-4,14Q4,19 17,12'), ondinha: par('M-4,17q3,-4 6,0q3,4 6,0q3,-4 6,0'),
  canto: par('M2,17Q11,18 18,10M18,8l2,4'), aperta2: par('M-4,16L18,15M-4,13v6M18,12v6'), v: par('M-3,13L7,20L18,12'), o: bo('M7,12Q14,12 14,19Q14,26 7,26Q0,26 0,19Q0,12 7,12Z'),
  ozinho: bo('M8,15Q11,15 11,18Q11,21 8,21Q5,21 5,18Q5,15 8,15Z'), triangulo: bo('M-2,25L7,10L17,25Z'), meialua: bo('M-6,13H19Q14,27 6,27Q-2,26 -6,13Z') + F('M-4,14H17L15,17H-2Z', W0),
  quadrada: bo('M-6,12L18,10L16,25L-4,26Z') + F('M-5,13L17,11V15L-5,17ZM-4,23L16,22L15,25L-4,26Z', W0, 1.2), caida: bo('M-4,24Q6,8 18,23Q6,19 -4,24Z'),
  dentao: dentes('M-11,11L23,8L20,25L-7,26Z', 'M-9,18L21,16M-4,11V26M2,10V25M8,9V25M14,9V25'), ferrado: dentes('M-8,14Q6,9 20,13L18,21Q6,18 -6,22Z', 'M-7,18Q6,13 19,17'),
  lingua: par('M-3,14Q6,19 17,12') + F('M6,17Q14,16 15,22Q14,29 9,27Q5,24 6,17Z', LINGUA, 2), bocejo: bo('M6,9Q17,10 15,23Q13,33 5,31Q-2,29 -1,19Q0,9 6,9Z') + F('M1,26Q7,22 13,26Q10,31 6,31Z', LINGUA, 1.6),
  mordida: par('M-4,15Q6,12 17,15') + F('M2,14h8l-1,6h-6Z', W0, 1.8), baba: bo('M-2,14Q7,11 14,15Q12,22 5,22Q-1,21 -2,14Z') + F('M13,18Q18,24 14,31Q10,26 13,18Z', AGUA, 1.6)
});
for (const k of ['meialua', 'quadrada', 'dentao', 'ferrado', 'triangulo', 'bocejo', 'o', 'caida']) BOCAS[k] = G(6, 17, 1.12, `<g transform="translate(-6,-17)">${BOCAS[k]}</g>`);

// Cada emoção: sobrancelhas | olhos | bocas | efeitos (um por vez ou nenhum) | inclinações.
const FAMILIAS = {
  firme: 'bravas calmas baixas juntas|firme foco meia canto obliquo|reta linha aperta2 v meio|- suor brilho|0 6 -6',
  raiva: 'bravas furia vee unidas brava2|firme fenda cerrado obliquo miudo|dentes ferrado trincados quadrada muxoxo|- veia quente vapor|0 8 -7',
  furia: 'furia vee unidas brava3 brava2|fenda arregalo ponto2 branco brasa|urro dentao grito quadrada triangulo|veia quente sombra vapor|0 11 -9',
  esforco: 'juntas unidas vee bravas|cerrado aperto cerra2 fenda traco|trincados ferrado dentao lado|quente suor suores vapor veia|7 -7 12 0',
  grito: 'furia altas brava2 altissimas|firme arregalo aperto ponto2|grito urro triangulo o quadrada|- veia suores susto|-10 -4 0 8',
  dor: 'pena suplica pena2 pena3 tortas|aperto aperto2 tremulo linha cerra2|gemido ferrado caida trincados treme|suores tremor sangue roxo lagrima|-11 9 0 14',
  medo: 'suplica pena altas pena2|tremulo ponto2 largo arregalo oval|treme ozinho caida o ondinha|palido suores tremor hachura|0 -5 7',
  choque: 'espanto altissimas altas curvas|ponto ponto2 arregalo largo oval|queixo o triangulo aberta quadrada|susto palido suor hachura|-6 0 -11',
  cansaco: 'caidas frouxas pena soltas|tampa pesado baixo meia traco|ofega suspiro caida bocejo ozinho|suores vapor suor hachura|13 18 8 -8',
  deboche: 'deboche uma tortas calmas|tampa canto meia lado arco|lado canto meio presa lingua|- brilho|-13 -7 7 0',
  riso: 'festa curvas altas soltas|arco contente fecho grande aperto|riso gargalha meialua sorrisoBom presa|- lagrima rubor|-17 -9 8 0',
  alegria: 'festa curvas soltas calmas|arco contente grande firme agua|leve sorrisoBom meialua canto lingua|- rubor brilho|-7 0 9',
  desprezo: 'uma deboche baixas calmas|lado meia pesado tampa canto|nojo muxoxo bicuda linha meio|- sombra|-15 -9 0',
  duvida: 'uma tortas soltas pena3|cerrado largo alto canto meia|torta ondinha bicuda ozinho muxoxo|- interroga suor|13 -12 7',
  tristeza: 'pena suplica pena2 pena3 frouxas|triste umido baixo pesado fecho|caida muxoxo linha suspiro treme|- lagrima hachura palido|16 10 0',
  choro: 'suplica pena pena2 pena3|aperto aperto2 umido cerra2 fecho|choro caida treme gemido quadrada|rios lagrima rubor suores|-9 0 12',
  alivio: 'pena calmas curvas soltas|fecho contente pesado meia agua|suspiro leve sopro o sorrisoBom|vapor suor - rubor|-9 9 0',
  vergonha: 'suplica pena3 curvas frouxas|baixo lado alto traco cerra2|ondinha ozinho mordida linha bicuda|rubor suor suores|12 -10 0',
  apagado: 'caidas frouxas soltas pena|branco xis espiral traco pesado|mole baba lingua o ondinha|estrelas roxo sangue galo palido|17 -13 9',
  respeito: 'soltas calmas retas baixas|fecho meia baixo firme traco|leve linha canto sorrisoBom reta|- suor brilho|18 10 0',
  orgulho: 'calmas deboche retas festa baixas|fecho meia canto contente foco|sorrisoBom canto leve presa v|brilho - rubor|-16 -8 0',
  nervoso: 'pena3 tortas suplica curvas uma|ponto2 canto tremulo miudo oval|ondinha ferrado mordida aperta2 dentes|suor suores tremor hachura|7 -8 0',
  tedio: 'caidas retas frouxas calmas baixas|tampa meia pesado canto traco|linha bocejo reta bicuda meio|- vapor|14 -10 6',
  frieza: 'retas calmas baixas pesadas juntas|fenda meia traco miudo foco lado|reta linha torta leve muxoxo|- sombra|6 -6 0 12',
  manha: 'suplica curvas pena soltas altas|agua umido grande contente triste|bicuda ozinho leve suspiro lingua|- rubor lagrima brilho|-12 12 -5',
  loucura: 'vee tortas brava2 altissimas brava3|ponto arregalo espiral brasa miudo|dentao gargalha presa baba meialua|sombra veia - quente|-14 12 0 -6'
};
const POR_FAMILIA = 34;
for (const [nome, linha] of Object.entries(FAMILIAS)) {
  const [S, O, B, X, T] = linha.split('|').map((c) => c.split(' '));
  let h = 0; for (const ch of nome) h = (h * 131 + ch.charCodeAt(0)) >>> 0;
  const um = (l) => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return l[(h >>> 16) % l.length]; };
  const feitas = [], vistas = new Set(), todas = S.length * O.length * B.length;
  // Só entra quem muda pelo menos duas peças grandes (sobrancelha, olho, boca) em relação às outras.
  for (let t = 0; feitas.length < POR_FAMILIA && vistas.size < todas && t < 6000; t++) {
    const s = um(S), o = um(O), b = um(B), x = um(X), tomba = Number(um(T)), chave = `${s} ${o} ${b}`;
    if (vistas.has(chave)) continue;
    vistas.add(chave);
    if (feitas.some((f) => (f.s === s) + (f.o[0] === o) + (f.b === b) >= 2)) continue;
    feitas.push(r(s, o, b, x === '-' ? [] : [x], 0, tomba));
  }
  feitas.forEach((e, i) => { EXPRESSOES[`${nome}.${i + 1}`] = e; });
}
const receita = (d, cara) => d.caras?.[cara] || EXPRESSOES[cara] || EXPRESSOES.neutro;
const efeitos = (fx, camada) => fx.map((f) => EFEITOS[f]?.[camada] || '').join('');
// ---------- Ângulos de cabeça. 'tq' é o três-quartos de sempre; os outros usam as mesmas peças e expressões.
const AZ = '#8d84a8';
const g = (tr, x) => `<g transform="${tr}">${x}</g>`;
const orelha = (x, y, lado) => g(`translate(${n(x)},${n(y)}) scale(${lado},1)`, F('M0,-8Q-11,-11 -10,-1Q-9,8 1,6Z', d0.pele, 2.4) + L('M-7,-3Q-3,-5 -3,1', 1.7));
let d0;
// Rabichos da faixa do Daigo saindo do ponto (x,y) na direção s.
const rabichos = (d, x, y, s) => d.faixa && !d.semFaixa ? [[7, K], [3.4, d.faixa]].map(([w, c]) => L(`M${x},${y}q${12 * s},-2 ${24 * s},12M${x},${y + 3}q${8 * s},8 ${12 * s},26`, w, c)).join('') : '';
const faixa = (d, dPath) => d.semFaixa ? '' : L(dPath, 10) + L(dPath, 5.6, d.faixa);
// Espetos em leque entre dois ângulos (em voltas de π), penteados 'v' para trás.
function leque(d, a0, a1, q, v, cx = 0, cy = -6, raio = 27) {
  const p = [], alto = d.corte[1];
  for (let i = 0; i <= q; i++) {
    const a = Math.PI * (a0 + i / q * (a1 - a0)), r = raio + (i % 2 ? alto : alto * .62) + (i % 3) * 3;
    p.push([cx + Math.cos(a) * r * 1.05 - v * (1 - i / q * .5), cy + Math.sin(a) * r]);
    if (i < q) { const m = Math.PI * (a0 + (i + .5) / q * (a1 - a0)); p.push([cx + Math.cos(m) * (raio + 3), cy - 2 + Math.sin(m) * (raio - 2)]); }
  }
  return p;
}
const fiosDe = (p, cx, cy) => p.filter((_, i) => i % 2 === 0 && i > 0 && i < p.length - 1).map(([x, y]) => L(`M${n(cx + (x - cx) * .86)},${n(cy + (y - cy) * .86)}L${n(cx + (x - cx) * .5)},${n(cy + (y - cy) * .5)}`, 1.6, K, .7) + L(`M${n(cx + (x - cx) * .74 + 3)},${n(cy + (y - cy) * .74)}l-3,5`, 2, W0, .7)).join('');

// De frente. v: 0 = reto, -1 = olhando para cima (queixo à mostra), 1 = olhando para baixo (topo da cabeça).
function deFrente(d, cara, v) {
  const e = receita(d, cara), [l, q, h] = d.rosto, cima = v < 0, baixo = v > 0;
  const oy = cima ? -11 : baixo ? 10 : 0, boca = cima ? -10 : baixo ? 5 : 0, ry = cima ? 11 : baixo ? -8 : 3;
  const curto = d.cabelo === 'curto';
  let atras = '', cabelo;
  if (curto) {
    const topo = cima ? -33 : baixo ? -46 : -41, testa = cima ? -24 : baixo ? 0 : -12;
    atras = rabichos(d, -23, cima ? -15 : -17, -1);
    cabelo = F(`M${-l - 3},${n(ry + 2)}L${-l - 3},-16Q${-l},${topo} 0,${topo}Q${l},${topo} ${l + 3},-16L${l + 3},${n(ry + 2)}L${l - 3},${testa - 2}L15,${testa + 3}L10,${testa - 7}L3,${testa}L-3,${testa - 8}L-10,${testa + 2}L-14,${testa - 6}L${-l + 3},${testa}Z`, d.corCabelo, 2.8) +
      faixa(d, cima ? `M${-l - 1},-20Q0,-34 ${l + 1},-20` : baixo ? `M${-l - 2},-17Q0,-5 ${l + 2},-17` : `M${-l - 1},-19Q0,-27 ${l + 1},-19`) +
      L(baixo ? 'M-18,-27Q-10,-38 4,-39M8,-37Q20,-33 22,-24M-4,-33L-6,-23M6,-34L10,-24' : 'M-20,-30Q-10,-39 4,-37M10,-36Q20,-32 24,-25', 1.8, AZ);
  } else {
    const sub = cima ? 6 : baixo ? -8 : 0, p = leque(d, .93, 2.07, 8, 0, 0, -8 - sub * .4, l + 2);
    const testa = cima ? -21 : baixo ? -2 : -10;
    cabelo = F(`M${-l - 2},6L${p.map(P).join('L')}L${l + 2},6L${l - 3},${testa - 9}L13,${testa + 1}L9,${testa - 12}L-1,${testa + 3}L-7,${testa - 11}L-17,${testa}L${-l + 3},${testa - 10}Z`, d.corCabelo, 2.8) +
      F(`M${-l - 2},6L${p.slice(0, 4).map(P).join('L')}L-18,-20L${-l + 3},${testa - 10}Z`, d.tomCabelo) + fiosDe(p, 0, -8) + (baixo ? L('M-14,-22Q-4,-34 6,-24M4,-30Q12,-34 18,-22', 1.8, d.tomCabelo) : '');
  }
  const queixo = cima ? h : baixo ? h - 4 : h, alto = cima ? -31 : baixo ? -40 : -37;
  const rosto = `M${-l},-14C${-l},${alto} ${l},${alto} ${l},-14L${l},6L${q + 7},${n(queixo * .74)}L${n(q * .45 + 1)},${queixo}L${n(-q * .45 - 1)},${queixo}L${-q - 7},${n(queixo * .74)}L${-l},6Z`;
  d0 = d;
  return atras + orelha(-l + 1, ry, 1) + orelha(l - 1, ry, -1) + F(rosto, d.pele, 3) +
    F(`M${-l + 3},-10L${-l + 1},6L${-q - 6},${n(queixo * .72)}L${n(-q * .45)},${queixo - 2}L${-q + 1},${n(queixo * .55)}L-17,4Z`, d.tom) +
    (cima ? F(`M${-q - 6},${n(queixo * .7)}Q0,${n(queixo * .3)} ${q + 6},${n(queixo * .7)}L${n(q * .45)},${queixo - 2}L${n(-q * .45)},${queixo - 2}Z`, d.tom) + L(`M${-q - 4},${n(queixo * .68)}Q0,${n(queixo * .34)} ${q + 4},${n(queixo * .68)}`, 2.6) : '') +
    L(`M-19,${8 + oy * .4}l6,6M-19,${13 + oy * .4}l6,6M14,${8 + oy * .4}l7,-4`, 1.1, K, .55) +
    g(`translate(-4,${oy})`, efeitos(e.fx, 'fundo') + olho(-8, e.o[0], d, 1, e.olha) + olho(16, e.o[1], d, -1, e.olha) + sobrancelhas(SOBRANCELHAS[e.s], Math.min(d.sobrancelha, 4.8))) +
    (cima ? L('M-4,1Q0,-4 4,1', 1.8) + L('M-4,2l2,-1M4,2l-2,-1', 2.8) : baixo ? L('M1,7L3,19L-3,19', 2) : L('M1,-1L3,9L-3,10', 1.8)) +
    g(`translate(-5,${boca})`, BOCAS[e.b]) +
    (cara === 'bravo' && d.cicatriz ? L(`M13,${8 + oy}l9,8M15,${15 + oy}l5,-6`, 2.4) : '') +
    cabelo + g(`translate(-4,${oy})`, efeitos(e.fx, 'frente'));
}

// De perfil, olhando para a direita.
function dePerfil(d, cara) {
  const e = receita(d, cara), [l, q, h] = d.rosto, j = (q - 9) * .45, curto = d.cabelo === 'curto';
  const rosto = `M-22,-14C-22,-40 23,-40 23,-14L22,-4L${32 + j * .3},9L23,11L25,16L22,19L${n(24 + j * .3)},${h - 5}L${n(17 + j * .3)},${h}L${n(1 - j)},${h - 3}L${n(-6 - j)},15L-20,9Z`;
  let atras = '', cabelo;
  if (curto) {
    atras = rabichos(d, -26, -17, -1);
    cabelo = F('M25,-14Q26,-40 0,-41Q-29,-41 -30,-14L-27,6L-19,11L-17,-3L-11,-15L-3,-12L2,2L5,-14L11,-21L15,-13L19,-21L24,-15Z', d.corCabelo, 2.8) +
      faixa(d, 'M-28,-16Q-2,-27 25,-21') + L('M-22,-31Q-8,-41 8,-37M12,-35Q20,-31 22,-25M-25,-8L-22,3', 1.8, AZ);
  } else {
    const p = leque(d, .84, 1.8, 7, 9, -2, -8, 26);
    cabelo = F(`M-18,12L${p.map(P).join('L')}L31,-15L20,-13L22,-3L14,-19L8,-8L4,-22L-5,-10L-9,4L-14,-2Z`, d.corCabelo, 2.8) +
      F(`M-18,12L${p.slice(0, 5).map(P).join('L')}L-15,-20L-9,4L-14,-2Z`, d.tomCabelo) + fiosDe(p, -2, -8);
  }
  d0 = d;
  return atras + F(rosto, d.pele, 3) + F(`M-20,4L-6,14L${n(1 - j)},${h - 3}L${n(16 + j * .3)},${h - 1}L5,${h - 8}L-2,8L-16,-4Z`, d.tom) + L('M2,9l5,6M0,15l5,6', 1.1, K, .55) +
    F('M-6,-6Q-17,-9 -16,2Q-14,12 -5,9Z', d.pele, 2.4) + L('M-12,-2Q-8,-4 -8,3', 1.7) +
    g('translate(16,0) scale(.72,1)', olho(0, e.o[0], d, 1, e.olha)) + g('translate(24,0) scale(.85,1)', L(`M-18,${SOBRANCELHAS[e.s][0]}L0,${SOBRANCELHAS[e.s][1]}`, Math.min(d.sobrancelha, 4.8))) +
    L(`M${27 + j * .3},8l-4,1`, 1.8) + g('translate(19,0) scale(.6,1) translate(-5,0)', BOCAS[e.b]) +
    (cara === 'bravo' && d.cicatriz ? L('M4,8l9,8M6,15l5,-6', 2.4) : '') + cabelo + efeitos(e.fx.filter((f) => ['veia', 'suor', 'suores', 'vapor', 'estrelas'].includes(f)), 'frente');
}

// De costas: nuca, orelhas e o cabelo.
function deCostas(d) {
  const [l, , h] = d.rosto, curto = d.cabelo === 'curto';
  d0 = d;
  const base = orelha(-l + 1, 3, 1) + orelha(l - 1, 3, -1) + F(`M${-l},-14C${-l},-37 ${l},-37 ${l},-14L${l - 3},12L11,${h - 6}L-11,${h - 6}L${-l + 3},12Z`, d.pele, 3) + F(`M${-l + 4},12L-9,${h - 7}H9L${l - 4},12Q0,22 ${-l + 4},12Z`, d.tom);
  if (curto) return base + F(`M${-l - 3},4L${-l - 3},-16Q${-l},-41 0,-41Q${l},-41 ${l + 3},-16L${l + 3},4L17,9L13,17L7,11L1,19L-5,11L-12,17L-17,8Z`, d.corCabelo, 2.8) +
    faixa(d, `M${-l - 2},-13Q0,-5 ${l + 2},-13`) + (d.faixa && !d.semFaixa ? [[8, K], [4, d.faixa]].map(([w, c]) => L('M-1,-9q-6,14 -17,30M2,-9q10,12 9,34', w, c)).join('') + C(0, -9, 6, d.faixa, 3) : '') +
    L('M-19,-27Q-10,-38 4,-37M10,-35Q19,-31 22,-22M-18,-2L-14,6M12,-1L15,6', 1.8, AZ);
  const p = leque(d, .82, 2.18, 10, 0, 0, -7, l + 1);
  return base + F(`M-18,19L${p.map(P).join('L')}L18,19L11,10L6,22L0,11L-7,22L-11,10Z`, d.corCabelo, 2.8) + F(`M-18,19L${p.slice(0, 5).map(P).join('L')}L-10,-18L-11,10Z`, d.tomCabelo) + fiosDe(p, 0, -7) + L('M-8,-24Q0,-8 -2,8M6,-22Q12,-8 9,6', 2, d.tomCabelo);
}

const VISTAS = { tq: null, frente: (d, c) => deFrente(d, c, 0), cima: (d, c) => deFrente(d, c, -1), baixo: (d, c) => deFrente(d, c, 1), perfil: dePerfil, costas: deCostas };
function cabeca(d, cara = 'neutro', vista = 'tq') {
  if (VISTAS[vista]) return VISTAS[vista](d, cara);
  const e = receita(d, cara);
  const pecas = F(rostoDe(d.rosto), d.pele, 3) + F('M-21,-12Q-12,4 -13,13L-4,25L-16,16L-21,4Z', d.tom) + L('M-18,6L-12,12M-18,11L-12,17M-15,17L-9,23', 1, K, .55) + L('M14,6L22,3M15,9L20,8', 1, K, .5) +
    F('M-22,-13Q2,-20 27,-13L26,-7Q2,-14 -21,-7Z', d.tom, 0, .7) + L('M24.5,-6L24,7L18,17', 2.2, W0, .75) +
    F('M-22,-3Q-31,-6 -30,4Q-29,13 -20,11Z', d.pele, 2.2) + L('M-27,1Q-23,0 -23,6', 1.8) +
    efeitos(e.fx, 'fundo') + olho(-8, e.o[0], d, 1, e.olha) + olho(15, e.o[1], d, -1, e.olha) + L('M6,-2L9,7L3,8', 1.8) + BOCAS[e.b] +
    (cara === 'bravo' && d.cicatriz ? L('M17,6L26,14M19,13L24,8', 2.4) : '') +
    CABELOS[d.cabelo](d) + sobrancelhas(SOBRANCELHAS[e.s], Math.min(d.sobrancelha, 4.8)) + efeitos(e.fx, 'frente');
  return e.tomba ? `<g transform="rotate(${e.tomba} 0 24)">${pecas}</g>` : pecas;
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

// Mãos de cada pose quando o autor não escolhe: [a da frente, a de trás].
const MAOS_DA_POSE = {
  guarda: ['guarda', 'guarda_aberta'], corre: ['punho', 'faca'], soco: ['punho', 'guarda'], joelhos: ['relaxada', 'apoio'], comemora: ['vitoria', 'aberta'], ataca: ['punho_palma', 'garra'],
  caindo: ['tremendo', 'frouxa'], direto: ['punho', 'guarda'], gancho: ['punho_costas', 'guarda'], chute: ['guarda', 'aberta'], voadora: ['garra', 'punho'], joelhada: ['agarrando', 'guarda'],
  bloqueio: ['punho_costas', 'fechando'], esquiva: ['aberta', 'guarda_aberta'], preparo: ['garra', 'punho'], agachado: ['relaxada', 'apoio'], rugido: ['garra', 'garra'], lancado: ['frouxa', 'tremendo'],
  cansado: ['frouxa', 'relaxada'], encarada: ['fechando', 'punho_costas']
};
// ---------- Corpos: tronco, cada braço e pernas combinados por ação. Ossos de tamanho fixo, então nada estica.
// Ângulos em graus: 0 para baixo, 90 para a frente, 180 para cima, -90 para trás.
const vet = (a, c) => [Math.sin(a * Math.PI / 180) * c, Math.cos(a * Math.PI / 180) * c];
function montarPose(inclina, [bfA, bfD], [btA, btD], [[pfA, pfD], [ptA, ptD]], ar = 0) {
  // o joelho dobra para trás (canela = coxa - dobra); o cotovelo, para a frente (antebraço = braço + dobra)
  const perna = (q, a, d, x) => { const j = soma(q, vet(a, 46)); return [j, soma(j, vet(a - d, 45))]; };
  const zero = [x0(inclina), 0];
  let pf = perna(zero, pfA, pfD), pt = perna(zero, ptA, ptD);
  const chao = Math.max(pf[1][1], pt[1][1], pf[0][1] + 4, pt[0][1] + 4, 24) + 2 + ar;
  const q = [zero[0], -chao], sobe = (l) => l.map((p) => [n(p[0]), n(p[1] - chao)]);
  const nuca = soma(q, [Math.sin(inclina * Math.PI / 180) * 58, -Math.cos(inclina * Math.PI / 180) * 58]);
  const c = soma(nuca, [Math.sin(inclina * .5 * Math.PI / 180) * 29, -Math.cos(inclina * .5 * Math.PI / 180) * 29]);
  const braco = (lado, a, d) => { const o = soma(nuca, [lado * 20 * Math.cos(inclina * Math.PI / 180), lado * 20 * Math.sin(inclina * Math.PI / 180) + 8]); const cot = soma(o, vet(a, 39)); return [cot, soma(cot, vet(a + d, 40))].map((p) => [n(p[0]), n(p[1])]); };
  return { c: c.map(n), n: nuca.map(n), q: q.map(n), bf: braco(1, bfA, bfD), bt: braco(-1, btA, btD), pf: sobe(pf), pt: sobe(pt) };
}
const x0 = (inclina) => n(-inclina * .35);
// Braços [braço, dobra] e pernas [[coxa, dobra] da frente, [coxa, dobra] de trás], por nome.
const BR = {
  baixo: [12, 8], solto: [20, 30], guarda: [40, 110], alta: [62, 118], queixo: [30, 140], frente: [88, 6], soco: [96, 0], baixoSoco: [62, 18], cima: [158, 14], erguido: [172, 4], gancho: [52, 96], uppercut: [110, 58],
  atras: [-48, 24], recolhe: [-58, 108], armado: [-112, 112], sobre: [138, 92], lado: [96, 40], cruz: [58, 62], bloqueio: [84, 92], escudo: [104, 108], cintura: [-28, 96], mao: [34, 72], joelho: [24, 16],
  chao: [6, 4], peito: [16, 132], rosto: [72, 138], nuca: [150, 138], abre: [126, 14], cai: [-80, 20], caiAlto: [-140, 30], aberto: [70, 24]
};
const PE = {
  parado: [[14, 6], [-12, 6]], base: [[36, 36], [-30, 14]], larga: [[52, 52], [-46, 12]], funda: [[72, 92], [-52, 26]], passo: [[30, 8], [-22, 26]], corre: [[82, 72], [-40, 56]], disparo: [[64, 36], [-66, 24]], trote: [[44, 92], [-8, 14]],
  agacha: [[96, 132], [22, 112]], senta: [[104, 118], [58, 124]], joelho: [[86, 86], [-4, 94]], doisJoelhos: [[22, 112], [-6, 96]], chuteAlto: [[124, 6], [-10, 14]], chuteMeio: [[94, 4], [-16, 22]], chuteBaixo: [[52, 2], [-22, 22]], joelhada: [[112, 122], [-12, 8]],
  salto: [[88, 108], [-24, 84]], voadora: [[86, 6], [18, 128]], mergulho: [[46, 96], [-58, 40]], queda: [[72, 42], [38, 76]], torto: [[34, 66], [-34, 4]], firme: [[24, 4], [-24, 4]], recuo: [[50, 22], [-6, 48]], ponta: [[18, 34], [-28, 66]]
};
// ação: inclinações | braço da frente | braço de trás | pernas | altura do chão | mãos
const ACOES = {
  guarda: '-4 4 10 16|guarda alta queixo gancho mao|guarda cintura alta recolhe queixo|base larga passo firme ponta|0|guarda,guarda_aberta',
  encarada: '-6 0 4 9|baixo solto joelho cintura peito|baixo solto joelho atras cintura|parado firme passo|0|fechando,punho_costas',
  preparo: '-14 -6 6 16|armado sobre recolhe gancho|frente guarda aberto mao|base larga funda recuo|0|punho,garra',
  soco: '14 22 30 38|soco frente baixoSoco|recolhe atras guarda cintura|larga disparo funda base|0|punho,guarda',
  gancho: '2 10 18 -8|gancho uppercut lado|guarda recolhe atras|larga base funda torto|0|punho_costas,guarda',
  gancho_alto: '-10 -2 8 16|cima uppercut sobre|recolhe atras guarda|funda larga ponta|0|punho,punho_palma',
  chute: '-30 -22 -14 -6|guarda lado aberto cima|atras cai recolhe aberto|chuteAlto chuteMeio chuteBaixo|0|guarda,aberta',
  joelhada: '-10 0 10 18|alta frente escudo|recolhe atras cintura|joelhada|0|agarrando,guarda',
  corrida: '24 34 42 14|gancho atras alta frente|recolhe gancho atras frente|corre disparo trote passo|0|punho,faca',
  salto: '-12 0 14 26|erguido sobre cima frente|atras abre lado recolhe|salto mergulho ponta|36|garra,punho',
  voadora: '-34 -18 10 24|frente sobre aberto|atras caiAlto lado|voadora salto mergulho|52|punho_palma,punho',
  bloqueio: '-16 -8 2 12|bloqueio escudo rosto cruz|escudo bloqueio rosto cruz|base larga recuo funda|0|punho_costas,fechando',
  esquiva: '-42 -32 42 52|guarda mao aberto|lado guarda atras|funda larga recuo torto|0|aberta,guarda_aberta',
  impacto: '-24 -34 -14 30|cai aberto peito|caiAlto cai lado|recuo torto queda ponta|0|tremendo,frouxa',
  lancado: '-70 -54 -40 62|caiAlto cai abre|abre caiAlto lado|queda mergulho salto|44|frouxa,tremendo',
  cansado: '24 34 44 14|baixo solto joelho peito|baixo joelho solto chao|torto funda passo recuo|0|frouxa,relaxada',
  agachado: '16 28 40 4|chao joelho guarda mao|guarda chao cintura joelho|agacha senta|0|relaxada,apoio',
  joelhos: '-6 10 24 38|chao joelho peito rosto|chao joelho baixo nuca|joelho doisJoelhos|0|relaxada,apoio',
  vitoria: '-12 -4 4 10|erguido cima abre sobre|erguido abre cintura peito solto|firme larga ponta salto|0|vitoria,aberta',
  furia: '-14 -4 8 18|peito lado guarda cima|peito lado cintura abre|larga funda base|0|garra,garra'
};
const PESSOAIS = 30;
for (const [acao, linha] of Object.entries(ACOES)) {
  const [I, F1, T, P1, ar, maos] = linha.split('|').map((c) => c.split(' '));
  let h = 0; for (const ch of acao) h = (h * 131 + ch.charCodeAt(0)) >>> 0;
  const um = (l) => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return l[(h >>> 16) % l.length]; };
  const feitos = [], vistas = new Set(), todas = I.length * F1.length * T.length * P1.length;
  // Cada corpo muda pelo menos duas peças (tronco, braço da frente, braço de trás, pernas) em relação aos outros.
  for (let t = 0; feitos.length < PESSOAIS && vistas.size < todas && t < 9000; t++) {
    const v = [um(I), um(F1), um(T), um(P1)], chave = v.join();
    if (vistas.has(chave)) continue; // já conferida: o resultado não mudaria
    vistas.add(chave);
    if (feitos.some((f) => f.filter((x, i) => x === v[i]).length >= 3)) continue;
    // Mão não tapa o rosto nem atravessa o chão.
    const p = montarPose(Number(v[0]), BR[v[1]], BR[v[2]], PE[v[3]], Number(ar[0]));
    const longe = (m, raio) => Math.hypot(m[0] - p.c[0], m[1] - p.c[1]) > raio;
    if (!longe(p.bf[1], 40) || !longe(p.bf[0], 30) || !longe(p.bt[1], 24) || p.bf[1][1] > -10 || p.bt[1][1] > -10) continue;
    feitos.push(v);
  }
  feitos.forEach(([i, f1, tr, pe], k) => {
    const nome = `${acao}.${k + 1}`;
    POSES[nome] = montarPose(Number(i), BR[f1], BR[tr], PE[pe], Number(ar[0]));
    MAOS_DA_POSE[nome] = maos[0].split(',');
  });
}
// Uma mão no fim do antebraço. m: nome da peça ou { m, g: giro a mais, a: ângulo fixo, esp: espelha, s: tamanho }.
function naPonta(cot, ponta, escala, m, d, vidro) {
  const h = typeof m === 'string' ? { m } : m, nome = h.m, frente = !h.vidro && !vidro && MAOS[nome]?.frente;
  const rumo = angulo(cot, ponta), giro = h.a ?? (frente ? 0 : rumo) + (h.g || 0);
  const esp = h.esp ?? (!frente && h.a == null && Math.cos(rumo * Math.PI / 180) < -.2);
  const r = rumo * Math.PI / 180, recuo = frente ? 7 : -5, x = ponta[0] + Math.cos(r) * recuo, y = ponta[1] + Math.sin(r) * recuo;
  const dentro = vidro?.desenho?.(nome) ?? mao(nome, { pele: d.pele, tom: d.tom, vidro: !!vidro, rachas: vidro?.rachas });
  return `<g transform="translate(${n(x)},${n(y)}) rotate(${n(giro)}) scale(${n(escala * (h.s || 1) * 100) / 100},${n(escala * (h.s || 1) * (esp ? -1 : 1) * 100) / 100})">${dentro}</g>`;
}

// ---------- A figura inteira. o: { pose, cara, maos: [frente, trás], vidro: { rachas, desenho? } no braço da frente, bf, bt }
function figura(d, o = {}) {
  const p = POSES[o.pose] || POSES.guarda, k = d.porte;
  const v = normal(p.q, p.n), lado = v[0] > 0 ? v : [-v[0], -v[1]];
  const of = soma(p.n, lado, 19 * k), ot = soma(p.n, lado, -19 * k), qf = soma(p.q, lado, 8 * k), qt = soma(p.q, lado, -8 * k);
  of[1] += 7; ot[1] += 7;
  const maos = o.maos || MAOS_DA_POSE[o.pose] || MAOS_DA_POSE.guarda;
  const braco = (ombro, [cot, m], deFrente) => {
    const s = deFrente ? 1 : .92;
    return membro(ombro, cot, m, [19 * k * s, 13 * k * s, 9 * k * s, 4 * k], d.pele, d.pele, d.tom, d.tom, 3) + hachura(ombro, cot, 13 * k * s) +
      L(`M${P([(cot[0] * 2 + m[0]) / 3, (cot[1] * 2 + m[1]) / 3])}L${P([(cot[0] + m[0] * 4) / 5, (cot[1] + m[1] * 4) / 5])}`, 10 * k * s, d.faixa) +
      naPonta(cot, m, (deFrente ? 1.14 : .98) * (.62 + k * .38) * (o.mp?.[deFrente ? 0 : 1] ?? 1), maos[deFrente ? 0 : 1], d, deFrente ? o.vidro : null);
  };
  const perna = (quadril, [joelho, pe], i) => membro(quadril, joelho, pe, [27 * k, 16 * k, 9 * k, 3 * k], d.calca, d.meia ?? d.pele, d.tomCalca, d.tomMeia ?? d.tom, 3) + hachura(quadril, joelho, 20 * k) + G(pe[0], pe[1] + 2, (.7 + k * .3) * (o.pes?.[i] ?? 1), bota(d.bota, d.faixa));
  // Tronco: ombros largos, cintura fina.
  const c1 = soma(p.n, lado, 25 * k), c2 = soma(p.n, lado, -25 * k), w1 = soma(p.q, lado, 14 * k), w2 = soma(p.q, lado, -14 * k);
  const meio = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const tronco = `M${P(c1)}Q${P(soma(meio(c1, w1, .45), lado, 4 * k))} ${P(w1)}L${P(w2)}Q${P(soma(meio(c2, w2, .45), lado, -4 * k))} ${P(c2)}Q${P([p.n[0], p.n[1] - 13])} ${P(c1)}Z`;
  const fig = braco(ot, o.bt || p.bt, false) + perna(qt, p.pt, 1) + perna(qf, p.pf, 0) +
    L(osso(p.n, p.c, 20 * k, 17 * k), 6) + F(osso(p.n, p.c, 20 * k, 17 * k), d.tom) +
    F(tronco, d.camisa, 3.2) + F(`M${P(c2)}Q${P(meio(c2, w2, .4))} ${P(w2)}L${P(meio(w2, w1, .34))}Q${P(meio(p.n, p.q, .5))} ${P(meio(c2, c1, .3))}Z`, d.tomCamisa) + hachura(meio(c2, w2, .1), meio(c2, w2, .9), 16 * k) +
    d.detalhe(p, lado, meio, k) +
    L(`M${P(meio(c1, w1, .08))}Q${P(soma(meio(c1, w1, .45), lado, k))} ${P(meio(c1, w1, .86))}`, 3 * k, W0, .6) +
    L(`M${P(meio(c2, w2, .3))}L${P(meio(p.n, p.q, .52))}M${P(meio(c2, w2, .52))}L${P(meio(p.n, p.q, .72))}M${P(meio(c1, w1, .62))}L${P(meio(p.n, p.q, .8))}M${P(meio(w2, p.q, .5))}L${P(meio(w2, w1, .72))}`, 1.6, K, .65) +
    L(`M${P(soma(w2, [0, -2]))}L${P(soma(w1, [0, -2]))}`, 12 * k) + L(`M${P(soma(w2, [0, -2]))}L${P(soma(w1, [0, -2]))}`, 6 * k, d.faixa) +
    G(p.c[0], p.c[1], d.cabecaGrande * (o.esc ?? 1), cabeca(d, o.cara || 'bravo', o.vista), o.incl || 0) + braco(of, o.bf || p.bf, true);
  return o.pose === 'caindo' ? `<g transform="translate(12,-6) translate(0,-90) rotate(-68) scale(.82) translate(0,90)">${fig}</g>` : fig;
}

// ---------- O olhar, de muito perto: o quadro de tensão do mangá de luta.
function olhoPerto(d, nome, lado, olha) {
  const p = OLHOS[nome] || OLHOS.firme, [alt, , ir] = d.olhos || [1, 0, 1];
  // Traços: o mesmo desenho do olho pequeno, ampliado.
  if (p.f) return G(0, 0, 2.9, p.f(lado));
  const [gx, gy] = (olha || p.olha || [0, 0]).map((v) => v * 2.6), l = `scale(${lado},1)`;
  if (p.redondo) return `<ellipse cx="0" cy="0" rx="${n(p.redondo[0] * 3.1)}" ry="${n(p.redondo[1] * 2.5)}" fill="${W0}" stroke="${K}" stroke-width="4"/>` + C(gx, gy, 6.5 * p.pup, d.iris, 2.4) + C(gx, gy, 2.8 * p.pup) + C(3 + gx, -3 + gy, 1.8, W0) +
    (p.treme ? L('M-26,25q6,8 12,0q6,8 12,0q6,8 12,0q6,8 12,0', 3) + L('M-9,-9q4,-4 8,0M8,7q3,3 -1,7', 1.8) : L('M-20,-27Q0,-33 20,-27M-16,28Q0,32 16,28', 2.4));
  const a = (.5 + alt * .5) * (p.abre || 1), inc = (p.inc || 0) * 2.4 * lado, c = p.tampa || 0;
  const t0 = n(-13 * a * (1 - c * 1.1) + inc), t1 = n(-10 * a * (1 - c * 1.1) - inc), r = 12 * ir * (p.iris || 1) * Math.min(1, a + .2), base = n(20 * a);
  return `<g transform="${l}">` + F(`M-25,${t0}L24,${t1}Q18,${base} 0,${base}Q-18,${n(17 * a)} -25,${t0}Z`, W0, 3) + '</g>' +
    C(3 + gx, 1 + gy, Math.min(r, 9 + 10 * a), d.iris, 3) + C(3 + gx, 1 + gy, 5 * (p.pup || 1) * Math.min(1, a + .2)) + (a > .45 && !p.brilhos ? L(`M${3 + gx},${n(-r * .75 + gy)}v4M${3 + gx},${n(r * .75 + gy)}v-4M${n(3 - r * .8 + gx)},${1 + gy}h4M${n(3 + r * .8 + gx)},${1 + gy}h-4`, 1.8) : '') + C(8 + gx, -3 + gy, 3.4 * Math.min(1, a), W0) + (p.brilhos > 1 ? C(-2 + gx, 6 + gy, 2.2, W0) : '') + (p.brilhos > 2 ? C(10 + gx, 6 + gy, 3, W0) : '') +
    `<g transform="${l}">` + (c ? F(`M-26,${t0}Q0,${n(t0 - 26)} 25,${t1}Z`, d.tom) + L(`M-20,${n(t0 - 9)}Q0,${n(t0 - 15)} 20,${n(t1 - 9)}`, 2.4) : '') + L(`M-27,${n(t0 - 1)}L26,${t1}`, 8) + L(`M-18,${n(base + 1)}Q-4,${n(base + 5)} 10,${n(base + 2)}`, 2.4) +
    (p.agua ? F(`M-20,${n(base - 4)}Q0,${n(base + 12)} 20,${n(base - 8)}Q0,${n(base + 2)} -20,${n(base - 4)}Z`, AGUA, 2.4) : '') + '</g>';
}
const PERTO = {
  sombra: { fundo: F('M-90,-80H90V18L60,26L46,14L30,28L14,14L0,27L-16,14L-32,28L-48,15L-62,26L-90,16Z', K, 0, .62) },
  palido: { fundo: F('M-90,-80H90V0Q0,-22 -90,0Z', '#7f8fd0', 0, .6), frente: L('M-60,-36v26M-48,-36v34M-36,-36v24M-8,-36v30M4,-36v22M16,-36v28M52,-36v32M64,-36v24', 3, FRIO) },
  rubor: { fundo: L('M-68,30l10,8M-58,28l10,8M50,36l10,-8M60,38l10,-8', 3, SANGUE) },
  quente: { fundo: F('M-90,-18H90V14Q0,2 -90,14Z', '#e2402b', 0, .3) },
  suor: { frente: G(68, -2, 1.9, gota(0, 0, 1)) },
  suores: { frente: G(68, -4, 1.8, gota(0, 0, 1)) + G(-67, -8, 1.4, gota(0, 0, 1)) + G(58, 30, 1, gota(0, 0, 1)) },
  veia: { frente: G(57, -36, 1.7, L('M-7,-2Q-2,-2 -2,-7M2,-7Q2,-2 7,-2M7,2Q2,2 2,7M-2,7Q-2,2 -7,2', 5.6, W0) + L('M-7,-2Q-2,-2 -2,-7M2,-7Q2,-2 7,-2M7,2Q2,2 2,7M-2,7Q-2,2 -7,2', 3, SANGUE)) },
  rios: { frente: F('M-52,16Q-38,26 -22,18Q-28,36 -22,64H-48Q-42,38 -52,16ZM22,18Q38,26 52,16Q42,38 50,64H24Q30,36 22,18Z', AGUA, 3) + L('M-40,30V52M38,30V52', 3, W0) },
  lagrima: { frente: G(56, 24, 1.6, gota(0, 0, 1)) },
  roxo: { fundo: `<ellipse cx="37" cy="7" rx="34" ry="26" fill="#5a3d7a" opacity=".65"/>` },
  tremor: { frente: L('M-69,-4q-7,8 0,16q-7,8 0,16M69,-4q7,8 0,16q7,8 0,16', 3) },
  susto: { frente: L('M-70,-26L-58,-18M-72,-8L-61,-6M70,-26L58,-18M72,-8L61,-6', 4) },
  brilho: { frente: G(63, -14, 1.7, F('M0,-9L2,-2L9,0L2,2L0,9L-2,2L-9,0L-2,-2Z', W0, 1.4)) },
  hachura: { fundo: L('M-70,28L-60,42M-60,26L-50,40M-50,28L-42,40', 2.6) },
  estrelas: { frente: G(-60, -26, 1.3, F('M0,-10L3,-3L10,-3L4,2L6,9L0,5L-6,9L-4,2L-10,-3L-3,-3Z', '#f3b13c', 2.4)) + G(58, -28, 1, F('M0,-10L3,-3L10,-3L4,2L6,9L0,5L-6,9L-4,2L-10,-3L-3,-3Z', '#f3b13c', 2.4)) },
  interroga: { frente: G(63, -22, 1.6, L('M-6,-8Q-5,-16 2,-15Q10,-13 5,-6Q1,-3 1,1M1,8v.5', 7.5, W0) + L('M-6,-8Q-5,-16 2,-15Q10,-13 5,-6Q1,-3 1,1M1,8v.5', 4)) },
  galo: {}, vapor: {}, sangue: {}
};
function olhar(d, cara, W, H) {
  const e = receita(d, cara), s = Math.min(W / 150, H / 112), x = W / 2, y = H * .54;
  const camada = (c) => e.fx.map((f) => PERTO[f]?.[c] || '').join('');
  const [a, b, c, f, arco = 0] = SOBRANCELHAS[e.s], yy = (v) => n(v * 2.3 - 3);
  const sob = L(`M-62,${yy(a)}Q-37,${n((yy(a) + yy(b)) / 2 + arco * 2.5)} -12,${yy(b)}M12,${yy(c)}Q37,${n((yy(c) + yy(f)) / 2 + arco * 2.5)} 62,${yy(f)}`, d.sobrancelha * 1.7);
  const trama = Array.from({ length: 9 }, (_, i) => `M${-74 + i * 5},${22 + (i % 2) * 3}l-7,13M${40 + i * 5},${22 + (i % 2) * 3}l-7,13`).join('');
  const mecha = d.cabelo === 'espetado' ? 'M-90,-80H90V-52L62,-44L66,-62L38,-40L40,-60L12,-36L6,-60L-18,-42L-22,-64L-46,-42L-52,-62L-90,-40Z' : 'M-90,-80H90V-50L60,-54L48,-38L36,-55L20,-36L4,-56L-10,-34L-24,-55L-40,-40L-52,-56L-90,-46Z';
  return `<rect width="${W}" height="${H}" fill="${d.pele}"/>` + G(x, y, s,
    F('M-90,-80H90V-34Q0,-4 -90,-34Z', d.tom, 0, .75) + camada('fundo') + G(-37, 6, 1, olhoPerto(d, e.o[0], 1, e.olha)) + G(37, 6, 1, olhoPerto(d, e.o[1], -1, e.olha)) +
    L('M2,6Q8,28 -4,34', 3) + L(trama, 1.2, K, .45) + F(mecha, d.corCabelo, 3) + sob +
    (e.s === 'bravas' || e.s === 'furia' || e.s === 'juntas' ? L('M-7,-24L-3,-12M7,-24L3,-12', 3) : '') + camada('frente'));
}

globalThis.RP = Object.assign(globalThis.RP || {}, { boneco: { VISTAS, figura, cabeca, olhar, osso, membro, punho, mao, MAOS, VIDROS, MAOS_DA_POSE, montarPose, sortear, CATALOGO, POSES, EXPRESSOES, OLHOS, SOBRANCELHAS, BOCAS, EFEITOS } });
})();
