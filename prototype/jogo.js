(() => {
const { arte, caso: K, interpretar } = RP;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const nova = () => ({ v: 4, fase: 'capa', pg: 1, edits: {}, aberto: null, reacao: null, pista: null });
let S = nova();
const largo = window.matchMedia('(min-width: 900px)');
const pagina = (id) => Number(id.split('-')[0]);
const nomeDe = (id) => `Página ${pagina(id)}, quadro ${id.split('-')[1]}`;
const idQuadros = (p) => Object.keys(K.QUADROS).filter((id) => pagina(id) === p);
const mudou = (id) => Object.keys(S.edits[id] || {}).length > 0;

const LAPIS = '<svg class="lapis" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17L30 7H140V27H30Z" fill="#e2402b" stroke="#1c2340" stroke-width="3" stroke-linejoin="round"/><path d="M2 17L30 7V27Z" fill="#fdfcf7" stroke="#1c2340" stroke-width="3" stroke-linejoin="round"/><path d="M2 17L11 14V20Z" fill="#e2402b"/><path d="M123 8H139V26H123Z" fill="#1c2340"/></svg>';
const RISCO = '<svg class="risco" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M8 12C40 2 80 4 93 14C99 40 98 74 92 90C64 99 28 98 8 90C2 66 3 32 10 8"/></svg>';

function quadro(id, { botao = false, dim, edits = S.edits, semMarca = false } = {}) {
  const e = edits[id] || {}, q = { ...K.montar(id, e), dim };
  const falas = (q.fala || []).map(([, t, c]) => `<span class="balao ${c}">${esc(t)}</span>`).join('');
  const rotulo = `${nomeDe(id)}. ${q.alt}. ${(q.fala || []).map((f) => f[0] + ': ' + f[1]).join(' ')}`;
  const tag = botao ? 'button' : 'div', riscado = !semMarca && Object.keys(e).length;
  return `<${tag} class="quadro ${dim ? 'na-pagina' : q.t || 'cheio'}" ${botao ? `data-q="${id}"` : 'role="img"'} aria-label="${esc(rotulo)}">${arte.quadro(q)}${falas}${q.titulo ? `<span class="titulo">${esc(q.titulo)}<small>${esc(q.sub)}</small></span>` : ''}${q.nome ? `<span class="casco">${q.nome}</span>` : ''}${riscado ? RISCO : ''}${e.nota && !semMarca ? `<span class="postit">${esc(e.nota)}</span>` : ''}</${tag}>`;
}
// Toda página mede 320 x 560.
const PESO = { alto: 260, cheio: 180, meio: 195 };
function fiadas(p) {
  const f = [];
  for (const id of idQuadros(p)) { const t = K.QUADROS[id].t || 'cheio', u = f.at(-1); if (t === 'meio' && u && u.t === 'meio' && u.ids.length === 1) u.ids.push(id); else f.push({ t, ids: [id] }); }
  const total = f.reduce((s, x) => s + PESO[x.t], 0);
  return f.map((x) => ({ ...x, h: PESO[x.t] / total * 560 }));
}
const folha = (p, opc = {}, rastro = {}) => `<figure class="folha${S.pista === p && opc.botao ? ' pisca' : ''}"><div class="pagina">${fiadas(p).map((f) => `<div class="fiada" style="flex-grow:${f.h.toFixed(1)}">${f.ids.map((id) => `<div class="vaga">${quadro(id, { ...opc, dim: [f.t === 'meio' ? 156 : 320, Math.round(f.h)] })}${rastro[id] ? `<span class="rastro">${K.RASTROS[rastro[id]]}</span>` : ''}</div>`).join('')}</div>`).join('')}</div><figcaption>${p}</figcaption></figure>`;
const visiveis = () => { if (!largo.matches) return [S.pg]; const i = S.pg - (S.pg % 2 ? 0 : 1); return [i, i + 1]; };

// ---------- Folha de edição de um quadro
function opcoes(id) {
  const o = K.QUADROS[id], q = K.montar(id, S.edits[id]), grupos = [];
  const par = (nome, chave, lista, atual) => grupos.push(`<div class="grupo"><span>${nome}</span><div class="${chave === 'expr' ? 'caras' : ''}">${lista.map(([v, r]) => `<button data-a="mudar" data-c="${chave}" data-v="${v}" aria-pressed="${v === atual}" class="${v === atual ? 'sel' : ''}">${r}</button>`).join('')}</div></div>`);
  if (o.cena === 'sala' || o.cena === 'salaDia') par('Janela', 'cena', [['sala', '🌙 Noite'], ['salaDia', '☀️ Dia']], q.cena);
  if (o.cena === 'feixe' || o.cena === 'apagado') par('Farol', 'cena', [['feixe', '💡 Aceso'], ['apagado', '⚫ Apagado']], q.cena);
  if (K.temTetsu(o)) par('Barba', 'barba', [['1', 'Com'], ['0', 'Sem']], K.semBarba(q) ? '0' : '1');
  if (q.gente && q.gente.length) par('Rosto', 'expr', [['neutro', '😐'], ['sorriso', '😊'], ['triste', '😢'], ['bravo', '😠'], ['assustado', '😨'], ['chorando', '😭']], (S.edits[id] || {}).expr);
  grupos.push(`<div class="grupo"><span>Colocar</span><div class="selos">${Object.entries(K.IDEIAS).map(([k, v]) => `<button data-a="mudar" data-c="ideia" data-v="${k}" aria-pressed="${q.ideia === k}" class="${q.ideia === k ? 'sel' : ''}" aria-label="${v.nome}" title="${v.nome}">${arte.quadro({ cena: 'liso', ideia: k, dim: [200, 190] })}</button>`).join('')}</div></div>`);
  if (o.fala) grupos.push(`<div class="grupo"><label for="fala">Fala</label><div><input id="fala" class="fala-quadro" maxlength="90" value="${esc((q.fala || []).map((f) => f[1]).join(' '))}" placeholder="sem fala"></div></div>`);
  return grupos.join('');
}
function editor() {
  const id = S.aberto, r = S.reacao;
  return `<div class="editor" role="dialog" aria-modal="true" aria-label="${nomeDe(id)}">
    <header><b>${nomeDe(id)}</b>${mudou(id) ? '<button data-a="desfazer">↺ Desfazer</button>' : ''}<button class="forte" data-a="fechar">Pronto ✓</button></header>
    <div class="palco">${quadro(id, { semMarca: true })}${r ? `<div class="reacao" role="status">${arte.retrato('ibuki', r.humor)}<p>${esc(r.texto)}</p></div>` : ''}</div>
    <div class="controles">
      <form id="anota"><input id="texto" autocomplete="off" maxlength="80" placeholder="Escreva sua anotação" aria-label="Escreva sua anotação" value="">${LAPIS}<button class="forte" aria-label="Anotar">➤</button></form>
      ${(S.edits[id] || {}).nota ? `<p class="postit solto">${esc(S.edits[id].nota)}</p>` : ''}
      ${opcoes(id)}
    </div></div>`;
}
function reagir(id, patch) {
  const er = K.ERROS.find((x) => x.quadro === id), q = K.montar(id, S.edits[id]);
  if (er && er.certo(q) && !er.certo(K.QUADROS[id])) return { humor: 'sorriso', texto: 'Era um erro meu. Obrigada!' };
  if (patch.ideia) return { humor: K.IDEIAS[patch.ideia].humor, texto: K.IDEIAS[patch.ideia].ibuki };
  if (K.apurar({ [id]: S.edits[id] }).estragos) return { humor: 'triste', texto: 'Tem certeza? Antes batia com o resto.' };
  return { humor: 'neutro', texto: 'Feito.' };
}
function mudar(patch) {
  const id = S.aberto, e = { ...S.edits[id], ...patch }, o = K.QUADROS[id];
  if (e.cena === o.cena) delete e.cena;
  if (e.ideia === null) delete e.ideia;
  if (e.barba !== undefined && e.barba === !K.semBarba(o)) delete e.barba;
  if (e.fala !== undefined && e.fala === (o.fala || []).map((f) => f[1]).join(' ')) delete e.fala;
  if (e.expr === 'neutro' && (o.gente || []).every((g) => g[3] === 'neutro')) delete e.expr;
  if (Object.keys(e).length) S.edits[id] = e; else delete S.edits[id];
  S.reacao = reagir(id, patch);
}
function anotar(texto) {
  texto = texto.trim(); if (!texto) return;
  const id = S.aberto, o = K.QUADROS[id], q = K.montar(id, S.edits[id]);
  const patch = interpretar(texto, { gente: !!(q.gente && q.gente.length), fala: o.fala ? '' : undefined, janela: /^sala/.test(o.cena), farol: o.cena === 'feixe' || o.cena === 'apagado', barba: K.temTetsu(o) });
  if (patch) mudar(patch);
  else { S.edits[id] = { ...S.edits[id], nota: texto }; S.reacao = { humor: 'serio', texto: 'Anotado. Vou pensar nisso no próximo desenho.' }; }
}

const TELAS = {
  capa: () => `<div class="capa"><h1><span>RED</span><span class="circulado">PEN<svg viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true"><path d="M36 22C110 2 230 6 270 30C304 56 292 104 236 114C160 130 62 126 26 104C-6 82 4 34 46 18C110 6 220 10 292 30"/></svg></span></h1>
    <div class="vitrine">${arte.quadro({ cena: 'abertura', ideia: 'kaiju', escala: .64, dim: [320, 250] })}</div>
    <p class="legenda">Ache os <b>3 erros</b> do mangá.<br>Toque no quadro e conserte.</p>
    <button class="forte abrir" data-a="comecar">Começar</button></div>`,
  mesa: () => {
    const v = visiveis(), r = K.apurar(S.edits);
    return `<div class="livro">${v.map((p) => folha(p, { botao: true })).join('')}</div>
    <div class="barra"><nav class="rodape" aria-label="Páginas">
      <button class="seta" data-a="prox" ${v.at(-1) >= 8 ? 'disabled' : ''} aria-label="Próxima página">◀</button>
      <div class="pontos">${[1, 2, 3, 4, 5, 6, 7, 8].map((p) => `<button data-a="pg" data-v="${p}" class="${v.includes(p) ? 'sel' : ''}${idQuadros(p).some(mudou) ? ' riscada' : ''}" aria-label="Ir para a página ${p}">${p}</button>`).join('')}</div>
      <button class="seta" data-a="ant" ${v[0] <= 1 ? 'disabled' : ''} aria-label="Página anterior">▶</button>
    </nav>
    <div class="acoes"><button data-a="pista">💡 Pista</button><button class="forte" data-a="publicar">Publicar ➜</button></div></div>`;
  },
  fim: () => {
    const r = K.apurar(S.edits), rastro = {};
    r.cartas.forEach(([, , id, x]) => { rastro[id] = x; });
    return `<div class="placar cartao"><h2 class="estado">${r.estado}</h2><p><b>${r.certos} de 3</b> erros consertados${r.estragos ? ` · ${r.estragos} erro novo criado` : ''}</p><p>${K.DIRETORIA[r.passo]}</p><button class="forte" data-a="reiniciar">Jogar de novo</button></div>
    <div class="cartas">${r.cartas.map(([quem, t, id]) => `<div class="cartao">${quadro(id, { semMarca: true })}<p class="carta">“${esc(t)}”</p><p><b>${quem}</b></p></div>`).join('')}</div>
    <h2 class="titulo-secao">A edição impressa</h2><div class="edicao">${[1, 2, 3, 4, 5, 6, 7, 8].map((p) => folha(p, { semMarca: true }, rastro)).join('')}</div>`;
  }
};
function desenha(manter) {
  const r = K.apurar(S.edits);
  $('topo').innerHTML = `<b>Red <i>Pen</i></b>${S.fase === 'mesa' ? `<div class="placar-topo" aria-label="${r.certos} de 3 erros consertados"><span>Erros</span>${[0, 1, 2].map((i) => `<i class="${i < r.certos ? 'ok' : ''}">${i < r.certos ? '✓' : '?'}</i>`).join('')}</div>` : ''}`;
  $('topo').hidden = S.fase === 'capa';
  $('tela').dataset.fase = S.fase;
  $('tela').innerHTML = TELAS[S.fase]();
  const g = $('gaveta'), rolagem = g.scrollTop;
  g.hidden = !S.aberto; g.innerHTML = S.aberto ? editor() : ''; g.scrollTop = rolagem;
  document.body.style.overflow = S.aberto ? 'hidden' : '';
  if (!manter) window.scrollTo(0, 0);
}
const ir = (p) => { S.pg = Math.max(1, Math.min(8, p)); S.pista = null; };
const ACOES = {
  comecar: () => { S.fase = 'mesa'; }, pg: (v) => ir(Number(v)),
  prox: () => ir(visiveis().at(-1) + 1), ant: () => ir(visiveis()[0] - (largo.matches ? 2 : 1)),
  pista: () => { const falta = K.apurar(S.edits).achados.find((a) => !a.bom); if (falta) { S.pg = pagina(falta.quadro); S.pista = S.pg; } },
  publicar: () => { S.fase = 'fim'; }, reiniciar: () => { S = nova(); },
  fechar: () => { S.aberto = null; S.reacao = null; },
  desfazer: () => { delete S.edits[S.aberto]; S.reacao = null; },
  mudar: (v, c) => {
    const atual = K.montar(S.aberto, S.edits[S.aberto]);
    mudar({ [c]: c === 'barba' ? v === '1' : c === 'ideia' && atual.ideia === v ? null : v });
  }
};
document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]');
  if (q) { S.aberto = q.dataset.q; S.reacao = null; S.pista = null; $('gaveta').scrollTop = 0; return desenha(true); }
  if (e.target.id === 'gaveta') { ACOES.fechar(); return desenha(true); }
  const b = e.target.closest('[data-a]'); if (!b) return;
  e.preventDefault();
  const antes = S.fase, a = b.dataset.a;
  ACOES[a](b.dataset.v, b.dataset.c);
  desenha(antes === S.fase);
});
document.addEventListener('submit', (e) => { e.preventDefault(); anotar($('texto').value); desenha(true); });
document.addEventListener('change', (e) => { if (e.target.id === 'fala' && S.aberto) { mudar({ fala: e.target.value.trim() }); desenha(true); } });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && S.aberto) { ACOES.fechar(); desenha(true); }
  if (e.key === 'Enter' && e.target.id === 'fala') e.target.blur();
  if (S.fase === 'mesa' && !S.aberto && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { if (e.key === 'ArrowLeft') ACOES.prox(); else if (visiveis()[0] > 1) ACOES.ant(); desenha(true); }
});
// Arrastar o dedo vira a página; como no mangá, para a direita avança.
let toque = null;
document.addEventListener('touchstart', (e) => { toque = e.target.closest('.livro') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
document.addEventListener('touchend', (e) => {
  if (!toque) return;
  const dx = e.changedTouches[0].clientX - toque[0], dy = e.changedTouches[0].clientY - toque[1]; toque = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  e.preventDefault(); if (dx > 0) ACOES.prox(); else if (visiveis()[0] > 1) ACOES.ant(); desenha(true);
});
largo.addEventListener('change', () => desenha(true));
document.body.insertAdjacentHTML('afterbegin', arte.DEFS);
const comecar = (d) => { if (d && d.v === 4) S = { ...nova(), ...d }; desenha(); };
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(comecar) : comecar(window.claude?.hot?.data);
})();
