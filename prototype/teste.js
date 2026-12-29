// node prototype/teste.js
require('./arte.js'); require('./caso.js'); require('./interprete.js');
const assert = require('node:assert'); const { caso: K, arte, ler } = globalThis.RP;
// 1. Totais
const pac = (l) => { const r = K.apurar(l.map((o) => ({ tema: o.slice(0, 2), opcao: o }))); return [r.total, r.conf, r.estado]; };
assert.deepEqual(pac([]), [-3, 'Cautelosa', 'Última chance']);
assert.deepEqual(pac(['A1a', 'A2a', 'A3a']), [3, 'Cautelosa', 'Respirando']);
assert.deepEqual(pac(['A1b', 'A2b', 'A3b']), [0, 'Fechada', 'Por um fio']);
// 2. Todo par aceito funciona nas duas ordens
for (const id in K.TEMAS) { const t = K.TEMAS[id]; for (const a of t.a) for (const b of t.b) for (const [x, y] of [[a, b], [b, a]]) assert.equal(K.julgar({ a: x, b: y }).tema, id, a + b); }
assert.equal(K.julgar({ a: '1-1', b: '8-2' }).estado, 'fraca');
// 3. Todo quadro, variante e ideia desenha sem erro
const ok = (q) => { const s = arte.quadro(q); assert(s.length > 200 && !/NaN|undefined/.test(s)); };
assert.equal(Object.keys(K.QUADROS).length, 29);
for (const id in K.QUADROS) { const q = K.QUADROS[id]; ok(q); if (q.cena) assert(arte.PECAS.cenas[q.cena], q.cena); for (const i in K.IDEIAS) ok({ ...q, ideia: i }); }
for (const o in K.OPCOES) for (const id in K.OPCOES[o].muda) { const q = { ...K.QUADROS[id], ...K.OPCOES[o].muda[id] }; assert(!q.obj || arte.PECAS.objetos[q.obj]); ok(q); }
// 4. Uma ideia não conserta o problema
const k = K.apurar([{ tema: 'A1', ideia: { tipo: 'coisa', valor: 'kaiju', onde: '4-2' } }]); assert.equal(k.total, -3); assert.equal(k.muda['4-2'].ideia, 'kaiju');
// 5. Frases
const frases = require('./frases.json'); let geral = 0, certas = 0;
for (const [grupo, lista] of Object.entries(frases)) {
  let c = 0, p = 0, e = 0; const falhas = [];
  for (const [tema, txt, esp] of lista) { const r = ler(txt, tema, { gente: true }), g = r.opcao || r.valor || '?'; if (g === esp) c++; else { g === '?' ? p++ : e++; falhas.push(`   ${tema} "${txt}" → ${g}, esperado ${esp}`); } }
  console.log(`${grupo}: ${lista.length} frases, ${c} certas, ${p} viraram pergunta, ${e} erradas`); if (process.argv.includes('-v')) console.log(falhas.join('\n')); geral += lista.length; certas += c;
}
console.log(`Regras, provas e desenhos: tudo certo. Peças: ${Object.entries(arte.PECAS).map(([n, o]) => Object.keys(o).length + ' ' + n).join(', ')}`);
