// Como cada mangaká conversa. gosto() é temperamento (nunca depende de o quadro estar certo);
// as listas são o que ele diz. Nada aqui pergunta "tem certeza": pediu, ele faz e comenta.
(() => {
const C = globalThis.RP.casos;
const em = (lista, v) => lista.includes(v);

C.farol.autor.voz = {
  gosto: (assunto, v) => assunto === 'atmosfera' ? (em(['chuva', 'lembranca', 'sombrio', 'entardecer'], v) ? 1 : em(['foco', 'brilho'], v) ? -1 : 0)
    : assunto === 'vista' ? (em(['costas', 'perfil'], v) ? 1 : 0) : assunto === 'fala' && v === 'sem' ? 1 : assunto === 'hora' && em(['tempestade', 'nevoa', 'entardecer'], v) ? 1
    : assunto === 'ideia' ? -1 : assunto === 'cenario' && em(['trama', 'liso'], v) ? -1 : 0,
  amou: ['Ah... isso. Era isso que o quadro pedia e eu não via.', 'Ficou com cheiro de maresia. Obrigada.', 'Vou fingir que a ideia foi minha. Pode?', 'Olhei duas vezes. Gostei das duas.', 'Isso tem silêncio dentro. Adorei.'],
  topou: ['Certo. Refiz.', 'Pronto. Muda um pouco o peso da cena, repara.', 'Feito. Ainda estou pensando se gosto.', 'Está aí. Desenhei devagar.', 'Tudo bem, é uma leitura possível.'],
  odiou: ['Fiz... mas doeu um pouco.', 'Está feito. O farol não merecia, mas está feito.', 'Se é o que a revista quer. Eu desenharia outra coisa.', 'Prontinho. Vou olhar para o outro lado.', 'Desenhei. Não me peça para gostar.'],
  farto: ['Feito.', 'Está aí. Não tenho mais o que dizer.', '...Pronto.'],
  sobre: { vista: ['De outro ângulo ela guarda mais coisa. Gosto.'] },
  estranho: ['Acho que isso não faz sentido... mas desenhei.', 'Não entendi o que isso faz na história. Está feito.', 'Isso no meu farol? Não combina. Mas mudei.', 'O Shun nunca acreditaria nisso. Pronto, fiz.'],
  estranho_bom: ['Não faz sentido nenhum... e eu gostei. Feito.', 'Isso não estava na história. Agora está, e ficou bonito.'],
  estilo: ['Esse quadro era assim de propósito. Mudei porque você pediu, e vai me custar dormir.', 'Era o meu preferido. Está aí, do seu jeito.'],
  desfez: ['Voltei. Respirei.', 'Como era antes. Melhor assim, eu acho.'],
  opina: ['Eu? Gosto quando o quadro deixa alguma coisa sem dizer.', 'Se quer saber, a luz conta mais que a cara aqui.', 'Acho que o leitor entende mais do que a gente pensa.'],
  elogio: ['Sério? Vou guardar essa.', 'Você diz isso e eu fico sem saber onde pôr as mãos.'],
  ofensa: ['...Entendi. Vou fingir que li outra coisa.', 'Isso machuca, sabia? Passei a noite nisso.'],
  desculpa: ['Tudo bem. Vamos voltar ao desenho.'],
  boiou: ['Não peguei a ideia. Me conta como você vê o quadro?', 'Hum. Disse isso olhando para qual pedaço?', 'Fiquei na dúvida do que é para desenhar.'],
  qual: ['{x}... o que você sente que falta ali?', 'Sobre {x}: me diz como você imagina.'],
  nao_tem: ['Não desenhei {x} neste quadro. Pode ser outra coisa.', 'Aqui não tem {x}, chefe.'],
  ja: ['Já está assim. Olha com calma.'],
  ajuda: ['Pede do seu jeito: cara, gesto, céu, lugar... ou alguma invenção, se quiser me assustar.'],
  dica: 'Já que estamos nos entendendo... tem uma coisa que não me deixa em paz:'
};

C.punho.autor.voz = {
  gosto: (assunto, v) => assunto === 'pose' ? 1 : assunto === 'ideia' ? (em(['explosao', 'kaiju', 'maquina'], v) ? 1 : -1)
    : assunto === 'atmosfera' ? (v === 'foco' ? 1 : em(['lembranca', 'brilho', 'entardecer'], v) ? -1 : 0)
    : assunto === 'linhas' ? (v === 'sem' ? -1 : 1) : assunto === 'som' ? (v === 'enorme' ? 1 : em(['sem', 'fraco'], v) ? -1 : 0) : assunto === 'cara' ? (em(['raiva', 'dor'], v) ? 1 : v === 'riso' ? -1 : 0) : 0,
  amou: ['AGORA! Isso tem peso!', 'É isso! Meu braço até arrepiou.', 'HA! Pede mais dessas.', 'O leitor vai sentir no dente.', 'Gostei. Não espalha.'],
  topou: ['Feito.', 'Tá aí.', 'Mudei. Segue.', 'Desenhado. Próximo.', 'Se você quer, tá.'],
  odiou: ['Fiz. Ficou mole.', 'Isso é quadro de dormir. Mas tá aí.', 'Meu soco virou carinho. Parabéns.', 'Desenhei de olho fechado.', 'Tá. Depois não reclama que não vendeu.'],
  farto: ['Tá.', 'Fiz. Sai da minha mesa.', 'Pronto.'],
  sobre: { pose: ['O grandão se mexeu! Assim que eu gosto.', 'Redesenhei o corpo todo. Valeu cada linha.'] },
  estranho: ['Isso não faz sentido. Fiz.', 'Que que isso tem a ver com luta? Tá aí.', 'Nada a ver. Mas mudei.', 'Não entendi a ideia. Desenhei.'],
  estranho_bom: ['Não faz sentido NENHUM. Adorei!', 'Ninguém vai entender. Ficou animal!'],
  estilo: ['O preto era o golpe. Tirei porque você mandou. Eu não esqueço.', 'Esse era MEU. Tá feito. Satisfeito?'],
  desfez: ['Voltou. Ainda bem.', 'Como tava. Melhor.'],
  opina: ['Bate primeiro, explica depois.', 'Se o quadro não faz barulho, tá errado.', 'Olha a mão. Sempre olha a mão.'],
  elogio: ['Claro que ficou bom.', '...Valeu.'],
  ofensa: ['Quer desenhar? Toma o pincel.', 'Fala de novo olhando pra mim.'],
  desculpa: ['Tá limpo. Bora.'],
  boiou: ['Hã? Fala direto.', 'Não saquei. Que que é pra bater onde?', 'Traduz isso aí.'],
  qual: ['{x}? Que que tem? Fala.', 'O que você quer com {x}?'],
  nao_tem: ['Não tem {x} aqui.', '{x}? Não nesse quadro.'],
  ja: ['Já tá assim.'],
  ajuda: ['Pose, cara, som, clima. Ou joga um monstro, eu topo.'],
  dica: 'Você tá me entendendo. Então escuta, que isso tá me coçando:'
};

C.cozinha.autor.voz = {
  gosto: (assunto, v) => assunto === 'cara' ? (em(['riso', 'calma', 'encanto', 'vergonha'], v) ? 1 : 0)
    : assunto === 'atmosfera' ? (em(['brilho', 'entardecer'], v) ? 1 : em(['sombrio', 'chuva', 'foco'], v) ? -1 : 0)
    : assunto === 'ideia' ? (v === 'animal' ? 1 : -1) : assunto === 'fala' && v === 'sem' ? -1 : 0,
  amou: ['Saku: AI que fofo! Rin: concordo, e olha que eu resisti.', 'Rin: Primeiro, é bonito. Segundo, é muito bonito.', 'Saku: vou emoldurar! Rin: depois de entregar.', 'Rin: Isso alimenta a cena. Saku: literalmente!', 'Saku: meu coraçãozinho. Rin: o roteiro aprova.'],
  topou: ['Saku: prontinho! Rin: anotado.', 'Rin: Feito. Saku: rapidinho até.', 'Saku: tá aqui. Rin: observarei o efeito.', 'Rin: Ajustado. Saku: a mão agradece a pausa.', 'Saku: fiz! Rin: sem objeções formais.'],
  odiou: ['Rin: Registro meu protesto. Saku: e eu desenhei chorando.', 'Saku: fiz... tá. Rin: não era essa a história.', 'Rin: Primeiro, não. Segundo, está feito.', 'Saku: coitada da Hana. Rin: coitados de nós.', 'Rin: Vou reescrever três falas por causa disso. Saku: boa sorte pra gente.'],
  farto: ['Rin: Feito. Saku: ...é.', 'Saku: tá. Rin: próximo.', 'Rin: Pronto.'],
  estranho: ['Rin: Acho que isso não faz sentido. Saku: mas já desenhei!', 'Rin: Isso não está no roteiro. Saku: agora está no desenho.', 'Saku: hã... pra quê? Rin: não sei. Está feito.', 'Rin: Não vejo a lógica. Saku: eu também não, mas mudei.'],
  estranho_bom: ['Rin: Não faz sentido algum. Saku: mas ficou TÃO fofo!', 'Saku: que doideira boa! Rin: vou ter que explicar isso no texto.'],
  estilo: ['Rin: Era a única linha que eu não escrevi, e você mexeu. Saku: ...eu gostava dela.', 'Saku: tirei. Rin: que conste que foi a pedido.'],
  desfez: ['Saku: voltou! Rin: ufa.', 'Rin: Restaurado. Saku: como se nada.'],
  opina: ['Rin: Repare sempre nos objetos. Saku: e na boquinha.', 'Saku: eu gosto quando dá fome. Rin: eu, quando faz sentido.', 'Rin: A fala e o desenho têm que contar a mesma coisa. Saku: ou brigar bonito.'],
  elogio: ['Saku: ganhamos elogio! Rin: eu ouvi.', 'Rin: Obrigada. Saku: fala mais devagar pra eu curtir.'],
  ofensa: ['Saku: ai. Rin: isso foi desnecessário.', 'Rin: Vou fingir que foi uma nota técnica. Saku: ...não foi.'],
  desculpa: ['Rin: Aceito. Saku: eu já tinha aceitado.'],
  boiou: ['Saku: hein? Rin: poderia reformular, chefe?', 'Rin: Não compreendi o pedido. Saku: nem eu, e olha que tentei.', 'Saku: é pra desenhar o quê? Rin: também gostaria de saber.'],
  qual: ['Rin: Sobre {x}: o que exatamente? Saku: é, conta!', 'Saku: {x}! Que que tem? Rin: seja específico.'],
  nao_tem: ['Rin: Neste quadro não há {x}. Saku: procurei até atrás da panela.', 'Saku: cadê {x}? Rin: não aqui.'],
  ja: ['Rin: Já está assim. Saku: olha de novo!'],
  ajuda: ['Saku: cara, clima, panela, lua... pode inventar também! Rin: com moderação.'],
  dica: 'Rin: Já que a chefia anda tão atenciosa, uma confidência. Saku: a gente está com uma pulga atrás da orelha:'
};

const CONVERSA = {
  farol: {
    compara: ['Parece mesmo, né? Deixei como está. Se quiser que eu desenhe de verdade, pede.', 'Força de expressão, imagino. Não vou desenhar bicho nenhum sem ordem.', 'Também vejo isso, um pouco. Fica no traço, do jeito que está.', 'Gostei da comparação. Guardo para a narração que eu nunca escrevo.'],
    duvidou: ['Olha com calma e me diz você. Quer que eu mude?', 'É o que está no papel. Mudo alguma coisa?', 'Pergunta ou pedido? Se for pedido, fala que eu faço.', 'Eu desenhei assim. Se incomodou, a gente mexe.']
  },
  punho: {
    compara: ['Ha! Parece mesmo. Fica assim.', 'É força de expressão, né? Não mexi.', 'Se quiser o bicho de verdade, manda desenhar.', 'Boa comparação. Vou usar no título de um golpe.'],
    duvidou: ['Tá vendo aí. Quer mudar?', 'É o que tá no papel. Mexo?', 'Pergunta ou ordem? Fala.', 'Olha o quadro, chefe. Não gostou, manda.']
  },
  cozinha: {
    compara: ['Saku: parece, né? Rin: é uma metáfora, não mexa.', 'Rin: Entendo como figura de linguagem. Saku: que pena, eu ia desenhar!', 'Saku: hihi, verdade. Rin: fica como está.', 'Rin: Comparação anotada. Saku: desenho só se pedir!'],
    duvidou: ['Rin: É o que está no quadro. Saku: quer que mude?', 'Saku: olha bem! Rin: e diga se é para alterar.', 'Rin: O desenho responde. Saku: mas eu mudo se quiser.', 'Saku: foi assim que eu fiz. Rin: algum problema?']
  }
};
CONVERSA.farol.papo = ['Ah, é? Me conta depois, com chá. E o quadro, mudo alguma coisa?', 'Entendo. Quer que isso vá para o desenho? Se quiser, pede.', 'Gosto quando você conversa. Mas não vou mexer sem você pedir.'];
CONVERSA.punho.papo = ['Legal. E o quadro? Mexo ou não mexo?', 'Depois você conta. Agora fala do desenho.', 'Hm. Se quiser isso no quadro, manda desenhar.'];
CONVERSA.cozinha.papo = ['Saku: sério? Rin: foco. Mudamos algo no quadro?', 'Rin: Anotado, mas não é pedido, certo? Saku: se for, eu desenho!', 'Saku: conta mais! Rin: depois do fechamento.'];
for (const id in CONVERSA) Object.assign(C[id].autor.voz, CONVERSA[id]);
// Papo curto do dia a dia: agradecer, concordar, perguntar o que está errado, falar de outra coisa.
const DIA = {
  farol: {
    obrigado: ['Eu que agradeço, chefe.', 'Disponha. O chá ainda está quente.'],
    combinado: ['Combinado. Se quiser mexer em algo, é só pedir.', 'Certo. Fico esperando o seu lápis.'],
    naocurti: ['Tudo bem. Me diz o que incomodou: o rosto, a luz, a fala?', 'Entendo. O que você trocaria neste quadro?'],
    confuso: ['Falo do quadro aberto. Peça uma mudança nele, ou pergunte "por quê?".', 'Eu explico o desenho se perguntar "por quê?". E mudo o que você pedir.'],
    achar: ['Achar o erro é o seu trabalho, chefe. A lupa dá pista, se precisar.', 'Se eu soubesse o que passou, já tinha consertado. Releia com calma.'],
    publicar: ['Quem publica é você: o botão Publicar fica embaixo da página.', 'O prazo é seu, chefe. Quando quiser, aperte Publicar.'],
    vago: ['Mudar o quê? Me diga a coisa e como ela deve ficar.', 'Posso mexer. Em que parte do quadro?']
  },
  punho: {
    obrigado: ['De nada. Bora.', 'Tamo junto.'],
    combinado: ['Fechado.', 'Beleza. Se quiser mexer, fala o quê.'],
    naocurti: ['Não curtiu o quê? Cara, pose, som? Fala.', 'Aponta o que tá fraco que eu olho.'],
    confuso: ['Tô falando deste quadro. Pede a mudança, ou pergunta "por quê?".', 'Simples: fala o que mudar. Quer motivo? Pergunta "por quê?".'],
    achar: ['Caçar erro é contigo, chefe. Travou? Usa a lupa.', 'Se eu visse o erro, não tinha erro. Olha de novo.'],
    publicar: ['Manda ver: botão Publicar, embaixo da página.', 'Quem carimba é você. Aperta Publicar.'],
    vago: ['Mudar o quê? Fala o alvo.', 'Refazer o quê, e de que jeito?']
  },
  cozinha: {
    obrigado: ['Rin: Nós que agradecemos. Saku: volte sempre!', 'Saku: de nada! Rin: foi um prazer moderado.'],
    combinado: ['Rin: Combinado. Saku: combinadíssimo!', 'Saku: fechou! Rin: aguardamos o próximo pedido.'],
    naocurti: ['Rin: O que incomodou? Saku: a cara, o fogo, a lua?', 'Saku: poxa. Rin: diga o que trocar neste quadro.'],
    confuso: ['Rin: Peça uma mudança neste quadro. Saku: ou pergunte "por quê?"!', 'Saku: é sobre o quadro aberto! Rin: "por quê?" também vale.'],
    achar: ['Rin: Revisar é sua função. Saku: a lupa ajuda!', 'Saku: erro? onde? Rin: é o que esperamos que descubra.'],
    publicar: ['Rin: O botão Publicar é seu. Saku: embaixo da página!', 'Saku: publica quando quiser! Rin: depois de revisar.'],
    vago: ['Rin: Mudar o quê? Saku: aponta a coisa!', 'Saku: refazer qual parte? Rin: e de que maneira?']
  }
};
for (const id in DIA) Object.assign(C[id].autor.voz, DIA[id]);
// Mais jeitos de dizer a mesma coisa; o jogo sorteia sem repetir até gastar a lista.
const MAIS = {
 "farol": {
  "amou": [
   "Era isso. Eu estava desenhando em volta e não achava.",
   "Agora respira. Deixa assim, por favor.",
   "Você enxergou antes de mim. Que raiva boa.",
   "Gostei tanto que vou fingir que já tinha pensado.",
   "Ficou quieto do jeito certo."
  ],
  "topou": [
   "Mudei. Olha com calma.",
   "Está feito. A cena ficou outra, veja se é a que você quer.",
   "Certo, chefe.",
   "Refeito. O papel ainda está quente.",
   "Posso viver com isso.",
   "Desenhei como você disse."
  ],
  "odiou": [
   "Feito. Vou levar um tempo para perdoar.",
   "Está aí. Não era o que eu via.",
   "Mudei, mas fiquei com um nó.",
   "Se o leitor gostar, eu engulo.",
   "Desenhei bem devagar, torcendo para você desistir."
  ],
  "farto": [
   "Certo.",
   "Está mudado.",
   "Como quiser."
  ],
  "estranho": [
   "Não vejo de onde isso vem... mas está no papel.",
   "Acho que não faz sentido aqui. Desenhei mesmo assim.",
   "Os leitores vão voltar a página para entender. Feito.",
   "Estranhíssimo. Pronto."
  ],
  "estranho_bom": [
   "Sem sentido e bonito. Acontece.",
   "Não sei explicar, e não quero tirar.",
   "O farol já viu coisa pior. Fiquei com essa."
  ],
  "estilo": [
   "Mexi no que eu mais protegia. Espero que valha.",
   "Feito. Aquele quadro era o meu respiro."
  ],
  "desfez": [
   "Voltei um passo.",
   "Desfeito. Obrigada por deixar eu respirar.",
   "Está como antes disso."
  ],
  "opina": [
   "Eu tiraria uma coisa antes de pôr outra.",
   "Olha o que ela não diz. É ali que o quadro mora.",
   "Quando fico em dúvida, escureço um pouco o mundo."
  ],
  "elogio": [
   "Obrigada. De verdade.",
   "Assim eu desenho o dobro.",
   "Vou anotar num canto da prancheta."
  ],
  "ofensa": [
   "Está bem. Vou respirar antes de responder.",
   "Se era para doer, doeu.",
   "Prefiro quando você diz o que está errado."
  ],
  "desculpa": [
   "Passou.",
   "Já esqueci. Quase.",
   "Obrigada por dizer."
  ],
  "boiou": [
   "Desculpa, me perdi. Qual parte do desenho?",
   "Tenta de outro jeito? Quero entender.",
   "Não sei transformar isso em traço ainda.",
   "Você fala e eu vejo névoa. Explica?"
  ],
  "qual": [
   "O que tem {x}, exatamente?",
   "{x}: mudo como?",
   "Sobre {x}, me dá uma direção."
  ],
  "nao_tem": [
   "Este quadro não tem {x}.",
   "Procurei {x} aqui e não achei.",
   "{x}? Não neste."
  ],
  "ja": [
   "Está assim desde o rascunho.",
   "Já é desse jeito, chefe.",
   "Isso eu já fiz. Repara."
  ],
  "ajuda": [
   "Fala em voz de gente: “apaga o farol”, “deixa de noite”, “põe um gato”.",
   "Você manda, eu desenho: luz, lugar, rosto, mão... ou um bicho que não existe."
  ],
  "gostei": [
   "Obrigada. Esse deu trabalho.",
   "Que bom. Fiquei horas nele.",
   "Sério? Eu quase rasguei.",
   "Guardo esse elogio para os dias ruins."
  ],
  "porque": [
   "Porque é o que o quadro estava sentindo.",
   "Porque se eu explicar demais, ele perde a graça.",
   "Porque o mar não deixa ninguém fingir por muito tempo.",
   "Neste aqui eu segui a fala. Olha se o desenho seguiu também."
  ],
  "oi": [
   "Oi. Estava apontando o lápis.",
   "Oi, chefe. Qual página?",
   "Oi. Fala baixo, estou no meio de uma linha."
  ],
  "fica": [
   "Não mexo, então.",
   "Fica como está.",
   "Combinado, deixo quieto."
  ],
  "fala_nao": [
   "O texto do balão eu não reescrevo por mensagem. Desenho, sim.",
   "As falas já fecharam na letra. Posso mudar o que está em volta delas."
  ]
 },
 "punho": {
  "amou": [
   "ISSO! Quem te ensinou?",
   "Agora bate de verdade!",
   "Porrada de quadro. Aprovado.",
   "Tá vendo? Você tem olho.",
   "Essa eu vou pendurar na parede."
  ],
  "topou": [
   "Mudado.",
   "Fechou.",
   "Tá no papel.",
   "Feito, chefe.",
   "Beleza. Outra?",
   "Risquei e refiz."
  ],
  "odiou": [
   "Feito. Contrariado.",
   "Tá aí essa moleza.",
   "Mudei. Meu lápis chorou.",
   "Se vender menos, a culpa tem nome.",
   "Desenhei. Não assino."
  ],
  "farto": [
   "Hm.",
   "Feito.",
   "Tá."
  ],
  "estranho": [
   "Pra quê isso? Enfim. Feito.",
   "Não tem lógica. Desenhei.",
   "Luta tem regra, isso não. Mas tá aí.",
   "Vão rir da gente. Pronto."
  ],
  "estranho_bom": [
   "Doideira pura. MANDA MAIS!",
   "Não faz sentido e eu não ligo!",
   "HAHA! Fica!"
  ],
  "estilo": [
   "Tirou meu golpe. Lembra disso.",
   "Feito. Era o melhor quadro do capítulo. Era."
  ],
  "desfez": [
   "Volta um.",
   "Desfeito. Menos mal.",
   "Tá como tava antes."
  ],
  "opina": [
   "Pé no chão primeiro. Depois o soco.",
   "Cara parada em luta não existe.",
   "Menos explicação, mais impacto."
  ],
  "elogio": [
   "Eu sei.",
   "Para, senão acostumo.",
   "Boa. Valeu, chefe."
  ],
  "ofensa": [
   "Repete.",
   "Anotado. Na lista.",
   "Crítica ou birra?"
  ],
  "desculpa": [
   "Esquece.",
   "Passou. Bora desenhar.",
   "Tá. Próxima."
  ],
  "boiou": [
   "Não entendi nada. Outra vez.",
   "Isso é golpe novo?",
   "Fala curto: quem faz o quê?",
   "Peguei não."
  ],
  "qual": [
   "{x}: quer o quê?",
   "Fala logo: {x} como?",
   "Tá, {x}. E aí?"
  ],
  "nao_tem": [
   "Sem {x} nesse quadro.",
   "Procura {x} em outro.",
   "Aqui não rola {x}."
  ],
  "ja": [
   "Já é assim.",
   "Olha direito, já tá.",
   "Feito desde ontem."
  ],
  "ajuda": [
   "Manda: “o Tora cai”, “mais linha”, “cara de medo”. Ou inventa.",
   "Pose, cara, som. Fala do seu jeito que eu risco."
  ],
  "gostei": [
   "Ha! Sabia.",
   "É o mínimo.",
   "Boa. Esse eu suei.",
   "...Valeu mesmo."
  ],
  "porque": [
   "Porque soco sem motivo é dança.",
   "Porque é assim que dói.",
   "Porque o quadro anterior pediu.",
   "Olha a narração. Depois me diz se o desenho obedece."
  ],
  "oi": [
   "Oi. Fala rápido.",
   "Oi, chefe. Qual soco?",
   "Oi. Tô com tinta até o cotovelo."
  ],
  "fica": [
   "Não encosto.",
   "Fica.",
   "Beleza, deixo."
  ],
  "fala_nao": [
   "Fala eu não mexo por recado. Desenho eu mexo.",
   "Balão tá fechado. Quer mudar o que se vê?"
  ]
 },
 "cozinha": {
  "amou": [
   "Saku: olha que coisa! Rin: admito, superou.",
   "Rin: Excelente escolha. Saku: tradução: ela amou.",
   "Saku: fiquei com fome só de desenhar. Rin: bom sinal.",
   "Rin: Isso conversa com a fala. Saku: e é uma graça!",
   "Saku: quero esse na capa. Rin: menos."
  ],
  "topou": [
   "Saku: mudado! Rin: confere comigo.",
   "Rin: Atendido. Saku: com capricho.",
   "Saku: foi. Rin: foi.",
   "Rin: De acordo. Saku: milagre!",
   "Saku: traço novo saindo. Rin: cuidado para não borrar.",
   "Rin: Alteração registrada. Saku: e desenhada!"
  ],
  "odiou": [
   "Saku: feito, mas fiz bico. Rin: justificado.",
   "Rin: Discordo por escrito. Saku: eu discordo por desenho.",
   "Saku: a panela chorou. Rin: não exagere. Um pouco.",
   "Rin: Está feito. Não me peça a fala que combina.",
   "Saku: tá... Rin: tá."
  ],
  "farto": [
   "Saku: feito. Rin: feito.",
   "Rin: Certo.",
   "Saku: ...pronto."
  ],
  "estranho": [
   "Rin: Por quê? Saku: não pergunta, já fiz.",
   "Saku: isso é de comer? Rin: não faz sentido. Está feito.",
   "Rin: Vou precisar de uma nota de rodapé. Saku: e eu de um café.",
   "Saku: nossa. Rin: nossa não. Mas mudamos."
  ],
  "estranho_bom": [
   "Rin: Absurdo. Saku: absurdamente fofo!",
   "Saku: meu novo personagem favorito! Rin: ele não existe no roteiro."
  ],
  "estilo": [
   "Rin: Ali era de propósito. Saku: era, né...",
   "Saku: apaguei com dó. Rin: registro o dó."
  ],
  "desfez": [
   "Saku: rebobinado! Rin: um passo.",
   "Rin: Desfeito. Saku: nem doeu.",
   "Saku: como estava. Rin: prudente."
  ],
  "opina": [
   "Rin: Comece pela fala. Saku: comece pela cara!",
   "Saku: se não der vontade de entrar na cozinha, falta algo. Rin: concordo, desta vez.",
   "Rin: Conte os objetos. Saku: ela conta mesmo, é assustador."
  ],
  "elogio": [
   "Saku: ai, para! Rin: não pare, estou anotando.",
   "Rin: Agradecemos. Saku: muuuito!",
   "Saku: ouviu, Rin? Rin: ouvi. Comporte-se."
  ],
  "ofensa": [
   "Rin: Isso não ajuda a página. Saku: nem a gente.",
   "Saku: poxa... Rin: tem uma versão educada?",
   "Rin: Anotado. Saku: com uma carinha triste do lado."
  ],
  "desculpa": [
   "Saku: tá tudo bem! Rin: desta vez.",
   "Rin: Aceito. Saku: toma um chá.",
   "Saku: passou! Rin: prossigamos."
  ],
  "boiou": [
   "Saku: entendi metade. Rin: eu, um terço.",
   "Rin: Pode dar um exemplo? Saku: ou apontar!",
   "Saku: hum? Rin: a ideia seria... não sei.",
   "Rin: O pedido está ambíguo. Saku: ou seja: hã?"
  ],
  "qual": [
   "Rin: {x}, certo. Mudar para quê? Saku: é!",
   "Saku: mexo em {x} como? Rin: detalhe, por favor.",
   "Rin: Sobre {x}, falta o verbo. Saku: conta!"
  ],
  "nao_tem": [
   "Rin: Este quadro não tem {x}. Saku: juro que olhei.",
   "Saku: {x}? aqui não. Rin: confirmo.",
   "Rin: Não consta {x} aqui. Saku: nem escondido."
  ],
  "ja": [
   "Saku: já tá! Rin: confira.",
   "Rin: Sem alteração necessária. Saku: já é assim.",
   "Saku: esse pedido já veio pronto. Rin: eficiente."
  ],
  "ajuda": [
   "Saku: fala “apaga o fogo”, “ela chorando”, “lua minguante”... Rin: ou o que quiser.",
   "Rin: Peça um objeto, uma expressão ou o céu. Saku: ou um gato!"
  ],
  "gostei": [
   "Saku: eee! Rin: obrigada.",
   "Rin: Fico satisfeita. Saku: ela tá pulando por dentro.",
   "Saku: esse foi com amor. Rin: e com prazo.",
   "Rin: Obrigada. Saku: valeu, chefe!"
  ],
  "porque": [
   "Rin: Porque a história pede. Saku: e porque ficou bonitinho.",
   "Saku: foi a Rin que mandou. Rin: está no roteiro.",
   "Rin: Compare com a fala deste quadro. Saku: se brigar, avisa.",
   "Rin: Cada objeto aqui tem função. Saku: menos um, mas não conto qual."
  ],
  "oi": [
   "Saku: Oi, chefe! Rin: bom dia.",
   "Rin: Oi. Saku: oi oi!",
   "Saku: Oi! Quer chá? Rin: foco."
  ],
  "fica": [
   "Rin: Mantido. Saku: ufa.",
   "Saku: não mexo! Rin: ótimo.",
   "Rin: Fica como está."
  ],
  "fala_nao": [
   "Rin: As falas são minhas e já foram para a letra. Saku: o desenho dá pra mudar!",
   "Saku: balão é com a Rin. Rin: e está fechado."
  ]
 }
};
// `puxa` abre o comentário do quadro ('' = vai direto); `voltando` é para quando se volta a um quadro já visto.
const PUXA = {
  farol: { puxa: ['', 'Esse aqui...', 'Olha.', 'Hum.', 'Sobre este:', 'Ah, este.', '', 'Deixa eu lembrar.'], voltando: ['De novo este? Também não paro de olhar.', 'Voltou. Alguma coisa te incomodou?', 'Este de novo. Pode falar.', 'Olha o tempo que quiser.', 'Quer mexer mais um pouco?', 'Ele te puxou de volta, foi?'] },
  punho: { puxa: ['', 'Ó.', 'Esse aí:', 'Se liga.', 'Então.', 'Saca só.', ''], voltando: ['De novo esse?', 'Voltou. Desembucha.', 'Que foi? Achou coisa?', 'Esse te pegou, hein.', 'Manda.', 'Ainda nesse?'] },
  cozinha: { puxa: ['', 'Saku: ó!', 'Rin: Vejamos.', 'Saku: esse aqui!', 'Rin: Pois bem.', '', 'Saku: hmm.'], voltando: ['Saku: voltou! Rin: algo a declarar?', 'Rin: Este novamente. Saku: gostou ou não?', 'Saku: esse de novo? Rin: deixe o chefe olhar.', 'Rin: Pode apontar. Saku: a gente aguenta.', 'Saku: saudade dele? Rin: ou dúvida.'] }
};
for (const id in PUXA) Object.assign(C[id].autor.voz, PUXA[id]);
for (const id in MAIS) for (const l in MAIS[id]) C[id].autor.voz[l] = [...(C[id].autor.voz[l] || []), ...MAIS[id][l]];
// Mais variação no que se repete: já está, fica, falas, ajuda.
const EXTRA = {
  farol: {
    ja: ['Esse pedido o quadro já atende, chefe.', 'Olha de perto: já está do jeito que você falou.', 'Já fiz assim de primeira.'],
    fica: ['Certo, não encosto.', 'Deixo como está, então.', 'Tudo bem. Gostava dele assim.'],
    fala_nao: ['Texto é texto, chefe. Eu mexo no desenho.'],
    ajuda: ['Diz o que incomoda: a luz, o céu, a cara, o lugar. O resto é comigo.'],
    boiou: ['Essa eu não entendi. Diz o que você quer ver no quadro?']
  },
  punho: {
    ja: ['Já tá no quadro, chefe.', 'Tá assim, ó. Olha.', 'Isso já foi.'],
    fica: ['Não mexo em nada.', 'Tá. Fica do meu jeito.', 'Ótimo, menos serviço.'],
    fala_nao: ['Texto não. Traço, sim.'],
    ajuda: ['Diz o que tá errado: a pose, o vidro, a cara, o som. Eu risco.'],
    compara: ['Modo de dizer, né? Deixei quieto.']
  },
  cozinha: {
    ja: ['Rin: Já consta assim. Saku: desde o rascunho!', 'Saku: tá feito já! Rin: repare.'],
    fica: ['Saku: então fica! Rin: registrado.', 'Rin: Nenhuma alteração. Saku: folga!'],
    fala_nao: ['Saku: texto é território da Rin. Rin: e hoje não abro.'],
    ajuda: ['Rin: Diga o objeto e o que há de errado. Saku: ou só a cara que quer ver!']
  }
};
// Invenção é aposta: o ânimo diz o encaixe (alto, médio, baixo), o motivo diz por quê.
const APOSTA = {
  farol: {
    aposta_alto: ['Sabe que isso cabe aqui?', 'Essa eu desenho com vontade.', 'Acho que o leitor vai acreditar.'],
    aposta_medio: ['Pode dar certo. Pode não dar.', 'Desenhei, mas é cara ou coroa.', 'Fiquei no meio do caminho com essa.'],
    aposta_baixo: ['Fiz, mas acho que vão estranhar.', 'Está aí, com o coração apertado.', 'Não vejo isso dando certo.'],
    motivo_kaiju: ['Um monstro engole o mistério: ninguém repara mais na culpa.', 'Este farol é sobre gente calada, não sobre bicho gigante.'],
    motivo_animal: ['Um gato em farol não briga com nada, mas também não conta nada.', 'Bichinho é carinho; a história está pedindo outra coisa, ou não.'],
    motivo_fantasma: ['Uma história de culpa aceita fantasma: é o Shun que ninguém esquece.', 'Fantasma combina com quem não consegue falar do que aconteceu.'],
    motivo_maquina: ['Robô num farol velho desmancha a época inteira.', 'Metal e engrenagem não têm lugar nessa lembrança.'],
    motivo_desastre: ['O mar é quase um personagem aqui; uma onda fala por ele.', 'Foi o mar que levou o barco. Ele voltar faz sentido.'],
    motivo_explosao: ['Explosão grita, e este capítulo sussurra.', 'O drama mora no silêncio; um estouro apaga tudo.'],
    palco_tema: ['E o assunto do capítulo puxa para isso.', 'Ainda por cima, é o tema desta edição.'],
    palco_acao: ['Neste quadro já tem movimento, então aguenta.', 'O quadro é agitado: a entrada fica mais natural.'],
    palco_estilo: ['Só que este quadro é o mais delicado: aqui pesa contra.', 'Logo no quadro que vive do silêncio...']
  },
  punho: {
    aposta_alto: ['HA! Isso aqui é a nossa cara.', 'Agora sim. Aposto nisso.', 'Vai pegar. Sinto no braço.'],
    aposta_medio: ['Meio a meio.', 'Pode colar. Pode não.', 'Fiz. Sorte pra nós.'],
    aposta_baixo: ['Fiz. Vão torcer o nariz.', 'Isso aí não bate.', 'Contra a minha vontade.'],
    motivo_kaiju: ['Luta boa aguenta um bicho grande pra socar.', 'Adversário maior nunca é demais.'],
    motivo_animal: ['Bichinho corta a pancadaria no meio.', 'Ninguém quer soco do lado de um filhote.'],
    motivo_fantasma: ['Fantasma não leva soco. Sem contato, sem luta.', 'Assombração esfria o sangue da briga.'],
    motivo_maquina: ['Robô é pancada de metal. O leitor de luta compra.', 'Máquina apanha e revida: serve.'],
    motivo_desastre: ['Onda na piscina seca... pode ser golpe, pode ser piada.', 'Água não luta. Mas faz barulho.'],
    motivo_explosao: ['Punho de vidro e explosão nasceram um pro outro.', 'Estouro é o que o leitor de luta quer ver.'],
    palco_tema: ['E o capítulo tá pedindo exatamente isso.', 'Ainda casa com o nome do capítulo.'],
    palco_acao: ['Quadro de porrada ajuda.', 'No meio da ação entra liso.'],
    palco_estilo: ['Mas no meu quadro preto? Estraga.', 'Justo no quadro parado. Aí não.']
  },
  cozinha: {
    aposta_alto: ['Saku: essa eu quero muito! Rin: com base, concordo.', 'Rin: Boa aposta. Saku: ótima!', 'Saku: vai dar certo! Rin: provavelmente.'],
    aposta_medio: ['Rin: Cinquenta por cento. Saku: eu torço pelos outros cinquenta.', 'Saku: hmm, pode ser. Rin: pode não ser.', 'Rin: Não sei prever. Saku: nem eu.'],
    aposta_baixo: ['Rin: Sou contra, e registrei. Saku: desenhei suando.', 'Saku: fiz... Rin: não vão gostar.', 'Rin: Temo pelas vendas. Saku: eu pelo desenho.'],
    motivo_kaiju: ['Rin: Um monstro numa cozinha pequena apaga a comida. Saku: não cabe nem na folha.', 'Saku: ele é maior que o balcão! Rin: e maior que a história.'],
    motivo_animal: ['Saku: bicho e comida quentinha, é perfeito! Rin: conforto puxa conforto.', 'Rin: Um animal no balcão reforça o aconchego. Saku: e pede petisco!'],
    motivo_fantasma: ['Rin: É uma história de saudade; uma presença cabe nela. Saku: a mãe, né...', 'Saku: alguém que volta pra jantar. Rin: a série é sobre isso.'],
    motivo_maquina: ['Rin: Máquina quebra o calor de comida feita à mão. Saku: ele nem come!', 'Saku: robô na panela velha? Rin: destoa.'],
    motivo_desastre: ['Rin: Água apaga o fogo e a calma juntos. Saku: meu caldo!', 'Saku: a onda leva a tigela! Rin: e o leitor junto.'],
    motivo_explosao: ['Rin: Este é um mangá de sentar e comer. Saku: não de voar pelos ares.', 'Saku: explodiu a cozinha?! Rin: e o clima.'],
    palco_tema: ['Rin: E a lua deste capítulo ajuda.', 'Saku: e combina com o momento da história!'],
    palco_acao: ['Saku: e aqui tem panela e mão se mexendo, entra bem.', 'Rin: Num quadro movimentado, a surpresa passa melhor.'],
    palco_estilo: ['Rin: Mas neste quadro não: ele vive do vazio.', 'Saku: logo aqui, no quadro quietinho?']
  }
};
for (const id in APOSTA) Object.assign(C[id].autor.voz, APOSTA[id]);
for (const id in EXTRA) for (const l in EXTRA[id]) C[id].autor.voz[l] = [...C[id].autor.voz[l], ...EXTRA[id][l]];
})();
