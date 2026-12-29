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
const bolhas = (W, H, c, q = 9) => rep(q, (i) => C((i * 97 + 31) % W, (i * 61 + 17) % H, 14 + (i * 13) % 26, c, 0, .22));
const parede = (W, H, c = CR) => R(0, 0, W, H, c) + bolhas(W, H, AM2);
const madeira = (W, y, H) => R(-4, y, W + 8, H - y + 4, CB, 2) + L(rep(3, (i) => `M0,${n(y + 12 + i * 18)}q${n(W / 4)},-4 ${n(W / 2)},0t${n(W / 2)},0`), 1.2, T, .35);
const lua = (x, y, r, fase) => fase === 'sem' ? '' : C(x, y, r * 1.6, CR, 0, .25) + (fase === 'minguante' ? F(`M${n(x)},${n(y - r)}a${n(r)},${n(r)} 0 1 0 0,${n(r * 2)}a${n(r * .45)},${n(r)} 0 0 1 0,${n(-r * 2)}Z`, AM, 1.8) : C(x, y, r, AM, 1.8) + C(x - r * .3, y - r * .2, r * .18, AM2) + C(x + r * .28, y + r * .3, r * .12, AM2));
const janela = (x, y, w, h, fase) => R(x, y, w, h, AZ, 3, 10) + rep(5, (i) => C(x + 8 + (i * 31) % (w - 16), y + 8 + (i * 23) % (h - 16), 1.3, CR)) + lua(x + w * .5, y + h * .5, Math.min(w, h) * .27, fase) + L(`M${n(x + w / 2)},${n(y)}v${n(h)}`, 3);
const vapor = (x, y, s, q = 3) => G(x, y, s, rep(q, (i) => { const a = (i - (q - 1) / 2) * 20; return L(`M${a},0C${a - 16},-18 ${a + 16},-30 ${a},-48S${a - 12},-72 ${a + 4},-84`, 9, CR, .85) + L(`M${a},0C${a - 16},-18 ${a + 16},-30 ${a},-48S${a - 12},-72 ${a + 4},-84`, 1.4, T, .35); }));

// ---------- Gente: cabeça redonda, olhos de conta. Centro do rosto em 0,0.
const GENTE = {
  hana: { cab: '#8a4b32', roupa: FO, avental: true },
  visita: { cab: '#4a4f63', roupa: AZ, capuz: true }
};
function rosto(cara) {
  const olho = (x) => cara === 'sorriso' ? L(`M${x - 6},4q6,-8 12,0`, 2.6) : cara === 'chorando' ? L(`M${x - 6},1q6,7 12,0`, 2.6) : cara === 'surpresa' ? C(x, 2, 6, CR, 1.8) + C(x, 2, 2.6) : E(x, 2, 3.8, 5.4) + C(x - 1, 0, 1.4, CR);
  return olho(-15) + olho(15) + E(-23, 14, 8, 4.5, '#ee8f7a', 0, .5) + E(23, 14, 8, 4.5, '#ee8f7a', 0, .5) +
    (cara === 'sorriso' ? F('M-8,16q8,14 16,0Z', '#a5455a', 1.6) : cara === 'surpresa' ? E(0, 20, 4.5, 6, '#a5455a', 1.6) : cara === 'chorando' ? L('M-7,22q3,-5 7,0t7,0', 2) : L('M-5,18q5,4 10,0', 2)) +
    (cara === 'chorando' ? F('M-20,9c-8,16 -10,26 -2,27c8,-1 6,-14 2,-27ZM20,9c8,16 10,26 2,27c-8,-1 -6,-14 -2,-27Z', '#a9d8e8', 1.4) : '');
}
function pessoa(quem, cara = 'neutro') {
  const d = GENTE[quem];
  return F('M-56,130C-56,70 -36,44 0,44S56,70 56,130Z', d.roupa, 2) + (d.avental ? F('M-28,66H28L34,130H-34Z', CR, 1.8) + L('M-28,66L-16,46M28,66L16,46M-14,96h28', 1.8) : L('M0,50V130M-18,54L0,74L18,54', 1.8)) +
    (d.capuz ? C(0, -6, 52, d.roupa, 2) : C(0, -10, 48, d.cab, 2)) + E(0, 2, 40, 39, PELE, 2) +
    (quem === 'hana' ? F('M-40,0C-44,-44 44,-44 40,0C24,-6 20,-20 14,-24C4,-10 -20,-4 -40,0Z', d.cab, 1.8) + F('M-46,-18C-34,-60 34,-60 46,-18C20,-34 -20,-34 -46,-18Z', FO, 2) + F('M40,-30l22,-10l-6,16l12,8l-26,-4Z', FO, 1.8) : F('M-38,-10C-34,-42 34,-42 38,-10C22,-22 4,-18 -4,-30C-10,-18 -24,-12 -38,-10Z', d.cab, 1.8) + rep(5, (i) => F(`M${-50 + i * 25},${-34 + (i % 2) * 58}q-7,12 0,14q7,-2 0,-14Z`, '#a9d8e8', 1.2))) + rosto(cara);
}
const mao = (x, y, s = 1) => G(x, y, s, F('M-18,-10C-8,-22 14,-20 20,-8C26,4 18,18 2,18S-24,6 -18,-10Z', PELE, 2.2) + L('M-6,-17q4,12 0,22M6,-17q5,12 2,24', 1.6));

// ---------- Objetos grandes
const tigela = (nivel) => E(0, 70, 74, 12, T, 0, .2) + F('M-92,0C-88,54 -50,72 -32,72H32C50,72 88,54 92,0Z', '#b9533f', 2.6) + L('M-78,28q13,-12 26,0t26,0t26,0t26,0t26,0t26,0', 3.4, CR) + E(0, 0, 92, 30, CR, 2.6) +
  (nivel === 'cheia' ? E(0, 1, 80, 23, AM2, 2) + L('M-56,0q14,-12 28,0t28,0M-30,10q14,-10 28,0t28,0', 3.4, CR) + C(30, -4, 13, CR, 1.8) + C(30, -4, 6, '#f08a3c') + F('M-52,-10l18,-4l-2,14l-18,2Z', FO, 1.8) + F('M0,-16l20,2l-10,10Z', FO, 1.6) + vapor(0, -12, 1) :
    nivel === 'metade' ? E(0, 4, 74, 18, '#efe3c2', 1.4) + E(0, 9, 52, 11, AM2, 2) + L('M-22,9q11,-7 22,0t22,0', 3, CR) + vapor(0, 0, .5, 2) :
      E(0, 4, 72, 18, '#efe3c2', 1.6) + E(0, 7, 34, 8, 'none', 1.4) + C(-4, 7, 4, AM2) + L('M24,2l10,5M-40,8l8,3', 2.4, FO)) + L('M-60,-8q10,-8 26,-10', 4, '#ffffff', .7);
const hashi = (x, y, rot) => `<g transform="translate(${n(x)},${n(y)}) rotate(${rot})">` + F('M-70,-9H70L68,-4L-70,-3Z', '#a8653f', 1.6) + F('M-70,5H70L68,10L-70,11Z', '#a8653f', 1.6) + '</g>';
// faca: 'cabo' (certa), 'lamina' (mão no fio, cabo batendo na tábua) ou 'sem'
const faca = (como) => {
  if (como === 'sem') return mao(-6, -6, 1.2);
  const lamina = F('M-8,-16H96C104,-4 96,14 72,18H-8Z', '#d9e2e8', 2.4) + L('M2,-8H86', 3, '#ffffff') + L('M0,11H70', 1.4, '#8c9aa6');
  const cabo = R(-72, -13, 66, 26, '#8a4b32', 2.4, 10) + C(-52, 0, 3.4, AM) + C(-26, 0, 3.4, AM);
  return como === 'cabo' ? `<g transform="translate(-8,0) rotate(14)">${lamina}${cabo}${mao(-50, 1, 1.05)}</g>` : `<g transform="translate(14,-24) rotate(-128)">${lamina}${cabo}${mao(48, 2, 1.25)}</g>`;
};
const panela = (fogo) => R(-80, 56, 160, 16, '#6f6a70', 2.4, 4) + L('M-50,56v-10M0,56v-10M50,56v-10', 7) + (fogo ? rep(7, (i) => { const x = -60 + i * 20, h = 30 + (i % 2) * 12; return F(`M${x - 12},56C${x - 16},36 ${x},34 ${x},${56 - h}C${x + 4},34 ${x + 16},38 ${x + 12},56Z`, '#f08a3c', 1.6) + F(`M${x - 5},56C${x - 7},44 ${x},42 ${x},${70 - h}C${x + 2},44 ${x + 7},46 ${x + 5},56Z`, AM); }) : rep(7, (i) => C(-60 + i * 20, 52, 3, '#4a464d'))) +
  R(-98, -40, 22, 14, '#4a5b52', 2.2, 6) + R(76, -40, 22, 14, '#4a5b52', 2.2, 6) + F('M-82,-48H82V14C82,30 66,36 50,36H-50C-66,36 -82,30 -82,14Z', '#5f7d6c', 2.6) + E(0, -48, 82, 17, '#4a5b52', 2.6) + E(0, -48, 72, 12, AM2) + rep(8, (i) => C(-56 + i * 16, -50 - (i * 7) % 11, 5 + (i % 3) * 3, CR, 1.4)) + L('M-66,-24v34', 5, '#ffffff', .45) + vapor(0, -62, 1.05, 4);
const escala = (W, H, w, h) => Math.min(W / w, H / h);
const balcao = (W, H) => parede(W, H) + madeira(W, H * .72, H);

const DESENHOS = {
  '1-1': (W, H, e) => R(0, 0, W, H, AZ2) + bolhas(W, H, AZ) + janela(W * .56, H * .08, W * .36, H * .42, e.lua) + R(W * .06, H * .18, W * .42, H * .5, AM, 2.4, 6) + rep(3, (i) => R(W * .07 + i * W * .137, H * .18, W * .125, H * .2, '#b9533f', 1.8, 4)) + rep(3, (i) => lanterna(W * (.12 + i * .3), H * .1)) + G(W * .27, H * .56, escala(W, H, 420, 300), pessoa('hana', 'sorriso')) + madeira(W, H * .7, H) + G(W * .7, H * .76, escala(W, H, 520, 380), tigela('cheia')),
  '1-2': (W, H, e) => parede(W, H, '#fbe6c0') + G(W * .5, H * .52, escala(W, H, 140, 220), pessoa('hana', e.cara)) + mao(W * .36, H * .86, escala(W, H, 170, 260)) + mao(W * .64, H * .86, escala(W, H, 170, 260)) + L(`M${n(W * .36)},${n(H * .86)}q${n(W * .14)},${n(H * .08)} ${n(W * .28)},0`, 4, CR),
  '1-3': (W, H, e) => R(0, 0, W, H, CB) + bolhas(W, H, AM) + G(W * .5, H * .55, escala(W, H, 200, 210), F('M-86,-70Q-40,-82 0,-68Q40,-82 86,-70V70Q40,58 0,72Q-40,58 -86,70Z', CR, 2.6) + L('M0,-68V72', 2) + rep(6, (i) => L(`M-70,${-46 + i * 17}q28,-6 56,0M14,${-46 + i * 17}q28,-6 56,0`, 2, T, .6)) + (e.mancha ? F('M14,-10c10,-24 48,-18 46,6c18,8 6,34 -12,26c-8,20 -40,12 -34,-6c-18,-4 -16,-24 0,-26Z', '#b9772f', 0, .75) + L('M20,4c4,-18 32,-16 34,0c8,12 -6,24 -18,14', 1.6, '#8a4b32') : '')),
  '2-1': (W, H, e) => { const s = escala(W, H, 340, 230); return parede(W, H, '#fbe6c0') + G(W * .7, H * .42, s * 1.1, pessoa('hana', e.cara)) + madeira(W, H * .66, H) + R(W * .1, H * .72, W * .64, H * .16, '#dcae74', 2.4, 10) + rep(5, (i) => E(W * .2 + i * 9 * s, H * .76 + (i % 2) * 5, 10 * s, 6 * s, FO, 1.4)) + G(W * .42, H * .62, s * 1.15, faca(e.faca)) + (e.faca !== 'sem' ? onoma('toc toc', W * .16, H * .56, Math.max(14, 28 * s)) : ''); },
  '2-2': (W, H, e) => R(0, 0, W, H, '#f4cf8a') + bolhas(W, H, CB) + G(W * .5, H * .62, escala(W, H, 215, 215), panela(e.fogo)) + onoma('blop blop', W * .5, H * .93, Math.min(22, W / 7)),
  '2-3': (W, H, e) => R(0, 0, W, H, CB) + bolhas(W, H, AM) + R(W * .18, H * .08, W * .64, H, AZ2, 3, 8) + L(rep(20, (i) => `M${n(W * .2 + (i * 29) % (W * .6))},${n(H * .1 + (i * 47) % (H * .8))}l-4,16`), 1.6, '#a9d8e8', .8) + G(W * .5, H * .54, escala(W, H, 170, 230), pessoa('visita', e.cara)),
  '3-1': (W, H, e) => R(0, 0, W, H, e.fogo ? '#f6d596' : '#cfd3d8') + bolhas(W, H, e.fogo ? CB : AZ) + G(W * .5, H * .62, escala(W, H, 230, 200), panela(e.fogo)) + onoma('blop blop', W * .2, H * .46, Math.min(24, W / 8)),
  '3-2': (W, H, e) => balcao(W, H) + G(W * .5, H * .64, escala(W, H, 210, 220), tigela(e.nivel)) + mao(W * .12, H * .72, escala(W, H, 200, 220)) + mao(W * .88, H * .72, escala(W, H, 200, 220)),
  '3-3': (W, H, e) => parede(W, H, '#fbe6c0') + G(W * .5, H * .46, escala(W, H, 140, 220), pessoa('visita', e.cara)) + madeira(W, H * .76, H) + G(W * .5, H * .83, escala(W, H, 250, 350), tigela('cheia')),
  '3-4': (W, H, e) => R(0, 0, W, H, PELE) + bolhas(W, H, '#ee8f7a') + G(W * .5, H * .46, escala(W, H, 82, 74), rosto(e.cara)) + L(`M0,${n(H * .1)}q${n(W * .3)},${n(H * .1)} ${n(W * .5)},0t${n(W * .5)},0`, 14, GENTE.visita.cab),
  '4-1': (W, H, e) => { const s = escala(W, H, 280, 200); return parede(W, H, '#f6d596') + G(W * .5, H * .46, s * 1.05, pessoa('visita', 'sorriso')) + madeira(W, H * .82, H) + G(W * .5, H * .66, s * .72, tigela(e.nivel), e.nivel === 'cheia' ? '' : ' rotate(-16)') + mao(W * .5 - 66 * s, H * .7, s * 1.2) + mao(W * .5 + 66 * s, H * .66, s * 1.2) + onoma(e.nivel === 'cheia' ? 'hmm...' : 'glup glup', W * .18, H * .3, Math.max(14, 26 * s)); },
  '4-2': (W, H, e) => balcao(W, H) + G(W * .5, H * .68, escala(W, H, 200, 220), tigela(e.nivel)) + hashi(W * .5, H * .94, -3) + onoma('toc', W * .24, H * .3, Math.min(30, W / 6)),
  '4-3': (W, H, e) => R(0, 0, W, H, CB) + madeira(W, 0, H) + hashi(W * .5, H * .36, -12) + (e.par ? hashi(W * .5, H * .64, -12) + L(`M${n(W * .12)},${n(H * .8)}l-10,8M${n(W * .88)},${n(H * .5)}l10,-8`, 3, CR) : '') + vapor(W * .5, H * .22, .7, 2),
  '4-4': (W, H, e) => { const s = escala(W, H, 320, 240), x = W * .34; return R(0, 0, W, H, AZ2) + bolhas(W, H, AZ) + janela(W * .6, H * .1, W * .3, H * .38, e.lua) + F(`M${n(W * .6)},${n(H * .48)}L${n(x - 80 * s)},${n(H)}H${n(x + 100 * s)}L${n(W * .9)},${n(H * .48)}Z`, AM, 0, .2) + (e.sombra ? G(x - 26 * s, H * .4, s * 1.35, C(6, -36, 17, '#10152c', 0, .92) + L('M-10,-46L26,-30', 4, '#10152c') + C(0, 0, 38, '#10152c', 0, .92) + F('M-58,130C-58,66 -32,32 0,32S58,66 58,130Z', '#10152c', 0, .92)) : '') + G(x, H * .92, s, R(-52, -116, 12, 116, '#a8653f', 2, 4) + R(40, -116, 12, 116, '#a8653f', 2, 4) + R(-44, -112, 88, 14, '#a8653f', 2, 5) + R(-44, -84, 88, 12, '#a8653f', 2, 5) + R(-58, -40, 116, 16, '#c9825b', 2.2, 6) + L('M-44,-24L-50,20M44,-24L50,20', 9, '#a8653f')) + madeira(W, H * .86, H) + G(W * .74, H * .84, s * .5, tigela('cheia')); }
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
const FACA = [op('cabo', 'Faca pelo cabo', { faca: 'cabo' }, ['pelo cabo', 'cabo', 'segura direito']), op('lamina', 'Faca pela lâmina', { faca: 'lamina' }, ['lamina', 'pelo fio']), op('semfaca', 'Sem a faca', { faca: 'sem' }, ['sem faca', 'sem a faca', 'tira a faca'])];
const FOGO = [op('aceso', 'Fogo aceso', { fogo: true }, ['acend', 'aceso', 'com fogo', 'liga o fogo', 'chama']), op('apagado', 'Fogo apagado', { fogo: false }, ['apag', 'sem fogo', 'deslig'])];
const NIVEL = [op('cheia', 'Tigela cheia', { nivel: 'cheia' }, ['cheia', 'enche']), op('metade', 'Pela metade', { nivel: 'metade' }, ['metade', 'meio cheia']), op('vazia', 'Tigela vazia', { nivel: 'vazia' }, ['vazia', 'esvazia', 'sem sopa'])];
const CARA = [op('sorri', 'Sorrindo', { cara: 'sorriso' }, ['sorri', 'feliz']), op('chora', 'Chorando', { cara: 'chorando' }, ['chor', 'lagrima']), op('surpresa', 'Surpresa', { cara: 'surpresa' }, ['surpres', 'assust', 'susto']), op('calma', 'Cara calma', { cara: 'neutro' }, ['calm', 'seri', 'neutr'])];
const LUA = [op('cheialua', 'Lua cheia', { lua: 'cheia' }, ['lua cheia']), op('minguante', 'Lua minguante', { lua: 'minguante' }, ['minguante', 'meia lua']), op('semlua', 'Sem lua', { lua: 'sem' }, ['sem lua', 'tira a lua'])];
const MANCHA = [op('mancha', 'Com a mancha', { mancha: true }, ['com mancha', 'com a mancha', 'suja']), op('limpo', 'Página limpa', { mancha: false }, ['sem mancha', 'limpa', 'tira a mancha'])];
const PAR = [op('um', 'Só um par', { par: false }, ['um par', 'so um', 'tira o segundo']), op('dois', 'Dois pares', { par: true }, ['dois', 'segundo par'])];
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
  '1-3': q('meio', 'O caderno de receitas com uma mancha', 'O caderno da Fumi. A mancha cobre um ingrediente.', { mancha: true }, [['mancha', MANCHA]], { fala: [['Hana', 'A mancha que a mãe deixou.', 'te']] }),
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
const desenhar = (id, estado, W, H) => svg(W, H, DESENHOS[id](W, H, estado) + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : ''));
// Capítulo 8: o que saiu impresso vale. A sombra só volta se você a deixou lá.
// Capítulo 9: erros pequenos, escondidos nos objetos.
function terceiro(mem) {
  const semSombra = !!mem.semSombra;
  const BASE = { '1-1': '1-1', '1-2': '1-3', '1-3': '2-3', '2-1': '3-2', '2-2': '4-3', '2-3': '4-4', '3-1': '2-1', '3-2': '3-1', '3-3': '1-1', '4-1': '1-1', '4-2': '2-2', '4-3': '3-4', '5-1': '2-1', '5-2': '4-2', '5-3': '1-2' };
  const Q = {
    '1-1': q('alto', 'O balcão, quase sem lua', mem.ideias.length ? 'Saku: aquilo agora é da casa.' : 'Rin: nona noite. A última.', { lua: 'minguante', ...(mem.ideias.length ? { ideia: mem.ideias[0] } : {}) }, [['lua', LUA]], { titulo: 'Cozinha das Nove Luas', sub: 'Capítulo 9: A nona lua' }),
    '1-2': q('meio', 'O caderno de receitas', 'Rin: ela reescreveu a página.', { mancha: true }, [['mancha', MANCHA]], { erro: true, fala: [['Hana', 'Passei a limpo.', 'te']] }),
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
    desenhar: (id, estado, W, H) => svg(W, H, DESENHOS[BASE[id]](W, H, estado) + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : '')),
    autor: { ...RP.casos.cozinha.autor, saudacao: mem.passo > 0 ? 'Rin: Último capítulo. Os detalhes são o final. Saku: obrigado por tudo.' : 'Rin: Capítulo 9. Primeiro, repare nos objetos.' },
    erros: [
      { quadro: '1-2', dica: 'Ouça o que ela diz sobre o caderno e olhe a página.', certo: (e, fala) => !e.mancha || !fala.some((f) => /limpo/i.test(f[1])), ok: ['Kenta', 'A página limpa. Ela conseguiu.'], ruim: ['Kenta', '“Passei a limpo” e a mancha continua lá.'] },
      { quadro: '2-2', dica: 'Conte o que está no balcão enquanto ela fala.', certo: (e, fala) => !e.par || !fala.some((f) => /s[oó] o meu/i.test(f[1])), ok: ['Kiyo', 'Um par só. Chorei.'], ruim: ['Kiyo', '“Só o meu” com dois pares na mesa?'] },
      { quadro: '3-1', dica: 'Ela fala de cebolinha. E as mãos dela?', certo: (e, fala) => e.faca === 'cabo' || !fala.some((f) => /cebolinha/i.test(f[1])), ok: ['Mei', 'Ouvi o último corte.'], ruim: ['Mei', 'Ela vai cortar a cebolinha com o quê?'] },
      { quadro: '4-3', dica: 'A narração conta uma emoção. O rosto concorda?', certo: (e, fala) => e.cara === 'chorando' || !fala.some((f) => /chorou/i.test(f[1])), ok: ['Kiyo', 'As lágrimas no último gole...'], ruim: ['Kiyo', '“Chorou” sorrindo assim?'] },
      { quadro: '5-2', dica: 'Ela diz que não sobrou nada. Confere a tigela.', certo: (e, fala) => e.nivel === 'vazia' || !fala.some((f) => /gota/i.test(f[1])), ok: ['Mei', 'Ela finalmente comeu. Que alívio.'], ruim: ['Mei', '“Nem uma gota” e a tigela cheia?'] }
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
    desenhar: (id, estado, W, H) => svg(W, H, DESENHOS[BASE[id]](W, H, estado) + (estado.ideia ? RP.arte.ideia(estado.ideia, W, H) : '')),
    autor: { ...RP.casos.cozinha.autor, saudacao: semSombra ? 'Rin: Tiraram a sombra. O capítulo 8 é sobre a falta dela. Saku: ...é.' : cheia ? 'Rin: A tigela voltou cheia na revista, então virou história. Saku: capítulo 8.' : mem.passo > 0 ? 'Saku: esgotou! Rin: Primeiro, obrigada. Segundo, capítulo 8.' : 'Rin: Capítulo 8. Primeiro, leia com calma.' },
    erros: [
      { quadro: '2-1', dica: 'Ela promete uma coisa sobre a tigela. Cumpriu?', certo: (e, fala) => e.nivel === 'cheia' || !fala.some((f) => /cheia/i.test(f[1])), ok: ['Kenta', 'Aquela tigela transbordando me matou.'], ruim: ['Kenta', '“Bem cheia” e a tigela vazia?'] },
      { quadro: '2-2', dica: 'Olhe o céu dessa janela enquanto lê a narração.', certo: (e) => e.lua !== 'cheia', ok: ['Kiyo', 'A lua sumindo junto... entendi tudo.'], ruim: ['Kiyo', '“A lua tinha minguado” e ela está redonda na janela.'] },
      { quadro: '3-1', dica: 'A fala é sobre o caldo. E o fogão?', certo: (e, fala) => e.fogo || !fala.some((f) => /fervendo/i.test(f[1])), ok: ['Mei', 'O caldo borbulhando, que vontade.'], ruim: ['Mei', '“Já está fervendo” com o fogo apagado?'] },
      { quadro: '4-3', dica: 'Ele diz que acabou. A louça concorda?', certo: (e, fala) => e.nivel === 'vazia' || !fala.some((f) => /acabou/i.test(f[1])), ok: ['Kenta', 'Raspou a tigela. Que capítulo.'], ruim: ['Kenta', '“Acabou tudinho” com a tigela cheia?'] }
    ]
  };
}
// A mancha é da história, não sujeira: quem pede para limpar ouve o motivo antes.
const DA_MAE = 'Rin: Não é sujeira. É a mancha da mãe, em cima do ingrediente que a Hana tenta descobrir. Limpar mesmo?';
function defendeMancha(q) {
  q.porque = 'Rin: a mãe manchou a receita cozinhando. É o que sobrou dela na página. Saku: e esconde o ingrediente.';
  q.opcoes.find((o) => o.id === 'limpo').duvida = DA_MAE;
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
  erros: [{ quadro: '1-2', dica: 'Olhe por onde ela segura a faca.', certo: (e) => e.faca === 'cabo', ok: ['Kenta', 'Agora sim, pelo cabo! Já quero o capítulo inteiro.'], ruim: ['Kenta', 'Ela está segurando a faca pela LÂMINA e sorrindo!'] }]
};
RP.casos.cozinha = {
  continuacao,
  id: 'cozinha', ordem: 3, fila: 1, bocas: [[-34, 25, 'Rin'], [34, 33, 'Saku']], arroba: '@rin_e_saku', tag: '#NoveLuas',
  tom: {
    receio: { saudacao: 'Rin: Primeiro: estamos apreensivos. Saku: um pouco muito.', duvida: 'Rin: Da última vez concordamos e não deu certo. Tem certeza?', refiz: 'Saku: refiz... vê se agora vai.', gostei: 'Rin: Obrigada. Saku: ufa.' },
    confia: { saudacao: 'Saku: a gente confia! Rin: pela primeira vez, sem ressalvas.', duvida: 'Rin: Normalmente você tem razão. Ainda assim: tem certeza?', refiz: 'Saku: pronto, rapidinho:', gostei: 'Rin: Sabíamos que ia gostar. Saku: eu não sabia.' }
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
  capa: () => svg(320, 250, R(0, 0, 320, 250, AZ2) + bolhas(320, 250, AZ) + lua(236, 62, 40, 'cheia') + rep(3, (i) => lanterna(38 + i * 52, 40 + (i % 2) * 14)) + G(100, 128, 1.05, pessoa('hana', 'sorriso')) + madeira(320, 186, 250) + G(220, 176, .7, tigela('cheia'))),
  quadros, desenhar,
  erros: [
    { quadro: '3-1', dica: 'Fiquei pensando no que faz esse caldo ferver.', certo: (e) => e.fogo, ok: ['Mei', 'O caldo subindo me deu fome de verdade.'], ruim: ['Mei', 'Fervendo com o fogo apagado? É mágica?'] },
    { quadro: '3-2', dica: 'Releia o que a Hana diz ao servir e olhe o que ela serve.', certo: (e) => e.nivel !== 'vazia', ok: ['Mei', 'A tigela fumegando na mão dela. Que fome.'], ruim: ['Kenta', '“Cuidado, está quente” numa tigela VAZIA?'] },
    { quadro: '4-2', dica: 'Acompanhe a tigela: o que aconteceu com a sopa?', certo: (e) => e.nivel === 'vazia', ok: ['Kiyo', 'A tigela vazia disse tudo.'], ruim: ['Kiyo', 'Ele acabou de beber tudo e a tigela volta cheia!'] }
  ],
  estilo: { quadro: '4-4', defesa: 'Rin: Não é erro. Ninguém está na cadeira, e a sombra está. É a única linha que não escrevi. Mexer mesmo?', ok: ['Sr. Ueda', 'Voltei duas vezes para a sombra. Depois liguei para a minha mãe.'], ruim: ['Sr. Ueda', 'Uma cadeira é só uma cadeira. Faltou alguém ali.'] }
};
defendeMancha(quadros['1-3']);
defendeMancha(RP.casos.prova.quadros['1-1']);
})();
