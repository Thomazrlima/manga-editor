// Lê o pedido digitado. Dicionário e regras; sem rede e sem IA. Ver docs/design/pedido-livre.md.
(() => {
const LEX = {
  acrescentar: ['acao', 'devolver devolve devolva volta voltar volte cade desenhar desenhe desenha colocar coloque coloca pôr ponha põe botar bote bota adicionar adicione adiciona acrescentar acrescente incluir inclua criar crie cria inserir aparecer apareça aparece surgir surja surge invadir invade meter mete quero queria faltou falta|que tal|imagina|cabia|merecia'],
  remover: ['acao', 'tirar tire tira remover remova remove cortar corte corta apagar apague apaga eliminar elimina excluir sumir some deletar'],
  ampliar: ['acao', 'aumentar aumente aumenta ampliar amplie amplia destacar destaque maior crescer'],
  reescrever: ['acao', 'reescrever reescreva trocar troque troca mudar mude muda corrigir corrija corrige alterar altere acertar acerta acerte ajustar ajuste ajusta arrumar arruma arrume consertar conserta conserte'],
  esconder: ['acao', 'esconder esconda esconde ocultar oculte oculta cobrir cubra|não mostre|não mostra|não mostrar|não revele|não revela|só depois|deixa para depois|deixar para depois'],
  explicar: ['acao', 'explicar explique explica esclarecer esclareça'],
  kaiju: ['coisa', 'kaiju godzila godzilla titã titãs colosso|monstro gigante'], criatura: ['coisa', 'monstro monstrão monstrengo criatura criaturas besta fera bicho bichão dragão demônio aberração'],
  animal: ['coisa', 'gato gata gatinho cachorro pássaro gaivota coelho rato'], bichogrande: ['coisa', 'lagarto lagartão dinossauro polvo lula caranguejo baleia tubarão macaco gorila cobra serpente'],
  fantasma: ['coisa', 'fantasma fantasminha assombração espírito alma espectro'], maquina: ['coisa', 'robô robôs robozão máquina mecha androide ciborgue'],
  desastre: ['coisa', 'tempestade tsunami terremoto furacão tornado temporal onda maremoto'], explosao: ['coisa', 'explosão explodir explode exploda explodindo bomba bum'],
  barba: ['alvo', 'barba barbudo'], luz: ['alvo', 'luz farol lanterna feixe lampada'], noite: ['alvo', 'noite noturno noturna lua escuro escura escurece escurecer escureça|de noite'], sol: ['alvo', 'sol ensolarado amanheceu amanhecer manha|de dia'], desligar: ['acao', 'desligar desliga desligue'],
  balao: ['alvo', 'fala falas balão balões texto textos diálogo frase falar responder responde'], rosto: ['alvo', 'rosto cara'], sorriso: ['alvo', 'sorriso sorrir sorri sorrindo sorria rindo'], oku: ['alvo', 'oku senhora mulher velha'],
  mao: ['alvo', 'mão mãos dedos'], lenco: ['alvo', 'lenço'], hora: ['alvo', 'hora horário horas relógio|nove e meia|nove e dez|às nove|21h10|21h'], sal: ['alvo', 'sal'], chave: ['alvo', 'chave'], quadro: ['alvo', 'quadro quadrinho cena'],
  grande: ['qual', 'gigante gigantesco gigantesca enorme enormes imenso imensa colossal descomunal grande grandão titânico|tamanho de um prédio|tamanho do farol|metros|andares'],
  triste: ['expr', 'triste tristeza abatida séria sério calada silêncio silenciosa|sem falar|não responde|não responder|não diz nada|não dizer nada|não fala nada'], chorando: ['expr', 'chorar chore chora chorando choro lágrima lágrimas'],
  bravo: ['expr', 'raiva brava bravo furiosa furioso irritada irritado ódio|com raiva'], assustado: ['expr', 'medo assustada assustado assustar susto apavorada'],
  mentira: ['ideia', 'mentira mentiu mentindo mentir mente mentiroso inventou inventando inventar enganou enganando enganar falso falsa desconfiar desconfia desconfie desconfiada|não viu'],
  duvida: ['ideia', 'dúvida hesita hesitar hesite|não sabe se perdoa|não sei se perdoo|ainda não perdoa|talvez perdoe'], perdao: ['ideia', 'perdoar perdoa perdoe perdão perdoo']
};
const sem = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/(.)\1{2,}/g, '$1');
const toks = (s) => sem(s).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
const W = new Map(), EXPRS = [];
for (const c in LEX) LEX[c][1].split('|').forEach((p, i) => { if (i === 0) toks(p).forEach((w) => W.set(w, c)); else { const t = toks(p); t.length > 1 ? EXPRS.push([t, c]) : W.set(t[0], c); } });
EXPRS.sort((a, b) => b[0].length - a[0].length);
const STOP = new Set(toks('a o as os um uma uns umas de do da dos das no na nos nas em e que você vc eu ele ela eles elas isso esse essa este esta aqui ali com para pra pro por mais muito bem se seu sua dele dela deveria devia podia poderia acho so tipo sei la cara mano ai quando onde como mas porque tem ter fica ficar deixa deixar fazer faz faça desse dessa nesse nessa ser tudo todo toda agora sobre entre ate depois antes'));
STOP.delete('muda'); W.delete('cara');
const NEG = new Set(['nao', 'nunca', 'sem', 'jamais', 'nem', 'nada', 'menos', 'chega', 'demais']);
const fon = (w) => w.replace(/g(?=[ei])/g, 'j').replace(/ss|c(?=[ei])|z/g, 's').replace(/ch|sh/g, 'x').replace(/h/g, '');
const FON = new Map(); for (const [w, c] of W) if (w.length > 4) FON.set(fon(w), c);
function dist(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i * j ? 0 : i + j));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
function conceito(w) {
  if (W.has(w)) return W.get(w);
  if (STOP.has(w) || NEG.has(w)) return null;
  for (const s of ['zinho', 'zinha', 'zao', 'inho', 'inha', 'ao', 's']) if (w.endsWith(s) && w.length - s.length >= 4) for (const f of ['', 'o', 'a']) { const b = w.slice(0, -s.length) + f; if (W.has(b)) return W.get(b); }
  if (w.length > 4 && FON.has(fon(w))) return FON.get(fon(w));
  const lim = w.length < 5 ? 0 : w.length < 8 ? 1 : 2; if (!lim) return null;
  let m = 9, cs = new Set();
  for (const [x, c] of W) if (x.length > 4 && x[0] === w[0] && Math.abs(x.length - w.length) <= lim) { const k = dist(w, x); if (k <= lim && k <= m) { if (k < m) { m = k; cs = new Set(); } cs.add(c); } }
  return cs.size === 1 ? [...cs][0] : null;
}
const COISAS = new Set(['kaiju', 'animal', 'fantasma', 'maquina', 'desastre', 'explosao']);
const SEMPEDIDO = /\b(adorei|gostei|amei|parabens|odiei)\b|\b(esta|ta) um \w+ de\b/;
function trecho(s) {
  const t = toks(s), c = []; let neg = false;
  for (let i = 0; i < t.length;) {
    const e = EXPRS.find(([p]) => p.every((w, k) => t[i + k] === w));
    if (e) { c.push(e[1]); i += e[0].length; continue; }
    if (NEG.has(t[i])) neg = true;
    const k = conceito(t[i]); if (k) c.push(k); i++;
  }
  const tem = (k) => c.includes(k), tipo = (k) => c.find((x) => LEX[x][0] === k), acao = tipo('acao');
  let coisa = tipo('coisa'); const vago = coisa === 'criatura' && !tem('grande');
  if (coisa === 'criatura' || coisa === 'bichogrande' || (coisa === 'animal' && tem('grande'))) coisa = 'kaiju';
  const compara = /\b(é|parece|parecia|lembra|era|seria)\b/.test(s.toLowerCase());
  return { c, tem, acao, coisa, vago, neg, expr: tipo('expr'), alvo: c.filter((x) => LEX[x][0] === 'alvo'), compara, nega: neg };
}
// Devolve {tipo:'caso',opcao} | {tipo:'coisa',valor} | {tipo:'expr',valor} | {tipo:'pergunta',motivo}
function ler(texto, tema, ctx = {}) {
  if (SEMPEDIDO.test(sem(texto))) return { tipo: 'pergunta', motivo: 'nada' };
  const ts = texto.split(/[,.;!?\n]+|\bmas\b|\bporém\b|\bem vez\b/i).map(trecho).filter((x) => x.c.length);
  if (!ts.length) return { tipo: 'pergunta', motivo: 'nada' };
  const achados = [];
  for (const x of ts) {
    const r = doCaso(x, tema) || daIdeia(x, ctx); if (r) achados.push(r);
  }
  const unicos = [...new Map(achados.map((r) => [r.tipo + (r.opcao || r.valor), r])).values()];
  if (unicos.length === 1) return unicos[0];
  if (unicos.length > 1) { const caso = unicos.filter((r) => r.tipo === 'caso'); return caso.length === 1 ? caso[0] : { tipo: 'pergunta', motivo: 'duas', leituras: unicos }; }
  return { tipo: 'pergunta', motivo: 'metade' };
}
function doCaso(x, tema) {
  const { tem, acao, neg, coisa } = x, caso = (opcao) => ({ tipo: 'caso', opcao });
  if (coisa) return null;
  const conserta = acao === 'reescrever' && !tem('balao'), tira = acao === 'remover' || acao === 'desligar';
  if (tema === 'A1') {
    if (acao === 'reescrever' && tem('balao')) return caso('A1b');
    if (tira || tem('noite') || (tem('luz') && neg) || (conserta && (tem('luz') || x.alvo.every((a) => a === 'quadro')))) return caso('A1a');
  }
  if (tema === 'A2') {
    if (acao === 'reescrever' && tem('balao')) return caso('A2b');
    if (tem('barba')) return caso(neg || tira || tem('balao') ? 'A2b' : 'A2a');
    if (conserta && x.alvo.every((a) => a === 'quadro')) return caso('A2a');
  }
  if (tema === 'A3') {
    if (tem('sol')) return caso(tira || neg ? 'A3a' : 'A3b');
    if (tem('noite') || (conserta && x.alvo.every((a) => a === 'quadro'))) return caso('A3a');
  }
  if (tema === 'S' && tem('explicar')) return caso('Sx');
  return null;
}
function daIdeia(x, ctx) {
  if (x.coisa && COISAS.has(x.coisa)) { if (x.neg || x.acao === 'remover' || (x.compara && !x.acao)) return null; return { tipo: 'coisa', valor: x.coisa, vago: x.vago }; }
  if (ctx.gente && !x.neg) { if (x.expr) return { tipo: 'expr', valor: x.expr }; if (x.tem('sorriso') && x.acao !== 'remover') return { tipo: 'expr', valor: 'sorriso' }; }
  return null;
}
globalThis.RP = Object.assign(globalThis.RP || {}, { ler });
})();
