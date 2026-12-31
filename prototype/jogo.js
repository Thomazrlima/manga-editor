// Telas, som e navegação. As regras estão em motor.js; aqui nada decide o que é certo.
(() => {
const { arte, motor: M, casos } = RP;
const $ = (s, onde = document) => onde.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const largo = matchMedia('(min-width: 900px)');
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const CHAVE = 'redpen';
const guarda = { ler: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, por: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } } };

// Navegador que bloqueia o armazenamento: dá para jogar, mas nada fica. A capa avisa uma vez.
let semSalvar = false;
try { localStorage.setItem(CHAVE + '-teste', '1'); localStorage.removeItem(CHAVE + '-teste'); } catch { semSalvar = true; }

let S = M.novo();
let mudo = guarda.ler(CHAVE + '-mudo') === '1';
let aberta = false; // conversa por cima do mangá (celular)
let modal = null;
let premissa = false; // fala de abertura do autor por cima da página
let abaEnq = false, abaGrupo = null, maisOpcoes = false, escrevendo = false; // rodapé da conversa
let explicaClima = '';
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
function quadro(c, id, edit = {}, { botao = false, marca = true, foco = false, visto = false, pede = false, classe = '' } = {}) {
  const q = c.quadros[id], dim = dimDe(c, id), d = M.desenho(c, id, edit, dim);
  const rotulo = `Página ${numPagina(id)}, quadro ${id.split('-')[1]}. ${q.alt || ''}. ${d.fala.map((f) => f[0] + ': ' + f[1]).join(' ')}`;
  const tag = botao ? 'button' : 'div', mexido = marca && (edit.estado || edit.fala !== undefined);
  return `<${tag} class="quadro ${dim[0] < 200 ? 'estreito' : 'largo'} ${classe}" style="--ar:${dim[0] / dim[1]}" ${botao ? `type="button" data-q="${id}"` : 'role="img"'} aria-label="${esc(rotulo)}">${d.svg}${baloes(d.fala)}${q.titulo ? `<span class="titulo${M.montar(c, id, edit).estado.ideia ? ' alta' : ''}">${esc(q.titulo)}<small>${esc(q.sub || '')}</small></span>` : ''}${q.casco ? `<span class="casco">${esc(q.casco)}</span>` : ''}${mexido ? '<svg class="risco" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M8 12C40 2 80 4 93 14C99 40 98 74 92 90C64 99 28 98 8 90C2 66 3 32 10 8"/></svg>' : ''}${foco ? '<span class="cantos"></span>' : ''}${visto && !mexido ? '<svg class="visto" viewBox="0 0 24 24" aria-label="Deixado assim"><path d="M4 13l5 6L21 5"/></svg>' : ''}${pede ? '<span class="pede" title="O autor pediu um enquadramento neste quadro" aria-label="O autor pediu atenção a este quadro">✂?</span>' : ''}${marca && d.nota ? `<span class="postit">${esc(d.nota)}</span>` : ''}</${tag}>`;
}
const atendido = (c, edits) => !!c.pedeEnquadre && !!edits[c.pedeEnquadre.quadro]?.estado?.enquadra;
function folha(c, p, edits, opc = {}) {
  const um = (id) => quadro(c, id, edits[id], { botao: opc.botao, classe: 'na-pagina', foco: opc.foco === id, visto: !!opc.vistos?.[id], pede: opc.botao && c.pedeEnquadre?.quadro === id && !atendido(c, edits) });
  // Enquanto houver página seguinte, a beirada dela aparece à esquerda, com o cantinho dobrado.
  return `<figure class="folha">${opc.aba ? '<button type="button" class="aba" data-a="prox" tabindex="-1" aria-label="Próxima página"></button><span class="dobra" aria-hidden="true"></span>' : ''}<div class="pagina">${fiadas(c, p).map((f) => `<div class="fiada" style="flex-grow:${f.h.toFixed(1)}">${f.ids.map((id) => `<div class="vaga">${um(id)}</div>`).join('')}</div>`).join('')}</div></figure>`;
}
// No PC, página dupla: a ímpar fica à direita.
function visiveis() {
  const ps = paginas(C()), e = E(); e.pg = Math.max(0, Math.min(ps.length - 1, e.pg || 0));
  if (!largo.matches) return [ps[e.pg]];
  const i = e.pg - (e.pg % 2);
  return ps.slice(i, i + 2);
}
// As folhas que estariam na tela a partir da página de índice i.
function visiveisEm(i) {
  const ps = paginas(C());
  if (!largo.matches) return [ps[i]];
  return ps.slice(i - (i % 2), i - (i % 2) + 2);
}
function livroHTML(v = visiveis()) {
  const e = E(), ps = paginas(C()), botao = !e.resultado;
  return v.map((p, i) => folha(C(), p, e.edits, { botao, foco: botao ? e.foco : null, vistos: botao ? e.vistos : null, aba: i === v.length - 1 && v.at(-1) !== ps.at(-1) })).join('');
}
function atualizaLivro(virada, refeito) {
  const livro = $('#livro'); if (!livro) return;
  const e = E(), v = visiveis(), ps = paginas(C());
  livro.style.setProperty('--n', v.length);
  // No computador não há quadro ampliado: a marca do que mudou vai na própria página.
  const antigo = refeito && largo.matches && $(`[data-q="${refeito}"]`, livro), velho = antigo && $(':scope > svg:not([class])', antigo), falas = antigo ? [...antigo.querySelectorAll('.balao')].map((b) => b.textContent) : [];
  livro.innerHTML = livroHTML();
  livro.classList.remove('vira-esq', 'vira-dir');
  if (virada) { void livro.offsetWidth; livro.classList.add(virada > 0 ? 'vira-dir' : 'vira-esq'); }
  if (refeito) $(`[data-q="${refeito}"]`, livro)?.classList.add('refeito');
  if (velho) marcaMudanca(velho, $(`[data-q="${refeito}"] > svg:not([class])`, livro), falas);
  const r = $('#regua'); if (r) r.value = ps.indexOf(v[0]);
  const n = $('#pagnum'); if (n) n.textContent = `${v.join('–')} / ${ps.length}`;
  const ant = $('.barra [data-a=ant]'), prox = $('.barra [data-a=prox]');
  // Na primeira página não há para onde voltar: o botão some, em vez de ficar ali apagado.
  if (ant) ant.disabled = ant.hidden = v[0] === ps[0];
  if (prox) prox.disabled = prox.hidden = v.at(-1) === ps.at(-1);
  // "Publicar" só vira carimbo cheio depois que a última página passou pelos olhos.
  e.lidas = e.lidas || {}; for (const x of v) e.lidas[x] = true;
  const pub = $('.barra [data-a=publicar]');
  if (pub) { const fim = !!e.lidas[ps.at(-1)]; if (fim && !pub.classList.contains('forte') && ps.length > v.length) pub.classList.add('fim'); pub.classList.toggle('forte', fim); }
  // Primeira partida: uma linha curta diz como seguir; some depois da primeira publicação.
  const dica = $('#dica');
  if (dica) {
    const rato = matchMedia('(hover: hover) and (pointer: fine)').matches;
    // A prova de teste também vai para o histórico: não conta como já ter publicado.
    const texto = S.historico.some((h) => !casos[h.caso]?.oculto) || e.resultado ? '' : !S.virou ? (rato ? 'Para virar a página, tecle a seta ←, arraste ou clique em ◀ Próxima.' : 'Para virar a página, arraste para a direita ou toque em ◀ Próxima.') : e.lidas[ps.at(-1)] ? 'Terminou de revisar? Toque em Publicar.' : '';
    dica.textContent = texto; dica.hidden = !texto;
  }
  const meta = $('#meta');
  if (meta) { const k = Object.keys(e.edits).length; meta.innerHTML = `${S.edicao >= 3 ? 'Ache os erros' : `Ache ${C().erros.length} erros`}${k ? ` · ✎ ${k}<span class="longo"> mudado${k > 1 ? 's' : ''}</span>` : ''}`; }
}
function virou() {
  S.virou = true; $('.avancar')?.classList.remove('chama-botao');
  premissa = false; $('.premissa')?.remove(); lembraAbertos();
  som('folha'); salvar(); agendaGuia();
}
function virar(passo) {
  const e = E(), antes = visiveis()[0];
  e.pg = largo.matches ? e.pg - (e.pg % 2) + passo * 2 : e.pg + passo;
  if (visiveis()[0] === antes) return void espiaBeirada();
  virou();
  // Como no mangá, avançar empurra a página para a direita.
  anima(passo > 0 ? 'pag-prox' : 'pag-ant', () => { atualizaLivro(); const area = $('.area'); if (area) area.scrollTop = 0; });
}
// Gesto para o lado sem página: a beirada da seguinte acende, na borda esquerda.
function espiaBeirada() {
  const aba = $('#livro .aba'), area = $('.area'); if (!aba) return;
  // Presa à borda da tela, não à folha: a folha está sendo empurrada para fora.
  $('.beirada', area)?.remove();
  const a = area.getBoundingClientRect(), r = aba.getBoundingClientRect(), el = document.createElement('span');
  el.className = 'beirada'; el.setAttribute('aria-hidden', 'true');
  el.style.top = `${r.top - a.top + area.scrollTop}px`; el.style.height = `${r.height}px`;
  area.append(el); setTimeout(() => el.remove(), 1500);
}

// ---------- A página gruda no dedo e mostra o que há do outro lado. Como no mangá, para a direita avança.
let arrasto = null, soltando = null;
function vizinhaDe(dir) {
  const e = E(), ps = paginas(C()), passo = largo.matches ? 2 : 1, i = (largo.matches ? e.pg - (e.pg % 2) : e.pg) + dir * passo;
  return i < 0 || i >= ps.length ? null : i;
}
function comecaArrasto(x, y) {
  soltando?.();
  if (!$('#livro') || S.fase !== 'caso') return;
  arrasto = { x, y, dx: 0, eixo: null, viz: null, dir: 0 };
}
function arrasta(x, y) {
  const a = arrasto; if (!a) return;
  const dx = x - a.x, dy = y - a.y;
  if (!a.eixo) { if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return; a.eixo = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'h' : 'v'; }
  if (a.eixo !== 'h') return;
  const area = $('.area'), livro = $('#livro'), dir = dx > 0 ? 1 : -1, i = vizinhaDe(dir), w = area.clientWidth;
  a.dx = dx;
  if (dir !== a.dir) {
    a.dir = dir; a.viz?.remove(); a.viz = null;
    if (i !== null) {
      const v = visiveisEm(i);
      a.viz = document.createElement('div'); a.viz.className = 'livro vizinha'; a.viz.setAttribute('aria-hidden', 'true');
      a.viz.style.setProperty('--n', v.length); a.viz.innerHTML = livroHTML(v); a.viz.inert = true; area.append(a.viz);
    } else if (dir < 0) espiaBeirada();
  }
  // Sem página daquele lado, resiste.
  const d = i === null ? dx * .25 : dx;
  livro.style.transition = 'none'; livro.style.transform = `translateX(${d}px)`;
  if (a.viz) a.viz.style.transform = `translateX(${d - dir * w}px)`;
}
function solta() {
  const a = arrasto; arrasto = null;
  if (!a || a.eixo !== 'h') return false;
  const livro = $('#livro'), area = $('.area'), i = vizinhaDe(a.dir), vai_ = i !== null && Math.abs(a.dx) > 50 && Math.sign(a.dx) === a.dir;
  const fim = () => {
    soltando = null; clearTimeout(t);
    a.viz?.remove(); livro.style.transition = livro.style.transform = '';
    if (vai_ && livro.isConnected) { E().pg = i; atualizaLivro(); area.scrollTop = 0; salvar(); }
  };
  if (vai_) virou();
  let t = 0;
  if (calmo.matches) { fim(); return true; }
  // Voltar sem página é elástico: passa um pouco do lugar.
  const curva = i === null ? '.3s cubic-bezier(.3,1.6,.5,1)' : '.22s cubic-bezier(.22,.8,.25,1)';
  livro.style.transition = `transform ${curva}`; livro.style.transform = `translateX(${vai_ ? a.dir * area.clientWidth : 0}px)`;
  if (a.viz) { a.viz.style.transition = `transform ${curva}`; a.viz.style.transform = `translateX(${vai_ ? 0 : -a.dir * area.clientWidth}px)`; }
  soltando = fim; t = setTimeout(fim, i === null ? 310 : 230);
  return true;
}

// ---------- Ajuda sem palavras: o cantinho levanta na primeira página; um lápis bate no papel de quem está parado.
let relogio = 0, relogioDobra = 0;
function agendaGuia() {
  clearTimeout(relogio);
  if (S.fase !== 'caso' || S.tocou || E()?.resultado) return;
  relogio = setTimeout(() => {
    const area = $('.area');
    if (!area || S.tocou || aberta || modal || document.hidden) return;
    // Bate na margem de baixo da folha, fora dos quadros.
    const papel = $('#livro .pagina', area), base = papel ? papel.getBoundingClientRect().bottom - area.getBoundingClientRect().top + area.scrollTop : area.clientHeight;
    area.insertAdjacentHTML('beforeend', `<span class="guia" aria-hidden="true" style="top:${Math.min(base, area.clientHeight + area.scrollTop) - 9}px"><svg viewBox="-6 -20 170 40">${LAPIS}</svg></span>`);
    setTimeout(() => { som('toque'); }, 900);
    setTimeout(() => $('.guia', area)?.remove(), 2600);
  }, 20000);
}
function agendaDobra() {
  clearTimeout(relogioDobra);
  relogioDobra = setTimeout(() => { if (S.fase === 'caso' && E() && !E().resultado && !E().pg && !aberta && !modal && !$('.premissa')) $('#livro .dobra')?.classList.add('levanta'); }, 4000);
}
// Na prova, depois de dois quadros certos, quem desenhou olha na direção do que falta.
function espreita() {
  $('.espreita')?.remove();
  if (S.fase !== 'caso' || S.atual !== 'prova' || aberta && !largo.matches) return;
  const vistos = new Set(E().chat.map((m) => m.quadro).filter(Boolean));
  if (E().resultado || vistos.has('1-2') || vistos.size < 2) return;
  const q = $('#livro [data-q="1-2"]'), area = $('.area'); if (!q) return;
  const r = q.getBoundingClientRect(), a = area.getBoundingClientRect();
  area.insertAdjacentHTML('beforeend', `<span class="espreita" style="top:${r.top - a.top + r.height / 2 - 34}px;left:${Math.min(r.right - a.left - 46, a.width - 66)}px" aria-hidden="true">${C().autor.retrato('assustado')}</span>`);
}

// ---------- Conversa. Um só nó, que vai para o lado (PC) ou para a gaveta (celular).
const chat = document.createElement('section');
chat.className = 'conversa';
chat.setAttribute('aria-label', 'Conversa');
let chatCaso = null, mostradas = 0, digitando = null;

function montaChat() {
  const c = C();
  chatCaso = S.atual; mostradas = 0; fioDe = undefined; assinatura = ''; tiraSig = ''; cardapioSig = ''; clearTimeout(digitando); digitando = null; calar();
  chat.innerHTML = `<div class="em-foco"><div class="topo-foco">${c.oculto ? '<button type="button" class="pular" data-a="pular">Pular</button>' : ''}<nav class="tira" aria-label="Páginas do capítulo: toque para espiar"></nav><button type="button" class="fechar" data-a="fechar" aria-label="Voltar à página"><b aria-hidden="true">✕</b><span>Voltar<span class="resto"> à página</span></span></button></div><div class="palco"><div class="foco-arte"></div></div></div>
    <div class="painel"><header><span class="cara"></span><div><b>${esc(c.autor.nome)}</b><small>${esc(c.autor.rotulo || c.autor.papel || c.serie)}</small></div><span class="paciencia" role="img"></span></header>
    <ol class="fio" aria-live="polite"></ol>
    <footer><p class="pergunta"></p><div class="grupos"></div><div class="opcoes"></div><div class="rapidas"></div>
      <form id="anota"><input id="texto" autocomplete="off" maxlength="90" enterkeyhint="send" aria-label="Mensagem"><button class="forte" aria-label="Enviar">➤</button></form></footer></div>`;
}
function bolha(m, nova) {
  const c = C(), li = document.createElement('li');
  li.className = m.de + (nova ? ' nova' : '');
  if (m.quadro) li.innerHTML = m.de === 'eu' ? `<span class="ref">✎ ${nomeCurto(m.quadro)}</span>` : `<div class="anexo">${quadro(c, m.quadro, m.edit, { marca: false })}</div>`;
  else {
    // O desenho que viria depois fica fora do fio (já está em cima): a fala não pode terminar em dois-pontos.
    const segue = m.de === 'ela' && E().chat[E().chat.indexOf(m) + 1]?.quadro;
    li.innerHTML = `<p>${esc(segue ? m.texto.replace(/:$/, '.') : m.texto)}</p>`;
  }
  return li;
}
// Humor do autor por cima do retrato: nuvem com chuva quando está chateado, brilhos quando está animado.
const climaHTML = (p) => p === 'receio' ? '<span class="clima chuva" aria-hidden="true"><b></b><i></i><i></i><i></i></span>' : p === 'confia' ? '<span class="clima festa" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i></span>' : '';
const retratoHTML = (c, h) => c.autor.retrato(h) + climaHTML(c.autor.postura);
const caraDe = (c, h = 'sorriso') => c.autor.postura === 'receio' ? 'triste' : h;
// Uma vez só, depois que tudo foi escrito: cada leitura da altura no meio do desenho obriga o navegador a diagramar de novo.
let rolagem = false;
const rolaFio = () => { if (rolagem) return; rolagem = true; queueMicrotask(() => { rolagem = false; const f = $('.fio', chat); if (f) f.scrollTop = f.scrollHeight; }); };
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
  }, { receio: 40, confia: 18 }[C().autor.postura] || 24) };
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
    chat.classList.remove('ocupado'); $('.escolhida', chat)?.classList.remove('escolhida'); atualizaChat(); rolaFio(); dizer(dela); depois?.();
  };
  if (mostradas >= e.chat.length) return fim();
  chat.classList.add('ocupado');
  fio.insertAdjacentHTML('beforeend', '<li class="ela digitando" aria-label="digitando…"><p><i></i><i></i><i></i></p></li>');
  rolaFio(); digitando = setTimeout(fim, C().autor.postura === 'receio' ? 950 : 650);
}
let assinatura = '', fioDe, tiraSig = '', cardapioSig = '', assinaRecorte = false;
// O fio mostra só a conversa do quadro em foco; sem foco, só a fala de chegada.
function refazFio(qid) {
  const e = E(), lista = $('.fio', chat), meu = qid ? M.fio(e.chat, qid) : e.chat.map((m, i) => !e.chat.slice(0, i + 1).some((x) => x.quadro));
  lista.textContent = '';
  e.chat.slice(0, mostradas).forEach((m, i) => { if (meu[i]) lista.append(bolha(m)); });
}
// Tira de miniaturas, da direita para a esquerda: onde estou e o resto do capítulo.
function atualizaTira() {
  const c = C(), e = E(), qid = e.foco, atual = qid ? numPagina(qid) : 0;
  const sig = S.atual + atual + JSON.stringify([e.edits, e.pistas2 || []]);
  if (sig === tiraSig) return;
  tiraSig = sig;
  const suspeitas = (e.pistas2 || []).map(numPagina);
  $('.tira', chat).innerHTML = paginas(c).map((p) => `<button type="button" class="polegar${p === atual ? ' atual' : ''}${suspeitas.includes(p) ? ' suspeita' : ''}" data-espia="${p}" aria-label="Espiar a página ${p}${p === atual ? ', a deste quadro' : ''}${suspeitas.includes(p) ? ', marcada pela pista' : ''}">${folha(c, p, e.edits)}</button>`).join('');
}
function atualizaChat() {
  const c = C(), e = E(), qid = e.foco, prova = c.oculto;
  if (qid !== fioDe) { fioDe = qid; abaEnq = false; abaGrupo = null; maisOpcoes = false; refazFio(qid); }
  const humor = e.chat.slice(0, mostradas).reverse().find((m) => m.de === 'ela' && m.humor)?.humor || 'neutro';
  chat.classList.toggle('m-receio', c.autor.postura === 'receio'); chat.classList.toggle('m-confia', c.autor.postura === 'confia');
  const cara = $('.cara', chat);
  if (cara.dataset.h !== humor) {
    cara.dataset.h = humor;
    // A boca que mexe vai por cima do retrato e só aparece enquanto o autor fala.
    cara.innerHTML = c.autor.retrato(humor).replace(/<\/svg>$/, () => (c.bocas || []).map(([x, y, quem]) => `<ellipse class="labio${quem ? ' de-' + quem.toLowerCase() : ''}" cx="${x}" cy="${y}" rx="8" ry="7"/>`).join('') + '</svg>') + climaHTML(c.autor.postura);
  }
  const p = $('.paciencia', chat);
  const max = M.MAXIMO;
  p.hidden = !!prova;
  p.innerHTML = Array.from({ length: max }, (_, i) => `<i class="${i < e.paciencia ? '' : 'gasta'}"></i>`).join('');
  p.setAttribute('aria-label', `Clima com o autor: ${e.paciencia} de ${max}`);
  p.title = 'Clima com o autor';
  if (!prova && !S.sabeDoClima && e.paciencia !== e.max) { S.sabeDoClima = true; explicaClima = `${S.atual}:${e.chat.length}`; }
  // Inventar é o único pedido que sorteia: a aba avisa enquanto estiver aberta.
  $('.pergunta', chat).textContent = prova && qid && !provaPronta() ? 'É este o erro? Toque numa carta para consertar.'
    : explicaClima === `${S.atual}:${e.chat.length}` ? 'As barras são o clima com o autor. Elas pesam no humor de quem desenha na próxima edição.'
    : qid && abaGrupo === 'Inventar' ? '🎲 Inventar é aposta: se combinar com a história, a nota e as vendas sobem; se não, caem.' : '';
  const rotulo = $('header small', chat); if (rotulo && !prova) rotulo.innerHTML = `${c.autor.rotulo ? `<span>${esc(c.autor.rotulo)}</span>` : ''}<span>clima ${['péssimo', 'tenso', 'morno', 'normal', 'bom', 'ótimo'][e.paciencia] || 'normal'}</span>`;
  chat.classList.toggle('sem-foco', !qid);
  chat.classList.toggle('prova', !!prova);
  const sig = qid ? S.atual + qid + JSON.stringify(e.edits[qid] || {}) : '';
  if (sig !== assinatura || !$('.foco-arte', chat).firstChild === !!qid) {
    const trocou = assinatura.startsWith(S.atual + qid) && sig !== assinatura;
    assinatura = sig;
    const arteFoco = $('.foco-arte', chat), velho = trocou && $('.quadro > svg:not([class])', arteFoco), falas = [...arteFoco.querySelectorAll('.balao')].map((b) => b.textContent);
    arteFoco.innerHTML = qid ? quadro(c, qid, e.edits[qid], { classe: trocou ? 'refeito' : 'marcando', foco: true }) : '';
    if (velho && chat.isConnected) marcaMudanca(velho, $('.quadro > svg:not([class])', arteFoco), falas);
  }
  atualizaTira();
  const ops = $('.opcoes', chat), rap = $('.rapidas', chat);
  const todas = qid ? M.opcoes(S, qid) : [], temEnq = todas.some((o) => o.enq);
  if (!temEnq) abaEnq = false;
  const pronto = prova && provaPronta(), barraGrupos = $('.grupos', chat);
  // Montar as miniaturas e recortá-las é o trabalho mais caro da conversa: só se algo nelas mudou.
  const cardapio = JSON.stringify([S.atual, S.edicao, qid, e.edits, abaEnq, abaGrupo, maisOpcoes, escrevendo, largo.matches, pronto]);
  if (cardapio !== cardapioSig) {
  cardapioSig = chat.isConnected ? cardapio : '';
  barraGrupos.innerHTML = '';
  if (pronto) {
    ops.innerHTML = '<div class="duvida"><button type="button" class="vermelho grande carimbo-prova" data-a="carimbar">Publicar</button></div>';
    rap.innerHTML = '';
  } else {
    const dim = qid && dimDe(c, qid);
    const tijolo = (o) => {
      const d = M.desenho(c, qid, o.edit, dim), mudaFala = o.edit.fala !== undefined;
      return `<button type="button" class="opcao" data-a="escolher" data-v="${o.i}"><span class="mini" style="--ar:${dim[0] / dim[1]}">${d.svg.replace('xMidYMid slice', 'xMidYMid meet')}${mudaFala ? `<span class="mini-fala">${d.fala.length ? esc(d.fala.at(-1)[1]) : '—'}</span>` : ''}</span><span class="rotulo">${esc(o.rotulo)}</span></button>`;
    };
    let daAba = todas.filter((o) => o.enq === abaEnq), abas = '';
    // Muita opção se divide em abas por assunto; poucas ficam todas juntas.
    // Aba de uma opção só não vale o toque: as sozinhas se juntam em "Outros", ou entram na aba seguinte.
    let grupos = ['Cena', 'Cara', 'Gesto', 'Posição', 'Cenário', 'Clima', 'Inventar'].filter((g) => daAba.some((o) => o.grupo === g));
    const sos = grupos.filter((g) => daAba.filter((o) => o.grupo === g).length === 1);
    if (sos.length && grupos.length > 1) {
      const alvo = sos.length > 1 ? 'Outros' : grupos[grupos.indexOf(sos[0]) + 1] || grupos[grupos.indexOf(sos[0]) - 1];
      daAba = daAba.map((o) => sos.includes(o.grupo) ? { ...o, grupo: alvo } : o);
      grupos = grupos.filter((g) => !sos.includes(g)).concat(sos.length > 1 ? 'Outros' : []);
    }
    if (!abaEnq && daAba.length > 6 && grupos.length > 1) {
      const atual = grupos.includes(abaGrupo) ? abaGrupo : grupos[0];
      abas = `<div class="abas" role="tablist">${grupos.map((g) => `<button type="button" role="tab" data-a="grupo" data-v="${g}" aria-selected="${g === atual}">${g}</button>`).join('')}</div>`;
      daAba = daAba.filter((o) => o.grupo === atual || o.i < 0);
    }
    const lista = daAba.map(tijolo);
    if (qid && e.edits[qid]) lista.unshift('<button type="button" class="opcao volta" data-a="desfazer"><span class="mini"><b aria-hidden="true">↺</b></span><span class="rotulo">Desfaz</span></button>');
    // Tudo à vista, sem rolar para o lado; passando de seis, o resto fica atrás de "mais".
    if (lista.length > 6 && !maisOpcoes) lista.splice(5, lista.length, '<button type="button" class="opcao volta" data-a="mais"><span class="mini"><b aria-hidden="true">+</b></span><span class="rotulo">mais</span></button>');
    barraGrupos.innerHTML = abas;
    ops.innerHTML = lista.join('');
    recorta(ops, c.quadros[qid] && M.desenho(c, qid, e.edits[qid], dim).svg);
    const pedido = qid && c.pedeEnquadre?.quadro === qid && !atendido(c, e.edits);
    rap.innerHTML = qid ? `<button type="button" data-a="porque">Por quê?</button><button type="button" class="certo" data-a="certo">✓ Deixar assim</button>${temEnq ? `<button type="button" class="enq${pedido && !abaEnq ? ' chama-botao' : ''}" data-a="enquadrar" aria-pressed="${abaEnq}" aria-label="Enquadrar">✂<span> Enquadrar</span></button>` : ''}<button type="button" class="lapisinho" data-a="escrever" aria-pressed="${escrevendo}" aria-label="${escrevendo ? 'Voltar às cartas' : 'Escrever um pedido'}">${escrevendo ? 'Cartas' : '✎<span> Escrever</span>'}</button>` : '';
  }
  }
  chat.classList.toggle('escrevendo', escrevendo);
  if (!chat.isConnected) assinaRecorte = true;
    $('#texto', chat).placeholder = qid ? 'Escreva…' : 'Toque num quadro';
}
// Miniatura legível: enquadra só o pedaço que a opção muda, comparando com o quadro como está.
const assina = (el, raiz) => { let s = el.outerHTML; for (let p = el.parentNode; p && p !== raiz; p = p.parentNode) s += p.getAttribute('transform') || ''; return s; };
const pecas = (svg) => [...svg.querySelectorAll('path,circle,ellipse,rect,text')].map((el) => [assina(el, svg), el]);
// O retângulo (nas medidas do desenho novo) do que mudou entre dois desenhos; os dois precisam estar na tela.
function diferenca(antes, svg) {
  const vb = svg.viewBox.baseVal, [vx, vy, vw, vh] = [vb.x, vb.y, vb.width, vb.height], ctm = svg.getScreenCTM();
  if (!ctm) return null;
  const inv = ctm.inverse(), a = pecas(antes), b = pecas(svg), tem = new Set(a.map((p) => p[0])), novo = new Set(b.map((p) => p[0]));
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const soma = (el, m) => {
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) return;
    const p = new DOMPoint(r.left, r.top).matrixTransform(m), q = new DOMPoint(r.right, r.bottom).matrixTransform(m);
    // Camada que cobre o quadro inteiro (véu, luz) não diz onde olhar.
    if (q.x - p.x > vw * .92 && q.y - p.y > vh * .92) return;
    x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y);
  };
  for (const [s, el] of b) if (!tem.has(s)) soma(el, inv);
  const invAntes = antes.getScreenCTM()?.inverse();
  if (invAntes) for (const [s, el] of a) if (!novo.has(s)) soma(el, invAntes);
  x0 = Math.max(vx, x0); y0 = Math.max(vy, y0); x1 = Math.min(vx + vw, x1); y1 = Math.min(vy + vh, y1);
  return x1 > x0 && y1 > y0 ? { x0, y0, x1, y1, vx, vy, vw, vh } : null;
}
// Marca de caneta em volta do que o autor mudou, para não ser preciso procurar.
function marcaMudanca(velho, novo, falaAntes) {
  if (!novo) return;
  const q = novo.parentNode, balao = [...q.querySelectorAll('.balao')].filter((b) => !falaAntes.includes(b.textContent));
  balao.forEach((b) => b.classList.add('mudou-fala'));
  const molde = document.createElement('div'); molde.style.cssText = 'position:absolute;left:-9999px;top:0;width:320px;height:260px';
  molde.append(velho); document.body.append(molde);
  const d = diferenca(velho, novo);
  molde.remove();
  // Mudou quase o quadro todo (céu, chuva): o piscar do quadro já conta, a roda não diria nada.
  if (!d || (d.x1 - d.x0) * (d.y1 - d.y0) > d.vw * d.vh * .6) return;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', 'mudou'); g.setAttribute('aria-hidden', 'true');
  const oval = `cx="${(d.x0 + d.x1) / 2}" cy="${(d.y0 + d.y1) / 2}" rx="${Math.max(16, (d.x1 - d.x0) * .66)}" ry="${Math.max(16, (d.y1 - d.y0) * .66)}"`;
  g.innerHTML = `<ellipse ${oval}/><ellipse ${oval}/>`;
  novo.append(g); setTimeout(() => g.remove(), 2200);
}
function recorta(ops, atual) {
  if (!atual || !ops.isConnected) return;
  const molde = document.createElement('div'); molde.style.cssText = 'position:absolute;left:-9999px;top:0;width:320px;height:260px';
  molde.innerHTML = atual; document.body.append(molde);
  const antes = molde.firstElementChild, novas = [];
  for (const mini of ops.querySelectorAll('.mini')) {
    const svg = mini.querySelector('svg'); if (!svg) continue;
    if (!mini.clientWidth) continue;
    const dif = diferenca(antes, svg); if (!dif) continue;
    const { x0, y0, x1, y1, vx, vy, vw, vh } = dif, ar = mini.clientWidth / mini.clientHeight;
    let w = Math.max((x1 - x0) * 1.12, vw * .36), h = Math.max((y1 - y0) * 1.12, vh * .36);
    if (w / h < ar) w = h * ar; else h = w / ar;
    // Se o recorte quase não aproxima, fica o quadro inteiro.
    if (w >= vw * .95 && h >= vh * .95) continue;
    const fica = (c, t, ini, tam) => t >= tam ? ini - (t - tam) / 2 : Math.max(ini, Math.min(ini + tam - t, c - t / 2));
    novas.push([svg, `${fica((x0 + x1) / 2, w, vx, vw)} ${fica((y0 + y1) / 2, h, vy, vh)} ${w} ${h}`]);
  }
  // Primeiro medir tudo, depois escrever: cada recorte escrito no meio obrigava o navegador a diagramar de novo.
  for (const [svg, vb] of novas) svg.setAttribute('viewBox', vb);
  molde.remove();
}
const provaPronta = () => !Object.values(E().edits).some((e) => e.estado?.ideia) && C().erros.every((er) => { const m = M.montar(C(), er.quadro, E().edits[er.quadro]); return er.certo(m.estado, m.fala); });
function poeChat() {
  const lado = $('#lado');
  if (largo.matches && lado) lado.append(chat);
  else if (aberta) $('#gaveta').append(chat);
  else chat.remove();
  $('#gaveta').hidden = !(aberta && !largo.matches);
  if (chat.isConnected) { rolaFio(); if (assinaRecorte) { assinaRecorte = false; atualizaChat(); } }
}
function preparaChat() {
  if (chatCaso !== S.atual || !chat.firstChild) {
    montaChat(); mostradas = E().chat.length;
  }
  atualizaChat();
}
// Toda ação da conversa passa por aqui: chama o motor, anima a resposta e redesenha o quadro.
function falar(fn, efeito = 'toque') {
  const e = E();
  // A resposta anterior é entregue já, junto com o desenho dela (digitando um pedido atrás do outro).
  if (digitando) { revelar(); atualizaLivro(); if (S.atual === 'prova') provaBarra(); }
  const qid = e.foco, antes = JSON.stringify(e.edits), pac = e.paciencia;
  fn(); salvar(); som(efeito);
  revelar(() => {
    const mudouArte = antes !== JSON.stringify(e.edits);
    som(e.paciencia < pac ? 'alerta' : 'balao');
    if (e.paciencia < pac) vibra([20, 40, 20]);
    // O risquinho gasto cai do medidor junto com a fala.
    if (e.paciencia < pac) $('.paciencia', chat).children[e.paciencia]?.classList.add('caiu');
    if (mudouArte) { som('lapis'); atualizaLivro(0, qid); if (S.atual === 'prova' && provaPronta()) provaBarra(); }
  });
}

// ---------- Transições. A tela antiga sai e a nova entra; sem suporte, ou com "menos movimento", troca direto.
let transicao = null, toqueAntes = null;
function anima(tipo, fn) {
  const raiz = document.documentElement;
  if (!document.startViewTransition || calmo.matches || document.hidden) return void fn();
  raiz.dataset.vt = tipo;
  const t = transicao = document.startViewTransition(fn);
  t.ready.catch(() => {});
  t.finished.finally(() => { if (transicao === t) transicao = null; if (raiz.dataset.vt === tipo) delete raiz.dataset.vt; });
}
// Durante a transição o navegador entrega todo toque ao <html> e ele se perde. Aqui a transição acaba na hora e o toque
// vai para o botão que está embaixo do dedo. Um toque duplo não atravessa para um botão diferente da tela nova.
document.addEventListener('click', (ev) => {
  const alvo = ev.target.closest?.('[data-a],[data-q],[data-c]'), antes = toqueAntes;
  if (ev.isTrusted && alvo) toqueAntes = { acao: alvo.dataset.a, x: ev.clientX, y: ev.clientY, t: ev.timeStamp };
  if (ev.target !== document.documentElement || !transicao) return;
  const t = transicao, { clientX: x, clientY: y, timeStamp } = ev;
  t.skipTransition();
  t.finished.finally(() => {
    const b = document.elementFromPoint(x, y)?.closest('[data-a],[data-q],[data-c]');
    if (!b) return;
    const duplo = antes && timeStamp - antes.t < 350 && Math.hypot(x - antes.x, y - antes.y) < 30;
    // Com detail 1: detail 0 é como o teclado clica, e o foco pularia.
    if (!duplo || b.dataset.a && b.dataset.a === antes.acao) b.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, clientX: x, clientY: y }));
  });
}, true);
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
    <p class="papel">Você chefia a redação de uma revista de mangá. Ache os erros antes de publicar.</p>
    <button type="button" class="forte grande" data-a="comecar">${Object.keys(S.casos).length ? 'Continuar' : 'Começar'}</button>${recordeHTML()}${semSalvar ? '<p class="sem-salvar" role="status">Este navegador não deixa salvar: ao fechar a página, o progresso se perde.</p>' : ''}</div>`,
  mesa: () => {
    if (M.faliu(S)) { anotaRecorde(); salvar(); return `<div class="fechou"><span class="carimbao">Faliu</span>${notaHTML(M.fechamento(S))}<h2>A revista foi à falência.</h2><p>Os leitores desistiram.</p>${RP.carreira.edicaoHTML(S, M.fechamento(S))}${recordeHTML()}${RP.carreira.podeReabrir(S) ? `<button type="button" class="forte grande" data-a="reabrir">Reabrir a edição ${S.edicao}</button><p>Só dá para reabrir uma vez. Os erros são sorteados de novo e o aviso continua valendo.</p>` : '<p>Esta edição já tinha sido reaberta.</p>'}<button type="button" data-a="reiniciar">Recomeçar do zero</button></div>`; }
    const l = M.lista().map((c) => M.caso(S, c.id)), tudo = M.fechada(S), ultima = !M.temMais(S);
    if (tudo) anotaRecorde();
    const envelope = (c, i) => {
      const r = S.casos[c.id]?.resultado, livre = M.liberado(S, c.id);
      return `<div class="env"><button type="button" class="envelope${r ? ' lido' : ''}${livre ? '' : ' fechado'}" data-a="caso" data-v="${c.id}" style="--a:${c.tema.papel};--b:${c.tema.destaque}"${livre ? '' : ' aria-disabled="true"'}>
      <span class="arte-capa">${c.capa()}<span class="foto${r || !c.autor.postura ? '' : ' m-' + c.autor.postura}">${r ? c.autor.retrato(r.passo < 0 ? 'triste' : 'sorriso') : retratoHTML(c, caraDe(c, c.autor.postura ? 'sorriso' : 'neutro'))}</span></span>
      <span class="ficha"><b>${esc(c.serie)}</b><small>${esc(c.autor.nome)}</small><small>${esc(c.capitulo)}</small>${S.capa === c.id ? '<em class="na-capa">★ Capa: vale o dobro</em>' : ''}${r ? `<em class="selo p${r.passo}">${esc(r.veredito)}</em>` : S.casos[c.id] ? '<em class="aberto">Aberto</em>' : livre ? '' : `<em class="a-caminho">A caminho: publique ${esc(l[i - 1]?.serie || 'o anterior')}</em>`}</span></button>${M.podeCapa(S) ? `<button type="button" class="grampo${S.capa === c.id ? ' posto' : ''}" data-grampo="${c.id}" aria-label="Pôr ${esc(c.serie)} na capa">★</button>` : ''}</div>`;
    };
    // A capa se escolhe aqui, na mesa, a partir da segunda edição.
    const naCapa = S.capa && M.caso(S, S.capa);
    const moldura = S.edicao > 1 && !tudo ? `<div class="moldura${naCapa ? ' cheia' : ''}" data-moldura>${naCapa ? `<span class="impresso">${naCapa.capa()}</span>` : ''}<p><b>Capa: vale o dobro</b><span>${naCapa ? esc(naCapa.serie) : M.podeCapa(S) ? 'Se quiser, toque na ★ de um capítulo' : 'Sem capa nesta edição'}</span></p></div>` : '';
    const abaixo = tudo && M.fechamento(S).valor < M.minima(S);
    return `<div class="mesa-redacao"><div class="estoque"><h2>Edição ${S.edicao}</h2></div>${abaixo ? `<p class="aviso-final" role="alert">Último aviso: a nota ficou abaixo de ${numero(M.minima(S))}. Se acontecer de novo, a revista fecha.</p>` : ''}${tudo ? '' : `<p class="minima">Nota mínima: <b>${numero(M.minima(S))}</b>${S.aviso ? ' · já houve um aviso' : ''}<br>Publicados: <b>${l.filter((c) => S.casos[c.id]?.resultado).length} de ${l.length}</b></p>`}${M.fechada(S) ? notaHTML(M.fechamento(S)) + RP.carreira.edicaoHTML(S, M.fechamento(S)) : ''}${moldura}
    <div class="envelopes">${l.map(envelope).join('')}</div>
    ${tudo && ultima ? '<button type="button" class="forte grande" data-a="temporada">Fechar a temporada ➜</button>' : ''}
    ${tudo && !ultima ? '<button type="button" class="forte grande" data-a="proxima">Próxima edição ➜</button>' : ''}${tudo && S.plantao ? '<button type="button" data-a="temporada">Ver o balanço</button>' : ''}</div>`;
  },
  temporada: () => {
    const nota = media() >= 7 ? ['A revista está salva', 1] : media() >= 5 ? ['A revista respira', 0] : ['Por um fio', -1];
    const linhas = M.lista().map((c) => {
      const h = S.historico.filter((x) => x.caso === c.id), saldo = h.reduce((n, x) => n + x.passo, 0);
      const fala = saldo > 0 ? 'Quero você no próximo arco.' : saldo < 0 ? 'Acho que vou procurar outra revista.' : 'Foi puxado. Mas a gente fecha.';
      return `<li><span class="quem">${c.autor.retrato(saldo > 0 ? 'sorriso' : saldo < 0 ? 'triste' : 'neutro')}</span><div><b>${esc(c.serie)}</b><p>“${fala}”</p><span class="selos">${h.map((x) => `<em class="selo p${x.passo}">${x.edicao}${x.capa ? ' ★' : ''}</em>`).join('')}</span></div></li>`;
    }).join('');
    return `<div class="temporada"><span class="carimbao p${nota[1]}">${nota[0]}</span><p class="notas">${Object.entries(S.notas || {}).slice(-6).map(([e, n]) => `<span>Edição ${e}: <b>${numero(n.valor)}</b> de 10 · ${milhar(vendidos(n))} exemplares</span>`).join('')}<span class="total">Total vendido: <b>${milhar(Object.values(S.notas || {}).reduce((t, n) => t + vendidos(n), 0))}</b></span>${recordeHTML(true)}</p><ul>${linhas}</ul>${RP.carreira.balancoHTML(S)}<div class="botoes"><button type="button" class="forte grande" data-a="plantao">${S.plantao ? 'Voltar à redação' : 'Seguir como chefe ➜'}</button><button type="button" data-a="reiniciar">Nova temporada</button></div></div>`;
  },
  caso: () => {
    const e = E(), c = C();
    if (e.resultado && !e.relendo) return c.oculto ? provaFim() : banca();
    const n = paginas(c).length;
    const barra = c.oculto ? '' : `<nav class="barra" aria-label="Páginas">
        <button type="button" class="avancar${S.virou ? '' : ' chama-botao'}" data-a="prox" aria-label="Próxima página">◀ Próxima</button>
        <label class="trilho"><input id="regua" type="range" min="0" max="${n - 1}" dir="rtl" aria-label="Página"><output id="pagnum"></output></label>
        <button type="button" class="anterior" data-a="ant" aria-label="Página anterior">Volta ▶</button>
        ${e.resultado ? '<button type="button" class="forte" data-a="banca">Voltar</button>' : '<button type="button" class="pista" data-a="pista" aria-label="Pedir uma pista">🔍<span class="rot">Pista</span></button><button type="button" class="publicar" data-a="publicar">Publicar</button>'}
      </nav>`;
    return `<div class="leitura"><div class="mangá"><div class="area"><div class="livro" id="livro"></div></div>${c.oculto ? '' : '<p class="dica-vez" id="dica" hidden></p>'}${barra || '<div class="barra prova-barra"><p class="dica-prova">Tem um erro nesta página. Toque nele.</p></div>'}</div>${largo.matches && !e.resultado ? '<aside id="lado"></aside>' : ''}</div>`;
  }
};
// Na prova, consertado o erro, aparece o carimbo grande.
function provaBarra() {
  const b = $('.prova-barra'); if (!b) return;
  b.innerHTML = provaPronta() ? '<button type="button" class="vermelho grande carimbo-prova" data-a="carimbar">Publicar</button>' : '<p class="dica-prova">Tem um erro nesta página. Toque nele.</p>';
}
// Um só post de leitor: o ciclo inteiro numa tela.
function provaFim() {
  const c = C(), e = E(), k = e.resultado.cartas[0];
  return `<div class="banca final"><div class="mural"><header class="mural-topo"><div><b>Mural</b><span>Falando sobre ${esc(c.tag)}</span></div><span class="carimbao p1">Saiu!</span></header>
    ${postHTML({ ...leitor(k.leitor), texto: k.texto, imagem: `<div class="post-arte">${quadro(c, k.quadro, e.edits[k.quadro], { marca: false })}</div>` }, 0)}</div>
    <div class="botoes"><button type="button" class="forte grande" data-a="fimprova">Ir para a mesa ➜</button></div></div>`;
}
// Depois de publicar: o que os leitores postam. Rede inventada, no jeito de um mural claro.
const LEITORES = { Kenta: ['@kenta_le_tudo', '#3f7f74'], Kiyo: ['@kiyo.manga', '#7b5ea7'], Mei: ['@meizinha', '#d9668b'], 'Sr. Ueda': ['@ueda1952', '#8a6a52'], 'Dona Fumi': ['@fumi_avo', '#c47a2c'], Haru: ['@haru_haru', '#2f6db5'], Nina: ['@nina_capista', '#a5455a'] };
const PAPO = {"1": [["Haru", "Acabou de sair e já reli duas vezes. Que capítulo."], ["Nina", "Comprei a última da banca. Desculpa aí."], ["Haru", "Fila na banca hoje. Valeu cada minuto."], ["Nina", "Emprestei pra turma toda. Não me devolveram."], ["Dona Fumi", "Meu neto leu em voz alta pra mim. Lindo."], ["Haru", "Melhor número do ano, podem anotar."], ["Nina", "Desenhei a capa no caderno. Ficou torta, mas com amor."], ["Sr. Ueda", "Há tempos eu não via a revista tão bem cuidada."]], "0": [["Haru", "Capítulo ok. Espero mais do próximo."], ["Nina", "Li no ônibus. Deu pro gasto."], ["Haru", "Teve momento bom e momento \"hum\"."], ["Nina", "Folheei comendo. Não me engasguei nem me emocionei."], ["Dona Fumi", "Passou o tempo do chá. Está bem."], ["Haru", "Vou dar mais uma chance semana que vem."], ["Nina", "Nota: tá indo."], ["Sr. Ueda", "Cumpre o que promete, sem brilho."]], "-1": [["Haru", "Gente... alguém revisou isso antes de imprimir?"], ["Nina", "Deixei na banca. Semana que vem eu vejo."], ["Haru", "Voltei três páginas achando que o erro era meu."], ["Nina", "Usei de apoio de copo. Desculpa."], ["Dona Fumi", "Quero meu tempo de volta e um chá."], ["Haru", "O grupo aqui só fala dos erros. Triste."], ["Nina", "Pulei pro final. Nem assim."], ["Sr. Ueda", "Escreverei uma carta formal."]]};
const DO_AUTOR = {"1": ["Valeu por lerem. E valeu a quem revisou. 🙏", "Vocês são demais. Volto com tinta nova.", "Li cada comentário sorrindo. Que alegria!", "Esse número foi feito a muitas mãos. Valeu."], "0": ["Valeu por lerem. Dá para fazer melhor.", "Anotei tudo. O próximo vem mais caprichado.", "Valeu pela companhia. Sigo ajustando.", "Nem bom nem ruim. Vou brigar por mais."], "-1": ["Vi os comentários. Preciso conversar com a redação...", "Desculpem. Esse não saiu como eu queria.", "Li tudo. Vou dormir e tentar de novo.", "Prometo cuidar melhor do próximo."]};
// Embaralha com uma semente fixa: redesenhar o mural não troca os comentários.
const misturar = (l, n) => l.map((x, i) => [Math.sin(n * 997 + i * 131) % 1, x]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
const icone = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICONES = ['M4 5h16v11H9l-5 4z', 'M7 7h11v8M7 17h-1V9M15 4l3 3-3 3M9 14l-3 3 3 3', 'M12 20S4 15 4 9.5A4 4 0 0 1 12 7a4 4 0 0 1 8 2.5C20 15 12 20 12 20z'];
function postHTML({ nome, arroba, avatar, texto, imagem, autor }, i) {
  const n = [...texto].reduce((a, l) => (a * 31 + l.charCodeAt(0)) % 997, 7);
  return `<article class="post${autor ? ' do-autor' : ''}" style="--i:${i}">${avatar}<div><p class="quem-postou"><b>${esc(nome)}</b><span>${esc(arroba)} · ${i + 1} min</span></p><p class="texto">${esc(texto)}</p>${imagem || ''}<p class="acoes" aria-hidden="true">${[n % 23, n % 61, n % 340].map((v, k) => `<span>${icone(ICONES[k])}${v}</span>`).join('')}</p></div></article>`;
}
function leitor(nome) { const [arroba, cor] = LEITORES[nome] || ['@leitor', '#536471']; return { nome, arroba, avatar: `<span class="avatar" style="background:${cor}">${esc(nome.replace(/^(Sr\.|Sra\.|Dona|Seu)\s+/, '')[0])}</span>` }; }
function banca() {
  const c = C(), e = E(), r = e.resultado;
  const dosLeitores = r.cartas.map((k) => ({ ...leitor(k.leitor), texto: [k.enfeite?.[0], k.texto.replace(/^["“]+(.*)["”]+$/, '$1'), k.enfeite?.[1]].filter(Boolean).join(' '), imagem: `<div class="post-arte">${quadro(c, k.quadro, e.edits[k.quadro], { marca: false })}</div>` }));
  r.semente = r.semente || Math.random() + .01;
  const papo = misturar(PAPO[r.passo], r.semente).slice(0, 3).map(([nome, texto]) => ({ ...leitor(nome), texto: `${texto} ${c.tag}` }));
  // O que o editor fez vem primeiro; o elogio genérico, depois.
  const posts = [...dosLeitores, ...papo, { nome: c.autor.nome, arroba: c.arroba, autor: true, avatar: `<span class="avatar">${c.autor.retrato(r.passo > 0 ? 'sorriso' : r.passo < 0 ? 'triste' : 'neutro')}</span>`, texto: misturar(DO_AUTOR[r.passo], r.semente)[0] }];
  return `<div class="banca final"><div class="mural">
    <header class="mural-topo"><div><b>Mural</b><span>Falando sobre ${esc(c.tag)}</span></div><span class="carimbao p${r.passo}">${esc(r.veredito)}</span></header>
    <div class="mural-lado">${placarHTML(c, e, r)}
    ${apostaHTML(r.aposta)}
    ${M.temMais(S) ? ecoHTML('No próximo capítulo', M.ecos(c, r.memoria)) : ''}</div>
    <div class="mural-posts">${posts.map(postHTML).join('')}</div></div>
    <div class="botoes"><button type="button" data-a="reler">Ver impresso</button><button type="button" class="forte grande" data-a="mesa">Voltar à mesa</button></div></div>`;
}

// A aposta em palavras, para o jogador aprender o que encaixa. Sem números.
function apostaHTML(a) {
  if (!a) return '';
  const V = RP.vendas, linha = (rotulo, v) => `<div><dt>${rotulo}</dt><dd>${esc(v)}</dd></div>`;
  const volta = M.temMais(S) ? (a.saida >= 2 ? 'Volta no próximo capítulo. ' : 'Não volta no próximo capítulo. ') : '';
  return `<section class="aposta s${a.saida}" aria-label="Sua aposta"><h3>🎲 Sua aposta</h3><dl>${linha('O que entrou', `${V.frase('{x}', a.k)} (${nomeCurto(a.quadro)})`)}${linha('Encaixe', V.ENCAIXES[a.nivel])}${linha('Como foi', V.SAIDAS[a.saida])}</dl>
    <p>${volta}${a.extras ? 'As outras invenções só atrapalharam: uma por capítulo basta.' : ''}</p></section>`;
}
const milhar = (v) => v.toLocaleString('pt-BR');
const vendidos = (n) => n.vendas ?? RP.vendas.exemplares(n.valor);
// Quantos erros do capítulo foram pegos, e quais quadros saíram impressos com erro.
function placarHTML(c, e, r) {
  const fora = c.erros.filter((er) => { const m = M.montar(c, er.quadro, e.edits[er.quadro]); return !er.certo(m.estado, m.fala); });
  return `<section class="placar" aria-label="Placar do capítulo"><h3>Você pegou ${r.total - fora.length} de ${r.total}</h3>${RP.carreira.capituloHTML(S, r)}${fora.length ? `<p>${fora.length > 1 ? 'Passaram' : 'Passou'} para a gráfica:</p><ul>${fora.map((er) => `<li>${quadro(c, er.quadro, e.edits[er.quadro], { marca: false })}<div><b>${nomeCurto(er.quadro)}</b><span>${esc(er.explica || er.dica)}</span></div></li>`).join('')}</ul>` : '<p>Nenhum erro passou.</p>'}${r.estragos ? `<p>E ${r.estragos > 1 ? `${r.estragos} mudanças suas estragaram` : '1 mudança sua estragou'} o que estava certo.</p>` : ''}</section>`;
}
// O recorde fica guardado à parte: sobrevive a recomeçar.
const lerRecorde = () => { try { const r = JSON.parse(guarda.ler(CHAVE + '-recorde')); return Number.isFinite(r?.vendas) && Number.isFinite(r.edicoes) ? r : null; } catch { return null; } };
function anotaRecorde() {
  const vendas = Object.values(S.notas || {}).reduce((t, n) => t + vendidos(n), 0), antes = lerRecorde();
  if (vendas > (antes?.vendas || 0)) guarda.por(CHAVE + '-recorde', JSON.stringify({ vendas, edicoes: Object.keys(S.notas).length }));
}
function recordeHTML(noBalanco) {
  const r = lerRecorde(); if (!r) return '';
  return `<${noBalanco ? 'span' : 'p'} class="recorde">Recorde: <b>${milhar(r.vendas)}</b> exemplares em ${r.edicoes} ${r.edicoes > 1 ? 'edições' : 'edição'}</${noBalanco ? 'span' : 'p'}>`;
}
const media = () => { const n = Object.values(S.notas || {}); return n.length ? n.reduce((a, x) => a + x.valor, 0) / n.length : 0; };
const numero = (v) => v.toFixed(1).replace('.', ',');
const sinal = (v) => (v > 0 ? '+' : v < 0 ? '−' : '±') + numero(Math.abs(v));
// Boletim da edição: a nota, para onde a revista vai e de onde o número saiu.
function notaHTML(n) {
  const [frase, tom] = n.valor >= 8 ? ['A revista decolou', 1] : n.valor >= 6 ? ['Indo bem', 1] : n.valor >= 4 ? ['Balançando', 0] : n.valor >= 3 ? ['Indo mal', -1] : ['Ninguém comprou', -1];
  const rumo = n.anterior === undefined ? '' : n.valor > n.anterior ? '<i class="sobe">▲</i>' : n.valor < n.anterior ? '<i class="desce">▼</i>' : '';
  const linha = (rotulo, v, classe = '') => `<li class="${classe}"><span>${rotulo}</span><b>${v}</b></li>`;
  const erros = n.erros ?? 1 + 8 * n.pegos / n.total;
  const series = (n.series || []).map((x) => linha(`${esc(x.serie)}${x.vezes > 1 ? ' <em>★ capa (vale 2×)</em>' : ''}`, `${x.pegos} de ${x.total}`, 'serie')).join('');
  const porque = (v, aposta = false) => (n.detalhes || []).filter((d) => !d.aposta === !aposta && d.valor * v > 0).map((d) => `<li class="voz">${esc(leitor(d.leitor).arroba)}: “${esc(d.texto)}”</li>`).join('');
  return `<section class="boletim t${tom}" aria-label="Nota da edição"><p class="titulinho">Nota da edição</p><p class="valor"><b>${numero(n.valor)}</b><span>de 10</span>${rumo}</p><div class="regua-nota" aria-hidden="true"><i style="width:${n.valor * 10}%"></i></div><h3>${frase}</h3><ul>${series}${linha(`Erros pegos: ${n.pegos} de ${n.total}`, numero(erros), 'soma')}${n.extra ? linha('Seus acréscimos', sinal(n.extra)) + porque(n.extra) : ''}${n.aposta ? linha('Suas apostas', sinal(n.aposta)) + porque(n.aposta, true) : ''}${n.ruins ? linha('Mexidas ruins', sinal(n.ruins)) : ''}${n.semMotivo ? linha(`Mexidas sem motivo: ${n.soltas}`, `−${Math.abs(n.semMotivo).toFixed(2).replace('.', ',')}`) : ''}${n.dicas ? linha('Pistas usadas', sinal(n.dicas)) : ''}${Math.abs(n.sorte) >= .05 ? linha('Humor da banca', sinal(n.sorte)) : ''}</ul><ul class="tiragem">${linha('Exemplares vendidos', milhar(vendidos(n)), 'soma-v')}${n.acumulado > n.vendas ? linha('Total até aqui', milhar(n.acumulado)) : ''}</ul></section>`;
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
  const lendo = S.fase === 'caso' && !E().resultado, prova = S.fase === 'caso' && C().oculto;
  topo.innerHTML = `${S.fase === 'caso' ? '<button type="button" class="redondo" data-a="voltar" aria-label="Voltar à mesa">‹</button>' : ''}${S.fase === 'caso' ? `<b class="marca">${esc(C().serie)}${lendo && !prova ? '<small id="meta"></small>' : ''}</b>` : marca}${lendo && !prova ? `<button type="button" class="redondo quem" data-a="premissa" aria-label="Reler a fala do autor">${C().autor.retrato('neutro')}</button>` : ''}${prova && lendo ? '<button type="button" class="pular" data-a="pular">Pular</button>' : ''}${RP.consulta && (S.fase === 'mesa' || (lendo && !prova)) ? RP.consulta.botao() : ''}${botaoSom()}`;
  if (chat.isConnected) chat.remove();
  // Saindo do capítulo, a resposta que ainda estava "digitando" não chega mais: o capítulo pode nem existir.
  if (S.fase !== 'caso') { clearTimeout(digitando); digitando = null; calar(); chat.classList.remove('ocupado'); }
  $('#tela').innerHTML = TELAS[S.fase]();
  if (S.fase === 'caso' && $('#livro')) {
    atualizaLivro();
    if (!E().resultado) { preparaChat(); poeChat(); if (C().oculto) provaBarra(); } else $('#gaveta').hidden = true;
  } else $('#gaveta').hidden = true;
  desenhaModal();
  desenhaPremissa(); espreita(); agendaGuia(); revela();
  salvar();
  RP.consulta?.depois();
}
// Uma vez só: a nota da edição enche a régua e conta os exemplares; o selo do capítulo recém-publicado bate no envelope.
let notaVista = '', recem = '';
function revela() {
  if (S.fase !== 'mesa') return;
  if (recem && S.casos[recem]?.resultado) { $(`.envelope[data-v=${recem}] .selo`)?.classList.add('recem'); recem = ''; }
  const b = $('.boletim'), chave = `${S.semente}:${S.edicao}`;
  if (!b || chave === notaVista) return;
  notaVista = chave;
  if (calmo.matches) return;
  b.closest('#tela').querySelector('.mesa-redacao, .fechou')?.classList.add('revela');
  const el = $('.soma-v b', b), total = Number(el?.textContent.replace(/\D/g, ''));
  if (!total) return;
  let ini = 0;
  const conta = (t) => { ini = ini || t; const k = Math.min(1, (t - ini) / 700); el.textContent = milhar(Math.round(total * (1 - (1 - k) ** 3))); if (k < 1 && el.isConnected) requestAnimationFrame(conta); };
  el.textContent = '0'; requestAnimationFrame(conta);
}
RP.jogo = { estado: () => S, salvar };
// A fala de chegada e o "Anteriormente" abertos ficam anotados no capítulo: recarregar não os perde.
function lembraAbertos() {
  const e = S.fase === 'caso' && E(); if (!e) return;
  if (!!e.verEco === (modal === 'eco') && !!e.verFala === premissa) return;
  e.verEco = modal === 'eco'; e.verFala = premissa; salvar();
}
// O autor entrega o envelope em cima da página; some ao tocar, e o retrato no topo traz de volta.
function desenhaPremissa() {
  $('.premissa')?.remove();
  lembraAbertos();
  const area = $('.area');
  if (!premissa || !area || E()?.resultado) return;
  const c = C();
  area.insertAdjacentHTML('beforeend', `<button type="button" class="premissa" aria-label="${esc(c.autor.chegada || c.autor.saudacao)} Toque para fechar."><span class="quem m-${c.autor.postura}">${retratoHTML(c, caraDe(c))}</span><span class="fala">${esc(c.autor.chegada || c.autor.saudacao)}</span><span class="fecha" aria-hidden="true">✕</span></button>`);
}
function fechaPremissa() {
  if (!$('.premissa')) return;
  premissa = false; $('.premissa').remove(); lembraAbertos();
  // A fala cobria o cantinho: só agora faz sentido levantá-lo.
  if (S.fase === 'caso' && !C().oculto) agendaDobra();
}
function pistaHTML() {
  const d = M.degraus(S);
  // Da terceira edição em diante, nem a lupa diz se acabou.
  if (!d && S.edicao >= 3) return '<div class="caixa" role="dialog" aria-modal="true" aria-label="Pista"><h2>Uma ajudinha?</h2><p>Nada que eu queira apontar. Confira as regras e a bíblia.</p><div class="botoes"><button type="button" data-a="voltar">Fechar</button></div></div>';
  if (!d) return '<div class="caixa" role="dialog" aria-modal="true" aria-label="Pista"><h2>✓ Tudo certo</h2><p>Nada me incomoda mais.</p><div class="botoes"><button type="button" data-a="voltar">Fechar</button></div></div>';
  const c = C(), pg = numPagina(d.quadro);
  const degrau = (n, rotulo, extra = '') => `<li><button type="button" class="degrau${d.usado[n] ? ' usado' : ''}" data-a="degrau" data-v="${n}"><span>${rotulo}</span><b>${d.preco[n] ? '−' + numero(d.preco[n]) : !d.usado[n] ? 'grátis' : n === 1 ? '✓' : 'já pago'}</b></button>${extra}</li>`;
  return `<div class="caixa pista-caixa" role="dialog" aria-modal="true" aria-label="Pista"><h2>Uma ajudinha?</h2><ol class="degraus">
    ${degrau(1, 'O que incomoda?', d.usado[1] ? `<p class="inquietacao"><span class="quem">${c.autor.retrato('serio')}</span><span>${esc(d.dica)}</span></p>` : '')}
    ${degrau(2, 'Em que página?', d.usado[2] ? `<div class="tira">${paginas(c).map((p) => `<button type="button" class="polegar${p === pg ? ' suspeita' : ''}" data-a="irpag" data-v="${paginas(c).indexOf(p)}" aria-label="Ir à página ${p}${p === pg ? ', a marcada' : ''}">${folha(c, p, E().edits)}</button>`).join('')}</div>` : '')}
    ${degrau(3, 'Qual quadro?')}
    </ol><p class="nota-pista">O preço sai da nota da edição. O conserto é com você.</p><div class="botoes"><button type="button" data-a="voltar">Fechar</button></div></div>`;
}
function publicarHTML() {
  const c = C(), e = E(), ps = paginas(c);
  return `<div class="caixa" role="dialog" aria-modal="true" aria-label="Publicar"><h2>Mandar pra gráfica?</h2><div class="miniaturas">${ps.map((p, i) => `<button type="button" class="polegar${e.lidas?.[p] ? '' : ' nao-lida'}" data-a="irpag" data-v="${i}" aria-label="Página ${p}${e.lidas?.[p] ? '' : ', ainda não vista'}">${folha(c, p, e.edits)}</button>`).join('')}</div>${ps.some((p) => !e.lidas?.[p]) ? '<p class="nao-vistas">Em cinza: páginas que você ainda não viu. Toque numa para ir até ela.</p>' : ''}<p>Depois não muda mais.</p><div class="botoes"><button type="button" data-a="voltar">Ainda não</button><button type="button" class="vermelho grande" data-a="carimbar">Carimbar</button></div></div>`;
}
function desenhaModal() {
  const m = $('#modal');
  lembraAbertos();
  m.hidden = !modal;
  m.innerHTML = modal === 'publicar' ? publicarHTML()
    : modal === 'pista' ? pistaHTML()
    : modal === 'eco' ? `<div class="caixa" role="dialog" aria-modal="true" aria-label="Anteriormente"><h2>Anteriormente...</h2><div class="antes">${(S.antes?.[S.atual] || []).map((d) => `<figure><span class="impresso">${d.svg}</span><figcaption>${d.fala.length ? esc(d.fala.at(-1)[1]) : ''}</figcaption></figure>`).join('')}</div>${ecoHTML('Por causa de você', S.ecos?.[S.atual] || [])}<div class="botoes"><button type="button" class="forte" data-a="voltar">Ler o capítulo</button></div></div>`
    : modal === 'carimbo' ? '<span class="carimbao bate">Publicado</span>' : '';
}
// ---------- Espiada: a página inteira por cima, com o quadro em foco destacado.
function espiar(pg) {
  const c = C(), e = E();
  let el = $('#espia');
  if (!el) { abriu = performance.now(); el = document.createElement('div'); el.id = 'espia'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Página inteira; toque para voltar'); el.tabIndex = -1; document.body.append(el); }
  el.innerHTML = `<div class="livro" style="--n:1">${folha(c, pg, e.edits, { foco: pg === numPagina(e.foco || '0-0') ? e.foco : null })}</div>`;
  el.classList.toggle('comparando', !!e.foco && pg === numPagina(e.foco));
  som('folha');
}
const fechaEspia = () => $('#espia')?.remove();
let abriu = 0;

// ---------- Navegação. O "voltar" do Android desce um nível por vez.
const nivel = () => S.fase === 'capa' ? 0 : S.fase === 'mesa' ? 1 : S.fase === 'temporada' ? 2 : (modal || (aberta && !largo.matches) || E().relendo) ? 3 : 2;
const marcaHistorico = () => { try { const n = nivel(); for (let i = (history.state?.n || 0) + 1; i <= n; i++) history.pushState({ n: i }, ''); } catch { /* histórico bloqueado */ } };
function subir() {
  if (modal === 'carimbo') return;
  fechaEspia();
  if (modal) { modal = null; return anima('modal', desenhaModal); }
  if (S.fase === 'caso' && aberta && !largo.matches) { aberta = false; escrevendo = false; agendaGuia(); return anima('gaveta', () => { poeChat(); atualizaLivro(); espreita(); }); }
  if (S.fase === 'caso' && C().oculto) { saiDaProva(); return vai('tras'); }
  if (S.fase === 'caso' && E().relendo) { E().relendo = false; return vai('tras'); }
  if (S.fase === 'caso') { aberta = false; S.fase = 'mesa'; return vai('tras'); }
  if (S.fase === 'temporada') { S.fase = 'mesa'; return vai('tras'); }
  if (S.fase === 'mesa') { S.fase = 'capa'; vai('tras'); }
}
// Um toque duplo não pode descer dois níveis: enquanto o histórico não responde, o segundo "voltar" é ignorado.
let voltando = 0;
const voltar = () => {
  if ((history.state?.n || 0) > 0 && history.state.n >= nivel()) { if (performance.now() < voltando) return; voltando = performance.now() + 500; history.back(); } else subir();
};
// Quando a tela sobe sem passar pelo "voltar" (pular a prova, seguir como chefe, virar o aparelho), sobram passos
// no histórico, e o "voltar" seguinte não faria nada: são descartados.
const recuaHistorico = () => { const sobra = (history.state?.n || 0) - nivel(); if (sobra > 0) history.go(-sobra); };
addEventListener('popstate', (ev) => {
  const alvo = ev.state?.n || 0;
  voltando = 0;
  // Com a página espiada ou o caderno aberto, o primeiro "voltar" só fecha o que está por cima.
  if ($('#espia') || RP.consulta?.caderno()) { fechaEspia(); RP.consulta?.fecha(); try { history.pushState({ n: alvo + 1 }, ''); } catch { /* histórico bloqueado */ } return; }
  for (let i = 0; i < 4 && nivel() > alvo; i++) subir();
});

// Sai da prova: ela não volta sozinha.
function saiDaProva() { delete S.casos.prova; S.aprendeu = true; S.atual = null; S.fase = 'mesa'; aberta = false; premissa = false; chatCaso = null; }
function abreCapitulo(id) {
  const novo = !S.casos[id];
  M.abrirCaso(S, id); S.fase = 'caso'; E().relendo = false; aberta = false; escrevendo = false; chatCaso = null; som('folha');
  modal = novo && (S.antes?.[id] || S.ecos?.[id]?.length) ? 'eco' : null; premissa = novo && !largo.matches; vai(); // no PC a fala já está ao lado
  if (!C().oculto) agendaDobra();
}
// Na primeira partida, antes da mesa, uma página de prova.
const estreia = () => !S.aprendeu && S.edicao === 1 && !S.historico.length && !Object.keys(S.casos).filter((k) => k !== 'prova').length;
// No celular a página continua lá; no PC a conversa só perde o foco.
function fechaConversa() { if (!largo.matches) return voltar(); E().foco = null; salvar(); atualizaLivro(); atualizaChat(); }
const ACOES = {
  comecar: () => { semSalvar = false; if (estreia()) return abreCapitulo('prova'); S.fase = 'mesa'; som('folha'); vai(); },
  pular: () => { saiDaProva(); som('folha'); vai(); recuaHistorico(); },
  fimprova: () => { saiDaProva(); som('folha'); vai(); recuaHistorico(); },
  premissa: () => { premissa = !$('.premissa'); som('balao'); desenhaPremissa(); },
  caso: (id) => {
    if (M.liberado(S, id)) return abreCapitulo(id);
    const b = $(`.envelope[data-v=${id}]`); b.classList.remove('treme'); void b.offsetWidth; b.classList.add('treme'); som('toque'); vibra(20);
  },
  mesa: () => voltar(),
  voltar,
  fechar: () => { som('folha'); voltar(); },
  // "Deixar assim" é a anotação do editor: um visto a lápis no canto do quadro.
  certo: () => { M.deixar(S); salvar(); som('lapis'); fechaConversa(); },
  enquadrar: () => { abaEnq = !abaEnq; maisOpcoes = false; som('toque'); atualizaChat(); },
  mais: () => { maisOpcoes = true; atualizaChat(); },
  grupo: (g) => { abaGrupo = g; maisOpcoes = false; som('toque'); atualizaChat(); },
  escrever: () => { escrevendo = !escrevendo; atualizaChat(); if (escrevendo) $('#texto', chat).focus(); },
  prox: () => virar(1), ant: () => virar(-1),
  // A carta tocada fica acesa enquanto o autor desenha.
  escolher: (i, b) => { b.classList.add('escolhida'); falar(() => M.escolher(S, Number(i)), 'lapis'); },
  porque: () => falar(() => M.porque(S)), gostei: () => falar(() => M.gostei(S)), desfazer: () => falar(() => M.desfazer(S), 'folha'),
  pista: () => { modal = 'pista'; som('folha'); anima('modal', desenhaModal); },
  degrau: (v) => {
    const p = M.pista(S, Number(v)); if (!p) return; salvar(); som('lapis');
    if (p.nivel !== 3 || !p.quadro) return desenhaModal();
    voltar();
    const e = E(), alvo = numPagina(p.quadro), i = paginas(C()).indexOf(alvo);
    const marca = () => { $(`#livro [data-q="${p.quadro}"]`)?.classList.add('suspeito'); };
    setTimeout(() => {
      if (visiveis().includes(alvo)) return marca();
      som('folha'); anima(i > e.pg ? 'pag-prox' : 'pag-ant', () => { e.pg = i; atualizaLivro(); marca(); });
    }, 200);
  },
  irpag: (v) => { const e = E(); e.pg = Number(v); som('folha'); voltar(); setTimeout(() => { atualizaLivro(); salvar(); }, 0); },
  publicar: () => { modal = 'publicar'; fechaPremissa(); som('folha'); anima('modal', desenhaModal); },
  carimbar: () => {
    if (modal === 'carimbo') return; // tecla repetida durante o carimbo
    const r = M.publicar(S); salvar(); recem = S.atual;
    // Na prova, o carimbo pode ser apertado de dentro da conversa.
    modal = 'carimbo'; aberta = false; fechaPremissa(); anima('modal', desenhaModal); som('carimbo'); vibra(70);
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
  plantao: () => { if (!S.plantao) { S.plantao = true; if (!M.proximaEdicao(S)) { S.fase = 'mesa'; } chatCaso = null; aberta = false; } S.fase = 'mesa'; som('carimbo'); vai(); recuaHistorico(); },
  proxima: () => { if (M.proximaEdicao(S)) { chatCaso = null; aberta = false; som('carimbo'); vai(); } },
  reabrir: () => { if (RP.carreira.reabrir(S)) { chatCaso = null; aberta = false; som('carimbo'); vai(); } },
  // Quem recomeça pode pular a prova.
  // Apagar o progresso pede dois toques no mesmo botão: o primeiro só troca o texto, e ele volta sozinho.
  reiniciar: (_, b) => {
    const armado = Number(b.dataset.armado);
    if (!armado) {
      const antes = b.textContent;
      b.dataset.armado = performance.now(); b.textContent = 'Apagar o progresso? Toque de novo';
      setTimeout(() => { delete b.dataset.armado; b.textContent = antes; }, 5000);
      return void som('alerta');
    }
    if (performance.now() - armado < 500) return; // toque duplo não confirma sozinho
    S = M.novo(); chatCaso = null; aberta = false; abreCapitulo('prova'); recuaHistorico();
  },
  mudo: () => { mudo = !mudo; guarda.por(CHAVE + '-mudo', mudo ? '1' : '0'); const b = $('[data-a=mudo]'); b.outerHTML = botaoSom(); som('balao'); }
};

// O clique que sobra depois de arrastar um envelope não abre nada.
let engole = 0;
document.addEventListener('click', (ev) => {
  if (performance.now() < engole) return void ev.preventDefault();
  // No toque, o "clique" do mesmo dedo que abriu a espiada cai em cima dela: esse não fecha.
  if (ev.target.closest('#espia')) return void (performance.now() - abriu > 400 && fechaEspia());
  // Toque curto no quadro ampliado abre a página inteira, que no celular mostra o quadro maior.
  if (!largo.matches && ev.target.closest('.foco-arte') && E()?.foco) { if (performance.now() - baixou < 280) espiar(numPagina(E().foco)); return; }
  // Teclado: a miniatura também abre por Enter.
  const mini = ev.target.closest('[data-espia]');
  if (mini) { if (!ev.detail) { espiar(Number(mini.dataset.espia)); $('#espia').focus(); } return; }
  if (ev.target.closest('.premissa')) { fechaPremissa(); return void som('toque'); }
  if (ev.target.closest('.mangá')) fechaPremissa();
  if (ev.target.closest('.fio')) calar();
  const q = ev.target.closest('[data-q]');
  if (q) {
    const id = q.dataset.q, de = q.getBoundingClientRect(), subindo = !largo.matches && $('#gaveta').hidden;
    if (digitando) revelar();
    aberta = true; S.tocou = true; clearTimeout(relogio); som('lapis'); vibra(15);
    // Sem redesenhar a conversa do quadro anterior antes de trocar: era trabalho jogado fora.
    if (chatCaso !== S.atual || !chat.firstChild) preparaChat();
    M.abrirQuadro(S, id); poeChat(); atualizaLivro(); atualizaChat(); revelar(); salvar(); espreita();
    // No celular a folha sobe e o quadro cresce a partir do lugar dele; no PC a conversa já está ao lado.
    if (subindo) aproxima(de);
    marcaHistorico();
    return;
  }
  const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return;
  ev.preventDefault();
  ACOES[b.dataset.a](b.dataset.v, b);
  marcaHistorico();
});
function aproxima(de) {
  if (calmo.matches) return;
  const alvo = $('.foco-arte .quadro', chat), painel = $('.painel', chat), fundo = $('.em-foco', chat);
  if (!alvo?.animate) return;
  alvo.style.animation = 'none';
  const para = alvo.getBoundingClientRect(), opc = { duration: 220, easing: 'cubic-bezier(.22,.8,.25,1)' };
  alvo.animate([{ transformOrigin: '0 0', transform: `translate(${de.left - para.left}px,${de.top - para.top}px) scale(${de.width / para.width},${de.height / para.height})` }, { transformOrigin: '0 0', transform: 'none' }], opc);
  painel.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], opc);
  fundo.animate([{ backgroundColor: 'rgba(28,35,64,0)' }, { backgroundColor: 'rgb(28,35,64)' }], opc);
}
// Miniaturas e quadro ampliado: segurar espia a página; soltar volta. Um toque na miniatura deixa aberta.
let segura = 0, apertou = 0, baixou = 0;
document.addEventListener('pointerdown', (ev) => {
  const mini = ev.target.closest('[data-espia]');
  if (mini) { apertou = performance.now(); return espiar(Number(mini.dataset.espia)); }
  if (ev.target.closest('.foco-arte') && E()?.foco) { apertou = 0; baixou = performance.now(); segura = setTimeout(() => { apertou = 1; espiar(numPagina(E().foco)); }, 280); }
});
const soltaEspia = () => { clearTimeout(segura); if (apertou && performance.now() - apertou > 400) fechaEspia(); apertou = 0; };
document.addEventListener('pointerup', soltaEspia);
document.addEventListener('pointercancel', soltaEspia);
document.addEventListener('contextmenu', (ev) => { if (ev.target.closest('.foco-arte,[data-espia],#espia')) ev.preventDefault(); });
// Arrastar o envelope (ou a estrela dele) até a moldura da capa.
let pega = null;
document.addEventListener('pointerdown', (ev) => {
  if (S.fase !== 'mesa' || !M.podeCapa(S)) return;
  const g = ev.target.closest('[data-grampo]'), env = ev.pointerType === 'mouse' && ev.target.closest('.env .envelope');
  if (g || env) pega = { id: g ? g.dataset.grampo : env.dataset.v, x: ev.clientX, y: ev.clientY, grampo: !!g, fantasma: null };
});
document.addEventListener('pointermove', (ev) => {
  if (!pega) return;
  if (!pega.fantasma) {
    if (Math.hypot(ev.clientX - pega.x, ev.clientY - pega.y) < 8) return;
    pega.fantasma = document.createElement('div'); pega.fantasma.className = 'fantasma'; pega.fantasma.innerHTML = M.caso(S, pega.id).capa(); document.body.append(pega.fantasma);
  }
  pega.fantasma.style.transform = `translate(${ev.clientX - 60}px,${ev.clientY - 47}px) rotate(-4deg)`;
  $('[data-moldura]')?.classList.toggle('sobre', !!document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-moldura]'));
});
function largaEnvelope(ev) {
  const p = pega; pega = null; if (!p) return;
  p.fantasma?.remove();
  const naMoldura = p.fantasma && ev.type === 'pointerup' && document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-moldura]');
  if (p.fantasma) engole = performance.now() + 100;
  if (naMoldura || (p.grampo && !p.fantasma && ev.type === 'pointerup')) { M.escolherCapa(S, p.id); som('carimbo'); vibra(20); desenha(); } else $('[data-moldura]')?.classList.remove('sobre');
}
document.addEventListener('pointerup', largaEnvelope);
document.addEventListener('pointercancel', largaEnvelope);
document.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.dataset?.grampo) { ev.preventDefault(); M.escolherCapa(S, ev.target.dataset.grampo); desenha(); } });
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
  // Enter segurado não confirma o "apagar o progresso".
  if (ev.repeat && ev.target.dataset?.a === 'reiniciar') return ev.preventDefault();
  if (ev.key === 'Escape' && $('#espia')) return fechaEspia();
  // No PC, o primeiro Esc só solta o quadro; o segundo volta à mesa.
  if (ev.key === 'Escape' && !modal && largo.matches && S.fase === 'caso' && chat.isConnected && E().foco && !E().resultado) return fechaConversa();
  if (ev.key === 'Escape' && (modal || aberta || S.fase === 'caso')) return voltar();
  if (ev.target.tagName === 'INPUT' || modal || S.fase !== 'caso' || !$('#livro')) return;
  if (ev.key === 'ArrowLeft') virar(1); else if (ev.key === 'ArrowRight') virar(-1);
});
// Com o rato também dá para puxar a página.
document.addEventListener('pointerdown', (ev) => { if (ev.pointerType === 'mouse' && ev.button === 0 && ev.target.closest('.area') && !ev.target.closest('.premissa,.aba')) comecaArrasto(ev.clientX, ev.clientY); });
document.addEventListener('pointermove', (ev) => { if (ev.pointerType === 'mouse' && arrasto) { if (ev.buttons & 1) arrasta(ev.clientX, ev.clientY); else solta(); } });
document.addEventListener('pointerup', (ev) => { if (ev.pointerType === 'mouse' && solta()) engole = performance.now() + 100; });
// Dedo na página: ela segue. Dedo no topo da folha de conversa, para baixo: fecha.
let descida = null;
document.addEventListener('touchstart', (ev) => {
  const t = ev.touches[0];
  if (ev.touches.length > 1) { arrasto && solta(); return; }
  if (ev.target.closest('.area')) { agendaGuia(); comecaArrasto(t.clientX, t.clientY); }
  const fio = ev.target.closest('.fio');
  descida = !largo.matches && ev.target.closest('.painel') && !ev.target.closest('footer') && (!fio || fio.scrollTop <= 0) ? [t.clientX, t.clientY] : null;
}, { passive: true });
document.addEventListener('touchmove', (ev) => { if (arrasto) arrasta(ev.touches[0].clientX, ev.touches[0].clientY); }, { passive: true });
document.addEventListener('touchend', (ev) => {
  const t = ev.changedTouches[0];
  if (descida) {
    const dx = t.clientX - descida[0], dy = t.clientY - descida[1]; descida = null;
    if (dy > 70 && dy > Math.abs(dx) * 1.5) { if (ev.cancelable) ev.preventDefault(); som('folha'); return void voltar(); }
  }
  // Quem arrastou não quis tocar no quadro.
  if (solta() && ev.cancelable) ev.preventDefault();
});
document.addEventListener('touchcancel', () => { descida = null; if (arrasto) { arrasto.dx = 0; solta(); } });
largo.addEventListener('change', () => { const caderno = RP.consulta?.caderno(); fechaEspia(); arrasto = null; desenha(); if (caderno) RP.consulta.reabre(); recuaHistorico(); marcaHistorico(); });

document.body.insertAdjacentHTML('afterbegin', arte.DEFS);
function retomar(d) {
  if (!d) { try { d = JSON.parse(guarda.ler(CHAVE)); } catch { d = null; } }
  d = M.migrar(d);
  if (d) {
    const novo = M.novo();
    S = M.sanear({ ...novo, ...d });
  }
  const e = S.fase === 'caso' && S.casos[S.atual];
  if (e && !e.resultado) { modal = e.verEco && (S.antes?.[S.atual] || S.ecos?.[S.atual]?.length) ? 'eco' : null; premissa = !!e.verFala; }
  // Último recurso: se nem assim a tela monta, começa de novo (o recorde fica à parte).
  try { desenha(); } catch (erro) { console.warn('partida salva descartada', erro); S = M.novo(); modal = null; premissa = false; desenha(); }
  // Depois de recarregar, o histórico pode estar mais fundo que a tela.
  const sobra = (history.state?.n || 0) - nivel();
  if (sobra > 0) history.go(-sobra); else marcaHistorico();
}
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(retomar) : retomar(window.claude?.hot?.data);
})();
