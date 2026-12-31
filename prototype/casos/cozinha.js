// Cozinha das Nove Luas, de Rin Tachibana e Saku Morioka: drama culinário. Linha fina e redonda, cores quentes. Sem ids de SVG.
(() => {
const RP = globalThis.RP;
const T = '#6b3f2a', CR = '#fff6dc', AM = '#f3d98b', AM2 = '#e8b85c', CB = '#c9825b', FO = '#8aa872', AZ = '#56679a', AZ2 = '#38446e', PELE = '#fde0c4';
const n = (v) => Math.round(v * 10) / 10;
const st = (w) => w ? ` stroke="${T}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : '';
const F = (d, c = T, w = 0, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"${st(w)}/>`;
const L = (d, w = 1.8, c = T, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const C = (x, y, r, c = T, w = 0, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}" opacity="${o}"${st(w)}/>`;
const E = (x, y, rx, ry, c = T, w = 0, o = 1) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}" opacity="${o}"${st(w)}/>`;
const R = (x, y, w, h, c = T, s = 0, r = 0, o = 1) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${c}" opacity="${o}"${st(s)}/>`;
const G = (x, y, s, inner, extra = '') => `<g transform="translate(${n(x)},${n(y)}) scale(${Math.round(s * 1000) / 1000})${extra}">${inner}</g>`;
const rep = (q, f) => Array.from({ length: q }, (_, i) => f(i)).join('');
const svg = (W, H, x) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${x}</svg>`;
const onoma = (t, x, y, s, cor = CB) => `<text x="${n(x)}" y="${n(y)}" font-family="'Klee One',cursive" font-weight="600" font-size="${n(s)}" text-anchor="middle" fill="${cor}" stroke="${CR}" stroke-width="${n(s / 5)}" stroke-linejoin="round" paint-order="stroke">${t}</text>`;

// ---------- Cenários em aquarela
// Nos capítulos 8 e 9 o desenho volta com outra cara: CEN põe os objetos atrás de quem está em cena.
let CEN = null;
const bolhas = (W, H, c, q = 9) => rep(q, (i) => C((i * 97 + 31) % W, (i * 61 + 17) % H, 14 + (i * 13) % 26, c, 0, .22)) + (CEN ? CEN(W, H) : '');
const parede = (W, H, c = CR) => R(0, 0, W, H, c) + bolhas(W, H, AM2);
const madeira = (W, y, H) => R(-4, y, W + 8, H - y + 4, CB, 2) + L(rep(3, (i) => `M0,${n(y + 12 + i * 18)}q${n(W / 4)},-4 ${n(W / 2)},0t${n(W / 2)},0`), 1.2, T, .35);
const lua = (x, y, r, fase) => fase === 'sem' ? '' : fase === 'duas' ? lua(x - r * .7, y, r * .62, 'cheia') + lua(x + r * .8, y + r * .5, r * .5, 'cheia') :
  fase === 'nova' ? C(x, y, r, '#23294a', 1.8) : fase === 'vermelha' ? C(x, y, r * 1.6, '#e2402b', 0, .3) + C(x, y, r, '#d8553c', 1.8) + C(x - r * .3, y - r * .2, r * .18, '#a8332a') :
  fase === 'crescente' ? C(x, y, r * 1.6, CR, 0, .25) + F(`M${n(x)},${n(y - r)}a${n(r)},${n(r)} 0 1 1 0,${n(r * 2)}a${n(r * .45)},${n(r)} 0 0 0 0,${n(-r * 2)}Z`, AM, 1.8) :
  C(x, y, r * 1.6, CR, 0, .25) + (fase === 'minguante' ? F(`M${n(x)},${n(y - r)}a${n(r)},${n(r)} 0 1 0 0,${n(r * 2)}a${n(r * .45)},${n(r)} 0 0 1 0,${n(-r * 2)}Z`, AM, 1.8) : C(x, y, r, AM, 1.8) + C(x - r * .3, y - r * .2, r * .18, AM2) + C(x + r * .28, y + r * .3, r * .12, AM2));
const janela = (x, y, w, h, fase) => R(x, y, w, h, AZ, 3, 10) + rep(5, (i) => C(x + 8 + (i * 31) % (w - 16), y + 8 + (i * 23) % (h - 16), 1.3, CR)) + lua(x + w * .5, y + h * .43, Math.min(w, h) * .27, fase) + L(`M${n(x)},${n(y + h * .8)}h${n(w)}`, 3);
const vapor = (x, y, s, q = 3) => G(x, y, s, rep(q, (i) => { const a = (i - (q - 1) / 2) * 20; return L(`M${a},0C${a - 16},-18 ${a + 16},-30 ${a},-48S${a - 12},-72 ${a + 4},-84`, 9, CR, .85) + L(`M${a},0C${a - 16},-18 ${a + 16},-30 ${a},-48S${a - 12},-72 ${a + 4},-84`, 1.4, T, .35); }));

// ---------- Gente: cabeça redonda, olhos de conta. Centro do rosto em 0,0.
const GENTE = {
  hana: { cab: '#8a4b32', roupa: FO, avental: true },
  visita: { cab: '#4a4f63', roupa: AZ, capuz: true }
};
// ---------- O catálogo do Saku: olhos de conta, sobrancelhas curtas, bocas pequenas e mãos de luva.
const OLHOS_S = {
  conta: (x) => E(x, 2, 3.8, 5.4) + C(x - 1, 0, 1.4, CR), miudo: (x) => C(x, 3, 3) + C(x - 1, 2, 1, CR), grande: (x) => E(x, 1, 5.6, 7.4) + C(x - 2, -2, 2.2, CR) + C(x + 2, 4, 1, CR),
  brilhante: (x) => E(x, 1, 6, 7.6) + C(x - 2, -2, 2.6, CR) + C(x + 2.4, 3, 1.5, CR) + C(x - 2, 4, .8, CR), arco: (x) => L(`M${x - 6},4q6,-8 12,0`, 2.6), baixo: (x) => L(`M${x - 6},1q6,7 12,0`, 2.6),
  traco: (x) => L(`M${x - 6},2h12`, 2.8), meia: (x) => F(`M${x - 5},1h10q0,8 -5,8t-5,-8Z`, T) + L(`M${x - 7},1h14`, 2.4), aperto: (x) => L(x < 0 ? `M${x - 5},-3l9,5l-9,5` : `M${x + 5},-3l-9,5l9,5`, 2.6),
  redondo: (x) => C(x, 2, 6.5, CR, 1.8) + C(x, 2, 2.6), ponto: (x) => C(x, 2, 7, CR, 1.8) + C(x, 2, 1.4), espiral: (x) => L(`M${x},2q3,-3 3,1q-2,5 -6,1q-3,-6 4,-7q8,0 6,8`, 1.6)
};
const SOBR_S = { nada: null, reta: [0, 0], alta: [-3, -3], baixa: [2, 2], pena: [3, -4], brava: [-4, 4], uma: [-5, 1], triste: [2, -5], surpresa: [-6, -6] };
const sobrS = (s) => (SOBR_S[s] ? [-15, 15].map((x) => { const [fora, dentro] = SOBR_S[s], e = x < 0; return L(`M${x - 7},${-9 + (e ? fora : dentro)}L${x + 7},${-9 + (e ? dentro : fora)}`, 2.4); }).join('') : '');
const BOCAS_S = {
  leve: L('M-5,18q5,4 10,0', 2), reta: L('M-5,20h10', 2), sorriso: L('M-8,16q8,9 16,0', 2.2), riso: F('M-8,16q8,14 16,0Z', '#a5455a', 1.6), gargalhada: F('M-12,15q12,22 24,0Z', '#a5455a', 1.8) + E(0, 24, 5, 2.6, '#ee8f7a'),
  o: E(0, 20, 4.5, 6, '#a5455a', 1.6), ozinho: E(0, 20, 2.6, 3, '#a5455a', 1.4), aberta: E(0, 21, 8, 9, '#a5455a', 1.8), onda: L('M-7,22q3,-5 7,0t7,0', 2), triste: L('M-6,23q6,-7 12,0', 2.2),
  gato: L('M-9,17q4.5,6 9,0q4.5,6 9,0', 2), lingua: L('M-7,17q7,6 14,0', 2) + F('M0,20q7,0 6,6q-3,4 -6,0Z', '#ee8f7a', 1.4), dentes: F('M-8,16h16l-2,7h-12Z', CR, 1.6) + L('M-7,19.5h14M0,16v7', 1),
  torta: L('M-7,22q6,-6 14,-4', 2.2), bico: C(0, 19, 3, '#ee8f7a', 1.6), choro: F('M-9,25q9,-16 18,0q-9,-5 -18,0Z', '#a5455a', 1.6), baba: E(0, 19, 6, 5, '#a5455a', 1.6) + F('M5,20q6,6 2,11q-5,-2 -2,-11Z', '#a9d8e8', 1.2),
  mordida: L('M-6,19h12', 2) + F('M-3,19h6l-1.5,5h-3Z', CR, 1.2), grande: F('M-10,14q10,-4 20,0q-2,18 -10,18t-10,-18Z', '#a5455a', 1.8), cantinho: L('M-2,20q7,2 11,-5', 2.2)
};
const EFEITOS_S = {
  '-': '', rubor: E(-23, 14, 11, 6.5, '#ee6f6a', 0, .6) + E(23, 14, 11, 6.5, '#ee6f6a', 0, .6), lagrima: F('M22,9c8,16 10,26 2,27c-8,-1 -6,-14 -2,-27Z', '#a9d8e8', 1.4),
  rios: F('M-20,9c-8,16 -10,26 -2,27c8,-1 6,-14 2,-27ZM20,9c8,16 10,26 2,27c-8,-1 -6,-14 -2,-27Z', '#a9d8e8', 1.4), suor: F('M32,-22q10,16 2,19q-10,-2 -2,-19Z', '#a9d8e8', 1.4),
  brilhos: [[-46, -26], [48, -14], [40, -40]].map(([x, y]) => F(`M${x},${y - 8}l2,6l6,2l-6,2l-2,6l-2,-6l-6,-2l6,-2Z`, CR, 1.4)).join(''), sombra: L('M-16,-20v14M-8,-22v15M0,-23v15M8,-22v15M16,-20v14', 1.6, '#56679a'),
  coracoes: [[-48, -20], [46, -30]].map(([x, y]) => F(`M${x},${y}c-8,-12 -20,2 0,12c20,-10 8,-24 0,-12Z`, '#ee6f7a', 1.4)).join(''), pergunta: L('M38,-42q2,-10 10,-8q8,4 0,11q-4,3 -3,8M45,-23v1', 3),
  vapor: L('M40,20q14,-4 10,-14q-4,-8 6,-14', 3, CR), raiva: L('M22,-32l8,5M34,-35l-2,9M39,-26l-9,1', 2.4, '#a5455a'), notas: L('M42,-18v-20l10,-4v18', 2) + E(39, -18, 4, 3) + E(49, -22, 4, 3)
};
// família: cara de base | sobrancelhas | olhos | bocas | efeitos | inclinações
const FAMILIAS_S = {
  neutro: 'neutro|nada reta alta|conta miudo grande meia|leve reta ozinho bico|-|0 5 -5', calma: 'neutro|nada reta alta pena|baixo traco conta meia|leve gato cantinho reta|- vapor|0 -7 7',
  alegria: 'sorriso|nada alta reta|conta arco grande|sorriso riso gato leve|- rubor brilhos notas|0 8 -8', riso: 'sorriso|alta nada surpresa|arco aperto baixo|gargalhada grande riso dentes|- rubor lagrima notas|-10 10 -5',
  encanto: 'sorriso|alta pena nada|brilhante grande|ozinho sorriso aberta baba|brilhos coracoes rubor -|-8 8 0', surpresa: 'surpresa|surpresa alta|redondo ponto grande brilhante|o aberta grande ozinho|- suor brilhos|-6 0 6',
  susto: 'surpresa|surpresa pena|ponto redondo espiral|onda aberta dentes o|suor sombra -|0 -9 9', tristeza: 'chorando|triste pena|baixo conta traco meia|triste reta onda bico|- sombra lagrima|9 -9 12',
  choro: 'chorando|triste pena surpresa|baixo aperto brilhante|onda choro triste grande|rios lagrima|10 -10 0', vergonha: 'neutro|pena triste|baixo traco miudo aperto|ozinho onda mordida bico|rubor suor|11 -11 6',
  duvida: 'neutro|uma reta pena|conta meia miudo|torta reta bico cantinho|pergunta suor -|12 -12 8', gosto: 'sorriso|alta nada pena|arco baixo brilhante aperto|lingua baba sorriso aberta|rubor vapor brilhos coracoes|-9 9 0',
  raiva: 'neutro|brava baixa|conta miudo meia|triste reta dentes torta|raiva sombra -|0 6 -6', cansaco: 'neutro|pena baixa nada|traco meia baixo espiral|ozinho aberta onda reta|suor vapor sombra|13 -13 7',
  firme: 'neutro|brava reta baixa|conta grande brilhante|reta cantinho dentes leve|- brilhos suor|0 -5 5', saudade: 'chorando|triste pena alta|baixo brilhante conta|leve triste ozinho gato|- lagrima rubor|8 -8 14'
};
const EXP_S = {};
for (const [fam, linha] of Object.entries(FAMILIAS_S)) {
  const [base, S, O, B, X, G_] = linha.split('|').map((c) => c.split(' '));
  RP.arte.combinar('s' + fam, [S, O, B, X, G_], 40, undefined, 2).forEach(([s, o, b, fx, t], i) => { EXP_S[`${fam}.${i + 1}`] = { base: base[0], s, o, b, fx, t: Number(t) }; });
}
// Braços: [cotovelo x, y, mão x, y] do lado direito do papel; o esquerdo é o espelho.
const LUGARES_S = {
  nada: null, peito: [56, 110, 16, 90], coracao: [54, 116, 8, 100], junta: [56, 122, 10, 112], bochecha: [64, 92, 46, 26], boca: [52, 94, 14, 42], queixo: [50, 100, 18, 56], cabeca: [96, 46, 46, -36],
  erguida: [86, 94, 66, 26], acena: [92, 82, 84, 14], aponta: [66, 110, 94, 62], oferece: [70, 122, 86, 88], frente: [58, 122, 34, 92], cintura: [90, 100, 54, 124], cruzado: [64, 112, -22, 104]
};
const MAOS_S = {
  luva: F('M-13,-8C-6,-17 10,-15 15,-6C19,4 13,13 1,13S-18,5 -13,-8Z', PELE, 2.2) + L('M-4,-13q3,9 0,17M5,-13q4,9 2,18', 1.6), punho: C(0, 0, 13, PELE, 2.2) + L('M-7,-6h11M-7,0h12M-6,6h10', 1.6),
  aberta: F('M-10,10C-18,-2 -20,-14 -13,-13L-7,-4L-8,-22Q-3,-27 1,-21L2,-6L7,-22Q14,-24 13,-17L8,-3L17,-12Q22,-8 17,0L9,11Z', PELE, 2.2),
  aponta: C(0, 3, 11, PELE, 2.2) + F('M-4,-4V-22Q1,-27 5,-22V-4Z', PELE, 2.2) + L('M-5,4h10M-4,9h8', 1.4), concha: F('M-15,-6Q-16,14 1,14T16,-6Q8,4 1,3T-15,-6Z', PELE, 2.2)
};
const bracoS = ([ex, ey, mx, my], forma, pano, k) => `<g transform="scale(${k},1)">${L(`M44,100Q${ex},${ey} ${mx},${my}`, 23, T)}${L(`M44,100Q${ex},${ey} ${mx},${my}`, 18, pano)}<g transform="translate(${mx},${my})">${MAOS_S[forma]}</g></g>`;
const GESTOS_S = {};
RP.arte.combinar('sg', [Object.keys(LUGARES_S), Object.keys(MAOS_S), Object.keys(LUGARES_S), Object.keys(MAOS_S), [0, 3, -3, 6, -6]], 520,
  ([a, fa, b, fb]) => (a !== 'nada' || b !== 'nada') && a !== b && !(a === 'nada' && fa !== 'luva') && !(b === 'nada' && fb !== 'luva') && !(a === 'cruzado' && b === 'cruzado'), 2)
  .forEach(([a, fa, b, fb, t], i) => { GESTOS_S[`g.${i + 1}`] = { d: [a, fa], e: [b, fb], t }; });
function rosto(cara) {
  const v = EXP_S[cara];
  if (v) return OLHOS_S[v.o](-15) + OLHOS_S[v.o](15) + E(-23, 14, 8, 4.5, '#ee8f7a', 0, .5) + E(23, 14, 8, 4.5, '#ee8f7a', 0, .5) + sobrS(v.s) + BOCAS_S[v.b] + EFEITOS_S[v.fx];
  const olho = (x) => cara === 'sorriso' ? L(`M${x - 6},4q6,-8 12,0`, 2.6) : cara === 'chorando' ? L(`M${x - 6},1q6,7 12,0`, 2.6) : cara === 'surpresa' ? C(x, 2, 6, CR, 1.8) + C(x, 2, 2.6) : E(x, 2, 3.8, 5.4) + C(x - 1, 0, 1.4, CR);
  return olho(-15) + olho(15) + E(-23, 14, 8, 4.5, '#ee8f7a', 0, .5) + E(23, 14, 8, 4.5, '#ee8f7a', 0, .5) +
    (cara === 'sorriso' ? F('M-8,16q8,14 16,0Z', '#a5455a', 1.6) : cara === 'surpresa' ? E(0, 20, 4.5, 6, '#a5455a', 1.6) : cara === 'chorando' ? L('M-7,22q3,-5 7,0t7,0', 2) : L('M-5,18q5,4 10,0', 2)) +
    (cara === 'chorando' ? F('M-20,9c-8,16 -10,26 -2,27c8,-1 6,-14 2,-27ZM20,9c8,16 10,26 2,27c-8,-1 -6,-14 -2,-27Z', '#a9d8e8', 1.4) : '');
}
function pessoa(quem, cara = 'neutro', gesto) {
  const d = GENTE[quem], v = EXP_S[cara], g = GESTOS_S[gesto];
  const gira = (x) => v?.t ? `<g transform="rotate(${v.t} 0 40)">${x}</g>` : x;
  const corpo = F('M-56,130C-56,70 -36,44 0,44S56,70 56,130Z', d.roupa, 2) + (d.avental ? F('M-28,66H28L34,130H-34Z', CR, 1.8) + L('M-28,66L-16,46M28,66L16,46M-14,96h28', 1.8) : L('M0,50V130M-18,54L0,74L18,54', 1.8));
  const cabeca = (d.capuz ? C(0, -6, 52, d.roupa, 2) : C(0, -10, 48, d.cab, 2)) + E(0, 2, 40, 39, PELE, 2) +
    (quem === 'hana' ? F('M-40,0C-44,-44 44,-44 40,0C24,-6 20,-20 14,-24C4,-10 -20,-4 -40,0Z', d.cab, 1.8) + F('M-46,-18C-34,-60 34,-60 46,-18C20,-34 -20,-34 -46,-18Z', FO, 2) + F('M40,-30l22,-10l-6,16l12,8l-26,-4Z', FO, 1.8) : F('M-38,-10C-34,-42 34,-42 38,-10C22,-22 4,-18 -4,-30C-10,-18 -24,-12 -38,-10Z', d.cab, 1.8) + rep(5, (i) => F(`M${-50 + i * 25},${-34 + (i % 2) * 58}q-7,12 0,14q7,-2 0,-14Z`, '#a9d8e8', 1.2))) + rosto(cara);
  const bracos = g ? [['e', -1], ['d', 1]].map(([l, k]) => LUGARES_S[g[l][0]] ? bracoS(LUGARES_S[g[l][0]], g[l][1], d.roupa, k) : '').join('') : '';
  const figura = corpo + gira(cabeca) + bracos;
  return g?.t ? `<g transform="rotate(${g.t} 0 130)">${figura}</g>` : figura;
}
// Cada quadro tira do catálogo uma variação da cara pedida, com um gesto que combina.
const ATUA_S = { neutro: ['neutro', 'nada peito junta'], sorriso: ['alegria', 'nada peito oferece frente erguida'], surpresa: ['surpresa', 'boca peito bochecha coracao'], chorando: ['choro', 'coracao junta bochecha'] };
function atuar(quem, cara = 'neutro', semente = '', bracos = true) {
  if (EXP_S[cara]) return pessoa(quem, cara);
  const [fam, lugares] = ATUA_S[cara] || ATUA_S.neutro, l = lugares.split(' ');
  let h = 7; for (const ch of quem + cara + semente) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const rostos = Object.keys(EXP_S).filter((k) => k.startsWith(fam + '.'));
  const gestos = Object.keys(GESTOS_S).filter((k) => l.includes(GESTOS_S[k].d[0]) && l.includes(GESTOS_S[k].e[0]));
  return pessoa(quem, rostos[h % rostos.length], bracos ? gestos[(h >>> 5) % gestos.length] : undefined);
}
const mao = (x, y, s = 1) => G(x, y, s, F('M-18,-10C-8,-22 14,-20 20,-8C26,4 18,18 2,18S-24,6 -18,-10Z', PELE, 2.2) + L('M-6,-17q4,12 0,22M6,-17q5,12 2,24', 1.6));

// ---------- Objetos grandes
const transborda = () => F('M-70,8q-12,30 -2,34q10,-2 4,-32ZM48,16q-8,40 4,42q10,-4 6,-40ZM-14,28q-6,22 3,24q9,-3 4,-23Z', AM2, 1.6) + E(64, 76, 30, 8, AM2, 1.4);
const tigela = (nivel) => nivel === 'transbordando' ? tigela('cheia') + transborda() : nivel === 'quase' ? tigela('vazia') + E(2, 8, 46, 9, AM2, 1.6) : E(0, 70, 74, 12, T, 0, .2) + F('M-92,0C-88,54 -50,72 -32,72H32C50,72 88,54 92,0Z', '#b9533f', 2.6) + L('M-78,28q13,-12 26,0t26,0t26,0t26,0t26,0t26,0', 3.4, CR) + E(0, 0, 92, 30, CR, 2.6) +
  (nivel === 'cheia' ? E(0, 1, 80, 23, AM2, 2) + L('M-56,0q14,-12 28,0t28,0M-30,10q14,-10 28,0t28,0', 3.4, CR) + C(30, -4, 13, CR, 1.8) + C(30, -4, 6, '#f08a3c') + F('M-52,-10l18,-4l-2,14l-18,2Z', FO, 1.8) + F('M0,-16l20,2l-10,10Z', FO, 1.6) + vapor(0, -12, 1) :
    nivel === 'metade' ? E(0, 4, 74, 18, '#efe3c2', 1.4) + E(0, 9, 52, 11, AM2, 2) + L('M-22,9q11,-7 22,0t22,0', 3, CR) + vapor(0, 0, .5, 2) :
      E(0, 4, 72, 18, '#efe3c2', 1.6) + E(0, 7, 34, 8, 'none', 1.4) + C(-4, 7, 4, AM2) + L('M24,2l10,5M-40,8l8,3', 2.4, FO)) + L('M-60,-8q10,-8 26,-10', 4, '#ffffff', .7);
const hashi = (x, y, rot) => `<g transform="translate(${n(x)},${n(y)}) rotate(${rot})">` + F('M-70,-9H70L68,-4L-70,-3Z', '#a8653f', 1.6) + F('M-70,5H70L68,10L-70,11Z', '#a8653f', 1.6) + '</g>';
// faca: 'cabo' (certa), 'lamina' (mão no fio, cabo batendo na tábua) ou 'sem'
const faca = (como) => {
  if (como === 'sem') return mao(-6, -6, 1.2);
  if (como === 'colher') return `<g transform="rotate(8)">${R(-30, -6, 84, 12, '#a8653f', 2, 6)}${E(72, 0, 24, 16, '#c9925f', 2.4)}${mao(-22, 0, 1.05)}</g>`;
  if (como === 'ponta') return `<g transform="translate(10,-30) rotate(92)">${F('M-8,-16H96C104,-4 96,14 72,18H-8Z', '#d9e2e8', 2.4)}${R(-72, -13, 66, 26, '#8a4b32', 2.4, 10)}${mao(70, 2, 1.1)}</g>`;
  if (como === 'duas') return faca('cabo') + `<g transform="translate(70,-18) scale(.9)">${faca('cabo')}</g>`;
  const lamina = F('M-8,-16H96C104,-4 96,14 72,18H-8Z', '#d9e2e8', 2.4) + L('M2,-8H86', 3, '#ffffff') + L('M0,11H70', 1.4, '#8c9aa6');
  const cabo = R(-72, -13, 66, 26, '#8a4b32', 2.4, 10) + C(-52, 0, 3.4, AM) + C(-26, 0, 3.4, AM);
  return como === 'cabo' ? `<g transform="translate(-8,0) rotate(14)">${lamina}${cabo}${mao(-50, 1, 1.05)}</g>` : `<g transform="translate(14,-24) rotate(-128)">${lamina}${cabo}${mao(48, 2, 1.25)}</g>`;
};
// Onde fica o pulso em cada jeito de segurar, nas medidas de faca().
const MAO_FACA = { cabo: [-57, -10], lamina: [-14, -63], ponta: [6, 40], colher: [-22, -3], sem: [-6, -6], duas: [-57, -10] };
const panela = (fogo) => R(-80, 56, 160, 16, '#6f6a70', 2.4, 4) + L('M-50,56v-10M0,56v-10M50,56v-10', 7) + (fogo === 'baixo' ? rep(7, (i) => F(`M${-66 + i * 20},56q6,-16 12,0Z`, '#5a8fe0', 1.4)) :
  fogo === 'alto' ? [-116, -96, -76, -46, -16, 14, 44, 64, 84].map((x, i) => F(`M${x},70C${x - 14},40 ${x + 14},36 ${x + 6},${i % 2 ? -6 : 16}C${x + 30},26 ${x + 40},50 ${x + 26},70Z`, i % 2 ? '#f08a3c' : AM, 2)).join('') : fogo ? rep(7, (i) => { const x = -60 + i * 20, h = 30 + (i % 2) * 12; return F(`M${x - 12},56C${x - 16},36 ${x},34 ${x},${56 - h}C${x + 4},34 ${x + 16},38 ${x + 12},56Z`, '#f08a3c', 1.6) + F(`M${x - 5},56C${x - 7},44 ${x},42 ${x},${70 - h}C${x + 2},44 ${x + 7},46 ${x + 5},56Z`, AM); }) : rep(7, (i) => C(-60 + i * 20, 52, 3, '#4a464d'))) +
  R(-98, -40, 22, 14, '#4a5b52', 2.2, 6) + R(76, -40, 22, 14, '#4a5b52', 2.2, 6) + F('M-82,-48H82V14C82,30 66,36 50,36H-50C-66,36 -82,30 -82,14Z', '#5f7d6c', 2.6) + E(0, -48, 82, 17, '#4a5b52', 2.6) + E(0, -48, 72, 12, AM2) + rep(8, (i) => C(-56 + i * 16, -50 - (i * 7) % 11, 5 + (i % 3) * 3, CR, 1.4)) + L('M-66,-24v34', 5, '#ffffff', .45) + vapor(0, -62, 1.05, 4);
const escala = (W, H, w, h) => Math.min(W / w, H / h);
const balcao = (W, H) => parede(W, H) + madeira(W, H * .72, H);

const DESENHOS = {
  '1-1': (W, H, e) => R(0, 0, W, H, AZ2) + bolhas(W, H, AZ) + janela(W * .56, H * .08, W * .36, H * .42, e.lua) + R(W * .06, H * .18, W * .42, H * .5, AM, 2.4, 6) + rep(3, (i) => R(W * .07 + i * W * .137, H * .18, W * .125, H * .2, '#b9533f', 1.8, 4)) + rep(3, (i) => lanterna(W * (.12 + i * .3), H * .1)) + G(W * .27, H * .56, escala(W, H, 420, 300), atuar('hana', 'sorriso', '1-1')) + madeira(W, H * .7, H) + G(W * .7, H * .76, escala(W, H, 520, 380), tigela('cheia')),
  '1-2': (W, H, e) => parede(W, H, '#fbe6c0') + G(W * .5, H * .52, escala(W, H, 164, 220), atuar('hana', e.cara, '1-2', false)) + mao(W * .36, H * .86, escala(W, H, 170, 260)) + mao(W * .64, H * .86, escala(W, H, 170, 260)) + L(`M${n(W * .36)},${n(H * .86)}q${n(W * .14)},${n(H * .08)} ${n(W * .28)},0`, 4, CR),
  '1-3': (W, H, e) => R(0, 0, W, H, CB) + bolhas(W, H, AM) + G(W * .5, H * .55, escala(W, H, 200, 210), F('M-86,-70Q-40,-82 0,-68Q40,-82 86,-70V70Q40,58 0,72Q-40,58 -86,70Z', CR, 2.6) + L('M0,-68V72', 2) + rep(6, (i) => L(`M-70,${-46 + i * 17}q28,-6 56,0M14,${-46 + i * 17}q28,-6 56,0`, 2, T, .6)) + (e.mancha === 'tinta' ? F('M16,-18c14,-14 40,-8 36,12c22,2 18,30 -4,24c-4,22 -36,20 -32,0c-20,0 -20,-30 0,-36Z', '#2f4a9c', 0, .85) : e.mancha === 'rasgo' ? F('M86,-12L40,-2L52,14L22,22L48,30L30,46L86,52Z', CB, 2) : e.mancha === 'desenho' ? L('M22,18q4,-30 26,-20l8,-12l4,16q14,14 -4,28q-20,12 -34,-12M34,8v4M50,8v4M40,20q6,6 12,0', 2.6, '#8a4b32') : e.mancha ? F('M14,-10c10,-24 48,-18 46,6c18,8 6,34 -12,26c-8,20 -40,12 -34,-6c-18,-4 -16,-24 0,-26Z', '#b9772f', 0, .75) + L('M20,4c4,-18 32,-16 34,0c8,12 -6,24 -18,14', 1.6, '#8a4b32') : '')),
  '2-1': (W, H, e) => { const s = escala(W, H, 340, 230), f = s * 1.15, mx = W * .42, my = H * .62;
    // O braço sai do ombro da Hana, passa por baixo da lâmina e chega na mão que segura.
    const braco = ([x, y], lado = -1) => { const hx = mx + x * f, hy = my + y * f, ax = W * .7 + lado * 34 * s, ay = H * .42 + 92 * s, d = `M${n(ax)},${n(ay)}Q${n((ax + hx) / 2)},${n(Math.max(ay, hy) + 16 * s)} ${n(hx)},${n(hy)}`; return L(d, 26 * s, T) + L(d, 26 * s - 5, FO); };
    return parede(W, H, '#fbe6c0') + G(W * .7, H * .42, s * 1.1, atuar('hana', e.cara, '2-1', false)) + madeira(W, H * .66, H) + R(W * .1, H * .72, W * .64, H * .16, '#dcae74', 2.4, 10) + rep(5, (i) => E(W * .2 + i * 9 * s, H * .76 + (i % 2) * 5, 10 * s, 6 * s, FO, 1.4)) + braco(MAO_FACA[e.faca] || MAO_FACA.cabo) + (e.faca === 'duas' ? braco([19, -27], 1) : '') + G(mx, my, f, faca(e.faca)) + (!['sem', 'colher'].includes(e.faca) ? onoma('toc toc', Math.max(W * .2, 56), H * (e.faca === 'lamina' ? .55 : .3), Math.max(18, 30 * s), '#8a4b32') : ''); },
  '2-2': (W, H, e) => R(0, 0, W, H, '#f4cf8a') + bolhas(W, H, CB) + G(W * .5, H * (e.legenda ? .48 : .62), escala(W, H, 215, 215), panela(e.fogo)) + (e.fogo === false ? '' : onoma('blop blop', e.legenda ? Math.max(W * .22, 58) : W * .5, H * (e.legenda ? .14 : .93), Math.min(22, W / 7))),
  '2-3': (W, H, e) => R(0, 0, W, H, CB) + bolhas(W, H, AM) + R(W * .18, H * .08, W * .64, H, AZ2, 3, 8) + L(rep(20, (i) => `M${n(W * .2 + (i * 29) % (W * .6))},${n(H * .1 + (i * 47) % (H * .8))}l-4,16`), 1.6, '#a9d8e8', .8) + G(W * .5, H * .54, escala(W, H, 170, 230), atuar('visita', e.cara, '2-3')),
  '3-1': (W, H, e) => R(0, 0, W, H, e.fogo === 'alto' ? '#f4b27a' : e.fogo ? '#f6d596' : '#cfd3d8') + bolhas(W, H, e.fogo ? CB : AZ) + G(W * .5, H * (e.legenda ? .48 : .62), escala(W, H, 230, 200), panela(e.fogo)) + (e.fogo === false ? '' : onoma('blop blop', W < H ? W * .5 : Math.max(W * .23, 68), H * (e.legenda ? .32 : W < H ? .93 : .2), Math.min(24, W / 8))),
  '3-2': (W, H, e) => { const sobe = e.legenda ? .16 : 0; return balcao(W, H) + G(W * .5, H * (.64 - sobe), escala(W, H, 210, 220), tigela(e.nivel)) + mao(W * .12, H * (.72 - sobe), escala(W, H, 200, 220)) + mao(W * .88, H * (.72 - sobe), escala(W, H, 200, 220)); },
  '3-3': (W, H, e) => parede(W, H, '#fbe6c0') + G(W * .5, H * .46, escala(W, H, 140, 220), atuar('visita', e.cara, '3-3')) + madeira(W, H * .76, H) + G(W * .5, H * .83, escala(W, H, 250, 350), tigela('cheia')),
  '3-4': (W, H, e) => R(0, 0, W, H, PELE) + bolhas(W, H, '#ee8f7a') + G(W * .5, H * .46, escala(W, H, 82, 74), rosto(EXP_S[e.cara] ? e.cara : Object.keys(EXP_S).filter((k) => k.startsWith((ATUA_S[e.cara] || ATUA_S.neutro)[0] + '.'))[2])) + L(`M0,${n(H * .1)}q${n(W * .3)},${n(H * .1)} ${n(W * .5)},0t${n(W * .5)},0`, 14, GENTE.visita.cab),
  '4-1': (W, H, e) => { const s = escala(W, H, 280, 200); return parede(W, H, '#f6d596') + G(W * .5, H * .46, s * 1.05, atuar('visita', 'sorriso', '4-1', false)) + madeira(W, H * .82, H) + G(W * .5, H * .66, s * .72, tigela(e.nivel), e.nivel === 'cheia' ? '' : ' rotate(-16)') + mao(W * .5 - 66 * s, H * .7, s * 1.2) + mao(W * .5 + 66 * s, H * .66, s * 1.2) + onoma(e.nivel === 'cheia' ? 'hmm...' : 'glup glup', Math.max(W * .18, Math.max(14, 26 * s) * 2.7), H * .3, Math.max(14, 26 * s)); },
  '4-2': (W, H, e) => balcao(W, H) + G(W * .5, H * .68, escala(W, H, 200, 220), tigela(e.nivel)) + hashi(W * .5, H * .94, -3) + onoma('toc', W * .24, H * .3, Math.min(30, W / 6), '#8a4b32'),
  '4-3': (W, H, e) => R(0, 0, W, H, CB) + madeira(W, 0, H) + (e.par === 'nenhum' ? '' : hashi(W * .5, H * .36, -12)) + (e.par === 'tres' ? hashi(W * .5, H * .5, -12) + hashi(W * .5, H * .64, -12) : e.par === 'cruzado' ? hashi(W * .5, H * .36, 28) : e.par === 'nenhum' ? '' : e.par ? hashi(W * .5, H * .64, -12) + L(`M${n(W * .12)},${n(H * .8)}l-10,8M${n(W * .88)},${n(H * .5)}l10,-8`, 3, CR) : '') + vapor(W * .5, H * .22, .7, 2),
  '4-4': (W, H, e) => { const s = escala(W, H, 320, 240), x = W * .34; return R(0, 0, W, H, AZ2) + bolhas(W, H, AZ) + janela(W * .6, H * .1, W * .3, H * .38, e.lua) + F(`M${n(W * .6)},${n(H * .48)}L${n(x - 80 * s)},${n(H)}H${n(x + 100 * s)}L${n(W * .9)},${n(H * .48)}Z`, AM, 0, .2) + (e.sombra === 'gato' ? G(x + 6 * s, H * .5, s * 1.3, C(0, 0, 26, '#10152c', 0, .92) + F('M-24,-12L-22,-42L-6,-24ZM24,-12L22,-42L6,-24Z', '#10152c', 0, .92) + F('M-28,60C-28,30 -16,20 0,20S28,30 28,60Z', '#10152c', 0, .92)) : e.sombra === 'duas' ? [-60, 90].map((d) => G(x + d * s, H * .44, s * 1.1, C(0, 0, 36, '#10152c', 0, .92) + F('M-52,130C-52,66 -30,30 0,30S52,66 52,130Z', '#10152c', 0, .92))).join('') : e.sombra ? G(x - 26 * s, H * .4, s * 1.35, C(6, -36, 17, '#10152c', 0, .92) + L('M-10,-46L26,-30', 4, '#10152c') + C(0, 0, 38, '#10152c', 0, .92) + F('M-58,130C-58,66 -32,32 0,32S58,66 58,130Z', '#10152c', 0, .92)) : '') + G(x, H * .92, s, R(-52, -116, 12, 116, '#a8653f', 2, 4) + R(40, -116, 12, 116, '#a8653f', 2, 4) + R(-44, -112, 88, 14, '#a8653f', 2, 5) + R(-44, -84, 88, 12, '#a8653f', 2, 5) + R(-58, -40, 116, 16, '#c9825b', 2.2, 6) + L('M-44,-24L-50,20M44,-24L50,20', 9, '#a8653f')) + madeira(W, H * .86, H) + G(W * .74, H * .84, s * .5, tigela('cheia')); }
};
function lanterna(x, y) { return L(`M${n(x)},0V${n(y - 14)}`, 1.6, CR) + E(x, y, 13, 16, '#f08a3c', 1.8) + L(`M${n(x - 12)},${n(y)}h24`, 1.2); }

// ---------- Autores: os dois juntos.
const retrato = (h = 'neutro') => {
  const cara = h === 'assustado' ? 'surpresa' : h === 'sorriso' ? 'sorriso' : 'neutro';
  const sob = h === 'serio' ? 'M-22,-10l14,4M8,-6l14,-4' : h === 'triste' ? 'M-22,-6l14,-5M8,-11l14,5' : h === 'assustado' ? 'M-22,-13h13M9,-13h13' : 'M-21,-9q6,-3 12,0M9,-9q6,-3 12,0';
  const boca = h === 'triste' ? C(0, 20, 9, PELE) + L('M-6,22q6,-7 12,0', 2) : h === 'serio' ? C(0, 20, 9, PELE) + L('M-6,20h12', 2.2) : '';
  const corpo = (c) => F('M-44,100C-44,56 -28,40 0,40S44,56 44,100Z', c, 2);
  const rin = corpo('#b9533f') + F('M-48,26C-56,-58 56,-58 48,26L34,30H-34Z', '#2f2a3a', 2) + E(0, 2, 37, 38, PELE, 2) + F('M-38,-6C-36,-40 36,-40 38,-6L20,-20L-38,-6Z', '#2f2a3a', 1.6) + rosto(cara) + boca + L(sob, 2.4) + L('M-27,2a12,11 0 1 0 24,0a12,11 0 1 0 -24,0M3,2a12,11 0 1 0 24,0a12,11 0 1 0 -24,0M-3,0h6', 1.8) + L('M30,-30L52,-48', 5, AM2);
  const saku = corpo(FO) + C(0, -8, 45, '#8a6a45', 2) + rep(7, (i) => C(-38 + i * 13, -36 - (i % 2) * 8, 12, '#8a6a45', 1.6)) + E(0, 4, 38, 37, PELE, 2) + F('M-38,-4C-34,-36 34,-40 38,-2C24,-14 14,-8 6,-22C-6,-8 -22,-14 -38,-4Z', '#8a6a45', 1.6) + rosto(cara) + boca + L(sob, 2.4) + L('M-8,30q8,4 16,0', 1, T, .5);
  return `<svg viewBox="-86 -86 172 172" aria-hidden="true">${R(-86, -86, 172, 172, AM)}${G(34, 16, .86, saku)}${G(-34, 8, .86, rin)}</svg>`;
};

// ---------- Opções
const op = (id, rotulo, muda, palavras, extra) => ({ id, rotulo, muda, palavras, ...extra });
const FACA = [op('cabo', 'Faca pelo cabo', { faca: 'cabo' }, ['pelo cabo', 'cabo', 'segura direito']), op('lamina', 'Faca pela lâmina', { faca: 'lamina' }, ['lamina', 'pelo fio']), op('ponta', 'Faca de ponta', { faca: 'ponta' }, ['pela ponta', 'de ponta']), op('colher', 'Colher de pau', { faca: 'colher' }, ['colher']), op('duasfacas', 'Duas facas', { faca: 'duas' }, ['duas facas']), op('semfaca', 'Sem a faca', { faca: 'sem' }, ['sem faca', 'sem a faca', 'tira a faca'])];
const FOGO = [op('fogobaixo', 'Fogo baixo', { fogo: 'baixo' }, ['fogo baixo', 'fogo fraco']), op('fogoalto', 'Fogo alto', { fogo: 'alto' }, ['fogo alto', 'fogo forte', 'labareda']), op('aceso', 'Fogo aceso', { fogo: true }, ['acend', 'aceso', 'com fogo', 'liga o fogo', 'chama']), op('apagado', 'Fogo apagado', { fogo: false }, ['apag', 'sem fogo', 'deslig'])];
const NIVEL = [op('transbordando', 'Transbordando', { nivel: 'transbordando' }, ['transbord']), op('quase', 'Só um restinho', { nivel: 'quase' }, ['restinho', 'um gole', 'quase nada']), op('cheia', 'Tigela cheia', { nivel: 'cheia' }, ['cheia', 'enche']), op('metade', 'Pela metade', { nivel: 'metade' }, ['metade', 'meio cheia']), op('vazia', 'Tigela vazia', { nivel: 'vazia' }, ['vazia', 'esvazia', 'sem sopa'])];
const CARA = [op('furiosa', 'Com raiva', { cara: 'raiva.2' }, ['raiva', 'brav']), op('encanto', 'Encantada', { cara: 'encanto.4' }, ['encantad', 'brilho nos olhos']), op('sono', 'Exausta', { cara: 'cansaco.2' }, ['sono', 'cansad', 'exaust']), op('vergonha', 'Com vergonha', { cara: 'vergonha.5' }, ['vergonha', 'coradinh', 'timid']), op('desconfiada', 'Desconfiada', { cara: 'duvida.2' }, ['desconfiad', 'duvida']), op('sorri', 'Sorrindo', { cara: 'sorriso' }, ['sorri', 'feliz']), op('chora', 'Chorando', { cara: 'chorando' }, ['chor', 'lagrima']), op('surpresa', 'Surpresa', { cara: 'surpresa' }, ['surpres', 'assust', 'susto']), op('calma', 'Cara calma', { cara: 'neutro' }, ['calm', 'seri', 'neutr'])];
const LUA = [op('crescente', 'Lua crescente', { lua: 'crescente' }, ['crescente']), op('vermelha', 'Lua vermelha', { lua: 'vermelha' }, ['lua vermelha', 'lua de sangue']), op('duasluas', 'Duas luas', { lua: 'duas' }, ['duas luas']), op('luanova', 'Lua apagada', { lua: 'nova' }, ['lua nova', 'lua apagada', 'lua preta']), op('cheialua', 'Lua cheia', { lua: 'cheia' }, ['lua cheia']), op('minguante', 'Lua minguante', { lua: 'minguante' }, ['minguante', 'meia lua']), op('semlua', 'Sem lua', { lua: 'sem' }, ['sem lua', 'tira a lua'])];
const MANCHA = [op('tinta', 'Mancha de tinta', { mancha: 'tinta' }, ['mancha de tinta', 'tinta azul']), op('rasgo', 'Página rasgada', { mancha: 'rasgo' }, ['rasgad', 'rasga']), op('desenho', 'Um rabisco', { mancha: 'desenho' }, ['rabisco', 'desenho na pagina']), op('mancha', 'Com a mancha', { mancha: true }, ['com mancha', 'com a mancha', 'suja']), op('limpo', 'Página limpa', { mancha: false }, ['sem mancha', 'limpa', 'tira a mancha'])];
const PAR = [op('nenhum', 'Sem hashi', { par: 'nenhum' }, ['sem hashi', 'sem palito']), op('trespares', 'Três pares', { par: 'tres' }, ['tres pares', 'tres par']), op('cruzado', 'Hashi cruzados', { par: 'cruzado' }, ['cruzad', 'em x']), op('um', 'Só um par', { par: false }, ['um par', 'so um', 'tira o segundo']), op('dois', 'Dois pares', { par: true }, ['dois', 'segundo par'])];
const QUEBRA = {
  faca: ['Kenta', 'Ela vai perder os dedos?!'], fogo: ['Mei', 'O caldo ferve sem fogo?'], nivel: ['Kenta', 'A sopa some e volta?'], cara: null,
  lua: ['Kiyo', 'A lua mudou no meio da noite.'], mancha: ['Mei', 'Cadê a mancha da mãe no caderno?'], par: ['Kiyo', 'Cadê o segundo par? Não entendi o fim.']
};
// Num quadro certo, mudar um objeto quebra; mudar a cara, não.
function q(t, alt, comento, estado, assuntos, extra = {}) {
  const opcoes = [];
  for (const [nome, lista] of assuntos) for (const o of lista) opcoes.push(!extra.erro && QUEBRA[nome] && Object.entries(o.muda).some(([k, v]) => estado[k] !== v) ? { ...o, quebra: QUEBRA[nome] } : o);
  if (extra.fala) opcoes.push(op('calar', 'Sem fala', {}, ['tira a fala', 'tira o balao', 'sem fala', 'silencio'], { fala: [] }));
  return { t, alt, comento, estado, fala: [], ...extra, opcoes };
}
const quadros = {
  '1-1': q('alto', 'O balcão da Hana à noite, sob a lua cheia', 'O balcão abrindo. Primeiro: é a sétima lua. Segundo: ela está sozinha.', { lua: 'cheia' }, [['lua', LUA]], { titulo: 'Cozinha das Nove Luas', sub: 'Capítulo 7: A sétima lua' }),
  '1-2': q('meio', 'Hana amarra o avental', 'O avental era da mãe. Eu... talvez tenha desenhado o nó torto.', { cara: 'neutro' }, [['cara', CARA]]),
  '1-3': q('meio', 'O caderno de receitas com uma mancha', 'O caderno da mãe, Fumi. A mancha cobre um ingrediente.', { mancha: true }, [['mancha', MANCHA]], { fala: [['Hana', 'A mancha que a mãe deixou.', 'te']] }),
  '2-1': q('cheio', 'Hana pica cebolinha', 'Ela cortando. O som é importante.', { faca: 'cabo', cara: 'sorriso' }, [['faca', FACA], ['cara', CARA]]),
  '2-2': q('meio', 'A panela no fogo', 'O caldo de três dias. Não mexam no tempo.', { fogo: true }, [['fogo', FOGO]]),
  '2-3': q('meio', 'Um homem encharcado à porta', 'O visitante da lua. Chegou molhado, talvez com fome.', { cara: 'neutro' }, [['cara', CARA]], { fala: [['Visitante', 'Ainda dá tempo?', 'te']] }),
  '3-1': q('cheio', 'O caldo ferve', 'Aqui o caldo sobe. Dá pra sentir o cheiro? Talvez.', { fogo: false }, [['fogo', FOGO]], { erro: true }),
  '3-2': q('meio', 'A tigela é servida', 'A tigela. Desenhei devagar. Bem devagar.', { nivel: 'vazia' }, [['nivel', NIVEL]], { erro: true, fala: [['Hana', 'Cuidado, está quente.', 'te']] }),
  '3-3': q('meio', 'O visitante prova', 'Primeira colherada. Sem adjetivo, por favor.', { cara: 'surpresa' }, [['cara', CARA]]),
  '3-4': q('cheio', 'Close nos olhos do visitante, com lágrimas', 'Só os olhos. Aqui o texto tem que sair da frente.', { cara: 'chorando' }, [['cara', CARA]]),
  '4-1': q('cheio', 'O visitante vira a tigela', 'Ele bebe até o fim. Falta de modos é elogio.', { nivel: 'vazia' }, [['nivel', NIVEL]]),
  '4-2': q('meio', 'A tigela volta ao balcão', 'Ele pousa a tigela. Toc.', { nivel: 'cheia' }, [['nivel', NIVEL]], { erro: true }),
  '4-3': q('meio', 'Dois pares de hashi lado a lado', 'Dois pares. Ela pôs o segundo sem pensar.', { par: true }, [['par', PAR]]),
  '4-4': { t: 'alto', alt: 'A cadeira vazia da mãe, com uma sombra sentada na parede', comento: 'A cadeira da mãe. Última página.', porque: 'A cadeira está vazia. A Hana é que não a vê vazia.', fala: [['Hana', 'Mãe.', 'te']], estado: { sombra: true, lua: 'cheia' }, opcoes: [
    op('semsombra', 'Tirar a sombra', { sombra: false }, ['tira a sombra', 'sem sombra', 'apaga a sombra']), op('comsombra', 'Com a sombra', { sombra: true }, ['com sombra', 'com a sombra']),
    ...LUA.map((o) => o.muda.lua === 'cheia' ? o : { ...o, quebra: QUEBRA.lua }), op('calar', 'Sem fala', {}, ['tira a fala', 'sem fala', 'silencio'], { fala: [] })
  ] }
};
// estado.fundo: nos quadros de passagem, outro canto da mesma cozinha atrás de quem está em cena.
const desenhar = (id, estado, W, H) => {
  // estado.abre: nas edições sorteadas a abertura alterna entre os três pontos de vista, sempre com a lua à vista.
  let x; CEN = FUNDOS[estado.fundo] || null; try { x = ((id === '1-1' && ABERTURAS[estado.abre]) || DESENHOS[id])(W, H, estado); } finally { CEN = null; }
  return svg(W, H, x + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : ''));
};
// ---------- Capítulos 8 e 9: o mesmo balcão em outro dia. Nada aqui é lua, faca, tigela ou hashi, para não virar pista.
const FUNDOS = {
  potes: (W, H) => R(0, H * .2, W, 7, '#a8653f', 1.8) + rep(Math.ceil(W / 46), (i) => { const h = 18 + (i * 11) % 15; return R(8 + i * 46, H * .2 - h, 24, h, [FO, CB, AZ][i % 3], 1.8, 5) + R(12 + i * 46, H * .2 - h - 5, 16, 6, '#a8653f', 1.4, 2); }),
  conchas: (W, H) => L(`M0,${n(H * .08)}H${W}`, 5, '#a8653f') + [.08, .2, .8, .92].map((p, i) => L(`M${n(W * p)},${n(H * .08)}v${n(H * (.14 + (i % 2) * .05))}`, 4, '#6f6a70') + E(W * p, H * (.25 + (i % 2) * .05), 11, 9, '#8c9aa6', 1.8)).join(''),
  cortina: (W, H) => rep(5, (i) => F(`M${n(i * W / 5)},0h${n(W / 5 - 4)}v${n(H * .16)}q${n(-W / 10)},12 ${n(-W / 5 + 4)},0Z`, i % 2 ? '#b9533f' : FO, 1.8)),
  azulejo: (W, H) => L(rep(Math.ceil(W / 30), (i) => `M${i * 30},0V${n(H * .66)}`) + rep(Math.ceil(H * .66 / 30), (i) => `M0,${i * 30}H${W}`), 1.6, T, .28) + rep(8, (i) => F(`M${(i * 90 + 30) % Math.ceil(W / 30) * 30 % W},${(i % 3) * 60}h30v30h-30Z`, AZ, 0, .3)),
  plantas: (W, H) => [.1, .9].map((p, i) => G(W * p, H * .5, Math.min(1, H / 200), [-26, -8, 10, 28].map((a) => `<g transform="rotate(${a + i * 6})">` + F('M0,0Q-10,-22 0,-48Q10,-22 0,0Z', FO, 1.6) + '</g>').join('') + F('M-16,-4H16L11,22H-11Z', '#b9533f', 2))).join(''),
  lampioes: (W, H) => lanterna(W * .12, H * .16) + lanterna(W * .88, H * .26),
  chuva: (W, H) => R(W * .04, H * .08, W * .24, H * .42, '#8fa8c0', 2.6, 6) + L(rep(14, (i) => `M${n(W * .06 + (i * 17) % (W * .2))},${n(H * .12 + (i * 29) % (H * .32))}l-3,11`), 1.6, CR, .9) + L(`M${n(W * .16)},${n(H * .08)}v${n(H * .42)}`, 3)
};
// cores: troca o fundo liso; luz: a hora do dia por cima de tudo; q: [fundo, corte [zoom, x, y], espelhar] por quadro.
const DIAS = {
  8: { cores: { [CR]: '#e4f1e4', '#fbe6c0': '#d6ebe2', [CB]: '#8f9f86', [AM]: '#cfe3d0', '#f6d596': '#cfe6da', [PELE]: '#fde0c4', '#f4cf8a': '#c4dccb', [AZ2]: '#4b6a78' }, luz: ['#fff3c4', .1],
    q: { '1-2': ['', [1.12, .5, .6]], '1-3': ['plantas', [1.15, .5, .45]], '2-1': ['azulejo', [1.14, .5, .62], 1], '2-2': ['chuva', [1.1, .4, .55]], '3-1': ['azulejo', [1.14, .55, .55]], '3-2': ['', [1.25, .5, .45]], '3-3': ['potes', [1.18, .5, .42]], '4-1': ['potes', [1.12, .5, .55], 1], '4-2': ['plantas', [1.18, .5, .55]], '4-3': ['conchas', [1.14, .5, .6], 1] } },
  9: { cores: { [CR]: '#f3dcd8', '#fbe6c0': '#eccfc6', [CB]: '#9a6a78', [AM]: '#e8b8a0', '#f6d596': '#e6b9ac', '#f4cf8a': '#d9a08c', '#cfd3d8': '#b9b3c8', [AZ2]: '#2b2a55' }, luz: ['#5a2a6e', .14],
    q: { '1-2': ['lampioes', [1.14, .5, .5]], '1-3': ['chuva', [1.16, .5, .45]], '2-1': ['cortina', [1.22, .5, .6]], '2-2': ['', [1.22, .5, .55], 1], '2-3': ['potes', [1.18, .3, .65]], '3-1': ['cortina', [1.1, .45, .58]], '3-2': ['conchas', [1.12, .5, .55]], '3-3': ['', [1.12, .55, .6]], '4-1': ['', [1.2, .56, .45]], '4-2': ['lampioes', [1.14, .5, .55]], '4-3': ['', [1.14, .5, .5], 1], '5-1': ['conchas', [1.2, .5, .6]], '5-2': ['cortina', [1.2, .5, .6], 1], '5-3': ['potes', [1.25, .5, .45]] } }
};
// Aberturas próprias. A lua continua grande e à vista: é o que se mexe nelas.
const ABERTURAS = {
  // Capítulo 8: de dentro do balcão, olhando a rua molhada pela janela.
  8: (W, H, e) => { const s = escala(W, H, 320, 260); return R(0, 0, W, H, '#7a5c52') + R(W * .08, H * .06, W * .84, H * .62, '#4b6a78', 3, 12) + rep(9, (i) => C(W * .12 + (i * 43) % (W * .76), H * .1 + (i * 31) % (H * .3), 1.3, CR)) + lua(W * .34, H * .24, 30 * s, e.lua) +
    F(`M${n(W * .08)},${n(H * .68)}V${n(H * .48)}l${n(W * .12)},${n(-H * .08)}l${n(W * .12)},${n(H * .08)}v${n(-H * .05)}h${n(W * .22)}v${n(H * .09)}l${n(W * .16)},${n(-H * .12)}l${n(W * .22)},${n(H * .1)}V${n(H * .68)}Z`, '#2b3f52', 2) + rep(5, (i) => R(W * (.14 + i * .17), H * .54 + (i % 2) * 8, 9 * s, 12 * s, AM, 1.4, 2)) +
    L(`M${n(W * .5)},${n(H * .06)}V${n(H * .68)}`, 6) + rep(4, (i) => F(`M${n(W * .08 + i * W * .21)},${n(H * .06)}h${n(W * .2)}v${n(H * .09)}q${n(-W * .1)},14 ${n(-W * .2)},0Z`, '#b9533f', 1.8)) +
    madeira(W, H * .62, H) + G(W * .78, H * .54, s * .92, atuar('hana', 'neutro', '8-abre', false)) + G(W * .26, H * .7, s * .55, tigela('cheia')) + G(W * .52, H * .73, s * .38, tigela('vazia')); },
  // Capítulo 9: os telhados, a lua enorme e a janela da cozinha acesa numa água-furtada. O título fica embaixo.
  9: (W, H, e) => { const s = escala(W, H, 320, 260); return R(0, 0, W, H, '#2b2a55') + bolhas(W, H, AZ, 6) + rep(16, (i) => C((i * 79 + 11) % W, (i * 37 + 5) % (H * .55), i % 4 ? 1.1 : 2, CR)) + lua(W * .27, H * .26, 46 * s, e.lua) +
    F(`M0,${n(H * .66)}L${n(W * .34)},${n(H * .5)}L${W},${n(H * .76)}V${H}H0Z`, '#5a3d52', 2.6) + L(rep(9, (i) => `M${n(W * .34)},${n(H * .52)}L${n(i * W / 8)},${n(H * .86)}`), 2, '#3b2838') +
    F(`M${n(W * .53)},${n(H * .29)}L${n(W * .74)},${n(H * .14)}L${n(W * .95)},${n(H * .29)}Z`, '#8a5a68', 2.6) + R(W * .57, H * .29, W * .34, H * .38, AM, 3, 4) + G(W * .74, H * .5, s * .66, atuar('hana', 'sorriso', '9-abre', false)) + R(W * .55, H * .62, W * .38, H * .06, CB, 2, 3) + lanterna(W * .5, H * .4) + lanterna(W * .96, H * .46); }
};
function outroDia(dia, base, id, estado, W, H) {
  const d = DIAS[dia];
  if (id === '1-1') return svg(W, H, ABERTURAS[dia](W, H, estado) + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : ''));
  const [fundo, [zoom, cx, cy], espelho] = d.q[id] || ['', [1, .5, .5]];
  let z = zoom;
  CEN = FUNDOS[fundo] || null;
  let x = DESENHOS[base](W, H, estado);
  CEN = null;
  // A primeira cor é a do fundo.
  x = x.replace(/fill="(#[0-9a-f]{6})"/, (m, c) => `fill="${d.cores[c] || c}"`);
  // Onomatopeia não se espelha.
  if (espelho && !x.includes('<text')) x = `<g transform="translate(${W},0) scale(-1,1)">${x}</g>`;
  // Com onomatopeia o corte é mínimo, para não decepar a palavra.
  if (x.includes('<text')) z = Math.min(z, 1.03);
  x += `<rect width="${W}" height="${H}" fill="${d.luz[0]}" opacity="${d.luz[1]}"/>` + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : '');
  const lim = (v) => Math.min(1 - .5 / z, Math.max(.5 / z, v));
  return svg(W, H, x).replace(`0 0 ${W} ${H}`, [W * (lim(cx) - .5 / z), H * (lim(cy) - .5 / z), W / z, H / z].map(n).join(' '));
}
// Capítulo 8: o que saiu impresso vale. A sombra só volta se você a deixou lá.
// Capítulo 9: erros pequenos, escondidos nos objetos.
function terceiro(mem) {
  const semSombra = !!mem.semSombra;
  const BASE = { '1-1': '1-1', '1-2': '1-3', '1-3': '2-3', '2-1': '3-2', '2-2': '4-3', '2-3': '4-4', '3-1': '2-1', '3-2': '3-1', '3-3': '1-1', '4-1': '1-1', '4-2': '2-2', '4-3': '3-4', '5-1': '2-1', '5-2': '4-2', '5-3': '1-2' };
  const Q = {
    '1-1': q('alto', 'O balcão, quase sem lua', mem.ideias.length ? 'Saku: aquilo agora é da casa.' : 'Rin: nona noite. A última.', { lua: 'minguante', ...(mem.ideias.length ? { ideia: mem.ideias[0] } : {}) }, [['lua', LUA]], { titulo: 'Cozinha das Nove Luas', sub: 'Capítulo 9: A nona lua' }),
    '1-2': q('meio', 'O caderno de receitas', 'Rin: ela reescreveu a página.', { mancha: false }, [['mancha', MANCHA]], { erro: true, fala: [['Hana', 'A mancha, eu deixei.', 'te']] }),
    '1-3': q('meio', 'O visitante', 'Saku: o último cliente.', { cara: 'sorriso' }, [['cara', CARA]], { fala: [['Visitante', 'É a nona.', 'te']] }),
    '2-1': q('cheio', 'A tigela servida', 'Rin: a receita completa, enfim.', { nivel: 'cheia' }, [['nivel', NIVEL]]),
    '2-2': q('meio', 'Os hashi', 'Saku: a despedida.', { par: true }, [['par', PAR]], { erro: true, fala: [['Hana', 'Hoje, só o meu.', 'te']] }),
    '2-3': { t: 'meio', alt: 'A cadeira da mãe', comento: 'Rin: a cadeira, pela última vez.', fala: [], estado: { sombra: !semSombra, lua: 'minguante' }, opcoes: LUA.map((o) => o.muda.lua === 'minguante' ? o : { ...o, quebra: QUEBRA.lua }) },
    '3-1': q('alto', 'Hana na tábua', 'Saku: a última cena dela cozinhando.', { faca: 'sem', cara: 'sorriso' }, [['faca', FACA], ['cara', CARA]], { erro: true, fala: [['Hana', 'Uma última cebolinha.', 'te']] }),
    '3-2': q('meio', 'A panela', 'Rin: o fogo descansa.', { fogo: false }, [['fogo', FOGO]], { fala: [['Hana', 'Por hoje chega.', 'te']] }),
    '3-3': q('meio', 'O balcão fechando', 'Saku: e a luz fica... por enquanto.', { lua: 'minguante' }, [['lua', LUA]]),
    '4-1': q('alto', 'O balcão antes de amanhecer', 'Rin: epílogo.', { lua: 'minguante' }, [['lua', LUA]]),
    '4-2': q('meio', 'O último caldo', 'Saku: um caldo só para ela.', { fogo: true }, [['fogo', FOGO]]),
    '4-3': q('meio', 'Os olhos do visitante', 'Saku: os olhos, como na primeira vez.', { cara: 'sorriso' }, [['cara', CARA]], { erro: true, fala: [['Narração', 'Ele chorou no último gole.', 'te']] }),
    '5-1': q('alto', 'Hana cozinha para si', 'Rin: agora a faca do jeito certo.', { faca: 'cabo', cara: 'sorriso' }, [['faca', FACA], ['cara', CARA]]),
    '5-2': q('meio', 'A tigela dela', 'Saku: ela comeu.', { nivel: 'cheia' }, [['nivel', NIVEL]], { erro: true, fala: [['Hana', 'Nem sobrou uma gota.', 'te']] }),
    '5-3': q('meio', 'Hana desamarra o avental', 'Rin: fim.', { cara: 'neutro' }, [['cara', CARA]])
  };
  return {
    capitulo: 'Capítulo 9: A nona lua', canon: { semSombra }, quadros: Q, estilo: null, eco: () => [],
    pedeEnquadre: { quadro: '4-1', id: 'cinza', fala: 'Rin: é antes do sol nascer. Saku: tira a cor desse?', obrigado: 'Saku: ficou quietinho. Olha:', post: ['Sr. Ueda', 'O balcão sem cor antes de amanhecer. Fiquei nele.'] },
    desenhar: (id, estado, W, H) => outroDia(9, BASE[id], id, estado, W, H),
    autor: { ...RP.casos.cozinha.autor, saudacao: mem.passo > 0 ? 'Rin: Último capítulo. Os detalhes são o final. Saku: obrigado por tudo.' : 'Rin: Capítulo 9. Primeiro, repare nos objetos.' },
    erros: [
      { quadro: '1-2', dica: 'Ouça o que ela diz sobre o caderno e olhe a página.', explica: 'A fala diz que a mancha ficou, mas a página está limpa. A mancha tem que aparecer.', certo: (e, fala) => e.mancha === true || !fala.some((f) => /mancha/i.test(f[1])), ok: ['Kenta', 'A mancha ficou. Ela não teve coragem.'], ruim: ['Kenta', '“A mancha, eu deixei” e a página está limpa?'] },
      { quadro: '2-2', dica: 'Conte o que está no balcão enquanto ela fala.', explica: 'Ela diz que hoje é só o par dela, mas há dois pares. Bastava deixar um.', certo: (e, fala) => !e.par || !fala.some((f) => /s[oó] o meu/i.test(f[1])), ok: ['Kiyo', 'Um par só. Chorei.'], ruim: ['Kiyo', '“Só o meu” com dois pares na mesa?'] },
      { quadro: '3-1', dica: 'Ela fala de cebolinha. E as mãos dela?', explica: 'Ela fala em cortar cebolinha sem faca na mão. Faltava a faca, segura pelo cabo.', certo: (e, fala) => e.faca === 'cabo' || !fala.some((f) => /cebolinha/i.test(f[1])), ok: ['Mei', 'Ouvi o último corte.'], ruim: ['Mei', 'Ela vai cortar a cebolinha com o quê?'] },
      { quadro: '4-3', dica: 'A narração conta uma emoção. O rosto concorda?', explica: 'A narração diz que o visitante chorou, mas ele sorri. O rosto tinha que chorar.', certo: (e, fala) => e.cara === 'chorando' || !fala.some((f) => /chorou/i.test(f[1])), ok: ['Kiyo', 'As lágrimas no último gole...'], ruim: ['Kiyo', '“Chorou” sorrindo assim?'] },
      { quadro: '5-2', dica: 'Ela diz que não sobrou nada. Confere a tigela.', explica: '“Nem sobrou uma gota”, e a tigela está cheia. Tinha que estar vazia.', certo: (e, fala) => e.nivel === 'vazia' || !fala.some((f) => /gota/i.test(f[1])), ok: ['Mei', 'Ela finalmente comeu. Que alívio.'], ruim: ['Mei', '“Nem uma gota” e a tigela cheia?'] }
    ]
  };
}
function continuacao(mem, edicao) {
  if (edicao > 2) return terceiro(mem);
  const semSombra = mem.estilo, cheia = mem.erradas.includes('4-2');
  const BASE = { '1-1': '1-1', '1-2': '4-3', '1-3': '2-3', '2-1': '3-2', '2-2': '4-4', '3-1': '3-1', '3-2': '3-4', '3-3': '1-2', '4-1': '2-2', '4-2': '1-2', '4-3': '3-2' };
  const Q = {
    '1-1': q('alto', 'O balcão sob a lua minguante', mem.ideias.length ? 'Rin: os leitores adotaram aquilo. Saku: então ficou.' : 'Rin: oitava noite. A lua já começou a sumir.', { lua: 'minguante', ...(mem.ideias.length ? { ideia: mem.ideias[0] } : {}) }, [['lua', LUA]], { titulo: 'Cozinha das Nove Luas', sub: 'Capítulo 8: A oitava lua' }),
    '1-2': q('meio', 'Os hashi no balcão', semSombra ? 'Rin: sem a sombra, ela só põe um par.' : 'Rin: ela já põe dois sem pensar.', { par: !semSombra }, [['par', PAR]], { fala: [['Hana', semSombra ? 'Ontem ela não veio.' : 'Um pra mim, um pra ela.', 'te']] }),
    '1-3': q('meio', 'O visitante de volta', 'Saku: ele voltou. Acho que gostou.', { cara: cheia ? 'chorando' : 'sorriso' }, [['cara', CARA]], { fala: [['Visitante', cheia ? 'Deixei a tigela cheia. Desculpa.' : 'Aquela tigela...', 'te']] }),
    '2-1': q('cheio', 'Hana serve outra tigela', 'Rin: e ela enche até a borda.', { nivel: 'vazia' }, [['nivel', NIVEL]], { erro: true, fala: [['Hana', 'Bem cheia, como você gosta.', 'te']] }),
    '2-2': { t: 'alto', alt: 'A cadeira da mãe', comento: 'Saku: a cadeira de novo.', fala: [['Narração', 'A lua tinha minguado.', 'te']], estado: { sombra: !semSombra, lua: 'cheia' }, opcoes: [
      ...LUA, op('semsombra', 'Tirar a sombra', { sombra: false }, ['tira a sombra', 'sem sombra'], !semSombra ? { quebra: ['Sr. Ueda', 'A sombra sumiu de um capítulo para o outro.'] } : {}), op('comsombra', 'Com a sombra', { sombra: true }, ['com sombra', 'com a sombra'], semSombra ? { quebra: ['Sr. Ueda', 'A sombra voltou sem motivo.'] } : {})
    ] }
,
    '3-1': q('alto', 'A panela', 'Rin: a segunda panela da noite.', { fogo: false }, [['fogo', FOGO]], { erro: true, fala: [['Hana', 'Já está fervendo.', 'te']] }),
    '3-2': q('meio', 'Os olhos do visitante', 'Saku: os olhos de novo.', { cara: 'chorando' }, [['cara', CARA]]),
    '3-3': q('meio', 'Hana se despede', 'Rin: até a próxima lua.', { cara: 'neutro' }, [['cara', CARA]], { fala: [['Hana', 'Volte amanhã.', 'te']] }),
    '4-1': q('alto', 'O caldo da manhã', 'Saku: o mesmo caldo do capítulo sete.', { fogo: true }, [['fogo', FOGO]]),
    '4-2': q('meio', 'Hana amarra o avental', 'Rin: o nó, agora, certo.', { cara: 'neutro' }, [['cara', CARA]]),
    '4-3': q('meio', 'A tigela depois do visitante', 'Saku: ele comeu tudo... eu acho.', { nivel: 'cheia' }, [['nivel', NIVEL]], { erro: true, fala: [['Visitante', 'Acabou tudinho.', 'te']] })
  };
  return {
    capitulo: 'Capítulo 8: A oitava lua', canon: { semSombra }, quadros: Q, estilo: null, eco: () => [],
    pedeEnquadre: { quadro: '3-3', id: 'perto', fala: 'Rin: a despedida está fria. Saku: chega perto dela?', obrigado: 'Saku: agora deu aperto. Olha:', post: ['Kiyo', 'O rosto da Hana de perto na despedida... chorei.'] },
    desenhar: (id, estado, W, H) => outroDia(8, BASE[id], id, estado, W, H),
    autor: { ...RP.casos.cozinha.autor, saudacao: semSombra ? 'Rin: Tiraram a sombra. O capítulo 8 é sobre a falta dela. Saku: ...é.' : cheia ? 'Rin: A tigela voltou cheia na revista, então virou história. Saku: capítulo 8.' : mem.passo > 0 ? 'Saku: esgotou! Rin: Primeiro, obrigada. Segundo, capítulo 8.' : 'Rin: Capítulo 8. Primeiro, leia com calma.' },
    erros: [
      { quadro: '2-1', dica: 'Ela promete uma coisa sobre a tigela. Cumpriu?', explica: 'Hana promete a tigela bem cheia e serve uma vazia. Bastava enchê-la.', certo: (e, fala) => e.nivel === 'cheia' || !fala.some((f) => /cheia/i.test(f[1])), ok: ['Kenta', 'Aquela tigela transbordando me matou.'], ruim: ['Kenta', '“Bem cheia” e a tigela vazia?'] },
      { quadro: '2-2', dica: 'Olhe o céu dessa janela enquanto lê a narração.', explica: 'A narração diz que a lua minguou, mas a janela mostra lua cheia. Cabia a minguante.', certo: (e) => ['minguante', 'sem'].includes(e.lua), ok: ['Kiyo', 'A lua sumindo junto... entendi tudo.'], ruim: ['Kiyo', '“A lua tinha minguado” e ela está redonda na janela.'] },
      { quadro: '3-1', dica: 'A fala é sobre o caldo. E o fogão?', explica: 'Ela diz que o caldo ferve com o fogo apagado. O fogo tinha que estar aceso.', certo: (e, fala) => e.fogo || !fala.some((f) => /fervendo/i.test(f[1])), ok: ['Mei', 'O caldo borbulhando, que vontade.'], ruim: ['Mei', '“Já está fervendo” com o fogo apagado?'] },
      { quadro: '4-3', dica: 'Ele diz que acabou. A louça concorda?', explica: '“Acabou tudinho”, com a tigela ainda cheia. A tigela tinha que estar vazia.', certo: (e, fala) => e.nivel === 'vazia' || !fala.some((f) => /acabou/i.test(f[1])), ok: ['Kenta', 'Raspou a tigela. Que capítulo.'], ruim: ['Kenta', '“Acabou tudinho” com a tigela cheia?'] }
    ]
  };
}
// A mancha é da história, não sujeira: quem limpa ouve o que acabou de sumir.
const DA_MAE = 'Rin: Não é sujeira. É a mancha da mãe, em cima do ingrediente que a Hana tenta descobrir. Saku: ...limpei.';
function defendeMancha(q) {
  q.porque = 'Rin: a mãe manchou a receita cozinhando. É o que sobrou dela na página. Saku: e esconde o ingrediente.';
  q.opcoes.find((o) => o.id === 'limpo').resposta = DA_MAE;
  q.opcoes.find((o) => o.id === 'limpo').humor = 'triste';
}

// A prova de teste da primeira partida: uma página, um erro que salta aos olhos.
const PROVA = { '1-1': '1-3', '1-2': '2-1', '1-3': '2-2' };
RP.casos.prova = {
  id: 'prova', oculto: true, ordem: 0, serie: 'Prova de teste', capitulo: 'Uma página', bocas: [[-34, 25, 'Rin'], [34, 33, 'Saku']], arroba: '@rin_e_saku', tag: '#NoveLuas', combina: [], estilo: null,
  tema: { papel: AM, tinta: T, destaque: CB },
  autor: {
    nome: 'Rin Tachibana e Saku Morioka', papel: 'roteiro e arte', retrato,
    saudacao: 'Chefe, tem alguma coisa aqui que vai dar o que falar.', porque: 'Rin: porque alguém vai cozinhar essa receita em casa.', gostei: 'Rin: Obrigada. Saku: vou comemorar com um bolinho.',
    duvida: 'Rin: Tem certeza, chefe?', cansou: 'Saku: a mão não vai mais hoje.', refiz: 'Saku: ufa, obrigado. Olha:', ideia: 'Rin: Isso não está no roteiro. Saku: ...ficou fofo. Olha:'
  },
  capa: () => RP.casos.cozinha.capa(),
  quadros: {
    '1-1': q('cheio', 'O caderno de receitas com uma mancha', 'O caderno da mãe. Só ele, por enquanto.', { mancha: true }, [['mancha', MANCHA]], { fala: [['Hana', 'A mancha que a mãe deixou.', 'te']] }),
    '1-2': q('cheio', 'Hana pica cebolinha', 'Ela cortando. O som é importante.', { faca: 'lamina', cara: 'sorriso' }, [['faca', FACA]], { erro: true }),
    '1-3': q('cheio', 'A panela no fogo', 'O caldo de três dias. Não mexam no tempo.', { fogo: true }, [['fogo', FOGO]])
  },
  desenhar: (id, estado, W, H) => desenhar(PROVA[id], estado, W, H),
  erros: [{ quadro: '1-2', dica: 'Olhe por onde ela segura a faca.', explica: 'Hana segura a faca pela lâmina. O certo é pelo cabo.', certo: (e) => e.faca === 'cabo', ok: ['Kenta', 'Agora sim, pelo cabo! Já quero o capítulo inteiro.'], ruim: ['Kenta', 'Ela está segurando a faca pela LÂMINA e sorrindo!'] }]
};
RP.casos.cozinha = {
  continuacao,
  id: 'cozinha', ordem: 3, fila: 1, bocas: [[-34, 25, 'Rin'], [34, 33, 'Saku']], arroba: '@rin_e_saku', tag: '#NoveLuas',
  tom: {
    receio: { saudacao: 'Rin: Primeiro: a última não foi bem. Saku: a gente ficou bem triste.', duvida: 'Rin: Da última vez concordamos e não deu certo. Tem certeza?', refiz: 'Saku: refiz... vê se agora vai.', gostei: 'Rin: Obrigada. Saku: ufa.', rotulo: '😞 Os dois estão abatidos', porque: 'Rin: Eu tinha três razões. Depois da última, sobrou uma. Saku: ...meia.', cansou: 'Saku: não consigo mais segurar o lápis. Rin: deixa assim, por favor.', ideia: 'Rin: Se é para salvar a série... Saku: tá. Olha:', estranha: 'Saku: assim? Rin: não me peça opinião hoje.', ufa: 'Saku: ufa... Rin: obrigada.', fica: 'Rin: Está bem. Saku: ...está.', voltei: 'Saku: voltei como estava. Desculpa qualquer coisa:', oi: 'Saku: oi, chefe... Rin: diga logo o que deu errado.', abre: ['Saku: não ficou muito bom...', 'Rin: Primeiro, desculpe.', 'Saku: desenhei meio triste.', 'Rin: Revisei duas vezes e ainda duvido.', 'Saku: a gente quase não mandou.'] },
    confia: { saudacao: 'Saku: a gente confia! Rin: pela primeira vez, sem ressalvas.', duvida: 'Rin: Normalmente você tem razão. Ainda assim: tem certeza?', refiz: 'Saku: pronto, rapidinho:', gostei: 'Rin: Sabíamos que ia gostar. Saku: eu não sabia.', rotulo: '😄 Os dois estão radiantes', porque: 'Rin: Três razões, com prazer! Saku: senta, que ela adora essa parte.', cansou: 'Saku: a mão pediu férias! Rin: merecidas. Fecha assim.', ideia: 'Rin: Fora do roteiro... e eu gostei. Saku: olha:', estranha: 'Saku: ó, ousado! Rin: tem certeza?', ufa: 'Saku: ufa! Rin: eu sabia.', fica: 'Rin: Perfeito. Saku: perfeitíssimo.', voltei: 'Saku: voltando num pulo:', oi: 'Saku: oi, chefe!! Rin: esgotamos. Ele não para de falar nisso.', abre: ['Saku: esse eu amo!', 'Rin: Primeiro, repare que lindo.', 'Saku: desenhei assobiando.', 'Rin: Este, modéstia à parte, funciona.', 'Saku: olha, olha!'] }
  }, combina: ['animal', 'fantasma'],
  eco: (m) => [
    m.estilo && 'Sem a sombra na cadeira: a Hana passa a pôr um só par de hashi.',
    m.erradas.includes('4-2') && 'A tigela voltou cheia na revista: o visitante volta pedindo desculpa.'
  ].filter(Boolean), serie: 'Cozinha das Nove Luas', capitulo: 'Capítulo 7: A sétima lua', tema: { papel: AM, tinta: T, destaque: CB },
  autor: {
    nome: 'Rin Tachibana e Saku Morioka', papel: 'roteiro e arte de Cozinha das Nove Luas', retrato,
    saudacao: 'Rin: Chefe, chegou o capítulo 7. Saku: quer dizer... quase no prazo.', porque: 'Rin: Três razões. A primeira é a Hana. Saku: as outras duas também, talvez.', gostei: 'Rin: Obrigada. Saku: vou comemorar com um bolinho.',
    duvida: 'Rin: Primeiro, isso não bate. Segundo, tem certeza?', cansou: 'Saku: a mão não vai mais hoje. Rin: então fecha assim.', refiz: 'Saku: sem problema. Olha:', ideia: 'Rin: Isso não está no roteiro. Saku: ...ficou fofo. Olha:'
  },
  capa: () => svg(320, 250, R(0, 0, 320, 250, AZ2) + bolhas(320, 250, AZ) + lua(236, 62, 40, 'cheia') + rep(3, (i) => lanterna(38 + i * 52, 40 + (i % 2) * 14)) + G(100, 128, 1.05, atuar('hana', 'sorriso', '1-1')) + madeira(320, 186, 250) + G(220, 176, .7, tigela('cheia'))),
  quadros, desenhar, catalogo: { EXP: EXP_S, GESTOS: GESTOS_S, pessoa },
  erros: [
    { quadro: '3-1', dica: 'Fiquei pensando no que faz esse caldo ferver.', explica: 'O caldo borbulha com o fogão apagado. Bastava acender o fogo.', certo: (e) => e.fogo, ok: ['Mei', 'O caldo subindo me deu fome de verdade.'], ruim: ['Mei', 'Fervendo com o fogo apagado? É mágica?'] },
    { quadro: '3-2', dica: 'Releia o que a Hana diz ao servir e olhe o que ela serve.', explica: 'Hana avisa que está quente, mas a tigela está vazia. Faltava o caldo.', certo: (e) => e.nivel !== 'vazia', ok: ['Mei', 'A tigela fumegando na mão dela. Que fome.'], ruim: ['Kenta', '“Cuidado, está quente” numa tigela VAZIA?'] },
    { quadro: '4-2', dica: 'Acompanhe a tigela: o que aconteceu com a sopa?', explica: 'O visitante acabou de beber tudo e a tigela volta cheia. Tinha que voltar vazia.', certo: (e) => e.nivel === 'vazia', ok: ['Kiyo', 'A tigela vazia disse tudo.'], ruim: ['Kiyo', 'Ele acabou de beber tudo e a tigela volta cheia!'] }
  ],
  estilo: { quadro: '4-4', defesa: 'Rin: Não é erro. Ninguém está na cadeira, e a sombra está. É a única linha que não escrevi. Mexer mesmo?', ok: ['Sr. Ueda', 'Voltei duas vezes para a sombra. Depois liguei para a minha mãe.'], ruim: ['Sr. Ueda', 'Uma cadeira é só uma cadeira. Faltou alguém ali.'] }
};
defendeMancha(quadros['1-3']);
defendeMancha(RP.casos.prova.quadros['1-1']);
})();
