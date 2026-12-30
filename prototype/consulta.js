// O caderno da chefia: o bilhete que abre cada edição, as regras acumuladas e a bíblia de cada série.
// Fica por cima do jogo, com cliques próprios (data-c); quem decide o que vale é regras.js.
(() => {
const { motor: M, regras: R, casos } = RP;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const S = () => RP.jogo.estado();
let el = null, aba = 'regras';

const botao = () => '<button type="button" class="redondo caderno" data-c="abrir" aria-label="Regras e bíblia da série"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5q4-2 9 1q5-3 9-1v14q-4-2-9 1q-5-3-9-1zM12 6v14"/></svg></button>';
const lista = (l) => `<ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
const regra = (r, nova) => `<li${nova ? ' class="nova"' : ''}><b>${esc(r.nome)}</b>${nova ? '<em>nova</em>' : ''}<p>${esc(r.texto)}</p></li>`;
const minima = () => `<p class="minima">Nota mínima desta edição: <b>${M.minima(S()).toFixed(1).replace('.', ',')}</b></p>`;

function memoHTML() {
  const e = S().edicao, m = R.memo(e), de = e <= M.EDICOES ? ` de ${M.EDICOES}` : '';
  return `<div class="folha-caderno" role="dialog" aria-modal="true" aria-label="Bilhete da edição ${e}"><p class="selo-ed">Edição ${e}${de}</p><h2>${esc(m.titulo)}</h2><p>${esc(m.recado)}</p><ul class="regras">${m.regras.map(([nome, texto]) => regra({ nome, texto }, true)).join('')}</ul>${minima()}${e === 1 ? '<p>Abaixo dela, a revista leva um aviso. Na segunda vez, fecha.</p>' : ''}<button type="button" class="forte grande" data-c="entendi">Entendi</button></div>`;
}
function serieHTML(id) {
  const s = S(), b = R.biblia(s, id), antes = s.antes?.[id] || [];
  return `<h3>Fatos da série</h3>${lista(b.fatos)}${b.impresso.length ? `<h3>Já saiu impresso</h3>${lista(b.impresso)}` : ''}${antes.length ? `<div class="antes">${antes.map((d) => `<figure><span class="impresso">${d.svg}</span><figcaption>${d.fala.length ? esc(d.fala.at(-1)[1]) : ''}</figcaption></figure>`).join('')}</div>` : ''}`;
}
function consultaHTML() {
  const s = S(), ids = s.fase === 'caso' ? [s.atual] : M.lista().map((c) => c.id);
  if (aba !== 'regras' && !ids.includes(aba)) aba = 'regras';
  const abas = [['regras', 'Regras'], ...ids.map((id) => [id, ids.length > 1 ? casos[id].serie.split(' ')[0] === 'O' ? 'Farol' : casos[id].serie.split(' ')[0] : 'Bíblia da série'])];
  const todas = R.regrasAte(s.edicao);
  return `<div class="folha-caderno" role="dialog" aria-modal="true" aria-label="Regras e bíblia"><div class="abas-caderno" role="tablist">${abas.map(([id, n]) => `<button type="button" role="tab" data-c="aba" data-v="${id}" aria-selected="${id === aba}">${esc(n)}</button>`).join('')}</div><div class="rola">${aba === 'regras' ? `<ul class="regras">${todas.map((r) => regra(r, r.edicao === s.edicao && s.edicao > 1)).join('')}</ul>${minima()}` : serieHTML(aba)}</div><button type="button" class="forte" data-c="fechar">Fechar</button></div>`;
}
function mostra(tipo) {
  if (!el) { el = document.createElement('div'); el.id = 'consulta'; document.body.append(el); }
  el.dataset.tipo = tipo;
  el.innerHTML = tipo === 'memo' ? memoHTML() : consultaHTML();
  el.querySelector('button')?.focus({ preventScroll: true });
}
const fecha = () => { el?.remove(); el = null; };
// Chamado a cada tela desenhada: na mesa de uma edição nova, o bilhete aparece uma vez.
function depois() {
  const s = S();
  if (s.fase === 'mesa' && (s.memoVisto || 0) < s.edicao && !M.faliu(s)) mostra('memo');
  else fecha();
}

document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-c]'); if (!b) return;
  const c = b.dataset.c;
  if (c === 'abrir') { aba = 'regras'; return mostra('consulta'); }
  if (c === 'aba') { aba = b.dataset.v; return mostra('consulta'); }
  if (c === 'entendi') { S().memoVisto = S().edicao; RP.jogo.salvar(); }
  fecha();
});
// Com o caderno aberto, as teclas não viram a página por baixo.
document.addEventListener('keydown', (ev) => {
  if (!el || ev.key === 'Tab' || ev.key === 'Enter' || ev.key === ' ') return;
  ev.stopPropagation();
  if (ev.key === 'Escape' && el.dataset.tipo === 'consulta') fecha();
}, true);
// O "voltar" do aparelho é tratado em jogo.js: fecha o caderno sem sair do capítulo.
const caderno = () => el?.dataset.tipo === 'consulta';

RP.consulta = { botao, depois, caderno, fecha: () => { if (caderno()) fecha(); }, reabre: () => mostra('consulta') };
})();
