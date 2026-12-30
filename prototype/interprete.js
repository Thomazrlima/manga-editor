// Lê o pedido digitado. Dicionário e regras; sem rede e sem IA. Ver docs/design/pedido-livre.md.
(() => {
const LEX = {
  acrescentar: ['acao', 'devolver devolve devolva volta voltar volte cade desenhar desenhe desenha colocar coloque coloca pôr ponha põe botar bote bota adicionar adicione adiciona acrescentar acrescente incluir inclua criar crie cria inserir aparecer apareça aparece surgir surja surge invadir invade meter mete quero queria faltou falta|que tal|imagina|cabia|merecia'],
  remover: ['acao', 'tirar tire tira remover remova remove cortar corte corta apagar apague apaga eliminar elimina excluir sumir some deletar sair saia sai'],
  ampliar: ['acao', 'aumentar aumente aumenta ampliar amplie amplia destacar destaque maior crescer'],
  reescrever: ['acao', 'reescrever reescreva trocar troque troca mudar mude muda corrigir corrija corrige alterar altere acertar acerta acerte ajustar ajuste ajusta arrumar arruma arrume consertar conserta conserte'],
  esconder: ['acao', 'esconder esconda esconde ocultar oculte oculta cobrir cubra|não mostre|não mostra|não mostrar|não revele|não revela|só depois|deixa para depois|deixar para depois'],
  explicar: ['acao', 'explicar explique explica esclarecer esclareça'],
  kaiju: ['coisa', 'kaiju godzila godzilla titã titãs colosso|monstro gigante'], criatura: ['coisa', 'monstro monstrão monstrengo criatura criaturas besta fera bicho bichão dragão demônio aberração'],
  animal: ['coisa', 'gato gata gatinho cachorro cachorrinho pássaro passarinho gaivota coelho rato leão tigre urso cavalo peixe sapo galinha vaca cabra coruja borboleta unicórnio elefante girafa raposa lobo ovelha pato'], bichogrande: ['coisa', 'lagarto lagartão dinossauro dino tiranossauro rex dragão alien alienígena extraterrestre polvo lula caranguejo baleia tubarão macaco gorila cobra serpente'],
  fantasma: ['coisa', 'fantasma fantasminha assombração espírito alma espectro zumbi vampiro bruxa esqueleto múmia lobisomem'], maquina: ['coisa', 'robô robôs robozão máquina mecha androide ciborgue carro carrinho foguete avião helicóptero moto caminhão nave ovni drone|disco voador'],
  desastre: ['coisa', 'tempestade tsunami terremoto furacão tornado temporal onda maremoto vulcão meteoro meteorito avalanche enchente'], explosao: ['coisa', 'explosão explodir explode exploda explodindo bomba bum dinamite|fogos de artifício'],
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
  // "Ele é um leão", "parece um robô", "que fera": figura de linguagem, não pedido de desenho.
  const baixo = s.toLowerCase(), compara = /(^|\s)(é|parece|parecia|parecendo|lembra|era|seria|virou)(\s|$)/.test(baixo)
    || /\b(ele|ela|cara|menina|menino|velho|velha|mina|moço|moça|daigo|tora) e (um|uma)\b/.test(baixo) || /^\s*(que|mas que)\s+\S+[\s!.]*$/.test(baixo);
  return { c, tem, acao, coisa, vago, neg, expr: tipo('expr'), alvo: c.filter((x) => LEX[x][0] === 'alvo'), compara, nega: neg };
}
// Lê a anotação escrita num quadro. ctx: {gente, fala, janela, farol, barba}.
// Devolve a mudança a aplicar, ou null para guardar só como anotação.
function interpretar(texto, ctx = {}) {
  const aspas = texto.match(/["“](.+?)["”]/);
  if (aspas && ctx.fala !== undefined) return { fala: aspas[1] };
  if (SEMPEDIDO.test(sem(texto))) return null;
  // Conversa fiada ("eu amo gatos", "meu cachorro morreu") não manda desenhar nada.
  if (/^\s*(eu (amo|adoro|odeio|tenho|vi|sou|li)|meu|minha|ontem|amanh[ãa])(\s|$)/i.test(texto)) return null;
  for (const parte of texto.split(/[,.;!?\n]+|\bmas\b|\bporém\b|\bem vez\b/i)) {
    const x = trecho(parte); if (!x.c.length) continue;
    const { tem, acao, neg, coisa } = x, tira = acao === 'remover' || acao === 'desligar' || neg;
    if (coisa && COISAS.has(coisa)) { if (tira) return { ideia: null }; if (x.compara && !acao) continue; return { ideia: coisa }; }
    if (ctx.barba && tem('barba')) return { barba: !tira && !tem('balao') };
    if (ctx.farol && (tem('luz') || tem('noite') || acao === 'desligar')) return { cena: tira || tem('noite') || /apag|deslig|escur/.test(sem(parte)) ? 'apagado' : 'feixe' };
    if (ctx.janela && tem('sol')) return { cena: tira ? 'sala' : 'salaDia' };
    if (ctx.janela && tem('noite')) return { cena: tira ? 'salaDia' : 'sala' };
    if (tira && tem('balao')) return { fala: '' };
    if (ctx.gente && !neg) { if (x.expr) return { expr: x.expr }; if (tem('sorriso') && acao !== 'remover') return { expr: 'sorriso' }; }
  }
  return null;
}
globalThis.RP = Object.assign(globalThis.RP || {}, { interpretar, sem });
})();
