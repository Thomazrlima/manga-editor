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
let ac = null;
function audio() {
  if (mudo) return null;
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
  try { ac = ac || new A(); if (ac.state === 'suspended') ac.resume(); } catch { return null; }
  return ac;
}
function tom(f, dur, { de = 0, tipo = 'sine', vol = .12, fim = f } = {}) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + de, o = a.createOscillator(), g = a.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(fim, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur);
}
function chiado(f, dur, { de = 0, vol = .18, fim = f, q = 1 } = {}) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + de, n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = a.createBufferSource(), flt = a.createBiquadFilter(), g = a.createGain();
  s.buffer = buf; flt.type = 'bandpass'; flt.Q.value = q; flt.frequency.setValueAtTime(f, t); flt.frequency.exponentialRampToValueAtTime(fim, t + dur);
  g.gain.value = vol; s.connect(flt).connect(g).connect(a.destination); s.start(t);
}
const SONS = {
  toque: () => tom(420, .06, { tipo: 'triangle', vol: .08 }),
  folha: () => chiado(900, .2, { fim: 3200, q: .7 }),
  lapis: () => { chiado(2600, .09, { q: 3 }); chiado(1900, .16, { de: .1, q: 3, fim: 3400 }); },
  balao: () => tom(520, .09, { fim: 880 }),
  alerta: () => { tom(300, .12, { tipo: 'square', vol: .05 }); tom(230, .18, { de: .13, tipo: 'square', vol: .05 }); },
  carimbo: () => { tom(150, .22, { fim: 45, vol: .4 }); chiado(500, .12, { vol: .3 }); },
  bom: () => [523, 659, 784, 1047].forEach((f, i) => tom(f, .22, { de: i * .09, tipo: 'triangle' })),
  ruim: () => [392, 330, 262].forEach((f, i) => tom(f, .26, { de: i * .13, tipo: 'triangle' }))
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
  tom(f, passo * 1.8, { vol: .022, tipo: 'triangle' });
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
  if (ant) ant.disabled = v[0] === ps[0];
  if (prox) prox.disabled = v.at(-1) === ps.at(-1);
}
function virar(passo) {
  const e = E(), antes = visiveis()[0];
  e.pg = largo.matches ? e.pg - (e.pg % 2) + passo * 2 : e.pg + passo;
  if (visiveis()[0] === antes) return;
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
  chatCaso = S.atual; mostradas = 0; clearTimeout(digitando); digitando = null;
  chat.innerHTML = `<div class="em-foco"><div class="foco-arte"></div><button type="button" class="redondo fechar" data-a="fechar" aria-label="Voltar ao mangá">✕</button></div>
    <header><span class="cara"></span><div><b>${esc(c.autor.nome)}</b><small>${esc(c.autor.papel || c.serie)}</small></div><span class="paciencia" role="img"></span></header>
    <ol class="fio" aria-live="polite"></ol>
    <footer><div class="opcoes"></div><div class="rapidas"></div>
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
// Coloca as mensagens que faltam. A resposta dela espera um instante, com "digitando…".
function revelar(depois) {
  const e = E(), fio = $('.fio', chat);
  clearTimeout(digitando); digitando = null; $('.digitando', fio)?.remove();
  while (mostradas < e.chat.length && e.chat[mostradas].de === 'eu') fio.append(bolha(e.chat[mostradas++], true));
  const fim = () => {
    digitando = null; $('.digitando', fio)?.remove();
    while (mostradas < e.chat.length) fio.append(bolha(e.chat[mostradas++], true));
    chat.classList.remove('ocupado'); atualizaChat(); rolaFio(); depois?.();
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
  if (cara.dataset.h !== humor) { cara.dataset.h = humor; cara.innerHTML = c.autor.retrato(humor); }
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
  if (e.duvida) {
    ops.innerHTML = '<div class="duvida"><button type="button" data-a="insistir" data-v="0">Deixa como está</button><button type="button" class="vermelho" data-a="insistir" data-v="1">Faz assim mesmo</button></div>';
    rap.innerHTML = '';
  } else {
    const dim = qid && dimDe(c, qid);
    ops.innerHTML = qid ? M.opcoes(S, qid).map((o) => {
      const d = M.desenho(c, qid, o.edit, dim), mudaFala = o.edit.fala !== undefined;
      return `<button type="button" class="opcao" data-a="escolher" data-v="${o.i}"><span class="mini" style="--ar:${dim[0] / dim[1]}">${d.svg}${mudaFala ? `<span class="mini-fala">${d.fala.length ? esc(d.fala.at(-1)[1]) : '—'}</span>` : ''}</span><span class="rotulo">${esc(o.rotulo)}</span></button>`;
    }).join('') : '';
    rap.innerHTML = qid ? `<button type="button" data-a="porque">Por quê?</button><button type="button" data-a="gostei">Gostei</button>${e.edits[qid] ? '<button type="button" data-a="desfazer">↺ Desfaz</button>' : ''}` : '';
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
const pilhaHTML = (n, extra = '') => `<div class="pilha ${extra}" role="img" aria-label="Exemplares: ${n} de 5">${[4, 3, 2, 1, 0].map((i) => `<i class="${i < n ? 'tem' : ''}" style="--n:${i}"></i>`).join('')}</div>`;
const titulo = '<h1><span>RED</span><span class="circulado">PEN<svg viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M36 22C110 2 230 6 270 30C304 56 292 104 236 114C160 130 62 126 26 104C-6 82 4 34 46 18C110 6 220 10 292 30"/></svg></span></h1>';
// A marca do topo é a mesma da capa em miniatura: o PEN circulado à caneta.
const marca = '<b class="logo" aria-label="Red Pen">RED <span>PEN<svg viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true"><path d="M20 9C48 1 96 3 111 15C124 28 103 43 66 45C32 48 5 40 7 27C9 14 34 6 70 5C88 5 101 8 110 11"/></svg></span></b>';
const TELAS = {
  capa: () => `<div class="capa">${titulo}
    <div class="vitrine">${M.lista().map((c, i, l) => `<div style="--k:${i};--t:${l.length}">${c.capa()}</div>`).join('')}</div>
    <p class="lema"><span>Leia.</span> <span>Toque.</span> <span>Publique.</span></p>
    <button type="button" class="forte grande" data-a="comecar">${Object.keys(S.casos).length ? 'Continuar' : 'Começar'}</button></div>`,
  mesa: () => {
    if (M.faliu(S)) { salvar(); return `<div class="fechou"><span class="carimbao">Faliu</span>${notaHTML(M.fechamento(S))}<h2>A revista foi à falência.</h2><p>Os leitores largaram. Pegue mais tropeços antes de publicar.</p><button type="button" class="forte grande" data-a="reiniciar">Recomeçar</button></div>`; }
    const l = M.lista().map((c) => M.caso(S, c.id)), tudo = M.fechada(S), ultima = S.edicao >= M.EDICOES;
    return `<div class="mesa-redacao"><div class="estoque">${pilhaHTML(S.pilha)}<h2>Edição ${S.edicao}</h2></div>${M.fechada(S) ? notaHTML(M.fechamento(S)) : ''}${S.pilha <= 1 ? '<p class="por-um-fio">A revista está por um fio.</p>' : ''}
    <div class="envelopes">${l.map((c) => { const r = S.casos[c.id]?.resultado; return `<button type="button" class="envelope${r ? ' lido' : ''}" data-a="caso" data-v="${c.id}" style="--a:${c.tema.papel};--b:${c.tema.destaque}">
      <span class="arte-capa">${c.capa()}<span class="foto">${c.autor.retrato(r ? (r.passo < 0 ? 'triste' : 'sorriso') : 'neutro')}</span></span>
      <span class="ficha"><b>${esc(c.serie)}</b><small>${esc(c.autor.nome)}</small><small>${esc(c.capitulo)}</small>${S.capa === c.id ? '<em class="na-capa">★ Capa</em>' : ''}${r ? `<em class="selo p${r.passo}">${esc(r.veredito)}</em>` : S.casos[c.id] ? '<em class="aberto">Aberto</em>' : ''}</span></button>`; }).join('')}</div>
    ${tudo && ultima ? '<button type="button" class="forte grande" data-a="temporada">Fechar a temporada ➜</button>' : ''}
    ${tudo && !ultima ? '<button type="button" class="forte grande" data-a="proxima">Próxima edição ➜</button>' : ''}</div>`;
  },
  temporada: () => {
    const nota = S.pilha >= 5 ? ['A revista está salva', 1] : S.pilha >= 3 ? ['A revista respira', 0] : ['Por um fio', -1];
    const linhas = M.lista().map((c) => {
      const h = S.historico.filter((x) => x.caso === c.id), saldo = h.reduce((n, x) => n + x.passo, 0);
      const fala = saldo > 0 ? 'Quero você no próximo arco.' : saldo < 0 ? 'Acho que vou procurar outra revista.' : 'Foi puxado. Mas a gente fecha.';
      return `<li><span class="quem">${c.autor.retrato(saldo > 0 ? 'sorriso' : saldo < 0 ? 'triste' : 'neutro')}</span><div><b>${esc(c.serie)}</b><p>“${fala}”</p><span class="selos">${h.map((x) => `<em class="selo p${x.passo}">${x.edicao}${x.capa ? ' ★' : ''}</em>`).join('')}</span></div></li>`;
    }).join('');
    return `<div class="temporada"><span class="carimbao p${nota[1]}">${nota[0]}</span>${pilhaHTML(S.pilha, 'grande')}<p class="notas">${Object.entries(S.notas || {}).map(([e, n]) => `<span>Edição ${e}: <b>${numero(n.valor)}</b></span>`).join('')}</p><ul>${linhas}</ul><button type="button" class="forte grande" data-a="reiniciar">Nova temporada</button></div>`;
  },
  caso: () => {
    const e = E(), c = C();
    if (e.resultado && !e.relendo) return banca();
    const n = paginas(c).length;
    return `<div class="leitura"><div class="mangá"><div class="area"><div class="livro" id="livro"></div></div>
      <nav class="barra" aria-label="Páginas">
        <button type="button" class="redondo" data-a="prox" aria-label="Próxima página">◀</button>
        <label class="trilho"><input id="regua" type="range" min="0" max="${n - 1}" dir="rtl" aria-label="Página"><output id="pagnum"></output></label>
        <button type="button" class="redondo" data-a="ant" aria-label="Página anterior">▶</button>
        ${e.resultado ? '<button type="button" class="forte" data-a="banca">Voltar</button>' : '<button type="button" class="forte publicar" data-a="publicar">Publicar</button>'}
      </nav></div>${largo.matches && !e.resultado ? '<aside id="lado"></aside>' : ''}</div>`;
  }
};
// A banca: uma reação por tela, e o veredito no fim.
function banca() {
  const c = C(), e = E(), r = e.resultado, i = Math.min(e.visto || 0, r.cartas.length);
  const pontos = `<div class="contas" aria-hidden="true">${r.cartas.concat(0).map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>`;
  if (i < r.cartas.length) {
    const k = r.cartas[i];
    return `<div class="banca">${pontos}<article class="carta ${k.tipo}" data-a="carta">
      <div class="carta-arte">${quadro(c, k.quadro, e.edits[k.quadro], { marca: false })}</div>
      <blockquote>${esc(k.texto.replace(/^["“]+(.*)["”]+$/, '$1'))}</blockquote>
      <p class="leitor"><span>${esc(k.leitor.replace(/^(Sr\.|Sra\.|Dona|Seu)\s+/, '')[0])}</span><b>${esc(k.leitor)}</b></p></article>
      <div class="botoes"><button type="button" data-a="veredito">Pular</button><button type="button" class="forte grande" data-a="carta">Próximo</button></div></div>`;
  }
  const passaram = r.restantes + r.estragos;
  return `<div class="banca final">${pontos}<div class="resultado">
    <span class="carimbao p${r.passo}">${esc(r.veredito)}</span>
    <div class="na-banca">${c.capa()}</div>
    ${pilhaHTML(r.pilha, 'grande' + (r.passo > 0 ? ' subiu' : r.passo < 0 ? ' caiu' : ''))}
    ${r.capa && r.passo ? '<p class="dobro">★ Capa: conta em dobro</p>' : r.capa ? '<p class="dobro">★ Capa</p>' : ''}<p><b>${passaram ? `${passaram} ${passaram > 1 ? 'tropeços passaram' : 'tropeço passou'}` : 'Edição limpa'}</b></p></div>
    <div class="botoes"><button type="button" data-a="reler">Ver impresso</button><button type="button" class="forte grande" data-a="mesa">Mesa</button></div></div>`;
}

const numero = (v) => v.toFixed(1).replace('.', ',');
const sinal = (v) => (v > 0 ? '+' : v < 0 ? '−' : '±') + numero(Math.abs(v));
// Boletim da edição: a nota, para onde a revista vai e de onde o número saiu.
function notaHTML(n) {
  const [frase, tom] = n.valor >= 8 ? ['A revista decolou', 1] : n.valor >= 6 ? ['Indo bem', 1] : n.valor >= 4 ? ['Balançando', 0] : n.valor >= 3 ? ['Indo mal', -1] : ['Ninguém comprou', -1];
  const rumo = n.anterior === undefined ? '' : n.valor > n.anterior ? '<i class="sobe">▲</i>' : n.valor < n.anterior ? '<i class="desce">▼</i>' : '';
  const linha = (rotulo, v) => `<li><span>${rotulo}</span><b>${v}</b></li>`;
  return `<section class="boletim t${tom}" aria-label="Nota da edição"><p class="valor"><b>${numero(n.valor)}</b>${rumo}</p><h3>${frase}</h3><ul>${linha('Tropeços pegos', `${n.pegos} de ${n.total}`)}${n.extra ? linha('Seus acréscimos', sinal(n.extra)) : ''}${n.ruins ? linha('Mexidas ruins', sinal(n.ruins)) : ''}${linha('Humor da banca', sinal(n.sorte))}</ul></section>`;
}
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
  topo.innerHTML = `${S.fase === 'caso' ? '<button type="button" class="redondo" data-a="voltar" aria-label="Voltar à mesa">‹</button>' : ''}${S.fase === 'caso' ? `<b class="marca">${esc(C().serie)}</b>` : marca}${botaoSom()}`;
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
  m.innerHTML = modal === 'capa' ? `<div class="caixa" role="dialog" aria-modal="true" aria-label="Capa"><h2>Qual vai na capa?</h2><p>Vende em dobro. Ou encalha em dobro.</p><div class="capas">${M.lista().map((x) => M.caso(S, x.id)).map((c) => `<button type="button" data-a="capa" data-v="${c.id}">${c.capa()}<span>${esc(c.serie)}</span></button>`).join('')}</div><div class="botoes"><button type="button" data-a="voltar">Ainda não</button></div></div>`
    : modal === 'publicar' ? `<div class="caixa" role="dialog" aria-modal="true" aria-label="Publicar"><div class="na-banca">${C().capa()}</div><h2>Mandar pra gráfica?</h2><p>Depois não muda mais.</p><div class="botoes"><button type="button" data-a="voltar">Ainda não</button><button type="button" class="vermelho grande" data-a="carimbar">Carimbar</button></div></div>`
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
    M.abrirCaso(S, id); S.fase = 'caso'; E().relendo = false; aberta = false; som('folha'); vai();
  },
  mesa: () => voltar(),
  voltar,
  fechar: () => { som('folha'); voltar(); },
  prox: () => virar(1), ant: () => virar(-1),
  escolher: (i) => falar(() => M.escolher(S, Number(i)), 'lapis'),
  insistir: (v) => falar(() => M.insistir(S, v === '1')),
  porque: () => falar(() => M.porque(S)), gostei: () => falar(() => M.gostei(S)), desfazer: () => falar(() => M.desfazer(S), 'folha'),
  capa: (id) => { M.escolherCapa(S, id); modal = 'publicar'; som('carimbo'); salvar(); anima('modal', desenhaModal); },
  publicar: () => { modal = !S.capa && M.podeCapa(S) ? 'capa' : 'publicar'; som('folha'); anima('modal', desenhaModal); },
  carimbar: () => {
    const r = M.publicar(S); E().visto = 0; salvar();
    modal = 'carimbo'; aberta = false; anima('modal', desenhaModal); som('carimbo'); vibra(70);
    setTimeout(() => {
      modal = null; vai();
      // O histórico acima da banca (a confirmação) é descartado.
      if ((history.state?.n || 0) > 2) history.back();
      if (!r.cartas.length) som(r.passo < 0 ? 'ruim' : 'bom');
    }, calmo.matches ? 200 : 750);
  },
  carta: () => {
    const e = E(), r = e.resultado; e.visto = (e.visto || 0) + 1;
    som(e.visto < r.cartas.length ? 'folha' : r.passo < 0 ? 'ruim' : 'bom'); vai();
  },
  veredito: () => { E().visto = E().resultado.cartas.length; som(E().resultado.passo < 0 ? 'ruim' : 'bom'); vai(); },
  reler: () => { E().relendo = true; E().pg = 0; som('folha'); vai(); },
  banca: () => voltar(),
  temporada: () => { S.fase = 'temporada'; som(S.pilha >= 3 ? 'bom' : 'ruim'); vai(); },
  proxima: () => { if (M.proximaEdicao(S)) { chatCaso = null; aberta = false; som('carimbo'); vai(); } },
  reiniciar: () => { S = M.novo(); S.fase = 'mesa'; chatCaso = null; aberta = false; som('folha'); vai(); },
  mudo: () => { mudo = !mudo; guarda.por(CHAVE + '-mudo', mudo ? '1' : '0'); const b = $('[data-a=mudo]'); b.outerHTML = botaoSom(); som('balao'); }
};

document.addEventListener('click', (ev) => {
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
  ev.preventDefault(); virar(dx > 0 ? 1 : -1);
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
