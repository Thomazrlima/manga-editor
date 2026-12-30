// Apostas e vendas, sem tela. Só invenção (monstro, gato, fantasma...) é aposta; o resto nunca sorteia.
// Tudo sai da semente da partida: desfazer, mudar a ordem ou recarregar não troca o resultado.
(() => {
const RP = (globalThis.RP = globalThis.RP || {});

const novaSemente = () => Math.floor(Math.random() * 4294967295) + 1;
// FNV-1a com um embaralho no fim: um número de 0 a 1 para cada combinação de partes.
function acaso(...partes) {
  let h = 2166136261;
  for (const l of partes.join('|')) h = Math.imul(h ^ l.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// Encaixe: série + tema do capítulo + quadro, de -2 a +2.
const SERIE = {
  farol: { kaiju: -2, animal: 0, fantasma: 1, maquina: -2, desastre: 1, explosao: -2 },
  punho: { kaiju: 1, animal: -1, fantasma: -1, maquina: 1, desastre: 0, explosao: 2 },
  cozinha: { kaiju: -1, animal: 2, fantasma: 1, maquina: -1, desastre: -2, explosao: -2 }
};
// Por título do capítulo: o que o tema pede e quais quadros são de ação. Capítulo fora da lista não soma nada.
const CAPITULOS = {
  'Capítulo 4: A lanterna apagada': { tema: { fantasma: 1 }, acao: ['4-2', '4-4', '8-2'] },
  'Capítulo 5: A luva': { tema: { fantasma: 1 }, acao: ['2-2', '3-1'] },
  'Capítulo 6: O barco': { tema: { desastre: 1 }, acao: ['2-3', '4-2'] },
  'Capítulo 12: Terceira rachadura': { tema: { explosao: 1 }, acao: ['2-1', '2-2', '2-3', '3-1', '4-1', '4-4', '5-1'] },
  'Capítulo 13: Vidro novo': { tema: { maquina: 1 }, acao: ['2-1', '2-2', '3-1', '4-1'] },
  'Capítulo 14: A última conta': { tema: { kaiju: 1 }, acao: ['2-1', '2-3', '3-1', '4-1', '4-3'] },
  'Capítulo 7: A sétima lua': { tema: { fantasma: 1 }, acao: ['2-1', '2-2', '3-1', '4-1'] },
  'Capítulo 8: A oitava lua': { tema: { animal: 1 }, acao: ['2-1', '3-1'] },
  'Capítulo 9: A nona lua': { tema: { fantasma: 1 }, acao: ['3-1', '3-2', '5-1'] },
  // Edições 4 e 5 (temporada.js): os quadros são sorteados, então só o tema pesa.
  'Capítulo 7: A segunda chave': { tema: { fantasma: 1 }, acao: [] },
  'Capítulo 8: A avó do sal': { tema: { desastre: 1 }, acao: [] },
  'Capítulo 10: A casa cheia': { tema: { animal: 1 }, acao: [] },
  'Capítulo 11: A receita da mãe': { tema: { fantasma: 1 }, acao: [] },
  'Capítulo 15: Outro vidro': { tema: { maquina: 1 }, acao: [] },
  'Capítulo 16: Antes do vidro': { tema: { kaiju: 1 }, acao: [] }
};
function encaixe(c, id, qid, k) {
  const cap = CAPITULOS[c.capitulo] || { tema: c.temaAposta || {}, acao: [] };
  const serie = SERIE[id]?.[k] || 0, tema = cap.tema[k] || 0;
  const quadro = c.estilo?.quadro === qid ? -1 : cap.acao.includes(qid) ? 1 : 0;
  const F = Math.max(-2, Math.min(2, serie + tema + quadro));
  return { F, serie, tema, quadro, nivel: F > 0 ? 'alto' : F < 0 ? 'baixo' : 'medio' };
}

// Chances (desastre, torceram o nariz, funcionou, estourou) por encaixe.
const CHANCES = { '2': [3, 17, 50, 30], '1': [8, 27, 45, 20], '0': [18, 37, 33, 12], '-1': [30, 40, 22, 8], '-2': [45, 38, 12, 5] };
const NOTA = [-1, -.4, .4, 1], VENDAS = [-.12, -.04, .05, .15];
function saida(F, u) {
  let soma = 0;
  for (let i = 0; i < 4; i++) { soma += CHANCES[F][i] / 100; if (u < soma) return i; }
  return 3;
}

// Invenções que o editor pôs, na ordem dos quadros. A que veio do capítulo anterior não conta.
const inventadas = (c, edits) => Object.keys(c.quadros).filter((q) => edits[q]?.estado?.ideia).map((q) => ({ quadro: q, k: edits[q].estado.ideia }));
// A aposta do capítulo: só a primeira invenção sorteia; cada uma a mais só pesa.
function apurar(S, c, edits, restantes) {
  const l = inventadas(c, edits);
  if (c.oculto || !l.length) return null;
  const { quadro, k } = l[0], e = encaixe(c, S.atual, quadro, k), extras = l.length - 1;
  const r = saida(e.F, acaso(S.semente, S.edicao, S.atual, k));
  // Quem deixou dois erros ou mais passarem só leva metade do ganho.
  const meio = (v) => v > 0 && restantes >= 2 ? v / 2 : v;
  return { k, quadro, F: e.F, nivel: e.nivel, saida: r, extras, nota: meio(NOTA[r]) - .2 * extras, vendas: meio(VENDAS[r]) - .03 * extras };
}

// Mexer sem motivo: quadro sem erro, mudado sem o autor pedir e sem ser por uma invenção.
function semMotivo(c, qid, e, pedido) {
  if (c.oculto || c.erros.some((er) => er.quadro === qid)) return false;
  if (e.fala !== undefined) return true;
  return Object.entries(e.estado || {}).some(([k, v]) => k !== 'ideia' && !(k === 'enquadra' && pedido && c.pedeEnquadre.quadro === qid && v === pedido));
}

// A conta das apostas na edição. `capitulos`: [{ aposta, capa }].
function edicao(capitulos, pegos, total) {
  let nota = 0, vendas = 0;
  for (const { aposta, capa } of capitulos) if (aposta) { nota += aposta.nota; vendas += aposta.vendas * (capa ? 2 : 1); }
  nota = Math.max(-2, Math.min(1.5, nota));
  if (pegos * 3 < total) nota = Math.min(0, nota);
  return { nota, fator: Math.max(.6, Math.min(1.6, 1 + vendas)) };
}
const exemplares = (valor, fator = 1) => Math.round((2000 + 1200 * valor) * fator);

const NOMES = { kaiju: 'o monstro', animal: 'o bichinho', fantasma: 'o fantasma', maquina: 'o robô', desastre: 'a onda', explosao: 'a explosão' };
const SAIDAS = ['Foi um desastre', 'Torceram o nariz', 'Funcionou', 'Estourou'];
const ENCAIXES = { baixo: 'Baixo', medio: 'Médio', alto: 'Alto' };
// O que os leitores escrevem sobre a aposta, por desfecho.
const COMENTARIOS = [
  [['Kenta', 'Quem teve a ideia de pôr {x} ali? Fechei a revista.'], ['Sr. Ueda', 'Com {x}, a história perdeu o rumo. Escreverei à redação.'], ['Mei', 'Eu estava chorando e aí aparece {x}. Não.'], ['Nina', '{x}?? Parece página de outra revista colada no meio.'], ['Kiyo', 'Rasguei minha teoria. {x} não tem explicação.'], ['Dona Fumi', '{x} no meio daquilo? Meu neto ficou sem graça e eu também.']],
  [['Kiyo', 'Não sei, hein. {x} me tirou um pouco da cena.'], ['Nina', '{x} passou meio torto. Dava para viver sem.'], ['Haru', 'Estranhei {x}. Vou fingir que não vi.'], ['Dona Fumi', 'Para que {x}? Estava tão bom quietinho.'], ['Sr. Ueda', 'Sobre {x}: ideia curiosa, execução duvidosa.'], ['Mei', 'Achei {x} um pouco demais pra esse capítulo.']],
  [['Mei', 'Não esperava {x}, e não é que combinou?'], ['Kenta', '{x}! Deu um gás no capítulo.'], ['Haru', 'Gostei de ver {x}. Podia voltar.'], ['Kiyo', '{x} mudou minha teoria para melhor.'], ['Nina', '{x} entrou de mansinho e ficou bom.'], ['Sr. Ueda', 'Admito: {x} teve seu cabimento.']],
  [['Kenta', '{x}!!! MELHOR COISA DO ANO.'], ['Mei', 'Já fiz desenho de fã com {x}. Não largo mais.'], ['Kiyo', 'Todo mundo na escola só fala disso: {x}.'], ['Haru', 'Comprei dois exemplares por causa disso: {x}!'], ['Dona Fumi', 'Até eu me arrepiei com {x}. Na minha idade!'], ['Nina', '{x} merecia a capa. Que ideia.']]
];
const EXTRAS = [['Sr. Ueda', 'Uma novidade, vá lá. Várias, já é bagunça.'], ['Nina', 'Apareceu coisa demais nesse número. Fiquei tonta.'], ['Haru', 'Calma! Mais uma invenção? Não deu tempo de gostar da primeira.'], ['Dona Fumi', 'Era bicho, era barulho, era tudo junto.']];
const frase = (t, k) => t.replaceAll('{x}', NOMES[k] || 'aquilo').replace(/(^|[.!?] )(\p{Ll})/gu, (_, a, l) => a + l.toUpperCase());
// Duas cartas sobre a aposta, de leitores diferentes; a mesma partida repete as mesmas.
function cartas(S, a) {
  const l = COMENTARIOS[a.saida], n = l.length, i = Math.floor(acaso(S.semente, S.edicao, S.atual, a.k, 'carta') * n);
  const de = (x) => [x[0], frase(x[1], a.k)];
  return [de(l[i]), de(l[(i + 1 + Math.floor(acaso(S.semente, S.atual, 'outra') * (n - 1))) % n])];
}
const extra = (S, a) => EXTRAS[Math.floor(acaso(S.semente, S.edicao, S.atual, 'extra') * EXTRAS.length)];
// A reação do autor na hora: o ânimo, o motivo e o que o tema ou o quadro pesam. Sem número nenhum.
function reacao(c, id, qid, k, dizer) {
  const e = encaixe(c, id, qid, k);
  return [dizer('aposta_' + e.nivel), dizer('motivo_' + k), e.tema > 0 && dizer('palco_tema'), e.quadro > 0 && dizer('palco_acao'), e.quadro < 0 && dizer('palco_estilo')].filter(Boolean).join(' ');
}

RP.vendas = { novaSemente, acaso, encaixe, saida, apurar, semMotivo, edicao, exemplares, reacao, cartas, extra, frase, CHANCES, NOMES, SAIDAS, ENCAIXES };
})();
