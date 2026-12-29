// node prototype/teste.js
require('./arte.js'); require('./caso.js'); require('./interprete.js'); require('./conversa.js');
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
// 4. A conversa: consertar os 3, ser avisado antes de estragar, desfazer
const { conversa } = globalThis.RP, S = { edits: {}, chat: [], foco: null, duvida: null };
for (const [q, f] of [['4-3', 'Apaga o farol'], ['5-3', 'cadê a barba?'], ['6-4', 'Põe de noite']]) { conversa.abrir(S, q); conversa.enviar(S, f); }
assert.equal(K.apurar(S.edits).certos, 3);
conversa.abrir(S, '2-4'); conversa.enviar(S, 'Faz de dia'); assert(S.duvida && !S.edits['2-4']);
conversa.enviar(S, 'Deixa como está'); assert(!S.duvida && !S.edits['2-4']);
conversa.enviar(S, 'Faz de dia'); conversa.enviar(S, 'Faz assim mesmo'); assert.equal(S.edits['2-4'].cena, 'salaDia');
conversa.enviar(S, 'Desfaz'); assert(!S.edits['2-4']);
for (const id in K.QUADROS) { assert(conversa.ABRE[id], id); for (const f of conversa.sugestoes(id)) assert(globalThis.RP.interpretar(f, { gente: true, fala: '', janela: true, farol: true, barba: true }), f); }
console.log(`Frases: ${certas} de ${frases.length}. Contas e desenhos: tudo certo.`);
