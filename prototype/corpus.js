// Frases reais e prováveis por quadro. node prototype/corpus.js
// [caso, quadro, frase, esperado]: id da opção que deve ser feita ou confirmada; '?assunto' = o autor
// pergunta sobre o assunto; '-' = nada muda; '+ideia' = pede confirmação para desenhar algo novo.
for (const f of ['arte', 'caso', 'interprete', 'semantica', 'vendas', 'motor', 'boneco', 'casos/farol', 'casos/punho', 'casos/cozinha', 'vozes']) require(`./${f}.js`);
const M = globalThis.RP.motor;
const CORPUS = [
  // A faca (certa na prova depois do conserto; errada antes)
  ...[
    'faca pelo cabo', 'segura pelo cabo', 'ela tem que segurar a faca pelo cabo', 'A personagem precisa segurar a faca pelo cabo',
    'vira a faca', 'a faca está errada', 'a faca ta ao contrario', 'ela vai se cortar, arruma essa faca', 'pq ela ta segurando a lamina?',
    'ela ta pegando na lâmina', 'segura direito', 'n era pra segurar na lamina', 'troca a mão pro cabo', 'corrige a faca', 'a faca?? pelo cabo né'
  ].map((f) => ['prova', '1-2', f, f === 'a faca ta ao contrario' || f === 'ela vai se cortar, arruma essa faca' || f === 'a faca está errada' ? '?faca|cabo' : 'cabo']),
  ['prova', '1-2', 'tira a faca', 'semfaca'], ['prova', '1-2', 'sem faca nesse quadro', 'semfaca'], ['prova', '1-2', 'a faca', '?faca'], ['prova', '1-2', 'muda a faca', '?faca'], ['prova', '1-2', 'gostei da faca', '-'],
  // Fogo
  ['cozinha', '3-1', 'o fogo ta apagado', 'aceso'], ['cozinha', '3-1', 'acende o fogo', 'aceso'], ['cozinha', '3-1', 'cadê o fogo?', 'aceso'], ['cozinha', '3-1', 'como que o caldo ferve sem fogo?', 'aceso'],
  ['cozinha', '3-1', 'liga o fogão', 'aceso'], ['cozinha', '3-1', 'não era pra ter fogo?', 'aceso'], ['cozinha', '3-1', 'tem que ter chama embaixo da panela', 'aceso'], ['cozinha', '3-1', 'coloca fogo ai', 'aceso'],
  ['cozinha', '2-2', 'apaga o fogo', 'apagado'], ['cozinha', '2-2', 'desliga isso, a panela', 'apagado'], ['cozinha', '2-2', 'não apaga o fogo', '-'], ['cozinha', '2-2', 'adorei o fogo', '-'],
  // Tigela
  ['cozinha', '4-2', 'a tigela tinha que estar vazia', 'vazia'], ['cozinha', '4-2', 'ele ja bebeu tudo', 'vazia'], ['cozinha', '4-2', 'esvazia a tigela', 'vazia'], ['cozinha', '4-2', 'ue, a sopa voltou?', '?nivel|vazia'],
  ['cozinha', '4-2', 'por que ta cheia?', 'vazia|metade|?nivel'], ['cozinha', '4-2', 'não era pra estar cheia', 'vazia|metade|?nivel'], ['cozinha', '4-2', 'pela metade', 'metade'], ['cozinha', '4-2', 'muda a tigela', '?nivel'],
  // Cara
  ['cozinha', '1-2', 'faz ela chorar', 'chora'], ['cozinha', '1-2', 'deixa ela sorrindo', 'sorri'], ['cozinha', '1-2', 'ela devia estar feliz', 'sorri'], ['cozinha', '1-2', 'poe uma cara de surpresa', 'surpresa'],
  ['cozinha', '1-2', 'muda a cara dela', '?cara'], ['cozinha', '1-2', 'essa expressão ta estranha', '?cara'], ['cozinha', '1-2', 'o rosto', '?cara'],
  // Lua e céu
  ['cozinha', '1-1', 'tira a lua', 'semlua'], ['cozinha', '1-1', 'lua minguante', 'minguante'], ['cozinha', '1-1', 'a lua devia ser minguante', 'minguante'], ['cozinha', '1-1', 'não era pra ter lua', 'semlua'], ['cozinha', '1-1', 'mexe na lua', '?lua'],
  ['farol', '1-1', 'não era pra estar de noite?', 'noite'], ['farol', '1-1', 'deixa de noite', 'noite'], ['farol', '1-1', 'escurece o céu', 'noite'], ['farol', '1-1', 'isso é de noite', 'noite'], ['farol', '1-1', 'o ceu ta claro demais', 'noite'], ['farol', '1-1', 'põe uma lua', 'noite'],
  ['farol', '6-4', 'por que ta sol?', 'noite'], ['farol', '6-4', 'não era pra ser de noite?', 'noite'], ['farol', '6-4', 'tira o sol', 'noite'], ['farol', '6-4', 'esse sol ta errado', 'noite'], ['farol', '6-4', 'ta de dia mas devia ser de noite', 'noite'],
  // Farol
  ['farol', '4-3', 'o farol não deveria estar apagado?', 'apagar'], ['farol', '4-3', 'apaga o farol', 'apagar'], ['farol', '4-3', 'ele disse que apagou mas a luz ta acesa', 'apagar'], ['farol', '4-3', 'desliga a luz', 'apagar'], ['farol', '4-3', 'essa luz', '?farol|apagar'],
  // Barba
  ['farol', '5-3', 'cadê a barba dele?', 'combarba'], ['farol', '5-3', 'devolve a barba', 'combarba'], ['farol', '5-3', 'ele tinha barba', 'combarba'], ['farol', '5-3', 'ele não tinha barba?', 'combarba'], ['farol', '5-3', 'faltou a barba', 'combarba'], ['farol', '5-3', 'o barbudo sumiu, coloca a barba', 'combarba'],
  ['farol', '2-3', 'tira a barba', 'sembarba'], ['farol', '2-3', 'sem barba', 'sembarba'],
  // Punho
  ['punho', '2-3', 'o punho de vidro é do daigo', 'daigo'], ['punho', '2-3', 'troca, o vidro é do magro', 'daigo'], ['punho', '2-3', 'quem tem o vidro é o Daigo, não o Tora', 'daigo'], ['punho', '2-3', 'o vidro ta no cara errado', 'daigo|?dono'],
  ['punho', '3-4', 'cadê o punho de vidro?', 'daigo'], ['punho', '3-4', 'devolve o vidro', 'daigo'], ['punho', '3-4', 'a mão dele é de vidro', 'daigo'],
  ['punho', '5-2', 'ele tinha que cair', 'caindo'], ['punho', '5-2', 'o Tora perdeu, pq ta comemorando?', 'caindo|?pose'], ['punho', '5-2', 'derruba ele', 'caindo'], ['punho', '5-2', 'ele não pode comemorar', 'caindo|?pose'],
  ['punho', '2-1', 'tira o barulho', 'semsom'], ['punho', '2-1', 'tira as linhas', 'semlinha'], ['punho', '1-3', 'ele ta com medo', 'susto'],
  // Caderno, hashi e sombra
  ['cozinha', '1-3', 'limpa a página', 'limpo'], ['cozinha', '1-3', 'tira essa mancha', 'limpo'], ['cozinha', '4-3', 'só um par de hashi', 'um'], ['cozinha', '4-4', 'tira a sombra', 'semsombra'], ['cozinha', '4-4', 'que sombra é essa?', 'semsombra|?sombra|-'],
  // Falas
  ['farol', '1-2', 'tira a fala', 'calar'], ['farol', '1-2', 'esse balão não precisa', 'calar|?fala'], ['farol', '1-2', 'deixa ela calada', 'calar'],
  // Coisas novas e conversa
  ['farol', '1-2', 'coloca um gato', '+ideia'], ['farol', '1-2', 'desenha um monstro gigante', '+ideia'], ['farol', '1-2', 'oi', '-'], ['farol', '1-2', 'por quê?', '-'], ['farol', '1-2', 'adorei', '-'], ['farol', '1-2', 'não mexe em nada', '-'],
  ['farol', '1-2', 'asdfgh', '-'], ['farol', '1-2', 'apaga o fogo', '-'],
  ['prova', '1-2', 'essa mina vai perder o dedo segurando assim', 'cabo|?faca'], ['prova', '1-2', 'a faca tem que ser segurada pela parte de madeira', 'cabo'], ['prova', '1-2', 'mao no cabo, por favor', 'cabo'],
  ['prova', '1-1', 'tem um borrão de café aí', 'limpo|?mancha'], ['cozinha', '1-1', 'hoje não tem luar', 'semlua|?lua'], ['cozinha', '1-1', 'a lua ta grande demais', 'minguante|?lua'],
  ['cozinha', '4-2', 'o visitante já terminou de comer', 'vazia|?nivel'], ['cozinha', '4-4', 'faltou a sombra dele', '-|?sombra'], ['cozinha', '1-2', 'ela não pode estar triste aqui', '?cara|-'],
  ['farol', '1-1', 'a história se passa de madrugada', 'noite|?hora'], ['farol', '5-3', 'o velho perdeu a barba no meio do caminho', 'combarba|?barba'], ['farol', '5-3', 'volta a barba dele pfv', 'combarba|?barba'],
  ['punho', '5-2', 'o grandalhão precisa ir pro chão', 'caindo'], ['punho', '5-2', 'quem apanhou foi o tora, ele ta de pé?', 'caindo|?pose'], ['punho', '3-4', 'esse braço era pra ser de cristal', 'daigo|?dono']
,
  // Jeitos de pedir que já deram errado
  ['prova', '1-2', 'a mina vai cortar o dedo', 'cabo'], ['prova', '1-2', 'guarda essa faca', 'semfaca'], ['cozinha', '3-1', 'taca fogo nisso', 'aceso'],
  ['cozinha', '1-2', 'deixa ela em prantos', 'chora'], ['cozinha', '1-2', 'faz ela gargalhar', 'sorri'], ['cozinha', '1-1', 'some com essa lua', 'semlua'],
  ['cozinha', '4-3', 'tira os hashi', 'nenhum'], ['cozinha', '4-2', 'ele limpou o prato', 'vazia'], ['punho', '2-3', 'o tora não tem punho de vidro', 'daigo'],
  ['punho', '2-1', 'silencia o quadro', 'semsom'], ['farol', '1-2', 'eu amo gatos', '-'], ['farol', '1-2', 'ele é um leão', '-']
];
const erros = [];
for (const [caso, quadro, frase, esperado] of CORPUS) {
  const S = M.novo(), s = M.abrirCaso(S, caso), c = M.caso(S, caso);
  M.abrirQuadro(S, quadro);
  const antes = JSON.stringify(s.edits); M.enviar(S, frase);
  const mudou = JSON.stringify(s.edits) !== antes, est = M.montar(c, quadro, s.edits[quadro]).estado;
  const saiu = mudou && est.ideia ? '+ideia' : s.assunto ? '?' + s.assunto : mudou ? c.quadros[quadro].opcoes.filter((o) => Object.entries(o.muda).every(([k, v]) => JSON.stringify(est[k] ?? null) === JSON.stringify(v)) && (o.fala === undefined || JSON.stringify(s.edits[quadro]?.fala) === JSON.stringify(o.fala))).map((o) => o.id).join('/') : '-';
  if (!esperado.split('|').some((e) => e === saiu || saiu.split('/').includes(e))) erros.push(`${caso} ${quadro} "${frase}" → ${saiu} (esperado ${esperado}) | ${s.chat.filter((m) => m.texto && m.de === 'ela').at(-1).texto}`);
}
module.exports = { certas: CORPUS.length - erros.length, total: CORPUS.length, erros };
if (require.main === module) console.log(erros.join('\n') + `\nCorpus: ${CORPUS.length - erros.length} de ${CORPUS.length}.`);
