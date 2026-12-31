// node prototype/teste.js
const fs = require('node:fs'), path = require('node:path');
for (const f of ['arte.js', 'caso.js', 'interprete.js', 'semantica.js', 'vendas.js', 'motor.js', 'carreira.js', 'boneco.js']) require('./' + f);
for (const f of fs.readdirSync(path.join(__dirname, 'casos')).filter((f) => f.endsWith('.js'))) require('./casos/' + f);
require('./vozes.js'); require('./regras.js'); require('./temporada.js');
const assert = require('node:assert'); const { motor: M, casos, interpretar } = globalThis.RP;
const ok = (s, onde) => assert(typeof s === 'string' && s.length > 150 && !/NaN|undefined/.test(s), onde);
for (const c of M.lista()) {
  ok(c.capa(), c.id + ' capa'); ok(c.autor.retrato('neutro'), c.id + ' retrato');
  for (const k of ['saudacao', 'porque', 'gostei', 'duvida', 'cansou', 'refiz', 'ideia']) assert(c.autor[k], c.id + ' ' + k);
  for (const [id, q] of Object.entries(c.quadros)) {
    assert(q.comento, `${c.id} ${id} sem comento`);
    const dim = q.t === 'meio' ? [156, 195] : [320, 200];
    for (const e of [{}, { estado: { ideia: 'kaiju' } }, ...(q.opcoes || []).map((o) => ({ estado: o.muda }))]) ok(M.desenho(c, id, e, dim).svg, `${c.id} ${id}`);
  }
  // Sem mexer, os erros ficam; com a opção certa, saem todos; publicar sem estragos esgota
  let S = M.novo(); M.abrirCaso(S, c.id); assert.equal(M.publicar(S).restantes, c.erros.length, c.id);
  S = M.novo(); M.abrirCaso(S, c.id);
  for (const er of c.erros) {
    const q = c.quadros[er.quadro], i = q.opcoes.findIndex((o) => !o.quebra && !o.ousada && (() => { const m = { ...q.estado, ...o.muda }; return er.certo(m, o.fala ?? q.fala); })());
    assert(i >= 0, `${c.id} ${er.quadro} sem conserto`); M.abrirQuadro(S, er.quadro); M.escolher(S, i);
  }
  const r = M.publicar(S); assert.equal(r.restantes, 0, c.id); assert.equal(r.estragos, 0, c.id); assert.equal(r.passo, 1);
  // Edições seguintes: montam, desenham e dá para consertar, com qualquer memória
  for (const edicao of [2, 3, 4, 5])   for (const mem of [{ erradas: [], ousou: [], ideias: [], estilo: false, passo: 1 }, { erradas: c.erros.map((e) => e.quadro), ousou: [], ideias: ['kaiju'], estilo: true, passo: -1 }, { erradas: [], ousou: ['4-3'], ideias: [], estilo: false, passo: 0 }]) {
    const E = M.novo(); E.edicao = edicao; E.memoria[c.id] = mem;
    E.semente = 7; const d = M.caso(E, c.id); assert.notEqual(d.capitulo, c.capitulo);
    for (const er of d.erros) assert(er.dica, `${c.id} ed${edicao} ${er.quadro} sem dica`);
    // O enquadramento pedido pelo autor existe, se atende com a opção e rende comentário próprio
    { const P = M.novo(); P.semente = 7; P.edicao = edicao; P.memoria[c.id] = mem; M.abrirCaso(P, c.id); const pq = d.pedeEnquadre; assert(pq && d.quadros[pq.quadro], `${c.id} ed${edicao} sem pedido`);
      const i = d.quadros[pq.quadro].opcoes.findIndex((o) => o.id === pq.id); assert(i >= 0); M.abrirQuadro(P, pq.quadro); assert.equal(P.casos[c.id].chat.at(-1).texto, pq.fala); M.escolher(P, i); assert(P.casos[c.id].chat.some((m) => m.texto === pq.obrigado));
      assert(M.publicar(P).cartas.some((k) => k.texto === pq.post[1])); }
    for (const [id, q] of Object.entries(d.quadros)) { assert(q.comento, `${c.id} ed${edicao} ${id}`); const dim = q.t === 'meio' ? [156, 195] : [320, 200]; for (const e of [{}, ...q.opcoes.map((o) => ({ estado: o.muda }))]) ok(M.desenho(d, id, e, dim).svg, `${c.id} ed${edicao} ${id}`); }
    M.abrirCaso(E, c.id); assert.equal(M.publicar(E).restantes, d.erros.length, `${c.id} ed${edicao} sem mexer`);
    delete E.casos[c.id]; M.abrirCaso(E, c.id);
    for (const er of d.erros) {
      const q = d.quadros[er.quadro], i = q.opcoes.findIndex((o) => !o.quebra && er.certo({ ...q.estado, ...o.muda }, o.fala ?? q.fala));
      assert(i >= 0, `${c.id} ed${edicao} ${er.quadro} sem conserto`); M.abrirQuadro(E, er.quadro); M.escolher(E, i);
    }
    const res = M.publicar(E); assert.equal(res.restantes + res.estragos, 0, `${c.id} ed${edicao}`);
  }
  // Estilo: o autor faz na hora e reclama; o clima cai (a partir do 2º capítulo aberto)
  const outro = M.lista().find((x) => x.id !== c.id).id;
  S = M.novo(); M.abrirCaso(S, outro); const s = M.abrirCaso(S, c.id); M.abrirQuadro(S, c.estilo.quadro); M.escolher(S, 0); assert(s.edits[c.estilo.quadro], c.id + ' estilo sem perguntar');
  assert.equal(s.paciencia, M.PACIENCIA - 2); assert.equal(M.publicar(S).estragos, 1);
  // No primeiro capítulo, o autor defende e o leitor sente falta, mas não custa paciência nem nota
  S = M.novo(); const p = M.abrirCaso(S, c.id); M.abrirQuadro(S, c.estilo.quadro); M.escolher(S, 0);
  assert.equal(p.paciencia, M.PACIENCIA); const rp = M.publicar(S); assert.equal(rp.estragos, 0); assert(rp.memoria.estilo); assert(rp.cartas.some((k) => k.texto === c.estilo.ruim[1]));
  // Todo erro tem a inquietação do primeiro degrau da pista
  for (const er of c.erros) assert(er.dica, `${c.id} ${er.quadro} sem dica`);
  console.log(`${c.serie}: ${Object.keys(c.quadros).length} quadros, ${c.erros.length} erros. Certo.`);
}
// Só passa de edição com os três publicados, e o que foi publicado vai junto
{ const S = M.novo(); assert(!M.proximaEdicao(S)); for (const c of M.lista()) { M.abrirCaso(S, c.id); M.publicar(S); } S.notas[1] = { valor: 9 }; assert(M.proximaEdicao(S)); assert.equal(S.edicao, 2); assert.equal(S.memoria.farol.erradas.length, 3); assert(!M.proximaEdicao(S)); }
{ const S = M.novo(); for (const c of M.lista()) { M.abrirCaso(S, c.id); M.publicar(S); delete S.casos[c.id].resultado.memoria; } S.notas[1] = { valor: 9 }; M.proximaEdicao(S); assert.notEqual(M.caso(S, 'farol').capitulo, casos.farol.capitulo); }
// Cinco edições: o cânone atravessa, e a capa (a partir da 2ª) conta em dobro
{ const S = M.novo(); const joga = () => { for (const c of M.lista()) { M.abrirCaso(S, c.id); M.publicar(S); } };
  assert(!M.escolherCapa(S, 'farol'), 'sem capa na estreia'); joga();
  S.notas[1] = { valor: 9 }; assert(M.proximaEdicao(S)); assert.equal(S.capa, null);
  assert(M.escolherCapa(S, 'farol')); M.abrirCaso(S, 'farol'); M.publicar(S); assert(S.casos.farol.resultado.capa); assert(!M.escolherCapa(S, 'punho')); joga();
  const n = M.fechamento(S, () => .5); assert.equal(n.series.find((x) => x.id === 'farol').vezes, 2); delete S.notas[2];
  S.notas[2] = { valor: 9 }; assert(M.proximaEdicao(S)); assert.equal(S.edicao, 3);
  assert.equal(M.caso(S, 'farol').canon.raspou, false); assert.equal(M.caso(S, 'punho').canon.dono, 'daigo'); joga();
  for (const e of [4, 5]) { delete S.notas[e - 1]; S.notas[e - 1] = { valor: 9 }; assert(M.proximaEdicao(S)); assert.equal(S.edicao, e); joga(); }
  assert(!M.proximaEdicao(S)); assert.equal(S.historico.length, 15); }
// Texto livre: erro de digitação, ajuda e cumprimento
{ const S = M.novo(); const e = M.abrirCaso(S, 'cozinha'); M.abrirQuadro(S, '1-1');
  M.enviar(S, 'o que posso fazer?'); assert(M.caso(S, 'cozinha').autor.voz.ajuda.includes(e.chat.at(-1).texto)); M.enviar(S, 'oi'); assert(/Oi/.test(e.chat.at(-1).texto));
  M.enviar(S, 'deixa minguatne'); assert.equal(e.edits['1-1'].estado.lua, 'minguante', 'digitação torta'); }
// Nota da edição: tudo errado leva à falência; tudo certo, não
{ const joga = (conserta) => { const S = M.novo(); for (const c of M.lista()) { const s = M.abrirCaso(S, c.id); if (conserta) for (const er of c.erros) { const o = c.quadros[er.quadro].opcoes.find((o) => { const m = M.montar(c, er.quadro, { estado: o.muda, fala: o.fala }); return !o.quebra && er.certo(m.estado, m.fala); }); s.edits[er.quadro] = { estado: o.muda, ...(o.fala !== undefined ? { fala: o.fala } : {}) }; } M.publicar(S); } return S; };
  for (const sorte of [0, .5, .999]) {
    const mal = joga(false), bem = joga(true);
    // Na primeira vez abaixo da mínima vem o aviso; na segunda, a revista fecha
    assert(M.fechamento(mal, () => sorte).valor < 3); assert(!M.faliu(mal)); assert.equal(mal.aviso, 1); assert(M.proximaEdicao(mal));
    for (const c of M.lista()) { M.abrirCaso(mal, c.id); M.publicar(mal); }
    assert(M.fechamento(mal, () => sorte).valor < M.minima(mal)); assert(M.faliu(mal)); assert(!M.proximaEdicao(mal));
    assert(M.fechamento(bem, () => sorte).valor >= 8); assert(!M.faliu(bem)); assert(M.proximaEdicao(bem));
  } }
// Pista aponta um tropeço e custa nota; o que sai impresso vira frase para o jogador
{ const S = M.novo(); M.abrirCaso(S, 'punho'); assert.equal(M.pista(S).quadro, '2-3'); M.pista(S); assert.equal(S.casos.punho.pistas.length, 1);
  M.publicar(S); assert(M.ecos(M.caso(S, 'punho'), S.casos.punho.resultado.memoria).some((l) => /vidro é dele/.test(l))); }
// Depois de uma revisão ruim o autor chega receoso; depois de uma limpa, confiante
{ const S = M.novo(); S.edicao = 2; const mem = { erradas: ['a', 'b'], ousou: [], ideias: [], estilo: false, passo: -1, capa: false };
  S.memoria = { farol: mem }; assert.equal(M.caso(S, 'farol').autor.postura, 'receio'); S.memoria = { farol: { ...mem, erradas: [], passo: 1 } }; assert.equal(M.caso(S, 'farol').autor.postura, 'confia'); }
// Chateado: todo autor tem as falas, o rosto fecha e o comentário muda; a revista mal também derruba quem não foi mal
for (const c of M.lista()) for (const [passo, clima] of [[-1, 'receio'], [1, 'confia']]) {
  const S = M.novo(); S.edicao = 2; S.memoria[c.id] = { erradas: [], ousou: [], ideias: [], estilo: false, passo };
  const d = M.caso(S, c.id), s = M.abrirCaso(S, c.id), qid = Object.keys(d.quadros)[0];
  for (const k of ['rotulo', 'porque', 'cansou', 'ideia', 'estranha', 'ufa', 'fica', 'voltei', 'oi', 'abre']) assert(d.autor[k], `${c.id} ${clima} ${k}`);
  M.abrirQuadro(S, qid); assert(d.autor.abre.some((a) => s.chat.at(-1).texto.startsWith(a)), c.id + ' comentário');
  assert.equal(s.chat.at(-1).humor, clima === 'receio' ? 'triste' : 'sorriso', c.id + ' rosto');
}
{ const S = M.novo(); S.edicao = 2; S.memoria.farol = { erradas: [], ousou: [], ideias: [], estilo: false, passo: 0 }; assert(!M.caso(S, 'farol').autor.postura); S.notas[1] = { valor: 4 }; assert.equal(M.caso(S, 'farol').autor.postura, 'receio'); }
// A frase digitada nunca vai para o quadro; o pedido é feito na hora, sem "tem certeza?"
{ const S = M.novo(); M.abrirCaso(S, 'farol'); const s = S.casos.farol, ult = () => s.chat.at(-1).texto;
  M.abrirQuadro(S, '1-1');
  M.enviar(S, 'não era pra estar de noite?'); assert.equal(s.edits['1-1'].estado.ceu, 'noite');
  M.enviar(S, 'não era pra estar de noite'); assert(!s.edits['1-1']?.estado?.ceu);
  M.enviar(S, 'deixa de noite'); assert.equal(s.edits['1-1'].estado.ceu, 'noite');
  M.desfazer(S); M.enviar(S, 'sei lá, tá estranho isso'); assert(!s.edits['1-1'], 'não pode colar no quadro'); assert(!/posso mexer|\?.*, .* ou /.test(ult()), 'não entrega o cardápio');
  M.enviar(S, 'não deixa de noite'); assert(!s.edits['1-1']); }
// Nas edições seguintes há mais ações, a ordem varia e o que foi impresso volta no "anteriormente"
{ const S = M.novo(); for (const c of M.lista()) { M.abrirCaso(S, c.id); M.publicar(S); }
  M.abrirCaso; S.notas[1] = { valor: 9 }; assert(M.proximaEdicao(S)); assert.equal(S.antes.farol.length, 3);
  const d = M.caso(S, 'punho'), n = d.quadros['1-1'].opcoes.length; assert(n > casos.punho.quadros['1-1'].opcoes.length); assert(Object.keys(d.quadros).length > Object.keys(casos.punho.quadros).length - 8);
  M.abrirCaso(S, 'punho'); M.abrirQuadro(S, '1-1'); M.enviar(S, 'chega perto'); assert.equal(S.casos.punho.edits['1-1'].estado.enquadra, 'perto');
  let primeiro = 0, total = 0; for (const c of M.lista()) { const s = M.abrirCaso(S, c.id); for (const er of M.caso(S, c.id).erros) { M.abrirQuadro(S, er.quadro); const q = M.caso(S, c.id).quadros[er.quadro], ops = M.opcoes(S, er.quadro); total++; if (er.certo({ ...q.estado, ...q.opcoes[ops[0].i].muda }, q.opcoes[ops[0].i].fala ?? q.fala)) primeiro++; } }
  assert(primeiro < total * .6, `a certa vem primeiro em ${primeiro}/${total}`); console.log(`Edição 2: a certa vem primeiro em ${primeiro} de ${total}.`); }
// Na estreia, um envelope por vez; o que um jogo salvo já abriu continua aberto
{ const S = M.novo(); assert.deepEqual(M.lista().map((c) => c.id), ['cozinha', 'punho', 'farol']);
  assert(M.liberado(S, 'cozinha') && !M.liberado(S, 'punho') && !M.liberado(S, 'farol'));
  M.abrirCaso(S, 'cozinha'); M.publicar(S); assert(M.liberado(S, 'punho') && !M.liberado(S, 'farol'));
  const V = M.novo(); M.abrirCaso(V, 'farol'); assert(M.liberado(V, 'farol')); S.edicao = 2; assert(M.liberado(S, 'farol')); }
// A prova de teste: um erro, fora da mesa, e não custa paciência
{ const S = M.novo(); const s = M.abrirCaso(S, 'prova'), c = M.caso(S, 'prova'); assert.equal(c.erros.length, 1); assert(!M.lista().includes(c));
  for (const id in c.quadros) ok(M.desenho(c, id, {}, [320, 180]).svg, 'prova ' + id);
  M.abrirQuadro(S, '1-3'); M.escolher(S, M.opcoes(S, '1-3')[0].i); delete s.edits['1-3'];
  M.abrirQuadro(S, '1-2'); M.escolher(S, c.quadros['1-2'].opcoes.findIndex((o) => o.id === 'cabo')); const r = M.publicar(S); assert.equal(r.restantes + r.estragos, 0);
  M.abrirCaso(S, 'cozinha'); assert(S.casos.cozinha.primeiro, 'a prova não conta como capítulo'); }
// Nada é barrado: qualquer opção de qualquer quadro entra na hora, sem pergunta, mesmo com o clima no chão
for (const c of M.lista()) { const S = M.novo(), s = M.abrirCaso(S, c.id), d = M.caso(S, c.id);
  for (const qid in d.quadros) { M.abrirQuadro(S, qid);
    for (const o of M.opcoes(S, qid)) { delete s.edits[qid]; s.paciencia = 0; const n = s.chat.length; M.escolher(S, o.i); assert(s.chat.length > n + 1 && s.chat.at(-1).de !== 'eu', `${c.id} ${qid} ${o.rotulo}`); assert(M.opcoes(S, qid).length >= 6, `${c.id} ${qid}: poucas opções`); } } }
// A reação é temperamento, não gabarito; o clima sobe e desce, sem repetir pontos no mesmo assunto
for (const c of M.lista()) { assert(c.autor.voz, c.id + ' voz');
  for (const k of ['amou', 'topou', 'odiou', 'farto', 'estilo', 'desfez', 'opina', 'elogio', 'ofensa', 'desculpa', 'boiou', 'qual', 'nao_tem', 'ja', 'ajuda', 'dica']) assert(c.autor.voz[k]?.length, `${c.id} voz ${k}`); }
{ const S = M.novo(), s = M.abrirCaso(S, 'punho'); M.abrirQuadro(S, '1-1');
  M.enviar(S, 'que lixo'); assert.equal(s.paciencia, M.PACIENCIA - 1); M.enviar(S, 'que lixo'); assert.equal(s.paciencia, M.PACIENCIA - 1);
  M.enviar(S, 'foi mal'); assert.equal(s.paciencia, M.PACIENCIA); }
// Quando vocês se entendem, o autor conta sozinho o que o incomoda, uma vez só
{ const S = M.novo(), s = M.abrirCaso(S, 'cozinha'), c = M.caso(S, 'cozinha'); s.paciencia = M.MAXIMO - 1; M.abrirQuadro(S, '1-1'); M.gostei(S);
  assert(c.erros.some((e) => s.chat.at(-1).texto.includes(e.dica))); const n = s.chat.filter((m) => m.texto?.startsWith(c.autor.voz.dica)).length;
  M.abrirQuadro(S, '1-2'); M.gostei(S); assert.equal(s.chat.filter((m) => m.texto?.startsWith(c.autor.voz.dica)).length, n); }
// Pista em degraus: grátis, -0,1 e -0,3, cobrando o mais alto de cada erro
{ const custo = (niveis) => { const S = M.novo(); for (const c of M.lista()) { M.abrirCaso(S, c.id); if (c.id === 'punho') for (const n of niveis) M.pista(S, n); M.publicar(S); } return M.fechamento(S, () => .5).dicas; };
  assert.equal(custo([1]), 0); assert.equal(custo([1, 2]), -.1); assert.equal(custo([2, 3]), -.3); assert.equal(custo([3]), -.3); }
// "Deixar assim" é só anotação; o fio mostra só o quadro em foco
{ const S = M.novo(); const s = M.abrirCaso(S, 'cozinha'); M.abrirQuadro(S, '1-1'); M.porque(S); M.abrirQuadro(S, '1-2'); M.deixar(S); assert(s.vistos['1-2']); assert.equal(M.publicar(S).estragos, 0);
  const f = M.fio(s.chat, '1-1'); assert.equal(f.filter(Boolean).length, 4); assert(!f[0]); }
// Toda mexida tem eco no mural, e o que o editor fez vem primeiro
{ const S = M.novo(); M.abrirCaso(S, 'cozinha'); M.abrirQuadro(S, '1-2'); M.enviar(S, 'sorrindo'); const r = M.publicar(S); assert.equal(r.cartas[0].quadro, '1-2'); assert.equal(r.cartas[0].tipo, 'neutro'); }
// Invenção entra na hora, e sempre dá para tirar
{ for (const frase of ['A personagem precisa segurar a faca pelo cabo. Essa onda do mar tem que sair', 'essa onda tem que sair', 'tira a onda', 'não era pra ter essa onda', 'tira isso']) {
    const S = M.novo(); M.abrirCaso(S, 'prova'); const s = S.casos.prova, q = M.caso(S, 'prova').erros[0].quadro; M.abrirQuadro(S, q);
    M.enviar(S, 'coloca uma onda'); assert.equal(s.edits[q].estado.ideia, 'desastre');
    M.enviar(S, frase); assert(!s.edits[q]?.estado?.ideia, frase); } }
// A mancha é da história: antes de limpar, o autor diz por quê
for (const [caso, q] of [['prova', '1-1'], ['cozinha', '1-3']]) { const S = M.novo(), s = M.abrirCaso(S, caso); M.abrirQuadro(S, q); M.enviar(S, 'limpa a página');
  assert(s.chat.some((m) => /mancha da mãe/.test(m.texto || ''))); assert.equal(s.edits[q].estado.mancha, false);
  M.enviar(S, 'por quê?'); assert.match(s.chat.at(-1).texto, /a mãe manchou/); }
// Pedido fora da história: ele diz que não vê sentido e faz, sem perguntar; conserto nunca leva esse aviso
for (const c of M.lista()) { const S = M.novo(), s = M.abrirCaso(S, c.id), d = M.caso(S, c.id), qid = Object.keys(d.quadros)[0], falas = [...c.autor.voz.estranho, ...c.autor.voz.estranho_bom];
  M.abrirQuadro(S, qid); M.escolher(S, d.quadros[qid].opcoes.findIndex((o) => o.id === 'inv_fantasma')); assert.equal(s.edits[qid].estado.ideia, 'fantasma'); assert(c.autor.voz['aposta_' + globalThis.RP.vendas.encaixe(d, c.id, qid, 'fantasma').nivel].some((t) => s.chat.some((m) => m.texto?.startsWith(t))), c.id + ' reação à invenção');
  for (const er of d.erros) for (const o of d.quadros[er.quadro].opcoes) if (er.certo({ ...d.quadros[er.quadro].estado, ...o.muda }, o.fala ?? d.quadros[er.quadro].fala) && !/^(inv|cen)_/.test(o.id)) {
    s.edits = {}; M.abrirQuadro(S, er.quadro); const n = s.chat.length; M.escolher(S, d.quadros[er.quadro].opcoes.indexOf(o)); assert(!s.chat.slice(n).some((m) => falas.includes(m.texto)), `${c.id} ${er.quadro} ${o.id}: conserto chamado de sem sentido`); } }
// Variações novas também se pedem por escrito
for (const [caso, q, frase, chave, valor] of [['cozinha', '3-1', 'bota um fogo baixinho', 'fogo', 'baixo'], ['cozinha', '3-1', 'quero labareda', 'fogo', 'alto'], ['cozinha', '1-1', 'duas luas', 'lua', 'duas'], ['farol', '1-1', 'poe um temporal', 'ceu', 'tempestade'], ['farol', '1-1', 'leva essa cena pro cais', 'cena', 'cais'], ['farol', '1-1', 'coloca um robo', 'ideia', 'maquina'], ['punho', '2-1', 'aumenta o barulho', 'som', 'BOOOM'], ['punho', '2-1', 'poe linhas demais', 'linhas', 'muitas']]) {
  const S = M.novo(), s = M.abrirCaso(S, caso); M.abrirQuadro(S, q); M.enviar(S, frase); assert.equal(s.edits[q]?.estado?.[chave], valor, `${caso} ${q} "${frase}"`); }
// Pedir o que já está assim não faz o contrário; "cair" vale mais que o "golpe" do contexto; desfazer volta um passo
{ const S = M.novo(), s = M.abrirCaso(S, 'cozinha'); M.abrirQuadro(S, '2-2'); const antes = JSON.stringify(s.edits); M.enviar(S, 'acende o fogo'); assert.equal(JSON.stringify(s.edits), antes, 'acender o que está aceso'); }
{ const S = M.novo(), s = M.abrirCaso(S, 'punho'); M.abrirQuadro(S, '5-2'); M.enviar(S, 'o tora levou o golpe, ele tem que cair'); assert.equal(s.edits['5-2'].estado.pose, 'caindo');
  M.enviar(S, 'coloca um robo'); M.desfazer(S); assert.deepEqual(s.edits['5-2'].estado, { pose: 'caindo' }, 'desfez só o último'); M.desfazer(S); assert(!s.edits['5-2']); }
// A lembrança que veio impressa no quadro sai pela carta e pelo pedido digitado
{ let feito = 0; for (let semente = 1; semente <= 200 && !feito; semente++) { const S = M.novo(); S.semente = semente; S.edicao = 5; S.memoria.farol = { erradas: [], ousou: [], ideias: [], passo: 0 };
    const er = M.caso(S, 'farol').erros.find((e) => e.peca === 'voltoulembranca'); if (!er) continue; feito++;
    const s = M.abrirCaso(S, 'farol'); M.abrirQuadro(S, er.quadro); M.enviar(S, 'tira a lembrança'); assert.equal(s.edits[er.quadro]?.estado?.atmosfera, null); assert.equal(M.publicar(S).estragos, 0); }
  assert(feito, 'peça da lembrança nunca saiu'); }
// Temporada sorteada: em qualquer semente, cânone e edição, todo erro tem conserto e os consertos juntos não se estragam
{ const R = globalThis.RP, mesma = (a) => JSON.stringify(a);
  const fixa = (d, er, edits) => { const q = d.quadros[er.quadro], todas = [...q.opcoes, { muda: { atmosfera: 'lembranca' } }, { muda: { enquadra: 'espelho' } }];
    for (const o of todas) { if (o.quebra || o.ousada) continue; const edit = M.montar(d, er.quadro, { estado: o.muda, fala: o.fala }); if (er.certo(edit.estado, edit.fala)) return { estado: o.muda, ...(o.fala !== undefined ? { fala: o.fala } : {}) }; } return null; };
  const contas = {}, pecas = {};
  for (let semente = 1; semente <= 300; semente++) for (const c of M.lista()) for (const edicao of [2, 3, 4, 5]) {
    const liga = semente % 2 === 0, mem = { erradas: semente % 3 ? [] : ['2-1'], ousou: [], ideias: semente % 5 ? [] : ['kaiju'], estilo: false, passo: 0, raspou: liga, semSombra: liga, dono: liga ? 'tora' : 'daigo' };
    const S = M.novo(); S.semente = semente; S.edicao = edicao; S.memoria[c.id] = mem;
    const d = M.caso(S, c.id), onde = `semente ${semente} ${c.id} ed${edicao}`;
    assert.equal(d.erros.length, R.temporada.PLANO[edicao].total, `${onde}: ${d.erros.length} erros`);
    assert.equal(new Set(d.erros.map((e) => e.quadro)).size, d.erros.length, onde + ': dois erros no mesmo quadro');
    assert(d.pegadinhas.length >= 1, onde + ': sem alarme falso');
    const s = M.abrirCaso(S, c.id);
    for (const p of d.pegadinhas) { const q = d.quadros[p.quadro]; assert(p.certo(q.estado, q.fala), `${onde}: alarme falso ${p.peca} nasce errado`); assert(q.opcoes.some((o) => o.quebra), `${onde}: mexer em ${p.peca} não custa`); assert(!d.erros.some((e) => e.quadro === p.quadro)); }
    for (const er of d.erros) {
      const q = d.quadros[er.quadro]; assert(!er.certo(q.estado, q.fala || []), `${onde}: ${er.peca || er.quadro} nasce certo`);
      assert(er.dica && er.ok && er.ruim, onde);
      const e = fixa(d, er, s.edits); assert(e, `${onde}: ${er.peca || er.quadro} sem conserto`);
      // O conserto também precisa sobreviver ao salvar e recarregar
      s.edits[er.quadro] = JSON.parse(mesma(e));
      const num = /página (\d+)/.exec(er.dica); if (num) assert(Number(num[1]) < Number(er.quadro.split('-')[0]), `${onde}: o quadro de comparação vem antes`);
    }
    const res = M.publicar(S); assert.equal(res.restantes, 0, onde); assert.equal(res.estragos, 0, `${onde}: ${res.cartas.filter((k) => k.tipo === 'ruim').map((k) => k.quadro + ' ' + k.texto)}`);
    delete S.casos[c.id]; M.abrirCaso(S, c.id); assert.equal(M.publicar(S).restantes, d.erros.length, onde + ': sem mexer');
    contas[edicao] = contas[edicao] || [0, 0]; contas[edicao][0] += d.erros.filter((e) => !e.cruzado).length; contas[edicao][1] += d.erros.length;
    if (edicao === 4) (pecas[c.id] = pecas[c.id] || new Set()).add(mesma(d.erros.map((e) => e.peca).sort()));
    if (semente <= 12) for (const [id, q] of Object.entries(d.quadros)) { assert(q.comento, onde); const dim = q.t === 'meio' ? [156, 195] : [320, q.t === 'alto' ? 260 : 180]; for (const e of [{}, ...q.opcoes.map((o) => ({ estado: o.muda }))]) ok(M.desenho(d, id, e, dim).svg, `${onde} ${id}`); }
    // A mesma semente dá o mesmo capítulo
    const T = M.novo(); T.semente = semente; T.edicao = edicao; T.memoria[c.id] = { ...mem, extra: 1 }; assert.equal(mesma(M.caso(T, c.id).erros.map((e) => [e.quadro, e.peca])), mesma(d.erros.map((e) => [e.quadro, e.peca])), onde + ': não repetiu');
  }
  for (const id in pecas) assert(pecas[id].size > 20, `${id}: temporadas pouco variadas (${pecas[id].size})`);
  // A fatia resolvida só olhando o balão e o próprio quadro cai a cada edição (na 1ª é 100%)
  let antes = 1; for (const e of [2, 3, 4, 5]) { const parte = contas[e][0] / contas[e][1]; assert(parte < antes, `ed${e}: ${parte}`); antes = parte; console.log(`Edição ${e}: ${Math.round(parte * 100)}% dos erros no próprio quadro.`); }
}
// A bíblia diz o que vale em toda edição depois da primeira, e a mínima sobe
{ const R = globalThis.RP.regras, S = M.novo(); S.semente = 3;
  for (const c of M.lista()) assert(R.biblia(S, c.id).fatos.length);
  for (const e of [2, 3, 4, 5]) { S.edicao = e; for (const c of M.lista()) { S.memoria[c.id] = { erradas: [], ousou: [], ideias: [], passo: 0, raspou: false, semSombra: false, dono: 'daigo' }; assert(R.biblia(S, c.id).impresso.length, `${c.id} ed${e}: bíblia sem o que já saiu`); } assert(R.minima(e) > R.minima(e - 1)); assert(R.regrasAte(e).length > R.regrasAte(e - 1).length); }
}
// Apostas e vendas
{ const V = globalThis.RP.vendas;
  for (const F in V.CHANCES) assert.equal(V.CHANCES[F].reduce((a, b) => a + b), 100, F);
  // Cada autor sabe dizer o ânimo, o motivo de cada invenção e o peso do tema e do quadro
  for (const c of M.lista()) for (const k of ['aposta_alto', 'aposta_medio', 'aposta_baixo', 'palco_tema', 'palco_acao', 'palco_estilo', 'motivo_kaiju', 'motivo_animal', 'motivo_fantasma', 'motivo_maquina', 'motivo_desastre', 'motivo_explosao']) assert(c.autor.voz[k]?.length >= 2, `${c.id} voz ${k}`);
  // Os quadros de ação listados existem
  const enc = (id, qid, k) => V.encaixe(casos[id], id, qid, k).F;
  assert.equal(enc('farol', '1-1', 'kaiju'), -2); assert.equal(enc('farol', '4-2', 'fantasma'), 2); assert.equal(enc('farol', '6-3', 'fantasma'), 1); assert.equal(enc('cozinha', '1-1', 'animal'), 2); assert.equal(enc('punho', '2-1', 'explosao'), 2);
  const jogar = (semente, caso, postos, extra = () => {}) => { const S = M.novo(); S.semente = semente; const s = M.abrirCaso(S, caso); for (const [q, k] of postos) { M.abrirQuadro(S, q); M.escolher(S, M.caso(S, caso).quadros[q].opcoes.findIndex((o) => o.id === 'inv_' + k)); } extra(S, s); return [S, M.publicar(S)]; };
  // Só invenção sorteia
  assert.equal(jogar(1, 'punho', [], (S) => { M.abrirQuadro(S, '1-1'); M.enviar(S, 'deixa sombrio'); })[1].aposta, null);
  // A semente manda: desfazer, repetir ou trocar de ordem não muda o sorteio
  const a = jogar(7, 'punho', [['1-1', 'kaiju']])[1].aposta;
  assert.deepEqual(jogar(7, 'punho', [['1-1', 'kaiju']], (S) => { M.desfazer(S); M.escolher(S, M.caso(S, 'punho').quadros['1-1'].opcoes.findIndex((o) => o.id === 'inv_kaiju')); })[1].aposta, a);
  assert.deepEqual(jogar(7, 'punho', [['2-1', 'animal'], ['1-1', 'kaiju']])[1].aposta.k, 'kaiju', 'vale a primeira na ordem dos quadros');
  // Em muitas sementes saem os quatro desfechos, e melhor encaixe nunca piora o mesmo sorteio
  const vistos = new Set(); for (let n = 1; n < 200; n++) { vistos.add(jogar(n, 'punho', [['1-1', 'kaiju']])[1].aposta.saida); for (let F = -2; F < 2; F++) assert(V.saida(F + 1, n / 200) >= V.saida(F, n / 200)); }
  assert.equal(vistos.size, 4);
  // Só o que deu certo volta; o que deu errado fica para trás
  for (let n = 1; n < 60; n++) { const [, r] = jogar(n, 'farol', [['1-1', 'kaiju']]); assert.deepEqual(r.memoria.ideias, r.aposta.saida >= 2 ? ['kaiju'] : []); assert(r.cartas.filter((k) => k.quadro === '1-1').length >= 2); }
  // Cada invenção a mais pesa 0,2 na nota e 3% nas vendas; dois erros passando cortam o ganho pela metade
  let n = 1; while (jogar(n, 'punho', [['1-1', 'kaiju']])[1].aposta.saida < 2) n++;
  const um = jogar(n, 'punho', [['1-1', 'kaiju']])[1].aposta, dois = jogar(n, 'punho', [['1-1', 'kaiju'], ['2-1', 'animal']])[1].aposta;
  assert.equal(dois.extras, 1); assert(Math.abs(um.nota - dois.nota - .2) < 1e-9 && Math.abs(um.vendas - dois.vendas - .03) < 1e-9);
  assert.equal(um.nota, [-1, -.4, .4, 1][um.saida] / 2);
  // Limites da edição
  const cap = (nota, vendas, capa) => ({ aposta: { nota, vendas }, capa });
  assert.deepEqual(V.edicao([cap(1, .15), cap(1, .15), cap(1, .15, true)], 9, 9), { nota: 1.5, fator: 1.6 });
  assert.deepEqual(V.edicao([cap(-1.4, -.18), cap(-1.4, -.18, true), cap(-1, -.12)], 9, 9), { nota: -2, fator: .6 });
  assert.equal(V.edicao([cap(1, .15, true)], 9, 9).fator, 1.3);
  assert.equal(V.edicao([cap(1, .15)], 2, 9).nota, 0, 'menos de um terço: sem ganho'); assert.equal(V.edicao([cap(1, .15)], 3, 9).nota, 1);
  // Clima: invenção nunca sobe (nem rende a confidência); desencaixada desce
  { const [, s] = (() => { const S = M.novo(), s = M.abrirCaso(S, 'punho'); s.paciencia = M.MAXIMO - 1; M.abrirQuadro(S, '1-1'); M.enviar(S, 'coloca um monstro'); M.enviar(S, 'poe uma explosao'); return [S, s]; })(); assert.equal(s.paciencia, M.MAXIMO - 1); assert(!s.confidencia); }
  { const S = M.novo(), s = M.abrirCaso(S, 'farol'); M.abrirQuadro(S, '1-1'); M.enviar(S, 'coloca um robo'); assert.equal(s.paciencia, M.PACIENCIA - 1); }
  // Mexer sem motivo em quadro certo: 0,15 cada, até 2; erro, pedido do autor e invenção não contam
  { const soltas = (fazer) => jogar(3, 'punho', [], fazer)[1].soltas;
    assert.equal(soltas((S) => { M.abrirQuadro(S, '1-1'); M.enviar(S, 'deixa sombrio'); }), 1);
    assert.equal(soltas((S) => { M.abrirQuadro(S, '2-3'); M.enviar(S, 'deixa sombrio'); }), 0, 'quadro com erro');
    assert.equal(jogar(3, 'punho', [['1-1', 'kaiju']])[1].soltas, 0, 'invenção');
    const S = M.novo(); for (const c of M.lista()) { const s = M.abrirCaso(S, c.id), erros = c.erros.map((e) => e.quadro); for (const q in c.quadros) if (!erros.includes(q) && q !== c.estilo.quadro) s.edits[q] = { estado: { atmosfera: 'chuva' } }; M.publicar(S); }
    const f = M.fechamento(S, () => .5); assert.equal(f.semMotivo, -2); assert(f.soltas > 13); }
  // Vendas: (2000 + 1200 × nota) × fator, somadas entre edições, com sorte presa à semente
  { const S = M.novo(); for (const c of M.lista()) { M.abrirCaso(S, c.id); M.publicar(S); } const f = M.fechamento(S);
    assert.equal(f.vendas, Math.round(2000 + 1200 * f.valor)); assert.equal(f.acumulado, f.vendas);
    delete S.notas[1]; assert.equal(M.fechamento(S).sorte, f.sorte); S.notas[1] = { valor: 9 }; assert(M.proximaEdicao(S)); assert(S.semente);
    for (const c of M.lista()) { M.abrirCaso(S, c.id); M.publicar(S); } const g = M.fechamento(S); assert.equal(g.acumulado, g.vendas + Math.round(2000 + 1200 * 9)); }
}
// Todo capítulo de toda edição tem tema na tabela das apostas
{ const fontes = fs.readFileSync(path.join(__dirname, 'vendas.js'), 'utf8');
  for (const c of M.lista()) for (const e of [1, 2, 3, 4, 5]) { const S = M.novo(); S.edicao = e; if (e > 1) S.memoria[c.id] = { erradas: [], ousou: [], ideias: [], estilo: false, passo: 0 }; const nome = M.caso(S, c.id).capitulo; assert(fontes.includes(`'${nome}'`), `sem encaixe: ${nome}`); } }
// Frases por quadro (corpus.js)
{ const corpus = require('./corpus.js'); assert(corpus.certas >= corpus.total - 1, corpus.erros.join('\n')); }
let certas = 0; const frases = require('./frases.json');
for (const [ctx, txt, esp] of frases) if (JSON.stringify(interpretar(txt, ctx)) === JSON.stringify(esp)) certas++;
console.log(`Frases: ${certas} de ${frases.length}.`);
// Edições 4 e 5: a maioria dos quadros fala, e nenhuma fala se repete no capítulo
{ const POOL = new Set(Object.values(globalThis.RP.temporada.FALAS).flatMap((s) => Object.values(s).flat()));
  for (const e of [4, 5]) for (const c of M.lista()) { let total = 0, mudos = 0;
    for (let s = 1; s <= 40; s++) { const S = M.novo(); S.semente = s; S.edicao = e; S.memoria[c.id] = { erradas: [], ousou: [], ideias: [], passo: 0 };
      const falas = [], daVez = []; for (const q of Object.values(M.caso(S, c.id).quadros)) { total++; if (!q.fala.length) mudos++; else falas.push(q.fala[0][1]); if (q.fala[0] && POOL.has(q.fala[0][1])) daVez.push(q.fala[0][1]); }
      const rep = daVez.filter((f, i) => daVez.indexOf(f) !== i); assert(!rep.length, `${c.id} ed${e} semente ${s}: fala repetida ${rep}`); }
    assert(mudos / total < .55, `${c.id} ed${e}: ${Math.round(100 * mudos / total)}% mudos`); } }
// Partida da versão anterior: segue da mesma edição, com as notas e a memória
{ const velha = { v: 6, fase: 'caso', atual: 'punho', edicao: 2, notas: { 1: { valor: 7 }, 2: { valor: 3 } }, memoria: { punho: { erradas: [], ousou: [], ideias: [], passo: 1 } }, historico: [{ caso: 'punho', edicao: 1 }, { caso: 'punho', edicao: 2 }], casos: { punho: {} }, aprendeu: true };
  const n = M.migrar(velha); assert.equal(n.v, 7); assert.equal(n.edicao, 2); assert.equal(n.fase, 'mesa'); assert.deepEqual(Object.keys(n.notas), ['1']); assert.equal(n.historico.length, 1); assert(n.semente !== undefined && n.memoria.punho);
  assert.equal(M.migrar({ v: 2, casos: {} }), null); assert.equal(M.migrar(null), null);
  for (const c of M.lista()) M.abrirCaso(n, c.id); }
// Pedidos digitados: palavra de verdade não vira outra, e os lados trocam de vários jeitos
{ const Sm = globalThis.RP.semantica, op = (id, rotulo, muda, palavras) => ({ id, rotulo, muda, palavras }), ler = (ops) => ops.map((o, i) => ({ op: o, i, k: Sm.chave(o) }));
  const q = ler([op('jan_salaChuva', 'Chuva na janela', { cena: 'salaChuva' }, ['chuva na janela']), op('chuva', 'Chovendo', { atmosfera: 'chuva' }, ['chuva'])]);
  assert.equal(Sm.entender('chuva na janela', q).fazer[0].op.id, 'jan_salaChuva');
  const l = ler([op('lado', 'Trocar os lados', { lado: false }, ['troca o lado'])]);
  for (const f of ['Trocar os lados', 'troca de lado', 'inverte os lados', 'o farol está do lado errado', 'esse braço está invertido', 'é do outro lado']) assert.equal(Sm.entender(f, l).fazer[0]?.op.id, 'lado', f); }
// Recusar o que está no quadro sem dizer o que quer também vale, e a resposta sai em português certo
{ const Sm = globalThis.RP.semantica, op = (id, muda) => ({ id, rotulo: id, muda }), ler = (ops, atual) => ops.map((o, i) => ({ op: o, i, k: Sm.chave(o), agora: o.id === atual }));
  const caras = ler([op('chorando', { cara: 'chorando' }), op('serio', { cara: 'neutro' }), op('bravo', { cara: 'bravo' })], 'chorando');
  for (const f of ['ela não chora', 'tira o choro', 'para de chorar']) assert.equal(Sm.entender(f, caras).fazer[0]?.op.id, 'serio', f);
  const ceu = ler([op('jan_salaNevoa', { cena: 'salaNevoa' }), op('noite', { cena: 'sala' }), op('jan_salaChuva', { cena: 'salaChuva' })], 'jan_salaNevoa');
  assert.equal(Sm.entender('tira a névoa', ceu).fazer[0]?.op.id, 'noite');
  const S = M.novo(), s = M.abrirCaso(S, 'cozinha'); M.abrirQuadro(S, '2-1'); for (let i = 0; i < 12; i++) M.enviar(S, 'mexe na faca');
  assert(!s.chat.some((m) => /\b(em|de) [oa]s? (faca|fogo|lua)/.test(m.texto || '')), 'contração'); }
// Plantão: depois da temporada vêm edições sem fim, com mínima crescente, capítulo novo e tudo consertável
{ const R = globalThis.RP.regras; const S = M.novo(); S.semente = 9; S.plantao = true; S.edicao = 5;
  const titulos = new Set(); let antes = R.minima(5);
  for (let e = 6; e <= 20; e++) {
    for (const c of M.lista()) { M.abrirCaso(S, c.id); M.publicar(S); }
    M.fechamento(S, () => .5); S.notas[S.edicao].valor = 9; assert(M.proximaEdicao(S), 'ed ' + e); assert.equal(S.edicao, e);
    assert(R.minima(e) >= antes && R.minima(e) <= 7.5); antes = R.minima(e); assert(R.memo(e).titulo);
    for (const c of M.lista()) { M.abrirCaso(S, c.id); const d = M.caso(S, c.id); assert.equal(d.erros.length, 6, `${c.id} ed${e}`); titulos.add(d.capitulo); assert(d.temaAposta); assert(R.biblia(S, c.id).fatos.length);
      for (const er of d.erros) assert(d.quadros[er.quadro].opcoes.some((o) => { if (o.quebra || o.ousada) return false; const m = M.montar(d, er.quadro, { estado: o.muda, fala: o.fala }); return er.certo(m.estado, m.fala); }), `${c.id} ed${e} ${er.peca} sem conserto`); }
  }
  assert.equal(titulos.size, 45, 'capítulos repetidos'); }
// Carreira: capítulo limpo, sequência, leitura por tipo, carimbos e a segunda chance
{ const K = globalThis.RP.carreira;
  const resolve = (S, pulando = () => false) => { for (const b of M.lista()) { const s = M.abrirCaso(S, b.id), c = M.caso(S, b.id);
      for (const er of c.erros) { if (pulando(b)) continue; const o = c.quadros[er.quadro].opcoes.find((o) => { if (o.quebra || o.ousada) return false; const m = M.montar(c, er.quadro, { estado: o.muda, fala: o.fala }); return er.certo(m.estado, m.fala); }); s.edits[er.quadro] = { estado: o.muda, ...(o.fala !== undefined ? { fala: o.fala } : {}) }; }
      M.publicar(S); } };
  const S = M.novo(); S.semente = 11; resolve(S); const n = M.fechamento(S, () => .5);
  assert(M.lista().every((c) => S.casos[c.id].resultado.limpo)); assert.equal(n.sequencia, 3); assert.equal(K.sequencia(S.historico), 3);
  assert.equal(n.vendas, Math.round((2000 + 1200 * n.valor) * 1.06), 'três limpos: +6% nas vendas');
  assert.deepEqual(n.leitura.tipos, { 'Desenho × fala': [n.total, n.total] }); assert(K.ganhos(S, n).includes('olho') && K.ganhos(S, n).includes('sozinho') && !K.ganhos(S, n).includes('serie'));
  assert(M.proximaEdicao(S)); resolve(S); const m = M.fechamento(S, () => .5); assert.equal(m.sequencia, 6); assert(K.ganhos(S, m).includes('serie') && K.ganhos(S, m).includes('isca'));
  assert(Object.keys(m.leitura.tipos).length > 1); assert.equal(Object.values(m.leitura.tipos).reduce((t, x) => t + x[1], 0), m.total); assert(!K.reabrir(S), 'só reabre quem faliu');
  // Pista paga quebra a limpeza; a inquietação grátis, não
  { const T = M.novo(); M.abrirCaso(T, 'punho'); M.pista(T, 1); assert(K.limpo(T.casos.punho, 0, 0, 0)); M.pista(T, 2); assert(!K.limpo(T.casos.punho, 0, 0, 0)); }
  // A prova de teste não conta na sequência
  assert.equal(K.sequencia([{ caso: 'prova', limpo: true }]), 0);
  // Falência: reabre a mesma edição, com o aviso de pé, outra semente e sem a nota que fechou a revista
  const F = M.novo(); F.semente = 5; const nada = () => { for (const c of M.lista()) { M.abrirCaso(F, c.id); M.publicar(F); } };
  nada(); M.fechamento(F, () => .5); assert(M.proximaEdicao(F)); nada(); M.fechamento(F, () => .5); assert(M.faliu(F)); assert(!K.ganhos(F, F.notas[2]).length);
  const nota1 = F.notas[1], memoria = JSON.stringify(F.memoria);
  assert(K.reabrir(F)); assert.equal(F.edicao, 2); assert.equal(F.aviso, 1); assert.equal(F.reimpressoes, 1); assert.notEqual(F.semente, 5); assert.deepEqual(F.casos, {}); assert(!F.notas[2]); assert.equal(F.notas[1], nota1); assert.equal(JSON.stringify(F.memoria), memoria); assert.equal(F.historico.length, 3);
  { const G = JSON.parse(JSON.stringify(F)); for (const c of M.lista()) { M.abrirCaso(G, c.id); M.publicar(G); } M.fechamento(G, () => .5); assert(M.faliu(G)); assert(!K.podeReabrir(G) && !K.reabrir(G), 'uma reabertura por edição'); }
  resolve(F); const v = M.fechamento(F, () => .5); assert(!M.faliu(F)); assert(K.ganhos(F, v).includes('volta')); assert(M.proximaEdicao(F));
  // Nota salva antes da carreira não quebra o balanço nem a leitura
  assert.equal(K.edicaoHTML(F, { valor: 5, pegos: 1, total: 2 }), ''); assert.deepEqual(K.ganhos(F, { valor: 9, pegos: 9, total: 9 }), []);
  assert(!/NaN|undefined/.test(K.balancoHTML(F) + K.edicaoHTML(F, v)));
  console.log('Carreira: certo.'); }
// Justiça: o conserto de todo erro muda o desenho ou a fala, o par de tempo/nocaute fecha o capítulo emendado,
// quem não tem o vidro não recebe peça que desenha o vidro no Daigo, e todas as peças novas saem em alguma semente
{ const FIM = ['janela', 'chuva', 'escuro', 'ceu', 'luto2', 'joelho', 'nocaute', 'estourou'], saiu = new Set();
  for (let semente = 1; semente <= 250; semente++) for (const c of M.lista()) for (const edicao of [2, 3, 4, 5, 8]) {
    const dono = semente % 2 ? 'daigo' : 'tora', S = M.novo(); S.semente = semente; S.edicao = edicao;
    S.memoria[c.id] = { erradas: [], ousou: [], ideias: [], passo: 0, raspou: !(semente % 3), semSombra: !(semente % 3), dono };
    const d = M.caso(S, c.id), ids = Object.keys(d.quadros), onde = `semente ${semente} ${c.id} ed${edicao}`;
    assert.equal(d.erros.length, globalThis.RP.temporada.PLANO[Math.min(edicao, 5)].total, onde);
    for (const x of [...d.erros, ...d.pegadinhas]) saiu.add(c.id + ':' + x.peca);
    if (c.id === 'punho' && d.canon.dono === 'tora') assert(![...d.erros, ...d.pegadinhas].some((x) => ['espelho', 'linhas', 'antes'].includes(x.peca)), onde + ': vidro no Daigo com o dono Tora');
    for (const er of d.erros) {
      if (FIM.includes(er.peca)) { assert.equal(er.quadro, ids.at(-1), onde + `: ${er.peca} não fecha o capítulo`); assert.match(er.dica, /quadro logo antes/, onde); }
      if (semente > 40 || !er.peca) continue;
      const q = d.quadros[er.quadro], dim = [320, 200];
      const muda = [...q.opcoes, { muda: { atmosfera: 'lembranca' } }].filter((o) => !o.quebra && !o.ousada && o.fala === undefined && er.certo({ ...q.estado, ...o.muda }, q.fala));
      for (const o of muda) assert.notEqual(M.desenho(d, er.quadro, { estado: o.muda }, dim).svg, M.desenho(d, er.quadro, {}, dim).svg, `${onde}: consertar ${er.peca} não muda o desenho`);
    }
  }
  for (const id of ['cozinha:semlua', 'cozinha:transborda', 'cozinha:azar', 'cozinha:luar', 'cozinha:mansinho', 'cozinha:doce', 'cozinha:descanso', 'punho:estourou', 'punho:defende', 'punho:deboche', 'punho:cantos', 'punho:calado', 'punho:furia', 'punho:finta', 'punho:reverencia', 'punho:seco', 'farol:luto2', 'farol:mao', 'farol:encara', 'farol:temporal', 'farol:rubra', 'farol:repouso', 'farol:vapor']) assert(saiu.has(id), id + ' nunca sai');
  // Com o vidro passado ao Tora, a bíblia não diz mais que é do Daigo
  const S = M.novo(); S.edicao = 3; S.memoria.punho = { erradas: [], ousou: [], ideias: [], passo: 0, dono: 'tora' };
  assert(!globalThis.RP.regras.biblia(S, 'punho').fatos.some((f) => /Daigo é o magro, com o punho/.test(f))); }
// Partida de antes dos capítulos novos: a edição pela metade recomeça, o resto fica
{ const velha = { v: 7, fase: 'caso', atual: 'punho', edicao: 3, semente: 5, notas: { 2: { valor: 7 }, 3: { valor: 3 } }, memoria: {}, historico: [], casos: { punho: { edits: {} } } };
  const n = M.migrar(velha); assert.equal(n.edicao, 3); assert.deepEqual(n.casos, {}); assert.equal(n.fase, 'mesa'); assert.deepEqual(Object.keys(n.notas), ['2']); assert.equal(M.migrar(n), n);
  const primeira = { ...velha, edicao: 1 }; assert(M.migrar(primeira).casos.punho); }
// Temporada ou edição já fechada atravessa a troca de conteúdo sem voltar atrás
{ const casos = Object.fromEntries(M.lista().map((c) => [c.id, { edits: {}, chat: [], resultado: { total: 1 } }]));
  const fim = { v: 7, fase: 'temporada', edicao: 5, semente: 5, notas: { 5: { valor: 7 } }, memoria: {}, historico: [], casos };
  const n = M.migrar(fim); assert.equal(n.fase, 'temporada'); assert.deepEqual([Object.keys(n.notas), Object.keys(n.casos).length], [['5'], 3]);
  n.casos.punho.edits['99-1'] = { estado: {} }; M.sanear(n); assert.equal(Object.keys(n.casos).length, 3); assert.deepEqual(n.casos.punho.edits, {}); assert(n.casos.punho.resultado); }
// Jeitos de pedir: faz o pedido certo, não inventa com figura de linguagem e sabe o que é "isso"
{ const ver = (id, q, frases) => { const S = M.novo(), s = M.abrirCaso(S, id); M.abrirQuadro(S, q); for (const f of frases) M.enviar(S, f); return s.edits[q]?.estado || {}; };
  assert.equal(ver('cozinha', '1-1', ['ele é um leão']).ideia, undefined);
  assert.equal(ver('punho', '3-1', ['ta parecendo um robo']).ideia, undefined);
  assert.equal(ver('cozinha', '1-2', ['ela ta chorando?']).cara, undefined);
  assert(ver('cozinha', '1-2', ['faz ela corar']).cara.startsWith('vergonha'));
  assert.equal(ver('cozinha', '1-1', ['coloca um gato', 'tira ele']).ideia, undefined);
  assert.equal(ver('cozinha', '1-1', ['tira a lua', 'coloca de volta']).lua, undefined);
  assert.equal(ver('cozinha', '1-1', ['poe chuva', 'tira isso']).atmosfera, undefined);
  assert.equal(ver('cozinha', '1-1', ['muda a lua', 'tira']).lua, 'sem');
  assert.equal(ver('punho', '2-3', ['o tora nao tem punho de vidro']).dono, 'daigo');
  assert.deepEqual(ver('punho', '2-1', ['tira o barulho e as linhas']), { som: false, linhas: false });
  assert.equal(ver('cozinha', '1-2', ['quero ela sorrindo e com um gato']).ideia, 'animal');
  // Dizer o que está no quadro, ou pedir o que ali não existe, não mexe em nada
  assert.equal(ver('cozinha', '1-1', ['a lua tá cheia']).lua, undefined);
  assert.equal(ver('punho', '1-2', ['o tora tá bravo']).dono, undefined);
  assert.equal(ver('punho', '3-1', ['o daigo está no chão da piscina']).pose, undefined);
  { const S = M.novo(); S.edicao = 2; S.semente = 1; const s = M.abrirCaso(S, 'punho'); M.abrirQuadro(S, '1-1'); M.enviar(S, 'inverte os lutadores'); assert.equal(s.edits['1-1'], undefined); }
  const { entender, chave } = globalThis.RP.semantica;
  const le = (frase, assunto, valores, atual) => entender(frase, valores.map((v) => ({ op: { id: v }, k: [assunto, v], agora: v === atual }))).fazer.map((o) => o.k[1]).join();
  for (const [frase, assunto, valores, atual, vai] of [
    ['mais uma rachadura', 'rachas', ['1', '2', '3'], '1', '2'], ['o fogo era pra tá baixinho', 'fogo', ['baixo', 'alto', 'aceso', 'apagado'], 'alto', 'baixo'],
    ['nada de fogo alto aqui', 'fogo', ['baixo', 'alto', 'apagado'], 'alto', 'baixo'], ['a lâmpada não enfraquece', 'farol', ['fraco', 'aceso', 'apagado'], 'fraco', 'aceso'],
    ['a oku nunca dá as costas', 'vista', ['frente', 'perfil', 'costas'], 'costas', 'frente'], ['ele não deixa resto', 'nivel', ['vazia', 'cheia', 'metade'], 'metade', 'vazia'],
    ['faz ele assustado', 'cara', ['surpresa', 'riso', 'calma'], 'riso', 'surpresa'], ['quem tem o vidro é o outro', 'dono', ['daigo', 'tora', 'carne'], 'tora', 'daigo'],
    ['abaixa um pouco a chama', 'fogo', ['baixo', 'alto', 'aceso'], 'alto', 'baixo'], ['enxuga essas lágrimas', 'cara', ['choro', 'calma', 'riso'], 'choro', 'calma'],
    ['some com a outra faca', 'faca', ['duas', 'cabo', 'colher'], 'duas', 'cabo'], ['vira a oku pra gente', 'vista', ['frente', 'perfil', 'costas'], 'costas', 'frente'],
    ['não pode ter barulho', 'som', ['enorme', 'sem', 'com'], 'com', 'sem'],
    ['o tora fica na esquerda', 'dono', ['daigo', 'tora', 'carne'], 'daigo', ''], ['o tora não consegue atacar assim', 'pose', ['ataca', 'encarada', 'joelhos'], 'ataca', '']])
    assert.equal(le(frase, assunto, valores, atual), vai, frase); }
// Papo não vira pedido
{ const S = M.novo(), s = M.abrirCaso(S, 'farol'); M.abrirQuadro(S, '1-2'); for (const f of ['eu amo gatos', 'meu cachorro morreu', 'a chuva lá fora ta forte', 'ele parece triste', 'oi tudo bem', 'como você está?']) M.enviar(S, f); assert.deepEqual(s.edits, {}); }
// Partida salva estragada ou de outra versão do conteúdo: conserta o que dá, sem perder o resto
{ const S = { ...M.novo(), fase: 'xyz', edicao: '3', historico: null, notas: null, capa: 'sumiu' };
  M.abrirCaso(S, 'cozinha'); M.abrirCaso(S, 'farol'); S.casos.cozinha.edits['99-1'] = { estado: {} }; S.casos.sumiu = { edits: {}, chat: [] };
  M.sanear(S);
  assert.deepEqual([S.fase, S.edicao, S.capa, Object.keys(S.casos)], ['mesa', 3, null, ['farol']]); assert.deepEqual([S.historico, S.notas], [[], {}]);
  S.fase = 'caso'; S.atual = 'cozinha'; assert.equal(M.sanear(S).fase, 'mesa'); }
console.log('Partida estragada: certo.');
// Todo erro, escrito à mão ou sorteado, explica no placar o que estava errado
{ const { temporada: T } = globalThis.RP, curta = (er, onde) => assert(typeof er.explica === 'string' && er.explica.length >= 25 && er.explica.length <= 130, `${onde}: sem explicação curta (${er.explica})`);
  for (const c of [...M.lista(), casos.prova]) for (const er of c.erros) curta(er, `${c.id} ${er.quadro}`);
  for (const c of M.lista()) for (const e of [2, 3]) for (const er of c.continuacao({ erradas: [], ousou: [], ideias: [], passo: 0 }, e).erros) curta(er, `${c.id} ed${e} ${er.quadro}`);
  for (let semente = 1; semente <= 60; semente++) for (const c of M.lista()) for (const e of [2, 3, 4, 5]) { const S = M.novo(); S.semente = semente; S.edicao = e; S.memoria[c.id] = { erradas: [], ousou: [], ideias: [], passo: 0 };
    for (const er of M.caso(S, c.id).erros) curta(er, `${c.id} ed${e} ${er.peca || er.quadro}`); }
  console.log('Explicações: certo.'); }

// Frases das edições sorteadas: acha um quadro com aquele erro (e aquele estado) e confere que a frase conserta
{ const casos = new Map();
  const acha = (caso, peca, cond) => { for (const ed of [2, 3, 4, 5]) for (let semente = 1; semente <= 60; semente++) for (const passo of [0, 1]) {
    const k = [caso, ed, semente, passo].join(), mem = { erradas: [], ousou: [], ideias: [], estilo: false, passo, raspou: passo, dono: passo ? 'tora' : 'daigo', semSombra: !!passo };
    const E = M.novo(); E.edicao = ed; E.semente = semente; E.memoria[caso] = mem;
    const d = casos.get(k) || casos.set(k, M.caso(E, caso)).get(k);
    const er = d.erros.find((x) => x.peca === peca && cond(d.quadros[x.quadro].estado));
    if (er) return { E, d, er };
  } assert.fail(`sem quadro para ${caso} ${peca}`); };
  const sempre = () => true;
  for (const [caso, peca, cond, frases] of [
    ['punho', 'nua', (e) => e.dono === 'tora', ['cadê o vidro', 'esqueceu o vidro', 'a mão tá sem vidro', 'bota o vidro de volta']],
    ['punho', 'ploc', sempre, ['tira esse ploc']],
    ['punho', 'linhas', sempre, ['quadro poluído de linha', 'tá muito poluído']],
    ['punho', 'rachas', sempre, ['mais rachaduras', 'aumenta as rachaduras']],
    ['punho', 'choro', sempre, ['enxuga o olho']],
    ['punho', 'caiu', sempre, ['para de comemorar, ele caiu']],
    ['cozinha', 'resto', sempre, ['tira esse restinho']],
    ['cozinha', 'transborda', sempre, ['tá entornando caldo', 'tá derramando', 'tá vazando sopa']],
    ['cozinha', 'borda', sempre, ['capricha na sopa']],
    ['cozinha', 'fogo', (e) => e.fogo === false, ['o fogo tá apagado', 'acende o fogo', 'cadê o fogo']],
    ['cozinha', 'semgas', sempre, ['acabou o gás']],
    ['cozinha', 'faca', (e) => e.faca === 'sem', ['cadê a faca', 'bota a faca na mão dela']],
    ['cozinha', 'pagina', (e) => e.mancha === 'desenho', ['tira o rabisco', 'tira esse desenho']],
    ['cozinha', 'sombra', (e) => e.sombra === 'duas' , []],
    ['cozinha', 'hashi', (e) => e.par === 'tres', []],
    ['cozinha', 'briga', sempre, ['desfaz essa cara feia']],
    ['cozinha', 'mudo', sempre, ['ele tá sem voz', 'ele é mudo']],
    ['cozinha', 'memoria', sempre, ['isso foi anos atrás']],
    ['cozinha', 'voltoulembranca', sempre, ['tira o sépia', 'volta pro presente', 'tira esse amarelado']],
    ['farol', 'mao', sempre, ['não é pra apontar', 'para de apontar', 'ela não pode apontar']],
    ['cozinha', 'transborda', sempre, ['tá cheia demais', 'o caldo tá escorrendo']],
    ['cozinha', 'mudo', sempre, ['calado', 'ele não tem voz', 'faz ele ficar quieto']],
    ['cozinha', 'briga', sempre, ['acalma ela', 'não é pra brigar']],
    ['cozinha', 'lamina', sempre, ['a mão dela tá no lado errado da faca']],
    ['farol', 'nevoa', sempre, ['céu limpo', 'limpa o céu', 'tira essa fumaça']]
  ]) for (const frase of frases) {
    const { E, d, er } = acha(caso, peca, cond), s = M.abrirCaso(E, caso); M.abrirQuadro(E, er.quadro); M.enviar(E, frase);
    const m = M.montar(d, er.quadro, s.edits[er.quadro]);
    assert(er.certo(m.estado, m.fala), `${caso} ${peca} “${frase}”`);
  }
}
console.log('Frases da temporada: certo.');
// Plantão: toda forma e toda redação de cada peça começa errada e se conserta com uma carta
for (let semente = 1; semente <= 20; semente++) for (const c of M.lista()) for (let e = 6; e <= 24; e++) {
  const S = M.novo(); S.semente = semente; S.edicao = e; S.memoria[c.id] = { erradas: [], ousou: [], ideias: [], passo: 0, dono: semente % 2 ? 'daigo' : 'tora', raspou: !(semente % 3), semSombra: !(semente % 3) };
  const d = M.caso(S, c.id);
  for (const er of d.erros) { const q = d.quadros[er.quadro], onde = `semente ${semente} ${c.id} ed${e} ${er.peca}`;
    assert(!er.certo(q.estado, q.fala), onde + ': já começa certo');
    assert(q.opcoes.some((o) => { if (o.quebra || o.ousada) return false; const m = M.montar(d, er.quadro, { estado: o.muda, fala: o.fala }); return er.certo(m.estado, m.fala); }), onde + ': sem conserto'); }
}
