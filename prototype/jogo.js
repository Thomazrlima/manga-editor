(() => {
const { arte, caso: K, conversa } = RP;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const nova = () => ({ v: 5, fase: 'capa', pg: 1, edits: {}, chat: [{ de: 'ela', texto: 'Chefe, o capítulo 4 chegou! Tem 3 erros meus aí, eu sei. Toca num quadro e me fala.', humor: 'sorriso' }], foco: null, duvida: null, aberto: false, pista: null });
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
  return `<${tag} class="quadro ${dim ? 'na-pagina' : q.t || 'cheio'}" ${botao ? `data-q="${id}"` : 'role="img"'} aria-label="${esc(rotulo)}">${arte.quadro(q)}${falas}${q.titulo ? `<span class="titulo">${esc(q.titulo)}<small>${esc(q.sub)}</small></span>` : ''}${q.nome ? `<span class="casco">${q.nome}</span>` : ''}${riscado ? RISCO : ''}${botao && S.foco === id ? '<span class="cantos"></span>' : ''}${e.nota && !semMarca ? `<span class="postit">${esc(e.nota)}</span>` : ''}</${tag}>`;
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

// ---------- Conversa
const rosto = (humor) => arte.retrato('ibuki', humor);
function bolha(m, i, ultima) {
  const corpo = m.quadro ? `<div class="anexo">${quadro(m.quadro, { edits: { [m.quadro]: m.e }, semMarca: true })}<small>${nomeDe(m.quadro)}</small></div>` : `<p>${esc(m.texto)}</p>`;
  return `<li class="${m.de}${i >= ultima ? ' nova' : ''}">${m.de === 'ela' && m.texto ? rosto(m.humor) : ''}${corpo}</li>`;
}
let vistas = 0;
function chat() {
  const humor = [...S.chat].reverse().find((m) => m.de === 'ela' && m.humor)?.humor || 'neutro';
  const chips = S.duvida ? ['Faz assim mesmo', 'Deixa como está'] : S.foco ? conversa.sugestoes(S.foco, S.edits[S.foco]) : [];
  const h = `<section class="conversa" aria-label="Conversa com a autora">
    <header>${rosto(humor)}<div><b>Ibuki Natsume</b><small>autora de O Farol de Sal</small></div>${largo.matches ? '' : '<button class="forte" data-a="fechar">Ver o mangá</button>'}</header>
    <ol id="fio-conversa" aria-live="polite">${S.chat.map((m, i) => bolha(m, i, vistas)).join('')}</ol>
    <footer>${chips.length ? `<div class="rapidas">${chips.map((c) => `<button data-a="dizer" data-v="${esc(c)}">${esc(c)}</button>`).join('')}${S.foco && !S.duvida && K.QUADROS[S.foco].fala ? '<button data-a="fala">Mudar a fala…</button>' : ''}${mudou(S.foco) ? '<button data-a="dizer" data-v="Desfaz">↺ Desfazer</button>' : ''}</div>` : ''}
      <form id="anota"><input id="texto" autocomplete="off" maxlength="90" placeholder="${S.foco ? 'Fale com a autora' : 'Toque num quadro para falar dele'}" aria-label="Mensagem para a autora">${LAPIS}<button class="forte" aria-label="Enviar">➤</button></form></footer>
  </section>`;
  return h;
}

const TELAS = {
  capa: () => `<div class="capa"><h1><span>RED</span><span class="circulado">PEN<svg viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true"><path d="M36 22C110 2 230 6 270 30C304 56 292 104 236 114C160 130 62 126 26 104C-6 82 4 34 46 18C110 6 220 10 292 30"/></svg></span></h1>
    <div class="vitrine">${arte.quadro({ cena: 'abertura', ideia: 'kaiju', escala: .64, dim: [320, 250] })}</div>
    <p class="legenda">Ache os <b>3 erros</b> do mangá.<br>Toque no quadro e fale com a autora.</p>
    <button class="forte abrir" data-a="comecar">Começar</button></div>`,
  mesa: () => {
    const v = visiveis(), r = K.apurar(S.edits);
    return `<div class="mesa"><div class="area"><div class="livro">${v.map((p) => folha(p, { botao: true })).join('')}</div>
    <div class="barra"><nav class="rodape" aria-label="Páginas">
      <button class="seta" data-a="prox" ${v.at(-1) >= 8 ? 'disabled' : ''} aria-label="Próxima página">◀</button>
      <div class="pontos">${[1, 2, 3, 4, 5, 6, 7, 8].map((p) => `<button data-a="pg" data-v="${p}" class="${v.includes(p) ? 'sel' : ''}${idQuadros(p).some(mudou) ? ' riscada' : ''}" aria-label="Ir para a página ${p}">${p}</button>`).join('')}</div>
      <button class="seta" data-a="ant" ${v[0] <= 1 ? 'disabled' : ''} aria-label="Página anterior">▶</button>
    </nav>
    <div class="acoes"><button data-a="pista">💡 Pista</button><button data-a="abrir-conversa" class="so-celular">💬 Natsume</button><button class="forte" data-a="publicar">Publicar ➜</button></div></div></div>${largo.matches ? chat() : ''}</div>`;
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
  const g = $('gaveta'), aberta = S.fase === 'mesa' && S.aberto && !largo.matches;
  g.hidden = !aberta; g.innerHTML = aberta ? chat() : '';
  document.body.style.overflow = aberta ? 'hidden' : '';
  const lista = $('fio-conversa');
  if (lista) {
    lista.scrollTop = lista.scrollHeight;
    vistas = S.chat.length;
  }
  if (!manter) window.scrollTo(0, 0);
}
const ir = (p) => { S.pg = Math.max(1, Math.min(8, p)); S.pista = null; };
const ACOES = {
  comecar: () => { S.fase = 'mesa'; }, pg: (v) => ir(Number(v)),
  prox: () => ir(visiveis().at(-1) + 1), ant: () => ir(visiveis()[0] - (largo.matches ? 2 : 1)),
  pista: () => { const falta = K.apurar(S.edits).achados.find((a) => !a.bom); if (falta) { S.pg = pagina(falta.quadro); S.pista = S.pg; } },
  publicar: () => { S.fase = 'fim'; }, reiniciar: () => { S = nova(); vistas = 0; },
  'abrir-conversa': () => { S.aberto = true; }, fechar: () => { S.aberto = false; },
  dizer: (v) => conversa.enviar(S, v),
  fala: () => {}
};
document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]');
  if (q) { conversa.abrir(S, q.dataset.q); S.aberto = true; S.pista = null; return desenha(true); }
  const b = e.target.closest('[data-a]'); if (!b) return;
  e.preventDefault();
  const antes = S.fase, a = b.dataset.a;
  if (a === 'fala') { const c = $('texto'); c.value = 'A fala devia ser ""'; c.focus(); c.setSelectionRange(c.value.length - 1, c.value.length - 1); return; }
  ACOES[a](b.dataset.v);
  desenha(antes === S.fase);
});
document.addEventListener('submit', (e) => { e.preventDefault(); conversa.enviar(S, $('texto').value); desenha(true); if (matchMedia('(hover:hover)').matches) $('texto')?.focus({ preventScroll: true }); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && S.aberto) { ACOES.fechar(); desenha(true); }
  if (S.fase === 'mesa' && e.target.tagName !== 'INPUT' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { if (e.key === 'ArrowLeft') ACOES.prox(); else if (visiveis()[0] > 1) ACOES.ant(); desenha(true); }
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
const comecar = (d) => { if (d && d.v === 5) S = { ...nova(), ...d }; desenha(); };
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(comecar) : comecar(window.claude?.hot?.data);
})();
