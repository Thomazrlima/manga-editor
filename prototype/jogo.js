(() => {
const { arte, caso: K, ler } = RP;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const nova = () => ({ fase: 'capa', pg: 1, pontas: [], notas: [], volta: true, atual: 0, reuniao: null, pista: null, aviso: '', ficha: false });
let S = nova();
const largo = window.matchMedia('(min-width: 900px)');
const pagina = (id) => Number(id.split('-')[0]);
const nomeDe = (id) => id[0] === 'f' ? 'Ficha da série' : `Página ${pagina(id)}, quadro ${id.split('-')[1]}`;
const curto = (id) => id[0] === 'f' ? 'Ficha' : `Pág. ${pagina(id)} · quadro ${id.split('-')[1]}`;
const decisoes = () => S.notas.filter((n) => n.dec).map((n) => n.dec);
const idQuadros = (p) => Object.keys(K.QUADROS).filter((id) => pagina(id) === p);
const comMudancas = () => K.apurar(decisoes()).muda;

// modo: 'ler' amplia, 'marcar' marca, '' só mostra
function quadro(id, extra = {}, modo = '', dim) {
  const q = { ...K.QUADROS[id], ...extra, dim };
  const ponta = modo === 'marcar' ? S.pontas.indexOf(id) : -1, usada = modo === 'marcar' && S.notas.some((n) => n.a === id || n.b === id);
  const falas = (q.fala || []).map(([quem, t, c]) => `<span class="balao ${c}">${esc(t)}</span>`).join('');
  const rotulo = `${nomeDe(id)}. ${q.alt}. ${(q.fala || []).map((f) => f[0] + ': ' + f[1]).join(' ')}`;
  const tag = modo ? 'button' : 'div';
  return `<${tag} class="quadro ${dim ? 'na-pagina' : q.t || 'cheio'}${ponta >= 0 ? ' marcado' : ''}${usada ? ' usado' : ''}" ${modo ? `data-q="${id}" data-modo="${modo}"` : 'role="img"'} aria-label="${esc(rotulo)}" ${modo === 'marcar' ? `aria-pressed="${ponta >= 0}"` : ''}>${arte.quadro(q)}${falas}${q.titulo ? `<span class="titulo">${esc(q.titulo)}<small>${esc(q.sub)}</small></span>` : ''}${q.nome ? `<span class="casco">${q.nome}</span>` : ''}<span class="ordem">${id.split('-')[1]}</span>${ponta >= 0 ? `<span class="cantos"></span><span class="selo-ponta">${ponta + 1}</span>` : ''}</${tag}>`;
}
// Toda página mede 320 x 560. As fiadas dividem a altura e cada quadro é desenhado no tamanho que recebe.
const PESO = { alto: 260, cheio: 180, meio: 195 };
function fiadas(p) {
  const f = [];
  for (const id of idQuadros(p)) {
    const t = K.QUADROS[id].t || 'cheio', ult = f.at(-1);
    if (t === 'meio' && ult && ult.t === 'meio' && ult.ids.length === 1) ult.ids.push(id); else f.push({ t, ids: [id] });
  }
  const total = f.reduce((s, x) => s + PESO[x.t], 0);
  return f.map((x) => ({ ...x, h: PESO[x.t] / total * 560 }));
}
const folha = (p, muda = {}, rastro = {}, modo = '') => `<figure class="folha"><div class="pagina">${fiadas(p).map((f) => `<div class="fiada" style="flex-grow:${f.h.toFixed(1)}">${f.ids.map((id) => `<div class="vaga">${quadro(id, muda[id], modo, [f.t === 'meio' ? 156 : 320, Math.round(f.h)])}${rastro[id] ? `<span class="rastro">${K.RASTROS[rastro[id]]}</span>` : ''}</div>`).join('')}</div>`).join('')}</div><figcaption>${p}</figcaption></figure>`;

// No PC aparecem duas páginas, a da direita primeiro.
const visiveis = () => { if (!largo.matches) return [S.pg]; const i = S.pg - (S.pg % 2 ? 0 : 1); return [i, i + 1]; };
const tecla = (t) => `<kbd aria-hidden="true">${t}</kbd>`;
function livro(modo) {
  const v = visiveis(), muda = comMudancas();
  return `<p class="faixa">A leitura começa à direita e segue para a esquerda</p><div class="livro">${v.map((p) => folha(p, muda, {}, modo)).join('')}</div>`;
}
function miniaturas() {
  const v = visiveis(), muda = comMudancas();
  const pontas = (p) => S.fase === 'mesa' ? S.pontas.map((id, i) => id[0] !== 'f' && pagina(id) === p ? `<i>${i + 1}</i>` : '').join('') : '';
  return `<nav class="cartao miniaturas" aria-label="Páginas"><b>Páginas (← avança)</b><div>${[1, 2, 3, 4, 5, 6, 7, 8].map((p) => `<button data-a="pg" data-v="${p}" class="${v.includes(p) ? 'sel' : ''}" aria-label="Ir para a página ${p}"><span class="mini-pagina" aria-hidden="true">${fiadas(p).map((f) => `<span style="flex-grow:${f.h.toFixed(1)}">${f.ids.map((id) => arte.quadro({ ...K.QUADROS[id], ...muda[id], dim: [f.t === 'meio' ? 156 : 320, Math.round(f.h)] })).join('')}</span>`).join('')}</span><em>${p}</em>${pontas(p)}</button>`).join('')}</div>
    <div class="virar">${v.at(-1) < 8 ? `<button data-a="prox">← Virar</button>` : '<span></span>'}${v[0] > 1 ? '<button data-a="ant">Voltar →</button>' : '<span></span>'}</div></nav>`;
}
const ICONES = {
  contradiz: 'M4 8H16L28 17L16 26H4M28 8H44M28 26H44', cedo: 'M8 4H34L40 10V30H8ZM16 17L22 23L34 10',
  convence: 'M6 8H20L14 28M28 6V28M28 18L42 6M30 17L42 28', forca: 'M6 8C24 8 22 26 40 26M32 19L40 26L32 31'
};
const efeito = (acao, k) => `<button class="efeito" data-a="${acao}" data-v="${k}"><svg viewBox="0 0 48 34" aria-hidden="true"><path d="${ICONES[k]}"/></svg><b>${K.CARTOES[k]}</b><small>${K.EXPLICA[k]}</small></button>`;
const LAPIS = '<svg class="lapis" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17L30 7H140V27H30Z" fill="#e2402b" stroke="#1c2340" stroke-width="3" stroke-linejoin="round"/><path d="M2 17L30 7V27Z" fill="#fdfcf7" stroke="#1c2340" stroke-width="3" stroke-linejoin="round"/><path d="M2 17L11 14V20Z" fill="#e2402b"/><path d="M122 7V27M30 17H122" stroke="#1c2340" stroke-width="2"/><path d="M123 8H139V26H123Z" fill="#1c2340"/></svg>';
const POSTURA = ['fechada: responde curto', 'cautelosa: responde com medidas', 'aberta: conta o que pensa'];
const retrato = (humor, texto) => `<div class="autora"><figure>${arte.retrato('ibuki', humor)}<figcaption><b>Ibuki Natsume</b><span>${POSTURA[['Fechada', 'Cautelosa', 'Aberta'].indexOf(K.apurar(decisoes()).conf)]}</span></figcaption></figure><div class="fala">${esc(texto)}</div></div>`;
const PASSOS = [['leitura', 'Ler'], ['mesa', 'Marcar'], ['reuniao', 'Conversar'], ['fim', 'Publicar']];

const TELAS = {
  capa: () => `<div class="capa"><div class="chamada"><h1><span>RED</span><span class="circulado">PEN<svg viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true"><path d="M36 22C110 2 230 6 270 30C304 56 292 104 236 114C160 130 62 126 26 104C-6 82 4 34 46 18C110 6 220 10 292 30"/></svg></span>${LAPIS}</h1>
      <p class="legenda">Leia. Marque. Prove. Peça. Publique.</p><p class="grande">Você é o novo editor da <b>Maré</b>, uma revista de mangá quase cancelada.</p></div>
    <div class="vitrine">${quadro('1-1', { ideia: 'kaiju', escala: .64, t: 'alto', titulo: '' })}<p class="legenda vermelha">“Isso aqui não estava no roteiro.”</p></div>
    <ol class="como"><li class="cartao"><em>1</em><b>Leia</b> o capítulo de 8 páginas.</li><li class="cartao"><em>2</em><b>Marque dois quadros</b> que juntos mostram um problema e diga o que isso faz com o leitor.</li><li class="cartao"><em>3</em><b>Converse</b> com a autora: escolha ou escreva o que mudar.</li></ol>
    <p class="exemplo"><b>Exemplo:</b> alguém diz que é meio-dia e o quadro ao lado mostra a lua. Marque os dois: isso <b>contradiz</b>.</p>
    <button class="forte abrir" data-a="ler">Abrir o envelope ${tecla('Enter')}</button></div>`,
  leitura: () => {
    const fim = visiveis().includes(8);
    return `<div class="mesa"><div class="esq"><div class="cartao"><h2>Primeiro, só leia</h2><p>Os números nos cantos mostram a ordem. Toque num quadro para ampliar.</p></div><button data-a="mesa" class="${fim ? 'forte' : ''}">${fim ? 'Pegar o lápis vermelho' : 'Já li, ir marcar'} ${tecla('R')}</button></div><div class="area">${livro('ler')}</div><div class="dir">${miniaturas()}</div></div>`;
  },
  mesa: () => {
    const c = S.pontas.length, n = S.notas.length, cheia = n >= 3;
    const passo = cheia ? 'As 3 notas estão prontas. Chame a autora.' : c === 0 ? 'Toque num quadro que fez você estranhar.' : c === 1 ? 'Agora toque no quadro que não combina com ele.' : 'O que isso faz com quem lê?';
    const slot = (i) => S.pontas[i] ? `<button class="slot cheio" data-a="soltar" data-v="${i}"><span class="ponta">${i + 1}</span>${curto(S.pontas[i])}<span aria-label="remover">✕</span></button>` : `<div class="slot"><span class="ponta vazia">${i + 1}</span>${i ? 'segundo quadro' : 'primeiro quadro'}</div>`;
    const linha = (i) => { const x = S.notas[i]; return x ? `<li class="${x.dec ? 'feita' : ''}"><em>${i + 1}</em><span>${curto(x.a)}<br>com ${curto(x.b)}<b>${K.CARTOES[x.cartao]}</b></span>${x.dec ? '' : `<button data-a="tirar" data-v="${i}" aria-label="Apagar nota ${i + 1}">✕</button>`}</li>` : `<li class="livre"><em>${i + 1}</em><span>livre</span></li>`; };
    return `<div class="mesa"><div class="esq">
      <div class="cartao pauta"><h2>Pauta da reunião</h2><ul>${[0, 1, 2].map(linha).join('')}</ul></div>
      <button data-a="pista">Me dá uma pista ${tecla('P')}</button>
      ${S.pista ? `<div class="bilhete"><p>${esc(S.pista.texto)}</p><b>Yae, sua assistente</b></div>` : ''}
      <button data-a="ficha" aria-expanded="${S.ficha}">Ficha da série ${tecla('F')}</button>
      <button data-a="reuniao" class="${n && c < 2 ? 'forte' : ''}" ${n ? '' : 'disabled'}>Chamar a autora ${tecla('R')}</button>
      <button class="discreto" data-a="fechar">Publicar sem mais mudanças</button></div>
    <div class="area">${livro('marcar')}</div>
    <div class="dir">${S.ficha ? `<div class="cartao ficha"><h2>Ficha da série</h2><p class="mini">Uma linha também vale como ponta.</p>${Object.entries(K.FICHA).map(([id, t]) => `<button class="linha-ficha${S.pontas.includes(id) ? ' sel' : ''}" data-a="ponta" data-v="${id}">${esc(t)}</button>`).join('')}</div>` : ''}${miniaturas()}</div>
    <div class="bandeja" aria-live="polite"><div class="cabeca"><p class="passo">${passo}</p>${slot(0)}${slot(1)}</div>${S.aviso ? `<p class="aviso">${esc(S.aviso)}</p>` : ''}
      <div class="efeitos${c === 2 ? '' : ' espera'}">${Object.keys(K.CARTOES).map((k) => efeito('cartao', k)).join('')}</div>
      ${n && c < 2 ? `<button class="forte chamar" data-a="reuniao">Chamar a autora (${n} ${n > 1 ? 'notas' : 'nota'})</button>` : ''}</div></div>`;
  },
  reuniao: () => reuniao(),
  fim: () => {
    const r = K.apurar(decisoes()), mudou = Object.keys(r.muda).length;
    return `<div class="resultado"><div class="cartao"><p>A Maré nº 312 chegou às bancas</p><h2 class="estado">${r.estado}</h2><p>${K.DIRETORIA[r.passo]}</p><p class="mini">Antes desta edição: Por um fio. Confiança da autora: ${r.conf}.</p></div>
      <div>${retrato(r.conf === 'Fechada' ? 'triste' : r.conf === 'Aberta' ? 'sorriso' : 'neutro', K.DESPEDIDA[r.conf])}<button class="forte" data-a="reiniciar">Jogar de novo ${tecla('Enter')}</button></div></div>
    <h2 class="titulo-secao">Cartas dos leitores</h2><div class="cartas">${r.cartas.map(([quem, t, q]) => `<div class="cartao"><p class="carta">“${esc(t)}”</p><p><b>${quem}</b>, sobre ${curto(q).toLowerCase()}</p>${quadro(q, r.muda[q])}</div>`).join('')}</div>
    <h2 class="titulo-secao">A edição impressa</h2><p class="legenda">${mudou ? 'Os quadros que você mudou já estão nela.' : 'Nada mudou.'} Em vermelho, como os leitores passaram pela página.</p><div class="edicao">${[1, 2, 3, 4, 5, 6, 7, 8].map((p) => folha(p, r.muda, r.rastro)).join('')}</div>`;
  }
};

// ---------- Reunião
function reuniao() {
  const n = S.notas[S.atual], R = S.reuniao, j = K.julgar(n), t = K.TEMAS[j.tema];
  const prova = [n.a, n.b].map((id, i) => `<div class="prova"><p><span class="ponta">${i + 1}</span>${nomeDe(id)}</p>${id[0] === 'f' ? `<div class="cartao">${esc(K.FICHA[id])}</div>` : quadro(id, comMudancas()[id])}</div>`).join('');
  const caixa = (h) => `<div class="reuniao"><div class="provas cartao"><p class="mini">Nota ${S.atual + 1} de ${S.notas.length}</p><h2>Sua prova: ${K.CARTOES[n.cartao].toLowerCase()}</h2>${prova}</div><div class="conversa">${h}</div></div>`;
  const seguir = () => `<div class="linha"><button class="forte" data-a="seguir">${S.notas.slice(S.atual + 1).some((x) => !x.dec) ? 'Próximo assunto' : 'Mandar imprimir'}</button></div>`;
  const podeVoltar = S.volta && !R.gasta;
  if (j.estado === 'fraca') return caixa(retrato('serio', 'Essas duas coisas não se tocam.') + (podeVoltar ? `<p>Os dois quadros não formam um problema.</p><div class="linha"><button class="forte" data-a="voltar">Voltar e marcar de novo (uma vez só)</button><button data-a="seguir">Deixar passar</button></div>` : seguir()));
  if (j.estado === 'foco') return caixa(retrato('serio', 'Vejo as duas. Mas o que isso faz com quem lê?') + (podeVoltar ? `<p>Os quadros estão certos. Troque o efeito:</p><div class="efeitos">${Object.keys(K.CARTOES).filter((k) => k !== n.cartao).map((k) => efeito('recartao', k)).join('')}</div>` : seguir()));
  if (decisoes().some((d) => d.tema === j.tema) && !R.feito) return caixa(retrato('neutro', 'Disso a gente já falou.') + seguir());
  if (R.feito) return caixa(retrato(R.feito.humor, R.feito.texto) + (R.feito.quadro ? `<p><b>Como vai ficar</b></p>${quadro(R.feito.quadro, comMudancas()[R.feito.quadro])}` : '') + seguir());
  let h = retrato(t.falsa ? 'serio' : 'neutro', `${t.diz}${t.pergunta ? ' ' + t.pergunta : ''}`);
  if (R.leitura) return caixa(h + confirmar(j.tema, R.leitura));
  const exemplos = K.EXEMPLOS[j.tema];
  h += `<form id="recado" class="cartao"><label for="texto"><h2>Escreva a sua ideia</h2></label><div class="envio"><span class="campo"><input id="texto" autocomplete="off" maxlength="120" placeholder="o que entra, sai ou muda?" value="${esc(R.texto || '')}">${LAPIS}</span><button class="forte">Enviar ${tecla('Enter')}</button></div>${exemplos.length ? `<div class="exemplos"><span>Exemplos:</span>${exemplos.map((e) => `<button type="button" data-a="exemplo" data-v="${esc(e)}">${esc(e)}</button>`).join('')}</div>` : ''}${R.erro ? `<p class="aviso" role="alert">${esc(R.erro)}</p>` : ''}</form>`;
  if (t.falsa) h += '<div class="linha"><button data-a="opcao" data-v="nada">Deixar como está, ela tem razão</button></div>';
  h += R.cartoes ? `<div class="saidas">${t.opcoes.map((id) => { const o = K.OPCOES[id]; return `<button data-a="opcao" data-v="${id}"><b>${o.nome}</b><small>${o.faz} ${o.propoe ? 'Ela topa.' : 'É imposição: custa confiança.'}</small></button>`; }).join('')}</div>` : '<div class="linha"><button data-a="cartoes">Ou ver as saídas prontas</button></div>';
  return caixa(h);
}
const temGente = (id) => ((comMudancas()[id] || {}).gente || K.QUADROS[id].gente || []).length > 0;
function confirmar(tema, l) {
  const alvo = l.onde || K.TEMAS[tema].alvo;
  const nao = '<button data-a="refazer">Não é isso</button>';
  if (l.tipo === 'caso') {
    const o = K.OPCOES[l.opcao], q = o.quadro;
    return `<div class="cartao"><p>Ela entendeu:</p><h2>${o.nome}</h2><p>${o.faz}</p>${q ? quadro(q, o.muda[q]) : ''}${o.propoe ? '' : '<p class="aviso">Imposição: a confiança dela cai.</p>'}${o.aviso ? `<p class="aviso">${o.aviso}</p>` : ''}<div class="linha"><button class="forte" data-a="opcao" data-v="${l.opcao}">É isso, pode fazer</button>${nao}</div></div>`;
  }
  const coisa = l.tipo === 'coisa';
  const lugares = idQuadros(pagina(alvo)).concat(idQuadros(8)).filter((v, i, x) => x.indexOf(v) === i && (coisa || temGente(v)));
  const extra = coisa ? { ideia: l.valor } : { gente: ((comMudancas()[alvo] || {}).gente || K.QUADROS[alvo].gente).map((g) => [g[0], g[1], g[2], l.valor, g[4]]) };
  const texto = coisa ? K.IDEIAS[l.valor].ibuki : `Com ela ${K.EXPR[l.valor] || l.valor}? Posso tentar. Mas isso não resolve o que você me mostrou.`;
  const opcoes = coisa ? Object.entries(K.IDEIAS).map(([k, v]) => [k, v.nome]) : Object.entries(K.EXPR);
  return retrato(coisa ? K.IDEIAS[l.valor].humor : 'serio', texto) + `<div class="cartao"><p>Ela entendeu: <b>${coisa ? 'acrescentar' : 'mudar a expressão'}</b></p>
    <div class="chips"><label><span>o quê</span><select id="oque">${opcoes.map(([k, v]) => `<option value="${k}" ${k === l.valor ? 'selected' : ''}>${v}</option>`).join('')}</select></label><label><span>onde</span><select id="onde">${lugares.map((id) => `<option value="${id}" ${id === alvo ? 'selected' : ''}>${nomeDe(id)}</option>`).join('')}</select></label></div>
    ${quadro(alvo, { ...comMudancas()[alvo], ...extra })}<p class="mini">Ideia sua: usa esta nota. O problema que você achou continua na página.</p><div class="linha"><button class="forte" data-a="ideia">É isso, pode desenhar</button>${nao}</div></div>`;
}
function entregar(texto) {
  const n = S.notas[S.atual], tema = K.julgar(n).tema, t = K.TEMAS[tema], R = S.reuniao;
  R.texto = texto; R.erro = '';
  const l = ler(texto, tema, { gente: temGente(t.alvo) });
  if (l.tipo === 'pergunta') { R.erro = l.motivo === 'duas' ? 'Você pediu duas coisas. Qual delas primeiro?' : l.motivo === 'metade' ? 'Entendi só parte. Diga o que entra, sai ou muda, ou use as saídas prontas.' : 'Não entendi. Explique de outro jeito, ou use as saídas prontas.'; R.cartoes = true; return; }
  if (l.tipo !== 'caso' && S.notas.some((x) => x.dec && x.dec.ideia)) { R.erro = 'Uma ideia nova por edição. Essa fica no caderno.'; return; }
  R.leitura = l;
}
function aplicar(dec, feito) { S.notas[S.atual].dec = dec; S.reuniao.feito = feito; S.reuniao.leitura = null; }
function proxima(de) {
  let i = de; while (i < S.notas.length && S.notas[i].dec) i++;
  if (i < S.notas.length) { S.atual = i; S.reuniao = {}; S.fase = 'reuniao'; } else S.fase = 'fim';
}
function marcar(id) {
  S.aviso = '';
  const i = S.pontas.indexOf(id);
  if (i >= 0) S.pontas.splice(i, 1);
  else if (S.notas.length >= 3) S.aviso = 'Você já tem 3 notas. Apague uma para marcar outra.';
  else if (S.pontas.length < 2) S.pontas.push(id);
  else S.pontas[1] = id;
}
function pista() {
  const feitos = S.notas.map((n) => K.julgar(n)).filter((j) => j.estado === 'completa').map((j) => j.tema);
  const tema = Object.keys(K.PISTAS).find((t) => !feitos.includes(t));
  if (!tema) { S.pista = { texto: 'Você já achou os três problemas principais.' }; return; }
  const nivel = S.pista && S.pista.tema === tema ? 1 : 0;
  S.pista = { tema, texto: K.PISTAS[tema][nivel] + (nivel ? '' : ' (Toque de novo para uma pista mais direta.)') };
}

// ---------- Ações
const ir = (p) => { S.pg = Math.max(1, Math.min(8, p)); };
const ACOES = {
  ler: () => { S.fase = 'leitura'; S.pg = 1; }, prox: () => ir(visiveis().at(-1) + 1), ant: () => ir(visiveis()[0] - (largo.matches ? 2 : 1)), pg: (v) => ir(Number(v)), mesa: () => { S.fase = 'mesa'; S.pg = 1; },
  soltar: (v) => S.pontas.splice(v, 1), tirar: (v) => { S.notas.splice(v, 1); S.aviso = ''; },
  cartao: (v) => { S.notas.push({ a: S.pontas[0], b: S.pontas[1], cartao: v }); S.pontas = []; S.pista = null; S.aviso = 'Anotado.'; },
  pista, ficha: () => { S.ficha = !S.ficha; }, ponta: (v) => marcar(v),
  reuniao: () => { S.aviso = ''; proxima(0); }, fechar: () => { S.fase = 'fim'; },
  voltar: () => { S.notas.splice(S.atual, 1); S.volta = false; S.fase = 'mesa'; S.pontas = []; },
  recartao: (v) => { S.notas[S.atual].cartao = v; S.volta = false; S.reuniao.gasta = true; },
  seguir: () => proxima(S.atual + 1), cartoes: () => { S.reuniao.cartoes = true; }, refazer: () => { S.reuniao.leitura = null; },
  exemplo: (v) => entregar(v),
  opcao: (v) => { const o = K.OPCOES[v], tema = K.julgar(S.notas[S.atual]).tema; aplicar({ tema, opcao: v }, { humor: o.humor, texto: o.reage + (o.aviso ? ' ' + o.aviso : ''), quadro: o.quadro }); },
  ideia: () => {
    const tema = K.julgar(S.notas[S.atual]).tema, l = S.reuniao.leitura, onde = l.onde || K.TEMAS[tema].alvo;
    aplicar({ tema, ideia: { tipo: l.tipo, valor: l.valor, onde } }, { humor: 'sorriso', texto: 'Está no rascunho. Vou finalizar para esta edição.', quadro: onde });
  },
  fecha: () => { $('gaveta').hidden = true; },
  reiniciar: () => { S = nova(); }
};
function ampliar(id) {
  $('gaveta').innerHTML = `<div role="dialog" aria-modal="true" aria-label="${nomeDe(id)}"><div class="lupa">${quadro(id, comMudancas()[id])}</div><button data-a="fecha">Fechar</button></div>`;
  $('gaveta').hidden = false; $('gaveta').querySelector('button').focus();
}
function desenha(manter) {
  const atual = PASSOS.findIndex((p) => p[0] === S.fase);
  $('topo').innerHTML = `<b>Red <i>Pen</i></b><span class="parede">Redação · Maré nº 312</span><ol>${PASSOS.map(([, nome], i) => `<li class="${i === atual ? 'aqui' : i < atual ? 'feito' : ''}" ${i === atual ? 'aria-current="step"' : ''}><span>${i + 1}</span>${nome}</li>`).join('')}</ol>`;
  $('topo').hidden = S.fase === 'capa';
  const foco = document.activeElement && document.activeElement.dataset, chave = foco && foco.q;
  $('tela').dataset.fase = S.fase;
  $('tela').innerHTML = TELAS[S.fase]();
  fio();
  if (!manter) window.scrollTo(0, 0); else if (chave) $('tela').querySelector(`[data-q="${chave}"]`)?.focus({ preventScroll: true });
}
// Fio vermelho ligando as duas pontas quando ambas estão na tela.
function fio() {
  const livroEl = $('tela').querySelector('.livro'); if (!livroEl || S.fase !== 'mesa' || S.pontas.length < 2) return;
  const [a, b] = S.pontas.map((id) => livroEl.querySelector(`[data-q="${id}"]`)); if (!a || !b) return;
  const o = livroEl.getBoundingClientRect(), meio = (el) => { const r = el.getBoundingClientRect(); return [r.right - o.left - 23, r.bottom - o.top - 40]; };
  const [x1, y1] = meio(a), [x2, y2] = meio(b), d = `M${x1},${y1}C${x1},${y1 + 60} ${x2},${y2 + 60} ${x2},${y2}`;
  livroEl.insertAdjacentHTML('beforeend', `<svg class="fio" aria-hidden="true"><path d="${d}" stroke="#fdfcf7" stroke-width="9"/><path d="${d}" stroke="#e2402b" stroke-width="5"/></svg>`);
}
let sobre = null;
document.addEventListener('pointerover', (e) => { sobre = e.target.closest('[data-q]')?.dataset.q || null; });
document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]');
  if (q) { if (q.dataset.modo === 'ler') return ampliar(q.dataset.q); marcar(q.dataset.q); return desenha(true); }
  if (e.target.id === 'gaveta') return ACOES.fecha();
  const b = e.target.closest('[data-a]'); if (!b) return;
  e.preventDefault();
  const antes = [S.fase, S.pg, S.atual].join(), a = b.dataset.a;
  ACOES[a](b.dataset.v);
  if (a !== 'fecha') desenha(antes === [S.fase, S.pg, S.atual].join());
});
document.addEventListener('submit', (e) => { e.preventDefault(); entregar($('texto').value); desenha(true); });
document.addEventListener('change', (e) => {
  const l = S.reuniao && S.reuniao.leitura; if (!l) return;
  if (e.target.id === 'oque') l.valor = e.target.value; else if (e.target.id === 'onde') l.onde = e.target.value; else return;
  desenha(true);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') ACOES.fecha();
  if (e.target.matches('input,select') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase(), jogando = S.fase === 'leitura' || S.fase === 'mesa';
  const alvo = document.activeElement?.dataset?.q || sobre;
  if (k === 'z' && jogando && alvo) return ampliar(alvo);
  if (k === 'f' && S.fase === 'mesa') { ACOES.ficha(); desenha(true); }
  if (k === 'p' && S.fase === 'mesa') { pista(); desenha(true); }
  if (k === 'r' && S.fase === 'leitura') { ACOES.mesa(); desenha(); }
  else if (k === 'r' && S.fase === 'mesa' && S.notas.length) { ACOES.reuniao(); desenha(); }
  if (k === 'enter' && (S.fase === 'capa' || S.fase === 'fim') && e.target === document.body) { ACOES[S.fase === 'capa' ? 'ler' : 'reiniciar'](); desenha(); }
  if (jogando && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.key === 'ArrowLeft' ? ACOES.prox() : S.pg > 1 && ACOES.ant(); desenha(true); }
});
largo.addEventListener('change', () => desenha(true));
window.addEventListener('resize', () => { $('tela').querySelector('.fio')?.remove(); fio(); });
document.body.insertAdjacentHTML('afterbegin', arte.DEFS);
const comecar = (d) => { if (d && d.fase) S = { ...nova(), ...d }; desenha(); };
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(comecar) : comecar(window.claude?.hot?.data);
})();
