(() => {
const { arte, caso: K, ler } = RP;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const nova = () => ({ fase: 'capa', pg: 1, leu: false, pontas: [], notas: [], volta: true, atual: 0, reuniao: null });
let S = nova();
const pagina = (id) => Number(id.split('-')[0]);
const nomeDe = (id) => id[0] === 'f' ? 'Ficha' : `Página ${pagina(id)}, quadro ${id.split('-')[1]}`;
const curto = (id) => id[0] === 'f' ? 'ficha' : `p. ${pagina(id)} q. ${id.split('-')[1]}`;
const decisoes = () => S.notas.filter((n) => n.dec).map((n) => n.dec);
const idQuadros = (p) => Object.keys(K.QUADROS).filter((id) => pagina(id) === p);
const comMudancas = () => K.apurar(decisoes()).muda;

function quadro(id, extra = {}, attrs = '') {
  const q = { ...K.QUADROS[id], ...extra }, marcado = S.fase === 'mesa' && (S.pontas.includes(id) || S.notas.some((n) => n.a === id || n.b === id));
  const falas = (q.fala || []).map(([quem, t, c]) => `<span class="balao ${c}">${esc(t)}</span>`).join('');
  const rotulo = `${nomeDe(id)}. ${q.alt}. ${(q.fala || []).map((f) => f[0] + ': ' + f[1]).join(' ')}`;
  return `<button class="quadro ${q.t || 'cheio'}${marcado ? ' marcado' : ''}" data-q="${id}" aria-label="${esc(rotulo)}" ${attrs}>${arte.quadro(q)}${falas}${q.titulo ? `<span class="titulo">${esc(q.titulo)}<small>${esc(q.sub)}</small></span>` : ''}${q.nome ? `<span class="casco">${q.nome}</span>` : ''}</button>`;
}
const folha = (p, muda = {}, rastro = {}) => `<div class="pagina">${idQuadros(p).map((id) => rastro[id] ? `<div class="marca" data-r="${K.RASTROS[rastro[id]]}" style="grid-column:span ${K.QUADROS[id].t === 'meio' ? 1 : 2}">${quadro(id, muda[id])}</div>` : quadro(id, muda[id])).join('')}</div>`;
const paginador = () => `<div class="paginas">${[1, 2, 3, 4, 5, 6, 7, 8].map((p) => `<button data-a="pg" data-v="${p}" class="${p === S.pg ? 'sel' : ''}" aria-label="Página ${p}">${p}</button>`).join('')}</div><p class="num nota">A ordem é da direita para a esquerda.</p>`;
const autora = (humor, texto) => `<div class="autora">${arte.retrato('ibuki', humor)}<div><div class="fala">${esc(texto)}</div><p class="nota"><b>Ibuki Natsume</b>, autora</p></div></div>`;

const TELAS = {
  capa: () => `<h1>RED<br>PEN</h1><p>Você é o novo editor-chefe da <b>Maré</b>, uma revista de mangás à beira do cancelamento.</p>
    <div class="cartao">${quadro('8-2', { t: 'cheio' }, 'tabindex="-1"')}<p><b>Capítulo 4 de O Farol de Sal.</b> Leia, ache o que não funciona, prove com dois pontos da história e converse com a autora. Na conversa, você pode escolher ou <b>escrever o que quiser</b>.</p></div>
    <div class="linha"><button class="forte" data-a="ler">Abrir o envelope</button></div><p class="nota">Prévia jogável: um caso, arte provisória montada por peças. Leva uns 15 minutos.</p>`,
  leitura: () => `<h2>Primeira leitura</h2><p class="nota">Só leia. Toque num quadro para ampliar.</p>${folha(S.pg)}${paginador()}
    <div class="linha">${S.pg > 1 ? '<button data-a="ant">Página anterior</button>' : ''}${S.pg < 8 ? '<button class="forte" data-a="prox">Próxima página</button>' : '<button class="forte" data-a="mesa">Pegar o lápis vermelho</button>'}</div>`,
  mesa: () => {
    const abertas = S.notas.length, c = S.pontas.length;
    const passo = abertas >= 3 ? 'A pauta está cheia. Tire uma nota ou chame a Natsume.' : c === 0 ? 'Toque num quadro que fez você parar.' : c === 1 ? 'Agora ligue a outra ponta: outro quadro ou uma linha da ficha.' : 'O que isso faz com quem lê?';
    return `<h2>Marque e prove</h2><div class="cartao" aria-live="polite"><b>${passo}</b>
      ${c ? `<div class="linha">${S.pontas.map((p, i) => `<button data-a="soltar" data-v="${i}"><span class="ponta">${i + 1}</span>${curto(p)} ✕</button>`).join('')}</div>` : ''}
      ${c === 2 ? `<div class="linha">${Object.entries(K.CARTOES).map(([k, n]) => `<button data-a="cartao" data-v="${k}">${n}</button>`).join('')}</div>` : ''}</div>
    ${folha(S.pg, comMudancas())}${paginador()}
    <div class="linha"><button data-a="ficha">Ficha da série</button></div>
    <div class="cartao"><h2>Pauta: ${abertas} de 3</h2>${S.notas.length ? `<div class="coluna">${S.notas.map((n, i) => `<div class="linha" style="margin:0;justify-content:space-between"><span>${curto(n.a)} com ${curto(n.b)}: <b>${K.CARTOES[n.cartao]}</b>${n.dec ? ' · decidido' : ''}</span>${n.dec ? '' : `<button data-a="tirar" data-v="${i}">Tirar</button>`}</div>`).join('')}</div>` : '<p>Cada nota pede duas pontas e um efeito.</p>'}
    <div class="linha"><button class="forte" data-a="reuniao" ${S.notas.some((n) => !n.dec) ? '' : 'disabled'}>Chamar a Natsume</button><button data-a="fechar">Publicar ${S.notas.length ? 'como está' : 'sem mudar nada'}</button></div></div>`;
  },
  reuniao: () => reuniao(),
  fim: () => {
    const r = K.apurar(decisoes());
    const trocados = Object.keys(r.muda).filter((id) => r.muda[id]);
    return `<h2>Maré nº 312 chegou às bancas</h2><div class="cartao"><p>Estado da revista</p><h1 style="font-size:40px">${r.estado}</h1><p>${K.DIRETORIA[r.passo]} <span class="nota">(Começou em “Por um fio”.)</span></p></div>
    <h2>O que os leitores sentiram</h2>${r.cartas.map(([quem, t, q]) => `<div class="cartao"><p class="fala" style="border:0;padding:0">“${esc(t)}”</p><p><b>${quem}</b>, sobre a ${curto(q)}</p><div style="max-width:380px">${quadro(q, r.muda[q])}</div></div>`).join('')}
    <div class="cartao">${autora(r.conf === 'Fechada' ? 'triste' : r.conf === 'Aberta' ? 'sorriso' : 'neutro', K.DESPEDIDA[r.conf])}<p>Confiança: <b>${r.conf}</b></p></div>
    <h2>A edição impressa</h2><p class="nota">${trocados.length ? 'Os quadros que você mudou já estão nela.' : 'Nada mudou.'} As etiquetas vermelhas são o rastro de leitura.</p>${[1, 2, 3, 4, 5, 6, 7, 8].map((p) => `<p class="num">Página ${p}</p>${folha(p, r.muda, r.rastro)}`).join('')}
    <div class="linha"><button class="forte" data-a="reiniciar">Jogar de novo</button></div>`;
  }
};

// ---------- Reunião
function reuniao() {
  const n = S.notas[S.atual], R = S.reuniao, j = K.julgar(n), t = K.TEMAS[j.tema];
  const prova = `<div class="par">${[n.a, n.b].map((id, i) => `<div><p><span class="ponta">${i + 1}</span>${nomeDe(id)}</p>${id[0] === 'f' ? `<div class="cartao">${esc(K.FICHA[id])}</div>` : quadro(id, comMudancas()[id])}</div>`).join('')}</div><p><span class="selo">${K.CARTOES[n.cartao]}</span></p>`;
  const topo = `<h2>Reunião: nota ${S.atual + 1} de ${S.notas.length}</h2>${prova}`;
  const seguir = (rotulo = 'Próximo assunto') => `<div class="linha"><button class="forte" data-a="seguir">${rotulo}</button></div>`;
  if (j.estado === 'fraca') return topo + autora('serio', 'Essas duas coisas não se tocam.') + (S.volta && !R.gasta ? `<div class="linha"><button class="forte" data-a="voltar">Voltar à mesa e refazer (só uma vez)</button><button data-a="seguir">Deixar passar</button></div>` : seguir());
  if (j.estado === 'foco') return topo + autora('serio', 'Vejo as duas. Mas o que isso faz com quem lê?') + (S.volta && !R.gasta ? `<div class="linha">${Object.entries(K.CARTOES).filter(([k]) => k !== n.cartao).map(([k, v]) => `<button data-a="recartao" data-v="${k}">${v}</button>`).join('')}<button data-a="seguir">Deixar passar</button></div>` : seguir());
  if (decisoes().some((d) => d.tema === j.tema)) return topo + autora('neutro', 'Disso a gente já falou.') + seguir();
  if (R.feito) return topo + autora(R.feito.humor, R.feito.texto) + (R.feito.quadro ? `<p><b>Como vai ficar</b></p>${quadro(R.feito.quadro, comMudancas()[R.feito.quadro])}` : '') + seguir();
  const fala = `${t.diz}${t.pergunta ? ' ' + t.pergunta : ''}`;
  let h = topo + autora(t.falsa ? 'serio' : 'neutro', fala);
  if (R.leitura) return h + confirmar(j.tema, R.leitura);
  h += `<form id="recado" class="cartao"><label for="texto"><b>Escreva o seu pedido</b></label><p class="nota">O que entra, sai ou muda nessa cena? Por exemplo: “você deveria desenhar um monstro gigante”.</p><input id="texto" autocomplete="off" maxlength="120" value="${esc(R.texto || '')}"><div class="linha"><button class="forte">Entregar o recado</button></div>${R.erro ? `<p role="alert"><b>${esc(R.erro)}</b></p>` : ''}</form>`;
  h += R.cartoes ? `<div class="coluna">${t.opcoes.map((id) => { const o = K.OPCOES[id]; return `<button data-a="opcao" data-v="${id}"><b>${o.nome}</b><br><span class="nota">${o.faz} ${o.propoe ? 'Ela propõe.' : 'É imposição: custa confiança.'}</span></button>`; }).join('')}</div>` : '<div class="linha"><button data-a="cartoes">Ver as saídas prontas</button></div>';
  return h;
}
function alvoIdeia(tema) { const a = K.TEMAS[tema].alvo; return a; }
const temGente = (id) => ((comMudancas()[id] || {}).gente || K.QUADROS[id].gente || []).length > 0;
function confirmar(tema, l) {
  const alvo = l.onde || alvoIdeia(tema);
  const nao = '<button data-a="refazer">Não é isso, vou reescrever</button>';
  if (l.tipo === 'caso') {
    const o = K.OPCOES[l.opcao], q = o.quadro;
    return `<div class="cartao"><p>Ela entendeu:</p><h2>${o.nome}</h2><p>${o.faz}</p>${q ? quadro(q, o.muda[q]) : ''}${o.propoe ? '' : '<p><span class="selo">Imposição: a confiança cai um nível</span></p>'}${o.aviso ? `<p><span class="selo">${o.aviso}</span></p>` : ''}<div class="linha"><button class="forte" data-a="opcao" data-v="${l.opcao}">É isso, pode fazer</button>${nao}</div></div>`;
  }
  const paginaAlvo = pagina(alvo), coisa = l.tipo === 'coisa';
  const lugares = idQuadros(paginaAlvo).concat(idQuadros(8)).filter((v, i, x) => x.indexOf(v) === i && (coisa || temGente(v)));
  const extra = coisa ? { ideia: l.valor } : { gente: ((comMudancas()[alvo] || {}).gente || K.QUADROS[alvo].gente).map((g) => [g[0], g[1], g[2], l.valor, g[4]]) };
  const texto = coisa ? K.IDEIAS[l.valor].ibuki : `Com ela ${K.EXPR[l.valor] || l.valor}? Posso tentar. Mas isso não resolve o que você me mostrou.`;
  const opcoes = coisa ? Object.entries(K.IDEIAS).map(([k, v]) => [k, v.nome]) : Object.entries(K.EXPR);
  return autora(coisa ? K.IDEIAS[l.valor].humor : 'serio', texto) + `<div class="cartao"><p>Ela entendeu: <b>${coisa ? 'acrescentar' : 'mudar a expressão'}</b></p>
    <div class="linha"><label>O quê <select id="oque">${opcoes.map(([k, v]) => `<option value="${k}" ${k === l.valor ? 'selected' : ''}>${v}</option>`).join('')}</select></label><label>Onde <select id="onde">${lugares.map((id) => `<option value="${id}" ${id === alvo ? 'selected' : ''}>${nomeDe(id)}</option>`).join('')}</select></label></div>
    ${quadro(alvo, { ...comMudancas()[alvo], ...extra })}<p class="nota">Ideia sua: ocupa esta nota. O problema continua na página.</p><div class="linha"><button class="forte" data-a="ideia">É isso, pode desenhar</button>${nao}</div></div>`;
}
function entregar(texto) {
  const n = S.notas[S.atual], tema = K.julgar(n).tema, t = K.TEMAS[tema], R = S.reuniao;
  R.texto = texto; R.erro = '';
  const l = ler(texto, tema, { gente: temGente(t.alvo) });
  if (l.tipo === 'pergunta') { R.erro = l.motivo === 'duas' ? 'Você pediu duas coisas. Qual delas primeiro?' : l.motivo === 'metade' ? 'Entendi só parte. Diga o que entra, sai ou muda, ou veja as saídas prontas.' : 'Não entendi. Me explica de outro jeito, ou veja as saídas prontas.'; R.cartoes = true; return; }
  if (l.tipo !== 'caso' && S.notas.some((x) => x.dec && x.dec.ideia)) { R.erro = 'Uma ideia nova por edição. Essa fica no caderno.'; return; }
  R.leitura = l;
}
function aplicar(dec, feito) { S.notas[S.atual].dec = dec; S.reuniao.feito = feito; S.reuniao.leitura = null; }
function proxima(de) {
  let i = de; while (i < S.notas.length && S.notas[i].dec) i++;
  if (i < S.notas.length) { S.atual = i; S.reuniao = {}; S.fase = 'reuniao'; } else S.fase = 'fim';
}

// ---------- Ações
const ACOES = {
  ler: () => { S.fase = 'leitura'; S.pg = 1; }, prox: () => S.pg++, ant: () => S.pg--, pg: (v) => { S.pg = Number(v); }, mesa: () => { S.fase = 'mesa'; S.pg = 1; },
  soltar: (v) => S.pontas.splice(v, 1), tirar: (v) => S.notas.splice(v, 1),
  cartao: (v) => { S.notas.push({ a: S.pontas[0], b: S.pontas[1], cartao: v }); S.pontas = []; },
  reuniao: () => proxima(0), fechar: () => { S.fase = 'fim'; },
  voltar: () => { S.notas.splice(S.atual, 1); S.volta = false; S.fase = 'mesa'; S.pontas = []; },
  recartao: (v) => { S.notas[S.atual].cartao = v; S.volta = false; S.reuniao.gasta = true; },
  seguir: () => proxima(S.atual + 1), cartoes: () => { S.reuniao.cartoes = true; }, refazer: () => { S.reuniao.leitura = null; },
  opcao: (v) => { const o = K.OPCOES[v], tema = K.julgar(S.notas[S.atual]).tema; aplicar({ tema, opcao: v }, { humor: o.humor, texto: o.reage + (o.aviso ? ' ' + o.aviso : ''), quadro: o.quadro }); },
  ideia: () => {
    const n = S.notas[S.atual], tema = K.julgar(n).tema, l = S.reuniao.leitura, onde = l.onde || alvoIdeia(tema);
    aplicar({ tema, ideia: { tipo: l.tipo, valor: l.valor, onde } }, { humor: 'sorriso', texto: 'Está no rascunho. Vou finalizar para esta edição.', quadro: onde });
  },
  ficha: () => gaveta(`<h2>Ficha da série</h2>${Object.entries(K.FICHA).map(([id, t]) => `<div class="cartao"><p>${esc(t)}</p>${S.fase === 'mesa' ? `<button data-a="ponta" data-v="${id}">Usar como ponta</button>` : ''}</div>`).join('')}`),
  ponta: (v) => { marcar(v); fechaGaveta(); }, fecha: () => fechaGaveta(),
  reiniciar: () => { S = nova(); }
};
function marcar(id) { if (S.pontas.length < 2 && !S.pontas.includes(id) && S.notas.length < 3) S.pontas.push(id); }
function gaveta(html) { $('gaveta').innerHTML = `<div class="caixa"><div role="dialog" aria-modal="true">${html}<div class="linha"><button data-a="fecha">Fechar</button></div></div></div>`; $('gaveta').hidden = false; $('gaveta').querySelector('[data-a="fecha"]').focus(); }
function fechaGaveta() { $('gaveta').hidden = true; }
function ampliar(id) {
  const pode = S.fase === 'mesa' && S.notas.length < 3 && S.pontas.length < 2 && !S.pontas.includes(id);
  const muda = S.fase === 'fim' ? K.apurar(decisoes()).muda : comMudancas();
  gaveta(`<p><b>${nomeDe(id)}</b></p>${quadro(id, muda[id]).replace('class="quadro', 'tabindex="-1" class="quadro').replace(/data-q="[^"]*"/, '')}${pode ? `<div class="linha"><button class="forte" data-a="ponta" data-v="${id}">Marcar com o lápis</button></div>` : ''}`);
}
function desenha(manterRolagem) {
  $('topo').innerHTML = `<b>Red Pen</b><span>Maré nº 312</span>`;
  $('topo').hidden = S.fase === 'capa';
  $('tela').innerHTML = TELAS[S.fase]();
  if (S.fase === 'capa') $('tela').querySelector('.quadro').removeAttribute('data-q');
  if (!manterRolagem) window.scrollTo(0, 0);
}
document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]');
  if (q && $('gaveta').hidden) return ampliar(q.dataset.q);
  const b = e.target.closest('[data-a]'); if (!b) return;
  const antes = [S.fase, S.pg, S.atual].join(), a = b.dataset.a;
  ACOES[a](b.dataset.v);
  if (a !== 'ficha') desenha(antes === [S.fase, S.pg, S.atual].join());
});
document.addEventListener('submit', (e) => { e.preventDefault(); entregar($('texto').value); desenha(true); });
document.addEventListener('change', (e) => {
  const l = S.reuniao && S.reuniao.leitura; if (!l) return;
  if (e.target.id === 'oque') l.valor = e.target.value; else if (e.target.id === 'onde') l.onde = e.target.value; else return;
  desenha(true);
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechaGaveta(); });
document.body.insertAdjacentHTML('afterbegin', arte.DEFS);
const comecar = (d) => { if (d && d.fase) S = d; desenha(); };
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(comecar) : comecar(window.claude?.hot?.data);
})();
