// Caso A: O Farol de Sal. Texto e regras seguem docs/design/game-design.md, seção 8.
(() => {
const g = (...a) => a;
const SEM_BARBA = { rosto: 'quadrado', olho: 'estreito', cabelo: 'careca', cor: ['#c9c4b8', '#a9a397', '#fdfcf7'], roupa: 'casaco', extras: ['gorro'] };
// fala: [quem, texto, canto]. Cantos: te td be bd.
const QUADROS = {
  '1-1': { t: 'alto', cena: 'abertura', titulo: 'O Farol de Sal', sub: 'Capítulo 4: A lanterna apagada', alt: 'O farol na maré baixa' },
  '1-2': { cena: 'escada', gente: [g('shiho', .3, 1, 'serio')], fala: [['Shiho', 'Aqui a luz morreu. E o Shun também.', 'td']], alt: 'Shiho sobe a escada' },
  '2-1': { cena: 'lente', alt: 'A lente do farol coberta de sal' },
  '2-2': { t: 'meio', cena: 'lente', obj: 'dedo', fala: [['Shiho', 'Sal do lado de dentro. Com as janelas fechadas.', 'te']], alt: 'Um dedo no cristal salgado' },
  '2-3': { t: 'meio', cena: 'porta', gente: [g('tetsu', .5, .95, 'serio')], fala: [['Tetsu', 'Você não devia subir sozinha.', 'te']], alt: 'O pescador Tetsu à porta' },
  '2-4': { cena: 'sala', gente: [g('shiho', .72, 1, 'bravo')], fala: [['Shiho', 'E você não devia ter a chave.', 'te']], alt: 'Shiho encara Tetsu' },
  '3-1': { cena: 'liso', obj: 'maos', fala: [['Tetsu', 'A porta estava aberta.', 'te']], alt: 'Tetsu mostra as mãos vazias' },
  '3-2': { cena: 'trama', gente: [g('shiho', .28, 1, 'serio')], fala: [['Shiho', 'Só existe uma chave. Meu avô dormia com ela no pescoço.', 'td']], alt: 'Shiho pensa no avô' },
  '3-3': { t: 'meio', cena: 'prateleira', alt: 'Prateleira com uma lata de óleo e um lenço bordado com uma onda' },
  '3-4': { t: 'meio', cena: 'sala', gente: [g('tetsu', .5, .95, 'triste')], fala: [['Shiho', 'O que você viu quando meu irmão sumiu?', 'te']], alt: 'Tetsu olha para a prateleira' },
  '4-1': { cena: 'cais', gente: [g('tetsu', .26, .95, 'serio')], fala: [['Tetsu', 'Eu estava no cais naquela noite.', 'td']], alt: 'Lembrança: Tetsu no cais, sob chuva' },
  '4-2': { cena: 'feixe', fala: [['Tetsu', 'Vi o feixe bater na água.', 'te']], alt: 'O farol aceso corta o mar' },
  '4-3': { t: 'meio', cena: 'feixe', fala: [['Tetsu', 'Aí ele apagou.', 'te']], alt: 'O farol com o feixe aceso' },
  '4-4': { t: 'meio', cena: 'barco', nome: 'ANDORINHA', alt: 'O barco Andorinha se parte nas pedras' },
  '5-1': { cena: 'sala', gente: [g('tetsu', .74, 1, 'fala')], fala: [['Tetsu', 'Alguém desceu a escada correndo.', 'te']], alt: 'De volta à sala, Tetsu conta' },
  '5-2': { t: 'meio', cena: 'trama', gente: [g('shiho', .5, .95, 'fala')], fala: [['Shiho', 'Homem ou mulher?', 'te']], alt: 'Shiho pergunta' },
  '5-3': { t: 'meio', cena: 'liso', gente: [g(SEM_BARBA, .5, .95, 'serio')], fala: [['Tetsu', 'Usava um lenço. Com uma onda.', 'te']], alt: 'Tetsu, sem barba, lembra do lenço' },
  '5-4': { cena: 'porta', gente: [g('oku', .5, 1, 'neutro')], alt: 'Uma mão no batente da porta' },
  '6-1': { t: 'alto', cena: 'sala', gente: [g('oku', .64, 1.4, 'serio')], fala: [['Oku', 'Vim buscar o meu lenço.', 'te']], alt: 'Quadro grande: a Sra. Oku aparece e olha para a prateleira' },
  '6-2': { t: 'meio', cena: 'liso', gente: [g('shiho', .5, .95, 'assustado')], fala: [['Shiho', 'Sra. Oku...', 'te']], alt: 'Shiho surpresa' },
  '6-3': { t: 'meio', cena: 'noite', gente: [g('oku', .5, .64, 'triste')], fala: [['Oku', 'Apaguei para o seu avô descer até mim. Ele não desceu.', 'te']], alt: 'Oku confessa' },
  '6-4': { cena: 'salaDia', gente: [g('shiho', .74, 1, 'serio')], fala: [['Shiho', 'Então o Tetsu disse a verdade.', 'be']], alt: 'Shiho conclui, com sol na janela' },
  '7-1': { cena: 'trama', gente: [g('oku', .28, 1, 'triste')], fala: [['Oku', 'Só soube do barco de manhã. Era o seu irmão.', 'td']], alt: 'Oku abatida' },
  '7-2': { t: 'meio', cena: 'liso', obj: 'chaveMao', fala: [['Oku', 'Seu avô me deu a chave naquela tarde.', 'te']], alt: 'Oku entrega a chave' },
  '7-3': { t: 'meio', cena: 'trama', obj: 'punho', alt: 'A mão de Shiho se fecha sobre a chave' },
  '7-4': { cena: 'sala', gente: [g('shiho', .72, 1, 'serio')], fala: [['Shiho', 'Perdoar, ainda não sei. Venha acender.', 'te']], alt: 'Shiho responde a Oku' },
  '8-1': { cena: 'acender', gente: [g('shiho', .2, .8, 'serio'), g('oku', .82, .8, 'triste')], alt: 'As duas acendem a lâmpada' },
  '8-2': { t: 'alto', cena: 'pedras', alt: 'O feixe cruza as pedras' },
  '8-3': { cena: 'rocha', obj: 'luva', fala: [['Shiho', 'A luva do meu avô. A da mão esquerda.', 'te']], alt: 'Uma luva sobre a rocha' }
};
// Três erros de montagem. Cada um se conserta mudando um quadro.
const ERROS = [
  { id: 'luz', quadro: '4-3', nome: 'O farol aceso', certo: (q) => q.cena === 'apagado', ok: ['Kiyo', '“Aí ele apagou” e a página escureceu junto. Senti o frio.'], ruim: ['Kiyo', 'Ele disse que apagou e o farol está aceso bem na minha frente!'] },
  { id: 'barba', quadro: '5-3', nome: 'A barba sumiu', certo: (q) => !semBarba(q), ok: ['Kenta', 'Essa parte do lenço desceu redonda.'], ruim: ['Kenta', 'Quem é esse cara novo de gorro?'] },
  { id: 'sol', quadro: '6-4', nome: 'Sol no meio da noite', certo: (q) => q.cena === 'sala', ok: ['Mei', 'A noite inteira no farol. Não respirei.'], ruim: ['Mei', 'Que sol é esse no meio da noite?'] }
];
// Mudanças que criam um erro novo num quadro que estava certo.
const ESTRAGOS = [
  [(q, o) => semBarba(q) && !semBarba(o), ['Kenta', 'Cadê a barba do pescador?']],
  [(q, o) => q.cena === 'salaDia' && o.cena !== 'salaDia', ['Mei', 'Amanheceu do nada?']],
  [(q, o) => q.cena === 'apagado' && o.cena === 'feixe' && !/apag/i.test(JSON.stringify(o.fala)), ['Kiyo', 'O feixe sumiu bem quando ele fala dele.']]
];
// Depois de salvar e recarregar, a ficha é uma cópia: vale o que ela tem no rosto, não qual objeto é.
const semBarba = (q) => (q.gente || []).some((g) => g[0] === SEM_BARBA || g[0].barba === false || (g[0].extras ? !g[0].extras.includes('barba') : false));
const temTetsu = (q) => (q.gente || []).some((g) => g[0] === 'tetsu' || g[0] === SEM_BARBA || g[0].barba === false || g[0].extras?.includes('gorro'));
// Junta o quadro original com o que o editor mudou.
function montar(id, e = {}) {
  const o = QUADROS[id], q = { ...o };
  if (e.cena) q.cena = e.cena;
  if (e.ideia) q.ideia = e.ideia;
  if (e.gente) q.gente = e.gente;
  if (q.gente && (e.barba !== undefined || e.expr)) q.gente = q.gente.map(([p, x, s, expr, v]) => {
    const tetsu = p === 'tetsu' || p === SEM_BARBA;
    return [tetsu && e.barba !== undefined ? (e.barba ? 'tetsu' : SEM_BARBA) : p, x, s, e.expr || expr, v];
  });
  if (e.fala !== undefined) q.fala = e.fala === '' ? null : [[o.fala ? o.fala.at(-1)[0] : 'Narração', e.fala, o.fala ? o.fala.at(-1)[2] : 'te']];
  return q;
}
function apurar(edits = {}) {
  const cartas = [], achados = [];
  let estragos = 0;
  for (const er of ERROS) {
    const bom = er.certo(montar(er.quadro, edits[er.quadro]));
    achados.push({ ...er, bom });
    cartas.push([...(bom ? er.ok : er.ruim), er.quadro, bom ? 'polegar' : 'dobra']);
  }
  for (const id in edits) {
    const q = montar(id, edits[id]), o = QUADROS[id];
    for (const [quebrou, carta] of ESTRAGOS) if (quebrou(q, o)) { estragos++; cartas.push([...carta, id, 'risco']); }
    if (edits[id].ideia) cartas.push([...IDEIAS[edits[id].ideia].carta, id, 'polegar']);
  }
  const certos = achados.filter((a) => a.bom).length, total = certos - (3 - certos) - estragos;
  const passo = total >= 2 ? 1 : total <= -2 ? -1 : 0;
  return { certos, estragos, total, passo, achados, cartas, estado: ['Última chance', 'Por um fio', 'Respirando'][1 + passo] };
}
const IDEIAS = {
  kaiju: { nome: 'criatura gigante (kaiju)', ibuki: 'Um bicho desse tamanho? Coberto de sal, então. E ninguém na cena comenta.', humor: 'assustado', carta: ['Kenta', 'TINHA UM MONSTRO. Perdi a estação e não me arrependo.'] },
  animal: { nome: 'gato', ibuki: 'Um gato? Todo farol tem um gato. Eu devia saber.', humor: 'sorriso', carta: ['Mei', 'De quem é o gato? Já é o meu favorito.'] },
  fantasma: { nome: 'fantasma', ibuki: 'Se eu mostrar um fantasma, vão achar que foi ele que apagou a luz. Gosto do perigo.', humor: 'serio', carta: ['Kiyo', 'Um fantasma! Então a luz... não. Ou sim?'] },
  maquina: { nome: 'robô', ibuki: 'Um robô. No meu farol de 1960. Está bem, eu desenho de costas para não ver.', humor: 'assustado', carta: ['Kenta', 'Não entendi o robô. Quero mais robô.'] },
  desastre: { nome: 'onda gigante', ibuki: 'O mar respondendo por ela. Isso eu sei desenhar.', humor: 'sorriso', carta: ['Mei', 'Aquela onda me deu medo de virar a página.'] },
  explosao: { nome: 'explosão', ibuki: 'Explodir? O capítulo inteiro é sobre silêncio. ...Uma só.', humor: 'bravo', carta: ['Kenta', 'BUM. Finalmente.'] }
};
const RASTROS = { dobra: 'Voltou para entender', polegar: 'Parou para olhar', risco: 'Passou direto' };
const DIRETORIA = { '-1': 'Os leitores voltaram páginas demais.', 0: 'Vendeu o mesmo de sempre.', 1: 'Pediram o próximo capítulo no balcão!' };
globalThis.RP = Object.assign(globalThis.RP || {}, { caso: { QUADROS, ERROS, IDEIAS, RASTROS, DIRETORIA, SEM_BARBA, montar, apurar, semBarba, temTetsu } });
})();
