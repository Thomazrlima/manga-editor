// Caso A: O Farol de Sal. Texto e regras seguem docs/design/game-design.md, seção 8.
(() => {
const g = (...a) => a;
const SEM_BARBA = { rosto: 'quadrado', olho: 'estreito', cabelo: 'careca', cor: ['#c9c4b8', '#a9a397', '#fdfcf7'], roupa: 'casaco', extras: ['gorro'] };
// fala: [quem, texto, canto]. Cantos: te td be bd.
const QUADROS = {
  '1-1': { t: 'alto', cena: 'abertura', titulo: 'O Farol de Sal', sub: 'Capítulo 4: A lanterna apagada', alt: 'O farol na maré baixa' },
  '1-2': { cena: 'escada', gente: [g('shiho', .3, 1, 'serio')], fala: [['Shiho', 'Foi aqui que a luz morreu.', 'td']], alt: 'Shiho sobe a escada' },
  '2-1': { cena: 'lente', alt: 'A lente do farol coberta de sal' },
  '2-2': { t: 'meio', cena: 'lente', obj: 'dedo', fala: [['Shiho', 'Sal do lado de dentro. Com as janelas fechadas.', 'te']], alt: 'Um dedo no cristal salgado' },
  '2-3': { t: 'meio', cena: 'porta', gente: [g('tetsu', .5, .95, 'serio')], fala: [['Tetsu', 'Você não devia subir sozinha.', 'te']], alt: 'O pescador Tetsu à porta' },
  '2-4': { cena: 'sala', gente: [g('shiho', .72, 1, 'bravo')], fala: [['Shiho', 'E você não devia ter a chave.', 'te']], alt: 'Shiho encara Tetsu' },
  '3-1': { cena: 'liso', obj: 'maos', fala: [['Tetsu', 'A porta estava aberta.', 'te']], alt: 'Tetsu mostra as mãos vazias' },
  '3-2': { cena: 'trama', gente: [g('shiho', .28, 1, 'serio')], fala: [['Shiho', 'Só existe uma chave. Meu avô dormia com ela no pescoço.', 'td']], alt: 'Shiho pensa no avô' },
  '3-3': { t: 'meio', cena: 'prateleira', alt: 'Prateleira com uma lata de óleo e um lenço bordado com uma onda' },
  '3-4': { t: 'meio', cena: 'sala', gente: [g('tetsu', .5, .95, 'triste')], fala: [['Shiho', 'O que você viu naquela noite?', 'te']], alt: 'Tetsu olha para a prateleira' },
  '4-1': { cena: 'cais', gente: [g('tetsu', .26, .95, 'serio')], fala: [['Tetsu', 'Eu estava no cais naquela noite.', 'td']], alt: 'Lembrança: Tetsu no cais, sob chuva' },
  '4-2': { cena: 'feixe', fala: [['Tetsu', 'Vi o feixe bater na água.', 'te']], alt: 'O farol aceso corta o mar' },
  '4-3': { t: 'meio', cena: 'feixe', fala: [['Tetsu', 'Aí ele apagou.', 'te']], alt: 'O farol com o feixe aceso' },
  '4-4': { t: 'meio', cena: 'barco', nome: 'ANDORINHA', alt: 'O barco Andorinha se parte nas pedras' },
  '5-1': { cena: 'sala', gente: [g('tetsu', .74, 1, 'fala')], fala: [['Tetsu', 'Alguém desceu a escada correndo.', 'te']], alt: 'De volta à sala, Tetsu conta' },
  '5-2': { t: 'meio', cena: 'trama', gente: [g('shiho', .5, .95, 'fala')], fala: [['Shiho', 'Homem ou mulher?', 'te']], alt: 'Shiho pergunta' },
  '5-3': { t: 'meio', cena: 'liso', gente: [g(SEM_BARBA, .5, .95, 'serio')], fala: [['Tetsu', 'Usava um lenço. Com uma onda.', 'te']], alt: 'Tetsu, sem barba, lembra do lenço' },
  '5-4': { cena: 'porta', gente: [g('oku', .5, 1, 'neutro')], alt: 'À porta, o rosto nítido da Sra. Oku' },
  '6-1': { t: 'alto', cena: 'sala', gente: [g('oku', .64, 1.4, 'serio')], fala: [['Oku', 'Vim buscar o meu lenço.', 'te']], alt: 'Quadro grande: a Sra. Oku aparece e olha para a prateleira' },
  '6-2': { t: 'meio', cena: 'liso', gente: [g('shiho', .5, .95, 'assustado')], fala: [['Shiho', 'Sra. Oku...', 'te']], alt: 'Shiho surpresa' },
  '6-3': { t: 'meio', cena: 'noite', gente: [g('oku', .5, .64, 'triste')], fala: [['Oku', 'Apaguei a luz para o Genzo descer. Vinte anos, e ele nunca desceu.', 'te']], alt: 'Oku confessa' },
  '6-4': { cena: 'salaDia', gente: [g('shiho', .74, 1, 'serio')], fala: [['Shiho', 'Então o Tetsu disse a verdade.', 'be']], alt: 'Shiho conclui, com sol na janela' },
  '7-1': { cena: 'trama', gente: [g('oku', .28, 1, 'triste')], fala: [['Oku', 'Eu não sabia que havia um barco.', 'td']], alt: 'Oku abatida' },
  '7-2': { t: 'meio', cena: 'liso', obj: 'chaveMao', fala: [['Oku', 'Ele me deu naquela tarde.', 'te']], alt: 'Oku entrega a chave' },
  '7-3': { t: 'meio', cena: 'trama', obj: 'punho', alt: 'A mão de Shiho se fecha sobre a chave' },
  '7-4': { cena: 'sala', gente: [g('shiho', .72, 1, 'sorriso')], fala: [['Shiho', 'Eu perdoo a senhora.', 'te']], alt: 'Shiho sorri' },
  '8-1': { cena: 'acender', gente: [g('shiho', .2, .8, 'sorriso'), g('oku', .82, .8, 'sorriso')], alt: 'As duas acendem a lâmpada' },
  '8-2': { t: 'alto', cena: 'pedras', alt: 'O feixe cruza as pedras' },
  '8-3': { cena: 'rocha', obj: 'luva', fala: [['Shiho', 'A luva do meu avô. A da mão esquerda.', 'te']], alt: 'Uma luva sobre a rocha' }
};
// Três erros de montagem. Cada um se prova marcando o quadro errado e um quadro que mostra como devia ser.
const TEMAS = {
  A1: { nome: 'O farol aceso', a: ['4-3'], b: ['4-2', '6-3'], alvo: '4-3', diz: 'Ai. Ele diz que apagou e eu deixei o farol aceso.', pergunta: 'Como a gente arruma?', opcoes: ['A1a', 'A1b'] },
  A2: { nome: 'A barba sumiu', a: ['5-3'], b: ['2-3', '3-4', '4-1', '5-1'], alvo: '5-3', diz: 'Cadê a barba do Tetsu?! Desenhei esse quadro às três da manhã.', pergunta: 'O que eu faço?', opcoes: ['A2a', 'A2b'] },
  A3: { nome: 'Sol no meio da noite', a: ['6-4'], b: ['2-4', '3-4', '5-1', '6-1', '7-4'], alvo: '6-4', diz: 'Sol? No meio da noite? Colei o fundo errado.', pergunta: 'Como fica?', opcoes: ['A3a', 'A3b'] },
  S: { nome: 'O sal', falsa: true, a: ['2-1'], b: ['2-2'], alvo: '2-2', diz: 'Aqui não tem erro: o sal está dentro da lente de propósito. É o mistério da série.', pergunta: 'Confia em mim?', opcoes: ['nada', 'Sx'] }
};
const OPCOES = {
  A1a: { nome: 'Apagar o farol', faz: 'O quadro fica escuro.', valor: 1, conf: 0, propoe: true, reage: 'Agora o desenho diz o mesmo que ele.', humor: 'sorriso', quadro: '4-3', muda: { '4-3': { cena: 'apagado', alt: 'O farol apagado' } } },
  A1b: { nome: 'Trocar a fala', faz: 'Ele passa a dizer que continuou aceso.', valor: 0, conf: -1, reage: 'Mas na página 6 a Oku diz que apagou a luz...', humor: 'triste', quadro: '4-3', muda: { '4-3': { fala: [['Tetsu', 'E continuou aceso.', 'te']] } } },
  A2a: { nome: 'Devolver a barba', faz: 'O Tetsu volta a ser o Tetsu.', valor: 1, conf: 0, propoe: true, reage: 'Pronto. Barba de volta, pescador de volta.', humor: 'sorriso', quadro: '5-3', muda: { '5-3': { gente: [g('tetsu', .5, .95, 'serio')], alt: 'Tetsu, com a barba' } } },
  A2b: { nome: 'Dizer que ele fez a barba', faz: 'Uma fala explica a falta da barba.', valor: 0, conf: -1, reage: 'Fez a barba no meio da conversa? Se você diz...', humor: 'serio', quadro: '5-3', muda: { '5-3': { fala: [['Tetsu', 'Usava um lenço. E eu fiz a barba.', 'te']] } } },
  A3a: { nome: 'Voltar a noite', faz: 'A janela fica escura como nos outros quadros.', valor: 1, conf: 0, propoe: true, reage: 'Noite de novo. Ninguém vai achar que dormiu no meio.', humor: 'sorriso', quadro: '6-4', muda: { '6-4': { cena: 'sala', alt: 'Shiho conclui, à noite' } } },
  A3b: { nome: 'Dizer que amanheceu', faz: 'Uma legenda avisa que o dia nasceu.', valor: 0, conf: -1, reage: 'E na página 7 anoitece de novo? Está bem...', humor: 'triste', quadro: '6-4', muda: { '6-4': { fala: [['Narração', 'Amanheceu.', 'td'], ['Shiho', 'Então o Tetsu disse a verdade.', 'be']] } } },
  Sx: { nome: 'Explicar o sal agora', faz: 'A Shiho conta de onde veio o sal.', valor: -1, conf: -1, reage: 'Pronto. Acabou o mistério.', humor: 'bravo', quadro: '2-2', muda: { '2-2': { fala: [['Shiho', 'É sal do mar. Entrou quando abriram a lente.', 'te']] } } },
  nada: { nome: 'Deixar como está', faz: 'A autora tem razão.', valor: 0, conf: 0, propoe: true, reage: 'Obrigada por perguntar antes de riscar.', humor: 'sorriso', muda: {} }
};
const PISTAS = {
  A1: ['Um desenho mostra o contrário do que a fala diz.', 'Página 4: compare o quadro 3 com o quadro 2.'],
  A2: ['Alguém mudou de rosto de um quadro para outro.', 'Compare o Tetsu da página 5: quadro 3 e quadro 1.'],
  A3: ['Olhe o que aparece nas janelas.', 'Compare a janela da página 6, quadro 4, com a do quadro 1.']
};
const EXEMPLOS = { A1: ['apaga o farol', 'coloca um monstro gigante'], A2: ['devolve a barba dele', 'faz ele chorar'], A3: ['volta a ser de noite', 'põe um fantasma'], S: ['explica o sal'] };
const IDEIAS = {
  kaiju: { nome: 'criatura gigante (kaiju)', ibuki: 'Um bicho desse tamanho? Coberto de sal, então. E ninguém na cena comenta.', humor: 'assustado', carta: ['Kenta', 'TINHA UM MONSTRO. Perdi a estação e não me arrependo.'] },
  animal: { nome: 'gato', ibuki: 'Um gato? Todo farol tem um gato. Eu devia saber.', humor: 'sorriso', carta: ['Mei', 'De quem é o gato? Já é o meu favorito.'] },
  fantasma: { nome: 'fantasma', ibuki: 'Se eu mostrar um fantasma, vão achar que foi ele que apagou a luz. Gosto do perigo.', humor: 'serio', carta: ['Kiyo', 'Um fantasma! Então a luz... não. Ou sim?'] },
  maquina: { nome: 'robô', ibuki: 'Um robô. No meu farol de 1960. Está bem, eu desenho de costas para não ver.', humor: 'assustado', carta: ['Kenta', 'Não entendi o robô. Quero mais robô.'] },
  desastre: { nome: 'onda gigante', ibuki: 'O mar respondendo por ela. Isso eu sei desenhar.', humor: 'sorriso', carta: ['Mei', 'Aquela onda me deu medo de virar a página.'] },
  explosao: { nome: 'explosão', ibuki: 'Explodir? O capítulo inteiro é sobre silêncio. ...Uma só.', humor: 'bravo', carta: ['Kenta', 'BUM. Finalmente.'] }
};
const EXPR = { triste: 'triste', chorando: 'chorando', bravo: 'com raiva', assustado: 'com medo', sorriso: 'sorrindo', serio: 'séria' };
// Reação dos leitores: [quem, texto, quadro, rastro]
const CARTAS = {
  A1a: ['Kiyo', '“Aí ele apagou” e a página escureceu junto. Senti o frio.', '4-3', 'polegar'], A1b: ['Kiyo', 'Agora ficou aceso? Então quem apagou o quê?', '4-3', 'dobra'],
  A1: ['Kiyo', 'Ele disse que apagou e o farol está aceso bem na minha frente!', '4-3', 'dobra'],
  A2a: ['Kenta', 'Essa parte do lenço desceu redonda.', '5-3', 'polegar'], A2b: ['Kenta', 'Quando foi que ele fez a barba?!', '5-3', 'dobra'],
  A2: ['Kenta', 'Quem é esse cara novo de gorro?', '5-3', 'dobra'],
  A3a: ['Mei', 'A noite inteira no farol. Não respirei.', '6-4', 'polegar'], A3b: ['Mei', 'Amanheceu e anoiteceu em duas páginas?', '6-4', 'dobra'],
  A3: ['Mei', 'Que sol é esse no meio da noite?', '6-4', 'risco'], Sx: ['Kiyo', 'Era só sal do mar? Eu passei um mês pensando nisso.', '2-2', 'risco']
};
const RASTROS = { dobra: 'Voltou para entender', polegar: 'Parou para olhar', risco: 'Passou direto', canto: 'Virou com pressa' };

function julgar(n) { // n = {a, b}
  for (const id in TEMAS) {
    const t = TEMAS[id];
    if (n.a !== n.b && ((t.a.includes(n.a) && t.b.includes(n.b)) || (t.a.includes(n.b) && t.b.includes(n.a)))) return { tema: id, estado: 'completa' };
  }
  return { tema: null, estado: 'fraca' };
}
// decisoes: [{tema, opcao}] ou [{tema, ideia:{tipo, valor, onde}}]
function apurar(decisoes) {
  let total = 0, conf = 1; const cartas = [], rastro = {}, muda = {};
  const junta = (id, m) => { muda[id] = Object.assign({}, muda[id], m); };
  const carta = (c) => { cartas.push(c); rastro[c[2]] = c[3]; };
  for (const p of ['A1', 'A2', 'A3']) {
    const d = decisoes.find((x) => x.tema === p && x.opcao);
    if (d) { total += OPCOES[d.opcao].valor; carta(CARTAS[d.opcao]); } else { total -= 1; carta(CARTAS[p]); }
  }
  for (const d of decisoes) {
    if (d.opcao) {
      const o = OPCOES[d.opcao]; conf += o.conf;
      for (const q in o.muda) junta(q, o.muda[q]);
      if (d.opcao === 'Sx') { total += o.valor; carta(CARTAS[d.opcao]); }
    }
  }
  for (const d of decisoes) if (d.ideia) {
    const { tipo, valor, onde } = d.ideia;
    if (tipo === 'coisa') { junta(onde, { ideia: valor }); cartas.push([...IDEIAS[valor].carta, onde, 'polegar']); rastro[onde] = 'polegar'; }
    else { const q = Object.assign({}, QUADROS[onde], muda[onde]); junta(onde, { gente: (q.gente || []).map((x) => [x[0], x[1], x[2], valor, x[4]]) }); }
  }
  conf = Math.max(0, Math.min(2, conf));
  const passo = total >= 2 ? 1 : total <= -2 ? -1 : 0;
  return { total, conf: ['Fechada', 'Cautelosa', 'Aberta'][conf], estado: ['Última chance', 'Por um fio', 'Respirando'][1 + passo], passo, cartas, rastro, muda };
}
const DIRETORIA = { '-1': 'Os leitores voltaram páginas demais. Mais um número assim e a Maré acaba.', 0: 'Vendeu o mesmo de sempre. Ainda não sei se isso é bom.', 1: 'Pediram o próximo capítulo no balcão. Continue lendo desse jeito.' };
const DESPEDIDA = { Fechada: 'O capítulo 5 está no correio. Pode responder por carta.', Cautelosa: 'Até o mês que vem. Leia com calma.', Aberta: 'Queria te mostrar o rascunho do 5 antes de todo mundo.' };
globalThis.RP = Object.assign(globalThis.RP || {}, { caso: { QUADROS, PISTAS, EXEMPLOS, TEMAS, OPCOES, IDEIAS, EXPR, RASTROS, DIRETORIA, DESPEDIDA, julgar, apurar } });
})();
