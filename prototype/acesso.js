// Teclado, foco e rato. Só olha a tela pronta: não decide nada do jogo.
(() => {
const $ = (s, onde = document) => onde.querySelector(s);
let teclado = false, ultimo = null, camada = null, fase = null;
const volta = []; // quem tinha o foco antes de cada janela abrir

// Um jeito de reencontrar o botão depois que a tela é redesenhada.
function chave(el) {
  if (!el || el === document.body) return null;
  const d = el.dataset || {};
  if (el.id) return `#${el.id}`;
  for (const k of ['q', 'grampo', 'espia']) if (d[k] !== undefined) return `[data-${k}="${d[k]}"]`;
  for (const k of ['a', 'c']) if (d[k] !== undefined) return `[data-${k}="${d[k]}"]${d.v !== undefined ? `[data-v="${d.v}"]` : ''}`;
  return null;
}
const visivel = (el) => !!el && !el.disabled && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
const acha = (seletores, onde = document) => { for (const s of seletores) { const el = [...onde.querySelectorAll(s)].find(visivel); if (el) return el; } return null; };
const foca = (el) => el?.focus({ preventScroll: true });
// O botão que vale em cada tela.
const PRINCIPAL = ['[data-a=comecar]', '.conversa .opcoes button', '.carimbo-prova', '.envelope:not(.lido):not(.fechado)', '[data-a=proxima]', '[data-a=temporada]', '[data-a=plantao]', '.banca [data-a=mesa]', '[data-a=reiniciar]', '#livro button[data-q]', 'button'];
const NA_JANELA = ['[data-c=entendi]', '[role=tab][aria-selected=true]', '.degrau', '.botoes [data-a=voltar]', '.opcoes button', '.rapidas button', 'button'];
const topoDaPilha = () => $('#espia') || $('#consulta') || $('#modal:not([hidden])') || $('#gaveta:not([hidden])');

function ajusta() {
  const nova = topoDaPilha(), ativo = document.activeElement;
  // Só a janela de cima recebe teclado e leitor de tela.
  for (const el of document.querySelectorAll('#topo,#tela,#gaveta,#modal,#consulta')) { const preso = !!nova && el !== nova; if (el.inert !== preso) el.inert = preso; }
  const idNova = nova?.id || null, agoraFase = document.body.dataset.fase;
  if (idNova !== camada) {
    const antes = camada; camada = idNova;
    if (idNova && !antes) volta.push(ultimo);
    if (idNova) { if (idNova === 'espia') foca(nova); else if (idNova !== 'gaveta' || teclado) foca(acha(NA_JANELA, nova)); }
    else { const k = volta.pop(); volta.length = 0; if (teclado) foca((k && acha([k])) || acha(PRINCIPAL, $('#tela'))); }
  } else if (teclado && (!ativo || ativo === document.body || !visivel(ativo))) {
    const onde = nova || $('#tela');
    foca((agoraFase === fase && ultimo && acha([ultimo])) || acha(nova ? NA_JANELA : PRINCIPAL, onde));
  }
  fase = agoraFase;
  dicas();
}
// Com rato, os botões só de desenho ganham nome ao passar por cima, com o atalho.
const ATALHO = { '[data-a=publicar]': 'Publicar (P)', '[data-a=prox].avancar': 'Próxima página (←)', '[data-a=ant].anterior': 'Página anterior (→)', '[data-a=voltar].redondo': 'Voltar à mesa (Esc)', '[data-c=abrir]': 'Regras e bíblia (R)', '.pista': 'Pedir uma pista', '[data-a=mudo]': 'Som', '[data-a=premissa]': 'Reler a fala do autor', '[data-a=escrever]': 'Escrever um pedido' };
function dicas() {
  for (const [s, t] of Object.entries(ATALHO)) for (const el of document.querySelectorAll(s)) if (el.title !== t) el.title = t;
  document.querySelectorAll('.conversa .opcoes button').forEach((b, i) => { if (i < 9 && b.getAttribute('aria-keyshortcuts') !== String(i + 1)) { b.setAttribute('aria-keyshortcuts', i + 1); b.title = `Tecla ${i + 1}`; } });
}
let marcado = false;
new MutationObserver(() => { if (marcado) return; marcado = true; queueMicrotask(() => { marcado = false; ajusta(); }); })
  .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'disabled', 'data-fase'] });
document.addEventListener('focusin', (ev) => { const k = chave(ev.target); if (k) ultimo = k; });
document.addEventListener('pointerdown', (ev) => { teclado = false; ultimo = chave(ev.target.closest?.('button,[data-a],[data-c]')) || ultimo; }, true);
// Quadro escolhido pelo teclado: o foco vai para as cartas.
// (Na captura: depois o quadro já foi redesenhado.)
document.addEventListener('click', (ev) => {
  if (ev.detail === 0 && ev.target.closest?.('#livro [data-q]')) setTimeout(() => foca(acha(['.conversa .opcoes button', '.conversa .rapidas button'])), 0);
}, true);
document.addEventListener('click', (ev) => {
  // Clicar fora fecha a janela que não exige resposta.
  if (ev.target.id === 'modal') $('[data-a=voltar]', ev.target)?.click();
  if (ev.target.id === 'consulta' && ev.target.dataset.tipo === 'consulta') $('[data-c=fechar]', ev.target)?.click();
});
document.addEventListener('keydown', (ev) => {
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
  teclado = true;
  const escrevendo = /^(INPUT|TEXTAREA)$/.test(ev.target.tagName) && ev.target.type !== 'range';
  const janela = topoDaPilha();
  if (ev.key === 'Escape') {
    const some = janela?.dataset.tipo === 'memo' ? $('[data-c=entendi]', janela) : !janela && $('.premissa');
    if (some) { ev.preventDefault(); ev.stopPropagation(); some.click(); }
    return;
  }
  if (escrevendo || ev.repeat || (janela && janela.id !== 'gaveta')) return;
  let alvo = null;
  if (/^[1-9]$/.test(ev.key)) alvo = [...document.querySelectorAll('.conversa .opcoes button')].filter(visivel)[ev.key - 1];
  else if (ev.key === 'p' || ev.key === 'P') alvo = !janela && acha(['.barra [data-a=publicar]']);
  else if (ev.key === 'r' || ev.key === 'R') alvo = !janela && acha(['[data-c=abrir]']);
  if (alvo) { ev.preventDefault(); alvo.click(); }
}, true);
ajusta();
})();
