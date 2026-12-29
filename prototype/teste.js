// node prototype/teste.js
const fs = require('node:fs'), path = require('node:path');
for (const f of ['arte.js', 'caso.js', 'interprete.js', 'motor.js']) require('./' + f);
for (const f of fs.readdirSync(path.join(__dirname, 'casos')).filter((f) => f.endsWith('.js'))) require('./casos/' + f);
const assert = require('node:assert'); const { motor: M, casos, interpretar } = globalThis.RP;
const ok = (s, onde) => assert(typeof s === 'string' && s.length > 150 && !/NaN|undefined/.test(s), onde);
for (const c of M.lista()) {
  ok(c.capa(), c.id + ' capa'); ok(c.autor.retrato('neutro'), c.id + ' retrato');
  for (const k of ['saudacao', 'porque', 'gostei', 'duvida', 'cansou', 'refiz', 'ideia', 'anotei']) assert(c.autor[k], c.id + ' ' + k);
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
  // Estilo: a autora defende, e insistir custa paciência
  S = M.novo(); const s = M.abrirCaso(S, c.id); M.abrirQuadro(S, c.estilo.quadro); M.escolher(S, 0); assert(s.duvida, c.id + ' estilo');
  M.insistir(S, true); assert.equal(s.paciencia, M.PACIENCIA - 1); assert.equal(M.publicar(S).estragos, 1);
  console.log(`${c.serie}: ${Object.keys(c.quadros).length} quadros, ${c.erros.length} erros. Certo.`);
}
let certas = 0; const frases = require('./frases.json');
for (const [ctx, txt, esp] of frases) if (JSON.stringify(interpretar(txt, ctx)) === JSON.stringify(esp)) certas++;
console.log(`Frases: ${certas} de ${frases.length}.`);
