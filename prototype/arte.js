// Motor de arte: monta personagens e quadros combinando peças. Nenhuma imagem pronta.
(() => {
const I = '#1c2340', P = '#fdfcf7', M = '#8dbdb3', A = '#bfddd3', Y = '#f3d98b', RS = '#f2b8b5';
const PELE = '#fbe3d0', PELE2 = '#eab9a3';
const st = (w) => w ? ` stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : '';
const L = (d, w = 2.6, c = I, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const F = (d, c = I, w = 0, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"${st(w)}/>`;
const C = (x, y, r, c = I, w = 0, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"${st(w)}/>`;
const E = (x, y, rx, ry, c = I, w = 0, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"${st(w)}/>`;
const R = (x, y, w, h, c = I, s = 0, o = 1, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" opacity="${o}"${st(s)}/>`;
const G = (x, y, s, inner, extra = '') => `<g transform="translate(${x},${y}) scale(${s})${extra}">${inner}</g>`;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const g = (id) => `url(#${id})`;

// ---------- Peças de personagem. Centro do rosto em 0,0; queixo perto de y=55.
const ROSTOS = {
  oval: 'M-39,-12C-39,-58 39,-58 39,-12C39,12 31,30 17,44Q7,55 0,55Q-7,55 -17,44C-31,30 -39,12 -39,-12Z',
  quadrado: 'M-42,-14C-42,-58 42,-58 42,-14L40,20Q38,40 18,52Q0,60 -18,52Q-38,40 -40,20Z',
  redondo: 'M-42,-6C-42,-58 42,-58 42,-6C42,30 22,53 0,53C-22,53 -42,30 -42,-6Z',
  fino: 'M-36,-14C-36,-58 36,-58 36,-14C36,10 26,32 13,48Q6,58 0,58Q-6,58 -13,48C-26,32 -36,10 -36,-14Z'
};
// Cada olho é desenhado para o lado esquerdo do papel; k espelha, a abre ou fecha.
const olho = (iris, { w = 12, h = 11, cilio = 1 } = {}) => (k, a, miudo) => {
  const y = h * a, m = miudo ? .5 : 1;
  return G(0, 0, 1, F(`M${-w},${-y * .25}Q0,${-y * 1.25} ${w},${-y * .45}Q${w},${y * .7} ${w * .45},${y}Q${-w * .5},${y * 1.15} ${-w},${-y * .25}Z`, P) +
    E(1, y * .1, 7.2 * m, Math.min(9.5, y * .98) * m, iris) + E(1, y * .15, 3.4 * m, Math.min(5, y * .55) * m, I) +
    C(-2.2 * k, -y * .35, 2.6 * m + .4, P) + C(3 * k, y * .45, 1.3, P) +
    F(`M${-w - 4},${-y * .05}Q${-w * .5},${-y * 1.55} ${w + 1},${-y * .62}L${w},${-y * .2}Q0,${-y * 1.02} ${-w + 1},${-y * .12}Z`, I, cilio) +
    L(`M${-w * .45},${y * 1.12}Q${w * .1},${y * 1.3} ${w * .55},${y * .95}`, 1.3), k < 0 ? ' scale(-1,1)' : '');
};
const OLHOS = {
  grande: olho('#2f7d8c', { w: 13, h: 12.5, cilio: 1.2 }), redondo: olho('#4b6b4f', { w: 11, h: 10 }),
  estreito: olho('#3a4466', { w: 11, h: 6.5 }), cansado: olho('#6b5a7a', { w: 11, h: 7.5, cilio: .6 })
};
const BOCAS = {
  neutro: L('M-7,34Q0,36.5 7,34', 2.4), serio: L('M-8,36Q0,34.5 8,36', 2.6),
  sorriso: F('M-12,30Q0,34 12,30Q8,44 0,44Q-8,44 -12,30Z', '#a5455a', 2) + F('M-8,32Q0,35 8,32L7,35Q0,37 -7,35Z', P),
  triste: L('M-8,39Q0,32 8,39', 2.6), bravo: F('M-11,39Q0,27 11,39Q0,35 -11,39Z', '#7c2f45', 2.2),
  fala: F('M-7,31Q0,29 7,31Q6,43 0,43Q-6,43 -7,31Z', '#a5455a', 2), assustado: E(0, 37, 6, 8, '#7c2f45', 2),
  chorando: F('M-10,40Q0,28 10,40Q0,36 -10,40Z', '#a5455a', 2)
};
const SOBR = { neutro: 0, serio: 6, sorriso: -3, triste: -13, bravo: 17, fala: 0, assustado: -7, chorando: -16 };
const mecha = (d, c, sombra, brilho) => F(d, c, 2.6) + (sombra || '') + (brilho || '');
const CABELOS = {
  franja: (c, e, b) => ({
    tras: F('M-50,-8C-58,-76 58,-76 50,-8C56,22 60,48 50,66Q40,60 36,50L-36,50Q-40,60 -50,66C-60,48 -56,22 -50,-8Z', e, 2.6),
    frente: mecha('M-45,26C-56,-30 -44,-64 0,-64C44,-64 56,-30 45,26Q38,8 38,-8Q34,-18 29,-21Q27,-9 17,-3Q21,-16 14,-27Q6,-8 -10,-3Q-2,-15 -5,-27Q-13,-10 -27,-6Q-21,-16 -22,-23Q-32,-13 -37,-8Q-39,8 -45,26Z', c, '',
      L('M-33,-36Q-12,-52 14,-47', 5, b, .9) + L('M20,-45Q27,-42 31,-37', 4, b, .9) + L('M-4,-61Q-16,-50 -18,-38M10,-60Q20,-50 24,-30', 1.4))
  }),
  lateral: (c, e, b) => ({
    tras: F('M-50,-6C-58,-74 56,-76 50,-6C54,26 52,48 40,60Q28,52 30,40L-30,40Q-28,52 -40,60C-52,48 -54,26 -50,-6Z', e, 2.6),
    frente: mecha('M-45,30C-54,-24 -48,-62 -2,-64C40,-66 54,-34 44,30Q37,12 36,-6C26,-10 12,-22 8,-38C-4,-18 -22,-8 -36,-6Q-38,14 -45,30Z', c, '', L('M-32,-34Q-18,-50 2,-52', 5, b, .9) + L('M10,-50Q22,-34 36,-24M-12,-52Q-20,-34 -32,-20', 1.4))
  }),
  coque: (c, e, b) => ({
    tras: C(0, -64, 20, c, 2.6) + L('M-13,-72Q0,-84 14,-70M-10,-60Q2,-72 16,-60', 1.5) + F('M-45,-6C-52,-66 52,-66 45,-6L40,26L-40,26Z', e, 2.6),
    frente: mecha('M-42,8C-52,-36 -36,-58 0,-58C36,-58 52,-36 42,8Q36,-14 30,-24Q14,-40 2,-34Q-10,-40 -28,-24Q-38,-12 -42,8Z', c, '', L('M-30,-34Q-14,-48 -1,-46M30,-34Q16,-48 3,-46M-38,-18Q-30,-36 -16,-42M38,-18Q30,-36 16,-42', 1.5, b)) + L('M-42,0Q-48,18 -42,32', 1.6, c)
  }),
  curto: (c, e, b) => ({ tras: '', frente: mecha('M-42,4C-50,-30 -44,-52 -30,-52L-24,-66L-12,-58L2,-72L10,-58L28,-68L28,-52C46,-46 50,-24 42,4Q38,-12 34,-24Q24,-16 16,-30Q6,-18 -6,-30Q-14,-18 -26,-26Q-36,-14 -42,4Z', c, '', L('M-22,-46Q-6,-56 12,-50', 4, b, .8)) }),
  longo: (c, e, b) => ({
    tras: F('M-50,-8C-60,-78 60,-78 50,-8C58,40 50,80 66,130L-66,130C-50,80 -58,40 -50,-8Z', e, 2.6),
    frente: mecha('M-44,34C-54,-28 -46,-62 0,-62C46,-62 54,-28 44,34Q38,0 34,-14C22,-28 8,-36 0,-44C-8,-36 -22,-28 -34,-14Q-38,0 -44,34Z', c, '', L('M-32,-34Q-18,-50 -4,-52', 5, b, .9))
  }),
  careca: () => ({ tras: '', frente: L('M-22,-38Q-10,-47 4,-46', 3, P, .9) })
};
const corpo = (c) => F('M-78,175C-78,104 -52,72 -18,66L18,66C52,72 78,104 78,175Z', c, 3);
const ROUPAS = {
  capa: corpo(Y) + F('M34,78C62,94 74,122 76,175L44,175C50,130 46,100 34,78Z', '#dcb95c') + F('M-24,62L-40,90L-8,82L0,108L8,82L40,90L24,62Q0,82 -24,62Z', Y, 2.6) + L('M0,108V175M-44,122Q-40,150 -46,175', 2.2) + C(7, 124, 3.2) + C(7, 148, 3.2),
  casaco: corpo('#34486b') + F('M34,78C62,94 74,122 76,175L46,175Z', '#263552') + F('M-24,60Q0,84 24,60L30,78Q0,104 -30,78Z', '#c9c4b8', 2.6) + L('M0,104V175', 2.4) + rep(4, (i) => L(`M-20,${114 + i * 16}q10,6 20,0q10,6 20,0`, 1.4, P, .35)),
  xale: corpo('#6d5a7c') + F('M-70,175C-72,108 -44,72 -16,66L0,116L16,66C44,72 72,108 70,175Q34,150 0,162Q-34,150 -70,175Z', RS, 2.8) + L('M-52,140Q-30,108 -10,118M52,140Q30,108 10,118', 1.8) + rep(9, (i) => L(`M${-64 + i * 16},${166 - (i % 2) * 6}v12`, 2)) + C(0, 118, 6, Y, 2.4),
  gola: corpo(M) + F('M-20,44H20L24,80Q0,94 -24,80Z', M, 2.6) + L('M-18,54H18M-20,66H20M-44,120Q-36,150 -42,175M44,120Q36,150 42,175', 1.8)
};
const EXTRAS = {
  gorro: F('M-44,-16C-52,-80 52,-80 44,-16Z', '#3f7f74', 2.8) + L('M-18,-62Q-26,-44 -26,-24M4,-66V-24M24,-58Q30,-42 30,-24', 1.6, A, .8) + R(-47, -30, 94, 19, '#356b63', 2.8, 1, 6) + L(rep(9, (i) => `M${-38 + i * 10},-27v13`), 1.6, I, .7),
  barba: F('M-40,10C-44,44 -28,68 -12,70L0,76L12,70C28,68 44,44 40,10C34,28 22,26 10,27Q0,23 -10,27C-22,26 -34,28 -40,10Z', '#c9c4b8', 2.6) + F('M-18,30Q-8,22 0,28Q8,22 18,30Q8,37 0,33Q-8,37 -18,30Z', '#e4e0d6', 2) + L('M-26,44q6,12 12,16M26,44q-6,12 -12,16M0,52v14', 1.4, I, .6),
  oculos: `<g fill="${A}" fill-opacity=".22" stroke="${I}" stroke-width="2.4"><circle cx="-18" cy="6" r="16"/><circle cx="18" cy="6" r="16"/></g>` + L('M-3,3Q0,0 3,3M-34,4L-41,1M34,4L41,1', 2.4) + L('M-27,-2l7,-5M9,-2l7,-5', 2, P),
  rugas: L('M-31,19Q-28,27 -22,30M31,19Q28,27 22,30M-12,-27Q0,-31 12,-27M-34,6l-5,3M34,6l5,3M-13,36l-4,6M13,36l4,6', 1.5, '#a76f62'),
  sardas: rep(3, (i) => C(-27 + i * 5, 21 + (i % 2) * 3, 1.2, '#b9745f') + C(17 + i * 5, 21 + (i % 2) * 3, 1.2, '#b9745f')),
  brinco: C(-41, 20, 3.4, Y, 1.8) + C(41, 20, 3.4, Y, 1.8)
};
const FICHAS = {
  shiho: { rosto: 'oval', olho: 'grande', cabelo: 'franja', cor: ['#2b3560', '#1f2749', '#6f83c4'], roupa: 'capa', extras: [] },
  tetsu: { rosto: 'quadrado', olho: 'estreito', cabelo: 'careca', cor: ['#c9c4b8', '#a9a397', P], roupa: 'casaco', extras: ['barba', 'gorro'] },
  oku: { rosto: 'fino', olho: 'cansado', cabelo: 'coque', cor: ['#8d86a3', '#706a87', '#d4cfe2'], roupa: 'xale', extras: ['rugas', 'brinco'] },
  ibuki: { rosto: 'redondo', olho: 'redondo', cabelo: 'lateral', cor: ['#5a3a33', '#432b27', '#b98471'], roupa: 'gola', extras: ['sardas', 'oculos'] }
};
const PANO = { capa: Y, casaco: '#34486b', xale: '#6d5a7c', gola: M };
// Braço e mão por cima do corpo, para a figura não ficar sempre parada.
const braco = (d, pano) => L(d, 31) + L(d, 26, pano);
const GESTOS = {
  peito: (c) => braco('M58,172Q62,128 14,116', c) + membros([['M14,114L2,110', 24], ['M8,104L-12,100', 9], ['M6,114L-16,113', 9], ['M8,123L-12,126', 9]]),
  queixo: (c) => braco('M62,175Q58,128 30,92', c) + membros([['M30,90L20,72', 22], ['M20,72L6,62', 9], ['M26,70L22,54', 9]]),
  aponta: (c) => braco('M-52,150Q-82,104 -60,66', c) + membros([['M-60,66L-65,54', 24], ['M-67,52L-78,18', 10]]),
  boca: (c) => braco('M60,175Q64,100 24,62', c) + membros([['M22,58L8,48', 22], ['M10,46L-12,40', 9], ['M14,56L-8,54', 9]]),
  erguida: (c) => braco('M58,150Q88,120 70,70', c) + membros([['M70,66L70,48', 24], ['M62,46L56,20', 9], ['M70,42L70,12', 9], ['M78,46L84,22', 9]])
};
const tronco = (f) => corpo(PANO[f.roupa]) + L('M-46,120Q-38,148 -44,175M46,120Q38,148 44,175', 1.8);
const pescoco = F('M-13,36L-14,66Q0,80 14,66L13,36Z', PELE, 2.6);
function deCostas(f, cab) {
  const [c] = f.cor, careca = f.cabelo === 'careca';
  return tronco(f) + pescoco + E(-40, 7, 7, 11, PELE, 2.4) + E(40, 7, 7, 11, PELE, 2.4) +
    F('M-42,-6C-46,-68 46,-68 42,-6C44,28 28,48 0,50C-28,48 -44,28 -42,-6Z', c, 2.8) +
    (f.cabelo === 'coque' ? C(0, -54, 22, c, 2.6) + L('M-14,-62Q0,-74 15,-60M-10,-48Q4,-62 18,-48', 1.5) : careca || f.cabelo === 'curto' ? '' : cab.tras + L('M-14,-52Q-24,-10 -20,44M16,-50Q26,-6 20,46', 1.6)) +
    // Careca de costas ganha o cabelo curto em volta, senão parece um rosto sem feições.
    (careca ? L('M-28,-8q-2,20 4,36M-12,-6q-2,24 2,44M4,-6q0,24 -2,46M20,-8q2,22 -3,40M34,-10q1,14 -4,26', 1.6, I, .5) : '') +
    (f.extras.includes('gorro') ? EXTRAS.gorro : '');
}
// Perfil olhando para a direita do papel; para a esquerda, o quadro espelha.
function dePerfil(f, cab, expr) {
  const [c, e] = f.cor, careca = f.cabelo === 'careca', barba = f.extras.includes('barba'), bravo = expr === 'bravo', triste = expr === 'triste' || expr === 'chorando';
  const atras = f.cabelo === 'longo' ? F('M-30,-40C-64,-10 -48,60 -66,120L-6,120C-20,70 0,20 -10,-20Z', e, 2.6) : f.cabelo === 'franja' || f.cabelo === 'lateral' ? F('M-28,-40C-62,-24 -58,44 -48,66Q-20,60 -8,38L0,-20Z', e, 2.6) : f.cabelo === 'coque' ? C(-40, -38, 20, c, 2.6) : '';
  return atras + tronco(f) + pescoco +
    F('M-32,-18C-34,-58 30,-62 36,-24L36,-6L50,15Q48,21 37,21L37,31Q34,36 37,40C36,52 22,57 8,54C-18,49 -32,22 -32,-18Z', PELE, 2.8) +
    E(-6, 8, 7, 11, PELE, 2.4) + E(24, 24, 7, 4, '#ee8f8a', 0, .45) +
    (expr === 'sorriso' ? L('M17,7Q24,-1 31,7', 3.2) : expr === 'chorando' ? L('M17,3Q24,11 31,3', 3.2) : F('M18,0Q26,-6 33,1Q30,10 22,9Q18,6 18,0Z', P, 1.6) + E(28, 2, 3.6, expr === 'assustado' ? 3 : 5, I) + L('M16,-1Q25,-9 35,0', 3)) +
    L(bravo ? 'M14,-17L34,-7' : triste ? 'M14,-9L32,-16' : 'M15,-13Q24,-18 34,-13', 3) +
    (expr === 'fala' || expr === 'assustado' ? F('M37,32L25,35L36,43Z', '#7c2f45', 1.8) : L(expr === 'sorriso' ? 'M37,33Q30,39 23,32' : triste ? 'M37,36Q30,33 24,39' : 'M37,35L25,36', 2.4)) +
    (barba ? F('M-6,26C-2,52 14,70 34,62Q44,52 40,40L30,36Q16,44 6,34Z', '#c9c4b8', 2.6) + L('M32,33Q24,30 16,36', 4, '#e4e0d6') : '') +
    (careca ? '' : F('M-36,8C-50,-42 -24,-68 6,-65C32,-62 46,-44 42,-18C28,-28 14,-26 4,-38C0,-22 -12,-16 -10,-2C-12,18 -22,30 -34,30Z', c, 2.6) + L('M-24,-40Q-8,-58 16,-54', 4, f.cor[2], .8)) +
    (f.extras.includes('gorro') ? EXTRAS.gorro : '') + (f.extras.includes('rugas') ? L('M20,16Q26,20 33,16M18,-28Q26,-31 34,-27', 1.5, '#a76f62') : '') +
    (f.extras.includes('brinco') ? C(-6, 22, 3.4, Y, 1.8) : '') + (expr === 'chorando' ? F('M28,12C26,22 20,32 26,38C34,40 36,30 32,24Z', '#9fd4e6', 1.6) : '');
}
// ---------- Variedade. combinar() é só a conta; as peças são de cada autor.
// eixos: listas de peças; fica quem difere das anteriores em pelo menos 'min' eixos. Sempre o mesmo resultado.
function combinar(semente, eixos, quantos, vale = () => true, min = 2) {
  let h = 0; for (const ch of semente) h = (h * 131 + ch.charCodeAt(0)) >>> 0;
  const um = (l) => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return l[(h >>> 16) % l.length]; };
  const feitos = [], vistas = new Set(), todas = eixos.reduce((n, l) => n * l.length, 1);
  // Combinação já sorteada não entra depois (as aceitas só crescem): não se confere de novo, e esgotadas todas, para.
  // Sem isso a abertura do jogo gastava a maior parte do tempo repetindo a mesma conta.
  for (let t = 0; feitos.length < quantos && vistas.size < todas && t < quantos * 400; t++) {
    const v = eixos.map(um), chave = v.join();
    if (vistas.has(chave)) continue;
    vistas.add(chave);
    if (!vale(v) || feitos.some((f) => f.filter((x, i) => x !== v[i]).length < min)) continue;
    feitos.push(v);
  }
  return feitos;
}

// Rostos da Natsume: olho (abertura ou traço), sobrancelha (giro e altura), boca, efeito e inclinação da cabeça.
const risco = (d, w = 3) => L(d, w);
const OLHOS_N = {
  aberto: 1, atento: 1.14, arregalado: 1.3, manso: .86, pesado: .68, fenda: .5, fino: .36,
  riso: () => F('M-14,5Q0,-13 14,5Q0,-4 -14,5Z', I, 1.6), choro: () => F('M-14,-1Q0,13 14,-1Q0,6 -14,-1Z', I, 1.6),
  fechado: () => L('M-13,2Q0,8 13,2', 3.4), linha: () => L('M-12,2H12', 3.4), aperto: (k) => L(`M${-11 * k},-7L${9 * k},1L${-11 * k},8`, 3.4)
};
const bocaN = (d, c = '#a5455a') => F(d, c, 2);
const BOCAS_N = {
  ...BOCAS, linha: risco('M-9,36H9', 2.6), leve: risco('M-8,34Q0,39 9,33'), torta: risco('M-9,37Q-1,33 9,35'), muxoxo: risco('M-9,39Q0,31 10,37'), onda: risco('M-10,37q5,-5 10,0q5,5 10,0', 2.4),
  bico: E(0, 37, 3.5, 4, '#a5455a', 2), o: E(0, 38, 6.5, 8, '#7c2f45', 2), grito: bocaN('M-13,29Q0,25 13,29Q11,52 0,52Q-11,52 -13,29Z', '#7c2f45') + F('M-10,30Q0,27 10,30L9,34Q0,32 -9,34Z', P),
  dentes: F('M-12,31Q0,28 12,31L10,41Q0,44 -10,41Z', P, 2) + L('M-11,36H11M-4,30V42M4,30V42', 1.4), rindo: bocaN('M-14,28Q0,33 14,28Q12,50 0,50Q-12,50 -14,28Z') + E(0, 45, 6, 3.5, '#ee8f8a'),
  canto: risco('M-8,37Q3,39 12,30'), choramingo: bocaN('M-11,42Q0,26 11,42Q0,34 -11,42Z'), suspiro: bocaN('M-6,33Q0,30 6,33Q4,42 0,42Q-4,42 -6,33Z'),
  mordida: risco('M-9,34Q0,37 9,34') + F('M-4,35h8l-2,5h-4Z', P, 1.4), aberta: bocaN('M-9,31Q0,30 9,31Q7,46 0,46Q-7,46 -9,31Z', '#7c2f45'), presa: risco('M-10,35Q0,40 11,33') + F('M5,36l3,6l3,-7Z', P, 1.2)
};
const EFEITOS_N = {
  lagrima: G(19, 0, 1, F('M-7,9C-6,22 -13,36 -7,42C0,48 7,40 3,30C0,22 2,14 5,9Z', '#9fd4e6', 1.6) + C(-4, 36, 2, P)),
  rios: rep(2, (i) => G(i ? 19 : -19, 0, 1, F('M-7,9C-6,22 -13,36 -7,42C0,48 7,40 3,30C0,22 2,14 5,9Z', '#9fd4e6', 1.6) + C(-4, 36, 2, P), i ? ' scale(-1,1)' : '')),
  suor: F('M38,-28Q48,-10 40,-6Q30,-9 38,-28Z', '#9fd4e6', 1.8), suores: F('M38,-28Q48,-10 40,-6Q30,-9 38,-28ZM-40,-34Q-32,-20 -39,-17Q-47,-20 -40,-34Z', '#9fd4e6', 1.8),
  rubor: E(-25, 23, 11, 6, '#e2606a', 0, .55) + E(25, 23, 11, 6, '#e2606a', 0, .55) + L('M-30,26l5,-7M-23,26l5,-7M19,26l5,-7M26,26l5,-7', 1.4, '#a5455a'),
  sombra: L('M-22,-27v12M-13,-29v13M-4,-30v12M5,-30v13M14,-29v12M23,-27v11', 1.6, '#4a5f9a', .7), gelo: L('M-24,-26v18M-16,-28v22M-8,-29v17M26,-26v18M18,-28v20', 2, '#4a5f9a'),
  veia: L('M27,-38l8,6M35,-40l-2,10M42,-32l-10,1', 2.6, '#a5455a'), tremor: L('M-48,-6q-6,7 0,14q-6,7 0,14M48,-6q6,7 0,14q6,7 0,14', 2.2),
  susto: L('M-46,-34l-9,-7M-49,-18l-11,-2M46,-34l9,-7M49,-18l11,-2', 2.4), brilho: F('M36,-30l3,8l8,3l-8,3l-3,8l-3,-8l-8,-3l8,-3Z', P, 1.6),
  ar: F('M30,44q-1,-8 8,-7q5,-7 12,-1q10,-1 8,8q5,9 -6,10q-5,6 -12,1q-10,2 -10,-11Z', P, 1.8)
};
// família: base (a cara de sempre, usada de perfil) | giros | alturas | olhos | bocas | efeitos | inclinações
const FAMILIAS_N = {
  neutro: 'neutro|0 3 -3|0 -2 2|aberto manso atento|neutro linha leve bico|- |0 4 -4', serio: 'serio|6 9 4|0 2 -1|manso pesado aberto fenda|serio linha torta mordida|- sombra|0 5 -5 2',
  alegria: 'sorriso|-3 -6 0|-2 -5 0|riso aberto atento manso|sorriso leve canto presa|- rubor brilho|0 7 -7', riso: 'sorriso|-6 -10 -2|-5 -7|riso aperto fechado|rindo sorriso presa|- rubor lagrima|-9 9 -5 0',
  tristeza: 'triste|-13 -17 -9|0 2 -2|manso pesado fechado aberto|triste muxoxo linha onda|- lagrima gelo sombra|7 -7 11 0', choro: 'chorando|-16 -19 -11|-2 0|choro aperto fino fechado|chorando choramingo grito onda|rios lagrima|8 -8 0',
  raiva: 'bravo|17 21 13|1 3 -1|fenda pesado aberto fino|bravo dentes muxoxo serio|- veia sombra|0 5 -5', furia: 'bravo|22 26 18|3 1|fenda arregalado fino|grito dentes bravo|veia sombra|0 -6 8',
  medo: 'assustado|-9 -13 -6|-4 -6 -2|arregalado atento aberto|onda o assustado mordida|suor suores gelo tremor|0 -6 6', susto: 'assustado|-5 -8 0|-7 -9|arregalado atento|o assustado aberta grito|susto suor -|-8 0 6',
  fala: 'fala|0 6 -6|0 -3|aberto atento manso fenda|fala aberta o suspiro|- brilho suor|0 5 -5 8', duvida: 'neutro|-12 12 0|-6 3 0|manso atento pesado linha|torta bico muxoxo onda|- suor|10 -10 6',
  cansaco: 'triste|-6 -10 0|1 3|pesado fino linha fechado|suspiro aberta linha o|suor ar gelo -|11 -11 6', vergonha: 'triste|-10 -13 -4|-1 2|fechado manso fino aperto|onda mordida bico linha|rubor suores|9 -9 13',
  determinacao: 'bravo|12 15 9|0 -2|aberto atento fenda|serio leve canto dentes|- brilho suor|0 4 -4 -8', desprezo: 'serio|8 4 12|-4 2 0|pesado fino fenda|torta canto muxoxo|- sombra|-10 10 -6',
  alivio: 'sorriso|-10 -13 -6|-2 0|fechado riso manso|leve suspiro sorriso|ar rubor -|-6 6 0', choque: 'assustado|-2 -7 4|-9 -11|arregalado linha|grito o aberta|gelo susto sombra|0 -5 5'
};
const EXP_N = {};
for (const [fam, linha] of Object.entries(FAMILIAS_N)) {
  const [base, S, A, O, B, X, T] = linha.split('|').map((c) => c.trim().split(' '));
  combinar('n' + fam, [S, A, O, B, X, T], 30, undefined, 2).forEach(([s, sy, o, b, fx, t], i) => { EXP_N[`${fam}.${i + 1}`] = { base: base[0], s: Number(s), sy: Number(sy), o, b, fx, t: Number(t) }; });
}

// Gestos: cada braço em um lugar, um formato de mão, e o busto pende para um lado.
// [cotovelo x, y, mão x, y, giro da mão] do lado direito do papel; o esquerdo é o espelho.
const LUGARES = {
  nada: null, peito: [62, 150, 16, 116, -70], coracao: [58, 158, 8, 134, -80], queixo: [56, 140, 24, 74, -30], boca: [62, 118, 16, 52, -50], rosto: [70, 108, 44, 40, -10], nuca: [96, 66, 56, -6, -40], testa: [88, 60, 34, -34, -70],
  erguida: [90, 136, 72, 66, 0], acena: [96, 122, 90, 48, 25], aponta: [66, 150, 98, 92, 55], oferece: [72, 160, 92, 126, 80], frente: [60, 162, 44, 120, 10], junta: [58, 164, 10, 142, -60], cintura: [96, 144, 62, 164, -110],
  ombro: [44, 150, -30, 96, -55], cruzado: [68, 158, -26, 138, -85]
};
const MAOS_N = {
  aberta: [['M-10,-4L-14,-22', 9], ['M-3,-6L-3,-28', 9], ['M4,-6L8,-27', 9], ['M10,-2L18,-18', 9], ['M-8,6L-18,-4', 9], ['M-3,4L3,4', 22]],
  punho: [['M-4,0L4,0', 28], ['M-9,-10L-8,-4', 10], ['M-1,-12L0,-4', 10], ['M7,-11L8,-4', 10], ['M-12,4L2,8', 9]],
  aponta: [['M-3,3L3,3', 22], ['M2,-6L6,-30', 9], ['M10,-2L11,-8', 9], ['M-9,0L-12,-8', 9]],
  relaxada: [['M0,2L2,-6', 22], ['M-6,-6L-12,-18', 9], ['M1,-8L-1,-21', 9], ['M8,-7L12,-17', 9]],
  pinca: [['M-2,4L4,2', 20], ['M-4,-4L-4,-20', 9], ['M6,0L10,-16', 9]],
  paz: [['M-2,4L2,4', 22], ['M-4,-6L-12,-30', 9], ['M3,-6L8,-30', 9], ['M10,0L11,-6', 9]]
};
const bracoN = ([ex, ey, mx, my, giro], forma, pano, k) => `<g transform="scale(${k},1)">` + braco(`M${ex > 80 ? 56 : 58},178Q${ex},${ey} ${mx},${my}`, pano) + `<g transform="translate(${mx},${my}) rotate(${giro})">${membros(MAOS_N[forma])}</g></g>`;
const GESTOS_N = {};
const NOMES_LUGAR = Object.keys(LUGARES), FORMAS = Object.keys(MAOS_N);
combinar('gestos', [NOMES_LUGAR, FORMAS, NOMES_LUGAR, FORMAS, [0, 4, -4, 7, -7]], 520,
  ([a, fa, b, fb]) => (a !== 'nada' || b !== 'nada') && a !== b && !(a === 'nada' && fa !== 'aberta') && !(b === 'nada' && fb !== 'aberta') && !(['cruzado', 'ombro'].includes(a) && ['cruzado', 'ombro', 'coracao', 'junta'].includes(b)), 2)
  .forEach(([a, fa, b, fb, t], i) => { GESTOS_N[`g.${i + 1}`] = { d: [a, fa], e: [b, fb], t }; });
// Em cada quadro a mesma cara pedida vira uma variação da família, com um gesto que combina.
const ATUA = {
  neutro: ['neutro', 'nada peito cintura'], serio: ['serio', 'nada cintura cruzado peito'], triste: ['tristeza', 'nada coracao junta'], sorriso: ['alegria', 'nada frente oferece peito'],
  bravo: ['raiva', 'nada cintura aponta frente'], assustado: ['medo', 'boca coracao peito rosto'], chorando: ['choro', 'rosto coracao junta'], fala: ['fala', 'nada frente oferece peito']
};
function atuar(q, [id, x, s, expr = 'neutro', vira, vista, gesto]) {
  const [fam, lugares] = ATUA[expr] || ATUA.neutro, l = lugares.split(' ');
  let h = 7; for (const ch of `${q.alt}${typeof id === 'string' ? id : 'x'}${expr}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const rostos = Object.keys(EXP_N).filter((k) => k.startsWith(fam + '.'));
  // Um dedo lê como apontar (há um autor que nunca aponta) e dois dedos lêem como “paz e amor” no meio do choro: ficam fora do sorteio.
  const aponta = ([lugar, forma]) => lugar !== 'nada' && ['aponta', 'paz', 'pinca'].includes(forma);
  const gestos = Object.keys(GESTOS_N).filter((k) => l.includes(GESTOS_N[k].d[0]) && l.includes(GESTOS_N[k].e[0]) && !aponta(GESTOS_N[k].d) && !aponta(GESTOS_N[k].e));
  return [id, x, s, rostos[h % rostos.length], vira, vista, gesto || (vista === 'costas' || !gestos.length ? undefined : gestos[(h >>> 5) % gestos.length])];
}
function pessoa(id, expr = 'neutro', vista, gesto) {
  const v = EXP_N[expr], g = GESTOS_N[gesto];
  if (v) expr = v.base;
  const f = typeof id === 'string' ? FICHAS[id] : id, cab = CABELOS[f.cabelo](...f.cor), b = SOBR[expr] || 0;
  const pano = PANO[f.roupa];
  const mao = g ? [['e', -1], ['d', 1]].map(([l, k]) => LUGARES[g[l][0]] ? bracoN(LUGARES[g[l][0]], g[l][1], pano, k) : '').join('') : GESTOS[gesto] ? GESTOS[gesto](pano) : '';
  if (vista === 'costas') return deCostas(f, cab) + mao;
  if (vista === 'perfil') return dePerfil(f, cab, expr) + mao;
  const a = expr === 'assustado' ? 1.18 : expr === 'bravo' ? .72 : expr === 'triste' ? .82 : expr === 'serio' ? .86 : 1;
  const barba = f.extras.includes('barba'), miudo = expr === 'assustado';
  const um = (k) => v ? (typeof OLHOS_N[v.o] === 'number' ? OLHOS[f.olho](k, OLHOS_N[v.o], v.o === 'arregalado') : OLHOS_N[v.o](k)) : expr === 'sorriso' || expr === 'chorando'
    ? (expr === 'sorriso' ? F('M-14,5Q0,-13 14,5Q0,-4 -14,5Z', I, 1.6) : F('M-14,-1Q0,13 14,-1Q0,6 -14,-1Z', I, 1.6))
    : OLHOS[f.olho](k, a, miudo);
  const lagrima = !v && expr === 'chorando' ? rep(2, (i) => G(i ? 19 : -19, 0, 1, F('M-7,9C-6,22 -13,36 -7,42C0,48 7,40 3,30C0,22 2,14 5,9Z', '#9fd4e6', 1.6) + C(-4, 36, 2, P), i ? ' scale(-1,1)' : '')) : '';
  const sobr = (k) => `<g transform="translate(${18 * k},${-15 + (v ? v.sy : 0)}) rotate(${-(v ? v.s : b) * k}) scale(${-k},1)">${F('M-12,1Q-1,-6 11,-1L11,1Q-1,-2 -12,1Z', I, 1.4)}</g>`;
  const gira = (x) => v?.t ? `<g transform="rotate(${v.t} 0 55)">${x}</g>` : x;
  const figura = gira(cab.tras) + ROUPAS[f.roupa] + F('M-13,36L-14,66Q0,80 14,66L13,36Z', PELE, 2.6) + F('M-13,42Q0,62 13,42L13.5,55Q0,70 -13.5,55Z', PELE2) +
    gira(E(-40, 7, 7, 11, PELE, 2.4) + E(40, 7, 7, 11, PELE, 2.4) + F(ROSTOS[f.rosto], PELE, 2.8) +
    F('M38,-10C39,16 28,34 12,49C24,30 33,14 32,-8Z', PELE2, 0, .85) + F('M-36,-22Q0,-38 36,-22L35,-10Q0,-28 -35,-10Z', PELE2, 0, .6) +
    E(-25, 23, 9, 4.5, '#ee8f8a', 0, .4) + E(25, 23, 9, 4.5, '#ee8f8a', 0, .4) +
    (vista === 'tres' ? '<g transform="translate(8,0)">' : '<g>') + `<g transform="translate(-18,6)">${um(1)}</g><g transform="translate(18,6)">${um(-1)}</g>` +
    L('M2,17Q-1,23 -2,24L2,25', 1.7, '#a76f62') + (barba ? (v && ['grito', 'o', 'aberta', 'rindo'].includes(v.b) ? E(0, 41, 7, 7, '#7c2f45', 2) : '') : v ? BOCAS_N[v.b] : BOCAS[expr] || BOCAS.neutro) + '</g>' + cab.frente + (vista === 'tres' ? '<g transform="translate(8,0)">' : '<g>') + sobr(-1) + sobr(1) + '</g>' +
    f.extras.map((e) => EXTRAS[e]).join('') + (barba && (expr === 'fala' || expr === 'assustado') ? E(0, 41, 7, 6, '#7c2f45', 2) : '') + lagrima + (v ? EFEITOS_N[v.fx] || '' : '') +
    (!v && expr === 'bravo' ? L('M27,-38l8,6M35,-40l-2,10M42,-32l-10,1', 2.6, '#a5455a') : '') + (!v && expr === 'assustado' ? L('M-46,-34l-9,-7M-49,-18l-11,-2M46,-34l9,-7M49,-18l11,-2', 2.4) : '') ) + mao;
  return g?.t ? `<g transform="rotate(${g.t} 0 175)">${figura}</g>` : figura;
}
// Mão: desenha o contorno de todos os dedos e depois o preenchimento por cima.
const membros = (tracos) => tracos.map(([d, w]) => L(d, w + 5, I)).join('') + tracos.map(([d, w]) => L(d, w, PELE)).join('');
const manga = (d, c) => F(d, c, 2.8);
const mao = {
  aberta: () => manga('M-24,60L-30,120H30L22,60Z', '#34486b') + membros([['M-14,20L-28,-6', 11], ['M-10,16L-13,-34', 11], ['M1,14L1,-42', 11], ['M12,16L15,-35', 11], ['M19,24L27,-18', 10], ['M-4,30L6,30', 34], ['M-2,40L0,62', 30]]) + L('M-10,28Q2,40 16,30', 1.6, '#a76f62'),
  aponta: (c = Y) => manga('M-150,-22L-52,-18L-50,30L-150,40Z', c) + membros([['M-52,6L-20,6', 36], ['M-22,-4L40,-8', 12], ['M-18,10L4,13', 11], ['M-20,21L0,25', 10], ['M-28,-6L-4,-20', 12]]),
  punho: () => manga('M-30,40L-34,110H30L28,40Z', Y) + membros([['M-4,10L2,10', 52], ['M-4,30L0,52', 34], ['M-22,-12L-20,8', 13], ['M-7,-16L-5,8', 13], ['M8,-16L10,8', 13], ['M22,-11L22,8', 12], ['M-28,14L2,20', 13]])
};

// ---------- Cenários. Cada um desenha em W x H.
// Espalhamento fixo, mas sem fileiras: com passo linear as estrelas saíam em linhas pontilhadas.
const acaso = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
const estrelas = (W, H, n = 26) => rep(n, (i) => C(Math.round(4 + acaso(i) * (W - 8)), Math.round(3 + acaso(i + 71) * H * .58), i % 5 ? .9 : 1.8, P, 0, .8));
const nuvem = (x, y, s, c = P, o = 1) => G(x, y, s, F('M-44,10Q-52,-6 -30,-8Q-26,-26 -4,-20Q12,-34 26,-16Q50,-18 46,2Q58,12 40,12Z', c, 0, o));
const gaivota = (x, y, s) => G(x, y, s, L('M-12,0Q-6,-7 0,0Q6,-7 12,0', 2.2));
const ondas = (y, H, W, c, n = 16, o = .8) => rep(n, (i) => L(`M${(i * 97) % W - 10},${y + (i * 29) % Math.max(20, H - y - 8) + 6}q9,-5 18,0q9,4 18,0`, 1.8, c, o));
const mar = (y, W, H, c1 = '#4f9a93', c2 = '#2d6b73') => R(0, y, W, H - y, c1) + R(0, y + (H - y) * .5, W, (H - y) * .5, c2) + L(`M0,${y}H${W}`, 2.4) + ondas(y, H, W, P);
const rocha = (x, y, s, c = '#7d7f98') => G(x, y, s, F('M-70,40L-56,-4L-24,-22L2,-10L26,-30L58,-6L74,40Z', c, 2.8) + F('M26,-30L58,-6L74,40L34,40L14,4Z', '#5a5c78') + L('M-24,-22L-12,8L-28,40M2,-10L-12,8', 1.8));
const torre = (x, y, s, acesa) => G(x, y, s, F('M-22,0L-14,-104H14L22,0Z', P, 3) + F('M6,-104H14L22,0H10Z', '#c9d6de') + F('M-20,-26H20L18.5,-48H-18.5ZM-17,-70H17L15.5,-92H-15.5Z', '#34486b') + R(-20, -112, 40, 9, I) + R(-13, -136, 26, 24, acesa ? Y : '#34486b', 3) + L('M-4,-136V-112M5,-136V-112', 1.8) + F('M-20,-136Q0,-164 20,-136Z', I) + L('M0,-158v-12', 3) + R(-5, -16, 10, 16, I, 0, 1, 4) + (acesa ? C(0, -124, 26, Y, 0, .35) : ''));
const pedraria = (W, H, c = '#e6dcc9') => R(0, 0, W, H, c) + rep(Math.ceil(H / 26), (j) => rep(Math.ceil(W / 58) + 1, (i) => R(i * 58 - (j % 2) * 29, j * 26, 58, 26, 'none', 0, 1) + L(`M${i * 58 - (j % 2) * 29},${j * 26}v26h58`, 1.2, I, .28)));
const janela = (x, y, w, h, ceu = g('gNoite'), molhada) => R(x - 6, y - 6, w + 12, h + 12, '#8a6a52', 2.8, 1, 4) + R(x, y, w, h, ceu, 2) + (molhada ? vidroMolhado(x, y, w, h) : C(x + w * .72, y + h * .25, h * .09, Y) + rep(6, (i) => C(Math.round(x + 4 + acaso(i + 7) * (w - 8)), Math.round(y + 4 + acaso(i + 31) * (h - 8)), 1.1, P))) + L(`M${x + w / 2},${y}v${h}M${x},${y + h / 2}h${w}`, 4, '#8a6a52');
const vinheta = (W, H, o = .28) => R(0, 0, W, H, g('gVinheta'), 0, o);
const chuva = (W, H) => L(rep(46, (i) => `M${(i * 53) % (W + 30)},${(i * 71) % H}l-7,22`), 2.3, P, .75);
// Chuva vista pela janela: céu cinza, sem lua, e riscos grossos só dentro do vidro.
const vidroMolhado = (x, y, w, h) => L(rep(Math.round(w * h / 260), (i) => `M${Math.round(x + 9 + (i * 29) % Math.max(1, w - 12))},${Math.round(y + 3 + (i * 47) % Math.max(1, h - 20))}l-6,15`), 2.4, P, .9);
const sal = (x, y, n) => rep(n, (i) => { const a = i * 2.4, r = 10 + i * 4.8, s = 6 + (i * 5) % 7; return `<g transform="translate(${x + Math.cos(a) * r},${y + Math.sin(a) * r}) rotate(${i * 37})">` + F(`M${-s},${-s * .5}L0,${-s}L${s},${-s * .5}V${s * .6}L0,${s}L${-s},${s * .5}Z`, P, 1.8) + F(`M0,${-s * .05}L${s},${-s * .5}V${s * .6}L0,${s}Z`, '#cfe0ea') + '</g>'; });
// A moldura só aparece na lembrança (q.moldura): no presente fica só o tom azulado, para não confundir com a regra.
let MOLDURA = false;
const memoria = (W, H) => R(0, 0, W, H, '#3d5a8a', 0, .28) + rep(MOLDURA ? 2 : 0, (i) => R(5 + i * 4, 5 + i * 4, W - 10 - i * 8, H - 10 - i * 8, 'none', 0, 1) + `<rect x="${5 + i * 4}" y="${5 + i * 4}" width="${W - 10 - i * 8}" height="${H - 10 - i * 8}" rx="14" fill="none" stroke="${P}" stroke-width="${2 - i}" opacity=".7"/>`);
const CENAS = {
  abertura: (W, H) => R(0, 0, W, H, g('gDia')) + C(W * .24, H * .34, 26, P, 0, .9) + nuvem(W * .18, H * .2, .9) + nuvem(W * .52, H * .34, .6, P, .85) + gaivota(W * .42, H * .16, 1) + gaivota(W * .5, H * .22, .7) + mar(H * .62, W, H) + rocha(W * .84, H * .82, 1.25) + torre(W * .8, H * .73, 1.02, false) + rocha(W * .99, H * .9, .8) + rocha(W * .62, H * .94, .55) + L(`M${W * .5},${H * .9}q14,-8 28,0q12,-7 24,0`, 3, P),
  // A escada é da noite do farol: a janelinha mostra lua, e a luz que entra é fraca.
  escada: (W, H) => pedraria(W, H) + janela(W * .76, H * .12, 40, 52) + F(`M${W * .79},${H * .4}L${W * .5},${H}H${W * .7}L${W * .9},${H * .4}Z`, '#9bb7d6', 0, .28) + rep(7, (i) => R(W * .38 + i * W * .095, H - 20 - i * 21, W, 9, '#b08a68', 2.4) + R(W * .38 + i * W * .095 + 3, H - 11 - i * 21, W, 13, '#7a5c48', 2)) + L(`M${W * .34},${H - 46}L${W + 10},${H - 200}`, 7) + L(rep(6, (i) => `M${W * .42 + i * W * .11},${H - 20 - i * 24}v-34`), 3) + vinheta(W, H),
  lente: (W, H) => R(0, 0, W, H, g('gNoite')) + estrelas(W, H, 30) + G(W * .5, H * .54, H / 190, E(0, 0, 70, 92, g('gVidro'), 3.4) + rep(9, (i) => L(`M-${Math.sqrt(1 - ((i - 4) / 5) ** 2) * 70},${(i - 4) * 18}Q0,${(i - 4) * 18 + 8} ${Math.sqrt(1 - ((i - 4) / 5) ** 2) * 70},${(i - 4) * 18}`, 1.8, I, .55)) + [44, 24].map((r) => E(0, 0, r, r * 1.2, 'none', 2.2)).join('') + L('M-46,-52Q-62,-20 -56,20', 7, P, .8) + R(-84, 86, 168, 20, '#b7904a', 3, 1, 4) + R(-84, -106, 168, 18, '#b7904a', 3, 1, 4) + L('M-76,-88V86M76,-88V86', 6, '#8a6a36') + sal(0, 6, 15)),
  sala: (W, H) => pedraria(W, H) + janela(W * .11, H * .14, W * .24, H * .48) + F(`M${W * .11},${H * .62}L0,${H}H${W * .42}L${W * .35},${H * .62}Z`, '#9bb7d6', 0, .25) + R(0, H * .84, W, H * .16, '#8a6a52', 2.6) + vinheta(W, H),
  salaDia: (W, H) => { const x = W * .07, y = H * .07, w = W * .42, h = H * .62, sx = x + w * .5, sy = y + h * .42, r = h * .2; return pedraria(W, H, '#ffe7a8') + R(x - 7, y - 7, w + 14, h + 14, '#8a6a52', 3, 1, 4) + R(x, y, w, h, '#8fd8f2', 2) + rep(12, (i) => { const k = i * .5236; return L(`M${sx + Math.cos(k) * r * 1.3},${sy + Math.sin(k) * r * 1.3}L${sx + Math.cos(k) * r * 1.9},${sy + Math.sin(k) * r * 1.9}`, 5, '#ff9d1c'); }) + C(sx, sy, r, '#ffd21f', 3) + L(`M${x + w / 2},${y}v${h}`, 3, '#8a6a52', .7) + F(`M${x},${y + h + 7}L0,${H}H${W * .66}L${x + w},${y + h + 7}Z`, '#fff1b0', 0, .85) + R(0, H * .87, W, H * .13, '#c99c6e', 2.6); },
  porta: (W, H) => pedraria(W, H, '#cfc8ba') + R(W * .5 - 66, 10, 132, H, '#6b4d3b', 3, 1, 8) + R(W * .5 - 54, 20, 108, H, g('gNoite'), 2.6) + estrelas(W, H * .5, 0) + F(`M${W * .5 + 54},20L${W * .5 + 84},8V${H}L${W * .5 + 54},${H}Z`, '#8a6a52', 3) + C(W * .5 + 62, H * .6, 3.5, Y, 1.6) + vinheta(W, H),
  liso: (W, H) => R(0, 0, W, H, g('gCalmo')) + rep(14, (i) => L(`M${(i * 61) % W},0v${14 + (i * 17) % 34}`, 1.4, I, .25)),
  trama: (W, H) => R(0, 0, W, H, g('gRosa')) + R(0, 0, W, H, g('t1'), 0, .16),
  noite: (W, H) => R(0, 0, W, H, g('gNoite')) + rep(18, (i) => L(`M${(i * 41) % W},${(i * 67) % H}v${18 + (i % 4) * 8}`, 1.2, A, .25)),
  prateleira: (W, H) => { const k = Math.min(1, W / 250), y = H * .7; return pedraria(W, H) + R(0, y, W, 14, '#8a6a52', 2.8) + R(0, y + 14, W, 6, '#5d4535') + G(W * .24, y, k, F('M-22,0V-56Q-22,-66 -8,-68V-82H10V-68Q22,-66 22,-56V0Z', '#8fa8a2', 2.8) + R(-9, -92, 20, 11, '#b7904a', 2.4) + L('M-13,-46v36', 4, P, .7) + R(-22, -36, 44, 16, Y, 2)) + G(W * .43, y, k, R(-20, -58, 40, 58, '#8a6a52', 2.8, 1, 3) + R(-15, -53, 30, 42, '#cfe0ea', 1.6) + F('M-12,-11C-12,-26 12,-26 12,-11Z', '#34486b', 1.6) + C(0, -33, 9.5, PELE, 1.8) + F('M-10,-35C-10,-49 10,-49 10,-35Q0,-42 -10,-35Z', '#2b3560') + C(-3.5, -32, 1.3) + C(3.5, -32, 1.3) + F('M4,-58H14L20,-46V-38Z', I) + `<text x="0" y="-2" font-size="9" font-weight="700" text-anchor="middle" fill="${P}">SHUN</text>`) + G(W * .72, y, k, F('M-52,0L-44,-34Q-6,-54 40,-38L56,0L20,-6L-12,4Z', '#34486b', 2.8) + L('M-28,-10c4,-32 46,-36 44,-10c-2,16 -24,10 -16,-3M16,-12q14,4 26,-4', 4, P) + rep(5, (i) => L(`M${-46 + i * 9},${-1 + (i % 2) * 2}v11`, 2.4, '#34486b'))) + vinheta(W, H); },
  cais: (W, H) => R(0, 0, W, H, g('gChuva')) + mar(H * .62, W, H, '#3e6585', '#2b4766') + F(`M0,${H * .77}H${W * .82}l20,16H0Z`, '#8a6a52', 2.8) + rep(8, (i) => L(`M${i * W * .11},${H * .77}l5,16`, 1.8)) + rep(3, (i) => R(W * .1 + i * W * .3, H * .66, 11, H * .34, '#5d4535', 2.6, 1, 3)) + chuva(W, H) + memoria(W, H),
  feixe: (W, H) => R(0, 0, W, H, g('gNoite')) + estrelas(W, H) + mar(H * .7, W, H, '#27466b', '#1b3050') + F(`M${W * .78},${H * .2}L0,${H * .66}L${W * .04},${H * .92}Z`, Y, 0, .55) + F(`M${W * .78},${H * .2}L${W},${H * .06}V${H * .34}Z`, Y, 0, .45) + E(W * .16, H * .82, W * .16, 9, Y, 0, .7) + ondas(H * .76, H, W * .34, I, 7, .6) + rocha(W * .82, H * .84, 1) + torre(W * .78, H * .74, .92, true) + memoria(W, H),
  apagado: (W, H) => R(0, 0, W, H, '#10152b') + estrelas(W, H, 8) + R(0, H * .76, W, H * .24, '#0a0e1f') + ondas(H * .76, H, W, '#5a6a9a', 8) + G(W * .72, H * .78, .95, F('M-22,0L-14,-104H14L22,0ZM-20,-112H20V-103H-20ZM-13,-136H13V-112H-13ZM-20,-136Q0,-164 20,-136Z', '#2a3358') + L('M-10,-130h20', 1.5, '#5a6a9a')) + memoria(W, H),
  barco: (W, H) => R(0, 0, W, H, g('gNoite')) + L(`M${W * .24},0l-14,34h16l-22,44`, 3, Y, .9) + mar(H * .6, W, H, '#2f5378', '#1c3556') + `<g transform="translate(${W * .5},${H * .66}) rotate(-24)">` + F('M-62,-18H4L-10,28H-46Z', '#c9835f', 3) + L('M-56,-4H-2M-52,10H-6', 1.8) + '</g>' + `<g transform="translate(${W * .72},${H * .7}) rotate(20)">` + F('M-14,-16H52L36,26H-4Z', '#c9835f', 3) + L('M12,-16V-78L-26,-28', 3.4, P) + F('M12,-74L-20,-32L8,-34Z', P, 2) + '</g>' + rocha(W * .2, H * .84, .9) + rocha(W * .9, H * .9, .8) + rep(9, (i) => C(W * .34 + i * 17, H * (.82 + (i % 3) * .03), 5 + (i % 3) * 2, P, 0, .85)) + chuva(W, H) + memoria(W, H),
  mesa: (W, H) => pedraria(W, H),
  acender: (W, H) => R(0, 0, W, H, g('gSol')) + rep(20, (i) => { const a = i / 20 * 6.283, c = Math.cos(a), s = Math.sin(a); return L(`M${W / 2 + c * 50},${H * .44 + s * 50}L${W / 2 + c * 300},${H * .44 + s * 300}`, i % 2 ? 3 : 8, P, .75); }) + C(W / 2, H * .44, 40, Y, 3) + C(W / 2, H * .44, 22, P, 2.4) + R(W / 2 - 26, H * .44 + 40, 52, 16, '#b7904a', 2.8) + R(W / 2 - 10, H * .44 + 56, 20, H, '#8a6a36', 2.8),
  pedras: (W, H) => R(0, 0, W, H, g('gAurora')) + nuvem(W * .72, H * .14, .8, P, .5) + mar(H * .7, W, H, '#4f7f96', '#2d5873') + F(`M46,${H * .34}L${W},-10V${H * .72}Z`, Y, 0, .6) + F(`M46,${H * .34}L${W},${H * .16}V${H * .5}Z`, P, 0, .55) + rocha(40, H * .84, 1) + torre(40, H * .76, .9, true) + rocha(W * .72, H * .86, 1) + rocha(W * .94, H * .8, 1.2) + rocha(W * .54, H * .96, .7),
  rocha: (W, H) => R(0, 0, W, H, g('gDia')) + mar(H * .34, W, H) + F(`M-10,${H}V${H * .64}L${W * .16},${H * .5}L${W * .42},${H * .44}L${W * .66},${H * .54}L${W * .84},${H * .48}L${W + 10},${H * .66}V${H}Z`, '#8b8da6', 3) + F(`M${W * .66},${H * .54}L${W * .84},${H * .48}L${W + 10},${H * .66}V${H}H${W * .72}Z`, '#6a6c88') + L(`M${W * .16},${H * .5}l14,40l-18,50M${W * .42},${H * .44}l-4,34`, 2)
};

// Variações de céu e de cenário: parecidas entre si, para a escolha pedir atenção.
const veu = (W, H, c, o) => R(0, 0, W, H, c, 0, o);
const nevoa = (W, H) => veu(W, H, P, .4) + rep(6, (i) => E((i * 71) % W, H * (.3 + (i % 3) * .2), W * .3, 14, P, 0, .5));
const CEUS = {
  entardecer: (W, H) => veu(W, H, '#ff8a3d', .38) + C(W * .2, H * .58, 22, '#ffd27a', 0, .9),
  amanhecer: (W, H) => veu(W, H, '#ffb7c9', .34) + C(W * .5, H * .6, 24, Y, 0, .9),
  tempestade: (W, H) => veu(W, H, '#1c2340', .42) + chuva(W, H) + L(`M${W * .3},0l-12,30h15l-18,38`, 3, Y, .95),
  nevoa
};
Object.assign(CENAS, {
  salaTarde: (W, H) => CENAS.salaDia(W, H) + veu(W, H, '#ff8a3d', .32),
  salaChuva: (W, H) => pedraria(W, H) + janela(W * .11, H * .14, W * .24, H * .48, g('gChuva'), true) + R(0, H * .84, W, H * .16, '#8a6a52', 2.6) + vinheta(W, H),
  salaNevoa: (W, H) => CENAS.sala(W, H) + nevoa(W, H),
  feixeFraco: (W, H) => CENAS.feixe(W, H) + veu(W, H, '#10152b', .45),
  feixeVermelho: (W, H) => CENAS.feixe(W, H) + veu(W, H, '#d8323c', .3)
});

// ---------- Variantes: o mesmo lugar visto de outro canto. O quadro escolhe com `v`; trocar a cena mantém o canto.
// Sala: a janela continua grande e do lado esquerdo, e diz se é dia ou noite.
let MOLHADA = false;
function vidraca(x, y, w, h, dia, forma) {
  const d = forma === 'redonda' ? `M${x},${y + h / 2}a${w / 2},${h / 2} 0 1 0 ${w},0a${w / 2},${h / 2} 0 1 0 ${-w},0Z` : forma === 'arco' ? `M${x},${y + h}V${y + w / 2}Q${x},${y} ${x + w / 2},${y}Q${x + w},${y} ${x + w},${y + w / 2}V${y + h}Z` : `M${x},${y}H${x + w}V${y + h}H${x}Z`;
  const molhada = MOLHADA;
  const cx = x + w * (dia ? .5 : .68), cy = y + h * (dia ? .42 : .28), r = Math.min(w, h) * (dia ? .2 : .11);
  return L(d, 14, '#8a6a52') + F(d, dia ? '#8fd8f2' : g(molhada ? 'gChuva' : 'gNoite'), 2.2) +
    (dia ? rep(10, (i) => { const k = i * .628; return L(`M${cx + Math.cos(k) * r * 1.35},${cy + Math.sin(k) * r * 1.35}L${cx + Math.cos(k) * r * 1.85},${cy + Math.sin(k) * r * 1.85}`, 4, '#ff9d1c'); }) + C(cx, cy, r, '#ffd21f', 2.6) : molhada ? (forma === 'redonda' ? vidroMolhado(x + w * .12, y + h * .12, w * .76, h * .76) : vidroMolhado(x, y + (forma === 'arco' ? w * .3 : 0), w, h - (forma === 'arco' ? w * .3 : 0))) : C(cx, cy, r, Y) + rep(5, (i) => C(x + w * (.18 + (i * .29) % .66), y + h * (.3 + (i * .23) % .6), 1.2, P))) +
    L(`M${x + w / 2},${y + 3}V${y + h - 3}M${x + 3},${y + h * .58}H${x + w - 3}`, 3.4, '#8a6a52');
}
const luzDoChao = (W, H, x, w, dia) => MOLHADA ? '' : F(`M${x},${H * .66}L${x - W * .1},${H}H${x + w + W * .14}L${x + w},${H * .66}Z`, dia ? '#fff1b0' : '#9bb7d6', 0, dia ? .7 : .22);
const SALAS = {
  // Vigia redonda, estante de garrafas e chão de tábuas.
  b: (W, H, dia) => pedraria(W, H, dia ? '#ffe7a8' : '#d9d6d0') + luzDoChao(W, H, W * .08, W * .28, dia) + vidraca(W * .08, H * .12, Math.min(W * .3, H * .46), Math.min(W * .3, H * .46), dia, 'redonda') +
    R(W * .68, H * .3, W * .34, 8, '#8a6a52', 2.4) + [['#8fa8a2', 26], ['#c9835f', 18], ['#34486b', 32]].map(([c, h], i) => R(W * .72 + i * W * .085, H * .3 - h, Math.min(17, W * .065), h, c, 2.2, 1, 4)).join('') +
    R(0, H * .83, W, H * .17, '#7a5c48', 2.6) + L(rep(4, (i) => `M0,${H * .87 + i * H * .045}H${W}`), 1.4, I, .4) + vinheta(W, H),
  // Parede de tábuas, janela em arco, corda enrolada e capa no gancho.
  c: (W, H, dia) => R(0, 0, W, H, dia ? '#e8b97c' : '#9c8578') + L(rep(10, (i) => `M0,${i * H / 9}H${W}`), 1.8, I, .4) + L(rep(14, (i) => `M${(i * 89) % W},${(i % 9) * H / 9}v${H / 9}`), 1.6, I, .35) +
    // No quadro estreito a janela não encolhe: é nela que se vê se é dia ou noite.
    luzDoChao(W, H, W * .09, Math.max(W * .2, Math.min(56, W * .34)), dia) + vidraca(W * .09, H * .1, Math.max(W * .2, Math.min(56, W * .34)), H * .56, dia, 'arco') +
    C(W * .87, H * .24, 4, I) + L(`M${W * .87},${H * .24}l-10,16`, 2) + [20, 14, 8].map((r) => E(W * .87 - 10, H * .24 + 34, r, r * 1.15, 'none', 0) + `<ellipse cx="${W * .87 - 10}" cy="${H * .24 + 34}" rx="${r}" ry="${r * 1.15}" fill="none" stroke="#c9a66b" stroke-width="4.5"/>`).join('') +
    R(0, H * .86, W, H * .14, '#6b4d3b', 2.6) + vinheta(W, H),
  // Reboco, janela larga de cortinas e a mesa com o lampião (aceso só de noite).
  d: (W, H, dia) => R(0, 0, W, H, dia ? '#fff0c4' : '#c3bfc9') + pedraria(W, H, 'none').replace(/opacity=".28"/g, 'opacity=".1"') + R(0, H * .68, W, H * .32, dia ? '#d7a878' : '#7d6a70', 2.6) +
    luzDoChao(W, H, W * .08, W * .34, dia) + vidraca(W * .08, H * .12, W * .34, H * .42, dia) + F(`M${W * .05},${H * .08}H${W * .16}Q${W * .14},${H * .4} ${W * .04},${H * .6}ZM${W * .45},${H * .08}H${W * .34}Q${W * .36},${H * .4} ${W * .46},${H * .6}Z`, '#a5455a', 2.4) + L(`M${W * .02},${H * .08}H${W * .48}`, 5, '#5d4535') +
    R(W * .72, H * .74, W * .3, 9, '#8a6a52', 2.6) + L(`M${W * .77},${H * .76}V${H}M${W * .96},${H * .76}V${H}`, 6, '#8a6a52') + G(W * .86, H * .74, Math.min(1, W / 260), (dia ? '' : C(0, -24, 34, Y, 0, .35)) + R(-11, -8, 22, 8, '#b7904a', 2.2) + R(-9, -34, 18, 26, dia ? '#cfe0ea' : Y, 2.2, 1, 7) + R(-7, -41, 14, 8, '#b7904a', 2)) + vinheta(W, H)
};
for (const [v, sala] of Object.entries(SALAS)) Object.assign(CENAS, {
  ['sala_' + v]: (W, H) => sala(W, H, false), ['salaDia_' + v]: (W, H) => sala(W, H, true), ['salaTarde_' + v]: (W, H) => sala(W, H, true) + veu(W, H, '#ff8a3d', .32),
  ['salaChuva_' + v]: (W, H) => { MOLHADA = true; try { return sala(W, H, false); } finally { MOLHADA = false; } }, ['salaNevoa_' + v]: (W, H) => sala(W, H, false) + nevoa(W, H)
});
// Farol à noite, de três câmeras. Aceso tem feixe; apagado, só o vulto.
const lanternaDe = (x, y, s, acesa) => torre(x, y, s, acesa) + (acesa ? '' : R(x - 13 * s, y - 136 * s, 26 * s, 24 * s, '#1a2038', 2));
const FAROIS = {
  // Colado na lanterna.
  perto: (W, H, on) => { const s = H / 105, x = W * .72, ly = H * .4; return R(0, 0, W, H, on ? g('gNoite') : '#10152b') + estrelas(W, H, on ? 24 : 8) + (on ? F(`M${x},${ly}L0,${H * .12}V${H * .86}Z`, Y, 0, .55) + F(`M${x},${ly}L${W},${H * .2}V${H * .62}Z`, Y, 0, .45) : '') + lanternaDe(x, ly + 124 * s, s, on) + L(`M${x - 30 * s},${ly + 14 * s}H${x + 30 * s}` + rep(7, (i) => `M${x - 30 * s + i * 10 * s},${ly + 14 * s}v${-9 * s}`) + `M${x - 30 * s},${ly + 5 * s}H${x + 30 * s}`, 3); },
  // Do outro lado da baía: farol pequeno, lua grande, reflexo na água.
  longe: (W, H, on) => R(0, 0, W, H, on ? g('gNoite') : '#10152b') + estrelas(W, H, on ? 34 : 10) + C(W * .2, H * .22, Math.min(W, H) * .1, on ? P : '#8a93ad') + nuvem(W * .3, H * .27, .7, '#2a3158') + mar(H * .66, W, H, on ? '#27466b' : '#131c36', on ? '#1b3050' : '#0a0e1f') +
    (on ? F(`M${W * .68},${H * .44}L0,${H * .36}V${H * .58}Z`, Y, 0, .55) + F(`M${W * .68},${H * .44}L${W},${H * .34}V${H * .53}Z`, Y, 0, .4) + rep(6, (i) => E(W * .68, H * (.71 + i * .045), 16 - i * 2, 2.4, Y, 0, .75)) : '') +
    F(`M${W * .5},${H * .68}Q${W * .68},${H * .56} ${W * .88},${H * .68}Z`, '#1a2038', 2.4) + lanternaDe(W * .68, H * .65, H / 370, on),
  // Do pé das pedras, olhando para cima.
  baixo: (W, H, on) => { const s = H / 190, x = W * .6, b = H * .9; return R(0, 0, W, H, on ? g('gNoite') : '#10152b') + estrelas(W, H, on ? 30 : 9) + (on ? F(`M${x},${b - 124 * s}L0,${-H * .05}V${H * .22}Z`, Y, 0, .55) + F(`M${x},${b - 124 * s}L${W},0V${H * .34}Z`, Y, 0, .45) : '') + nuvem(W * .14, H * .5, 1.1, '#2a3158') + `<g transform="translate(${x},${b}) scale(${s * 1.25},${s}) translate(${-x},${-b})">` + lanternaDe(x, b, 1, on) + '</g>' + rocha(x - 40 * s, H * .93, s * .8, '#4a4d6a') + rocha(x + 48 * s, H * .97, s, '#3c3f5a') + rocha(W * .12, H * 1.02, s * .6, '#333650'); }
};
for (const [v, farol] of Object.entries(FAROIS)) Object.assign(CENAS, {
  ['feixe_' + v]: (W, H) => farol(W, H, true) + memoria(W, H), ['apagado_' + v]: (W, H) => farol(W, H, false) + memoria(W, H),
  ['feixeFraco_' + v]: (W, H) => farol(W, H, true) + veu(W, H, '#10152b', .45) + memoria(W, H), ['feixeVermelho_' + v]: (W, H) => farol(W, H, true) + veu(W, H, '#d8323c', .3) + memoria(W, H)
});
// A pedra da luva e o cais também mudam de ângulo.
Object.assign(CENAS, {
  rocha_mare: (W, H) => R(0, 0, W, H, g('gAurora')) + mar(H * .26, W, H, '#4f7f96', '#2d5873') + F(`M-10,${H}V${H * .56}L${W * .22},${H * .46}L${W * .55},${H * .52}L${W + 10},${H * .4}V${H}Z`, '#8b8da6', 3) + L(`M${W * .22},${H * .46}l20,46l-12,44M${W * .55},${H * .52}l18,30`, 2) + rep(7, (i) => E(W * (.06 + i * .15), H * (.93 - (i % 3) * .03), 9, 4, P, 1.6, .9)) + G(W * (W < H ? .74 : .84), H * .84, Math.min(1.2, H / 180), F(estrela(5, 17, 7), '#e8833a', 2.4)),
  rocha_longe: (W, H) => CENAS.rocha(W, H) + G(W * .14, H * .345, H / 420, torre(0, 0, 1, false)) + nuvem(W * .62, H * .14, .8) + gaivota(W * .45, H * .2, 1),
  cais_poste: (W, H) => CENAS.cais(W, H) + G(W * .86, H * .78, H / 210, L('M0,0V-108h-24', 6, '#5d4535') + C(-24, -92, 24, Y, 0, .3) + R(-33, -106, 18, 24, Y, 2.6, 1, 5)),
  // Barco ao longe, entre as duas cabeças: perto, a vela virava chapéu de quem está na frente.
  cais_barco: (W, H) => CENAS.cais(W, H) + G(W * .49, H * .6, H / 420, F('M-46,0H46L32,20H-32Z', '#c9835f', 3) + L('M0,0V-52', 3) + F('M0,-50L30,-8H0Z', P, 2))
});

// Mais cantos para os quadros de passagem: os mesmos lugares, sem mudar a hora nem o que há de importante.
const rede = (W, H) => L(rep(Math.ceil((W + H) / 26), (i) => `M${i * 26},0l${-H * .5},${H * .5}M${i * 26 - H * .5},0l${H * .5},${H * .5}`), 1.4, I, .3) + L(`M0,${H * .5}q${W * .25},16 ${W * .5},0t${W * .5},0`, 3, '#8a6a52') + [.12, .46, .84].map((p, i) => C(W * p, H * .53 + (i % 2) * 7, 9, i % 2 ? '#c9835f' : '#8fa8a2', 2.4)).join('');
Object.assign(CENAS, {
  // Porta em arco numa parede de tábuas, com um lampião pendurado.
  // Outras duas aberturas: o farol continua do lado direito, visto de perto e de longe.
  abertura_b: (W, H) => R(0, 0, W, H, g('gDia')) + nuvem(W * .3, H * .22, 1.1) + gaivota(W * .2, H * .34, 1.2) + gaivota(W * .3, H * .4, .8) + mar(H * .72, W, H) + rocha(W * .78, H * .82, 2.1) + torre(W * .72, H * .68, H / 210, false) + rocha(W * .98, H * .92, 1.3) + rocha(W * .5, H * .97, .7),
  abertura_c: (W, H) => R(0, 0, W, H, g('gDia')) + C(W * .18, H * .22, 22, P, 0, .9) + nuvem(W * .5, H * .2, .8) + nuvem(W * .88, H * .3, .6, P, .8) + mar(H * .56, W, H) + rocha(W * .72, H * .57, .8) + torre(W * .72, H * .53, H / 430, false) + gaivota(W * .46, H * .36, .8) + `<g transform="translate(${W * .28},${H * .74}) scale(${Math.min(H, W * .9) / 260})">` + F('M-40,0H40L28,18H-28Z', '#c9835f', 3) + L('M0,0V-48', 3) + F('M0,-46L28,-8H0Z', P, 2) + '</g>',
  porta_b: (W, H) => R(0, 0, W, H, '#9c8578') + L(rep(Math.ceil(W / 28), (i) => `M${i * 28},0V${H}`), 1.8, I, .35) + F(`M${W * .5 - 72},${H}V70Q${W * .5},-24 ${W * .5 + 72},70V${H}Z`, '#6b4d3b', 3) + F(`M${W * .5 - 58},${H}V74Q${W * .5},-2 ${W * .5 + 58},74V${H}Z`, g('gNoite'), 2.6) + L(`M${W * .12},0v${H * .2}`, 2.4) + C(W * .12, H * .27, 20, Y, 0, .3) + R(W * .12 - 9, H * .2, 18, 26, Y, 2.4, 1, 6) + vinheta(W, H),
  // A escada vista mais de perto, subindo para o outro lado.
  escada_b: (W, H) => pedraria(W, H, '#d9d2c4') + C(W * .8, H * .24, H * .13 + 5, '#8a6a52', 2.8) + C(W * .8, H * .24, H * .13, g('gNoite'), 2) + C(W * .8 + H * .03, H * .21, H * .03, Y) + rep(7, (i) => R(W * .62 - i * W * .1, H - 20 - i * 23, W * .2, 10, '#b08a68', 2.4) + R(W * .62 - i * W * .1 + 3, H - 10 - i * 23, W * .2, H, '#7a5c48', 2)) + L(`M${W * .9},${H - 50}L${-10},${H - 220}`, 7) + vinheta(W, H),
  liso_b: (W, H) => R(0, 0, W, H, g('gCalmo')) + rede(W, H),
  liso_c: (W, H) => R(0, 0, W, H, g('gCalmo')) + L(rep(Math.ceil(H / 24), (j) => `M0,${j * 24}H${W}`) + rep(12, (i) => `M${(i * 83) % W},${(i % 6) * 24}v24`), 1.6, I, .3),
  // A lente de muito perto, um pouco de lado.
  lente_b: (W, H) => `<g transform="translate(${W * .62},${H * .5}) rotate(14) scale(1.55) translate(${-W * .5},${-H * .54})">` + CENAS.lente(W, H) + '</g>'
});

// ---------- Objetos soltos
const OBJ = {
  dedo: (W, H) => G(W * .5, H * .56, 1.05, mao.aponta()),
  maos: (W, H) => G(W * .32, H * .58, 1, mao.aberta(), ' rotate(8)') + G(W * .68, H * .58, 1, mao.aberta(), ' scale(-1,1) rotate(8)'),
  chaveMao: (W, H) => G(W * .42, H * .64, 1.05, mao.aponta('#6d5a7c')) + G(W * .62, H * .52, 1.1, L('M10,0H56M44,0V15M55,0V12', 10) + L('M10,0H56M44,0V15M55,0V12', 5, Y) + C(0, 0, 15, 'none', 11) + `<circle r="15" fill="none" stroke="${Y}" stroke-width="6"/>`),
  punho: (W, H) => G(W * .48, H * .5, 1.35, L('M20,0H46M38,0V13', 9) + L('M20,0H46M38,0V13', 4.5, Y) + mao.punho()) + L(`M${W * .2},${H * .3}l-14,-10M${W * .8},${H * .3}l14,-10M${W * .5},${H * .2}v-16`, 3),
  batente: (W, H) => R(0, 0, W, H, g('gNoite')) + R(W * .54, 0, 30, H, '#8a6a52', 3) + L(`M${W * .54 + 10},0v${H}`, 2, '#5d4535') + R(W * .54 + 30, 0, W, H, '#cfc8ba', 3) + G(W * .54 + 8, H * .5, 1, membros([['M-30,-22L10,-26', 12], ['M-30,-6L16,-9', 12], ['M-30,10L13,8', 12], ['M-30,25L4,24', 11], ['M-44,-14L-42,20', 26]]) + manga('M-48,-24L-150,-16V40L-48,32Z', '#6d5a7c')),
  lenco: (W, H) => G(W * .5, H * .54, 1.35, F('M-74,-18Q-20,-52 30,-44L72,-6Q56,20 58,44Q16,28 -36,50Q-46,14 -74,-18Z', '#34486b', 2.8) + F('M30,-44L72,-6L28,-10Z', '#4a608a', 2.2) + L('M-34,22c4,-42 60,-48 58,-14c-2,22 -32,14 -22,-4M22,18q14,6 28,-2M-48,4q8,4 14,18', 5, P) + rep(8, (i) => L(`M${-32 + i * 12},${48 - i * 1.4}v13`, 2.4, '#34486b'))) + L(`M${W * .14},${H * .26}l18,8M${W * .86},${H * .24}l-18,8M${W * .84},${H * .82}l-18,-8`, 3),
  luva: (W, H) => G(W * .5, H * .62, .92, [['M-14,18L-30,-8', 14], ['M-10,14L-14,-34', 14], ['M2,12L3,-42', 14], ['M14,14L18,-34', 14], ['M22,24L32,-16', 12], ['M-2,30L6,30', 40], ['M0,44L2,66', 36]].map(([d, w], _, t) => L(d, w + 6)).join('') + [['M-14,18L-30,-8', 14], ['M-10,14L-14,-34', 14], ['M2,12L3,-42', 14], ['M14,14L18,-34', 14], ['M22,24L32,-16', 12], ['M-2,30L6,30', 40], ['M0,44L2,66', 36]].map(([d, w]) => L(d, w, '#4a608a')).join('') + L('M-16,52H20M-16,62H20', 3, Y) + L('M-6,8L-8,-18M6,6L7,-22', 1.4, A, .8), ' rotate(70)')
};
// ---------- Ideias que o jogador pode pedir. Entram entre o cenário e os personagens.
const IDEIAS = {
  kaiju: (W, H) => G(W * .56, H * 1.02, Math.min(W, H) / 205,
    [[-86, -122, -32, 46], [-48, -142, -14, 62], [2, -148, 2, 68], [50, -134, 20, 54], [94, -100, 40, 40]].map(([x, y, r, h]) => `<g transform="translate(${x},${y}) rotate(${r})">` + F(`M-14,14L-14,${-h * .55}L0,${-h}L14,${-h * .55}L14,14Z`, P, 3) + F(`M0,${-h}L14,${-h * .55}V14L0,12Z`, '#bcd8ea') + '</g>').join('') +
    F('M-156,10C-156,-70 -118,-126 -58,-142C14,-166 90,-130 118,-74C140,-44 150,-18 150,10Z', '#5f9e7c', 3.6) + F('M20,-152C90,-130 140,-60 150,10H86C96,-60 74,-120 20,-152Z', '#43785f') +
    E(-64, -80, 27, 27, Y, 3.4) + E(-68, -80, 8, 19, I) + C(-74, -90, 6, P) + L('M-98,-112Q-66,-126 -34,-104', 8) +
    F('M-140,-38Q-80,-52 6,-42Q-20,6 -80,2Q-124,-4 -140,-38Z', '#7c2f45', 3.4) + rep(7, (i) => F(`M${-132 + i * 19},-41l7,16l8,-17`, P, 1.8)) + rep(5, (i) => F(`M${-108 + i * 21},-1l8,-14l8,14`, P, 1.8)) + rep(8, (i) => C(20 + (i * 37) % 100, -110 + (i * 29) % 90, 4 + i % 3 * 2, '#8cc3a0'))),
  animal: (W, H) => G(W * .56, H, Math.min(W, H) / 205, F('M-70,6C-86,-60 -70,-96 -64,-106L-68,-152L-32,-124Q0,-134 32,-124L68,-152L64,-106C78,-84 86,-50 72,6Z', '#e0a060', 3.6) + F('M-58,-138L-56,-112L-40,-124ZM58,-138L56,-112L40,-124Z', RS) + L('M-18,-122l4,22M0,-126v24M18,-122l-4,22', 6, '#a86f38') + E(0, -44, 36, 24, P) + [-27, 27].map((x) => E(x, -78, 15, 17, Y, 3) + E(x, -78, 4.5, 14, I) + C(x - 5, -85, 4, P)).join('') + F('M-7,-56H7L0,-47Z', '#a5455a') + L('M0,-47Q-8,-32 -18,-42M0,-47Q8,-32 18,-42M-34,-52l-48,-8M-34,-44l-48,6M34,-52l48,-8M34,-44l48,6', 2.6)),
  fantasma: (W, H) => G(W * .56, H * .5, Math.min(W, H) / 195, C(0, 0, 100, A, 0, .25) + F('M-48,82C-62,-8 -52,-80 0,-82C52,-80 62,-8 48,82L31,64L16,86L0,66L-16,86L-31,64Z', '#e6f4f4', 3.2, .93) + F('M20,-74C56,-50 56,10 48,82L31,64C40,10 40,-40 20,-74Z', '#b9dbe0') + E(-17, -30, 8, 13, I) + E(17, -30, 8, 13, I) + C(-19, -35, 3, P) + C(15, -35, 3, P) + E(0, 6, 9, 15, I)),
  maquina: (W, H) => G(W * .56, H, Math.min(W, H) / 215, L('M0,-156V-178', 5) + C(0, -184, 8, Y, 3) + R(-106, -80, 28, 90, '#8fa8c0', 3.4, 1, 10) + R(78, -80, 28, 90, '#8fa8c0', 3.4, 1, 10) + R(-72, -88, 144, 98, '#b9c8d8', 3.6, 1, 12) + R(28, -88, 44, 98, '#8fa8c0', 0, 1, 10) + R(-46, -158, 92, 72, '#b9c8d8', 3.6, 1, 16) + R(-34, -140, 68, 26, I, 0, 1, 8) + C(-14, -127, 7, Y) + C(14, -127, 7, Y) + L('M-22,-100H22', 4) + C(0, -46, 20, '#4fc0c8', 3.4) + C(-6, -52, 6, P)),
  desastre: (W, H) => G(W * .5, H, Math.min(W, H) / 195, F('M-250,10V-40C-166,-60 -114,-176 0,-174C74,-172 92,-106 50,-96C30,-92 22,-114 40,-120C-6,-130 -28,-60 42,-34C112,-10 182,-30 250,-36V10Z', '#2f7d8c', 3.6) + F('M-190,-40C-130,-80 -90,-150 -10,-164C-70,-130 -80,-70 -60,-30L-190,10Z', '#57a6ab') + L('M-236,-40C-160,-60 -112,-174 0,-172C62,-170 86,-124 58,-104', 9, P) + L('M-160,-34C-104,-62 -76,-118 -28,-138M-106,-16C-66,-50 -52,-88 -18,-110', 3, P) + rep(10, (i) => C(40 + (i * 23) % 80, -150 + (i * 31) % 70, 4 + i % 3 * 2, P, 1.4))),
  explosao: (W, H) => G(W * .56, H * .48, Math.min(W, H) / 195, F(estrela(15, 108, 62), '#e8833a', 3.6) + F(estrela(13, 82, 48), Y, 3) + F(estrela(11, 46, 28), P, 2.4) + rep(8, (i) => C(Math.cos(i * .8) * 122, Math.sin(i * .8) * 100, 9 + i % 3 * 4, '#8b8da6', 2.6)))
};
function estrela(n, a, b) { return 'M' + Array.from({ length: n * 2 }, (_, i) => { const r = (i % 2 ? b : a) * (1 + ((i * 7) % 5) / 18), q = i * Math.PI / n; return `${(Math.cos(q) * r).toFixed(1)},${(Math.sin(q) * r).toFixed(1)}`; }).join('L') + 'Z'; }

const TAM = { cheio: [320, 180], alto: [320, 260], meio: [170, 210] };
// Anoitece uma cena de dia: véu azul, lua no lugar do sol e estrelas.
// Nas pedras o horizonte é alto: a lua sobe e encolhe, para não boiar no mar.
const anoitecer = (W, H, alta) => { const x = W * .24, y = H * (alta ? .14 : .34), r = alta ? Math.min(27, H * .1) : 27; return R(0, 0, W, H, '#141a3c', 0, .62) + estrelas(W, H * (alta ? .3 : .55), 26) + F(`M${x + r * .35},${y - r * .94}A${r},${r} 0 1 0 ${x + r * .94},${y + r * .35}A${r * .84},${r * .84} 0 0 1 ${x + r * .35},${y - r * .94}Z`, Y, 2); };
function quadro(q) {
  MOLDURA = !!q.moldura;
  const [W, H] = q.dim || TAM[q.t || 'cheio'];
  const gente = (q.gente || []).map((p) => atuar(q, p)).map(([id, x, s, expr, vira, vista, gesto]) => E(W * x, H, 70 * s, 14 * s, I, 0, .18) + G(W * x, H - 94 * s, s, pessoa(id, expr, vista, gesto), vira ? ' scale(-1,1)' : '')).join('');
  const [z, x0, y0] = q.zoom || [1, .5, .5], preso = (v) => Math.min(1 - .5 / z, Math.max(.5 / z, v)), cx = preso(x0), cy = preso(y0);
  return `<svg viewBox="${W * (cx - .5 / z)} ${H * (cy - .5 / z)} ${W / z} ${H / z}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(CENAS[q.v && q.cena + '_' + q.v] || CENAS[q.cena] || CENAS.liso)(W, H)}${q.ceu === 'noite' ? anoitecer(W, H, q.cena === 'rocha') : ''}${CEUS[q.ceu] ? CEUS[q.ceu](W, H) : ''}${q.ideia ? `<g transform="translate(${W * .56},${H}) scale(${q.escala || 1}) translate(${-W * .56},${-H})">${IDEIAS[q.ideia](W, H)}</g>` : ''}${gente}${q.obj ? OBJ[q.obj](W, H) : ''}</svg>`;
}
// Só o elemento pedido pelo editor (monstro, gato...), para sobrepor em qualquer série.
const ideia = (chave, W, H) => IDEIAS[chave] ? `<g transform="translate(${W * .5},${H}) scale(.42) translate(${-W * .56},${-H})">${IDEIAS[chave](W, H)}</g>` : '';
// Depois de espelhar um desenho, desvira cada palavra no próprio lugar, para continuar legível.
const legivel = (b) => b.replace(/<text([^>]*)>/g, (_, at) => { const x = Number(/ x="([^"]+)"/.exec(at)?.[1] || 0), volta = `translate(${2 * x},0) scale(-1,1)`; return `<text${/ transform="/.test(at) ? at.replace(/ transform="([^"]*)"/, ` transform="$1 ${volta}"`) : `${at} transform="${volta}"`}>`; });
const retrato = (id, expr) => `<svg viewBox="-86 -86 172 172" aria-hidden="true">${pessoa(id, expr)}</svg>`;
const grad = (id, cores, radial) => `<${radial ? 'radialGradient' : 'linearGradient'} id="${id}"${radial ? '' : ' x1="0" y1="0" x2="0" y2="1"'}>${cores.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</${radial ? 'radialGradient' : 'linearGradient'}>`;
const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  grad('gDia', [[0, '#9fd0d4'], [1, '#f6ecd4']]) + grad('gNoite', [[0, '#141a38'], [1, '#35507e']]) + grad('gChuva', [[0, '#4d607f'], [1, '#90a3bd']]) +
  grad('gAurora', [[0, '#8a86b8'], [.6, '#f2b8b5'], [1, '#f3d98b']]) + grad('gCalmo', [[0, '#e9f3ee'], [1, '#bfddd3']]) + grad('gRosa', [[0, '#fbe7e2'], [1, '#e7bcc6']]) +
  grad('gSol', [[0, '#fbeeb8'], [1, '#f3c56b']], true) + grad('gVidro', [[0, '#f4fdfb'], [.6, '#a9dcd4'], [1, '#5f9e9b']], true) + grad('gVinheta', [['55%', I, 0], ['100%', I, .75]], true) +
  `<pattern id="t1" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1.4" fill="${I}"/></pattern></defs></svg>`;
const PECAS = { rostos: ROSTOS, olhos: OLHOS, bocas: BOCAS, cabelos: CABELOS, roupas: ROUPAS, extras: EXTRAS, cenas: CENAS, objetos: OBJ, ideias: IDEIAS };
globalThis.RP = Object.assign(globalThis.RP || {}, { arte: { legivel, quadro, retrato, pessoa, ideia, DEFS, PECAS, combinar, EXP_N, GESTOS_N } });
})();
