// Motor de arte: monta personagens e quadros combinando peças. Nenhuma imagem pronta.
(() => {
const I = '#1c2340', P = '#fdfcf7', M = '#8dbdb3';
const L = (d, w = 3, c = I) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const F = (d, c = I, w = 0) => `<path d="${d}" fill="${c}"${w ? ` stroke="${I}" stroke-width="${w}" stroke-linejoin="round"` : ''}/>`;
const C = (x, y, r, c = I, w = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${w ? ` stroke="${I}" stroke-width="${w}"` : ''}/>`;
const R = (x, y, w, h, c = I, s = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${s ? ` stroke="${I}" stroke-width="${s}"` : ''}/>`;
const G = (x, y, s, inner, extra = '') => `<g transform="translate(${x},${y}) scale(${s})${extra}">${inner}</g>`;
const T1 = 'url(#t1)', T2 = 'url(#t2)', T3 = 'url(#t3)';

// ---------- Peças de personagem. Centro do rosto em 0,0; queixo em y=54.
const ROSTOS = {
  oval: 'M-40,-8C-42,-54 42,-54 40,-8C40,24 18,52 0,54C-18,52 -40,24 -40,-8Z',
  quadrado: 'M-43,-12C-43,-54 43,-54 43,-12L41,22C37,46 18,56 0,56C-18,56 -37,46 -41,22Z',
  redondo: 'M-44,0C-44,-54 44,-54 44,0C44,34 24,52 0,52C-24,52 -44,34 -44,0Z',
  fino: 'M-36,-10C-38,-54 38,-54 36,-10C36,18 28,30 20,46C12,58 -12,58 -20,46C-28,30 -36,18 -36,-10Z'
};
const OLHOS = {
  grande: (a) => `<ellipse rx="9" ry="${11 * a}" fill="${I}"/><circle cx="-3" cy="${-4 * a}" r="3.4" fill="${P}"/>${L('M-12,-9Q0,-17 12,-8', 3.4)}`,
  redondo: (a) => `<circle r="${8.5 * a}" fill="${P}" stroke="${I}" stroke-width="2.6"/><circle r="4" fill="${I}"/>`,
  estreito: (a) => `${L(`M-11,-2Q0,${-9 * a} 11,-1`, 3.6)}<ellipse cy="1" rx="4.6" ry="${5 * a}" fill="${I}"/>`,
  cansado: (a) => `${L('M-11,-3Q0,-8 11,-2', 3)}<ellipse cy="1" rx="5" ry="${5.4 * a}" fill="${I}"/>${L('M-8,10Q0,13 8,10', 1.8)}`
};
const BOCAS = {
  neutro: L('M-9,33Q0,35 9,33'), serio: L('M-10,35H10'), sorriso: L('M-13,30Q0,43 13,30', 3.4),
  triste: L('M-10,38Q0,29 10,38'), bravo: L('M-11,37Q0,30 11,36', 3.6), fala: F('M-9,29Q0,26 9,29Q8,42 0,42Q-8,42 -9,29Z'),
  assustado: `<ellipse cy="36" rx="7" ry="9" fill="${I}"/>`, chorando: F('M-11,38Q0,26 11,38Q0,35 -11,38Z', I, 2)
};
const SOBR = { neutro: 0, serio: 5, sorriso: -4, triste: -10, bravo: 12, fala: 1, assustado: -8, chorando: -12 };
const CABELOS = {
  franja: { tras: F('M-50,2C-58,-72 58,-72 50,2L54,58H-54Z'), frente: F('M-46,0C-50,-66 50,-66 46,0L37,-12L28,-9L18,-15L8,-10L-4,-15L-14,-9L-26,-14L-36,-8Z') + L('M-24,-40Q-10,-48 4,-46', 3, P) },
  lateral: { tras: F('M-54,6C-62,-74 60,-76 54,6C54,34 46,50 36,56H-36C-46,50 -54,34 -54,6Z'), frente: F('M-46,6C-52,-66 50,-70 46,4C40,-16 26,-28 6,-32C-10,-18 -34,-14 -46,6Z') + L('M-26,-38Q-6,-54 18,-46', 3.4, P) },
  coque: { tras: C(0, -64, 21) + F('M-47,8C-54,-66 54,-66 47,8Z'), frente: F('M-43,-4C-46,-60 46,-60 43,-4C34,-30 10,-34 0,-34C-10,-34 -34,-30 -43,-4Z') + L('M-28,-32Q-14,-46 -2,-48M28,-32Q14,-46 2,-48', 2, P) },
  curto: { tras: '', frente: F('M-45,-6C-50,-40 -40,-62 -24,-56L-18,-68L-6,-58L4,-72L14,-58L28,-66L30,-52C46,-44 48,-24 44,-6L36,-26L-34,-26Z') },
  longo: { tras: F('M-50,0C-58,-74 58,-74 50,0L62,120H-62Z'), frente: F('M-46,6C-50,-66 50,-66 46,6C40,-24 22,-36 0,-40C-22,-36 -40,-24 -46,6Z') },
  careca: { tras: '', frente: L('M-20,-36Q-8,-44 4,-43', 2) }
};
const ROUPAS = {
  capuz: F('M-76,150C-76,92 -48,66 0,66C48,66 76,92 76,150Z', P, 3.4) + L('M-26,72Q0,98 26,72M0,90V150') + F('M-76,150C-76,110 -62,86 -40,75L-34,150Z', T1),
  casaco: F('M-82,150C-82,96 -52,68 0,68C52,68 82,96 82,150Z') + F('M-18,68L0,104L18,68Z', P, 3) + L('M0,104V150', 2.4, P),
  xale: F('M-72,150C-74,96 -46,68 0,68C46,68 74,96 72,150Z', P, 3.4) + F('M-64,150C-60,104 -34,80 0,112C34,80 60,104 64,150Z', T2) + L('M-64,150C-60,104 -34,80 0,112C34,80 60,104 64,150'),
  gola: F('M-78,150C-78,98 -50,74 0,74C50,74 78,98 78,150Z', M, 3) + F('M-26,58H26L30,88Q0,100 -30,88Z', M, 3)
};
const EXTRAS = {
  gorro: F('M-47,-14C-52,-76 52,-76 47,-14Z', P, 3.4) + F('M-47,-14C-52,-76 52,-76 47,-14Z', T1) + F('M-51,-26H51V-8H-51Z', P, 3.4) + L('M-36,-25V-9M-20,-25V-9M-4,-25V-9M12,-25V-9M28,-25V-9M42,-25V-9', 2),
  barba: F('M-42,14C-40,52 -20,66 0,66C20,66 40,52 42,14C34,26 18,22 0,24C-18,22 -34,26 -42,14Z') + F('M-13,34Q0,29 13,34Q0,42 -13,34Z', P),
  oculos: `<g fill="${P}" fill-opacity=".35" stroke="${I}" stroke-width="3"><circle cx="-19" cy="4" r="16"/><circle cx="19" cy="4" r="16"/></g>${L('M-3,4H3')}`,
  rugas: L('M-30,18Q-27,25 -22,28M30,18Q27,25 22,28M-12,-24Q0,-28 12,-24', 1.8), sardas: C(-26, 20, 1.5) + C(-20, 24, 1.5) + C(26, 20, 1.5) + C(20, 24, 1.5),
  manto: F('M-60,74C-72,-92 72,-92 60,74L44,60C54,-62 -54,-62 -44,60Z', P, 3.4) + F('M44,60C52,-8 44,-44 22,-54C62,-50 66,10 60,74Z', T1)
};
const FICHAS = {
  shiho: { rosto: 'oval', olho: 'grande', cabelo: 'franja', roupa: 'capuz', extras: ['manto'] },
  tetsu: { rosto: 'quadrado', olho: 'estreito', cabelo: 'careca', roupa: 'casaco', extras: ['barba', 'gorro'] },
  oku: { rosto: 'fino', olho: 'cansado', cabelo: 'coque', roupa: 'xale', extras: ['rugas'] },
  ibuki: { rosto: 'oval', olho: 'redondo', cabelo: 'lateral', roupa: 'gola', extras: ['sardas', 'oculos'] }
};
function pessoa(id, expr = 'neutro') {
  const f = typeof id === 'string' ? FICHAS[id] : id, cab = CABELOS[f.cabelo], b = SOBR[expr] || 0;
  const a = expr === 'assustado' ? 1.25 : expr === 'sorriso' ? .8 : expr === 'bravo' ? .75 : 1;
  const barba = f.extras.includes('barba');
  let olho = OLHOS[f.olho](a);
  if (expr === 'sorriso' && f.olho !== 'redondo') olho = L('M-10,3Q0,-9 10,3', 3.8);
  const lag = expr === 'chorando' ? F('M-22,14C-28,26 -26,34 -21,34C-16,34 -15,26 -22,14ZM22,14C16,26 18,34 23,34C28,34 29,26 22,14Z', P, 2) : '';
  return cab.tras + ROUPAS[f.roupa] + F('M-14,40V74Q0,84 14,74V40Z', P, 3) + F(ROSTOS[f.rosto], P, 3) + F('M12,54C34,42 42,16 40,-8C40,24 26,40 4,54Z', T1) +
    G(-19, 4, 1, olho) + G(19, 4, 1, olho, ' scale(-1,1)') +
    `<g transform="translate(-19,-16) rotate(${b})">${L('M-10,0Q0,-5 9,0', 3.6)}</g><g transform="translate(19,-16) rotate(${-b})">${L('M-9,0Q0,-5 10,0', 3.6)}</g>` +
    L('M1,10L-3,21L3,22', 2) + (barba ? '' : BOCAS[expr] || BOCAS.neutro) + cab.frente + f.extras.map((e) => EXTRAS[e]).join('') +
    (barba && expr === 'fala' ? `<ellipse cy="37" rx="7" ry="6" fill="${I}"/>` : '') + lag;
}
const mao = (tipo) => ({
  aberta: F('M-16,60V20L-34,2C-40,-6 -30,-12 -24,-6L-14,4V-34C-14,-42 -4,-42 -4,-34V-4V-42C-4,-50 7,-50 7,-42V-4V-36C7,-44 17,-44 17,-36V2V-24C17,-32 26,-32 26,-24V24Q24,40 18,60Z', P, 3),
  aponta: F('M-80,-16H-10L38,-14C48,-13 48,1 38,1H4L8,6C14,16 8,34 -8,36H-80Z', P, 3) + L('M4,1Q-8,4 -10,10M6,14Q-6,14 -10,20M4,25Q-4,26 -10,30', 2),
  punho: F('M-22,70V26C-40,20 -40,-14 -26,-24C-8,-36 22,-34 30,-20C38,-4 34,18 22,26V70Z', P, 3) + L('M-24,-8Q-14,-2 -12,8M-8,-14Q-2,-4 0,8M10,-14Q14,-4 13,8M-28,12Q-6,20 26,10', 2.2)
})[tipo];

// ---------- Cenários. Cada um desenha em W x H.
const ondas = (y, W, c, n = 9) => Array.from({ length: n }, (_, i) => L(`M${(i * 97) % W},${y + (i * 31) % 40}q9,-5 20,0q8,4 18,0`, 2, c)).join('');
const torre = (x, y, s, acesa) => G(x, y, s, (acesa ? F('M0,-118L-260,-190V-20Z', P) + F('M0,-118L330,-176V-6Z', P) : '') + F('M-17,0L-12,-100H12L17,0Z', P, 3) + F('M-15,-38H15L16,-14H-16ZM-13,-84H13L14,-62H-14Z') + R(-12, -130, 24, 26, acesa ? P : I, 3) + (acesa ? C(0, -117, 7, P, 2.4) : '') + F('M-20,-130L0,-152L20,-130Z') + R(-17, -105, 34, 6));
const chuva = (W, H) => Array.from({ length: 34 }, (_, i) => { const x = (i * 53) % W, y = (i * 79) % H; return `M${x},${y}l-5,18`; }).join('');
const parede = (W, H) => R(0, 0, W, H, P) + R(0, 0, W, H, T1);
const CENAS = {
  abertura: (W, H) => R(0, 0, W, H, P) + R(0, 0, W, H * .68, T1) + F(`M${W * .08},40q22,-20 46,-4q26,-12 40,8z`, P, 2) + F(`M0,${H * .68}H${W}V${H}H0Z`, P, 2.4) + ondas(H * .72, W, I) + F(`M${W * .5},${H}L${W * .62},${H * .74}L${W * .76},${H * .66}H${W}V${H}Z`) + torre(W * .82, H * .68, 1, false),
  escada: (W, H) => parede(W, H) + Array.from({ length: 6 }, (_, i) => R(W * .42 + i * W * .1, H - 22 - i * 20, W, 22 + i * 20, i % 2 ? I : P, 2.4)).join(''),
  lente: (W, H) => R(0, 0, W, H) + F(`M${W * .5 - 70},${H}V60C${W * .5 - 70},-8 ${W * .5 + 70},-8 ${W * .5 + 70},60V${H}Z`, P, 3) + [34, 54, 74].map((r) => `<circle cx="${W * .5}" cy="${H * .5}" r="${r}" fill="none" stroke="${I}" stroke-width="2.6"/>`).join('') + sal(W * .5, H * .5, 13),
  sala: (W, H) => parede(W, H) + F(`M${W * .1},0H${W * .42}V${H * .56}H${W * .1}Z`, I) + L(`M${W * .26},0V${H * .56}M${W * .1},${H * .28}H${W * .42}`, 4, P),
  porta: (W, H) => parede(W, H) + R(W * .5 - 62, 14, 124, H, I) + L(`M${W * .5 - 72},${H}V6H${W * .5 + 72}V${H}`, 5),
  liso: (W, H) => R(0, 0, W, H, P), trama: (W, H) => R(0, 0, W, H, P) + R(0, 0, W, H, T2), noite: (W, H) => R(0, 0, W, H),
  prateleira: (W, H) => parede(W, H) + R(0, H * .72, W, 12) + F(`M${W * .1},${H * .72}v-62h9v-14h16v14h9v62z`, P, 3) + L(`M${W * .1 + 6},${H * .72 - 34}h22`, 3) + G(W * .66, H * .72 - 26, Math.min(1, W / 260), F('M-52,-22L26,-34L50,8L32,50L-34,56Z', P, 3) + L('M-28,26c6,-42 50,-44 46,-10c-3,18 -26,10 -17,-3M18,26h22', 4.5)),
  cais: (W, H) => R(0, 0, W, H, P) + R(0, 0, W, H * .66, T3) + R(0, H * .66, W, H) + L(chuva(W, H), 1.8, P) + F(`M0,${H * .78}H${W * .8}l18,14H0Z`, P, 3) + L(`M${W * .2},${H * .78}v14M${W * .4},${H * .78}v14M${W * .6},${H * .78}v14`, 2.4),
  feixe: (W, H) => R(0, 0, W, H) + torre(W * .8, H * .72, .95, true) + F(`M${W * .6},${H}L${W * .7},${H * .7}H${W}V${H}Z`, I, 0) + R(0, H * .72, W * .66, H, I) + F(`M20,${H * .78}H${W * .5}l-30,8H40Z`, P) + ondas(H * .8, W * .6, P, 6),
  apagado: (W, H) => R(0, 0, W, H) + ondas(H * .78, W, P, 5) + G(W * .8, H * .74, .95, L('M-17,0L-12,-100H12L17,0M-12,-104V-130H12V-104M-20,-130L0,-152L20,-130', 1.8, P)),
  barco: (W, H) => R(0, 0, W, H) + L(chuva(W, H), 1.6, P) + F(`M0,${H}V${H * .8}l40,-22l34,14l30,-34l36,30l28,-10V${H}Z`, P, 3) + F(`M0,${H}V${H * .8}l40,-22l34,14l-8,60Z`, T2) + `<g transform="translate(${W * .6},${H * .56}) rotate(-24)">` + F('M-92,-16H-6L-22,34H-74Z', P, 3) + '</g>' + `<g transform="translate(${W * .8},${H * .66}) rotate(22)">` + F('M-34,-14H50L34,30H-22Z', P, 3) + L('M10,-14V-70L-24,-22', 3, P) + '</g>',
  mesa: (W, H) => parede(W, H),
  acender: (W, H) => R(0, 0, W, H, P) + Array.from({ length: 18 }, (_, i) => { const a = i / 18 * 6.283; return `<path d="M${W / 2 + Math.cos(a) * 46},${H * .42 + Math.sin(a) * 46}L${W / 2 + Math.cos(a) * 260},${H * .42 + Math.sin(a) * 260}" stroke="${I}" stroke-width="${i % 2 ? 2 : 5}"/>`; }).join('') + C(W / 2, H * .42, 36, P, 4) + C(W / 2, H * .42, 20, P, 2.4),
  pedras: (W, H) => R(0, 0, W, H, T2) + F(`M34,60L${W},-30V${H * .8}H${W * .6}Z`, P) + torre(40, H * .82, .85, false) + C(40, H * .82 - 99, 6, P, 2) + F(`M0,${H}V${H * .8}l50,-6l24,50Z`) + R(0, H * .82, W, H) + ondas(H * .85, W, P, 8) + rochas(W * .52, H),
  rocha: (W, H) => R(0, 0, W, H, P) + R(0, 0, W, H * .5, T1) + F(`M0,${H}V${H * .62}l50,-30l70,-10l70,16l60,-14l${W - 250},34V${H}Z`, P, 3) + F(`M50,${H * .62 - 30}l70,-10l20,${H * .6}H30Z`, T2)
};
const rochas = (x, H) => F(`M${x},${H}l18,-44l36,-10l24,16l32,-22l40,14l26,46Z`, P, 3) + F(`M${x + 78},${H - 38}l32,-22l12,60h-54Z`, T2);
const sal = (x, y, n) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, r = 12 + i * 4.6, s = 7 + (i * 5) % 8; return `<g transform="translate(${x + Math.cos(a) * r},${y + Math.sin(a) * r}) rotate(${i * 37})">` + F(`M${-s},${-s * .6}L0,${-s}L${s},${-s * .5}V${s * .6}L0,${s}L${-s},${s * .5}Z`, P, 2) + L(`M0,${s}V${-s * .1}L${s},${-s * .5}M0,${-s * .1}L${-s},${-s * .6}`, 1.4) + '</g>'; }).join('');

// ---------- Objetos soltos
const OBJ = {
  dedo: (W, H) => G(W * .46, H * .52, 1.25, mao('aponta')), maos: (W, H) => G(W * .3, H * .66, 1, mao('aberta')) + G(W * .72, H * .66, 1, mao('aberta'), ' scale(-1,1)'),
  chaveMao: (W, H) => G(W * .4, H * .62, 1.3, mao('aponta')) + G(W * .62, H * .5, 1, C(0, 0, 13, P, 5) + L('M12,0H52M42,0V14M52,0V12', 6)),
  punho: (W, H) => G(W * .5, H * .52, 1.6, mao('punho')) + L(`M${W * .5 + 44},${H * .5}h28m-8,0v12`, 6),
  batente: (W, H) => R(0, 0, W, H, I) + R(W * .56, 0, 26, H, P, 4) + R(W * .56 + 26, 0, W, H, T1) + G(W * .56 + 6, H * .56, .95, F('M-34,-18C-20,-30 24,-30 26,-20C28,-12 4,-12 -2,-10H24C32,-8 30,2 22,2H-2H20C28,4 26,13 18,13H-4H12C20,15 18,24 10,24H-20C-32,22 -40,10 -34,-18Z', P, 3)),
  lenco: (W, H) => G(W * .5, H * .56, 1.5, F('M-60,-20L10,-44L62,-8L44,40L-34,46Z', P, 3) + L('M-30,24c8,-44 52,-46 48,-10c-3,18 -26,10 -17,-3M18,24h26', 5)),
  luva: (W, H) => G(W * .5, H * .5, .85, F('M-16,62V20L-34,2C-40,-6 -30,-12 -24,-6L-14,4V-34C-14,-42 -4,-42 -4,-34V-4V-42C-4,-50 7,-50 7,-42V-4V-36C7,-44 17,-44 17,-36V2V-24C17,-32 26,-32 26,-24V24L20,62Z') + L('M-16,48H20', 3, P), ' rotate(68)')
};
// ---------- Ideias que o jogador pode pedir. Entram entre o cenário e os personagens.
const IDEIAS = {
  kaiju: (W, H) => G(W * .56, H * .98, Math.min(W, H) / 210, F('M-150,0C-150,-70 -116,-120 -60,-138C10,-162 84,-128 110,-76C130,-50 140,-22 142,0Z', I, 0) + L('M-150,0C-150,-70 -116,-120 -60,-138C10,-162 84,-128 110,-76C130,-50 140,-22 142,0', 4, P) + [[-88, -124, -30, 46], [-48, -138, -14, 62], [0, -144, 2, 70], [46, -132, 18, 56], [88, -102, 36, 44]].map(([x, y, r, h]) => `<g transform="translate(${x},${y}) rotate(${r})">` + F(`M-13,10L-14,${-h * .6}L0,${-h}L14,${-h * .6}L13,10Z`, P, 3) + F(`M0,${-h}L14,${-h * .6}L13,10L0,8Z`, T1) + '</g>').join('') + C(-66, -76, 25, P) + C(-66, -76, 17, P, 2.4) + C(-70, -76, 8) + L('M-128,-32C-96,-42 -50,-30 -10,-38', 3, P) + Array.from({ length: 6 }, (_, i) => F(`M${-112 + i * 17},-36l5,12l5,-12`, P)).join('')),
  animal: (W, H) => G(W * .56, H, Math.min(W, H) / 210, F('M-70,0C-84,-60 -70,-96 -64,-104L-66,-150L-34,-122Q0,-132 34,-122L66,-150L64,-104C76,-84 84,-50 72,0Z', I) + L('M-70,0C-84,-60 -70,-96 -64,-104L-66,-150L-34,-122Q0,-132 34,-122L66,-150L64,-104C76,-84 84,-50 72,0', 4, P) + C(-26, -82, 13, P) + C(26, -82, 13, P) + R(-28, -92, 4, 20) + R(24, -92, 4, 20) + F('M-6,-60H6L0,-52Z', P) + L('M-40,-58l-44,-8M-40,-52l-44,4M40,-58l44,-8M40,-52l44,4M0,-52q-10,12 -18,4M0,-52q10,12 18,4', 2.4, P)),
  fantasma: (W, H) => G(W * .56, H * .5, Math.min(W, H) / 200, F('M-46,80C-60,-10 -50,-78 0,-80C50,-78 60,-10 46,80L30,62L16,84L0,64L-16,84L-30,62Z', P, 3) + F('M-46,80C-60,-10 -50,-78 0,-80C50,-78 60,-10 46,80L30,62L16,84L0,64L-16,84L-30,62Z', T1) + `<ellipse cx="-16" cy="-30" rx="8" ry="13" fill="${I}"/><ellipse cx="16" cy="-30" rx="8" ry="13" fill="${I}"/><ellipse cy="6" rx="8" ry="14" fill="${I}"/>`),
  maquina: (W, H) => G(W * .56, H, Math.min(W, H) / 220, R(-70, -84, 140, 90, P, 4) + R(-70, -84, 140, 90, T1) + R(-44, -156, 88, 70, P, 4) + R(-32, -136, 64, 20) + C(-14, -126, 6, P) + C(14, -126, 6, P) + L('M-22,-100H22M0,-156V-180', 4) + C(0, -184, 6) + R(-104, -78, 28, 84, P, 4) + R(76, -78, 28, 84, P, 4) + C(0, -42, 18, P, 4)),
  desastre: (W, H) => G(W * .5, H, Math.min(W, H) / 200, F('M-240,0V-40C-160,-60 -110,-170 0,-168C70,-166 86,-108 48,-98C30,-94 24,-112 38,-118C-4,-126 -24,-60 40,-34C110,-10 180,-30 240,-34V0Z', I) + L('M-240,-40C-160,-60 -110,-170 0,-168C70,-166 86,-108 48,-98C30,-94 24,-112 38,-118C-4,-126 -24,-60 40,-34C110,-10 180,-30 240,-34', 6, P) + L('M-170,-30C-110,-60 -80,-120 -30,-140M-110,-16C-70,-50 -56,-90 -20,-112', 3, P)),
  explosao: (W, H) => G(W * .56, H * .5, Math.min(W, H) / 200, F(estrela(15, 104, 58), I) + F(estrela(13, 82, 46), P, 3) + F(estrela(11, 46, 26), T3))
};
function estrela(n, a, b) { return 'M' + Array.from({ length: n * 2 }, (_, i) => { const r = (i % 2 ? b : a) * (1 + ((i * 7) % 5) / 18), g = i * Math.PI / n; return `${(Math.cos(g) * r).toFixed(1)},${(Math.sin(g) * r).toFixed(1)}`; }).join('L') + 'Z'; }

const TAM = { cheio: [320, 180], alto: [320, 260], meio: [170, 210] };
function quadro(q) {
  const [W, H] = TAM[q.t || 'cheio'];
  const gente = (q.gente || []).map(([id, x, s, expr, vira]) => G(W * x, H - 92 * s, s, pessoa(id, expr), vira ? ' scale(-1,1)' : '')).join('');
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(CENAS[q.cena] || CENAS.liso)(W, H)}${q.ideia ? IDEIAS[q.ideia](W, H) : ''}${gente}${q.obj ? OBJ[q.obj](W, H) : ''}</svg>`;
}
const retrato = (id, expr) => `<svg viewBox="-100 -92 200 200" aria-hidden="true">${pessoa(id, expr)}</svg>`;
const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + [['t1', 7, 1.05], ['t2', 7, 1.75], ['t3', 7, 2.6]].map(([i, s, r]) => `<pattern id="${i}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="${I}"/></pattern>`).join('') + '</defs></svg>';
const PECAS = { rostos: ROSTOS, olhos: OLHOS, bocas: BOCAS, cabelos: CABELOS, roupas: ROUPAS, extras: EXTRAS, cenas: CENAS, objetos: OBJ, ideias: IDEIAS };
globalThis.RP = Object.assign(globalThis.RP || {}, { arte: { quadro, retrato, pessoa, DEFS, PECAS } });
})();
