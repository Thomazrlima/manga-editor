// node prototype/teste.js
require('./arte.js'); require('./caso.js'); require('./interprete.js');
const assert = require('node:assert'); const { caso: K, arte, interpretar } = globalThis.RP;
// 1. Contas: nada feito, tudo certo, e erro criado pelo editor
const certo = { '4-3': { cena: 'apagado' }, '5-3': { barba: true }, '6-4': { cena: 'sala' } };
assert.equal(K.apurar({}).estado, 'Última chance'); assert.equal(K.apurar(certo).estado, 'Respirando'); assert.equal(K.apurar(certo).certos, 3);
assert.equal(K.apurar({ '2-4': { cena: 'salaDia' } }).estragos, 1); assert.equal(K.apurar({ '2-3': { barba: false } }).estragos, 1);
assert.equal(K.apurar({ '1-2': { expr: 'chorando', nota: 'x', fala: '' } }).estragos, 0);
// 2. Todo quadro e toda mudança desenham sem erro
const ok = (q) => { const s = arte.quadro(q); assert(s.length > 200 && !/NaN|undefined/.test(s)); };
assert.equal(Object.keys(K.QUADROS).length, 29);
for (const id in K.QUADROS) for (const e of [{}, { barba: false }, { barba: true }, { expr: 'bravo' }, { cena: 'apagado' }, { cena: 'salaDia' }, ...Object.keys(K.IDEIAS).map((ideia) => ({ ideia }))]) ok(K.montar(id, e));
// 3. Anotações escritas
let certas = 0; const frases = require('./frases.json');
for (const [ctx, txt, esp] of frases) { const r = JSON.stringify(interpretar(txt, ctx)); if (r === JSON.stringify(esp)) certas++; else console.log(`   "${txt}" → ${r}, esperado ${JSON.stringify(esp)}`); }
console.log(`Frases: ${certas} de ${frases.length}. Contas e desenhos: tudo certo.`);
