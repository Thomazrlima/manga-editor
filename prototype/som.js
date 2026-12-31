// Efeitos sonoros, todos sintetizados na hora. Servem em qualquer contexto de áudio (o da tela ou o de medição).
// Regras: baixos, curtos, sem onda quadrada, sempre com entrada em rampa e um pouco diferentes a cada vez.
(() => {
const RP = globalThis.RP = globalThis.RP || {};
// Variação em torno de 1: afinação e força mudam um pouco a cada toque.
const perto = (quanto) => 1 + (Math.random() * 2 - 1) * quanto;
// Escolhe de uma lista sem repetir a escolha anterior.
const ultimo = {};
const sorteia = (nome, n) => { let i = Math.floor(Math.random() * n); if (i === ultimo[nome]) i = (i + 1) % n; return (ultimo[nome] = i); };

// Saída comum: um filtro tira o agudo que assusta e um volume geral segura tudo.
function saida(a) {
  const g = a.createGain(), f = a.createBiquadFilter();
  f.type = 'lowpass'; f.frequency.value = 2400; f.Q.value = .5; g.gain.value = 1;
  f.connect(g).connect(a.destination);
  return { entrada: f, volume: g };
}
// Envelope: sobe em rampa (começar no volume cheio estala) e morre suave.
function envelope(a, t, dur, vol, ataque) {
  const g = a.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque);
  g.gain.exponentialRampToValueAtTime(.0005, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + .01);
  return g;
}
function tom(a, dest, t, f, dur, { vol = .05, fim = f, ataque = .012, tipo = 'sine' } = {}) {
  const o = a.createOscillator(), g = envelope(a, t, dur, vol, ataque);
  o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(fim, t + dur);
  o.connect(g).connect(dest); o.start(t); o.stop(t + dur + .02);
}
// Ruído filtrado: papel, lápis, a parte surda do carimbo. "grao" deixa o ruído irregular, como fibra raspando.
function ruido(a, dest, t, dur, { f = 800, fim = f, q = 1, vol = .1, ataque = .012, grao = 0, filtro = 'bandpass' } = {}) {
  const n = Math.ceil(a.sampleRate * (dur + .02)), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  const passo = Math.floor(a.sampleRate * .006);
  let forca = 1;
  for (let i = 0; i < n; i++) { if (grao && i % passo === 0) forca = 1 - Math.random() * grao; d[i] = (Math.random() * 2 - 1) * forca; }
  const s = a.createBufferSource(), flt = a.createBiquadFilter(), g = envelope(a, t, dur, vol, ataque);
  s.buffer = buf; flt.type = filtro; flt.Q.value = q; flt.frequency.setValueAtTime(f, t); flt.frequency.exponentialRampToValueAtTime(fim, t + dur);
  s.connect(flt).connect(g).connect(dest); s.start(t);
}

// Cada efeito: (contexto, destino, início, afinação, força).
const SONS = {
  // Toque num botão: batidinha de dedo no papel.
  toque(a, d, t, p, v) { ruido(a, d, t, .045, { f: 520 * p, q: 1.2, vol: .15 * v, ataque: .006 }); tom(a, d, t, 190 * p, .06, { fim: 150 * p, vol: .022 * v }); },
  // Virar a página: o ar da folha subindo e ela assentando.
  folha(a, d, t, p, v) {
    const sobe = sorteia('folha', 3), dur = [.19, .23, .16][sobe];
    ruido(a, d, t, dur, { f: [600, 800, 700][sobe] * p, fim: [1600, 1300, 1900][sobe] * p, q: .8, vol: .14 * v, ataque: dur * .4, grao: .7 });
    ruido(a, d, t + dur * .8, .07, { f: 1100 * p, fim: 600 * p, q: .9, vol: .09 * v, grao: .5 });
  },
  // Envelope saindo da pilha: deslizar e pousar.
  envelope(a, d, t, p, v) { ruido(a, d, t, .2, { f: 900 * p, fim: 500 * p, q: .7, vol: .07 * v, ataque: .07, grao: .6 }); tom(a, d, t + .17, 120 * p, .09, { fim: 80, vol: .05 * v }); },
  // Capítulo trancado, ou o grampo da capa: duas batidinhas secas e baixas.
  trancado(a, d, t, p, v) { [0, .1].forEach((de, i) => tom(a, d, t + de, (150 - i * 15) * p, .08, { fim: 100 * p, vol: .06 * v })); },
  // Lápis: de dois a quatro riscos curtos.
  lapis(a, d, t, p, v) {
    const n = 2 + sorteia('lapis', 3);
    for (let i = 0; i < n; i++) ruido(a, d, t + i * .075, .065 * perto(.2), { f: (i % 2 ? 1500 : 1150) * p * perto(.1), q: 1.6, vol: .12 * v, grao: .9 });
  },
  // Recado chegando: um pop redondo, numa de quatro alturas.
  balao(a, d, t, p, v) { const f = [294, 330, 370, 415][sorteia('balao', 4)] * p; tom(a, d, t, f, .1, { fim: f * 1.35, vol: .06 * v }); },
  // O autor se aborreceu: duas notas descendo, sem buzina.
  alerta(a, d, t, p, v) { tom(a, d, t, 262 * p, .16, { vol: .06 * v, ataque: .025 }); tom(a, d, t + .13, 208 * p, .24, { vol: .06 * v, ataque: .025 }); },
  // Carimbo: baque surdo com o tapa do papel.
  carimbo(a, d, t, p, v) {
    tom(a, d, t, 135 * p, .2, { fim: 52, vol: .16 * v, ataque: .008 });
    ruido(a, d, t, .09, { f: 420 * p, fim: 180, vol: .14 * v, ataque: .006, filtro: 'lowpass' });
  },
  // Conserto certo na página de prova: duas notas claras.
  conserto(a, d, t, p, v) { [[392, 523], [440, 587], [349, 523]][sorteia('conserto', 3)].forEach((f, i) => tom(a, d, t + i * .09, f * p, .22, { vol: .045 * v, ataque: .02 })); },
  // As três notas do mural: boa, morna e ruim.
  bom(a, d, t, p, v) { [[262, 330, 392, 523], [294, 370, 440, 587], [247, 311, 370, 494]][sorteia('bom', 3)].forEach((f, i) => tom(a, d, t + i * .085, f * p, .24, { vol: .048 * v, ataque: .018 })); },
  meio(a, d, t, p, v) { [262, 330, 294].forEach((f, i) => tom(a, d, t + i * .11, f * p, .22, { vol: .048 * v, ataque: .025 })); },
  ruim(a, d, t, p, v) { [262, 220, 175].forEach((f, i) => tom(a, d, t + i * .13, f * p, .3, { fim: f * p * .97, vol: .055 * v, ataque: .03 })); }
};
function tocar(a, dest, nome, t = a.currentTime) { SONS[nome](a, dest, t, perto(.06), perto(.12)); }
RP.som = { SONS, saida, tom, tocar };
})();
