// Telas, som e navegação. As regras estão em motor.js; aqui nada decide o que é certo.
(() => {
const { arte, motor: M, casos } = RP;
const $ = (s, onde = document) => onde.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const largo = matchMedia('(min-width: 900px)');
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const CHAVE = 'redpen';
const guarda = { ler: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, por: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } } };

let S = M.novo();
let mudo = guarda.ler(CHAVE + '-mudo') === '1';
let aberta = false; // conversa por cima do mangá (celular)
let modal = null;
const salvar = () => guarda.por(CHAVE, JSON.stringify(S));
const C = () => M.caso(S, S.atual);
const E = () => S.casos[S.atual];

// ---------- Som e vibração: tudo sintetizado, nada para baixar.
let ac = null, saida = null;
function audio() {
  if (mudo) return null;
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
  try {
    ac = ac || new A();
    // Tudo passa por um filtro que corta o agudo: som abafado, de papel, sem susto.
    if (!saida) { saida = ac.createBiquadFilter(); saida.type = 'lowpass'; saida.frequency.value = 1100; saida.Q.value = .5; saida.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
  } catch { return null; }
  return ac;
}
function tom(f, dur, { de = 0, tipo = 'sine', vol = .12, fim = f } = {}) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + de, o = a.createOscillator(), g = a.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(fim, t + dur);
  // Entra em rampa: começar no volume cheio faz um estalo.
  g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(saida); o.start(t); o.stop(t + dur);
}
function chiado(f, dur, { de = 0, vol = .18, fim = f, q = 1 } = {}) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + de, n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = a.createBufferSource(), flt = a.createBiquadFilter(), g = a.createGain();
  s.buffer = buf; flt.type = 'bandpass'; flt.Q.value = q; flt.frequency.setValueAtTime(f, t); flt.frequency.exponentialRampToValueAtTime(fim, t + dur);
  g.gain.value = vol; s.connect(flt).connect(g).connect(saida); s.start(t);
}
const SONS = {
  toque: () => tom(190, .09, { vol: .07, fim: 140 }),
  folha: () => chiado(500, .2, { fim: 1100, q: .7, vol: .1 }),
  lapis: () => { chiado(900, .09, { q: 1.5, vol: .09 }); chiado(700, .14, { de: .1, q: 1.5, fim: 1100, vol: .09 }); },
  balao: () => tom(260, .11, { fim: 360, vol: .07 }),
  alerta: () => { tom(220, .14, { vol: .09 }); tom(175, .2, { de: .14, vol: .09 }); },
  carimbo: () => { tom(130, .22, { fim: 45, vol: .28 }); chiado(300, .12, { vol: .18 }); },
  bom: () => [262, 330, 392, 523].forEach((f, i) => tom(f, .24, { de: i * .09, vol: .08 })),
  ruim: () => [262, 220, 175].forEach((f, i) => tom(f, .28, { de: i * .13, vol: .09 }))
};
const som = (n) => SONS[n]();
// Música gerada na hora: cada série tem sua escala e seu andamento. Acompanha o botão de som.
const TEMAS = { mesa: [[220, 261.6, 293.7, 329.6, 392], .9], farol: [[196, 233.1, 261.6, 293.7, 349.2], 1.2], punho: [[110, 130.8, 146.8, 164.8, 196], .36], cozinha: [[261.6, 293.7, 329.6, 392, 440], .7] };
const MELODIA = [0, 2, 1, 3, 2, 4, 1, 2, 0, 3, 2, 1];
let batida = 0, proxima = 0;
setInterval(() => {
  if (mudo || document.hidden || !ac || ac.state !== 'running' || ac.currentTime < proxima) return;
  const [escala, passo] = TEMAS[S.fase === 'caso' ? S.atual : 'mesa'] || TEMAS.mesa;
  const f = escala[MELODIA[batida % MELODIA.length]];
  tom(f, passo * 1.8, { vol: .022 });
  if (batida % 4 === 0) tom(escala[0] / 2, passo * 3.5, { vol: .03 });
  batida++; proxima = ac.currentTime + passo;
}, 120);
const vibra = (p) => { try { navigator.vibrate?.(p); } catch { /* sem vibração */ } };

// ---------- Páginas e quadros. Toda página mede 320 x 560.
const PESO = { alto: 260, cheio: 180, meio: 195 };
const numPagina = (id) => Number(id.split('-')[0]);
const nomeCurto = (id) => `p.${numPagina(id)} · q.${id.split('-')[1]}`;
const paginas = (c) => [...new Set(Object.keys(c.quadros).map(numPagina))].sort((a, b) => a - b);
const idsDe = (c, p) => Object.keys(c.quadros).filter((id) => numPagina(id) === p);
function fiadas(c, p) {
  const f = [];
  for (const id of idsDe(c, p)) { const t = c.quadros[id].t || 'cheio', u = f.at(-1); if (t === 'meio' && u && u.t === 'meio' && u.ids.length === 1) u.ids.push(id); else f.push({ t, ids: [id] }); }
  const total = f.reduce((s, x) => s + PESO[x.t], 0);
  return f.map((x) => ({ ...x, h: PESO[x.t] / total * 560 }));
}
function dimDe(c, id) {
  const f = fiadas(c, numPagina(id)).find((x) => x.ids.includes(id));
  return [f.t === 'meio' ? 156 : 320, Math.round(f.h)];
}
const baloes = (fala) => fala.map(([quem, t, canto]) => `<span class="balao ${canto || 'te'}${quem === 'Narração' ? ' narra' : ''}">${esc(t)}</span>`).join('');
function quadro(c, id, edit = {}, { botao = false, marca = true, foco = false, classe = '' } = {}) {
  const q = c.quadros[id], dim = dimDe(c, id), d = M.desenho(c, id, edit, dim);
  const rotulo = `Página ${numPagina(id)}, quadro ${id.split('-')[1]}. ${q.alt || ''}. ${d.fala.map((f) => f[0] + ': ' + f[1]).join(' ')}`;
  const tag = botao ? 'button' : 'div', mexido = marca && (edit.estado || edit.fala !== undefined);
  return `<${tag} class="quadro ${dim[0] < 200 ? 'estreito' : 'largo'} ${classe}" style="--ar:${dim[0] / dim[1]}" ${botao ? `type="button" data-q="${id}"` : 'role="img"'} aria-label="${esc(rotulo)}">${d.svg}${baloes(d.fala)}${q.titulo ? `<span class="titulo">${esc(q.titulo)}<small>${esc(q.sub || '')}</small></span>` : ''}${q.casco ? `<span class="casco">${esc(q.casco)}</span>` : ''}${mexido ? '<svg class="risco" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M8 12C40 2 80 4 93 14C99 40 98 74 92 90C64 99 28 98 8 90C2 66 3 32 10 8"/></svg>' : ''}${foco ? '<span class="cantos"></span>' : ''}${marca && d.nota ? `<span class="postit">${esc(d.nota)}</span>` : ''}</${tag}>`;
}
function folha(c, p, edits, opc = {}) {
  return `<figure class="folha"><div class="pagina">${fiadas(c, p).map((f) => `<div class="fiada" style="flex-grow:${f.h.toFixed(1)}">${f.ids.map((id) => `<div class="vaga">${quadro(c, id, edits[id], { ...opc, classe: `na-pagina${opc.botao && !E().foco && id === idsDe(c, p)[0] ? ' chama' : ''}`, foco: opc.botao && E().foco === id })}</div>`).join('')}</div>`).join('')}</div></figure>`;
}
// No PC, página dupla: a ímpar fica à direita.
function visiveis() {
  const ps = paginas(C()), e = E(); e.pg = Math.max(0, Math.min(ps.length - 1, e.pg || 0));
  if (!largo.matches) return [ps[e.pg]];
  const i = e.pg - (e.pg % 2);
  return ps.slice(i, i + 2);
}
function livroHTML() {
  const e = E(), v = visiveis();
  return v.map((p) => folha(C(), p, e.edits, { botao: !e.resultado })).join('');
}
function atualizaLivro(virada, refeito) {
  const livro = $('#livro'); if (!livro) return;
  const v = visiveis(), ps = paginas(C());
  livro.style.setProperty('--n', v.length);
  livro.innerHTML = livroHTML();
  livro.classList.remove('vira-esq', 'vira-dir');
  if (virada) { void livro.offsetWidth; livro.classList.add(virada > 0 ? 'vira-dir' : 'vira-esq'); }
  if (refeito) $(`[data-q="${refeito}"]`, livro)?.classList.add('refeito');
  const r = $('#regua'); if (r) r.value = ps.indexOf(v[0]);
  const n = $('#pagnum'); if (n) n.textContent = `${v.join('–')} / ${ps.length}`;
  const ant = $('[data-a=ant]'), prox = $('[data-a=prox]');
  // Na primeira página não há para onde voltar: o botão some, em vez de ficar ali apagado.
  if (ant) ant.disabled = ant.hidden = v[0] === ps[0];
  if (prox) prox.disabled = prox.hidden = v.at(-1) === ps.at(-1);
  $('[data-a=publicar]')?.classList.toggle('fim', v.at(-1) === ps.at(-1));
  const meta = $('#meta');
  if (meta) { const k = Object.keys(E().edits).length; meta.textContent = `Ache ${C().erros.length} erros${k ? ` · ✎ ${k} mudado${k > 1 ? 's' : ''}` : ''}`; }
}
function virar(passo) {
  const e = E(), antes = visiveis()[0];
  e.pg = largo.matches ? e.pg - (e.pg % 2) + passo * 2 : e.pg + passo;
  if (visiveis()[0] === antes) return;
  S.virou = true; $('.avancar')?.classList.remove('chama-botao');
  som('folha'); salvar();
  // Como no mangá, avançar empurra a página para a direita.
  anima(passo > 0 ? 'pag-prox' : 'pag-ant', () => { atualizaLivro(); const area = $('.area'); if (area) area.scrollTop = 0; });
}

// ---------- Conversa. Um só nó, que vai para o lado (PC) ou para a gaveta (celular).
const chat = document.createElement('section');
chat.className = 'conversa';
chat.setAttribute('aria-label', 'Conversa');
let chatCaso = null, mostradas = 0, digitando = null;

function montaChat() {
  const c = C();
  chatCaso = S.atual; mostradas = 0; clearTimeout(digitando); digitando = null; calar();
  chat.innerHTML = `<div class="em-foco"><div class="foco-arte"></div><button type="button" class="redondo fechar" data-a="fechar" aria-label="Voltar ao mangá">✕</button></div>
    <header><span class="cara"></span><div><b>${esc(c.autor.nome)}</b><small>${c.autor.postura === 'receio' ? '😟 Está com um pé atrás' : c.autor.postura === 'confia' ? '😄 Confia em você' : esc(c.autor.papel || c.serie)}</small></div><span class="paciencia" role="img"></span></header>
    <ol class="fio" aria-live="polite"></ol>
    <footer><p class="pergunta"></p><div class="opcoes"></div><div class="rapidas"></div>
      <form id="anota"><input id="texto" autocomplete="off" maxlength="90" enterkeyhint="send" aria-label="Mensagem"><button class="forte" aria-label="Enviar">➤</button></form></footer>`;
}
function bolha(m, nova) {
  const c = C(), li = document.createElement('li');
  li.className = m.de + (nova ? ' nova' : '');
  if (m.quadro) li.innerHTML = m.de === 'eu' ? `<span class="ref">✎ ${nomeCurto(m.quadro)}</span>` : `<div class="anexo">${quadro(c, m.quadro, m.edit, { marca: false })}</div>`;
  else li.innerHTML = `<p>${esc(m.texto)}</p>`;
  return li;
}
const rolaFio = () => { const f = $('.fio', chat); f.scrollTop = f.scrollHeight; };
// O texto dela aparece aos poucos, com a boca mexendo. Um toque na conversa mostra tudo.
let falando = null;
function calar() {
  if (!falando) return;
  clearInterval(falando.t);
  for (const [p, texto] of falando.fila) p.textContent = texto;
  falando = null; delete $('.cara', chat)?.dataset.fala;
}
function dizer(novas) {
  calar();
  if (calmo.matches || !novas.length) return;
  // O que ainda não foi dito fica invisível, para o balão já nascer do tamanho certo.
  const pinta = (p, t, n) => { p.innerHTML = `${esc(t.slice(0, n))}<span class="por-dizer">${esc(t.slice(n))}</span>`; };
  const fila = novas.map((li) => { const p = $('p', li); return [p, p.textContent]; });
  fila.forEach(([p, t]) => pinta(p, t, 0));
  let i = 0, n = 0;
  falando = { fila, t: setInterval(() => {
    const [p, t] = fila[i];
    n += 1; pinta(p, t, n);
    const cara = $('.cara', chat), quem = t.slice(0, n).match(/(Rin|Saku):(?![\s\S]*(Rin|Saku):)/)?.[1];
    if (cara) cara.dataset.fala = (quem || '1').toLowerCase();
    if (n >= t.length) { n = 0; if (++i >= fila.length) calar(); }
  }, 24) };
}
// Coloca as mensagens que faltam. A resposta dela espera um instante, com "digitando…".
function revelar(depois) {
  const e = E(), fio = $('.fio', chat);
  clearTimeout(digitando); digitando = null; calar(); $('.digitando', fio)?.remove();
  while (mostradas < e.chat.length && e.chat[mostradas].de === 'eu') fio.append(bolha(e.chat[mostradas++], true));
  const fim = () => {
    digitando = null; $('.digitando', fio)?.remove();
    const dela = [];
    while (mostradas < e.chat.length) { const m = e.chat[mostradas++], li = bolha(m, true); fio.append(li); if (m.de === 'ela' && m.texto) dela.push(li); }
    chat.classList.remove('ocupado'); atualizaChat(); rolaFio(); dizer(dela); depois?.();
  };
  if (mostradas >= e.chat.length) return fim();
  chat.classList.add('ocupado');
  fio.insertAdjacentHTML('beforeend', '<li class="ela digitando" aria-label="digitando…"><p><i></i><i></i><i></i></p></li>');
  rolaFio(); digitando = setTimeout(fim, 650);
}
let assinatura = '';
function atualizaChat() {
  const c = C(), e = E(), qid = e.foco;
  const humor = e.chat.slice(0, mostradas).reverse().find((m) => m.de === 'ela' && m.humor)?.humor || 'neutro';
  const cara = $('.cara', chat);
  if (cara.dataset.h !== humor) {
    cara.dataset.h = humor;
    // A boca que mexe vai por cima do retrato e só aparece enquanto o autor fala.
    cara.innerHTML = c.autor.retrato(humor).replace(/<\/svg>$/, () => (c.bocas || []).map(([x, y, quem]) => `<ellipse class="labio${quem ? ' de-' + quem.toLowerCase() : ''}" cx="${x}" cy="${y}" rx="8" ry="7"/>`).join('') + '</svg>');
  }
  const p = $('.paciencia', chat);
  const max = e.max || M.PACIENCIA;
  p.innerHTML = Array.from({ length: max }, (_, i) => `<i class="${i < e.paciencia ? '' : 'gasta'}"></i>`).join('');
  p.setAttribute('aria-label', `Paciência: ${e.paciencia} de ${max}`);
  chat.classList.toggle('sem-foco', !qid);
  const sig = qid ? S.atual + qid + JSON.stringify(e.edits[qid] || {}) : '';
  if (sig !== assinatura || !$('.foco-arte', chat).firstChild === !!qid) {
    const trocou = assinatura.startsWith(S.atual + qid) && sig !== assinatura;
    assinatura = sig;
    $('.foco-arte', chat).innerHTML = qid ? quadro(c, qid, e.edits[qid], { classe: trocou ? 'refeito' : 'marcando', foco: true }) : '';
  }
  const ops = $('.opcoes', chat), rap = $('.rapidas', chat);
  $('.pergunta', chat).innerHTML = !qid ? '' : e.duvida ? 'Confirma?' : e.paciencia <= 0 ? 'O autor cansou. Publique quando quiser.' : M.opcoes(S, qid).length ? 'Algo errado neste quadro? Escolha a mudança:' : 'Este quadro não tem o que mudar. Volte e procure em outro.';
  if (e.duvida) {
    ops.innerHTML = `<div class="duvida"><button type="button" data-a="insistir" data-v="0">${e.duvida.pergunta ? 'Não, deixa' : 'Deixa como está'}</button><button type="button" class="vermelho" data-a="insistir" data-v="1">${e.duvida.pergunta ? 'Isso, faz' : 'Faz assim mesmo'}</button></div>`;
    rap.innerHTML = '';
  } else {
    const dim = qid && dimDe(c, qid);
    ops.innerHTML = qid ? M.opcoes(S, qid).map((o) => {
      const d = M.desenho(c, qid, o.edit, dim), mudaFala = o.edit.fala !== undefined;
      return `<button type="button" class="opcao" data-a="escolher" data-v="${o.i}"><span class="mini" style="--ar:${dim[0] / dim[1]}">${d.svg}${mudaFala ? `<span class="mini-fala">${d.fala.length ? esc(d.fala.at(-1)[1]) : '—'}</span>` : ''}</span><span class="rotulo">${esc(o.rotulo)}</span></button>`;
    }).join('') : '';
    rap.innerHTML = qid ? `<button type="button" data-a="porque">Por quê?</button><button type="button" class="certo" data-a="certo">✓ Está certo</button>${e.edits[qid] ? '<button type="button" data-a="desfazer">↺ Desfaz</button>' : ''}` : '';
  }
  $('[data-a=publicar]')?.classList.toggle('pronto', e.paciencia <= 0 && !e.duvida);
  $('#texto', chat).placeholder = qid ? 'Escreva…' : 'Toque num quadro';
}
function poeChat() {
  const lado = $('#lado');
  if (largo.matches && lado) lado.append(chat);
  else if (aberta) $('#gaveta').append(chat);
  else chat.remove();
  $('#gaveta').hidden = !(aberta && !largo.matches);
  if (chat.isConnected) rolaFio();
}
function preparaChat() {
  if (chatCaso !== S.atual || !chat.firstChild) {
    montaChat(); assinatura = '';
    const fio = $('.fio', chat);
    for (const m of E().chat) { fio.append(bolha(m)); mostradas++; }
  }
  atualizaChat();
}
// Toda ação da conversa passa por aqui: chama o motor, anima a resposta e redesenha o quadro.
function falar(fn, efeito = 'toque') {
  const e = E();
  if (digitando) revelar();
  const qid = e.foco, antes = JSON.stringify(e.edits), pac = e.paciencia;
  fn(); salvar(); som(efeito);
  revelar(() => {
    const mudouArte = antes !== JSON.stringify(e.edits);
    som(e.duvida ? 'alerta' : 'balao');
    if (e.duvida || e.paciencia < pac) vibra([20, 40, 20]);
    if (mudouArte) { som('lapis'); atualizaLivro(0, qid); }
  });
}

// ---------- Transições. A tela antiga sai e a nova entra; sem suporte, ou com "menos movimento", troca direto.
function anima(tipo, fn) {
  const raiz = document.documentElement;
  if (!document.startViewTransition || calmo.matches || document.hidden) return void fn();
  raiz.dataset.vt = tipo;
  const t = document.startViewTransition(fn);
  t.ready.catch(() => {});
  t.finished.finally(() => { if (raiz.dataset.vt === tipo) delete raiz.dataset.vt; });
}
const vai = (tipo = 'frente') => anima(tipo, () => { desenha(); window.scrollTo(0, 0); });

// ---------- Telas

// Logo: o lápis vermelho acabando de riscar o nome. Ponta na origem, corpo para a direita.
const LAPIS = '<g stroke="#1c2340" stroke-width="3" stroke-linejoin="round"><path d="M0 0L26-11V11Z" fill="#f0cfa0"/><path d="M0 0L10-4.2V4.2Z" fill="#e2402b"/><path d="M26-11H128V11H26Z" fill="#e2402b"/><path d="M26-3.6H128V3.6H26Z" fill="#f4705c" stroke="none"/><path d="M26 3.6H128V11H26Z" fill="#b92d1c" stroke="none"/><path d="M26-11H128V11H26Z" fill="none"/><path d="M128-11H142V11H128Z" fill="#c9c4b8"/><path d="M142-11H152Q158-11 158-5V5Q158 11 152 11H142Z" fill="#f2b8b5"/></g>';
const titulo = `<h1 aria-label="Red Pen"><svg viewBox="0 0 320 190" aria-hidden="true"><text x="160" y="70">RED</text><text x="160" y="140" class="v">PEN</text><path class="risca" pathLength="1" d="M40 170C90 156 150 160 205 162"/><g transform="translate(205 162) rotate(-9) scale(.68)">${LAPIS}</g></svg></h1>`;
const marca = `<b class="logo" aria-label="Red Pen"><svg viewBox="-4 -16 170 32" aria-hidden="true"><g transform="rotate(-38 80 0) scale(1)">${LAPIS}</g></svg><span>RED <i>PEN</i></span></b>`;
const TELAS = {
  capa: () => `<div class="capa">${titulo}
    <div class="vitrine">${M.lista().map((c, i, l) => `<div style="--k:${i};--t:${l.length}">${c.capa()}</div>`).join('')}</div>
    <p class="lema"><span>Leia.</span> <span>Toque.</span> <span>Publique.</span></p>
    <button type="button" class="forte grande" data-a="comecar">${Object.keys(S.casos).length ? 'Continuar' : 'Começar'}</button></div>`,
  mesa: () => {
    if (M.faliu(S)) { salvar(); return `<div class="fechou"><span class="carimbao">Faliu</span>${notaHTML(M.fechamento(S))}<h2>A revista foi à falência.</h2><p>Os leitores largaram. Pegue mais tropeços antes de publicar.</p><button type="button" class="forte grande" data-a="reiniciar">Recomeçar</button></div>`; }
    const l = M.lista().map((c) => M.caso(S, c.id)), tudo = M.fechada(S), ultima = S.edicao >= M.EDICOES;
    return `<div class="mesa-redacao"><div class="estoque"><h2>Edição ${S.edicao}</h2></div>${M.fechada(S) ? notaHTML(M.fechamento(S)) : ''}
    <div class="envelopes">${l.map((c) => { const r = S.casos[c.id]?.resultado; return `<button type="button" class="envelope${r ? ' lido' : ''}" data-a="caso" data-v="${c.id}" style="--a:${c.tema.papel};--b:${c.tema.destaque}">
      <span class="arte-capa">${c.capa()}<span class="foto">${c.autor.retrato(r ? (r.passo < 0 ? 'triste' : 'sorriso') : 'neutro')}</span></span>
      <span class="ficha"><b>${esc(c.serie)}</b><small>${esc(c.autor.nome)}</small><small>${esc(c.capitulo)}</small>${S.capa === c.id ? '<em class="na-capa">★ Capa</em>' : ''}${r ? `<em class="selo p${r.passo}">${esc(r.veredito)}</em>` : S.casos[c.id] ? '<em class="aberto">Aberto</em>' : ''}</span></button>`; }).join('')}</div>
    ${tudo && ultima ? '<button type="button" class="forte grande" data-a="temporada">Fechar a temporada ➜</button>' : ''}
    ${tudo && !ultima ? '<button type="button" class="forte grande" data-a="proxima">Próxima edição ➜</button>' : ''}</div>`;
  },
  temporada: () => {
    const nota = media() >= 7 ? ['A revista está salva', 1] : media() >= 5 ? ['A revista respira', 0] : ['Por um fio', -1];
    const linhas = M.lista().map((c) => {
      const h = S.historico.filter((x) => x.caso === c.id), saldo = h.reduce((n, x) => n + x.passo, 0);
      const fala = saldo > 0 ? 'Quero você no próximo arco.' : saldo < 0 ? 'Acho que vou procurar outra revista.' : 'Foi puxado. Mas a gente fecha.';
      return `<li><span class="quem">${c.autor.retrato(saldo > 0 ? 'sorriso' : saldo < 0 ? 'triste' : 'neutro')}</span><div><b>${esc(c.serie)}</b><p>“${fala}”</p><span class="selos">${h.map((x) => `<em class="selo p${x.passo}">${x.edicao}${x.capa ? ' ★' : ''}</em>`).join('')}</span></div></li>`;
    }).join('');
    return `<div class="temporada"><span class="carimbao p${nota[1]}">${nota[0]}</span><p class="notas">${Object.entries(S.notas || {}).map(([e, n]) => `<span>Edição ${e}: <b>${numero(n.valor)}</b> de 10</span>`).join('')}</p><ul>${linhas}</ul><button type="button" class="forte grande" data-a="reiniciar">Nova temporada</button></div>`;
  },
  caso: () => {
    const e = E(), c = C();
    if (e.resultado && !e.relendo) return banca();
    const n = paginas(c).length;
    return `<div class="leitura"><div class="mangá"><div class="area"><div class="livro" id="livro"></div></div>
      <nav class="barra" aria-label="Páginas">
        <button type="button" class="avancar${S.virou ? '' : ' chama-botao'}" data-a="prox" aria-label="Próxima página">◀ Próxima</button>
        <label class="trilho"><input id="regua" type="range" min="0" max="${n - 1}" dir="rtl" aria-label="Página"><output id="pagnum"></output></label>
        <button type="button" class="redondo" data-a="ant" aria-label="Página anterior">▶</button>
        ${e.resultado ? '<button type="button" class="forte" data-a="banca">Voltar</button>' : '<button type="button" class="pista" data-a="pista" aria-label="Pista: mostra um quadro com problema, custa 0,3 da nota">🔍</button><button type="button" class="forte publicar" data-a="publicar">Publicar</button>'}
      </nav></div>${largo.matches && !e.resultado ? '<aside id="lado"></aside>' : ''}</div>`;
  }
};
// Depois de publicar: o que os leitores postam. Rede inventada, no jeito de um mural claro.
const LEITORES = { Kenta: ['@kenta_le_tudo', '#3f7f74'], Kiyo: ['@kiyo.manga', '#7b5ea7'], Mei: ['@meizinha', '#d9668b'], 'Sr. Ueda': ['@ueda1952', '#8a6a52'], 'Dona Fumi': ['@fumi_avo', '#c47a2c'], Haru: ['@haru_haru', '#2f6db5'], Nina: ['@nina_capista', '#a5455a'] };
const PAPO = {
  1: [['Haru', 'Acabou de sair e já reli duas vezes. Que capítulo.'], ['Nina', 'Comprei a última da banca. Desculpa aí.']],
  0: [['Haru', 'Capítulo ok. Espero mais do próximo.'], ['Nina', 'Li no ônibus. Deu pro gasto.']],
  '-1': [['Haru', 'Gente... alguém revisou isso antes de imprimir?'], ['Nina', 'Deixei na banca. Semana que vem eu vejo.']]
};
const DO_AUTOR = { 1: 'Obrigado por lerem. E obrigado a quem revisou. 🙏', 0: 'Obrigado por lerem. Dá para fazer melhor.', '-1': 'Vi os comentários. Preciso conversar com a redação...' };
const icone = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICONES = ['M4 5h16v11H9l-5 4z', 'M7 7h11v8M7 17h-1V9M15 4l3 3-3 3M9 14l-3 3 3 3', 'M12 20S4 15 4 9.5A4 4 0 0 1 12 7a4 4 0 0 1 8 2.5C20 15 12 20 12 20z'];
function postHTML({ nome, arroba, avatar, texto, imagem, autor }, i) {
  const n = [...texto].reduce((a, l) => (a * 31 + l.charCodeAt(0)) % 997, 7);
  return `<article class="post${autor ? ' do-autor' : ''}" style="--i:${i}">${avatar}<div><p class="quem-postou"><b>${esc(nome)}</b><span>${esc(arroba)} · ${i + 1} min</span></p><p class="texto">${esc(texto)}</p>${imagem || ''}<p class="acoes" aria-hidden="true">${[n % 23, n % 61, n % 340].map((v, k) => `<span>${icone(ICONES[k])}${v}</span>`).join('')}</p></div></article>`;
}
function banca() {
  const c = C(), e = E(), r = e.resultado;
  const leitor = (nome) => { const [arroba, cor] = LEITORES[nome] || ['@leitor', '#536471']; return { nome, arroba, avatar: `<span class="avatar" style="background:${cor}">${esc(nome.replace(/^(Sr\.|Sra\.|Dona|Seu)\s+/, '')[0])}</span>` }; };
  const dosLeitores = r.cartas.map((k) => ({ ...leitor(k.leitor), texto: k.texto.replace(/^["“]+(.*)["”]+$/, '$1'), imagem: `<div class="post-arte">${quadro(c, k.quadro, e.edits[k.quadro], { marca: false })}</div>` }));
  const papo = PAPO[r.passo].map(([nome, texto]) => ({ ...leitor(nome), texto: `${texto} ${c.tag}` }));
  const posts = [papo[0], ...dosLeitores, papo[1], { nome: c.autor.nome, arroba: c.arroba, autor: true, avatar: `<span class="avatar">${c.autor.retrato(r.passo > 0 ? 'sorriso' : r.passo < 0 ? 'triste' : 'neutro')}</span>`, texto: DO_AUTOR[r.passo] }];
  return `<div class="banca final"><div class="mural">
    <header class="mural-topo"><div><b>Mural</b><span>Falando sobre ${esc(c.tag)}</span></div><span class="carimbao p${r.passo}">${esc(r.veredito)}</span></header>
    ${S.edicao < M.EDICOES ? ecoHTML('No próximo capítulo', M.ecos(c, r.memoria)) : ''}
    ${posts.map(postHTML).join('')}</div>
    <div class="botoes"><button type="button" data-a="reler">Ver impresso</button><button type="button" class="forte grande" data-a="mesa">Mesa</button></div></div>`;
}

const media = () => { const n = Object.values(S.notas || {}); return n.length ? n.reduce((a, x) => a + x.valor, 0) / n.length : 0; };
const numero = (v) => v.toFixed(1).replace('.', ',');
const sinal = (v) => (v > 0 ? '+' : v < 0 ? '−' : '±') + numero(Math.abs(v));
// Boletim da edição: a nota, para onde a revista vai e de onde o número saiu.
function notaHTML(n) {
  const [frase, tom] = n.valor >= 8 ? ['A revista decolou', 1] : n.valor >= 6 ? ['Indo bem', 1] : n.valor >= 4 ? ['Balançando', 0] : n.valor >= 3 ? ['Indo mal', -1] : ['Ninguém comprou', -1];
  const rumo = n.anterior === undefined ? '' : n.valor > n.anterior ? '<i class="sobe">▲</i>' : n.valor < n.anterior ? '<i class="desce">▼</i>' : '';
  const linha = (rotulo, v) => `<li><span>${rotulo}</span><b>${v}</b></li>`;
  const erros = n.erros ?? 1 + 8 * n.pegos / n.total;
  return `<section class="boletim t${tom}" aria-label="Nota da edição"><p class="titulinho">Nota da edição</p><p class="valor"><b>${numero(n.valor)}</b><span>de 10</span>${rumo}</p><div class="regua-nota" aria-hidden="true"><i style="width:${n.valor * 10}%"></i></div><h3>${frase}</h3><ul>${linha(`Tropeços pegos: ${n.pegos} de ${n.total}`, numero(erros))}${n.extra ? linha('Seus acréscimos', sinal(n.extra)) : ''}${n.ruins ? linha('Mexidas ruins', sinal(n.ruins)) : ''}${n.dicas ? linha('Pistas usadas', sinal(n.dicas)) : ''}${linha('Humor da banca', sinal(n.sorte))}</ul></section>`;
}
const ecoHTML = (titulo, linhas) => linhas.length ? `<div class="eco"><h3>↪ ${titulo}</h3><ul>${linhas.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>` : '';
const botaoSom = () => `<button type="button" class="redondo" data-a="mudo" aria-pressed="${mudo}" aria-label="${mudo ? 'Ligar o som' : 'Desligar o som'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/>${mudo ? '<path d="M15 9l6 6M21 9l-6 6"/>' : '<path d="M15 9q3 3 0 6M18 6q5 6 0 12"/>'}</svg></button>`;
function tema() {
  const t = S.fase === 'caso' ? C().tema : null, st = document.body.style;
  if (t) { st.setProperty('--a', t.papel); st.setProperty('--b', t.destaque); } else { st.removeProperty('--a'); st.removeProperty('--b'); }
}
function desenha() {
  if (S.fase === 'caso' && !casos[S.atual]) S.fase = 'mesa';
  tema();
  document.body.dataset.fase = S.fase === 'caso' && E().resultado && !E().relendo ? 'banca' : S.fase;
  const topo = $('#topo');
  topo.hidden = S.fase === 'capa';
  topo.innerHTML = `${S.fase === 'caso' ? '<button type="button" class="redondo" data-a="voltar" aria-label="Voltar à mesa">‹</button>' : ''}${S.fase === 'caso' ? `<b class="marca">${esc(C().serie)}${E().resultado ? '' : '<small id="meta"></small>'}</b>` : marca}${botaoSom()}`;
  if (chat.isConnected) chat.remove();
  $('#tela').innerHTML = TELAS[S.fase]();
  if (S.fase === 'caso' && $('#livro')) {
    atualizaLivro();
    if (!E().resultado) { preparaChat(); poeChat(); } else $('#gaveta').hidden = true;
  } else $('#gaveta').hidden = true;
  desenhaModal();
  salvar();
}
function desenhaModal() {
  const m = $('#modal');
  m.hidden = !modal;
  m.innerHTML = modal === 'capa' ? `<div class="caixa" role="dialog" aria-modal="true" aria-label="Capa"><h2>Qual vai na capa?</h2><p>Os tropeços dele contam em dobro na nota.</p><div class="capas">${M.lista().map((x) => M.caso(S, x.id)).map((c) => `<button type="button" data-a="capa" data-v="${c.id}">${c.capa()}<span>${esc(c.serie)}</span></button>`).join('')}</div><div class="botoes"><button type="button" data-a="voltar">Ainda não</button></div></div>`
    : modal === 'publicar' ? `<div class="caixa" role="dialog" aria-modal="true" aria-label="Publicar"><div class="na-banca">${C().capa()}</div><h2>Mandar pra gráfica?</h2><p>Depois não muda mais.</p><div class="botoes"><button type="button" data-a="voltar">Ainda não</button><button type="button" class="vermelho grande" data-a="carimbar">Carimbar</button></div></div>`
    : modal === 'eco' ? `<div class="caixa" role="dialog" aria-modal="true" aria-label="Anteriormente"><h2>Anteriormente...</h2><div class="antes">${(S.antes?.[S.atual] || []).map((d) => `<figure><span class="impresso">${d.svg}</span><figcaption>${d.fala.length ? esc(d.fala.at(-1)[1]) : ''}</figcaption></figure>`).join('')}</div>${ecoHTML('Por causa de você', S.ecos?.[S.atual] || [])}<div class="botoes"><button type="button" class="forte" data-a="voltar">Ler o capítulo</button></div></div>`
    : modal === 'missao' ? `<div class="caixa" role="dialog" aria-modal="true" aria-label="Como jogar"><h2>Você é o editor</h2><p>Este capítulo tem <b>${C().erros.length} erros</b>. Ache antes de imprimir.</p><ol class="passos"><li><i class="vira">◀</i><span><b>Leia</b> virando para a esquerda, como num mangá.</span></li><li><i>✎</i><span><b>Toque</b> no quadro errado e peça o conserto.</span></li><li><i>✓</i><span><b>Publique</b> e veja o que os leitores acham.</span></li></ol><div class="botoes"><button type="button" class="forte grande" data-a="voltar">Ler</button></div></div>`
    : modal === 'carimbo' ? '<span class="carimbao bate">Publicado</span>' : '';
}

// ---------- Navegação. O "voltar" do Android desce um nível por vez.
const nivel = () => S.fase === 'capa' ? 0 : S.fase === 'mesa' ? 1 : S.fase === 'temporada' ? 2 : (modal || (aberta && !largo.matches) || E().relendo) ? 3 : 2;
const marcaHistorico = () => { try { const n = nivel(); for (let i = (history.state?.n || 0) + 1; i <= n; i++) history.pushState({ n: i }, ''); } catch { /* histórico bloqueado */ } };
function subir() {
  if (modal === 'carimbo') return;
  if (modal) { modal = null; return anima('modal', desenhaModal); }
  if (S.fase === 'caso' && aberta && !largo.matches) { aberta = false; return anima('gaveta', () => { poeChat(); atualizaLivro(); }); }
  if (S.fase === 'caso' && E().relendo) { E().relendo = false; return vai('tras'); }
  if (S.fase === 'caso') { aberta = false; S.fase = 'mesa'; return vai('tras'); }
  if (S.fase === 'temporada') { S.fase = 'mesa'; return vai('tras'); }
  if (S.fase === 'mesa') { S.fase = 'capa'; vai('tras'); }
}
const voltar = () => { if ((history.state?.n || 0) > 0 && history.state.n >= nivel()) history.back(); else subir(); };
addEventListener('popstate', (ev) => {
  const alvo = ev.state?.n || 0;
  for (let i = 0; i < 4 && nivel() > alvo; i++) subir();
});

const ACOES = {
  comecar: () => { S.fase = 'mesa'; som('folha'); vai(); },
  caso: (id) => {
    const novo = !S.casos[id];
    M.abrirCaso(S, id); S.fase = 'caso'; E().relendo = false; aberta = false; som('folha');
    modal = !S.aprendeu ? 'missao' : novo && (S.antes?.[id] || S.ecos?.[id]?.length) ? 'eco' : null; S.aprendeu = true; vai();
  },
  mesa: () => voltar(),
  voltar,
  fechar: () => { som('folha'); voltar(); },
  // No celular volta para a página; no PC a conversa fica ao lado e o autor responde.
  certo: () => { if (largo.matches) return falar(() => M.gostei(S)); som('folha'); voltar(); },
  prox: () => virar(1), ant: () => virar(-1),
  escolher: (i) => falar(() => M.escolher(S, Number(i)), 'lapis'),
  insistir: (v) => falar(() => M.insistir(S, v === '1')),
  porque: () => falar(() => M.porque(S)), gostei: () => falar(() => M.gostei(S)), desfazer: () => falar(() => M.desfazer(S), 'folha'),
  capa: (id) => { M.escolherCapa(S, id); modal = 'publicar'; som('carimbo'); salvar(); anima('modal', desenhaModal); },
  pista: () => {
    const p = M.pista(S); if (!p) return; salvar();
    if (!p.quadro) { som('bom'); const b = $('[data-a=pista]'); b.textContent = '✓ Tudo certo'; return; }
    const e = E(), alvo = numPagina(p.quadro), i = paginas(C()).indexOf(alvo);
    const marca = () => { const q = $(`#livro [data-q="${p.quadro}"]`); q?.classList.add('suspeito'); };
    if (visiveis().includes(alvo)) { som('lapis'); return marca(); }
    som('folha'); anima(i > e.pg ? 'pag-prox' : 'pag-ant', () => { e.pg = i; atualizaLivro(); marca(); });
  },
  publicar: () => { modal = !S.capa && M.podeCapa(S) ? 'capa' : 'publicar'; som('folha'); anima('modal', desenhaModal); },
  carimbar: () => {
    const r = M.publicar(S); salvar();
    modal = 'carimbo'; aberta = false; anima('modal', desenhaModal); som('carimbo'); vibra(70);
    setTimeout(() => {
      modal = null; vai();
      // O histórico acima da banca (a confirmação) é descartado.
      if ((history.state?.n || 0) > 2) history.back();
      som(r.passo < 0 ? 'ruim' : 'bom');
    }, calmo.matches ? 200 : 750);
  },
  reler: () => { E().relendo = true; E().pg = 0; som('folha'); vai(); },
  banca: () => voltar(),
  temporada: () => { S.fase = 'temporada'; som(media() >= 5 ? 'bom' : 'ruim'); vai(); },
  proxima: () => { if (M.proximaEdicao(S)) { chatCaso = null; aberta = false; som('carimbo'); vai(); } },
  reiniciar: () => { S = M.novo(); S.fase = 'mesa'; chatCaso = null; aberta = false; som('folha'); vai(); },
  mudo: () => { mudo = !mudo; guarda.por(CHAVE + '-mudo', mudo ? '1' : '0'); const b = $('[data-a=mudo]'); b.outerHTML = botaoSom(); som('balao'); }
};

document.addEventListener('click', (ev) => {
  if (ev.target.closest('.fio')) calar();
  const q = ev.target.closest('[data-q]');
  if (q) {
    const id = q.dataset.q;
    if (digitando) revelar();
    aberta = true; som('lapis'); vibra(15);
    const abre = () => { preparaChat(); poeChat(); M.abrirQuadro(S, id); atualizaLivro(); atualizaChat(); revelar(); salvar(); };
    // No celular a conversa sobe; no PC ela já está ao lado.
    if (largo.matches || !$('#gaveta').hidden) abre(); else anima('gaveta', abre);
    marcaHistorico();
    return;
  }
  const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return;
  ev.preventDefault();
  ACOES[b.dataset.a](b.dataset.v);
  marcaHistorico();
});
document.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const c = $('#texto', chat), t = c.value; if (!t.trim()) return;
  c.value = ''; falar(() => M.enviar(S, t));
  if (matchMedia('(hover: hover)').matches) c.focus({ preventScroll: true });
});
document.addEventListener('input', (ev) => {
  if (ev.target.id !== 'regua') return;
  const e = E(), antes = visiveis()[0], v = Number(ev.target.value);
  e.pg = v;
  if (visiveis()[0] !== antes) { som('toque'); atualizaLivro(); salvar(); }
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && (modal || aberta || S.fase === 'caso')) return voltar();
  if (ev.target.tagName === 'INPUT' || modal || S.fase !== 'caso' || !$('#livro')) return;
  if (ev.key === 'ArrowLeft') virar(1); else if (ev.key === 'ArrowRight') virar(-1);
});
// Arrastar o dedo vira a página; como no mangá, para a direita avança.
let dedo = null;
document.addEventListener('touchstart', (ev) => { dedo = ev.target.closest('.area') ? [ev.touches[0].clientX, ev.touches[0].clientY] : null; }, { passive: true });
document.addEventListener('touchend', (ev) => {
  if (!dedo) return;
  const dx = ev.changedTouches[0].clientX - dedo[0], dy = ev.changedTouches[0].clientY - dedo[1]; dedo = null;
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  // Na primeira página, quem arrasta "do jeito ocidental" também avança.
  ev.preventDefault(); virar(dx > 0 || visiveis()[0] === paginas(C())[0] ? 1 : -1);
});
largo.addEventListener('change', () => { modal = null; desenha(); });

document.body.insertAdjacentHTML('afterbegin', arte.DEFS);
function retomar(d) {
  if (!d) { try { d = JSON.parse(guarda.ler(CHAVE)); } catch { d = null; } }
  if (d && d.v === 6 && d.casos) {
    const novo = M.novo();
    S = { ...novo, ...d };
    for (const id in S.casos) if (!casos[id]) delete S.casos[id];
    if (S.fase === 'caso' && !S.casos[S.atual]) S.fase = 'mesa';
  }
  desenha();
  // Depois de recarregar, o histórico pode estar mais fundo que a tela.
  const sobra = (history.state?.n || 0) - nivel();
  if (sobra > 0) history.go(-sobra); else marcaHistorico();
}
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(retomar) : retomar(window.claude?.hot?.data);
})();
