// Falas prontas do editor e o que o público escreve no mural. Tudo escrito à mão, nada roda fora do jogo.
(() => {
// Cada botão tem vários jeitos de dizer a mesma coisa; o balão do editor muda a cada toque.
const FALAS = [
  ['Gostei disso', ['Gostei', 'Amei', 'Ficou muito bom', 'Adorei', 'Isso mesmo', 'Show de bola']],
  ['Não curti', ['Não gostei', 'Não curti', 'Não ficou bom', 'Não gostei disso', 'Não curti esse quadro']],
  ['O que você acha?', ['O que você acha?', 'O que você sugere?', 'Qual a sua opinião?', 'O que você faria?']],
  ['Obrigado', ['Obrigado', 'Valeu', 'Muito obrigado', 'Brigado mesmo']],
  ['Como assim?', ['Como assim?', 'Não entendi']],
  ['Desculpa', ['Desculpa', 'Foi mal', 'Desculpa aí']]
];
const linhas = (s) => s.trim().split('\n').map((l) => l.trim().split('|'));
const LEITORES = {
  Kenta: ['@kenta_le_tudo', '#3f7f74'], Kiyo: ['@kiyo.manga', '#7b5ea7'], Mei: ['@meizinha', '#d9668b'], 'Sr. Ueda': ['@ueda1952', '#8a6a52'], 'Dona Fumi': ['@fumi_avo', '#c47a2c'], Haru: ['@haru_haru', '#2f6db5'], Nina: ['@nina_capista', '#a5455a'],
  Toshi: ['@toshi_no_trem', '#4a6741'], Aya: ['@aya.rabisca', '#b4508a'], Ren: ['@ren_insone', '#394a8f'], Yumi: ['@yumi_cha', '#6b8e23'], 'Seu Hiro': ['@hiro_da_banca', '#9a5b2e'], Sora: ['@soranuvem', '#3b8ea5'], Davi: ['@davi_le_ate_bula', '#6d5a8d'], 'Tia Rosa': ['@rosa.costura', '#b23a48'], Biel: ['@biel_14', '#2e7d5b'], Lila: ['@lila_spoiler', '#c2553d']
};
// passo: 1 (foi bem), 0 (morno), -1 (foi mal).
const PAPO = {
  1: linhas(`Haru|Acabou de sair e já reli duas vezes. Que capítulo.
Nina|Comprei a última da banca. Desculpa aí.
Haru|Fila na banca hoje. Valeu cada minuto.
Nina|Emprestei pra turma toda. Não me devolveram.
Dona Fumi|Meu neto leu em voz alta pra mim. Lindo.
Sr. Ueda|Há tempos eu não via a revista tão bem cuidada.
Toshi|Perdi minha estação lendo. Voltei a pé, sorrindo.
Aya|Passei a noite copiando um quadro. Ainda não saiu igual.
Ren|Ia ler só a primeira página. São três da manhã.
Yumi|Li com o chá do lado. O chá esfriou.
Seu Hiro|Vendi tudo antes do almoço. Manda mais caixa.
Sora|Virei a última página e voltei pra primeira.
Davi|Procurei defeito por esporte. Desisti e só li.
Tia Rosa|Parei a costura no meio. A cliente que espere.
Biel|a professora tomou minha revista E LEU
Lila|Dessa vez nem vou dar spoiler. Comprem.
Haru|Isso aqui é pra guardar plastificado.
Nina|Minha mãe perguntou quem desenha. Virou fã.
Toshi|O moço do trem leu por cima do meu ombro. Deixei.
Aya|Quero um pôster. Editora, por favor.
Ren|Reli no banho. Agora é uma revista ondulada.
Biel|MELHOR NÚMERO!!! sem discussão
Yumi|Capricharam. Dá pra sentir cada traço.
Davi|Mandei pro grupo da família. Meu tio respondeu. Histórico.`),
  0: linhas(`Haru|Capítulo ok. Espero mais do próximo.
Nina|Li no ônibus. Deu pro gasto.
Haru|Teve momento bom e momento "hum".
Nina|Folheei comendo. Não me engasguei nem me emocionei.
Dona Fumi|Passou o tempo do chá. Está bem.
Sr. Ueda|Cumpre o que promete, sem brilho.
Toshi|Li em duas estações. Já esqueci uma delas.
Aya|Tem um quadro lindo. Os outros são quadros.
Ren|Não me tirou o sono, o que é raro e um pouco triste.
Yumi|Morno. Igual meu chá.
Seu Hiro|Vendeu metade. A outra metade olha pra mim.
Sora|Bonzinho. Aquele bonzinho.
Davi|Nota mental: esperar o próximo antes de opinar.
Tia Rosa|Li entre uma barra e outra. Serve.
Biel|legal mas cadê a parte que explode
Lila|Nem dá vontade de dar spoiler. Isso é sério.
Haru|Sigo aqui. Por enquanto.
Nina|A capa prometeu um tiquinho a mais.
Toshi|Deu pra ler. Deu pra viver.
Aya|Meu rabisco da aula teve mais emoção, desculpa.
Ren|Estou no meio do muro. É desconfortável.
Biel|7 de 10 com dó
Yumi|Faltou um sal.
Davi|Meu grupo discutiu. Empatou.`),
  '-1': linhas(`Haru|Gente... alguém revisou isso antes de imprimir?
Nina|Deixei na banca. Semana que vem eu vejo.
Haru|Voltei três páginas achando que o erro era meu.
Nina|Usei de apoio de copo. Desculpa.
Dona Fumi|Quero meu tempo de volta e um chá.
Sr. Ueda|Escreverei uma carta formal.
Toshi|Dormi e passei do ponto. A culpa é da revista.
Aya|Até eu teria visto isso, e eu uso óculos errado.
Ren|Agora sim não durmo, mas de raiva.
Yumi|Derrubei chá em cima. Nem limpei.
Seu Hiro|Devolveram três exemplares. Três!
Sora|Fechei na metade e fiquei olhando o teto.
Davi|Fiz uma lista. Tem verso.
Tia Rosa|Embrulhei linha com essa edição. Serviu bem.
Biel|meu irmão de 6 anos achou o erro
Lila|Spoiler: não melhora no final.
Haru|O grupo aqui só fala dos erros. Triste.
Nina|Pulei pro final. Nem assim.
Toshi|Cadê o editor? Sério, cadê?
Aya|Recortei só a capa. O resto foi pro lixo reciclável.
Ren|Li duas vezes pra ter certeza. Infelizmente tenho.
Biel|quem aprovou isso kkkk
Yumi|Já fui mais feliz nessa banca.
Davi|Se é arte, não alcancei. Se é erro, alcancei.`)
};
const DA_SERIE = {
  farol: {
    1: linhas(`Sora|O mar do #FarolDeSal dá pra ouvir.
Yumi|A Shiho não precisa falar nada e eu entendo tudo.
Sr. Ueda|Aquele farol me lembrou o da minha cidade.
Aya|O azul do farol é o meu novo azul favorito.
Ren|Teoria nova sobre a lanterna. Não tenho provas, tenho insônia.
Tia Rosa|Chorei na parte do mar. De novo.`),
    0: linhas(`Sora|#FarolDeSal calmo demais hoje. Até pro farol.
Davi|Esse mistério anda a passo de caranguejo.
Yumi|Bonito, mas eu queria saber da lanterna.
Ren|Minha teoria segue de pé porque nada a derrubou.
Aya|O mar tá lindo. A trama tá boiando.`),
    '-1': linhas(`Sora|Me perdi no #FarolDeSal e não tinha farol que ajudasse.
Sr. Ueda|Um farol se cuida melhor do que isso.
Davi|Anotei as contradições em ordem de maré.
Ren|Minha teoria era melhor que o capítulo.
Tia Rosa|Coitada da Shiho, merecia mais cuidado.`)
  },
  punho: {
    1: linhas(`Biel|O TORA. O DAIGO. EU NÃO AGUENTO #PunhoDeVidro
Toshi|Senti o soco no meu próprio queixo.
Lila|Quem aposta no grandão nunca viu o magrinho com raiva.
Seu Hiro|Dois meninos brigaram na banca pra ver quem era o Daigo.
Davi|O punho de vidro continua sendo a melhor péssima ideia.
Haru|Li gritando. O vizinho bateu na parede.`),
    0: linhas(`Biel|cadê o sangue nos olhos #PunhoDeVidro
Toshi|Soco teve. Arrepio, um só.
Lila|Essa luta tá mais comprida que fila de banco.
Davi|O Daigo já apanhou com mais estilo.
Haru|Torci baixinho. Deu pra torcer baixinho.`),
    '-1': linhas(`Biel|o que foi aquilo kkkk coitado do Tora
Toshi|Não entendi quem bateu em quem.
Lila|O punho é de vidro, a continuidade também.
Davi|Revi a luta quadro a quadro. Me arrependi.
Seu Hiro|O pessoal da luta saiu daqui resmungando.`)
  },
  cozinha: {
    1: linhas(`Yumi|Li o #NoveLuas e fui fazer caldo à meia-noite.
Dona Fumi|A sopa dessa menina me lembrou a minha mãe.
Aya|A lua desse capítulo vai virar papel de parede.
Nina|Dá fome e dá saudade. Como conseguem?
Ren|Fiquei com fome às duas da manhã. Obrigado por nada (obrigado).
Tia Rosa|Guardei a página da panela pra copiar o prato.`),
    0: linhas(`Yumi|#NoveLuas sem tempero hoje.
Dona Fumi|Caldo ralinho, mas quente.
Aya|A lua apareceu pra bater ponto.
Ren|Deu fome, mas fome normal.
Nina|A Hana merecia uma página a mais.`),
    '-1': linhas(`Yumi|Queimaram o #NoveLuas.
Dona Fumi|Na minha cozinha não se faz assim.
Aya|A lua e eu estamos confusas.
Ren|Perdi a fome. Nunca tinha acontecido.
Nina|Devolvam o cuidado dessa panela.`)
  }
};
const DO_AUTOR = {
  1: ['Valeu por lerem. E valeu a quem revisou. 🙏', 'Vocês são demais. Volto com tinta nova.', 'Li cada comentário sorrindo. Que alegria!', 'Esse número foi feito a muitas mãos. Valeu.', 'Vou emoldurar esse mural.', 'Hoje eu durmo. Obrigado, gente.', 'A redação mandou bolo. Merecemos.', 'Guardei três comentários pra ler nos dias ruins.'],
  0: ['Valeu por lerem. Dá para fazer melhor.', 'Anotei tudo. O próximo vem mais caprichado.', 'Valeu pela companhia. Sigo ajustando.', 'Nem bom nem ruim. Vou brigar por mais.', 'Entendi o recado. Apontando os lápis.', 'Morno eu não aceito. Semana que vem ferve.', 'Obrigado pela paciência. Ela vai render.', 'Li os "hum". Todos eles.'],
  '-1': ['Vi os comentários. Preciso conversar com a redação...', 'Desculpem. Esse não saiu como eu queria.', 'Li tudo. Vou dormir e tentar de novo.', 'Prometo cuidar melhor do próximo.', 'Merecido. Vou redesenhar o que der.', 'Não vou discutir. Vocês têm razão.', 'Hoje o café vai ser amargo.', 'Errei junto. Conserto no próximo.']
};
// Embaralha com a semente do jogo e anda na fila a cada publicação: comentário não repete logo.
const fila = (l, semente, sal) => l.map((x, i) => { const v = Math.sin((semente + 1) * 12.9898 + sal * 78.233 + i * 37.719) * 43758.5453; return [v - Math.floor(v), x]; }).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
const fatia = (l, vez, n) => Array.from({ length: n }, (_, k) => l[(vez * n + k) % l.length]);
function posts({ serie, passo, semente, vez }) {
  const geral = fatia(fila(PAPO[passo], semente, 1), vez, 4), da = DA_SERIE[serie] ? fatia(fila(DA_SERIE[serie][passo], semente, 2), Math.floor(vez / 3), 2) : [];
  const vistos = new Set();
  return [da[0], geral[0], geral[1], da[1], geral[2], geral[3]].filter((x) => x && !vistos.has(x[0]) && vistos.add(x[0]));
}
const autor = ({ passo, semente, vez }) => fatia(fila(DO_AUTOR[passo], semente, 3), vez, 1)[0];
globalThis.RP.mural = { FALAS, LEITORES, PAPO, DA_SERIE, DO_AUTOR, posts, autor };
})();
