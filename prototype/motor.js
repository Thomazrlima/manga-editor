// Regras do jogo, sem tela. Cada autor é um arquivo em casos/ (formato em casos/LEIA.md).
(() => {
const RP = (globalThis.RP = globalThis.RP || {});
RP.casos = RP.casos || {};
const sem = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
// Os envelopes, na ordem em que a primeira edição os libera. A prova de teste (oculto) não conta.
const lista = () => Object.values(RP.casos).filter((c) => !c.oculto).sort((a, b) => (a.fila || a.ordem) - (b.fila || b.ordem));
// Na estreia, um envelope por vez: o seguinte chega quando o anterior vai para a gráfica.
function liberado(S, id) {
  if (S.edicao > 1 || S.casos[id]) return true;
  const l = lista();
  return l.slice(0, l.findIndex((c) => c.id === id)).every((c) => S.casos[c.id]?.resultado);
}
// `paciencia` é o clima entre editor e autor: começa no meio, sobe e desce conforme o gosto dele. Nunca trava nada.
const PACIENCIA = 3, MAXIMO = 5;

// Na edição 2, cada autor traz o capítulo seguinte, montado a partir do que você publicou.
const EDICOES = 5;
const feitos = new Map();
// A cada edição o editor ganha mais jeitos de enquadrar. Nenhum conserta erro; cada um tem um quadro em que o autor pede por ele.
const ENQUADRES = [
  { id: 'perto', de: 2, rotulo: 'Chegar perto', muda: { enquadra: 'perto' }, palavras: ['chega perto', 'chegar perto', 'aproxim', 'zoom', 'close'] },
  { id: 'espelho', de: 2, rotulo: 'Espelhar', muda: { enquadra: 'espelho' }, palavras: ['espelh', 'inverte'] },
  { id: 'inclinado', de: 3, rotulo: 'Inclinar', muda: { enquadra: 'inclinado' }, palavras: ['inclin', 'entorta'] },
  { id: 'cinza', de: 3, rotulo: 'Preto e branco', muda: { enquadra: 'cinza' }, palavras: ['preto e branco', 'sem cor', 'tira a cor'] },
  { id: 'normal', de: 2, rotulo: 'Enquadramento normal', muda: { enquadra: null }, palavras: ['enquadramento normal', 'sem efeito', 'tira o efeito'] }
];
// Recorta, espelha ou inclina o desenho pronto, sem saber o que há nele.
function enquadrar(svg, como) {
  const m = /viewBox="([^"]+)"/.exec(svg);
  if (!m) return svg;
  const [x, y, w, h] = m[1].split(' ').map(Number), dentro = (t) => svg.replace(/^(<svg[^>]*>)([\s\S]*)(<\/svg>)$/, (_, a, b, c) => `${a}<g transform="${t}">${b}</g>${c}`);
  if (como === 'perto') return svg.replace(m[0], `viewBox="${x + w * .16} ${y + h * .13} ${w * .68} ${h * .68}"`);
  if (como === 'espelho') return RP.arte.legivel(svg).replace(/^(<svg[^>]*>)([\s\S]*)(<\/svg>)$/, (_, a, b, c) => `${a}<g transform="translate(${2 * x + w},0) scale(-1,1)">${b}</g>${c}`);
  if (como === 'inclinado') return dentro(`translate(${x + w / 2},${y + h / 2}) rotate(-9) scale(1.25) translate(${-x - w / 2},${-y - h / 2})`);
  return como === 'cinza' ? svg.replace('<svg', '<svg style="filter:grayscale(1) contrast(1.1)"') : svg;
}
// Como o autor chega: chateado se o capítulo dele foi mal ou se a revista foi mal; animado se o dele esgotou.
function climaDe(S, mem) {
  if (mem.passo < 0 || mem.estilo || mem.erradas.length >= 2 || mem.relacao <= 1) return 'receio';
  if (mem.passo > 0 || mem.relacao >= 4) return 'confia';
  return S.notas?.[S.edicao - 1]?.valor < 5 ? 'receio' : null;
}
const comClima = new WeakMap();
const vestir = (c) => {
  if (c.oculto) return c;
  if (!comClima.has(c)) comClima.set(c, { ...c, quadros: Object.fromEntries(Object.entries(c.quadros).map(([qid, q]) => [qid, { ...q, opcoes: [...q.opcoes, ...CLIMAS, ...INVENCOES] }])) });
  return comClima.get(c);
};
function caso(S, id) {
  const base = RP.casos[id], mem = S.edicao > 1 && S.memoria[id];
  if (!mem || !base.continuacao) return vestir(base);
  const clima = climaDe(S, mem), chave = id + S.edicao + clima + S.semente + JSON.stringify(mem);
  if (!feitos.has(chave)) {
    // temporada.js sorteia os erros com a semente do jogo; sem ele, vale o capítulo escrito à mão.
    const novo = { ...base, ...(RP.temporada ? RP.temporada.capitulo(base, mem, S.edicao, S.semente) : base.continuacao(mem, S.edicao)) };
    const t = clima && base.tom?.[clima], postura = clima;
    // `chegada` é a fala curta para o balão sobre a página: com humor, é ele que aparece.
    // Quem já abriu com "chefe" não repete o "chefe" na segunda frase.
    const segue = !t ? '' : /chefe/i.test(t.saudacao) ? novo.autor.saudacao.replace(/^Chefe[,!]\s*/, '').replace(/, chefe(?=[.!?])/g, '').replace(/^./, (l) => l.toUpperCase()) : novo.autor.saudacao;
    if (t) novo.autor = { ...novo.autor, ...t, postura, chegada: t.saudacao, saudacao: `${t.saudacao} ${segue}` };
    const extras = ENQUADRES.filter((o) => o.de <= S.edicao).map((o) => ({ ...o, enq: true }));
    novo.quadros = Object.fromEntries(Object.entries(novo.quadros).map(([qid, q]) => [qid, { ...q, opcoes: [...q.opcoes, ...extras.filter((x) => !q.opcoes.some((o) => o.id === x.id))] }]));
    feitos.set(chave, novo);
  }
  return vestir(feitos.get(chave));
}
// A paciência também lembra: capítulo que esgotou e capa dão folga; mexer no estilo azeda.
const folego = (mem) => !mem ? PACIENCIA : Math.max(1, Math.min(MAXIMO, PACIENCIA + (mem.estilo ? -1 : mem.passo > 0 ? 1 : 0) + (mem.capa ? 1 : 0) + ((mem.relacao ?? 3) >= 4 ? 1 : (mem.relacao ?? 3) <= 1 ? -1 : 0)));
function novoCaso(c, max) { const clima = c.autor.postura; return { edits: {}, vistos: {}, paciencia: max, max, ...(clima ? { clima } : {}), chat: [{ de: 'ela', texto: c.autor.saudacao, humor: rosto(clima, 'sorriso') }], foco: null, resultado: null }; }
// Sobe quando os capítulos sorteados mudam: uma edição pela metade recomeça, porque as mexidas cairiam em outros quadros.
const CONTEUDO = 5;
const novo = () => ({ v: 7, conteudo: CONTEUDO, semente: RP.vendas.novaSemente(), fase: 'capa', atual: null, edicao: 1, capa: null, memoria: {}, historico: [], notas: {}, casos: {} });
// Partida salva pela versão anterior: fica o que já foi publicado (edição, notas, memória); a edição em andamento recomeça,
// porque os capítulos mudaram.
function migrar(d) {
  if (!d || !d.casos) return null;
  if (d.v === 7) {
    if (d.conteudo === CONTEUDO) return d;
    // Edição já fechada não tem o que recomeçar: fica a nota, a falência ou o balanço da temporada como estavam.
    if (!(d.edicao > 1) || !Object.keys(d.casos).length || (d.notas?.[d.edicao] && fechada(d))) return { ...d, conteudo: CONTEUDO };
    const notas = { ...d.notas };
    delete notas[d.edicao];
    return { ...d, conteudo: CONTEUDO, notas, casos: {}, atual: null, capa: null, historico: (d.historico || []).filter((h) => h.edicao < d.edicao), fase: d.fase === 'capa' ? 'capa' : 'mesa' };
  }
  if (d.v !== 6) return null;
  const novo_ = novo(), edicao = d.edicao || 1, notas = { ...d.notas };
  delete notas[edicao];
  return { ...novo_, edicao, notas, memoria: d.memoria || {}, historico: (d.historico || []).filter((h) => h.edicao < edicao), fase: d.fase === 'capa' ? 'capa' : 'mesa', aprendeu: d.aprendeu };
}
// Partida salva com algo que o jogo de hoje não tem (quadro que sumiu, tela desconhecida, campo estragado):
// perde só o capítulo que quebraria, em vez de travar na abertura.
function sanear(S) {
  for (const k of ['casos', 'memoria', 'notas']) if (!S[k] || typeof S[k] !== 'object') S[k] = {};
  if (!Array.isArray(S.historico)) S.historico = [];
  if (!['capa', 'mesa', 'temporada', 'caso'].includes(S.fase)) S.fase = 'mesa';
  S.edicao = Math.max(1, Math.floor(Number(S.edicao)) || 1);
  if (S.capa && !RP.casos[S.capa]) S.capa = null;
  for (const id in S.casos) {
    const s = S.casos[id];
    let inteiro = false;
    if (RP.casos[id] && s?.edits && Array.isArray(s.chat)) {
      const q = caso(S, id).quadros;
      inteiro = [s.foco, ...Object.keys(s.edits), ...s.chat.map((m) => m.quadro), ...(s.resultado?.cartas || []).map((k) => k.quadro)].every((x) => !x || q[x]);
    }
    if (inteiro) continue;
    // De uma edição já fechada fica o resultado, senão ela reabriria com a nota já dada e sem como avançar.
    if (RP.casos[id] && s?.resultado && S.notas[S.edicao]) {
      S.casos[id] = { ...s, edits: {}, chat: [], foco: null, resultado: { ...s.resultado, cartas: [] } };
      if (S.fase === 'caso' && S.atual === id) S.fase = 'mesa';
    } else delete S.casos[id];
  }
  if (S.fase === 'caso' && !S.casos[S.atual]) S.fase = 'mesa';
  return S;
}
function abrirCaso(S, id) {
  S.atual = id;
  if (!S.casos[id]) {
    // No primeiro capítulo da vida, mexer no quadro de estilo ensina sem punir.
    const primeiro = S.edicao === 1 && !caso(S, id).oculto && !Object.keys(S.casos).some((k) => !RP.casos[k]?.oculto);
    S.casos[id] = { ...novoCaso(caso(S, id), folego(S.edicao > 1 && S.memoria[id])), ...(primeiro ? { primeiro } : {}) };
  }
  return S.casos[id];
}
const fechada = (S) => lista().every((c) => S.casos[c.id]?.resultado);
// A capa entra na segunda edição e se escolhe antes de publicar o primeiro capítulo; os erros dela contam em dobro.
const podeCapa = (S) => S.edicao > 1 && !lista().some((c) => S.casos[c.id]?.resultado);
function escolherCapa(S, id) { if (!podeCapa(S)) return false; S.capa = id; return true; }
// O que o capítulo publicado vai causar no seguinte, em frases para o jogador.
const NOMES_IDEIA = { kaiju: 'O monstro gigante', animal: 'O bichinho', fantasma: 'O fantasma', maquina: 'O robô', desastre: 'A onda gigante', explosao: 'A explosão' };
function ecos(c, mem) {
  const l = c.eco ? c.eco(mem) : [];
  if (mem.ideias.length) l.push(`${NOMES_IDEIA[mem.ideias[0]] || 'O que você pediu'} volta na abertura.`);
  if (mem.estilo) l.push('Mexeram no quadro favorito de quem desenha: a paciência volta mais curta.');
  else if (mem.passo > 0) l.push('O capítulo esgotou: a paciência volta maior.');
  if (mem.capa) l.push('Sair na capa deu ânimo para o próximo.');
  if (mem.relacao >= 4) l.push('Vocês se entenderam na revisão: bom humor no próximo.');
  else if (mem.relacao <= 1) l.push('A revisão azedou o clima para o próximo.');
  return l;
}
// Pista em três degraus: a inquietação do autor (grátis), a página (-0,1) e o quadro (-0,3).
// Cada erro custa o degrau mais alto pedido; nenhum degrau mostra o conserto.
const PRECO = { 1: 0, 2: .1, 3: .3 };
function pendente(S) {
  const c = caso(S, S.atual), s = S.casos[S.atual];
  return c.erros.find((er) => { const m = montar(c, er.quadro, s.edits[er.quadro]); return !er.certo(m.estado, m.fala); });
}
function pista(S, nivel = 3) {
  const s = S.casos[S.atual];
  if (!s || s.resultado) return null;
  const er = pendente(S);
  if (!er) return { quadro: null };
  const guarda = (k) => { s[k] = s[k] || []; if (!s[k].includes(er.quadro)) s[k].push(er.quadro); };
  if (nivel === 1) guarda('pistas1'); else if (nivel === 2) guarda('pistas2'); else guarda('pistas');
  return { quadro: er.quadro, nivel, dica: er.dica };
}
// O que já foi pedido sobre o erro da vez, e quanto falta pagar em cada degrau.
function degraus(S) {
  const s = S.casos[S.atual], er = s && !s.resultado && pendente(S);
  if (!er) return null;
  const tem = (k) => (s[k] || []).includes(er.quadro), usado = { 1: tem('pistas1'), 2: tem('pistas2'), 3: tem('pistas') };
  const pago = usado[3] ? PRECO[3] : usado[2] ? PRECO[2] : 0;
  return { quadro: er.quadro, dica: er.dica, usado, preco: { 1: 0, 2: Math.max(0, Math.round((PRECO[2] - pago) * 10) / 10), 3: Math.round((PRECO[3] - pago) * 10) / 10 } };
}
// Quanto as pistas de um capítulo tiram da nota.
const custoPistas = (s) => (s.pistas || []).length * PRECO[3] + (s.pistas2 || []).filter((q) => !(s.pistas || []).includes(q)).length * PRECO[2];
// A nota da edição: pesa o que você pegou, o que estragou, o que acrescentou e um pouco de sorte.
const NOTA_MINIMA = 3;
function fechamento(S, sorteio = () => RP.vendas.acaso(S.semente, S.edicao, 'sorte')) {
  if (!fechada(S)) return null;
  S.notas = S.notas || {};
  if (S.notas[S.edicao]) return S.notas[S.edicao];
  let total = 0, pegos = 0, peso = 0, acertos = 0, estragos = 0, acrescimos = 0, pistas = 0, soltas = 0;
  const apostas = [];
  // Uma fileira por série e, para o que o editor acrescentou, quem reparou e no quê.
  const series = [], detalhes = [];
  for (const c of lista()) {
    const r = S.casos[c.id].resultado, m = r.memoria || {};
    total += r.total; pegos += r.total - r.restantes;
    // O capítulo da capa conta duas vezes.
    const vezes = r.capa ? 2 : 1; peso += r.total * vezes; acertos += (r.total - r.restantes) * vezes; estragos += r.estragos; pistas += custoPistas(S.casos[c.id]);
    series.push({ id: c.id, serie: c.serie, pegos: r.total - r.restantes, total: r.total, vezes });
    // Final ousado agrada. A aposta e as mexidas sem motivo têm linha própria.
    acrescimos += .5 * (m.ousou || []).length;
    if ((m.ousou || []).length) detalhes.push({ leitor: 'Kiyo', texto: `A virada em ${c.serie} me pegou.`, valor: .5 * m.ousou.length });
    soltas += r.soltas || 0;
    apostas.push({ aposta: r.aposta, capa: r.capa, serie: c.serie });
  }
  const limite = (v, a, b) => Math.max(a, Math.min(b, v)), um = (v) => Math.round(v * 10) / 10;
  const erros = um(1 + 8 * acertos / peso), extra = um(limite(acrescimos, -1.5, 1.5)), ruins = um(-.7 * estragos) || 0, sorte = um(sorteio() - .5), dicas = um(-pistas) || 0;
  const anterior = S.notas[S.edicao - 1]?.valor;
  const conta = RP.vendas.edicao(apostas, pegos, total), aposta = um(conta.nota) || 0, semMotivo = -Math.min(2, Math.round(15 * soltas) / 100) || 0;
  for (const x of apostas) if (x.aposta) detalhes.push({ leitor: x.aposta.nota > 0 ? 'Kenta' : 'Dona Fumi', texto: `${RP.vendas.frase('{x}', x.aposta.k)} em ${x.serie}: ${RP.vendas.SAIDAS[x.aposta.saida].toLowerCase()}.`, valor: x.aposta.nota, aposta: true });
  const valor = um(limite(erros + extra + ruins + dicas + aposta + semMotivo + sorte, 0, 10)), sequencia = RP.carreira?.sequencia(S.historico) || 0;
  const vendas = RP.vendas.exemplares(valor, conta.fator * (1 + (RP.carreira?.bonus(sequencia) || 0)));
  const acumulado = Object.entries(S.notas).reduce((n, [ed, x]) => n + (Number(ed) < S.edicao ? x.vendas ?? RP.vendas.exemplares(x.valor) : 0), vendas);
  return (S.notas[S.edicao] = { valor, pegos, total, erros, extra, ruins, dicas, aposta, soltas, semMotivo, sorte, vendas, acumulado, anterior, series, detalhes, sequencia, ...(RP.carreira ? { leitura: RP.carreira.leitura(S) } : {}) });
}
// Com a nota muito baixa no fim de uma edição, a revista vai à falência.
// A nota mínima sobe a cada edição (regras.js). Na primeira vez abaixo dela vem o aviso; na segunda, a revista fecha.
const minima = (S) => RP.regras?.minima(S.edicao) ?? NOTA_MINIMA;
function faliu(S) {
  if (!fechada(S) || fechamento(S).valor >= minima(S)) return false;
  S.aviso = S.aviso || S.edicao;
  return S.aviso < S.edicao;
}
// Depois da temporada, quem quiser segue no plantão: edições sorteadas, sem fim.
const temMais = (S) => !!S.plantao || S.edicao < EDICOES;
function proximaEdicao(S) {
  if (!temMais(S) || !fechada(S)) return false;
  // Publicação salva por uma versão sem memória: refaz a conta.
  const nova = {};
  for (const c of lista()) {
    const s = S.casos[c.id];
    if (!s.resultado.memoria) { S.atual = c.id; s.resultado = null; publicar(S); }
    // O que já era cânone continua valendo, a menos que este capítulo tenha mudado.
    nova[c.id] = { ...caso(S, c.id).canon, ...s.resultado.memoria };
  }
  if (faliu(S)) return false;
  S.ecos = Object.fromEntries(lista().map((c) => [c.id, ecos(caso(S, c.id), S.casos[c.id].resultado.memoria)]));
  // O que saiu impresso, para abrir o próximo capítulo com "Anteriormente".
  S.antes = Object.fromEntries(lista().map((c) => { const d = caso(S, c.id); return [c.id, d.erros.slice(0, 3).map((er) => desenho(d, er.quadro, S.casos[c.id].edits[er.quadro], [320, 220]))]; }));
  S.memoria = nova;
  S.casos = {}; S.atual = null; S.capa = null; S.edicao += 1;
  return true;
}

function montar(c, qid, e = {}) {
  const q = c.quadros[qid];
  return { estado: { ...q.estado, ...e.estado }, fala: e.fala !== undefined ? e.fala : q.fala || [], nota: e.nota };
}
// Clima: uma camada por cima do desenho pronto. Muda o tom do quadro sem mexer no que ele conta.
const ATMOSFERAS = [
  ['chuva', 'Chovendo', ['chuva', 'chovendo', 'chover']], ['lembranca', 'Lembrança', ['lembranca', 'flashback', 'memoria']],
  ['foco', 'Linhas de foco', ['linhas de foco', 'impacto', 'dramatic']], ['brilho', 'Com brilhos', ['brilho', 'brilhando', 'cintil']],
  ['sombrio', 'Sombrio', ['sombrio', 'clima pesado', 'tenso']], ['entardecer', 'Entardecer', ['entardecer', 'fim de tarde', 'por do sol']]
];
const CLIMAS = ATMOSFERAS.map(([id, rotulo, palavras]) => ({ id: 'atm_' + id, rotulo, muda: { atmosfera: id }, palavras, atm: true }))
  .concat({ id: 'atm_limpo', rotulo: 'Sem clima', muda: { atmosfera: null }, palavras: ['sem clima', 'sem chuva', 'tira a chuva', 'limpa o clima'], atm: true });
const INVENCOES = [['animal', 'Um bichinho'], ['fantasma', 'Um fantasma'], ['kaiju', 'Um monstro'], ['maquina', 'Um robô'], ['desastre', 'Uma onda'], ['explosao', 'Explosão']]
  .map(([k, rotulo]) => ({ id: 'inv_' + k, rotulo, muda: { ideia: k }, palavras: [] }));
function atmosfera(svg, qual) {
  const m = /viewBox="([^"]+)"/.exec(svg); if (!m) return svg;
  const [x, y, w, h] = m[1].split(' ').map(Number), n = (v) => Math.round(v * 10) / 10, u = Math.min(w, h) / 100;
  const rep = (q, f) => Array.from({ length: q }, (_, i) => f(i)).join('');
  const veu = (cor, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cor}" opacity="${o}"/>`;
  const traco = (d, cor, l, o) => `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${n(l)}" stroke-linecap="round" opacity="${o}"/>`;
  const camada = {
    chuva: () => veu('#2b3f66', .22) + traco(rep(60, (i) => `M${n(x + (i * 53) % 101 / 101 * w)},${n(y + (i * 37) % 97 / 97 * h)}l${n(-3 * u)},${n(10 * u)}`), '#eaf4ff', .8 * u, .8),
    lembranca: () => veu('#c9a86a', .38) + [3, 6].map((r) => `<rect x="${n(x + r * u)}" y="${n(y + r * u)}" width="${n(w - 2 * r * u)}" height="${n(h - 2 * r * u)}" rx="${n(5 * u)}" fill="none" stroke="#fffaf0" stroke-width="${n(u)}" opacity=".85"/>`).join(''),
    foco: () => traco(rep(44, (i) => { const a = i / 44 * 6.283 + (i % 3) * .04, c = Math.cos(a), s = Math.sin(a), r = .34 + (i % 4) * .04; return `M${n(x + w / 2 + c * w * r * 1.15)},${n(y + h / 2 + s * h * r * 1.15)}L${n(x + w / 2 + c * w)},${n(y + h / 2 + s * h)}`; }), '#17121f', 1.1 * u, .75),
    brilho: () => rep(11, (i) => { const cx = x + (i * 61 + 13) % 97 / 97 * w, cy = y + (i * 43 + 7) % 89 / 89 * h, r = (2.5 + i % 3 * 1.5) * u; return `<path d="M${n(cx)},${n(cy - r * 2)}Q${n(cx)},${n(cy)} ${n(cx + r * 2)},${n(cy)}Q${n(cx)},${n(cy)} ${n(cx)},${n(cy + r * 2)}Q${n(cx)},${n(cy)} ${n(cx - r * 2)},${n(cy)}Q${n(cx)},${n(cy)} ${n(cx)},${n(cy - r * 2)}Z" fill="#fff6c2" stroke="#e8a400" stroke-width="${n(.4 * u)}"/>`; }),
    sombrio: () => veu('#120f22', .45) + traco(rep(16, (i) => `M${n(x + (i + .5) / 16 * w)},${n(y)}v${n((12 + (i * 7) % 22) * u)}`), '#05040c', 1.4 * u, .8),
    entardecer: () => veu('#ff7a2f', .28) + veu('#5a2a6e', .12)
  }[qual];
  return camada ? svg.replace(/<\/svg>$/, () => `<g pointer-events="none">${camada()}</g></svg>`) : svg;
}
// SVG e falas de um quadro, com as edições dadas. dim = [largura, altura].
function desenho(c, qid, e, dim) {
  const m = montar(c, qid, e), svg = c.desenhar(qid, m.estado, dim[0], dim[1]);
  const comAr = m.estado.atmosfera ? atmosfera(svg, m.estado.atmosfera) : svg;
  return { svg: m.estado.enquadra ? enquadrar(comAr, m.estado.enquadra) : comAr, fala: m.fala, nota: m.nota };
}

const mesmo = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function juntar(c, qid, e = {}, op) {
  const q = c.quadros[qid], n = { ...e, estado: { ...e.estado, ...op.muda } };
  // Nulo só some quando o quadro já não tinha nada ali: tirar o que veio impresso (a lembrança) precisa ficar anotado.
  for (const k in n.estado) if (mesmo(n.estado[k], q.estado?.[k]) || (n.estado[k] === null && q.estado?.[k] == null)) delete n.estado[k];
  if (!Object.keys(n.estado).length) delete n.estado;
  if (op.fala !== undefined) { if (mesmo(op.fala, q.fala || [])) delete n.fala; else n.fala = op.fala; }
  return n;
}
const sorteado = (t) => [...t].reduce((h, l) => Math.imul(h ^ l.charCodeAt(0), 16777619) >>> 0, 2166136261);
// As abas da conversa.
const GRUPOS = { cara: 'Cara', gesto: 'Gesto', vista: 'Posição', atmosfera: 'Clima', cenario: 'Cenário', ideia: 'Inventar' };
const grupoDe = (op) => GRUPOS[RP.semantica.chave(op)[0]] || 'Cena';
// As trocas mais naturais de cada assunto: entram na primeira tela, sem precisar pedir mais.
const BASICAS = new Set(('comemora ataca caindo daigo tora carne bravo susto sorri chora surpresa furiosa semlinha comlinha semsom comsom '
  + 'aceso apagado cheia metade vazia cabo lamina semfaca cheialua minguante semlua mancha limpo um dois noite dia apagar calar').split(' '));
// Opções de um quadro, cada uma com a edição que ela produziria (para a miniatura). Não diz se é certa.
function opcoes(S, qid) {
  const c = caso(S, S.atual), s = S.casos[S.atual];
  // Tirar o que foi acrescentado está sempre à mão, mesmo com o autor cansado.
  const k = s.edits[qid]?.estado?.ideia;
  const tirar = k ? [{ i: -1, rotulo: `Tirar ${NOMES_IDEIA[k].toLowerCase()}`, enq: false, edit: juntar(c, qid, s.edits[qid], { muda: { ideia: null } }) }] : [];
  return tirar.concat(naFrente((c.quadros[qid].opcoes || []).map((op, i) => ({ i, rotulo: op.rotulo, grupo: grupoDe(op), basica: BASICAS.has(op.id), enq: !!op.enq, edit: juntar(c, qid, s.edits[qid], op) }))
    .filter((o) => !mesmo(o.edit, s.edits[qid] || {}))
    // Embaralhado, mas sempre igual no mesmo quadro: a resposta certa não mora no primeiro lugar.
    .sort((a, b) => sorteado(`${S.edicao}${qid}${a.i}${a.rotulo}`) - sorteado(`${S.edicao}${qid}${b.i}${b.rotulo}`))));
}
// As básicas entram entre as cinco primeiras da aba, sem furar a ordem sorteada: a certa não ganha lugar fixo.
function naFrente(lista) {
  const vez = {}, frente = new Set([...lista].sort((a, b) => b.basica - a.basica).filter((o) => (vez[o.grupo] = (vez[o.grupo] || 0) + 1) <= 5));
  return [...lista.filter((o) => frente.has(o)), ...lista.filter((o) => !frente.has(o))];
}

const ROSTO = { receio: { neutro: 'triste', serio: 'triste', sorriso: 'neutro' }, confia: { neutro: 'sorriso', serio: 'sorriso' } };
const rosto = (clima, humor) => ROSTO[clima]?.[humor] || humor;
const diz = (s, texto, humor = 'neutro') => s.chat.push({ de: 'ela', texto, humor: rosto(s.clima, humor) });
const eu = (s, texto) => s.chat.push({ de: 'eu', texto });
const foto = (s, de, qid) => s.chat.push({ de, quadro: qid, edit: JSON.parse(JSON.stringify(s.edits[qid] || {})) });

function abrirQuadro(S, qid) {
  const c = caso(S, S.atual), s = S.casos[S.atual];
  if (s.foco === qid) return;
  s.foco = qid; s.assunto = null;
  foto(s, 'eu', qid);
  // No quadro que pede outro enquadramento, o autor faz o pedido em vez de comentar.
  const pedido = c.pedeEnquadre;
  if (pedido && pedido.quadro === qid && !s.edits[qid]?.estado?.enquadra) return diz(s, pedido.fala);
  // Com o autor chateado ou animado, o comentário do quadro sai com o jeito dele naquele dia.
  const abre = c.autor.abre, i = Object.keys(c.quadros).indexOf(qid);
  s.abertos = s.abertos || {};
  const jaViu = s.abertos[qid]; s.abertos[qid] = true;
  if (jaViu && c.autor.voz) return variar(c, s, 'voltando');
  const comeco = abre ? abre[i % abre.length] : fala(c, s, 'puxa');
  diz(s, comeco ? `${comeco} ${c.quadros[qid].comento}` : c.quadros[qid].comento);
}
// Sorteio: nenhuma fala volta antes de as outras da lista saírem. `propria` é a linha fixa do autor, que entra no bolo.
function fala(c, s, lista, propria) {
  const l = [...(c.autor.voz?.[lista] || c.autor.voz?.sobre?.[lista.slice(6)] || [])];
  if (propria && !l.includes(propria)) l.push(propria);
  if (!l.length) return null;
  s.voltas = s.voltas || {};
  let saidas = s.voltas[lista] || [];
  if (saidas.length >= l.length) saidas = saidas.slice(-1);
  const livres = l.map((_, i) => i).filter((i) => !saidas.includes(i)), i = livres[Math.floor(Math.random() * livres.length)] ?? 0;
  s.voltas[lista] = [...saidas, i];
  return l[i];
}
const responde = (c, s, lista, padrao, humor, troca) => { const t = fala(c, s, lista) || padrao; diz(s, troca ? encaixar(t, troca).replace(/(^|Saku: |Rin: |[.!?] )(\p{Ll})/gu, (_, a, l) => a + l.toUpperCase()) : t, humor); };
// "em {x}" com "a faca" vira "na faca", e assim por diante.
const JUNTA = { em: 'n', de: 'd', por: 'pel' };
const encaixar = (t, x) => t.replace(/\b(em|de|por) \{x\}/i, (tudo, p) => (/^[oa]s? /.test(x) ? (p[0] === p[0].toUpperCase() ? JUNTA[p.toLowerCase()].replace(/^./, (l) => l.toUpperCase()) : JUNTA[p.toLowerCase()]) + x : tudo.replace('{x}', x))).replace('{x}', x);
const variar = (c, s, lista, propria, humor) => diz(s, fala(c, s, lista, propria), humor);
// Mexe no clima uma vez por assunto em cada quadro, para não dar para encher o medidor repetindo.
function sente(c, s, chave, quanto) {
  if (c.oculto || !quanto) return;
  s.julgou = s.julgou || {}; if (s.julgou[chave]) return;
  s.julgou[chave] = true; s.paciencia = Math.max(0, Math.min(MAXIMO, s.paciencia + quanto));
  // Quando os dois se entendem de vez, o autor solta por conta própria o que o incomoda. Uma vez por capítulo.
  const er = s.paciencia >= MAXIMO && !s.confidencia && c.erros.find((e) => { const m = montar(c, e.quadro, s.edits[e.quadro]); return !e.certo(m.estado, m.fala); });
  if (er && c.autor.voz) s.confidencia = er.quadro;
}
const confidencia = (c, s) => { if (s.confidencia && !s.confiou) { s.confiou = true; diz(s, `${c.autor.voz.dica} ${c.erros.find((e) => e.quadro === s.confidencia).dica}`, 'sorriso'); } };
function porque(S) {
  const c = caso(S, S.atual), s = S.casos[S.atual]; if (!s.foco) return;
  eu(s, 'Por quê?');
  if (c.quadros[s.foco].porque) return diz(s, c.quadros[s.foco].porque, 'serio');
  variar(c, s, 'porque', c.autor.voz ? null : c.autor.porque, 'serio');
}
function gostei(S) {
  const c = caso(S, S.atual), s = S.casos[S.atual]; if (!s.foco) return;
  eu(s, 'Gostei.');
  sente(c, s, s.foco + ':elogio', 1);
  variar(c, s, 'gostei', c.autor.gostei, 'sorriso'); confidencia(c, s);
}
// "Deixar assim": anotação do editor no canto do quadro. Não vale ponto nem diz se está certo.
function deixar(S) {
  const s = S.casos[S.atual]; if (!s.foco) return;
  (s.vistos = s.vistos || {})[s.foco] = true;
}
// Cada mensagem pertence ao último quadro aberto antes dela: o fio mostra só o do quadro em foco.
function fio(chat, qid) {
  let atual = null;
  return chat.map((m) => { if (m.quadro) atual = m.quadro; return !qid || atual === qid; });
}
function por(s, qid, edit) { if (Object.keys(edit).length) s.edits[qid] = edit; else delete s.edits[qid]; }
// Cada mudança guarda como estava, para o "Desfaz" voltar um passo de cada vez.
function gravar(s, qid, edit) {
  const antes = s.edits[qid] || {};
  if (!mesmo(antes, edit)) ((s.pilha = s.pilha || {})[qid] = s.pilha[qid] || []).push(antes);
  por(s, qid, edit);
}
const voltar = (s, qid) => por(s, qid, s.pilha?.[qid]?.pop() || {});
// O que o estilo protege: o que a primeira opção do quadro mexe.
function mexeEstilo(c, qid, chaves, mudouFala) {
  if (!c.estilo || c.estilo.quadro !== qid) return false;
  const op = c.quadros[qid].opcoes[0], protege = Object.keys(op.muda);
  return chaves.some((k) => protege.includes(k)) || (op.fala !== undefined && mudouFala);
}
// O que foge da história em qualquer quadro: ele avisa que não vê sentido e faz assim mesmo. Nunca inclui um conserto.
const ESTRANHO = { ideia: true, cenario: true, lua: ['duas', 'vermelha', 'nova'], faca: ['duas', 'colher'], par: ['tres', 'cruzado', 'nenhum'], farol: ['vermelho'], mancha: ['rasgo', 'desenho'], sombra: ['gato', 'duas'] };
// Pediu, o autor faz. A reação vem do temperamento dele, nunca de o pedido estar certo.
function pedir(c, s, qid, op) {
  const estilo = mexeEstilo(c, qid, Object.keys(op.muda), op.fala !== undefined);
  gravar(s, qid, juntar(c, qid, s.edits[qid], op));
  if (op.muda.ideia && !c.oculto) return inventou(c, s, qid, op.muda.ideia);
  const pedido = c.pedeEnquadre, [assunto, valor] = RP.semantica.chave(op), gosto = c.autor.voz?.gosto(assunto, valor) || 0;
  if (pedido && pedido.quadro === qid && pedido.id === op.id) { sente(c, s, qid + ':pedido', 1); diz(s, pedido.obrigado, 'sorriso'); }
  else if (estilo) { sente(c, s, qid + ':estilo', s.primeiro ? 0 : -2); responde(c, s, 'estilo', c.estilo.defesa, 'triste'); }
  else if (op.resposta) diz(s, op.resposta, op.humor || 'neutro');
  else {
    sente(c, s, `${qid}:${assunto}`, gosto);
    const farto = s.paciencia <= 0 && !c.oculto;
    const estranho = !farto && (ESTRANHO[assunto] === true || ESTRANHO[assunto]?.includes(valor));
    if (estranho) { responde(c, s, gosto > 0 ? 'estranho_bom' : 'estranho', c.autor.refiz, gosto > 0 ? 'sorriso' : gosto < 0 ? 'triste' : 'serio'); foto(s, 'ela', qid); return confidencia(c, s); }
    const especial = !farto && (s.voltas?.pedidos || 0) % 2 === 0 ? fala(c, s, 'sobre:' + assunto) : null;
    s.voltas = s.voltas || {}; s.voltas.pedidos = (s.voltas.pedidos || 0) + 1;
    if (especial) diz(s, especial, gosto < 0 ? 'triste' : gosto > 0 ? 'sorriso' : 'neutro');
    else responde(c, s, farto ? 'farto' : gosto > 0 ? 'amou' : gosto < 0 ? 'odiou' : 'topou', c.autor.refiz, farto ? 'serio' : gosto > 0 ? 'sorriso' : gosto < 0 ? 'triste' : 'neutro');
  }
  foto(s, 'ela', qid);
  confidencia(c, s);
}
// Invenção é aposta: o autor diz na hora se acha que encaixa. Nunca sobe o clima (senão render dica de graça).
function inventou(c, s, qid, k) {
  const e = RP.vendas.encaixe(c, c.id, qid, k);
  sente(c, s, 'ideia:' + k, e.F < 0 ? -1 : 0);
  if (s.paciencia <= 0) responde(c, s, 'farto', c.autor.refiz, 'serio');
  else diz(s, RP.vendas.reacao(c, c.id, qid, k, (lista) => fala(c, s, lista)) || c.autor.ideia, e.F > 0 ? 'sorriso' : e.F < 0 ? 'triste' : 'serio');
  foto(s, 'ela', qid);
  confidencia(c, s);
}
function escolher(S, i) {
  const c = caso(S, S.atual), s = S.casos[S.atual], qid = s.foco, op = qid && c.quadros[qid].opcoes[i];
  if (qid && i === -1) { eu(s, 'Tira isso.'); return ideia(c, s, qid, null); }
  if (!op) return;
  eu(s, op.rotulo); pedir(c, s, qid, op);
}
function desfazer(S) {
  const c = caso(S, S.atual), s = S.casos[S.atual]; if (!s.foco || !s.edits[s.foco]) return;
  voltar(s, s.foco); eu(s, 'Desfaz.'); responde(c, s, 'desfez', c.autor.voltei || 'Voltei como estava:', 'sorriso'); foto(s, 'ela', s.foco);
}
// Invenções do editor (monstro, gato...): entram na hora, pesam no humor e voltam na reação dos leitores.
function ideia(c, s, qid, k) {
  if (k) return pedir(c, s, qid, { id: 'inv_' + k, muda: { ideia: k } });
  gravar(s, qid, juntar(c, qid, s.edits[qid], { muda: { ideia: null } }));
  responde(c, s, 'desfez', c.autor.refiz, 'neutro'); foto(s, 'ela', qid);
}
// Frase sobre o que foi acrescentado ("essa onda tem que sair"): tira, ou pergunta se é para tirar.
// Devolve o resto do pedido, ou null quando não há mais nada a responder.
function tiraIdeia(c, s, qid, texto) {
  const tem = s.edits[qid]?.estado?.ideia;
  if (!tem || !RP.interpretar) return texto;
  const partes = texto.split(/(?<=[.;!?\n,])|\bmas\b|\be (?=tira|essa|esse)/i).filter((x) => x && x.trim());
  for (const [i, parte] of partes.entries()) {
    const p = RP.interpretar(parte, {}), t = sem(parte), coisa = p && p.ideia !== undefined;
    const sai = /\b(tira|tire|tirar|remov|apaga|apague|sai|sair|saia|some|sumir|fora|sem)\b|\bnao (era|deveria|devia|quero|pedi|tem|pode)/.test(t);
    if (!coisa && !(sai && /\b(isso|essa coisa|esse negocio)\b/.test(t))) continue;
    if (p && p.ideia && p.ideia !== tem) continue;
    ideia(c, s, qid, null);
    const resto = partes.filter((_, j) => j !== i).join(' ').trim();
    return resto || null;
  }
  return texto;
}
// Mensagem que é só conversa (a frase inteira, sem pedido dentro): o autor responde como gente.
const PAPO_CURTO = [
  ['oi', /^(oi+e?|ola|opa|eai|e ai|eae|fala|salve)( (tudo (bem|bom|certo)|mano|chefe|gente|pessoal))*$/],
  ['obrigado', /^(muito |mt )?(obrigad[oa]|obg|brigad[oa]|valeu|vlw)( (mesmo|demais))?$/],
  ['desfazer', /^(refaz como (estava|era)|volta como (tava|estava))$/],
  ['vago', /^(muda|mude|mudar|muda (isso|ai|isso ai|tudo)|troca( isso)?( ai)?|refaz|refaca|faz de novo|faz outra vez|arruma( isso)?|conserta( isso)?)$/],
  ['fica', /^(nao|n|nao muda( nada)?|muda nada( nao)?|pode deixar|deixa assim|deixa (como|do jeito que) (esta|ta)|nem mexe|nao mexe)$/],
  ['confuso', /^(como assim|nao entendi( nada)?|me explica|explica( ai| isso)?|o que|oq|hein|ue)$/],
  ['achar', /^((qual|cade)( e)? o erro|(tem|ha) (algum )?erro( aqui| ai)?|(me )?(da|de) uma (dica|pista)|(uma )?dica|(esta|ta) (certo|errado)( isso| ai)?|(isso )?(esta|ta) certo|certeza|socorro)$/],
  ['publicar', /^((bora |vamos )?(publica|publicar)( logo| isso| ja)?|quanto tempo (falta|tenho)|posso publicar)$/],
  ['naocurti', /^(eu )?(nao|n) (gostei|curti)( (disso|nada|muito|nao))?( (isso|disso))?( (desse|deste|nesse|neste) (quadro|desenho|jeito))?( ai)?$|^(nao|n) (ficou|esta|ta) (bom|boa|legal)( isso)?( nao)?$|^(ficou|esta|ta) (feio|ruim|estranho|esquisito|fraco)$/],
  ['ofensa', /^(seu |sua )?(idiota|burro|burra|imbecil|otario|inutil)$|^vai (se ferrar|tomar banho|catar coquinho)$/],
  ['elogio', /^((ficou|esta|ta) )?(top|otimo|perfeito|lindo|massa|show( de bola)?|muito bom|mt bom( isso)?|bom demais)$|^(gostei|amei|adorei)( (pra caramba|demais|muito|disso))?$|^isso mesmo$|^agora sim$|^k{2,} (mt|muito) bom( isso)?$|^(👍|👏|❤️?|🙂|😀|😂)+$/u],
  ['combinado', /^(ok|okay|blz|beleza|beleza entao|certo|ta|ta bom|sim|s|pode ser|tanto faz|talvez|entendi|hm+|aham|uhum|sei|sla|sei la)$/],
  ['fora', /^(quem (e|eh) (voce|vc)|qual (e )?(o )?(seu|teu) nome|que dia (e|eh) hoje|que horas sao|(to|estou) com (fome|sono)|bora (almocar|tomar (um )?cafe)|(voce|vc|ce|tu) (esta|ta|e) (bem|bom|doid[oa]|louc[oa]|cansad[oa])|ta cansad[oa]|(eu )?(te )?amo( voce| vc)?|(voce|vc) gosta de .+|flamengo ou corinthians|k{2,})$/]
];
function papoCurto(c, s, qid, t) {
  if (c.oculto || !c.autor.voz) return false;
  // Sem pontuação no fim, sem vírgulas e sem letras esticadas ("oiii", "ok!!!").
  const limpo = t.replace(/[?!.,…]+/g, ' ').replace(/([a-jl-z])\1{2,}/g, '$1').replace(/\s+/g, ' ').trim();
  const tipo = PAPO_CURTO.find(([, r]) => r.test(limpo))?.[0];
  // Pedir para voltar o que nunca mudou.
  if (!tipo || tipo === 'desfazer' && s.edits[qid]) return false;
  // Se o autor acabou de perguntar "o que tem a lua?", um "nem mexe" ou "sim" encerra a pergunta.
  s.assunto = null;
  if (tipo === 'desfazer') variar(c, s, 'ja', 'Já está como eu desenhei.', 'neutro');
  else if (tipo === 'oi') variar(c, s, 'oi', c.autor.oi || 'Oi, chefe.', 'sorriso');
  else if (tipo === 'ofensa') { sente(c, s, qid + ':ofensa', -1); responde(c, s, 'ofensa', '...', 'triste'); }
  else if (tipo === 'elogio') { sente(c, s, qid + ':elogio', 1); variar(c, s, 'elogio', c.autor.gostei, 'sorriso'); confidencia(c, s); }
  else if (tipo === 'fica') variar(c, s, 'fica', 'Tá, não mexo.', 'sorriso');
  else if (tipo === 'fora') variar(c, s, 'papo', 'Hm. E o quadro?', 'sorriso');
  else variar(c, s, tipo, null, tipo === 'naocurti' ? 'serio' : 'neutro');
  return true;
}
function enviar(S, texto) {
  const c = caso(S, S.atual), s = S.casos[S.atual];
  texto = texto.trim(); if (!texto) return;
  const t = sem(texto), qid = s.foco;
  // "Não era pra estar de noite?" é reclamação: o "não" ali não proíbe nada.
  const queixa = /\bnao (era|deveria|devia|tinha|seria|e pra|e para)\b|\bera (pra|para)\b|\b(deveria|devia)\b|por ?que nao|^(mas )?(por ?que|pq) (ta|esta|tem) /.test(t);
  eu(s, texto);
  if (!qid) return diz(s, 'De qual quadro? Toca nele na página.');
  if (papoCurto(c, s, qid, t)) return;
  const inteiro = texto, resto = tiraIdeia(c, s, qid, texto);
  if (resto === null) return;
  const Sm = RP.semantica, jaEsta = (o) => mesmo(juntar(c, qid, s.edits[qid], o), s.edits[qid] || {});
  const ops = c.quadros[qid].opcoes || [], { dono, vidro } = montar(c, qid, s.edits[qid]).estado, semVidro = vidro === false, lidas = ops.map((o, i) => ({ op: o, i, k: Sm.chave(o), agora: jaEsta(o), dele: o.muda?.dono === dono && o.muda.vidro === true, semVidro }));
  if (resto !== inteiro) {
    // Já tirou o que era para tirar: o que sobrou só conta se ainda mudar alguma coisa.
    const r = Sm.entender(resto, lidas);
    if (r.fazer.length) pedir(c, s, qid, r.fazer[0].op);
    return;
  }
  const temEdicao = !!s.edits[qid];
  // "Traz de volta", "coloca de volta", "volta ela": desfaz o último passo, se houve um.
  const volta = temEdicao && /^(nao,? )?(volta|volte|traz|traga|devolve|coloca|coloque|poe|bota)( (ela|ele|isso|de volta|atras))*( de volta)?[.! ]*$/.test(t) && /volta|devolve/.test(t);
  if (volta || (/desfaz|como (estava|era antes)|original/.test(t) && (temEdicao || !/barba|cara\b|lua|fogo|faca|luz|vidro|sombra|mancha/.test(t)))) { if (/desfaz/.test(t) || volta) voltar(s, qid); else gravar(s, qid, {}); responde(c, s, 'desfez', c.autor.voltei || 'Voltei como estava:', 'sorriso'); return foto(s, 'ela', qid); }
  if (/^(oi|ola|opa|e ai|bom dia|boa tarde|boa noite)[!. ]*$/.test(t)) return variar(c, s, 'oi', c.autor.oi || 'Oi, chefe. O que achou desse quadro?', 'sorriso');
  if (/^ajuda\b|o que (eu )?(posso|da para|da pra)|como (eu )?(faco|mudo|peco)|quais (sao )?as opcoes/.test(t)) return responde(c, s, 'ajuda', 'Pede do seu jeito.', 'sorriso');
  if (/^(mas )?(por ?que|pq)\W*$/.test(t)) return c.quadros[qid].porque ? diz(s, c.quadros[qid].porque, 'serio') : variar(c, s, 'porque', c.autor.voz ? null : c.autor.porque, 'serio');
  // Conversa de gente: ofender, pedir desculpa e pedir opinião também contam.
  if (/\b(lixo|horrivel|pessim[oa]|uma merda|que merda|ridiculo|nao presta|amador|bosta|porcaria)\b/.test(t)) { sente(c, s, qid + ':ofensa', -1); return responde(c, s, 'ofensa', '...', 'triste'); }
  if (/\b(desculp\w+|foi mal|perdao)\b/.test(t)) { if (s.julgou?.[qid + ':ofensa']) sente(c, s, qid + ':desculpa', 1); return responde(c, s, 'desculpa', 'Tudo bem.', 'sorriso'); }
  if (/o que (voce|vc|tu) (acha|pensa|sugere|faria)|(voce|vc|tu) acha|sua opiniao|me (ajuda|diz o que)/.test(t)) return responde(c, s, 'opina', c.autor.porque, 'neutro');
  if (/\b(muda|mude|troca|troque|escreve|reescreve|reescreva)\w* (a |o |essa |esse )?(fala|texto|dialogo|balao)/.test(t)) return responde(c, s, 'fala_nao', 'As falas eu não reescrevo.', 'serio');
  // "Ela tá chorando?": pergunta sobre o desenho não é ordem.
  if (/\?\s*$/.test(texto) && /^(e )?((ela|ele|isso|essa \w+|esse \w+|o \w+|a \w+) )?(esta|ta|e|tem|continua) /.test(t) && !/\b(nao|cade|por que|pq|devia|deveria|era|seria|sem|pode|podia|da pra)\b/.test(t)) return responde(c, s, 'duvidou', 'Olha o quadro. Quer que eu mude?', 'serio');
  // "Mantém a chuva fora", "pode manter assim": é para não mexer.
  if (/^(pode )?(mante[rm]|mantenha)\b/.test(t)) return variar(c, s, 'fica', c.autor.fica || 'Tá, não mexo.', 'sorriso');
  // Papo sobre o mundo lá fora, ou impressão ("ele parece triste"), não é ordem.
  if (/^(eu (amo|adoro|odeio|tenho|vi|sou|li)|meu|minha|ontem|amanha)\b|\bla fora\b/.test(t) && !/\b(poe|bota|coloca|faz|deixa|tira|muda|desenha|quero)\b/.test(t)) return responde(c, s, 'papo', 'Hm. E o quadro, muda alguma coisa?', 'sorriso');
  if (/^((ela|ele|isso|essa \w+|esse \w+|[oa] \w+) )?parece\w* /.test(t) && !/ (um|uma) /.test(t)) return responde(c, s, 'duvidou', 'Olha o quadro. Quer que eu mude?', 'serio');
  // "Tira isso", "não gostei, tira": sem assunto na frase, é o do que o autor perguntou ou a última mexida.
  const solto = /^((nao )?(gostei|curti|quero)( disso| nao)?[, ]+)?(tira|tire|remove|remova|some com|apaga|apague)( (isso|ele|ela|esse negocio|essa coisa|ai|dai|logo|por favor))*[.! ]*$/.test(t);
  let dito = texto;
  if (solto && s.assunto) dito = `tira ${Sm.nome(s.assunto)}`;
  else if (solto && temEdicao) { if (s.edits[qid].estado?.ideia) return ideia(c, s, qid, null); voltar(s, qid); responde(c, s, 'desfez', c.autor.voltei || 'Voltei como estava:', 'sorriso'); return foto(s, 'ela', qid); }
  const r = Sm.entender(dito, lidas, s.assunto);
  s.assunto = null;
  if (r.fazer.length) {
    for (const f of r.fazer) pedir(c, s, qid, f.op);
    // Dois pedidos numa frase: a invenção que veio junto também entra, e o que ficou vago o autor pergunta.
    const pedacos = texto.split(/ e |[,.;]/i), junto = pedacos.length > 1 && pedacos.filter((p) => /^\s*(com|um|uma|poe|põe|coloca|bota|desenha|quero|mete|joga) /i.test(p)).map((p) => RP.interpretar?.(p, {})).find((p) => p?.ideia);
    if (junto) ideia(c, s, qid, junto.ideia);
    else if (r.ausente) responde(c, s, 'nao_tem', 'Aqui não tem {x}.', 'serio', Sm.nome(r.ausente).replace(/^[oa]s? /, ''));
    else if (r.duvida && !r.jaEsta) { s.assunto = r.duvida; responde(c, s, 'qual', 'O que tem {x}?', 'neutro', Sm.nome(r.duvida)); }
    return;
  }
  if (r.duvida) {
    s.assunto = r.duvida;
    return r.jaEsta ? responde(c, s, 'ja', 'Já está assim.', 'serio') : responde(c, s, 'qual', 'O que tem {x}?', 'neutro', Sm.nome(r.duvida));
  }
  if (/^(mas )?(por ?que|pq)\b/.test(t)) return c.quadros[qid].porque ? diz(s, c.quadros[qid].porque, 'serio') : variar(c, s, 'porque', c.autor.voz ? null : c.autor.porque, 'serio');
  if (r.proibiu) return variar(c, s, 'fica', c.autor.fica || 'Tá, não mexo.', 'sorriso');
  if (r.elogio) { sente(c, s, qid + ':elogio', 1); variar(c, s, 'elogio', c.autor.voz ? null : c.autor.gostei, 'sorriso'); return confidencia(c, s); }
  const p = RP.interpretar && RP.interpretar(texto, {});
  if (p && p.ideia !== undefined) return ideia(c, s, qid, p.ideia);
  if (/(^| )(parece|parecendo|que) |^(ele|ela|o \w+|a \w+|esse \w+|essa \w+) e (um|uma) /.test(t) && RP.interpretar?.(`desenha ${texto}`, {})?.ideia) return responde(c, s, 'compara', 'Força de expressão, né? Deixei como está.', 'sorriso');
  // Não entendeu, ou não tem aquilo aqui: responde como gente, sem entregar o cardápio.
  if (r.ausente) return responde(c, s, 'nao_tem', 'Aqui não tem {x}.', 'serio', Sm.nome(r.ausente).replace(/^[oa]s? /, ''));
  if (/sorri|\bchor|raiva|bravo|brava|assust|triste|feliz|vergonha|\brosto\b|\bcara\b/.test(t) && !lidas.some((o) => o.k[0] === 'cara')) return responde(c, s, 'nao_tem', 'Aqui não tem {x}.', 'serio', 'cara para mudar');
  responde(c, s, 'boiou', 'Não entendi.', 'serio');
}
const OPOSTO = { noite: 'dia', dia: 'noite', apagar: 'acender', acender: 'apagar', combarba: 'sembarba', sembarba: 'combarba' };
// Uma letra trocada, sobrando, faltando ou invertida ainda vale.
function quase(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}
const ECOS_DE_MEXIDA = {"cara": [["Mei", "Essa cara aqui me disse outra coisa. Fiquei olhando."], ["Nina", "A expressão desse quadro mudou o clima."], ["Kiyo", "Que olhar foi esse? Voltei só pra ver."], ["Haru", "Essa carinha virou meu papel de parede."], ["Kenta", "O rosto aqui tá contando uma história à parte."], ["Sr. Ueda", "Uma expressão curiosa. Demorei a virar a página."]], "calado": [["Sr. Ueda", "Um quadro sem fala. Li o silêncio."], ["Nina", "Ficou quieto aqui, né? Reparei."], ["Mei", "Sem balão nenhum. Doeu mais."], ["Kiyo", "O silêncio desse quadro gritou."], ["Haru", "Cadê o texto? Ah, é pra sentir. Entendi."]], "fala": [["Kiyo", "Essa fala ficou martelando na minha cabeça."], ["Haru", "Parei nesse balão."], ["Mei", "Copiei essa frase no caderno."], ["Kenta", "Que frase foi essa?! Preciso de contexto."], ["Sr. Ueda", "O texto deste quadro merece uma releitura."]], "enquadra": [["Nina", "Que enquadramento é esse? Parei para olhar."], ["Kenta", "Esse quadro veio diferente. Meu olho travou nele."], ["Kiyo", "O ângulo disso aqui. Meu Deus."], ["Sr. Ueda", "Composição ousada. Aprecio."], ["Haru", "Parecia cena de filme."]], "cena": [["Kenta", "Reparei nesse detalhe aqui."], ["Mei", "Esse quadro está diferente do que eu imaginava."], ["Nina", "Alguém mais notou esse quadro? Fiquei um tempão."], ["Haru", "Não esperava isso aí no meio."], ["Kiyo", "Tem coisa nesse quadro. Tô montando teoria."], ["Sr. Ueda", "Um detalhe singular. Anotei para reler."], ["Dona Fumi", "No meu tempo não desenhavam assim. Gostei? Não sei."]]};
function eco(c, qid, e) {
  const est = e.estado || {}, q = c.quadros[qid];
  const cara = 'cara' in est || 'expr' in est || (est.gente && est.gente.some((g, i) => g[3] !== q.estado.gente?.[i]?.[3]));
  const tipo = e.fala !== undefined ? (e.fala.length ? 'fala' : 'calado') : est.enquadra ? 'enquadra' : cara ? 'cara' : 'cena';
  const l = ECOS_DE_MEXIDA[tipo];
  return l[Math.floor(Math.random() * l.length)];
}
const JEITOS = {
  Mei: { antes: ['Ai.', 'Gente.', 'Tô aqui processando.', 'Li com o coração na mão.', 'Preciso falar disso.', 'Pausa.', 'Ó, coração.', 'Li de pijama.'], bom: ['Chorei um pouco.', 'Que capítulo lindo.', 'Meu dia ficou melhor.', '🥺', 'Guardei pra reler.', 'Fiquei sorrindo sozinha.', 'Abracei a revista.'], ruim: ['Me tirou da história.', 'Fiquei tão confusa.', 'Poxa...', 'Alguém me explica?', 'Fiquei murcha.', 'Que pena.', 'Hoje não deu.'] },
  Kenta: { antes: ['MANO.', 'Peraí.', 'Olha isso.', 'Não é possível.', 'Parei tudo.', 'URGENTE.', 'Vem cá ver.', 'Segura essa.'], bom: ['Absurdo de bom!', 'Já quero o próximo!', '🔥🔥', 'Reli três vezes.', 'Manda mais!', 'Isso é cinema!', 'Nota mil.'], ruim: ['Como deixaram passar?', 'Sério isso?', 'Voltei a página achando que li errado.', 'Alô, redação!', 'Acorda, redação!', 'Quero meu tempo de volta… brincadeira. Quase.', 'Que vacilo.'] },
  Kiyo: { antes: ['Teoria:', 'Não superei.', 'Vocês viram?', 'Fiquei acordado pensando.', 'Sinceramente?', 'Anotei tudo.', 'Pensei nisso o dia todo.', 'Fio longo, aviso.'], bom: ['Tô obcecado.', 'Isso vai ter volta, anotem.', 'Obra de arte.', 'Isso confirma minha teoria.', 'Fechou redondo.', 'Que capricho.'], ruim: ['Quebrou minha teoria inteira.', 'Ou é erro ou é pista.', 'Esperava mais cuidado.', 'Não bate com nada.', 'Refiz o mural de pistas à toa.', 'Perdi o fio.'] },
  'Sr. Ueda': { antes: ['Prezados,', 'Como leitor antigo, registro:', 'Li com atenção.', 'Uma observação.', 'Caros editores,', 'Com todo o respeito,', 'Permitam-me:'], bom: ['Meus cumprimentos.', 'Trabalho primoroso.', 'Continuarei assinando.', 'Digno de coleção.', 'Há muito não lia assim.', 'Renovarei a assinatura.'], ruim: ['Aguardo uma errata.', 'Esperava mais da revista.', 'Lamentável descuido.', 'Esperava mais desta casa.', 'Lamento informar o desgosto.', 'Sugiro um revisor.'] },
  Nina: { antes: ['Ó.', 'Li no intervalo.', 'Tava de boa lendo, aí:', 'Ói.', 'Li no ônibus.', 'Rapidinho:'], bom: ['Curti demais.', 'Valeu a compra.', 'Gostei real.', 'Favoritei.', 'Que delícia.'], ruim: ['Aí desanimei.', 'Hmm.', 'Ih.', 'Passo.', 'Desanimou.'] },
  Haru: { antes: ['Primeiro a comentar!', 'Então.', 'Acabei de ler.', 'Opa.', 'Cheguei.', 'Vi agora.'], bom: ['Recomendo!', 'Top.', 'Muito bom!', 'Aprovado.', 'Massa.'], ruim: ['Estranho, hein.', 'Sei não.', 'Ué.', 'Estranhei.', 'Esquisito.'] }
};
// Às vezes só o começo, às vezes só o fim, às vezes nada: o mural não soa igual duas vezes.
function enfeitar(cartas) {
  const um = (l) => l[Math.floor(Math.random() * l.length)], usados = new Set();
  const novo = (l) => { const livres = (l || []).filter((x) => !usados.has(x)); if (!livres.length) return ''; const x = um(livres); usados.add(x); return x; };
  for (const k of cartas) { const j = JEITOS[k.leitor]; if (j) k.enfeite = [Math.random() < .5 ? novo(j.antes) : '', Math.random() < .6 ? novo(j[k.tipo]) : '']; }
}
// O resultado só aparece aqui.
function publicar(S) {
  const c = caso(S, S.atual), s = S.casos[S.atual];
  if (s.resultado) return s.resultado;
  const cartas = [], carta = ([leitor, texto], quadro, tipo) => cartas.push({ leitor, texto, quadro, tipo });
  let restantes = 0, estragos = 0, soltas = 0;
  const pedidoEnq = c.pedeEnquadre && ENQUADRES.find((o) => o.id === c.pedeEnquadre.id).muda.enquadra;
  const mem = { erradas: [], ousou: [], ideias: [], estilo: false };
  for (const er of c.erros) {
    const m = montar(c, er.quadro, s.edits[er.quadro]), bom = er.certo(m.estado, m.fala);
    if (!bom) { restantes++; mem.erradas.push(er.quadro); }
    carta(bom ? er.ok : er.ruim, er.quadro, bom ? 'bom' : 'ruim');
  }
  for (const qid in s.edits) {
    const m = montar(c, qid, s.edits[qid]), e = s.edits[qid], q = c.quadros[qid];
    const vale = (op) => e.estado && op.muda && Object.keys(op.muda).every((k) => mesmo(m.estado[k], op.muda[k])) && Object.keys(op.muda).some((k) => k in e.estado) || (op.fala !== undefined && mesmo(e.fala, op.fala));
    const quebrou = (q.opcoes || []).find((op) => op.quebra && vale(op)), ousou = (q.opcoes || []).find((op) => op.ousada && vale(op));
    if (mexeEstilo(c, qid, Object.keys(e.estado || {}), e.fala !== undefined)) { mem.estilo = true; if (!s.primeiro) estragos++; carta(c.estilo.ruim, qid, 'ruim'); }
    else if (quebrou) { estragos++; carta(quebrou.quebra, qid, 'ruim'); }
    else if (ousou) mem.ousou.push(qid), carta(ousou.ousada, qid, 'bom');
    else if (RP.vendas.semMotivo(c, qid, e, pedidoEnq)) soltas++;
  }
  // A aposta: só o que deu certo volta no capítulo seguinte.
  const aposta = RP.vendas.apurar(S, c, s.edits, restantes);
  if (aposta) {
    for (const x of RP.vendas.cartas(S, aposta)) carta(x, aposta.quadro, aposta.saida >= 2 ? 'bom' : 'ruim');
    if (aposta.extras) carta(RP.vendas.extra(S, aposta), aposta.quadro, 'ruim');
    if (aposta.saida >= 2) mem.ideias.push(aposta.k);
  }
  const fim = c.estilo && s.edits[c.estilo.quadro];
  // O enquadramento que o autor pediu ganha um comentário próprio e não conta como enfeite.
  const pedido = c.pedeEnquadre, atendeu = !!pedido && s.edits[pedido.quadro]?.estado?.enquadra === ENQUADRES.find((o) => o.id === pedido.id).muda.enquadra;
  if (atendeu) carta(pedido.post, pedido.quadro, 'bom');
  const enfeitados = Object.keys(s.edits).filter((id) => s.edits[id].estado?.enquadra && !(atendeu && id === pedido.quadro));
  if (enfeitados.length >= 3) estragos++, carta(['Kiyo', 'Tanto efeito nos quadros que me perdi na história.'], enfeitados[0], 'ruim');
  if (c.estilo && !fim?.estado && fim?.fala === undefined) carta(c.estilo.ok, c.estilo.quadro, 'bom');
  // Toda mexida tem eco: quadro mudado sem comentário ganha o de um leitor, pelo tipo da mudança.
  for (const qid in s.edits) if (!cartas.some((k) => k.quadro === qid)) carta(eco(c, qid, s.edits[qid]), qid, 'neutro');
  // Primeiro o que o editor fez; o que ficou como estava vem depois.
  // Alarme falso que ficou como estava também rende comentário.
  for (const p of c.pegadinhas || []) { const m = montar(c, p.quadro, s.edits[p.quadro]); if (p.certo(m.estado, m.fala)) carta(p.ok, p.quadro, 'bom'); }
  cartas.sort((a, b) => Number(!s.edits[a.quadro]) - Number(!s.edits[b.quadro]));
  enfeitar(cartas);
  const passo = restantes >= 2 || estragos >= 2 ? -1 : restantes === 0 && !estragos ? 1 : 0;
  const capa = S.capa === S.atual;
  // O histórico guarda uma linha por capítulo publicado.
  const limpo = !!RP.carreira?.limpo(s, restantes, estragos, soltas);
  S.historico = [...(S.historico || []).filter((h) => h.caso !== S.atual || h.edicao !== S.edicao), { caso: S.atual, edicao: S.edicao, passo, capa, limpo }];
  s.resultado = { memoria: { ...mem, passo, capa, relacao: c.oculto ? PACIENCIA : s.paciencia }, capa, aposta, soltas, limpo, cartas, restantes, estragos, total: c.erros.length, passo, veredito: { '-1': 'Encalhou', 0: 'Vendeu o de sempre', 1: 'Esgotou' }[passo] };
  return s.resultado;
}
RP.motor = { PACIENCIA, MAXIMO, EDICOES, temMais, minima, sem, lista, liberado, caso, fechada, ecos, pista, degraus, deixar, fio, fechamento, faliu, proximaEdicao, podeCapa, escolherCapa, novo, migrar, sanear, abrirCaso, abrirQuadro, montar, desenho, opcoes, escolher, porque, gostei, desfazer, enviar, publicar };
})();
