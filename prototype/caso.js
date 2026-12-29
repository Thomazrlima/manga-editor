// Caso A: O Farol de Sal. Texto e regras seguem docs/design/game-design.md, seção 8.
(() => {
const g = (...a) => a;
// fala: [quem, texto, canto]. Cantos: te td be bd.
const QUADROS = {
  '1-1': { t: 'alto', cena: 'abertura', titulo: 'O Farol de Sal', sub: 'Capítulo 4: A lanterna apagada', alt: 'O farol na maré baixa' },
  '1-2': { cena: 'escada', gente: [g('shiho', .3, 1, 'serio')], fala: [['Shiho', 'Nove e dez. Foi a essa hora que a luz morreu.', 'td']], alt: 'Shiho sobe a escada' },
  '2-1': { cena: 'lente', alt: 'A lente do farol coberta de sal' },
  '2-2': { t: 'meio', cena: 'lente', obj: 'dedo', fala: [['Shiho', 'Sal do lado de dentro. Com as janelas fechadas.', 'te']], alt: 'Um dedo no cristal salgado' },
  '2-3': { t: 'meio', cena: 'porta', gente: [g('tetsu', .5, .95, 'serio')], fala: [['Tetsu', 'Você não devia subir sozinha.', 'te']], alt: 'O pescador Tetsu à porta' },
  '2-4': { cena: 'sala', gente: [g('shiho', .72, 1, 'bravo')], fala: [['Shiho', 'E você não devia ter a chave.', 'te']], alt: 'Shiho encara Tetsu' },
  '3-1': { cena: 'liso', obj: 'maos', fala: [['Tetsu', 'A porta estava aberta.', 'te']], alt: 'Tetsu mostra as mãos vazias' },
  '3-2': { cena: 'trama', gente: [g('shiho', .28, 1, 'serio')], fala: [['Shiho', 'Só existe uma chave. Meu avô dormia com ela no pescoço.', 'td']], alt: 'Shiho pensa no avô' },
  '3-3': { t: 'meio', cena: 'prateleira', alt: 'Prateleira com uma lata de óleo e um lenço bordado com uma onda' },
  '3-4': { t: 'meio', cena: 'sala', gente: [g('tetsu', .5, .95, 'triste')], fala: [['Shiho', 'O que você viu naquela noite?', 'te']], alt: 'Tetsu olha para a prateleira' },
  '4-1': { cena: 'cais', gente: [g('tetsu', .26, .95, 'serio')], fala: [['Tetsu', 'Eu estava no cais às nove e meia.', 'td']], alt: 'Lembrança: Tetsu no cais, sob chuva' },
  '4-2': { cena: 'feixe', fala: [['Tetsu', 'Vi o feixe bater na água.', 'te']], alt: 'O farol aceso corta o mar' },
  '4-3': { t: 'meio', cena: 'apagado', fala: [['Tetsu', 'Aí ele apagou.', 'te']], alt: 'Escuridão, o farol apagado' },
  '4-4': { t: 'meio', cena: 'barco', nome: 'ANDORINHA', alt: 'O barco Andorinha se parte nas pedras' },
  '5-1': { cena: 'sala', gente: [g('tetsu', .74, 1, 'fala')], fala: [['Tetsu', 'Alguém desceu a escada correndo.', 'te']], alt: 'De volta à sala, Tetsu conta' },
  '5-2': { t: 'meio', cena: 'trama', gente: [g('shiho', .5, .95, 'fala')], fala: [['Shiho', 'Homem ou mulher?', 'te']], alt: 'Shiho pergunta' },
  '5-3': { t: 'meio', cena: 'liso', gente: [g('tetsu', .5, .95, 'serio')], fala: [['Tetsu', 'Usava um lenço. Com uma onda.', 'te']], alt: 'Tetsu lembra do lenço' },
  '5-4': { cena: 'porta', gente: [g('oku', .5, 1, 'neutro')], alt: 'À porta, o rosto nítido da Sra. Oku' },
  '6-1': { t: 'alto', cena: 'sala', gente: [g('oku', .64, 1.4, 'serio')], fala: [['Oku', 'Vim buscar o meu lenço.', 'te']], alt: 'Quadro grande: a Sra. Oku aparece e olha para a prateleira' },
  '6-2': { t: 'meio', cena: 'liso', gente: [g('shiho', .5, .95, 'assustado')], fala: [['Shiho', 'Sra. Oku...', 'te']], alt: 'Shiho surpresa' },
  '6-3': { t: 'meio', cena: 'noite', gente: [g('oku', .5, .64, 'triste')], fala: [['Oku', 'Apaguei a luz para o Genzo descer. Vinte anos, e ele nunca desceu.', 'te']], alt: 'Oku confessa' },
  '6-4': { cena: 'sala', gente: [g('shiho', .74, 1, 'serio')], fala: [['Shiho', 'Então o Tetsu disse a verdade.', 'te']], alt: 'Shiho conclui' },
  '7-1': { cena: 'trama', gente: [g('oku', .28, 1, 'triste')], fala: [['Oku', 'Eu não sabia que havia um barco.', 'td']], alt: 'Oku abatida' },
  '7-2': { t: 'meio', cena: 'liso', obj: 'chaveMao', fala: [['Oku', 'Ele me deu naquela tarde.', 'te']], alt: 'Oku entrega a chave' },
  '7-3': { t: 'meio', cena: 'trama', obj: 'punho', alt: 'A mão de Shiho se fecha sobre a chave' },
  '7-4': { cena: 'sala', gente: [g('shiho', .72, 1, 'sorriso')], fala: [['Shiho', 'Eu perdoo a senhora.', 'te']], alt: 'Shiho sorri' },
  '8-1': { cena: 'acender', gente: [g('shiho', .2, .8, 'sorriso'), g('oku', .82, .8, 'sorriso')], alt: 'As duas acendem a lâmpada' },
  '8-2': { t: 'alto', cena: 'pedras', alt: 'O feixe cruza as pedras' },
  '8-3': { cena: 'rocha', obj: 'luva', fala: [['Shiho', 'A luva do meu avô. A da mão esquerda.', 'te']], alt: 'Uma luva sobre a rocha' }
};
const FICHA = {
  f1: 'Cap. 1: Shun, irmão da Shiho, estava no barco Andorinha, que naufragou há três anos. Nunca foi encontrado.',
  f2: 'Cap. 1: há uma só chave do farol. O avô Genzo dormia com ela no pescoço.',
  f3: 'Cap. 2: na noite do naufrágio, a luz apagou às 21h10.',
  f4: 'Cap. 2: Genzo usa luva na mão esquerda. Ele desapareceu no mês passado.',
  f5: 'Nota da autora: “O sal dentro da lente é a pergunta da série. Resposta no cap. 6.”'
};
const CARTOES = { contradiz: 'Contradiz', cedo: 'Entrega cedo', convence: 'Não convence', forca: 'Perde força' };
const EXPLICA = { contradiz: 'Uma coisa desmente a outra', cedo: 'Conta antes da hora', convence: 'Não dá para acreditar', forca: 'O momento fica fraco' };
const PISTAS = {
  A1: ['Duas pessoas falam de horários. As contas batem?', 'Marque a página 4, quadro 1, e a página 1, quadro 2. Efeito: Contradiz.'],
  A2: ['Uma surpresa da história aparece antes da hora.', 'Marque a página 5, quadro 4 (o rosto na porta), e a página 6, quadro 1. Efeito: Entrega cedo.'],
  A3: ['Alguém perdoa rápido demais. Por que seria tão difícil?', 'Marque a página 7, quadro 4 (o sorriso), e a página 4, quadro 4 (o barco). Efeito: Não convence.']
};
const EXEMPLOS = {
  A1: ['o Tetsu mentiu', 'acerta o horário', 'coloca um monstro gigante'], A2: ['mostra só a mão dela', 'destaca o lenço', 'põe um fantasma atrás dela'],
  A3: ['ela não devia sorrir', 'faz ela chorar', 'coloca um gatinho'], S: ['explica o sal'], C: ['corta essa fala'], L: []
};
// Pares aceitos: qualquer ponta de `a` com qualquer ponta de `b`. Sem `cartoes`, aceita todos.
const TEMAS = {
  A1: { a: ['4-1', '4-2'], b: ['1-2', 'f3', '6-4'], cartoes: ['contradiz', 'convence'], alvo: '4-2', paginas: [1, 4],
    diz: 'São vinte minutos. A Shiho não reparou. Eu também não.', pergunta: 'O que aconteceu às nove e meia?', opcoes: ['A1a', 'A1b'] },
  A2: { a: ['5-4'], b: ['6-1', '5-3'], cartoes: ['cedo', 'forca'], alvo: '5-4', paginas: [5, 6],
    diz: 'Ela já estava ali antes da virada. Eu quis tanto mostrar que mostrei duas vezes.', pergunta: 'Quem o leitor deve ver primeiro?', opcoes: ['A2b', 'A2a'] },
  A3: { a: ['7-4'], b: ['4-4', '7-1', 'f1'], cartoes: ['convence', 'contradiz'], alvo: '7-4', paginas: [4, 7],
    diz: 'O irmão dela estava naquele barco. E eu dei um sorriso para ela.', pergunta: 'O que a Shiho faria com essa dor?', opcoes: ['A3a', 'A3c'] },
  S: { falsa: true, a: ['2-1', '2-2'], b: ['2-1', '2-2', 'f5'], alvo: '2-2', diz: 'Você marcou o sal porque não entendeu. Eu também não quero que entenda. Ainda.', pergunta: 'É a pergunta da série. Confia em mim?', opcoes: ['nada', 'Sx'] },
  C: { falsa: true, a: ['3-2', 'f2'], b: ['7-2', '2-4'], alvo: '3-2', diz: 'Era uma só. Até ele dar a chave para ela. Está na página 7.', pergunta: 'Quer mesmo que eu tire?', opcoes: ['nada', 'Cx'] },
  L: { falsa: true, a: ['8-3'], b: ['f4'], alvo: '8-3', diz: 'Mão esquerda, luva esquerda. Confere com a ficha, olha.', pergunta: '', opcoes: ['nada'] }
};
const OPCOES = {
  A1a: { nome: 'Acertar a hora', faz: 'Tetsu passa a dizer “às nove”.', valor: 1, conf: 0, propoe: true, reage: 'Certo. Ninguém tropeça mais. É só isso, eu acho.', humor: 'neutro', quadro: '4-1', muda: { '4-1': { fala: [['Tetsu', 'Eu estava no cais às nove.', 'td']] } } },
  A1b: { nome: 'Deixar a Shiho desconfiar', faz: 'Ela percebe que o Tetsu mentiu.', valor: 1, conf: 1, propoe: true, aviso: 'Promessa: alguém vai ter que perguntar por quê no próximo número.', reage: 'Então ela tem que desconfiar. Gostei mais dele agora.', humor: 'sorriso', quadro: '6-4', muda: { '6-4': { fala: [['Shiho', 'Então o Tetsu mentiu. Às nove e meia não havia luz nenhuma.', 'te']], gente: [g('shiho', .74, 1, 'bravo')] } } },
  A2b: { nome: 'Tirar o rosto e aumentar o lenço', faz: 'O quadro da Oku sai. O do lenço ocupa o lugar.', valor: 0, conf: 0, propoe: true, reage: 'Quem viu o lenço na página 3 vai saber. Quem não viu, vai voltar.', humor: 'sorriso', quadro: '5-4', muda: { '5-4': { cena: 'trama', gente: [], obj: 'lenco', alt: 'O lenço com a onda, em destaque' } } },
  A2a: { nome: 'Mostrar só a mão no batente', faz: 'O rosto só aparece depois da virada.', valor: 1, conf: -1, reage: 'Está bem. Mas eu confiava em quem viu o lenço.', humor: 'triste', quadro: '5-4', muda: { '5-4': { cena: 'noite', gente: [], obj: 'batente', alt: 'Só uma mão no batente da porta' } } },
  A3a: { nome: 'A Shiho não responde', faz: 'Sem fala e sem sorriso.', valor: 1, conf: 0, propoe: true, reage: 'Posso deixar isso doendo?', humor: 'triste', quadro: '7-4', muda: { '7-4': { fala: null, gente: [g('shiho', .5, 1.15, 'triste')], alt: 'Shiho em silêncio, sem sorrir' } } },
  A3c: { nome: 'Trocar só a fala', faz: '“Eu ainda não sei se perdoo.”', valor: 0, conf: -1, reage: 'O texto hesita e o rosto continua sorrindo. Mas a revista é sua.', humor: 'serio', quadro: '7-4', muda: { '7-4': { fala: [['Shiho', 'Eu ainda não sei se perdoo.', 'te']] } } },
  Sx: { nome: 'Explicar o sal agora', faz: 'A Shiho conta de onde veio o sal.', valor: -1, conf: -1, reage: 'Pronto. Agora é só sal.', humor: 'bravo', quadro: '2-2', muda: { '2-2': { fala: [['Shiho', 'É sal do mar. Entrou quando alguém abriu a lente.', 'te']] } } },
  Cx: { nome: 'Cortar a fala da chave', faz: 'A chave única não é mais citada.', valor: -1, conf: -1, reage: 'Então, na página 7, ela entrega uma chave qualquer.', humor: 'bravo', quadro: '3-2', muda: { '3-2': { fala: null } } },
  nada: { nome: 'Deixar como está', faz: 'A autora tem razão.', valor: 0, conf: 0, propoe: true, reage: 'Obrigada por perguntar antes de riscar.', humor: 'sorriso', muda: {} }
};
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
  A1a: ['Kiyo', 'A luz, a hora, o cais: tudo bate. Li sem parar.', '4-1', 'risco'], A1b: ['Kiyo', 'O Tetsu mentiu! Já tenho três teorias e nenhuma é boa para ele.', '6-4', 'polegar'],
  A1: ['Kiyo', 'Se a luz morreu às nove e dez, o que ele viu às nove e meia? Procurei a resposta e acho que é só engano.', '4-1', 'dobra'],
  A2a: ['Kenta', 'Perdi minha estação. Culpa da mão na porta.', '5-4', 'canto'], A2b: ['Mei', 'De onde essa senhora saiu? Tive que voltar para achar o lenço.', '5-4', 'dobra'],
  A2: ['Kenta', 'Virei a página para ver quem era. Eu já sabia quem era.', '5-4', 'risco'],
  A3a: ['Mei', 'Ela não disse nada. Fiquei parada nesse quadro.', '7-4', 'polegar'], A3c: ['Kiyo', 'Ela não sabe se perdoa, mas está sorrindo?', '7-4', 'dobra'],
  A3: ['Mei', 'O irmão dela estava naquele barco e acabou assim, com um sorriso?', '7-4', 'dobra'],
  Sx: ['Kiyo', 'Era só sal do mar? Eu passei um mês pensando nisso.', '2-2', 'risco'], Cx: ['Mei', 'Por que ela ficou tão emocionada com uma chave?', '7-2', 'dobra']
};
const RASTROS = { dobra: 'Voltou para entender', polegar: 'Parou para olhar', risco: 'Passou direto', canto: 'Virou com pressa' };

const chave = (x, y) => [x, y].sort().join('|');
function julgar(n) { // n = {a, b, cartao}
  for (const id in TEMAS) {
    const t = TEMAS[id];
    if (n.a !== n.b && ((t.a.includes(n.a) && t.b.includes(n.b)) || (t.a.includes(n.b) && t.b.includes(n.a))))
      return { tema: id, estado: !t.cartoes || t.cartoes.includes(n.cartao) ? 'completa' : 'foco' };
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
      if (d.opcao === 'Sx' || d.opcao === 'Cx') { total += o.valor; carta(CARTAS[d.opcao]); }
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
globalThis.RP = Object.assign(globalThis.RP || {}, { caso: { QUADROS, FICHA, CARTOES, EXPLICA, PISTAS, EXEMPLOS, TEMAS, OPCOES, IDEIAS, EXPR, RASTROS, DIRETORIA, DESPEDIDA, julgar, apurar, chave } });
})();
