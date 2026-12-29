// A conversa com a autora: o que ela diz e o que cada recado faz no quadro. Sem IA: regras e falas escritas à mão.
(() => {
const { caso: K, interpretar, sem } = RP;
const ABRE = {
  '1-1': 'A abertura! Demorei um dia inteiro nesse mar.', '1-2': 'A Shiho voltando ao lugar onde tudo aconteceu.', '2-1': 'A lente. É o mistério da série.',
  '2-2': 'O dedo no sal. Quis que desse para sentir.', '2-3': 'O Tetsu chegando sem avisar.', '2-4': 'A Shiho desconfiando dele.', '3-1': 'As mãos vazias: ele não tem nada a esconder. Será?',
  '3-2': 'A chave do avô. Essa fala é importante.', '3-3': 'O lenço na prateleira. Discreto de propósito.', '3-4': 'O Tetsu pensando se conta ou não.', '4-1': 'A lembrança começa aqui, na chuva.',
  '4-2': 'O feixe na água. Meu quadro favorito.', '4-3': 'Aqui ele conta o fim daquela noite.', '4-4': 'O barco. Foi difícil desenhar isso.', '5-1': 'De volta à sala.', '5-2': 'A Shiho querendo saber quem era.',
  '5-3': 'O Tetsu lembrando do lenço.', '5-4': 'A Sra. Oku na porta. O susto do capítulo.', '6-1': 'Ela entra para buscar o que é dela.', '6-2': 'A cara de quem não acredita.', '6-3': 'A confissão. Desenhei ela bem pequena.',
  '6-4': 'A Shiho ligando os pontos.', '7-1': 'O arrependimento da Oku.', '7-2': 'A chave mudando de mãos.', '7-3': 'A mão fechando. Sem falar nada.', '7-4': 'O perdão. Não sei se ficou cedo demais.',
  '8-1': 'As duas acendendo a lâmpada.', '8-2': 'A luz voltando!', '8-3': 'O gancho para o próximo: a luva.'
};
const IDEIA = {
  kaiju: 'Um monstro?! Coberto de sal, então. Olha:', animal: 'Um gato! Todo farol tem um gato. Olha:', fantasma: 'Um fantasma... vão achar que foi ele que apagou a luz. Olha:',
  maquina: 'Um robô. No meu farol de 1960. Tá bom:', desastre: 'O mar respondendo por ela. Isso eu sei desenhar:', explosao: 'Explodir? O capítulo é sobre silêncio... uma só:'
};
const ROSTO = { sorriso: 'Sorrindo? Deixa ver:', triste: 'Mais triste. Assim:', bravo: 'Com raiva? Gostei:', chorando: 'Vou fazer chorar:', assustado: 'Susto na cara:', neutro: 'Sem expressão:' };
const vago = (o) => (o.cena === 'feixe' || o.cena === 'apagado');
function contexto(id, e) {
  const o = K.QUADROS[id], q = K.montar(id, e);
  return { o, q, ctx: { gente: !!(q.gente && q.gente.length), fala: o.fala ? '' : undefined, janela: /^sala/.test(o.cena), farol: vago(o), barba: K.temTetsu(o) } };
}
// Frases prontas, conforme o que há no quadro.
function sugestoes(id, e = {}) {
  const { q, ctx } = contexto(id, e), s = [];
  if (ctx.janela) s.push(q.cena === 'salaDia' ? 'Põe de noite' : 'Faz de dia');
  if (ctx.farol) s.push(q.cena === 'apagado' ? 'Acende o farol' : 'Apaga o farol');
  if (ctx.barba) s.push(K.semBarba(q) ? 'Devolve a barba' : 'Tira a barba');
  if (ctx.gente) s.push('Faz chorar', 'Com raiva', 'Sorrindo');
  s.push('Põe um monstro', 'Põe um gato');
  if (q.fala) s.push('Tira a fala');
  return s;
}
// Aplica a mudança e devolve só o que difere do original.
function juntar(id, e, patch) {
  const n = { ...e, ...patch }, o = K.QUADROS[id];
  if (n.cena === o.cena) delete n.cena;
  if (n.ideia === null) delete n.ideia;
  if (n.barba !== undefined && n.barba === !K.semBarba(o)) delete n.barba;
  if (n.fala !== undefined && n.fala === (o.fala || []).map((f) => f[1]).join(' ')) delete n.fala;
  return n;
}
// estado: { edits, chat, foco, duvida }
function falar(S, autor, extra) { S.chat.push({ de: autor, ...extra }); }
const foto = (S, id) => ({ quadro: id, e: { ...(S.edits[id] || {}) } });
function abrir(S, id) {
  if (S.foco === id) return;
  S.foco = id; S.duvida = null;
  falar(S, 'eu', foto(S, id));
  falar(S, 'ela', { texto: ABRE[id], humor: 'neutro' });
}
function aplicar(S, id, patch) {
  const er = K.ERROS.find((x) => x.quadro === id), antes = S.edits[id] || {};
  const tinhaErro = er && !er.certo(K.montar(id, antes));
  const novo = juntar(id, antes, patch);
  if (Object.keys(novo).length) S.edits[id] = novo; else delete S.edits[id];
  let texto = 'Assim?', humor = 'neutro';
  if (tinhaErro && er.certo(K.montar(id, novo))) { humor = 'sorriso'; texto = { luz: 'Verdade! Ele fala que apagou e eu deixei aceso. Desculpa! Olha agora:', barba: 'A barba!! Desenhei isso às três da manhã. Pronto:', sol: 'Sol no meio da noite? Colei o fundo errado. Obrigada! Refiz:' }[er.id]; }
  else if (patch.ideia) { texto = IDEIA[patch.ideia]; humor = K.IDEIAS[patch.ideia].humor; }
  else if (patch.expr) texto = ROSTO[patch.expr];
  else if (patch.fala !== undefined) texto = patch.fala ? 'Troquei a fala:' : 'Deixei em silêncio:';
  falar(S, 'ela', { texto, humor });
  falar(S, 'ela', foto(S, id));
}
function enviar(S, texto) {
  texto = texto.trim(); if (!texto) return;
  falar(S, 'eu', { texto });
  const t = sem(texto), diz = (x, humor = 'neutro') => falar(S, 'ela', { texto: x, humor });
  if (S.duvida) {
    const d = S.duvida; S.duvida = null;
    if (/\b(faz|sim|pode|manda|isso|quero)\b/.test(t) && !/\bnao\b/.test(t)) return aplicar(S, d.id, d.patch);
    if (/\b(nao|deixa|esquece|cancela)\b/.test(t)) return diz('Ufa. Fica como estava.', 'sorriso');
  }
  if (/^(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/.test(t) && t.split(' ').length < 4) return diz('Oi, chefe! Toca num quadro e me fala o que achou.', 'sorriso');
  const id = S.foco;
  if (!id) return diz('De qual quadro? Toca nele na página.');
  if (/desfaz|como (estava|era)|volta ao (original|normal)/.test(t)) { delete S.edits[id]; diz('Voltei como estava:'); return falar(S, 'ela', foto(S, id)); }
  const { ctx } = contexto(id, S.edits[id]), patch = interpretar(texto, ctx);
  if (patch) {
    // Se a mudança cria um erro num quadro que estava certo, ela pergunta antes.
    const depois = juntar(id, S.edits[id] || {}, patch);
    if (K.apurar({ [id]: depois }).estragos > K.apurar({ [id]: S.edits[id] || {} }).estragos) { S.duvida = { id, patch }; return diz('Peraí... aí não bate com os outros quadros. Faço mesmo assim?', 'assustado'); }
    return aplicar(S, id, patch);
  }
  if (/\b(sal)\b/.test(t)) return diz('O sal? Só no capítulo 6. Nem pra você.', 'sorriso');
  if (/por ?que|\bpq\b/.test(t)) return diz('Porque é a lembrança e a culpa de alguém. Se não dá pra sentir, me diz o que mudar.', 'serio');
  if (/gostei|adorei|amei|otimo|lindo|perfeito|massa|top|bom trabalho|ficou bom/.test(t)) return diz('Sério? Vou guardar essa. Obrigada!', 'sorriso');
  if (/ruim|feio|nao gostei|estranho|esquisito|errado|erro/.test(t)) return diz('O que te incomodou: o rosto, o fundo ou a fala?', 'triste');
  S.edits[id] = { ...S.edits[id], nota: texto };
  diz('Anotei no quadro. Se for pra mudar agora, me diz o que entra ou sai.', 'serio');
}
globalThis.RP.conversa = { abrir, enviar, sugestoes, ABRE };
})();
