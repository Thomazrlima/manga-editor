// A temporada: sorteia, com a semente do jogo, os erros de cada capítulo e monta os quadros com a arte que já existe.
// Edições 2 e 3: o capítulo escrito à mão, com parte dos erros dele, mais páginas sorteadas. Edições 4 e 5: tudo sorteado.
// A conta de cada edição está em PLANO. Nada aqui usa rede nem relógio: a mesma semente dá a mesma temporada.
(() => {
const RP = (globalThis.RP = globalThis.RP || {});

// total de erros; `aqui` = quantos se resolvem lendo o balão do próprio quadro; `nova` = mínimo da regra estreante; `falsos` = alarmes falsos.
const PLANO = { 2: { total: 4, aqui: 2, nova: 1, falsos: 1 }, 3: { total: 5, aqui: 1, nova: 2, falsos: 1 }, 4: { total: 6, aqui: 1, nova: 1, falsos: 1 }, 5: { total: 6, aqui: 0, nova: 1, falsos: 2 } };
// Erros dos capítulos escritos à mão que dependem do que saiu impresso: entram sempre.
const DO_CANON = { farol: { 2: ['2-1'], 3: ['2-2'] }, punho: { 2: ['2-1'] } };
// Mudar uma destas coisas num quadro que estava certo é estrago.
const GUARDA = ['cena', 'ceu', 'lua', 'fogo', 'nivel', 'faca', 'par', 'sombra', 'mancha', 'dono', 'vidro', 'rachas', 'pose', 'linhas', 'som', 'preto'];
const MEXEU = [['Kenta', 'Isso estava certo antes. Quem mexeu?'], ['Mei', 'Esse quadro mudou sozinho no meio da história.'], ['Kiyo', 'Aí quebrou o que estava funcionando.']];

function dado(texto) {
  let h = 2166136261; for (const ch of texto) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return () => { h = (h + 0x6d2b79f5) >>> 0; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const um = (l, r) => l[Math.floor(r() * l.length)];
const embaralha = (l, r) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Um quadro: base (de qual desenho), muda (estado por cima), texto e quem fala.
const p = (base, muda = {}, texto, quem = 'Narração') => ({ base, muda, fala: texto ? [[quem, texto, quem === 'Narração' ? 'be' : 'te']] : [] });
const ve = (...v) => (e) => v.includes(e);
const lados = (e) => !!e.lado === (e.enquadra === 'espelho');
const semFala = (re) => (fala) => !fala.some((f) => re.test(f[1]));
// Um erro: regra (número da edição que a estreia), assunto `k` (um por capítulo), quadros antes, o quadro errado e o que o conserta.
const erro = (id, r, k, antes, alvo, certo, dica, ok, ruim, extra = {}) => ({ id, r, k, antes, alvo, certo, dica, ok, ruim, depois: [], ...extra });

// `fim`: o par vai, emendado, para o fim do capítulo (tempo, luz e nocaute não podem ser desfeitos pelos quadros soltos).
// `se(canon)`: a peça só entra quando os desenhos dela combinam com o que já saiu impresso.

// ---------- Cozinha das Nove Luas
function cozinha() {
  const C = RP.casos.cozinha;
  const outra = (w) => (w.lua === 'cheia' ? 'minguante' : 'cheia');
  return {
    mundo: (c, r) => ({ lua: um(['cheia', 'minguante', 'crescente'], r), fogo: 'baixo', par: !c.semSombra, sombra: !c.semSombra, mancha: true }),
    base: (b) => C.quadros[b].estado,
    opcoes: (b) => C.quadros[b].opcoes,
    desenhar: (b, e, W, H) => C.desenhar(b, e, W, H),
    abre: 'Outra noite.', capa: (w) => p('1-1'),
    capitulos: { 4: ['Capítulo 10: A casa cheia', 'Rin: Arco novo, chefe. Primeiro: agora vale tudo o que já saiu.'], 5: ['Capítulo 11: A receita da mãe', 'Rin: Este tem lembrança. Saku: e a mãe aparece, quase.'] },
    comentos: ['Saku: este saiu de uma vez.', 'Rin: olhe com calma.', 'Saku: a mão estava leve.', 'Rin: ritmo de cozinha: devagar.', 'Saku: gostei deste.', 'Rin: sem comentários. Ainda.', 'Saku: a tinta secou agorinha.', 'Rin: quadro de respirar.', 'Saku: esse eu defendo.', 'Rin: não defende tanto.', 'Saku: dá fome só de olhar.', 'Rin: a composição é minha. Saku: o charme é meu.', 'Saku: esse deu trabalho.', 'Rin: gosto do silêncio aqui.', 'Saku: fiz cantarolando.', 'Rin: ele desafinava.'],
    erros: [
      erro('lua', 2, 'lua', [p('1-1')], (w, r) => p('4-4', { lua: um([outra(w), 'nova', 'sem'], r) }), (e, f, w) => e.lua === w.lua, 'a lua da janela', ['Kiyo', 'A mesma lua do começo ao fim. Senti a noite inteira.'], ['Kiyo', 'A lua trocou de fase no meio da noite?']),
      erro('fogo', 2, 'fogo', [p('2-2')], (w, r) => p('3-1', { fogo: um([false, 'alto'], r) }), (e) => e.fogo === 'baixo' || e.fogo === true, 'o fogo debaixo da panela', ['Mei', 'O fogo baixinho até o fim. Aconchego.'], ['Mei', 'O fogo mudou sozinho de uma página para outra.']),
      erro('tigela', 2, 'nivel', [p('4-1', { nivel: 'vazia' })], (w, r) => p('4-2', { nivel: um(['cheia', 'metade'], r) }), (e) => e.nivel === 'vazia', 'o que sobrou na tigela', ['Kenta', 'Tigela limpa. Que fome.'], ['Kenta', 'Ele bebeu tudo e a sopa voltou?']),
      erro('faca', 2, 'faca', [p('2-1', { faca: 'cabo' })], (w, r) => p('2-1', { faca: um(['duas', 'colher', 'sem'], r), cara: 'neutro' }), (e) => e.faca === 'cabo', 'o que ela tem na mão', ['Haru', 'O toc toc não parou um segundo.'], ['Haru', 'Ela trocou de utensílio no meio do corte?']),
      erro('hashi', 2, 'par', [p('4-3')], (w, r) => p('4-3', { par: um(['tres', 'cruzado', 'nenhum'], r) }), (e, f, w) => e.par === w.par, 'os hashi no balcão', ['Kiyo', 'Contei os hashi duas vezes. Bateu.'], ['Kiyo', 'Os hashi mudaram de um quadro para outro.']),
      erro('sombra', 2, 'sombra', [p('4-4')], (w, r) => p('4-4', { sombra: um(['gato', 'duas'], r) }), (e, f, w) => e.sombra === w.sombra, 'a sombra na parede', ['Sr. Ueda', 'A sombra permanece. Fiquei quieto.'], ['Sr. Ueda', 'A sombra virou outra coisa sem aviso.']),
      erro('pagina', 2, 'mancha', [p('1-3')], (w, r) => p('1-3', { mancha: um(['rasgo', 'desenho', 'tinta'], r) }), (e) => e.mancha === true, 'a página do caderno', ['Nina', 'O caderno igualzinho. Detalhe lindo.'], ['Nina', 'O caderno estragou de um jeito novo do nada.']),
      erro('limpo', 3, 'mancha', [], () => p('1-3', { mancha: false }), (e) => e.mancha === true, 'o caderno da mãe', ['Kiyo', 'A mancha está lá. Como deve ser.'], ['Kiyo', 'Limparam a mancha da mãe?!'], { fato: 'A mancha da mãe nunca sai do caderno.' }),
      erro('alto', 3, 'fogo', [], () => p('2-2', { fogo: 'alto' }), (e) => e.fogo !== 'alto', 'o tamanho das chamas', ['Mei', 'Caldo de paciência. Deu para sentir.'], ['Mei', 'Fogo alto no caldo das nove luas?'], { fato: 'O caldo das nove luas nunca vê fogo alto.' }),
      erro('lagrima', 3, 'cara:hana', [], () => p('2-1', { cara: 'chorando', faca: 'cabo' }), (e) => e.cara !== 'chorando', 'o rosto dela na tábua', ['Haru', 'Ela firme na tábua. Gosto dela assim.'], ['Haru', 'A Hana chorando em cima da comida? Ela nunca.'], { fato: 'A Hana não chora cozinhando: “lágrima salga o caldo”.' }),
      erro('resto', 3, 'nivel', [], (w, r) => p('4-2', { nivel: um(['metade', 'quase'], r) }), (e) => e.nivel === 'vazia', 'a tigela que volta', ['Kenta', 'Raspou tudo, como sempre.'], ['Kenta', 'O visitante deixando resto? Ele nunca deixa.'], { fato: 'O visitante nunca deixa nada na tigela.' }),
      erro('duas', 3, 'faca', [], () => p('2-1', { faca: 'duas' }), (e) => !['duas', 'ponta'].includes(e.faca), 'as facas', ['Nina', 'A faca da mãe. Só ela.'], ['Nina', 'De onde saiu a segunda faca?'], { fato: 'A Hana só tem uma faca, a que foi da mãe.' }),
      erro('pares', 3, 'par', [], (w) => p('4-3', { par: !w.par }), (e, f, w) => e.par === w.par, 'quantos hashi há no balcão', ['Kiyo', 'Os hashi respeitam o que já saiu. Obrigado.'], ['Kiyo', 'Já tinha saído outra quantidade de hashi!']),
      erro('cadeira', 3, 'sombra', [], (w) => p('4-4', { sombra: !w.sombra }), (e, f, w) => e.sombra === w.sombra, 'a cadeira da mãe', ['Sr. Ueda', 'A cadeira como a deixamos. Comovente.'], ['Sr. Ueda', 'A cadeira desmente o que já foi publicado.']),
      erro('semlua', 3, 'lua', [], (w, r) => p('1-1', { lua: um(['nova', 'sem'], r) }), (e, f, w) => e.lua === w.lua, 'o céu da janela', ['Kiyo', 'A lua sempre ali, vigiando.'], ['Kiyo', 'Noite sem lua em “Nove Luas”?'], { fato: 'Nas nove noites sempre há lua à vista na janela.' }),
      erro('transborda', 3, 'nivel', [], () => p('3-2', { nivel: 'transbordando' }), (e) => e.nivel === 'cheia', 'o quanto ela serve', ['Kenta', 'Cheia na medida. Capricho.'], ['Kenta', 'A Hana derramando caldo no balcão?'], { fato: 'A Hana nunca deixa a tigela transbordar: caldo no balcão é desperdício.' }),
      erro('azar', 3, 'par', [], () => p('4-3', { par: 'cruzado' }), (e, f, w) => e.par === w.par, 'o jeito dos hashi', ['Kiyo', 'Hashi lado a lado, como manda a mesa.'], ['Kiyo', 'Hashi cruzados na casa da Hana? Cruzes.'], { fato: 'Nesta casa nunca se cruzam os hashi: a mãe dizia que chama azar.' }),
      erro('folha', 4, 'lado', [], () => p('1-2', { lado: true }), lados, 'o lado do nó no lenço', ['Haru', 'O lenço do lado certo. Sim, eu reparo.'], ['Haru', 'A ponta do lenço pulou de lado.'], { fato: 'A ponta do lenço da Hana sai do lado direito de quem lê.' }),
      erro('ponta', 4, 'faca', [], () => p('2-1', { faca: 'ponta' }), (e) => e.faca !== 'ponta', 'para onde a lâmina aponta', ['Dona Fumi', 'Faca deitada, como se deve.'], ['Dona Fumi', 'Essa lâmina apontada para mim não passa.']),
      erro('memoria', 5, 'lembranca', [p('1-3', { atmosfera: 'lembranca' }, 'Anos atrás.')], () => p('1-2'), (e) => e.atmosfera === 'lembranca', 'quando isto aconteceu', ['Kiyo', 'A lembrança inteira na mesma luz. Chorei.'], ['Kiyo', 'Isso é lembrança ou é agora? Me perdi.'], { depois: [p('2-2', {}, 'Hoje.')] }),
      // A bíblia cobrada ao contrário: a narração anuncia a ocasião e o quadro tem de obedecer.
      erro('visita', 2, 'lua', [], () => p('1-1', {}, 'A lua avisou: vem visita do outro lado.'), (e, f) => e.lua === 'vermelha' || semFala(/visita|vem jantar/i)(f), 'o aviso que a lua dá', ['Kiyo', 'Lua vermelha na hora do aviso. Arrepiei.'], ['Kiyo', 'Avisou visita e a lua não mudou de cor?'], { biblia: true }),
      erro('damae', 2, 'nivel', [], () => p('3-2', { nivel: 'cheia' }, 'Esta é a sua, mãe.', 'Hana'), (e, f) => e.nivel === 'vazia' || semFala(/sua, mãe|da senhora/i)(f), 'a tigela que ela oferece', ['Sr. Ueda', 'A oferenda vazia. Entendi tudo.'], ['Sr. Ueda', 'A oferenda à mãe saiu servida.'], { biblia: true }),
      erro('adoca', 3, 'faca', [], () => p('2-1', { faca: 'cabo' }, 'Hoje é dia de doce.', 'Hana'), (e, f) => e.faca === 'colher' || semFala(/dia de doce|hoje tem doce/i)(f), 'o que ela usa nesse dia', ['Haru', 'Dia de doce, colher de pau. Lembraram.'], ['Haru', 'Dia de doce e ela de faca?'], { biblia: true }),
      erro('repouso', 3, 'fogo', [], () => p('3-1', { fogo: 'baixo' }, 'Agora o caldo descansa.', 'Hana'), (e, f) => !e.fogo || semFala(/descansa/i)(f), 'o fogo na hora do descanso', ['Sr. Ueda', 'Fogo apagado, caldo quieto. Bonito.'], ['Sr. Ueda', 'O caldo descansa fervendo?'], { biblia: true }),
      erro('finadosdois', 3, 'par', [], () => p('4-3', {}, 'Noite de Finados.'), (e, f) => e.par === 'tres' || semFala(/finados/i)(f), 'quantos pares a noite pede', ['Nina', 'Três pares nos Finados. Fiel à casa.'], ['Nina', 'Nos Finados faltou hashi no balcão.'], { biblia: true }),
      erro('lamina', 2, 'faca', [p('2-1', { faca: 'cabo' })], () => p('2-1', { faca: 'lamina' }), (e) => e.faca === 'cabo', 'por onde ela segura a faca', ['Haru', 'Mão no cabo, do começo ao fim.'], ['Haru', 'Ela virou a faca e ficou segurando o fio?']),
      erro('semgas', 2, 'fogo', [p('2-2', { fogo: false }, 'Acabou o gás. Hoje não tem mais fogo.')], () => p('3-1', { fogo: 'baixo' }), (e) => !e.fogo, 'o que aconteceu com o gás', ['Mei', 'Sem gás, sem chama. Senti o frio da cozinha.'], ['Mei', 'O gás acabou e o fogo voltou sozinho?']),
      erro('mudo', 2, 'cara:visitante', [p('2-3', {}, 'O visitante chegou sem voz. Nem um pio até o fim.')], () => p('3-3', {}, 'Que delícia!', 'Visitante'), (e, f) => !f.some((x) => x[0] === 'Visitante'), 'se ele podia falar', ['Mei', 'O silêncio dele disse tudo.'], ['Mei', 'Ele não estava sem voz? Falou como se nada.'], { fim: true }),
      erro('briga', 3, 'cara:hana', [], () => p('1-2', { cara: 'raiva.2' }), (e) => !/^(raiva|bravo)/.test(e.cara), 'o humor dela no balcão', ['Haru', 'A Hana de portas abertas, sem cara feia.'], ['Haru', 'A Hana brava com a visita? Nunca.'], { fato: 'No balcão da mãe não se briga: a Hana nunca faz cara de raiva.' }),
      erro('rabisco', 3, 'mancha', [], () => p('1-3', { mancha: 'desenho' }), (e) => e.mancha === true, 'o que há na página', ['Nina', 'A página como a mãe deixou.'], ['Nina', 'Quem rabiscou o caderno da mãe?'], { fato: 'Ninguém escreve nem desenha no caderno da mãe.' }),
      erro('cadeiralado', 4, 'lado', [], () => p('4-4', { lado: true }), lados, 'de que lado fica a cadeira', ['Haru', 'A cadeira no canto de sempre.'], ['Haru', 'A cadeira da mãe mudou de parede.'], { fato: 'A cadeira da mãe fica à esquerda de quem lê; a janela, à direita.' }),
      erro('voltoulembranca', 5, 'lembranca', [p('1-3', { atmosfera: 'lembranca' }, 'Anos atrás.'), p('2-2', {}, 'Hoje.')], () => p('2-1', { atmosfera: 'lembranca', faca: 'cabo' }), (e) => e.atmosfera !== 'lembranca', 'o que as legendas já encerraram', ['Kiyo', 'Voltou ao presente sem me perder.'], ['Kiyo', 'Já era “Hoje” e a página continuou amarelada.'])
    ],
    aqui: [
      erro('pardele', 1, 'par', [], () => p('4-3', { par: false }, 'Pus o par dele também.', 'Hana'), (e, f) => e.par === true || semFala(/par dele/i)(f), 'o que ela diz ter posto', ['Kiyo', 'Dois pares, como ela disse.'], ['Kiyo', 'Ela pôs o par dele onde? Só vejo um.']),
      erro('vergonha', 1, 'cara:visitante', [], () => p('2-3', { cara: 'sorriso' }, 'Que vergonha, vim de mãos vazias.', 'Visitante'), (e, f) => /^vergonha/.test(e.cara) || semFala(/vergonha/i)(f), 'o rosto de quem se envergonha', ['Haru', 'Corou até o capuz. Adorei.'], ['Haru', '“Que vergonha” todo sorridente?']),
      erro('borbulha', 1, 'fogo', [], () => p('3-1', { fogo: false }, 'Olha como borbulha!', 'Hana'), (e, f) => !!e.fogo || semFala(/borbulha/i)(f), 'o que ferve a panela', ['Mei', 'Borbulhou na minha cabeça.'], ['Mei', '“Borbulha” com o fogão apagado?']),
      erro('borda', 1, 'nivel', [], () => p('3-2', { nivel: 'vazia' }, 'Cheia até a borda.', 'Hana'), (e, f) => !['vazia', 'transbordando'].includes(e.nivel) || semFala(/borda/i)(f), 'o que ela serve', ['Kenta', 'Que tigela generosa.'], ['Kenta', '“Cheia até a borda” e não tem nada.']),
      erro('luar', 1, 'lua', [], (w) => (w.lua === 'cheia' ? p('1-1', { lua: 'minguante' }, 'Que lua cheia!', 'Hana') : p('1-1', { lua: 'cheia' }, 'A lua está fininha hoje.', 'Hana')), (e, f, w) => e.lua === w.lua || semFala(/lua/i)(f), 'a lua enquanto ela fala', ['Kiyo', 'Olhei a lua junto com ela.'], ['Kiyo', 'Ela fala de uma lua e a janela mostra outra.']),
      erro('mansinho', 1, 'fogo', [], () => p('2-2', { fogo: 'alto' }, 'Fogo baixinho, sem pressa.', 'Hana'), (e, f) => e.fogo === 'baixo' || e.fogo === true || semFala(/baixinho/i)(f), 'as chamas enquanto ela fala', ['Mei', 'Senti o caldo mansinho.'], ['Mei', '“Fogo baixinho” com labareda?']),
      erro('susto', 1, 'cara:visitante', [], () => p('3-3', { cara: 'sorriso' }, 'Que susto de sabor!', 'Visitante'), (e, f) => e.cara === 'surpresa' || semFala(/susto/i)(f), 'o rosto de quem prova', ['Haru', 'A cara de susto dele é ótima.'], ['Haru', '“Que susto” sorrindo tranquilo?'])
    ],
    falsos: [
      erro('vermelha', 2, 'lua', [], () => p('1-1', { lua: 'vermelha' }, 'Hoje vem visita.', 'Hana'), (e) => e.lua === 'vermelha', '', ['Kiyo', 'Lua vermelha! Vem visita do outro lado.'], ['Kiyo', 'Tiraram a lua vermelha, o aviso da visita!'], { fato: 'Lua vermelha é aviso de visita do outro lado.', defesa: 'Rin: a lua vermelha é de propósito, avisa a visita. Saku: está na bíblia... mudei.' }),
      erro('oferenda', 2, 'nivel', [], () => p('3-2', { nivel: 'vazia' }, 'Esta é a sua, mãe.', 'Hana'), (e) => e.nivel === 'vazia', '', ['Sr. Ueda', 'A tigela vazia para a mãe. Respeito.'], ['Sr. Ueda', 'Encheram a oferenda. Perdeu o sentido.'], { fato: 'A tigela oferecida à mãe vai vazia.', defesa: 'Saku: é oferenda, vai vazia mesmo. Rin: está na bíblia. ...Mudamos.' }),
      erro('finados', 2, 'par', [], () => p('4-3', { par: 'tres' }, 'Noite de Finados.'), (e) => e.par === 'tres', '', ['Nina', 'Três pares nos Finados. Que detalhe.'], ['Nina', 'Cadê o terceiro par dos Finados?'], { fato: 'Na noite de Finados a Hana põe três pares de hashi.', defesa: 'Rin: três pares é costume de Finados. Saku: está anotado... mas mudei.' }),
      erro('doce', 2, 'faca', [], () => p('2-1', { faca: 'colher' }, 'Hoje é dia de doce.', 'Hana'), (e) => e.faca === 'colher', '', ['Haru', 'Colher de pau em dia de doce. Que carinho.'], ['Haru', 'Doce se mexe com colher, não com faca!'], { fato: 'Em dia de doce a Hana troca a faca pela colher de pau.', defesa: 'Saku: é dia de doce, é colher mesmo. Rin: está na bíblia. ...Mudamos.' }),
      erro('descanso', 2, 'fogo', [], () => p('3-1', { fogo: false }, 'Agora o caldo descansa.', 'Hana'), (e) => !e.fogo, '', ['Sr. Ueda', 'O caldo descansando. Descansei junto.'], ['Sr. Ueda', 'Acenderam o fogo na hora do descanso.'], { fato: 'Quando a Hana diz que o caldo descansa, o fogo fica apagado mesmo.', defesa: 'Rin: ela apagou para o caldo descansar. Saku: está na bíblia... mudei.' }),
      erro('mingau', 2, 'par', [], () => p('4-3', { par: 'nenhum' }, 'Noite de mingau.'), (e) => e.par === 'nenhum', '', ['Nina', 'Mingau se come de colher. Detalhe fino.'], ['Nina', 'Puseram hashi na noite do mingau.'], { fato: 'Em noite de mingau não se põe hashi no balcão.', defesa: 'Rin: mingau é de colher, sem hashi. Saku: está na bíblia... mudei.' }),
      erro('rasgada', 2, 'faca', [], () => p('2-1', { faca: 'sem' }, 'Manjericão se rasga com a mão.', 'Hana'), (e) => e.faca === 'sem', '', ['Haru', 'Rasgando a folha na mão, como a mãe.'], ['Haru', 'Meteram faca no manjericão!'], { fato: 'Manjericão a Hana rasga com a mão: a faca não toca nele.', defesa: 'Saku: manjericão é na mão. Rin: está na bíblia. ...Mudamos.' }),
      erro('saudade', 2, 'cara:visitante', [], () => p('3-3', { cara: 'chorando' }, 'Tem gosto de casa.', 'Visitante'), (e) => e.cara === 'chorando', '', ['Mei', 'Chorou na primeira colherada. Eu também.'], ['Mei', 'Secaram o choro de quem lembrou de casa.'], { fato: 'Quem sente gosto de casa chora na primeira colherada.', defesa: 'Rin: é choro de saudade, é para ficar. Saku: está na bíblia... mudei.' })
    ],
    formas: {
      lua: [{ antes: [p('4-4')], alvo: (w, r) => p('1-1', { lua: um([outra(w), 'nova', 'sem'], r) }) }],
      fogo: [{ antes: [p('3-1', { fogo: 'baixo' })], alvo: (w, r) => p('2-2', { fogo: um([false, 'alto'], r) }) }],
      tigela: [
        { antes: [p('4-2', { nivel: 'metade' })], alvo: p('4-2', { nivel: 'cheia' }), certo: (e) => ['metade', 'quase', 'vazia'].includes(e.nivel), explica: 'Restava meia tigela e ela apareceu cheia. A sopa não volta sozinha.' }
      ],
      alto: [{ alvo: p('3-1', { fogo: 'alto' }) }],
      semlua: [{ alvo: (w, r) => p('4-4', { lua: um(['nova', 'sem'], r) }) }],
      semgas: [{ alvo: p('3-1', { fogo: 'alto' }) }, { alvo: p('2-2', { fogo: 'baixo' }) }],
      memoria: [{ alvo: p('2-3') }, { alvo: p('3-3') }, { alvo: p('4-3') }],
      voltoulembranca: [{ alvo: p('1-2', { atmosfera: 'lembranca' }) }, { alvo: p('2-3', { atmosfera: 'lembranca' }) }],
    },
    enche: [['cara:hana', p('1-2')], ['cara:visitante', p('2-3')], ['cara:visitante', p('3-4')], ['cara:visitante', p('3-3')], ['cara:hana', p('1-2', { cara: 'sorriso' })], ['lua', p('1-1')], ['fogo', p('2-2')], ['mancha', p('1-3')], ['cara:visitante', p('2-3', { cara: 'surpresa' })], ['par', p('4-3')], ['cara:visitante', p('2-3', { cara: 'sorriso' })], ['cara:visitante', p('3-4', { cara: 'sorriso' })], ['fogo', p('3-1')], ['sombra', p('4-4')], ['faca', p('2-1')], ['cara:hana', p('1-2', { cara: 'surpresa' })]]
  };
}

// ---------- Punho de Vidro
function punho() {
  const C = RP.casos.punho;
  // Os closes com rachaduras contáveis vêm do desenho do último capítulo do arco.
  const perto = C.continuacao({ erradas: [], ideias: [], passo: 0 }, 3);
  const rachas = [1, 2, 3].map((n) => ({ id: 'r' + n, rotulo: ['Uma rachadura', 'Duas rachaduras', 'Três rachaduras'][n - 1], muda: { rachas: n }, palavras: [['uma rachadura', 'so uma'], ['duas'], ['tres']][n - 1] }));
  const outro = (w) => (w.dono === 'tora' ? 'daigo' : 'tora');
  const closes = { R: '1-2', P: '1-3' };
  // Alguns desenhos (3-4, 2-1, 2-2, 3-3, 5-3) põem o vidro sempre no Daigo: só entram enquanto ele for o dono.
  const daigoTem = (c) => c.dono !== 'tora';
  return {
    mundo: (c) => ({ dono: c.dono || 'daigo', vidro: true }),
    base: (b) => (closes[b] ? { dono: 'daigo', vidro: true, rachas: 1 } : C.quadros[b].estado),
    opcoes: (b) => (closes[b] ? [...C.quadros['1-2'].opcoes, ...rachas] : C.quadros[b].opcoes),
    desenhar: (b, e, W, H) => (closes[b] ? perto.desenhar(closes[b], e, W, H) : C.desenhar(b, e, W, H)),
    abre: 'Outra luta.', capa: () => p('1-1'),
    capitulos: { 4: ['Capítulo 15: Outro vidro', 'Arco novo. Vale o que já saiu, chefe. Confere.'], 5: ['Capítulo 16: Antes do vidro', 'Tem passado neste. Presta atenção na moldura.'] },
    comentos: ['Traço rápido. De propósito.', 'Aqui o chão tem que tremer.', 'Conta junto comigo.', 'Sem conversa: olha.', 'Esse me custou a noite.', 'Peso no preto.', 'Senti o golpe desenhando.', 'Não pisca nesse.', 'Fiz de uma vez, sem rascunho.', 'Olha o espaço em volta.', 'Esse grita sozinho.', 'Gastei tinta aqui.', 'Calma antes da pancada.', 'Vira rápido pra ver.', 'Esse é pra pregar na parede.', 'Tá vivo, né?'],
    erros: [
      erro('rachas', 2, 'rachas', [p('R', { rachas: 2 })], () => p('P', { rachas: 1 }), (e) => e.rachas >= 2, 'quantas rachaduras o vidro tem', ['Kiyo', 'As rachaduras só aumentam. Que aflição boa.'], ['Kiyo', 'Uma rachadura se curou sozinha?']),
      erro('joelho', 2, 'pose', [p('3-1', { pose: 'joelhos.2' }, 'O joelho dele quebrou.')], () => p('4-1', { pose: 'ataca' }, 'No segundo seguinte.'), (e) => ['joelhos.2', 'joelhos', 'caindo'].includes(e.pose), 'o estado das pernas do Tora', ['Kenta', 'Sem joelho e sem pulo. Coerente.'], ['Kenta', 'Quebrou o joelho e já está voando?'], { fim: true }),
      erro('troca', 2, 'dono', [p('1-1')], (w) => p('2-3', { dono: outro(w) }), (e, f, w) => e.dono === w.dono && e.vidro, 'em qual lutador está o vidro', ['Kenta', 'O vidro firme no mesmo braço.'], ['Kenta', 'O vidro pulou de lutador entre uma página e outra.']),
      erro('nocaute', 2, 'pose', [p('5-2', { pose: 'caindo' }, 'Tora apaga.')], () => p('3-1', { pose: 'comemora' }, 'Um segundo depois.'), (e) => ['caindo', 'joelhos', 'joelhos.2'].includes(e.pose), 'o que o Tora consegue fazer depois de apagar', ['Mei', 'Apagou e ficou apagado.'], ['Mei', 'Desmaiou e já está comemorando?'], { fim: true }),
      erro('nua', 2, 'dono', [p('2-3')], () => p('4-4', { vidro: false }), (e, f, w) => e.vidro && e.dono === w.dono, 'a mão que acerta', ['Kiyo', 'O vidro foi até o queixo.'], ['Kiyo', 'O vidro sumiu bem na hora do golpe.']),
      erro('dono', 3, 'dono', [], (w) => p('2-3', { dono: outro(w) }), (e, f, w) => e.dono === w.dono && e.vidro, 'de quem é o vidro, pelo que já saiu', ['Kenta', 'Respeitaram o dono do vidro.'], ['Kenta', 'Já saiu quem tem o vidro. Esse não é.']),
      erro('carne', 3, 'dono', [], () => p('2-3', { vidro: false }), (e) => e.vidro, 'o punho', ['Nina', 'O vidro está onde devia.'], ['Nina', 'Cadê o vidro? Mão de carne agora?'], { fato: 'O punho de vidro não some sozinho: enquanto não estourar, ele está lá.' }),
      erro('choro', 3, 'cara:tora', [], () => p('1-3', { cara: 'chorando' }), (e) => e.cara !== 'chorando', 'os olhos do Tora', ['Haru', 'Olho seco do Tora. Medo.'], ['Haru', 'O Tora chorando no meio da luta? Ele nunca.'], { fato: 'O Tora não chora em luta. Nunca.' }),
      erro('riso', 3, 'cara:daigo', [], () => p('4-2', { cara: 'sorriso' }), (e) => !['sorriso', 'deboche.2'].includes(e.cara), 'o rosto do Daigo olhando para cima', ['Mei', 'O Daigo sério até o fim.'], ['Mei', 'Sorrindo antes de a luta acabar? Não é ele.'], { fato: 'O Daigo não sorri antes de a luta acabar.' }),
      erro('festa', 3, 'pose', [], () => p('5-2', { pose: 'comemora' }), (e) => !['comemora', 'bloqueio.3'].includes(e.pose), 'o jeito do Tora', ['Kenta', 'O Tora sem festa. É ele.'], ['Kenta', 'O Tora comemorando? Desde quando?'], { fato: 'O Tora nunca comemora: acha falta de respeito.' }),
      erro('linhas', 3, 'linhas', [], () => p('2-1', { linhas: 'muitas' }), (e) => e.linhas !== 'muitas', 'o excesso no traço', ['Sr. Ueda', 'Golpe limpo, como o autor gosta.'], ['Sr. Ueda', 'Tanta linha que não se vê o rapaz.'], { fato: 'O Goro nunca enche o quadro de linhas: golpe limpo.', se: daigoTem }),
      erro('ploc', 3, 'som', [], (w, r) => p('4-4', { som: um(['ploc', 'BOOOM'], r) }), (e) => !['ploc', 'BOOOM'].includes(e.som), 'o barulho do golpe', ['Kenta', 'CRAC! Senti no dente.'], ['Kenta', 'Esse não é o barulho do vidro.'], { fato: 'O punho de vidro faz CRAC ou silêncio. Nenhum outro barulho.' }),
      erro('estourou', 2, 'dono', [p('5-1', {}, 'O vidro estourou.')], () => p('4-4', {}, 'Um segundo depois.'), (e) => !e.vidro, 'o que sobrou na mão dele', ['Kiyo', 'Estourou e acabou. A mão nua doeu.'], ['Kiyo', 'O vidro estourou e já voltou inteiro?'], { fim: true }),
      erro('defende', 3, 'pose', [], () => p('4-1', { pose: 'bloqueio.3' }), (e) => !['bloqueio.3', 'comemora'].includes(e.pose), 'o que o Tora faz', ['Kenta', 'O Tora só vai para cima. É ele.'], ['Kenta', 'O Tora se encolhendo na guarda?'], { fato: 'O Tora nunca se defende: só ataca.' }),
      erro('deboche', 3, 'cara:daigo', [], () => p('4-2', { cara: 'deboche.2' }), (e) => !['deboche.2', 'sorriso'].includes(e.cara), 'a cara do Daigo', ['Mei', 'O Daigo respeita até o fim.'], ['Mei', 'O Daigo mostrando a língua? Nunca.'], { fato: 'O Daigo nunca debocha do adversário.' }),
      erro('espelho', 4, 'lado', [], () => p('3-4', { lado: true }), lados, 'de que lado vem o braço', ['Haru', 'O braço vem do lado certo.'], ['Haru', 'O braço de vidro trocou de lado.'], { fato: 'No close de frente, o braço de vidro do Daigo vem do lado esquerdo de quem lê.', se: daigoTem }),
      erro('cantos', 4, 'lado', [], () => p('1-1', { lado: true }), lados, 'o lado de cada lutador na arena', ['Haru', 'Cada um no seu canto.'], ['Haru', 'Os dois trocaram de canto na arena.'], { fato: 'Na arena vista de longe, o Tora fica à esquerda de quem lê e o Daigo à direita.' }),
      erro('memoria', 5, 'lembranca', [p('1-1', { atmosfera: 'lembranca' }, 'Anos atrás.')], (w) => p(daigoTem(w) ? '3-3' : '4-2'), (e) => e.atmosfera === 'lembranca', 'quando isto aconteceu', ['Kiyo', 'O passado todo na mesma moldura.'], ['Kiyo', 'Ele caiu agora ou anos atrás?'], { depois: [(w) => p(daigoTem(w) ? '2-1' : '1-3', {}, 'Hoje.')] }),
      erro('gemeu', 2, 'cara:tora', [], () => p('1-3', { cara: 'bravo' }, 'O golpe doeu.'), (e, f) => e.cara === 'sorriso' || semFala(/do(eu|er)/i)(f), 'o que o Tora faz quando dói', ['Kiyo', 'Doeu e ele riu. É o Tora.'], ['Kiyo', 'Doeu e ele fez cara feia? Não é assim.'], { biblia: true }),
      erro('claro', 2, 'preto', [], () => p('4-3', { preto: false }, 'Vem a pancada decisiva.'), (e, f) => !!e.preto || semFala(/decisiva/i)(f), 'o que o Goro faz antes dessa pancada', ['Sr. Ueda', 'O preto antes do fim. Prendi o ar.'], ['Sr. Ueda', 'A decisiva veio sem o preto de sempre.'], { biblia: true }),
      erro('semfinta', 3, 'cara:tora', [], () => p('1-3', { cara: 'bravo' }, 'Vem, garoto…', 'Tora'), (e, f) => e.cara === 'assustado' || semFala(/(vem|chega mais), garoto|vem cá, garoto/i)(f), 'como ele chama o adversário', ['Kenta', 'A finta de medo. Clássico dele.'], ['Kenta', 'Chamou o garoto sem fingir medo?'], { biblia: true }),
      erro('sempreito', 3, 'pose', [], () => p('3-1', { pose: 'encarada.5' }, 'Antes do gongo.'), (e, f) => e.pose === 'joelhos.2' || semFala(/antes do gongo|para o gongo/i)(f), 'o que ele faz antes do gongo', ['Sr. Ueda', 'De joelhos antes de tudo. Certo.'], ['Sr. Ueda', 'O gongo vem aí e ele esqueceu a reverência.'], { biblia: true }),
      erro('cheio', 3, 'som', [], () => p('4-4', { som: true }, 'Em cheio.'), (e, f) => !e.som || semFala(/em cheio/i)(f), 'o barulho de um golpe desses', ['Kiyo', 'Em cheio, sem um som. Perfeito.'], ['Kiyo', 'Golpe em cheio com barulho? O Goro não faz assim.'], { biblia: true }),
      erro('chute', 3, 'pose', [], () => p('4-1', { pose: 'chute.2' }), (e) => !e.pose.startsWith('chute'), 'com o que ele luta', ['Kenta', 'Só punho, como tem de ser.'], ['Kenta', 'O Tora chutando? Aqui é só punho.'], { fato: 'O Tora não chuta: luta só com as mãos.' }),
      erro('calouse', 2, 'cara:daigo', [p('3-3', { cara: 'dor.2' }, 'Daigo mordeu a língua. Não fala mais nesta luta.')], () => p('4-2', {}, 'Ainda dá!', 'Daigo'), (e, f) => !f.some((x) => x[0] === 'Daigo'), 'se ele ainda conseguia falar', ['Mei', 'Calado e de pé. Doeu em mim.'], ['Mei', 'Mordeu a língua e saiu falando?'], { fim: true, se: daigoTem }),
      erro('canhao', 4, 'lado', [], () => p('4-4', { lado: true }), lados, 'de que lado entra o soco no queixo', ['Haru', 'O soco veio do lado dele.'], ['Haru', 'O Daigo apareceu do outro lado no soco.'], { fato: 'No golpe no queixo, o Daigo entra pela direita de quem lê.' }),
      erro('voltoulembranca', 5, 'lembranca', [p('1-1', { atmosfera: 'lembranca' }, 'Anos atrás.'), p('3-2', {}, 'Hoje.')], () => p('1-3', { atmosfera: 'lembranca' }), (e) => e.atmosfera !== 'lembranca', 'o que as legendas já encerraram', ['Kiyo', 'Voltou para hoje sem tropeço.'], ['Kiyo', 'Já era “Hoje” e a página seguiu no passado.'])
    ],
    aqui: [
      erro('respeitoso', 1, 'cara:daigo', [], () => p('4-2', { cara: 'sorriso' }, 'Daigo fecha a cara.'), (e, f) => ['bravo', 'firme.2'].includes(e.cara) || semFala(/fecha a cara/i)(f), 'o rosto do Daigo', ['Mei', 'A cara fechada dele. Medo.'], ['Mei', '“Fecha a cara” sorrindo desse jeito?']),
      erro('aguenta', 1, 'dono', [], (w) => (daigoTem(w) ? p('3-4', { vidro: false }, 'O vidro aguenta.', 'Daigo') : p('2-3', { vidro: false }, 'O vidro aguenta.', 'Tora')), (e, f) => !!e.vidro || semFala(/vidro/i)(f), 'o que ele mostra', ['Kenta', 'Aguentou!'], ['Kenta', '“O vidro aguenta”. Que vidro?']),
      erro('caiu', 1, 'pose', [], () => p('5-2', { pose: 'comemora' }, 'E o gigante caiu.'), (e, f) => e.pose === 'caindo' || semFala(/caiu/i)(f), 'onde o gigante está', ['Mei', 'Ouvi o tombo.'], ['Mei', '“Caiu” de braços para cima?']),
      erro('calado', 1, 'som', [], () => p('4-4', {}, 'Nem um som na piscina.'), (e, f) => !e.som || semFala(/nem um som/i)(f), 'o barulho desenhado', ['Kenta', 'O silêncio doeu mais.'], ['Kenta', '“Nem um som” com um CRAC desse tamanho?']),
      erro('furia', 1, 'cara:tora', [], () => p('1-3', { cara: 'sorriso' }, 'Tora está furioso.'), (e, f) => e.cara === 'bravo' || semFala(/furioso/i)(f), 'os olhos do Tora', ['Haru', 'Que olhar de fúria.'], ['Haru', '“Furioso” com olhinho feliz?']),
      erro('pavor', 1, 'cara:daigo', [], () => p('4-2', { cara: 'sorriso' }, 'Que medo…', 'Daigo'), (e, f) => e.cara === 'assustado' || semFala(/medo/i)(f), 'o rosto de quem tem medo', ['Mei', 'O medo passou para mim.'], ['Mei', '“Que medo” com esse sorriso?'])
    ],
    falsos: [
      erro('antes', 2, 'dono', [], () => p('3-4', { vidro: false, atmosfera: 'lembranca' }, 'Anos atrás.'), (e) => !e.vidro, '', ['Sr. Ueda', 'O punho de antes do acidente. Doeu.'], ['Sr. Ueda', 'Puseram vidro antes do acidente.'], { se: daigoTem, fato: 'Antes do acidente, o Daigo tinha as duas mãos de carne.', defesa: 'É antes do acidente, chefe. Mão de carne. Tá na bíblia... mudei.', depois: [p('1-3', {}, 'Hoje.')] }),
      erro('doi', 2, 'cara:tora', [], () => p('1-3', { cara: 'sorriso' }, 'O golpe doeu.'), (e) => e.cara === 'sorriso', '', ['Kiyo', 'Doeu e ele riu. Que personagem.'], ['Kiyo', 'O riso de dor do Tora sumiu.'], { fato: 'Quando dói, o Tora sorri. É assim que ele esconde.', defesa: 'Ele ri quando dói. É o personagem. ...Fiz o que pediu.' }),
      erro('breu', 2, 'preto', [], () => p('4-3'), (e) => !!e.preto, '', ['Sr. Ueda', 'O preto antes da pancada. Fechei os olhos.'], ['Sr. Ueda', 'Sem o preto, o golpe veio sem susto.'], { fato: 'Antes da pancada decisiva, o Goro pinta um quadro todo preto.', defesa: 'O preto é meu. É o olho fechando. ...Tirei.' }),
      erro('finta', 2, 'cara:tora', [], () => p('1-3', { cara: 'assustado' }, 'Vem, garoto…', 'Tora'), (e) => e.cara === 'assustado', '', ['Kenta', 'Fingindo medo para puxar o garoto. Malandro.'], ['Kenta', 'Cadê a finta de medo do Tora?'], { fato: 'Quando chama o adversário, o Tora finge que está com medo.', defesa: 'É finta. Ele finge medo para chamar. ...Mudei.' }),
      erro('reverencia', 2, 'pose', [], () => p('3-1', { pose: 'joelhos.2' }, 'Antes do gongo.'), (e) => e.pose === 'joelhos.2', '', ['Sr. Ueda', 'De joelhos antes do gongo. Respeito.'], ['Sr. Ueda', 'Tiraram a reverência do Tora.'], { fato: 'Antes do gongo, o Tora se ajoelha em respeito ao adversário.', defesa: 'Ele se ajoelha antes do gongo. Sempre. ...Levantei.' }),
      erro('seco', 2, 'som', [], () => p('4-4', { som: false }, 'Em cheio.'), (e) => !e.som, '', ['Kiyo', 'Em cheio e nem um som. Arrepiei.'], ['Kiyo', 'Puseram barulho no golpe em cheio.'], { fato: 'Quando o golpe entra em cheio, o som some de propósito.', defesa: 'Em cheio não faz barulho. É a regra. ...Pus, já que insiste.' }),
      erro('gongo', 2, 'cara:daigo', [], () => p('4-2', { cara: 'sorriso' }, 'Soou o gongo. Acabou.'), (e) => e.cara === 'sorriso', '', ['Mei', 'Acabou, e só então ele sorriu. Chorei.'], ['Mei', 'Tiraram o sorriso do fim da luta.'], { fato: 'Quando a luta acaba, o Daigo sorri. Só então.', defesa: 'Acabou a luta, agora ele sorri. ...Fechei a cara dele.' }),
      erro('vestiario', 2, 'cara:tora', [], () => p('1-3', { cara: 'chorando' }, 'No vestiário, depois de tudo.'), (e) => e.cara === 'chorando', '', ['Sr. Ueda', 'O gigante chorando sozinho. Que coragem.'], ['Sr. Ueda', 'Secaram o choro do vestiário.'], { fato: 'Fora do ringue, no vestiário, o Tora chora sem vergonha.', defesa: 'No vestiário ele pode chorar. ...Enxuguei.' })
    ],
    formas: {
      rachas: [{ antes: [p('R', { rachas: 3 })], alvo: p('P', { rachas: 2 }), certo: (e) => e.rachas >= 3 }],
      joelho: [{ alvo: p('4-1', { pose: 'corrida.4' }, 'No segundo seguinte.'), explica: 'O joelho do Tora tinha quebrado, e ele logo aparece de pé, na luta. Cabia o Tora no chão.' }],
      nocaute: [{ alvo: p('3-1', { pose: 'ataca' }, 'Um segundo depois.'), explica: 'O Tora tinha apagado e já aparece de pé. Tinha que continuar caído.' }, { alvo: p('4-1', { pose: 'encarada.5' }, 'Um segundo depois.'), explica: 'O Tora tinha apagado e já aparece de pé. Tinha que continuar caído.' }],
      estourou: [{ alvo: p('3-2', {}, 'Um segundo depois.') }, { alvo: p('1-1', {}, 'Um segundo depois.') }],
      memoria: [{ alvo: p('4-2') }, { alvo: p('1-3') }],
      voltoulembranca: [{ alvo: p('4-2', { atmosfera: 'lembranca' }) }, { alvo: p('3-1', { atmosfera: 'lembranca' }) }],
      troca: [{ antes: [p('2-3')], alvo: (w) => p('3-2', { dono: outro(w) }) }, { antes: [p('3-2')], alvo: (w) => p('1-1', { dono: outro(w) }) }],
      dono: [{ alvo: (w) => p('3-2', { dono: outro(w) }) }, { alvo: (w) => p('1-1', { dono: outro(w) }) }],
      nua: [{ alvo: p('3-2', { vidro: false }), explica: 'O vidro sumiu sem ter estourado. Ele só some se estourar.' }, { alvo: p('1-1', { vidro: false }), explica: 'O vidro sumiu sem ter estourado. Ele só some se estourar.' }],
      carne: [{ alvo: p('3-2', { vidro: false }) }, { alvo: p('1-1', { vidro: false }) }],
      deboche: [{ alvo: (w) => p(daigoTem(w) ? '5-3' : '4-2', { cara: 'deboche.2' }) }],
      festa: [{ alvo: p('3-1', { pose: 'comemora' }) }, { alvo: p('4-1', { pose: 'comemora' }) }],
      defende: [{ alvo: p('3-1', { pose: 'bloqueio.3' }) }, { alvo: p('5-2', { pose: 'bloqueio.3' }) }],
      chute: [{ alvo: p('3-1', { pose: 'chute.2' }) }, { alvo: p('5-2', { pose: 'chute.2' }) }],
      choro: [{ alvo: p('1-3', { cara: 'chorando' }, 'Terceiro assalto.') }, { alvo: p('1-3', { cara: 'chorando' }, 'O Daigo avança.') }],
      linhas: [{ alvo: (w) => p(daigoTem(w) ? '2-2' : '2-1', { linhas: 'muitas' }) }],
      ploc: [{ alvo: (w, r) => p(daigoTem(w) ? '2-1' : '4-4', { som: um(['ploc', 'BOOOM'], r) }) }]
    },
    enche: [['cara:tora', p('1-3')], ['cara:daigo', p('3-3'), daigoTem], ['linhas', p('2-2'), daigoTem], ['dono', p('1-1')], ['cara:daigo', p('4-2')], ['pose', p('4-1')], ['som', p('2-1'), daigoTem], ['rachas', p('R', { rachas: 2 })], ['cara:daigo', p('5-3'), daigoTem], ['dono', p('3-2')], ['pose', p('3-1')], ['som', p('4-4')]]
  };
}

// ---------- O Farol de Sal
function farol() {
  const K = RP.caso, C = RP.casos.farol;
  const sh = (expr = 'serio', x = .6, vista, gesto) => ['shiho', x, .8, expr, 0, vista, gesto];
  const oku = (expr = 'serio', x = .5) => ['oku', x, .8, expr];
  const te = (w, expr = 'serio', vista, gesto, troca) => [(w.barba !== !!troca ? 'tetsu' : K.SEM_BARBA), .5, .8, expr, 0, vista, gesto];
  // Cada quadro é [cena, gente, resto]; o "base" é o próprio estado.
  const q = (cena, gente, resto, texto, quem) => p(null, { cena, ...(gente ? { gente } : {}), ...resto }, texto, quem);
  const familia = (c) => (c.startsWith('sala') ? 'sala' : c.startsWith('feixe') || c === 'apagado' ? 'feixe' : c);
  return {
    mundo: (c) => ({ barba: !c.raspou }),
    base: () => ({}),
    opcoes: (b, e, fala) => C.opcoesDe('x', { cena: familia(e.cena), ceu: e.ceu, gente: e.gente, fala }).map((o) => (o.muda.ceu === null ? { ...o, muda: { ceu: 'dia' } } : o)),
    desenhar: (b, e, W, H) => {
      const emCima = (b?.fala || []).some((f) => f[2][0] === 't');
      const gente = e.gente && (emCima ? e.gente.map(([quem, x, s, ...r]) => [quem, x, s * .86, ...r]) : e.gente);
      return RP.arte.quadro({ ...e, gente, escala: .62, dim: [W, H] });
    },
    abre: 'Outra noite.', capa: () => q('abertura', null, { ceu: 'noite' }),
    capitulos: { 4: ['Capítulo 7: A segunda chave', 'Chefe, arco novo. Os leitores lembram de tudo, e eu também.'], 5: ['Capítulo 8: A avó do sal', 'Este vai e volta no tempo. Cuida das molduras comigo?'] },
    comentos: ['Desenhei o silêncio deste.', 'Repare na luz.', 'Este me deu trabalho.', 'O mar estava difícil.', 'Gosto de como ficou quieto.', 'Sem pressa aqui.', 'Ouça o vento neste.', 'Apaguei três vezes.', 'Há sal no canto da página.', 'Este é curto de propósito.', 'Pensei na minha avó.', 'A linha do horizonte demorou.', 'Pode olhar devagar.', 'Deixei um vazio ali.', 'Este quase ficou de fora.', 'A luz é quem fala.'],
    erros: [
      erro('janela', 2, 'hora', [q('sala', [sh()])], (w, r) => q(um(['salaDia', 'salaTarde'], r), [oku()], {}, 'Um minuto depois.'), (e) => e.cena === 'sala', 'a hora na janela', ['Mei', 'A noite inteira naquela sala. Senti.'], ['Mei', 'A noite virou dia em um minuto?'], { fim: true }),
      erro('chuva', 2, 'hora', [q('salaChuva', [sh('triste')])], () => q('sala', [sh('serio', .4)], {}, 'Um minuto depois.'), (e) => e.cena === 'salaChuva' || e.atmosfera === 'chuva', 'o que acontece lá fora', ['Kiyo', 'A chuva não deu trégua.'], ['Kiyo', 'Choveu, e um minuto depois nem uma gota?'], { fim: true }),
      erro('escuro', 2, 'luz', [q('apagado', null, {}, 'Apagou.', 'Tetsu')], () => q('feixe', null, {}, 'Um minuto depois.'), (e) => e.cena === 'apagado', 'a lâmpada do farol', ['Kiyo', 'O escuro continuou. Arrepio.'], ['Kiyo', 'Quem acendeu o farol? Tinha apagado.'], { fim: true }),
      erro('ceu', 2, 'ceu', [q('rocha', null, { ceu: 'tempestade', obj: 'luva' })], () => q('abertura', null, { ceu: 'noite' }, 'Um minuto depois.'), (e) => e.ceu === 'tempestade', 'o tempo sobre o mar', ['Sr. Ueda', 'O temporal se manteve. Bem feito.'], ['Sr. Ueda', 'O temporal desapareceu sem explicação.'], { fim: true }),
      erro('luto2', 2, 'luz', [q('feixeVermelho', null, {}, 'Luto no mar.', 'Tetsu')], () => q('feixe', null, {}, 'Um minuto depois.'), (e) => e.cena === 'feixeVermelho', 'a cor do feixe', ['Kiyo', 'O vermelho ficou a noite toda.'], ['Kiyo', 'O luto durou um minuto?'], { fim: true }),
      erro('rosto', 2, 'barba', [(w) => q('sala', [te(w)])], (w) => q('porta', [te(w, 'serio', undefined, undefined, true)]), (e, f, w) => K.semBarba(e) !== w.barba, 'o rosto do Tetsu', ['Kenta', 'É o mesmo Tetsu nas duas páginas.'], ['Kenta', 'O Tetsu mudou de cara entre uma página e outra.']),
      erro('barba', 3, 'barba', [], (w) => q('cais', [te(w, 'serio', 'perfil', undefined, true)]), (e, f, w) => K.semBarba(e) !== w.barba, 'o Tetsu que os leitores conhecem', ['Kenta', 'O Tetsu como ficou na revista.'], ['Kenta', 'Já saiu outra cara para o Tetsu!']),
      erro('oku', 3, 'cara:oku', [], () => q('sala', [oku('sorriso')]), (e) => e.gente[0][3] !== 'sorriso', 'o rosto da Oku', ['Mei', 'A Oku sem sorrir. Pesa.'], ['Mei', 'A Oku sorrindo? Depois daquilo?'], { fato: 'A Oku não sorri desde o naufrágio.' }),
      erro('mar', 3, 'cara:shiho', [], () => q('cais', [sh('sorriso', .5, 'perfil')]), (e) => e.gente[0][3] !== 'sorriso', 'a Shiho diante do mar', ['Mei', 'O mar e ela calada.'], ['Mei', 'A Shiho sorrindo para o mar que levou o irmão?'], { fato: 'Desde o naufrágio, a Shiho não sorri diante do mar.' }),
      erro('nevoa', 3, 'ceu', [], () => q('rocha', null, { ceu: 'nevoa', obj: 'luva' }), (e) => e.ceu !== 'nevoa', 'o ar da ilha', ['Haru', 'A ilha limpa, do jeito dela.'], ['Haru', 'Névoa na ilha que não tem névoa?'], { fato: 'Não há névoa na ilha há vinte anos.' }),
      erro('fraca', 3, 'luz', [], () => q('feixeFraco'), (e) => e.cena !== 'feixeFraco', 'a força do feixe', ['Kiyo', 'O feixe inteiro cortando a noite.'], ['Kiyo', 'Essa lâmpada não enfraquece. O que houve?'], { fato: 'A lâmpada não enfraquece: ou brilha inteira, ou se apaga.' }),
      erro('dedo', 3, 'gesto', [], (w) => q('sala', [te(w, 'serio', undefined, 'aponta')]), (e) => e.gente.every((a) => !['aponta', 'erguida'].includes(a[6])), 'a mão do Tetsu', ['Sr. Ueda', 'Homem contido, o Tetsu.'], ['Sr. Ueda', 'O Tetsu apontando o dedo? Não é dele.'], { fato: 'O Tetsu não aponta para ninguém: a mãe dele proibia.' }),
      erro('mao', 3, 'gesto', [], (w) => q('sala', [te(w, 'serio', undefined, 'erguida')]), (e) => e.gente.every((a) => !['erguida', 'aponta', 'acena'].includes(a[6])), 'a mão do Tetsu', ['Sr. Ueda', 'O Tetsu de mãos baixas, como sempre.'], ['Sr. Ueda', 'O Tetsu de mão erguida? Não combina.'], { fato: 'O Tetsu nunca levanta a mão dentro de casa.' }),
      erro('encara', 3, 'cara:oku', [], () => q('sala', [['oku', .5, .8, 'serio', 0, 'costas']]), (e) => e.gente[0][5] !== 'costas', 'para onde a Oku está virada', ['Mei', 'A Oku encara tudo de frente.'], ['Mei', 'A Oku de costas para nós?'], { fato: 'A Oku nunca dá as costas: ela encara até quando esconde algo.' }),
      erro('farol', 4, 'lado', [], () => q('feixe', null, { lado: true }), lados, 'de que lado fica o farol', ['Haru', 'O farol no lugar.'], ['Haru', 'Mudaram o farol de lado na ilha?'], { fato: 'Visto do mar, o farol fica do lado direito da página.' }),
      erro('memoria', 5, 'lembranca', [q('porta', [oku()], { atmosfera: 'lembranca' }, 'Anos atrás.')], () => q('escada', [oku('serio', .3)]), (e) => e.atmosfera === 'lembranca', 'quando isto aconteceu', ['Kiyo', 'A lembrança da Oku inteira, sem furo.'], ['Kiyo', 'A Oku está lembrando ou está lá agora?'], { depois: [q('sala', [sh()], {}, 'Hoje.')] }),
      erro('semluto', 2, 'luz', [], () => q('feixe', null, {}, 'Morreu alguém no mar.', 'Tetsu'), (e, f) => e.cena === 'feixeVermelho' || semFala(/no mar|o mar levou/i)(f), 'a cor que o farol põe nesses casos', ['Kiyo', 'O feixe de luto. Entendi sem palavra.'], ['Kiyo', 'Alguém morreu no mar e o farol nem mudou.'], { biblia: true }),
      erro('mentiu', 2, 'vista', [], (w) => q('sala', [te(w)], {}, 'O Tetsu está mentindo.'), (e, f) => e.gente[0][5] === 'costas' || semFala(/mentindo|é mentira/i)(f), 'como a Natsume desenha quem mente', ['Kenta', 'De costas: peguei a mentira.'], ['Kenta', 'Mentindo de frente? A Natsume não faz isso.'], { biblia: true }),
      erro('meianoite', 3, 'luz', [], () => q('feixe', null, {}, 'Meia-noite em ponto.'), (e, f) => e.cena === 'apagado' || semFala(/meia-noite/i)(f), 'o que acontece à meia-noite', ['Sr. Ueda', 'O descanso da lâmpada. Pontual.'], ['Sr. Ueda', 'Meia-noite e a lâmpada não descansou.'], { biblia: true }),
      erro('algas', 3, 'hora', [], () => q('sala', [oku()], {}, 'As algas fervem sem parar.'), (e, f) => e.cena === 'salaNevoa' || semFala(/algas/i)(f), 'como fica a sala nessa hora', ['Mei', 'A sala embaçada de alga. Senti.'], ['Mei', 'Algas fervendo e o ar limpinho?'], { biblia: true }),
      erro('quasechora', 3, 'cara:shiho', [], () => q('sala', [sh('serio')], {}, 'Falta pouco para a Shiho chorar.'), (e, f) => e.gente[0][3] === 'sorriso' || semFala(/chorar/i)(f), 'o que ela faz antes de chorar', ['Mei', 'Aquele sorriso antes do choro. Acabou comigo.'], ['Mei', 'Ela vai chorar e nem sorriu antes?'], { biblia: true }),
      erro('exalta', 3, 'cara:oku', [], () => q('sala', [oku('bravo')]), (e) => e.gente[0][3] !== 'bravo', 'o gênio da Oku', ['Haru', 'A Oku gelada, sem explodir.'], ['Haru', 'A Oku furiosa? Ela nunca sobe o tom.'], { fato: 'A Oku nunca se exalta: nem cara de raiva ela faz.' }),
      erro('avista', 3, 'cara:shiho', [], () => q('sala', [sh('chorando')], {}, 'A Oku a observa da porta.'), (e) => e.gente[0][3] !== 'chorando', 'a Shiho na frente da Oku', ['Mei', 'Engoliu o choro na frente dela.'], ['Mei', 'Chorando na frente da Oku? Jamais.'], { fato: 'A Shiho nunca chora na frente da Oku.' }),
      erro('silencio', 2, 'cara:oku', [q('porta', [oku('serio', .4)], {}, 'Daqui em diante, a Oku não diz mais uma palavra.')], () => q('sala', [oku('triste')], {}, 'Feche a porta.', 'Oku'), (e, f) => !f.some((x) => x[0] === 'Oku'), 'se a Oku ainda falava', ['Mei', 'A boca fechada dela pesou.'], ['Mei', 'Não ia dizer mais nada, e falou.'], { fim: true }),
      erro('marlado', 4, 'lado', [], () => q('abertura', null, { ceu: 'noite', lado: true }), lados, 'de que lado fica o farol visto do mar', ['Haru', 'O farol firme à direita.'], ['Haru', 'O farol foi parar do outro lado do mar.'], { fato: 'Visto do mar, o farol fica do lado direito da página.' }),
      erro('janelalado', 4, 'lado', [], (w) => q('sala', [sh()], { lado: true }), lados, 'de que lado fica a janela da sala', ['Haru', 'A janela onde sempre esteve.'], ['Haru', 'A janela da sala trocou de parede.'], { fato: 'Na sala do farol, a janela fica à esquerda de quem lê.' }),
      erro('voltoulembranca', 5, 'lembranca', [q('porta', [oku()], { atmosfera: 'lembranca' }, 'Anos atrás.'), q('sala', [sh()], {}, 'Hoje.')], () => q('trama', [sh('serio', .5)], { atmosfera: 'lembranca' }), (e) => e.atmosfera !== 'lembranca', 'o que as legendas já encerraram', ['Kiyo', 'Voltou ao presente com clareza.'], ['Kiyo', 'Já era “Hoje” e a página continuou no passado.'])
    ],
    aqui: [
      erro('aberta', 1, 'ceu', [], () => q('abertura', null, {}, 'Fim de tarde sobre o mar.'), (e, f) => e.ceu === 'entardecer' || semFala(/fim de tarde/i)(f), 'a cor do céu sobre o mar', ['Sr. Ueda', 'O mar alaranjado. Bonito fim de tarde.'], ['Sr. Ueda', '“Fim de tarde” com sol de meio-dia?']),
      erro('manha', 1, 'hora', [], () => q('sala', [sh('serio')], {}, 'Já amanheceu.', 'Shiho'), (e, f) => e.cena === 'salaDia' || semFala(/amanheceu/i)(f), 'a luz na janela', ['Mei', 'O sol chegou com a fala.'], ['Mei', '“Já amanheceu” com a lua na janela?']),
      erro('temporal', 1, 'ceu', [], () => q('rocha', null, { ceu: 'noite', obj: 'luva' }, 'O temporal chegou com tudo.'), (e, f) => e.ceu === 'tempestade' || semFala(/temporal/i)(f), 'o céu enquanto a narração fala', ['Sr. Ueda', 'Ouvi o trovão.'], ['Sr. Ueda', '“Temporal” com céu limpo?']),
      erro('rubra', 1, 'luz', [], () => q('feixe', null, {}, 'A luz ficou vermelha.', 'Shiho'), (e, f) => e.cena === 'feixeVermelho' || semFala(/vermelha/i)(f), 'a cor do feixe', ['Kiyo', 'O vermelho me gelou.'], ['Kiyo', '“Vermelha” e o feixe está branco.']),
      erro('pavor', 1, 'cara:shiho', [], () => q('trama', [sh('sorriso', .5)], {}, 'Estou apavorada.', 'Shiho'), (e, f) => e.gente[0][3] === 'assustado' || semFala(/apavorada/i)(f), 'o rosto dela', ['Mei', 'O pavor dela me pegou.'], ['Mei', '“Apavorada” e sorrindo?']),
      erro('apagou', 1, 'luz', [], () => q('feixe', null, {}, 'A lâmpada morreu.', 'Tetsu'), (e, f) => e.cena === 'apagado' || semFala(/morreu/i)(f), 'o farol enquanto ele fala', ['Kiyo', 'Escureceu junto com a frase.'], ['Kiyo', '“Morreu” e o farol está aceso.'])
    ],
    falsos: [
      erro('luto', 2, 'luz', [], () => q('feixeVermelho', null, {}, 'Por quem será?', 'Shiho'), (e) => e.cena === 'feixeVermelho', '', ['Kiyo', 'Luz vermelha: alguém se foi no mar. Gelei.'], ['Kiyo', 'Tiraram o vermelho do luto!'], { fato: 'Quando alguém morre no mar, o farol brilha vermelho.', defesa: 'É luz de luto, chefe, está na bíblia. ...Mas troquei.' }),
      erro('sorriso', 2, 'cara:shiho', [], () => q('sala', [sh('sorriso')], {}, 'Ele não volta mais.', 'Shiho'), (e) => e.gente[0][3] === 'sorriso', '', ['Mei', 'Ela sorri quando vai chorar. Acabou comigo.'], ['Mei', 'O sorriso triste dela sumiu.'], { fato: 'A Shiho sorri quando está para chorar.', defesa: 'Ela sorri antes de chorar. É dela. ...Mudei.' }),
      erro('costas', 2, 'vista', [], (w) => q('sala', [te(w, 'serio', 'costas')], {}, 'Não fui eu.', 'Tetsu'), (e) => e.gente[0][5] === 'costas', '', ['Kenta', 'De costas: está mentindo!'], ['Kenta', 'Ele virou de frente e a pista da mentira se foi.'], { fato: 'Quando alguém mente, a Natsume desenha de costas.', defesa: 'De costas é porque ele mente. Está na bíblia... virei.' }),
      erro('repouso', 2, 'luz', [], () => q('apagado', null, {}, 'Hora do descanso.', 'Tetsu'), (e) => e.cena === 'apagado', '', ['Sr. Ueda', 'O farol descansando. Prendi o ar.'], ['Sr. Ueda', 'Acenderam o farol no descanso dele.'], { fato: 'À meia-noite o Tetsu apaga o farol um instante, para a lâmpada descansar.', defesa: 'É o descanso da lâmpada, está na bíblia. ...Acendi.' }),
      erro('vapor', 2, 'hora', [], () => q('salaNevoa', [oku()], {}, 'As algas estão fervendo.', 'Oku'), (e) => e.cena === 'salaNevoa', '', ['Mei', 'Senti o cheiro das algas.'], ['Mei', 'Cadê a fumaceira das algas da Oku?'], { fato: 'Quando a Oku ferve algas, a sala fica toda enfumaçada.', defesa: 'É vapor de alga, chefe. Está na bíblia. ...Abri a janela.' }),
      erro('antesdomar', 2, 'cara:shiho', [], () => q('cais', [sh('sorriso', .5, 'perfil')], { atmosfera: 'lembranca' }, 'Antes do naufrágio.'), (e) => e.gente[0][3] === 'sorriso', '', ['Mei', 'Ela sorrindo para o mar, antes de tudo. Doeu.'], ['Mei', 'Tiraram o sorriso de quando o mar ainda era bom.'], { fato: 'Antes do naufrágio, a Shiho sorria olhando o mar.', defesa: 'É antes, chefe: ela ainda sorria. Está na bíblia... mudei.', depois: [q('sala', [sh()], {}, 'Hoje.')] }),
      erro('nevoavelha', 2, 'ceu', [], () => q('rocha', null, { ceu: 'nevoa', obj: 'luva', atmosfera: 'lembranca' }, 'Trinta anos atrás.'), (e) => e.ceu === 'nevoa', '', ['Haru', 'A névoa de antigamente. Que ideia.'], ['Haru', 'Há trinta anos tinha névoa. Cadê?'], { fato: 'Há mais de vinte anos, a ilha vivia coberta de névoa.', defesa: 'Trinta anos atrás havia névoa. Está na bíblia... limpei.', depois: [q('sala', [sh()], {}, 'Hoje.')] })
    ],
    formas: {
      janela: [{ antes: [q('sala', [oku('serio', .4)])], alvo: (w, r) => q(um(['salaDia', 'salaTarde'], r), [sh()], {}, 'Um minuto depois.') }],
      chuva: [{ antes: [q('salaChuva', [oku('triste')])], alvo: q('sala', [oku('serio', .4)], {}, 'Um minuto depois.') }],
      rosto: [
        { antes: [(w) => q('porta', [te(w)])], alvo: (w) => q('sala', [te(w, 'serio', undefined, undefined, true)]) },
        { antes: [(w) => q('sala', [te(w)])], alvo: (w) => q('cais', [te(w, 'serio', 'perfil', undefined, true)]) }
      ],
      barba: [{ alvo: (w) => q('porta', [te(w, 'serio', undefined, undefined, true)]) }, { alvo: (w) => q('sala', [te(w, 'triste', undefined, undefined, true)]) }],
      oku: [{ alvo: q('porta', [oku('sorriso')]) }, { alvo: q('escada', [oku('sorriso', .6)]) }],
      mar: [{ alvo: q('cais', [sh('sorriso', .35, 'perfil')]) }],
      nevoa: [{ alvo: q('abertura', null, { ceu: 'nevoa' }) }],
      dedo: [{ alvo: (w) => q('porta', [te(w, 'serio', undefined, 'aponta')]) }, { alvo: (w) => q('cais', [te(w, 'serio', undefined, 'aponta')]) }],
      encara: [{ alvo: q('porta', [['oku', .5, .8, 'serio', 0, 'costas']]) }, { alvo: q('escada', [['oku', .55, .8, 'serio', 0, 'costas']]) }],
      exalta: [{ alvo: q('porta', [oku('bravo')]) }, { alvo: q('escada', [oku('bravo', .6)]) }],
      ceu: [
        { antes: [q('abertura', null, { ceu: 'tempestade' })], alvo: q('rocha', null, { ceu: 'noite', obj: 'luva' }, 'Um minuto depois.') },
        { antes: [q('rocha', null, { ceu: 'noite', obj: 'luva' })], alvo: q('abertura', null, {}, 'Um minuto depois.'), certo: (e) => e.ceu === 'noite', explica: 'Era noite e, um minuto depois, o céu estava claro. Tinha que continuar de noite.' }
      ],
      memoria: [{ alvo: q('porta', [oku('serio', .6)]) }, { alvo: q('cais', [oku('serio', .4)]) }],
      voltoulembranca: [{ alvo: q('escada', [sh('serio', .3)], { atmosfera: 'lembranca' }) }, { alvo: q('porta', [sh('serio', .6)], { atmosfera: 'lembranca' }) }],
      escuro: [{ antes: [q('apagado', null, {}, 'Desliguei a lâmpada.', 'Tetsu')] }],
      luto2: [{ antes: [q('feixeVermelho', null, {}, 'Que o mar o guarde.', 'Oku')] }],
      avista: [{ alvo: q('porta', [sh('chorando', .6)], {}, 'A Oku a observa da porta.') }],
      quasechora: [{ alvo: q('porta', [sh('serio', .6)], {}, 'Falta pouco para a Shiho chorar.') }],
      semluto: [{ alvo: q('feixeFraco', null, {}, 'Morreu alguém no mar.', 'Tetsu') }],
      meianoite: [{ alvo: q('feixeFraco', null, {}, 'Meia-noite em ponto.') }, { alvo: q('feixeVermelho', null, {}, 'Meia-noite em ponto.') }]
    },
    enche: [['', q('lente')], ['', q('prateleira')], ['cara:shiho', q('escada', [sh('serio', .28, 'perfil')])], ['cara:shiho', q('trama', [sh('serio', .4)])], ['ceu', q('rocha', null, { ceu: 'noite', obj: 'luva' })], ['cara:oku', q('sala', [oku('triste')])], ['barba', (w) => q('porta', [te(w)])], ['luz', q('feixe')], ['cara:oku', q('porta', [oku('serio', .4)])], ['cara:shiho', q('liso', [sh('serio', .5, 'perfil', 'queixo')])], ['cara:shiho', q('porta', [sh('triste', .6)])], ['cara:oku', q('escada', [oku('triste', .62)])]]
  };
}

// O que estava errado e o que consertaria, dito no placar depois de publicar (por série e id da peça).
const EXPLICA = {
  cozinha: {
    visita: 'A legenda anuncia visita do outro lado. Nessa noite a lua fica vermelha.',
    damae: 'A tigela oferecida à mãe fica vazia. Bastava esvaziar.',
    adoca: 'Em dia de doce a Hana usa a colher, não a faca.',
    repouso: 'A legenda diz que o caldo descansa. O fogo tinha de estar apagado.',
    finadosdois: 'Na noite de Finados são três pares de hashi.',
    lamina: 'Ela segurava a faca pela lâmina. O certo é pelo cabo.',
    semgas: 'O gás tinha acabado. Não podia haver fogo.',
    mudo: 'O visitante chegou sem voz e não podia falar. Bastava tirar o balão.',
    briga: 'A Hana nunca faz cara de raiva no balcão da mãe.',
    rabisco: 'Ninguém desenha no caderno da mãe: só a mancha pode estar ali.',
    cadeiralado: 'A cadeira da mãe fica à esquerda. O quadro estava com os lados trocados.',
    voltoulembranca: 'A legenda “Hoje” já tinha encerrado a lembrança. Era só tirar a moldura.',
    pardele: 'Ela diz que pôs o par dele, mas o par não estava lá.',
    vergonha: 'O visitante fala em vergonha, mas sorria. Faltava o rosto envergonhado.',
    lua: 'A lua mudou durante a mesma noite. Vale a que apareceu primeiro.',
    fogo: 'O fogo mudou sem ninguém mexer. Tinha que continuar baixo.',
    tigela: 'A tigela já tinha sido esvaziada e voltou com sopa. Tinha que seguir vazia.',
    faca: 'Hana trocou o que tinha na mão no meio do corte. Era a faca, pelo cabo.',
    hashi: 'O número ou o jeito dos hashi mudou de um quadro para o outro. Vale o primeiro.',
    sombra: 'A sombra na parede mudou de forma. Vale a que já estava lá.',
    pagina: 'A mancha do caderno mudou sozinha. Vale a mancha de sempre.',
    limpo: 'A mancha da mãe nunca sai do caderno. Faltava ela na página.',
    alto: 'O caldo das nove luas nunca vê fogo alto. Cabia fogo baixo.',
    lagrima: 'A Hana não chora cozinhando. Bastava outra cara.',
    resto: 'O visitante nunca deixa nada na tigela. Tinha que voltar vazia.',
    duas: 'A Hana só tem uma faca, a que foi da mãe. A segunda tinha que sair.',
    pares: 'O número de hashi contraria o que já saiu impresso. Veja a bíblia e repita o combinado.',
    cadeira: 'A sombra da cadeira contraria o que já saiu impresso. Veja a bíblia e repita o combinado.',
    semlua: 'Nas nove noites sempre há lua na janela. Faltava a lua.',
    transborda: 'A Hana nunca deixa a tigela transbordar. Cabia cheia na medida.',
    azar: 'Os hashi estavam cruzados, e nesta casa isso chama azar. Vale o arranjo de sempre.',
    folha: 'A ponta do lenço da Hana sai sempre do lado direito de quem lê. O desenho veio espelhado.',
    ponta: 'Faca de ponta, virada para o leitor, é proibida na revista.',
    memoria: 'A lembrança vai do “Anos atrás” ao “Hoje”. Este quadro também precisava do clima Lembrança.',
    borbulha: 'A Hana fala em borbulhar com o fogão apagado. Bastava acender o fogo.',
    borda: '“Cheia até a borda”, e a tigela está vazia. Bastava enchê-la.',
    luar: 'A fala sobre a lua não bate com a lua da janela. As duas tinham que concordar.',
    mansinho: '“Fogo baixinho” com labareda alta. Cabia fogo baixo.',
    susto: 'O visitante fala em susto de sabor com cara tranquila. Cabia cara de surpresa.'
  },
  punho: {
    gemeu: 'Quando dói, o Tora sorri. Ele estava de cara fechada.',
    claro: 'Antes da pancada decisiva, o Goro pinta o quadro de preto.',
    semfinta: 'O Tora chama o adversário fazendo cara de assustado, não de bravo.',
    sempreito: 'Antes do gongo ele se ajoelha, em vez de encarar.',
    cheio: 'Golpe em cheio não faz barulho. Bastava tirar o som.',
    chute: 'O Tora não chuta: luta só com as mãos.',
    calouse: 'O Daigo mordeu a língua e não fala mais nesta luta. Bastava tirar o balão.',
    canhao: 'No golpe no queixo, o Daigo entra pela direita. Os lados estavam trocados.',
    voltoulembranca: 'A legenda “Hoje” já tinha encerrado a lembrança. Era só tirar a moldura.',
    respeitoso: 'A legenda diz que o Daigo fecha a cara, mas ele sorria.',
    rachas: 'O vidro perdeu uma rachadura. Rachadura não se conserta sozinha.',
    joelho: 'O joelho do Tora tinha quebrado, e ele logo aparece atacando. Cabia o Tora no chão.',
    troca: 'O punho de vidro pulou de um lutador para o outro. Tinha que ficar no mesmo braço.',
    nocaute: 'O Tora tinha apagado e já aparece comemorando. Tinha que continuar caído.',
    nua: 'O vidro sumiu bem na hora do golpe. Ele só some se estourar.',
    dono: 'O vidro está com o lutador errado. A bíblia diz de quem ele é.',
    carne: 'O vidro virou mão de carne sem estourar. Faltava o punho de vidro.',
    choro: 'O Tora não chora em luta. Bastava outra cara.',
    riso: 'O Daigo não sorri antes de a luta acabar. Cabia cara séria.',
    festa: 'O Tora nunca comemora. Cabia outra pose.',
    linhas: 'O Goro nunca enche o quadro de linhas. Bastava limpar o traço.',
    ploc: 'O punho de vidro só faz CRAC ou silêncio. O outro barulho tinha que sair.',
    estourou: 'O vidro tinha estourado e reaparece inteiro. Dali em diante é mão de carne.',
    defende: 'O Tora nunca se defende. Cabia um ataque ou outra pose.',
    deboche: 'O Daigo nunca debocha do adversário. Bastava outra cara.',
    espelho: 'No close de frente, o braço de vidro vem do lado esquerdo de quem lê. Estava trocado.',
    cantos: 'Na arena, o Tora fica à esquerda e o Daigo à direita. Os dois tinham trocado de canto.',
    memoria: 'A lembrança vai do “Anos atrás” ao “Hoje”. Este quadro também precisava do clima Lembrança.',
    aguenta: 'Alguém diz que o vidro aguenta, mas o desenho mostra mão de carne. Faltava o vidro.',
    caiu: '“O gigante caiu”, mas ele aparece comemorando. Tinha que estar caindo.',
    calado: '“Nem um som” com uma onomatopeia desenhada. Ela tinha que sair.',
    furia: 'A legenda diz que o Tora está furioso, e o olhar não mostra. Cabia cara de raiva.',
    pavor: 'Daigo diz que está com medo e sorri. Cabia cara de susto.'
  },
  farol: {
    semluto: 'Quando alguém morre no mar, o farol acende a luz vermelha.',
    mentiu: 'Quem mente é desenhado de costas, e o Tetsu estava de frente.',
    meianoite: 'À meia-noite o farol se apaga.',
    algas: 'Quando a Oku ferve algas, a sala fica enfumaçada. O ar estava limpo.',
    quasechora: 'Pouco antes de chorar, a Shiho sorri.',
    exalta: 'A Oku nunca se exalta, nem faz cara de raiva.',
    avista: 'A Shiho nunca chora na frente da Oku.',
    silencio: 'A Oku não diria mais nada dali em diante. Bastava tirar o balão.',
    marlado: 'Visto do mar, o farol fica à direita. Os lados estavam trocados.',
    janelalado: 'Na sala do farol, a janela fica à esquerda. Os lados estavam trocados.',
    voltoulembranca: 'A legenda “Hoje” já tinha encerrado a lembrança. Era só tirar a moldura.',
    aberta: 'A legenda diz que é fim de tarde, mas o céu era de dia claro.',
    janela: 'A janela virou dia um minuto depois de ser noite. Tinha que continuar de noite.',
    chuva: 'A chuva sumiu um minuto depois. Tinha que continuar chovendo.',
    escuro: 'O farol tinha apagado e reaparece aceso um minuto depois. Tinha que seguir apagado.',
    ceu: 'O temporal sumiu um minuto depois. O céu tinha que continuar de tempestade.',
    luto2: 'O feixe vermelho de luto voltou a branco um minuto depois. Tinha que seguir vermelho.',
    rosto: 'O Tetsu mudou de barba entre uma página e outra. Vale a cara de antes.',
    barba: 'O Tetsu está diferente do que saiu impresso. Vale a barba (ou a falta dela) da bíblia.',
    oku: 'A Oku não sorri desde o naufrágio. Cabia outra cara.',
    mar: 'Desde o naufrágio, a Shiho não sorri diante do mar. Cabia outra cara.',
    nevoa: 'Não há névoa na ilha há vinte anos. O céu tinha que ser outro.',
    fraca: 'A lâmpada não enfraquece: ou brilha inteira, ou se apaga.',
    dedo: 'O Tetsu não aponta para ninguém. Cabia outro gesto.',
    mao: 'O Tetsu nunca levanta a mão dentro de casa. Cabia a mão baixa.',
    encara: 'A Oku nunca dá as costas. Ela tinha que encarar.',
    farol: 'Visto do mar, o farol fica do lado direito da página. Estava espelhado.',
    memoria: 'A lembrança vai do “Anos atrás” ao “Hoje”. Este quadro também precisava do clima Lembrança.',
    manha: '“Já amanheceu”, com a janela de noite. Cabia a janela de dia.',
    temporal: 'A narração anuncia um temporal com o céu limpo. Faltava a tempestade.',
    rubra: 'A fala diz que a luz ficou vermelha, e o feixe está branco. Faltava o vermelho.',
    pavor: 'A Shiho diz que está apavorada e sorri. Cabia cara de medo.',
    apagou: 'A lâmpada “morreu” na fala, mas o farol segue aceso. Tinha que estar apagado.'
  }
};

const MONTAGEM = { cozinha, punho, farol };
const series = {};
const serie = (id) => (series[id] = series[id] || { ...MONTAGEM[id](), id });

// A mesma pista dita de vários jeitos: a cada volta da peça, a legenda ou a fala muda (o `certo` aceita todas).
const TROCAS = {
  'Que delícia!': ['Está maravilhoso!', 'Posso repetir?'],
  'Ainda dá!': ['Eu não caí!', 'Só mais um!'],
  'Feche a porta.': ['Sente-se, menina.', 'Isso acaba aqui.'],
  'A lua avisou: vem visita do outro lado.': ['A lua mandou recado: tem visita do outro lado.', 'Alguém do outro lado vem jantar. A lua já avisou.', 'A lua já mandou aviso de visita.'],
  'Esta é a sua, mãe.': ['Mãe, a primeira é da senhora.', 'Guardei a sua, mãe.', 'Antes de todos: a sua, mãe.'],
  'Hoje é dia de doce.': ['É dia de doce nesta casa.', 'Hoje tem doce.'],
  'Agora o caldo descansa.': ['Deixa: o caldo descansa agora.', 'Chegou a hora em que o caldo descansa.'],
  'Noite de Finados.': ['É noite de Finados.', 'Chegou a noite de Finados.'],
  'Noite de mingau.': ['É noite de mingau.', 'Hoje a casa faz mingau.'],
  'Manjericão se rasga com a mão.': ['O manjericão eu rasgo na mão.', 'Manjericão pede mão.'],
  'Tem gosto de casa.': ['Tem o gosto da minha casa.', 'Isso é gosto de casa.'],
  'Acabou o gás. Hoje não tem mais fogo.': ['O gás acabou. Nada mais acende hoje.', 'Sem gás até amanhã.', 'O botijão secou. Não se acende mais nada hoje.'],
  'O visitante chegou sem voz. Nem um pio até o fim.': ['O visitante perdeu a voz e não a recupera esta noite.', 'Rouco demais, o visitante não solta uma palavra nesta noite.'],
  'O joelho dele quebrou.': ['O joelho dele se partiu.', 'Um estalo: o joelho quebrou.', 'O joelho do Tora não aguentou: quebrou.'],
  'Tora apaga.': ['Tora desmaia.', 'Tora apagou de vez.', 'Tora perde os sentidos.'],
  'O vidro estourou.': ['O vidro virou cacos.', 'O vidro se despedaçou.', 'Não sobrou vidro: estourou.'],
  'No segundo seguinte.': ['No mesmo instante.', 'Logo em seguida.', 'Sem um respiro.'],
  'Um segundo depois.': ['Um instante depois.', 'Logo em seguida.', 'Logo depois.'],
  'Um minuto depois.': ['Um instante depois.', 'Logo em seguida.', 'Pouco depois, na mesma noite.'],
  'O golpe doeu.': ['Aquilo doeu.', 'Vai doer até amanhã.', 'Dessa vez doeu.'],
  'Vem a pancada decisiva.': ['Agora é a decisiva.', 'A pancada decisiva vem aí.'],
  'Vem, garoto…': ['Chega mais, garoto…', 'Vem cá, garoto…'],
  'Antes do gongo.': ['Um instante antes do gongo.', 'Falta pouco para o gongo.', 'Os dois se preparam para o gongo.'],
  'Em cheio.': ['Pegou em cheio.', 'Acertou em cheio.'],
  'Soou o gongo. Acabou.': ['Gongo. Fim de luta.', 'O gongo encerra tudo.'],
  'No vestiário, depois de tudo.': ['No vestiário, sozinho.', 'Mais tarde, no vestiário.'],
  'Daigo mordeu a língua. Não fala mais nesta luta.': ['Com a língua mordida, o Daigo não diz mais nada até o fim.', 'Daigo cortou a língua: nem uma palavra até o gongo final.'],
  'Morreu alguém no mar.': ['O mar levou mais um.', 'Alguém se foi no mar.', 'Perderam um homem no mar.'],
  'Por quem será?': ['Quem terá sido?', 'Mais um nome para a lista.'],
  'O Tetsu está mentindo.': ['É mentira do Tetsu.', 'O Tetsu, mais uma vez, está mentindo.', 'Tudo isso que o Tetsu diz é mentira.'],
  'Meia-noite em ponto.': ['O relógio bate meia-noite.', 'Deu meia-noite.', 'Soa a meia-noite.'],
  'Hora do descanso.': ['Descansa, lâmpada.', 'É a hora dela descansar.'],
  'As algas fervem sem parar.': ['A panela de algas não para de ferver.', 'O cheiro de algas fervendo toma a casa.'],
  'As algas estão fervendo.': ['Pus as algas no fogo.', 'São as algas, fervendo.'],
  'Falta pouco para a Shiho chorar.': ['A Shiho vai chorar já, já.', 'A Shiho está a um passo de chorar.'],
  'A Oku a observa da porta.': ['A Oku está olhando.', 'A Oku entrou sem ruído e viu tudo.'],
  'Daqui em diante, a Oku não diz mais uma palavra.': ['A Oku fecha a boca, e assim fica até o fim.', 'A Oku jurou: nem mais uma palavra hoje.']
};
// Formas: a mesma regra cobrada com outro quadro ou outro estado. A forma 0 é a peça como está escrita.
function variar(S, x, uso, semente) {
  const formas = S.formas[x.id] || [], giro = Math.floor(dado(`${semente}:forma:${x.id}`)() * 997), i = (giro + uso) % (formas.length + 1);
  const y = i ? { ...x, ...formas[i - 1] } : x;
  const dizer = (a) => (w, r) => {
    const peca = vale(a, w, r), l = peca.fala[0], mais = l && TROCAS[l[1]];
    if (!mais) return peca;
    const texto = [l[1], ...mais][(giro + Math.floor((giro + uso) / (formas.length + 1))) % (mais.length + 1)];
    return { ...peca, fala: [[l[0], texto, l[2]], ...peca.fala.slice(1)] };
  };
  return { ...y, antes: y.antes.map(dizer), alvo: dizer(y.alvo), depois: y.depois.map(dizer) };
}

// Sorteia os ids de cada edição, da 2 até a pedida, para a mesma peça não voltar enquanto houver outra.
function sorteio(id, edicao, semente, canon = {}) {
  const S = serie(id), usos = {}, ultima = {}; let saida;
  for (let n = 2; n <= edicao; n++) {
    const r = dado(`${semente}:${id}:${n}`), plano = PLANO[Math.min(n, 5)], ks = new Set(), ids = new Set(), saiu = [];
    let fins = 0;
    const pega = (lista, quantos, vale) => {
      const fila = embaralha(lista.filter((x) => vale(x) && (!x.se || x.se(canon))), r).sort((a, b) => (usos[a.id] || 0) - (usos[b.id] || 0) || (ultima[a.id] || 0) - (ultima[b.id] || 0));
      for (const x of fila) { if (quantos <= 0) break; if (ks.has(x.k) || ids.has(x.id) || (x.fim && fins)) continue; fins += x.fim ? 1 : 0; ks.add(x.k); ids.add(x.id); usos[x.id] = (usos[x.id] || 0) + 1; ultima[x.id] = n; saiu.push(x); quantos--; }
    };
    // Nas edições com capítulo escrito à mão, parte dos erros vem dele.
    const doCanon = DO_CANON[id]?.[n] || [], mao = n <= 3 ? plano.aqui + doCanon.length : 0, cruzados = plano.total - (n <= 3 ? mao : plano.aqui);
    // Um alarme falso reserva o assunto antes, para nenhum capítulo ficar sem.
    pega(S.falsos, 1, () => true);
    const alarme = saiu.splice(0);
    // Os do próprio quadro são poucos assuntos: escolhem antes para sempre caberem.
    if (n > 3) pega(S.aqui, plano.aqui, () => true);
    const aqui = saiu.splice(0);
    pega(S.erros, plano.nova, (x) => x.r === n);
    pega(S.erros, cruzados - saiu.length, (x) => x.r <= n);
    const erros = saiu.splice(0);
    pega(S.falsos, plano.falsos - 1, () => true);
    const forma = (x) => variar(S, x, usos[x.id], semente);
    saida = { erros: erros.map(forma), aqui: aqui.map(forma), falsos: [...alarme, ...saiu.splice(0)].map(forma), doCanon, r, semente };
  }
  return saida;
}

const vale = (x, w, r) => (typeof x === 'function' ? x(w, r) : x);
// Transforma a peça num quadro do jogo. `guardas` são as condições que uma mexida não pode desfazer.
function quadroDe(S, w, peca, guardas, extra = {}) {
  const estado = { ...S.base(peca.base) };
  for (const k in w) if (k in estado) estado[k] = w[k];
  Object.assign(estado, peca.muda);
  const fala = peca.fala.map((f) => f.slice());
  // No farol o rosto fica baixo no quadro: a legenda de baixo tapava o queixo e a boca.
  if (S.id === 'farol' && estado.gente?.length) for (const f of fala) if (f[0] === 'Narração' && f[2] === 'be') f[2] = 'te';
  let opcoes = S.opcoes(peca.base, estado, fala).map(({ quebra, ousada, resposta, humor, ...o }) => o).filter((o) => o.id !== 'calar');
  if (fala.length) opcoes.push({ id: 'calar', rotulo: 'Sem fala', muda: {}, fala: [], palavras: ['tira a fala', 'tira o balao', 'sem fala', 'silencio'] });
  if (extra.lados) opcoes.push({ id: 'lado', rotulo: 'Trocar os lados', muda: { lado: !estado.lado }, palavras: ['troca o lado', 'troca os lados', 'outro lado'] });
  if (extra.lados) guardas = [...guardas, (e) => !e.lado];
  if (!extra.errado) opcoes = opcoes.map((o) => {
    const novo = { ...estado, ...o.muda }, falaNova = o.fala ?? fala;
    const estraga = GUARDA.some((k) => k in o.muda && o.muda[k] !== estado[k]) || guardas.some((g) => g(estado, fala) && !g(novo, falaNova)) || (o.fala !== undefined && fala.length > 0 && o.fala.length === 0 && /Narração/.test(fala[0][0]));
    return estraga ? { ...o, quebra: extra.quebra || MEXEU[(o.id.length) % MEXEU.length], ...(extra.defesa ? { resposta: extra.defesa, humor: 'triste' } : {}) } : o;
  });
  return { peca, estado, fala, opcoes };
}

// Falas e câmeras dos quadros de passagem. Nenhuma toca no que os erros conferem: sem hora, clima, fogo, mãos ou rostos.
const FALAS = {
  cozinha: {
    'cara:hana': ['Senta. Já sai.', 'Hoje o caldo pediu calma.', 'Minha mãe fazia assim.', 'Devagar, que queima a língua.', 'Quer mais cebolinha?', 'Pode contar, eu escuto.', 'Amanhã eu abro de novo.'],
    'cara:visitante': ['Que cheiro bom.', 'Faz tempo que não como assim.', 'Posso ficar mais um pouco?', 'Lembra a comida de casa.', 'Não sei nem como agradecer.', 'Obrigado por deixar a porta aberta.', 'Você cozinha para todo mundo?'],
    '': ['A casa range baixinho.', 'Na rua de baixo, ninguém passa.', 'O balcão guarda marcas antigas.', 'O vapor embaça o vidro.', 'O caderno da mãe mora na prateleira.', 'Mais um prato, mais uma história.', 'A vizinhança finge que não vê.', 'A chaleira avisa.', 'Uma cadeira range.', 'O relógio da parede atrasa.', 'Sobrou tempero no ar.', 'A cortina mal se mexe.', 'Aqui ninguém tem pressa.']
  },
  punho: {
    'cara:tora': ['Vem!', 'É só isso?', 'Eu não recuo.', 'Levanta a guarda, garoto.', 'Já derrubei maiores.', 'Fala menos.', 'Mais um assalto.'],
    'cara:daigo': ['Respira, Daigo…', 'Ainda dá.', 'Eu vim até aqui.', 'Um golpe de cada vez.', 'Não olha para a plateia.', 'O treino não foi à toa.', 'O treino tem que valer.'],
    '': ['A arena inteira prende o ar.', 'Ninguém senta.', 'O chão guarda cada passo.', 'O juiz nem pisca.', 'Alguém grita o nome errado.', 'A torcida para de gritar.', 'O gongo ainda vibra.', 'Cheiro de ginásio velho.', 'Alguém assobia no fundo.', 'O relógio parece parado.', 'Alguém fecha os olhos.', 'O eco demora a sumir.', 'Lá fora, fila na porta.']
  },
  farol: {
    'cara:shiho': ['Ele passava por aqui.', 'Ninguém me contou tudo.', 'Vou olhar mais uma vez.', 'A casa fala baixo.', 'Guardei o que ele deixou.', 'Alguém sabe de alguma coisa.', 'Não vou desistir dele.'],
    'cara:oku': ['Deixe as coisas como estão.', 'O sal cobra o que leva.', 'Coma alguma coisa, menina.', 'Já vi esse mar levar gente.', 'Perguntas não acendem lâmpada.', 'Seu avô dizia o mesmo.', 'Há portas que rangem por aviso.'],
    '': ['A ilha tem um só caminho.', 'As tábuas guardam passos.', 'No porto, ninguém comenta.', 'O sal entra por toda fresta.', 'A lista de nomes continua curta.', 'Os barcos esperam amarrados.', 'Há uma página a menos no diário.', 'A corda bate no mastro.', 'Toda janela dá para o mesmo lado.', 'A escada conta os degraus.', 'Uma gaveta ficou entreaberta.', 'O silêncio pesa mais que a rede.', 'As pedras não esquecem.']
  }
};
const QUEM = { 'cara:hana': 'Hana', 'cara:visitante': 'Visitante', 'cara:tora': 'Tora', 'cara:daigo': 'Daigo', 'cara:shiho': 'Shiho', 'cara:oku': 'Oku' };
// [aproximação, centro x, centro y]
const CAMERAS = [[1.08, .35, .55], [1.14, .65, .45], [1.18, .5, .4], [1.1, .5, .7], [1.16, .4, .5], [1.12, .6, .6]];
// Desenhos que já são close (ou de gente perto da borda) não se aproximam mais.
const SEM_CAMERA = (id, peca) => (id === 'punho' && ['1-3', 'R', 'P'].includes(peca.base)) || (id === 'farol' && !!peca.muda.gente);

// Cada quadro de passagem ganha também outro canto do mesmo lugar. Nada disto é conferido pelos erros.
const CANTOS = { sala: ['b', 'c', 'd'], feixe: ['perto', 'longe', 'baixo'], porta: ['', 'b'], escada: ['b', ''], liso: ['b', 'c', ''], lente: ['', 'b'], cais: ['poste', 'barco', ''], rocha: ['mare', ''] };
const CANTOS_SALA = ['', 'b', 'c', 'd'];
const FUNDOS = {
  cozinha: { quadros: ['1-2', '2-1', '2-2', '2-3', '3-1', '3-3'], nomes: ['potes', 'plantas', 'azulejo', 'cortina', 'lampioes', 'conchas'] },
  punho: { quadros: ['1-2', '2-1', '2-2', '3-1', '3-2', '4-1', '4-2', '4-4'], nomes: ['publico', 'borda', 'azulejo'] }
};
function outroCanto(id, peca, vez) {
  const f = FUNDOS[id];
  if (f) return f.quadros.includes(peca.base) ? { ...peca, muda: { ...peca.muda, fundo: f.nomes[vez % f.nomes.length] } } : peca;
  const lista = CANTOS[peca.muda.cena], v = lista?.[vez % lista.length];
  return v ? { ...peca, muda: { ...peca.muda, v } } : peca;
}

// Espalha os grupos pelas páginas: o que vem antes fica em página anterior; a lembrança fica inteira e emendada.
function espalha(soltos, grupos, lembrancas, r) {
  const fila = embaralha(soltos, r);
  // Três posições de distância garantem páginas diferentes; o que entra depois só aumenta a distância.
  for (const g of grupos) {
    const a = Math.floor(r() * (fila.length - 1));
    fila.splice(a, 0, g[0]);
    fila.splice(a + 3 + Math.floor(r() * (fila.length - a - 2)), 0, g[1]);
  }
  // A lembrança entra inteira; a segunda vai para o fim, para não cair dentro da primeira.
  lembrancas.forEach((g, i) => fila.splice(i ? fila.length : Math.floor(r() * (fila.length + 1)), 0, ...g));
  return fila;
}
const COMECO = (i) => (i % 3 === 0 ? 'cheio' : 'meio');
function paginar(fila, pagina) {
  const out = [];
  for (let i = 0; i < fila.length; i += 3) {
    const l = fila.slice(i, i + 3);
    l.forEach((x, j) => out.push({ ...x, id: `${pagina + i / 3}-${j + 1}`, t: l.length === 3 ? COMECO(j) : l.length === 2 ? 'cheio' : 'alto' }));
  }
  return out;
}

// As falas de passagem rodam: a ordem é a mesma a partida inteira e cada edição começa meia lista adiante,
// para não repetir as da edição anterior.
function rodada(falas, chave, edicao) {
  const l = embaralha(falas, dado(chave)), i = (edicao * Math.ceil(l.length / 2)) % l.length;
  return [...l.slice(i), ...l.slice(0, i)];
}
// Monta as páginas sorteadas de um capítulo.
function paginas(S, sorte, w, edicao, pagina, comeco) {
  const { r } = sorte, lados = edicao >= 4, soltos = [], grupos = [], lembrancas = [], finais = [], erros = [], falsos = [];
  const usados = new Set([...sorte.erros, ...sorte.aqui, ...sorte.falsos].map((x) => x.k));
  const falas = {}, cameras = embaralha(CAMERAS, r);
  let vez = 0, canto = CAMERAS.indexOf(cameras[0]);
  // Quadro sem fala ganha, quase sempre, uma que ainda não apareceu no capítulo (inclusive os de erro, para o silêncio não entregar nada).
  const comVoz = (a, k) => {
    const peca = { ...vale(a, w, r) }, voz = QUEM[k] ? k : '', lista = (falas[voz] = falas[voz] || rodada(FALAS[S.id][voz], `${sorte.semente}:${S.id}:${voz}`, edicao));
    if (!peca.fala.length && r() < .75 && lista.length) peca.fala = [[QUEM[k] || 'Narração', lista.pop(), QUEM[k] || S.id === 'farol' ? 'te' : 'be']];
    // O desenho precisa saber que há legenda embaixo, para não pôr onomatopeia nem joelho atrás dela.
    if (S.id !== 'farol' && peca.fala.some((f) => f[2][0] === 'b')) peca.muda = { ...peca.muda, legenda: true };
    return peca;
  };
  const item = (x, falso) => {
    const certo = (e, f) => x.certo(e, f, w), canto_ = CANTOS_SALA[canto++ % CANTOS_SALA.length];
    const naSala = (peca) => (canto_ && /^sala/.test(peca.muda.cena || '') ? { ...peca, muda: { ...peca.muda, v: canto_ } } : peca);
    const antes = x.antes.map((a) => quadroDe(S, w, naSala(comVoz(a, x.k)), [certo], { lados }));
    const alvo = quadroDe(S, w, naSala(comVoz(x.alvo, x.k)), [certo], { lados, errado: !falso, ...(falso ? { quebra: x.ruim, defesa: x.defesa } : {}) });
    const depois = x.depois.map((a) => quadroDe(S, w, naSala(comVoz(a, x.k)), [], { lados }));
    (falso ? falsos : erros).push({ x, alvo, antes: antes[0], certo });
    if (x.fim) finais.push(...antes, alvo);
    else if (x.r === 5 || depois.length) lembrancas.push([...antes, alvo, ...depois]);
    else if (antes.length) grupos.push([antes[0], alvo]);
    else soltos.push(alvo);
  };
  sorte.erros.forEach((x) => item(x));
  sorte.aqui.forEach((x) => item(x));
  sorte.falsos.forEach((x) => item(x, true));
  const enche = embaralha(S.enche.filter(([k, , se]) => !usados.has(k) && (!se || se(w))), r);
  // Os quadros de passagem também ganham um enquadramento próprio.
  const novo = ([k, a]) => { const peca = outroCanto(S.id, comVoz(a, k), canto++); return quadroDe(S, w, SEM_CAMERA(S.id, peca) ? peca : { ...peca, camera: cameras[vez++ % cameras.length] }, w.barba === undefined ? [] : [(e) => !e.gente || RP.caso.semBarba(e) !== w.barba], { lados }); };
  const total = () => soltos.length + grupos.length * 2 + lembrancas.reduce((n, g) => n + g.length, 0) + (comeco ? 1 : 0) + finais.length;
  soltos.push(...enche.splice(0, 3).map(novo));
  while (total() % 3 && enche.length) soltos.push(novo(enche.shift()));
  let fila = espalha(soltos, grupos, lembrancas, r);
  if (comeco) fila = [comeco, ...fila];
  fila.push(...finais);
  const feitas = paginar(fila, pagina), de = new Map(fila.map((q, i) => [q, feitas[i]]));
  return { feitas, de, erros, falsos };
}

// Capítulos do plantão: título, recado do autor e o tema que favorece uma invenção.
const PLANTAO = {
  cozinha: { num: 10, caps: [['Mesa para dois', 'Rin: Hoje é capítulo pequeno. Saku: mentira, é enorme.', { animal: 1 }], ['O caldo de inverno', 'Saku: este é frio por fora. Rin: e quente por dentro.', { fantasma: 1 }], ['A feira', 'Rin: muita coisa na mesa. Confira uma por uma.', { animal: 1 }], ['Porta fechada', 'Saku: ninguém entra hoje. Rin: ou quase ninguém.', { desastre: 1 }], ['Sobras', 'Rin: capítulo do dia seguinte. Saku: requentado nunca.', { fantasma: 1 }], ['O gato do vizinho', 'Saku: não tem gato neste. Rin: ainda.', { animal: 1 }], ['Luz de vela', 'Rin: faltou força na rua. Saku: a cozinha não fecha.', { desastre: 1 }]] },
  punho: { num: 15, caps: [['Revanche', 'Segunda luta. Os leitores lembram da primeira.', { explosao: 1 }], ['O treinador', 'Capítulo de treino. Parece fácil. Não é.', { maquina: 1 }], ['Piscina cheia', 'Choveu na arena. Segura o traço.', { desastre: 1 }], ['Último assalto', 'Esse é pra quebrar a banca.', { kaiju: 1 }], ['A pesagem', 'Antes da luta tem a balança. E tem os olhares.', { maquina: 1 }], ['Plateia contra', 'Hoje ninguém torce por ele. Desenhei assim.', { explosao: 1 }], ['Depois do gongo', 'A luta acabou. O capítulo, não.', { desastre: 1 }]] },
  farol: { num: 7, caps: [['A maré baixa', 'A maré mostrou coisas. Olhe comigo, chefe.', { desastre: 1 }], ['Carta sem selo', 'Chegou uma carta na história. E uma na redação.', { fantasma: 1 }], ['O outro faroleiro', 'Alguém novo na ilha. Nada muda no que já saiu.', { kaiju: 1 }], ['Sal nas frestas', 'Capítulo quieto. É onde os erros se escondem.', { fantasma: 1 }], ['Noite sem lua', 'Desenhei quase tudo no escuro. Olhe devagar.', { fantasma: 1 }], ['O barco que voltou', 'Ele voltou vazio, chefe. Vazio mesmo? Confira.', { desastre: 1 }], ['A última escada', 'São muitos degraus. Vamos um de cada vez.', { kaiju: 1 }]] }
};
function plantao(S, edicao) {
  const { num, caps } = PLANTAO[S.id], [titulo, saudacao, tema] = caps[(edicao - 6 + caps.length) % caps.length];
  return [`Capítulo ${num + edicao - 4}: ${titulo}`, saudacao, tema];
}

// A abertura das edições sorteadas não é sempre o mesmo desenho: roda entre três, pela edição.
const ABRE = { cozinha: [{}, { abre: 8 }, { abre: 9 }], punho: [{}, { abre: 13 }, { abre: 14 }], farol: [{}, { v: 'b' }, { v: 'c' }] };
const ALT = 'Quadro do capítulo';
// O pedido de enquadramento das edições sorteadas roda, da quinta em diante.
const PEDIDOS = [
  { quadro: '1-1', id: 'inclinado', fala: 'Entorta a abertura. Quero o leitor desconfiado.', obrigado: 'Agora sim:', post: ['Kenta', 'A abertura torta já me deixou em alerta.'] },
  { quadro: '1-1', id: 'perto', fala: 'Chega perto na abertura. Quero o leitor dentro da cena.', obrigado: 'Assim:', post: ['Mei', 'Aquela abertura de perto me puxou para dentro.'] },
  { quadro: '1-1', id: 'cinza', fala: 'Tira a cor da abertura. Hoje começa frio.', obrigado: 'É isso:', post: ['Nina', 'Abriu sem cor e eu fiquei esperando o susto.'] }
];
const num = (id) => Number(id.split('-')[0]);
function capitulo(base, mem, edicao, semente) {
  if (edicao < 2 || !MONTAGEM[base.id]) return {};
  const S = serie(base.id), mao = edicao <= 3 ? base.continuacao(mem, edicao) : null;
  const canon = mao ? mao.canon : { ...(base.id === 'farol' ? { raspou: !!mem.raspou } : base.id === 'punho' ? { dono: mem.dono || 'daigo' } : { semSombra: !!mem.semSombra }) };
  const sorte = sorteio(base.id, edicao, semente, canon), r = sorte.r, w = S.mundo(canon, r);
  const quadros = {}, erros = [], desenhos = {};
  let pagina = 1;
  // Do capítulo escrito à mão ficam alguns erros; os outros quadros saem já consertados.
  if (mao) {
    const proprios = embaralha(mao.erros.filter((e) => !sorte.doCanon.includes(e.quadro)), r).slice(0, PLANO[edicao].aqui);
    for (const [id, q] of Object.entries(mao.quadros)) quadros[id] = q;
    for (const e of mao.erros) {
      if (sorte.doCanon.includes(e.quadro) || proprios.includes(e)) { erros.push({ ...e, cruzado: sorte.doCanon.includes(e.quadro) }); continue; }
      const q = mao.quadros[e.quadro], junta = (o) => [{ ...q.estado, ...o.muda }, o.fala ?? q.fala ?? []];
      const conserto = q.opcoes.find((o) => !o.quebra && !o.ousada && Object.keys(o.muda).length && e.certo(...junta(o)));
      const [estado, fala] = junta(conserto);
      const opcoes = q.opcoes.map((o) => (e.certo({ ...estado, ...o.muda }, o.fala ?? fala) ? o : { ...o, quebra: o.quebra || MEXEU[0] }));
      quadros[e.quadro] = { ...q, estado, fala, opcoes };
    }
    pagina = 1 + Math.max(...Object.keys(mao.quadros).map(num));
  }
  const comeco = mao ? quadroDe(S, w, { ...S.capa(w), fala: [['Narração', S.abre, 'te']] }, [], { lados: edicao >= 4 }) : null;
  let capa = null;
  const abre = S.capa(w);
  if (!mao) capa = quadroDe(S, w, { ...abre, muda: { ...abre.muda, ...ABRE[S.id][edicao % 3] } }, [], { lados: true });
  if (capa && mem.ideias?.length) capa.estado.ideia = mem.ideias[0];
  const feito = paginas(S, sorte, w, edicao, capa ? 2 : pagina, comeco);
  const todos = capa ? [{ ...capa, id: '1-1', t: 'alto' }, ...feito.feitas] : feito.feitas;
  const comentos = embaralha(S.comentos, r);
  const [nomeCap, saudacao, temaAposta] = S.capitulos[edicao] || plantao(S, edicao);
  todos.forEach((q, i) => {
    quadros[q.id] = { t: q.t, alt: ALT, fala: q.fala, comento: comentos[i % comentos.length], estado: q.estado, opcoes: q.opcoes, ...(capa && i === 0 ? { titulo: base.serie, sub: nomeCap } : {}) };
    desenhos[q.id] = q.peca;
  });
  for (const e of feito.erros) {
    const alvo = feito.de.get(e.alvo), antes = e.antes && feito.de.get(e.antes);
    erros.push({ quadro: alvo.id, certo: e.certo, ok: e.x.ok, ruim: e.x.ruim, peca: e.x.id, explica: e.x.explica || EXPLICA[base.id]?.[e.x.id], cruzado: e.x.r > 1, dica: e.x.fim ? `Compare com o quadro logo antes: ${e.x.dica}.` : e.x.depois.length || e.x.r === 5 ? `Leia as legendas em volta: ${e.x.dica}.` : antes ? `Compare com a página ${num(antes.id)}: ${e.x.dica}.` : `Olhe ${e.x.dica}${e.x.r > 2 || e.x.biblia ? ', com a bíblia e as regras na mão' : ''}.` });
  }
  erros.sort((a, b) => num(a.quadro) - num(b.quadro) || a.quadro.localeCompare(b.quadro));
  const pegadinhas = feito.falsos.map((f) => ({ quadro: feito.de.get(f.alvo).id, ok: f.x.ok, certo: f.certo, peca: f.x.id }));
  const desenhar = (id, estado, W, H) => {
    const peca = desenhos[id];
    if (!peca) return mao.desenhar(id, estado, W, H);
    let svg = S.desenhar(peca.base ?? peca, estado, W, H);
    if (peca.camera) {
      // Com palavra desenhada o corte é mínimo, para não decepar a onomatopeia.
      const [zoom, cx, cy] = peca.camera, z = svg.includes('<text') ? Math.min(zoom, 1.03) : zoom;
      svg = svg.replace(/^(<svg[^>]*>)([\s\S]*)(<\/svg>)$/, (_, a, b, c) => { const [x, y, l, h] = /viewBox="([^"]+)"/.exec(a)[1].split(' ').map(Number); return `${a}<g transform="translate(${(x + l * cx) * (1 - z)},${(y + h * cy) * (1 - z)}) scale(${z})">${b}</g>${c}`; });
    }
    // Trocar os lados é espelhar o desenho; o balão fica.
    // As palavras desenhadas voltam a ser espelhadas no lugar, para continuarem legíveis.
    const { legivel } = RP.arte;
    return estado.lado ? svg.replace(/^(<svg[^>]*>)([\s\S]*)(<\/svg>)$/, (_, a, b, c) => { const [x, , l] = /viewBox="([^"]+)"/.exec(a)[1].split(' ').map(Number); return `${a}<g transform="translate(${2 * x + l},0) scale(-1,1)">${legivel(b)}</g>${c}`; }) : svg;
  };
  const comum = { canon, quadros, erros, pegadinhas, desenhar };
  if (mao) return { ...mao, ...comum };
  return {
    ...comum, ...(S.id === 'farol' ? { capa: () => RP.arte.quadro({ cena: 'abertura', ceu: 'noite', dim: [320, 250] }) } : {}), capitulo: nomeCap, temaAposta, estilo: null, eco: () => [], autor: { ...base.autor, saudacao },
    pedeEnquadre: edicao === 4
      ? { quadro: '1-1', id: 'cinza', fala: 'Abre em preto e branco? Quero o leitor entrando devagar.', obrigado: 'Isso. Olha:', post: ['Sr. Ueda', 'A abertura sem cor me segurou.'] }
      : PEDIDOS[(edicao - 5) % PEDIDOS.length]
  };
}

// Os fatos da bíblia: todos os que já podem valer nesta edição, sorteados ou não, para a lista não entregar nada.
function fatos(id, edicao) {
  if (!MONTAGEM[id]) return [];
  const S = serie(id);
  return [...S.erros, ...S.falsos].filter((x) => x.fato && x.r <= edicao).map((x) => x.fato).sort();
}
function canon(id, c = {}) {
  if (id === 'farol' && c.raspou !== undefined) return [c.raspou ? 'O Tetsu raspou a barba, e saiu impresso assim.' : 'O Tetsu usa barba, como sempre saiu.'];
  if (id === 'punho' && c.dono) return [`O punho de vidro agora é do ${c.dono === 'tora' ? 'Tora' : 'Daigo'}.`];
  if (id === 'cozinha' && 'semSombra' in c) return [c.semSombra ? 'A sombra saiu da cadeira: a Hana põe um par só de hashi.' : 'A sombra segue na cadeira: a Hana põe dois pares de hashi.'];
  return [];
}

RP.temporada = { PLANO, EXPLICA, FALAS, capitulo, fatos, canon, sorteio };
})();
