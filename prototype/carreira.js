// A carreira do editor: o que mostra que a leitura está melhorando. Capítulo limpo e sequência, leitura por tipo de erro,
// carimbos (conquistas) e a segunda chance depois da falência. Sem dinheiro e sem relógio.
(() => {
const RP = (globalThis.RP = globalThis.RP || {});

// Os três jeitos de errar, com os nomes das regras da redação.
const TIPOS = ['Desenho × fala', 'Continuidade', 'Bíblia e regras'];
const tipoDe = (er) => !er.cruzado ? TIPOS[0] : /^(Compare|Leia as legendas)/.test(er.dica || '') ? TIPOS[1] : TIPOS[2];
const certoEm = (c, edits, x) => { const m = RP.motor.montar(c, x.quadro, edits[x.quadro]); return x.certo(m.estado, m.fala); };

// Limpo: pegou tudo, não estragou nem mexeu à toa e não pagou pista (a inquietação grátis não conta).
const limpo = (s, restantes, estragos, soltas) => !restantes && !estragos && !soltas && !(s.pistas || []).length && !(s.pistas2 || []).length;

const capitulos = (historico = []) => historico.filter((h) => !RP.casos[h.caso]?.oculto);
// Capítulos limpos seguidos até o último publicado.
function sequencia(historico) {
  const l = capitulos(historico);
  let n = 0;
  while (n < l.length && l[l.length - 1 - n].limpo) n++;
  return n;
}
const melhorSequencia = (historico) => capitulos(historico).reduce((a, h) => { const agora = h.limpo ? a[0] + 1 : 0; return [agora, Math.max(a[1], agora)]; }, [0, 0])[1];
// Leitor que confia compra mais: +2% nas vendas por capítulo limpo seguido, até 20%. Não mexe na nota.
const bonus = (seq) => Math.min(10, seq) * 2 / 100;

// A leitura de uma edição inteira: por tipo de erro e nos alarmes falsos.
function leitura(S) {
  const tipos = {}, falsos = [0, 0];
  let limpos = 0;
  for (const base of RP.motor.lista()) {
    const c = RP.motor.caso(S, base.id), s = S.casos[base.id];
    if (!s?.resultado) continue;
    for (const er of c.erros) { const t = (tipos[tipoDe(er)] = tipos[tipoDe(er)] || [0, 0]); t[1]++; if (certoEm(c, s.edits, er)) t[0]++; }
    for (const p of c.pegadinhas || []) { falsos[1]++; if (certoEm(c, s.edits, p)) falsos[0]++; }
    if (s.resultado.limpo) limpos++;
  }
  return { tipos, falsos, limpos, pistas: RP.motor.lista().reduce((n, c) => n + (S.casos[c.id]?.pistas?.length || 0) + (S.casos[c.id]?.pistas2?.length || 0), 0) };
}

// ---------- Carimbos: poucos, e cada um pede leitura de verdade.
const CARIMBOS = [
  { id: 'olho', nome: 'Olho de revisor', como: 'Uma edição sem deixar nenhum erro passar.', vale: (S, n) => n.pegos === n.total },
  { id: 'sozinho', nome: 'Sem lupa', como: 'Pegar tudo numa edição sem pedir página nem quadro.', vale: (S, n) => n.pegos === n.total && !n.leitura.pistas },
  { id: 'isca', nome: 'Não caiu nessa', como: 'Pegar 3 de cada 4 erros sem tocar em nenhum alarme falso.', vale: (S, n) => n.leitura.falsos[1] > 0 && n.leitura.falsos[0] === n.leitura.falsos[1] && n.pegos * 4 >= n.total * 3 },
  { id: 'serie', nome: 'Em série', como: 'Seis capítulos limpos seguidos.', vale: (S, n) => n.sequencia >= 6 },
  { id: 'volta', nome: 'Volta por cima', como: 'Depois de um aviso, fechar uma edição com 8 ou mais.', vale: (S, n) => !!S.aviso && S.aviso < S.edicao && n.valor >= 8 },
  { id: 'temporada', nome: 'Temporada inteira', como: 'Atravessar as cinco edições.', vale: (S) => S.edicao >= RP.motor.EDICOES },
  { id: 'veterano', nome: 'Plantão veterano', como: 'Passar da edição 10.', vale: (S) => S.edicao >= 10 }
];
// Só edição que ficou de pé rende carimbo.
const ganhos = (S, n) => !n.leitura || n.valor < RP.motor.minima(S) ? [] : CARIMBOS.filter((k) => k.vale(S, n)).map((k) => k.id);

// Segunda chance: a edição que faliu a revista recomeça, com os erros sorteados de novo. O aviso continua valendo,
// e a reimpressão fica anotada no balanço. Só uma vez por edição, senão a falência deixa de pesar.
const podeReabrir = (S) => S.reaberta !== S.edicao;
function reabrir(S) {
  if (!podeReabrir(S) || !RP.motor.fechada(S) || !(S.aviso && S.aviso < S.edicao) || RP.motor.fechamento(S).valor >= RP.motor.minima(S)) return false;
  S.reaberta = S.edicao;
  delete S.notas[S.edicao];
  S.historico = (S.historico || []).filter((h) => h.edicao < S.edicao);
  S.casos = {}; S.atual = null; S.capa = null; S.semente = RP.vendas.novaSemente();
  S.reimpressoes = (S.reimpressoes || 0) + 1;
  return true;
}

// ---------- Telas: só texto pronto para o jogo.js encaixar.
const CHAVE = 'redpen-carimbos';
const lerCarimbos = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch { return {}; } };
// Anota o que esta edição rendeu; devolve os que apareceram pela primeira vez nela.
function carimbar(S, n) {
  const tem = lerCarimbos(), agora = `${S.semente}:${S.edicao}`;
  for (const id of ganhos(S, n)) tem[id] = tem[id] || agora;
  try { localStorage.setItem(CHAVE, JSON.stringify(tem)); } catch { /* sem armazenamento */ }
  return CARIMBOS.filter((k) => tem[k.id] === agora);
}
const pct = (a, b) => Math.round(100 * a / b);
const linha = (rotulo, v) => `<li><span>${rotulo}</span><b>${v}</b></li>`;
const porTipo = (tipos) => TIPOS.filter((t) => tipos[t]).map((t) => linha(t, `${tipos[t][0]} de ${tipos[t][1]}`)).join('');
// O tipo que mais escapa, em fração; nada quando nada escapou.
const fraco = (tipos) => TIPOS.filter((t) => tipos[t] && tipos[t][0] < tipos[t][1]).sort((a, b) => tipos[a][0] / tipos[a][1] - tipos[b][0] / tipos[b][1])[0];
const CONSELHO = { 'Desenho × fala': 'leia cada balão e confira no desenho', Continuidade: 'folheie para trás e compare as páginas', 'Bíblia e regras': 'abra a bíblia e as regras antes de publicar' };

// Vários de uma vez viram uma caixa só; o que cada um pede fica no balanço da temporada.
const carimbosHTML = (l) => !l.length ? '' : `<p class="novo-carimbo"><b>${l.length > 1 ? 'Carimbos novos' : 'Carimbo novo'}: ${l.map((k) => k.nome).join(' · ')}</b>${l.length > 1 ? '' : ` ${l[0].como}`}</p>`;
function edicaoHTML(S, n) {
  if (!n.leitura) return '';
  const antes = S.notas?.[S.edicao - 1], agora = pct(n.pegos, n.total), la = antes?.total ? pct(antes.pegos, antes.total) : null;
  const rumo = la === null ? '' : `<small>${agora > la ? '<i class="sobe">▲</i> ' : agora < la ? '<i class="desce">▼</i> ' : ''}antes ${la}%</small>`;
  const { falsos, limpos } = n.leitura, f = fraco(n.leitura.tipos), novos = carimbar(S, n);
  return `<section class="leitura-ed" aria-label="Sua leitura nesta edição"><h3>Sua leitura: ${agora}% ${rumo}</h3><ul>${Object.keys(n.leitura.tipos).length > 1 ? porTipo(n.leitura.tipos) : ''}${falsos[1] && n.pegos ? linha('Alarmes falsos respeitados', `${falsos[0]} de ${falsos[1]}`) : ''}${linha('Capítulos limpos', `${limpos} de ${RP.motor.lista().length}`)}</ul>${n.sequencia > 1 ? `<p>★ ${n.sequencia} limpos seguidos: os leitores confiam, +${Math.round(bonus(n.sequencia) * 100)}% nas vendas.</p>` : ''}${f ? `<p>Para a próxima: ${CONSELHO[f]}.</p>` : ''}${carimbosHTML(novos)}</section>`;
}
// O carimbo do capítulo, no placar.
const capituloHTML = (S, r) => r.limpo ? `<p class="limpo">★ Capítulo limpo${sequencia(S.historico) > 1 ? ` · ${sequencia(S.historico)} seguidos` : ''}</p>` : '';
// O balanço: a temporada somada e a coleção de carimbos.
function balancoHTML(S) {
  const notas = Object.values(S.notas || {}).filter((n) => n.leitura), tipos = {};
  for (const n of notas) for (const [t, [a, b]] of Object.entries(n.leitura.tipos)) { const s = (tipos[t] = tipos[t] || [0, 0]); s[0] += a; s[1] += b; }
  const tem = lerCarimbos(), melhor = melhorSequencia(S.historico), re = S.reimpressoes || 0;
  return `<section class="leitura-ed balanco"><h3>Sua leitura na temporada</h3><ul>${porTipo(tipos)}${linha('Melhor sequência limpa', `${melhor} capítulo${melhor === 1 ? '' : 's'}`)}${linha('Edições reabertas', re)}</ul>
    <h3>Carimbos ${CARIMBOS.filter((k) => tem[k.id]).length} de ${CARIMBOS.length}</h3><ul class="carimbos">${CARIMBOS.map((k) => `<li class="${tem[k.id] ? 'tem' : ''}"><b>${tem[k.id] ? '★' : '☆'} ${k.nome}</b><span>${k.como}</span></li>`).join('')}</ul></section>`;
}

RP.carreira = { TIPOS, tipoDe, limpo, sequencia, melhorSequencia, bonus, leitura, CARIMBOS, ganhos, podeReabrir, reabrir, edicaoHTML, capituloHTML, balancoHTML };
})();
