// A regra da redação (cresce a cada edição), a bíblia de cada série e a nota mínima. Só dados e contas, sem tela.
(() => {
const RP = (globalThis.RP = globalThis.RP || {});

// Uma entrada por edição: o que muda no bilhete e as regras que passam a valer (as antigas continuam).
const MEMOS = [
  { titulo: 'Primeiro dia', recado: 'Bem-vindo à chefia. Comece pelo básico.',
    regras: [['Desenho × fala', 'O desenho tem que obedecer ao que se diz no quadro. Nem tudo que parece estranho é erro: o autor pode ter feito de propósito.']] },
  { titulo: 'Entre uma página e outra', recado: 'Os leitores guardam tudo. Folheie para trás antes de publicar.',
    regras: [['Continuidade', 'O que apareceu primeiro vale até a história mudar, mesmo páginas depois. Rachadura não se conserta sozinha, fogo não muda sozinho.'],
      ['Outra noite', 'As legendas “Outra noite”, “Outro dia” e “Outra luta” zeram a continuidade. O que a bíblia da série (botão do livro) diz continua valendo.'],
      ['Alarme falso', 'Há quadro que parece errado e não é. Antes de mexer, procure o motivo na bíblia da série.']] },
  { titulo: 'O que já saiu, saiu', recado: 'De agora em diante, não digo quantos erros há. Confira até ficar em paz.',
    regras: [['A bíblia manda', 'Os fatos da série e o que já foi impresso em edições anteriores valem para sempre, mesmo sem ninguém falar deles no quadro.']] },
  { titulo: 'Padrão da revista', recado: 'Recebemos cartas. Duas regras novas.',
    regras: [['Lados não trocam', 'O que é do lado direito continua do lado direito: no corpo e no cenário. Um desenho espelhado sem motivo é erro.'],
      ['Lâmina', 'A faca nunca fica de ponta, virada para a beirada de baixo da página, onde está o leitor.']] },
  { titulo: 'Lembranças', recado: 'Última novidade, prometo. Agora é tudo junto.',
    regras: [['Moldura de lembrança', 'Do “Anos atrás” até o “Hoje”, todo quadro leva o clima Lembrança, inclusive os que não têm legenda.']] }
];
// Abaixo disso, na primeira vez vem o aviso; na segunda, a revista fecha.
const MINIMAS = [3, 4, 4.5, 5, 5.5];
// No plantão a mínima continua subindo, devagar, até 7,5.
const minima = (edicao) => edicao <= MINIMAS.length ? MINIMAS[edicao - 1] : Math.min(7.5, Math.round((MINIMAS.at(-1) + .2 * (edicao - MINIMAS.length)) * 10) / 10);
const PLANTAO = ['Sem regra nova. Só mais trabalho.', 'A gráfica não espera, chefe.', 'Os leitores estão mais atentos que nunca.', 'Chegaram três cartas reclamando de coisa antiga. Olho vivo.', 'Café na mesa. Mais uma.'];
const memo = (edicao) => MEMOS[edicao - 1] || { titulo: 'Plantão', recado: PLANTAO[(edicao - MEMOS.length - 1) % PLANTAO.length], regras: [] };

const regrasAte = (edicao) => MEMOS.slice(0, edicao).flatMap((m, i) => m.regras.map(([nome, texto]) => ({ nome, texto, edicao: i + 1 })));

// O que se sabe da série desde o primeiro capítulo (os fatos para conferir vêm de temporada.js).
const BASICO = {
  cozinha: ['A Hana cozinha sozinha no balcão que foi da mãe.', 'A mancha do caderno é da mãe.'],
  punho: ['Daigo é o magro, com o punho de vidro. Tora é o loiro grande.', 'As lutas são numa piscina vazia.'],
  farol: ['Shiho perdeu o irmão, Shun, no mar. Tetsu é o pescador; Oku, a vizinha.', 'A história se passa numa noite no farol, até o arco novo.']
};

// Bíblia: fatos da série e, a partir do que você publicou, o que virou verdade.
function biblia(S, id) {
  const m = S.memoria?.[id] || {}, T = RP.temporada;
  // Se o vidro já passou para o Tora, o fato básico não pode continuar dizendo que é do Daigo.
  const trocou = id === 'punho' && S.edicao > 1 && RP.motor.caso(S, id).canon?.dono === 'tora';
  const fatos = [...(trocou ? ['Daigo é o magro. Tora é o loiro grande, e agora o punho de vidro é dele.', BASICO.punho[1]] : BASICO[id] || []), ...(S.edicao > 1 && T ? T.fatos(id, S.edicao) : [])];
  const impresso = [];
  if (S.edicao > 1 && T) impresso.push(...T.canon(id, RP.motor.caso(S, id).canon || m));
  // Só as últimas cinco: no plantão a lista não pode virar uma parede.
  for (const h of (S.historico || []).filter((h) => h.caso === id && h.edicao < S.edicao).slice(-5)) impresso.push(`Edição ${h.edicao}: saiu ${h.passo > 0 ? 'sem falhas' : h.passo < 0 ? 'cheio de problemas' : 'com deslizes'}.`);
  impresso.push(...(S.ecos?.[id] || []));
  return { fatos, impresso };
}

RP.regras = { MEMOS, MINIMAS, memo, minima, regrasAte, biblia };
})();
