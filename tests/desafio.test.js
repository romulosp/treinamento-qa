'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const F = require('./fixtures');
const De = require('../js/avaliacao/desafio');
const DU = require('../js/ui/desafio-ui');
const GU = require('../js/ui/guias-ui');
const G = require('../js/conteudo/guias');
const P = require('../js/ui/pagina');
const Q = require('../js/ui/quiz-ui');
const Pl = require('../js/avaliacao/plano');
const Pr = require('../js/avaliacao/prova');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const Est = require('../js/trilhas/estado');
const Av = require('../js/ui/avisos');
const B = require('../js/avaliacao/banco');
const Cad = require('../js/avaliacao/caderno');
const Prog = require('../js/avaliacao/progresso');
const Cat = require('../js/trilhas/catalogo');
require('../js/conteudo/ctfl/estrutura'); require('../js/conteudo/genai/estrutura'); require('../js/conteudo/att/estrutura'); require('../js/conteudo/act/estrutura');

const T0 = new Date(2026, 11, 15, 10, 0, 0).getTime();
const DIA = 86400000;
const loja = () => S.criar({ storage: null });

test('desafio: dia, escolha estável, registro uma vez e sequência', () => {
  assert.strictEqual(De.dia(T0), '2026-12-15');
  const qs = F.bancoModulo('m1');
  const a = De.escolher(qs, 'ctfl', '2026-12-15').map((q) => q.id);
  assert.deepStrictEqual(a, De.escolher(qs.slice().reverse(), 'ctfl', '2026-12-15').map((q) => q.id));
  assert.strictEqual(a.length, De.QUESTOES);
  assert.strictEqual(new Set(a).size, a.length);
  assert.strictEqual(De.escolher(qs.slice(0, 2), 'ctfl', '2026-12-15').length, 2);
  const st = loja();
  assert.strictEqual(De.feito(st, 'ctfl', '2026-12-15'), null);
  assert.strictEqual(De.registrar(st, 'ctfl', '2026-12-15', 4), true);
  assert.strictEqual(De.registrar(st, 'ctfl', '2026-12-15', 5), false);
  assert.strictEqual(De.registrar(st, 'ctfl', 'lixo', 1), false);
  assert.strictEqual(De.registrar(st, 'ctfl', '2026-12-16', 9), false);
  assert.strictEqual(De.feito(st, 'ctfl', '2026-12-15'), 4);
  De.registrar(st, 'ctfl', De.dia(T0 - DIA), 3);
  De.registrar(st, 'ctfl', De.dia(T0 - 2 * DIA), 3);
  assert.strictEqual(De.sequencia(st, 'ctfl', T0), 3);
  assert.strictEqual(De.sequencia(st, 'ctfl', T0 + DIA), 3);
  assert.strictEqual(De.sequencia(st, 'ctfl', T0 + 3 * DIA), 0);
});

test('desafio: dados corrompidos e limite de dias', () => {
  const st = loja();
  st.gravar('ctfl.desafio', { x: 1 });
  assert.deepStrictEqual(De.ler(st, 'ctfl'), {});
  const muitos = {};
  for (let i = 0; i < 400; i++) { muitos[De.dia(T0 - i * DIA)] = 1; }
  st.gravar('ctfl.desafio', muitos);
  assert.strictEqual(De.registrar(st, 'ctfl', De.dia(T0 + DIA), 2), true);
  assert.strictEqual(Object.keys(De.ler(st, 'ctfl')).length, 400);
});

function montar(search, preparar) {
  B.limpar();
  const trilhas = [F.trilha('ctfl', [{ id: 1, modulos: ['m1', 'm2'] }]), F.trilha('att', [{ id: 1, modulos: ['a1'] }])];
  trilhas[0].titulo = 'CTFL 4.0'; trilhas[1].titulo = 'ATT';
  const st = loja(); const bus = Ev.criar();
  const n = P.lerNotas(st, trilhas);
  const itens = P.itensCatalogo(trilhas, Est.calcular(trilhas, n));
  const doc = new Doc(); const ponto = doc.ponto('aula');
  const avisos = Av.criar(doc, doc.ponto('conteudo'));
  const w = janela(doc, 'https:', search);
  const ctx = { trilhas, notas: n, store: st, bus, avisos, itens, agora: () => T0 };
  if (preparar) { preparar(st); }
  return { doc, ponto, w, ctx, st, trilhas };
}
const scripts = (m) => m.doc.body.filhos.filter((f) => f.tag === 'script');
const botao = (m, t) => m.ponto.achar((n) => n.tag === 'button' && n.textContent.startsWith(t))[0];
function carregarBancos(m) {
  m.trilhas[0].niveis[0].modulos.forEach((mod) => B.registrar('ctfl', mod.id, simples(mod.id), mod));
  scripts(m).forEach((s) => s.onload());
}
const simples = (id) => F.bancoModulo(id).filter((q) => q.formato === 'unica' || q.formato === 'cenario');
function valorCerto(q) { return String(F.gabarito(q)); }
test('ui desafio: início lista trilhas livres; sem trilhas livres mostra vazio', () => {
  const m = montar('');
  assert.strictEqual(DU.paginaDesafio(m.doc, m.w, m.ctx), 'lista');
  assert.match(m.ponto.textContent, /Fazer o desafio/);
  assert.strictEqual(m.ponto.porClasse('cartao').length, 1);
  assert.strictEqual(DU.paginaDesafio(new Doc(), m.w, m.ctx), null);
  const v = montar(''); v.ctx.itens.forEach((i) => { i.estado = 'bloqueado'; });
  assert.strictEqual(DU.paginaDesafio(v.doc, v.w, v.ctx), 'vazio');
  const f = montar('', (st) => De.registrar(st, 'ctfl', De.dia(T0), 3));
  DU.paginaDesafio(f.doc, f.w, f.ctx);
  assert.match(f.ponto.textContent, /3 de 5 certas/);
  assert.match(f.ponto.textContent, /Ver de novo/);
});

test('ui desafio: sessão completa soma pontos uma vez e manda erros ao caderno', () => {
  const m = montar('?trilha=ctfl');
  assert.strictEqual(DU.paginaDesafio(m.doc, m.w, m.ctx), 'carregando');
  carregarBancos(m);
  const fila = De.escolher(B.banco('ctfl', ['m1', 'm2']), 'ctfl', De.dia(T0));
  assert.match(m.ponto.textContent, /Desafio do dia: CTFL 4.0/);
  for (let i = 0; i < De.QUESTOES; i++) {
    assert.match(m.ponto.textContent, new RegExp('Questão ' + (i + 1) + ' de 5'));
    if (i === 0) { botao(m, 'Conferir').disparar('click'); }
    const rs = m.ponto.porTag('fieldset')[0].achar((n) => n.attrs.type === 'radio');
    const alvo = rs.find((r) => r.attrs.value === valorCerto(fila[i]));
    (i % 2 === 0 ? alvo : rs.find((r) => r !== alvo)).disparar('change');
    botao(m, 'Conferir').disparar('click');
    botao(m, i === De.QUESTOES - 1 ? 'Ver resultado' : 'Próxima').disparar('click');
  }
  assert.match(m.ponto.textContent, /Desafio concluído/);
  assert.match(m.ponto.textContent, /3 de 5 certas/);
  assert.strictEqual(De.feito(m.st, 'ctfl', De.dia(T0)), 3);
  assert.strictEqual(Prog.ler(m.st).revisoes, 3);
  assert.strictEqual(Object.keys(Cad.ler(m.st, 'ctfl').itens).length, 2);
});

test('ui desafio: repetir não soma pontos; falha de carga; trilha bloqueada', () => {
  const m = montar('?trilha=ctfl', (st) => De.registrar(st, 'ctfl', De.dia(T0), 1));
  DU.paginaDesafio(m.doc, m.w, m.ctx);
  carregarBancos(m);
  for (let i = 0; i < De.QUESTOES; i++) {
    m.ponto.porTag('fieldset')[0].achar((n) => n.attrs.type === 'radio')[0].disparar('change');
    botao(m, 'Conferir').disparar('click');
    botao(m, i === De.QUESTOES - 1 ? 'Ver resultado' : 'Próxima').disparar('click');
  }
  assert.match(m.ponto.textContent, /já tinham sido somados/);
  assert.strictEqual(Prog.ler(m.st).revisoes, 0);
  const f = montar('?trilha=ctfl');
  DU.paginaDesafio(f.doc, f.w, f.ctx);
  scripts(f)[0].onerror();
  assert.match(f.ponto.textContent, /Não foi possível carregar o desafio/);
  botao(f, 'Tentar novamente').disparar('click');
  assert.ok(scripts(f).length >= 2);
  const b = montar('?trilha=att');
  assert.ok(DU.paginaDesafio(b.doc, b.w, b.ctx) !== 'carregando');
});

test('guias: dados válidos e página com links só para trilhas livres', () => {
  const ids = new Set();
  G.GUIAS.forEach((x) => {
    assert.ok(!ids.has(x.id)); ids.add(x.id);
    ['sintoma', 'causa', 'solucao'].forEach((k) => assert.ok(x[k].length > 20, x.id));
    assert.ok(['ctfl', 'act', 'genai', 'att'].includes(x.trilha));
    assert.ok(Number.isInteger(x.nivel));
    assert.ok(!/[<>]/.test(JSON.stringify(x)));
  });
  const cats = Cat.TRILHAS;
  G.GUIAS.forEach((x) => {
    const t = cats.find((c) => c.id === x.trilha);
    assert.ok(t.niveis.some((n) => n.id === x.nivel), x.id + ' nível');
  });
  const m = montar('');
  m.ctx.itens = [{ id: 'ctfl', titulo: 'CTFL', estado: 'liberado' }, { id: 'att', titulo: 'ATT', estado: 'bloqueado' }, { id: 'genai', titulo: 'GenAI', estado: 'concluido' }, { id: 'act', titulo: 'AcT', estado: 'liberado' }, { id: 'x', titulo: 'X', estado: 'liberado' }];
  assert.strictEqual(GU.paginaGuias(m.doc, m.w, m.ctx), 'lista');
  assert.ok(m.ponto.porClasse('cartao').length === G.GUIAS.length);
  assert.match(m.ponto.textContent, /Estudar o conteúdo/);
  assert.match(m.ponto.textContent, /Os links abrem quando a trilha for liberada/);
  assert.strictEqual(GU.paginaGuias(new Doc(), m.w, m.ctx), null);
  const v = montar(''); v.ctx.itens = [];
  assert.strictEqual(GU.paginaGuias(v.doc, v.w, v.ctx), 'vazio');
});

test('simulado: etapa livre, painel com cartão e página carrega', () => {
  const m = montar('?trilha=ctfl');
  const sim = Pl.simulado(m.trilhas[0]);
  assert.strictEqual(sim.id, 'simulado');
  assert.strictEqual(sim.porModulo, 20);
  assert.strictEqual(Pr.lerRegistro(m.st, 'ctfl', 'simulado').tentativas, 0);
  assert.strictEqual(Q.paginaQuiz(m.doc, m.w, m.ctx), 'painel');
  assert.match(m.ponto.textContent, /Fazer o simulado/);
  const s = montar('?trilha=ctfl&prova=simulado');
  assert.strictEqual(Q.paginaQuiz(s.doc, s.w, s.ctx), 'carregando');
  assert.strictEqual(Pl.simulado({ niveis: [], modulos: [] }).porModulo, 40);
});

test('simulado: lista as trilhas, bloqueia as travadas e ignora as sem conteúdo', () => {
  const SU = require('../js/ui/simulado-ui');
  const m = montar('');
  m.ctx.itens.push({ id: 'vazia', titulo: 'V', certificacao: 'y', estado: 'liberado' });
  m.ctx.trilhas.push(F.trilha('vazia', [{ id: 1, modulos: [] }]));
  m.ctx.itens.forEach((i) => { i.certificacao = 'Foundation'; });
  assert.strictEqual(SU.paginaSimulado(m.doc, m.w, m.ctx), 'lista');
  assert.strictEqual(m.ponto.porClasse('cartao').length, 2);
  assert.match(m.ponto.textContent, /Fazer o simulado/);
  assert.match(m.ponto.textContent, /Nota mínima: 70%/);
  assert.match(m.ponto.textContent, /🔒/);
  m.st.gravar('ctfl.prova.simulado', { melhor: 80, tentativas: 2, aprovada: true, ultima: 80, ids: [] });
  const n = montar(''); n.st.gravar('ctfl.prova.simulado', { melhor: 80, tentativas: 2, aprovada: true, ultima: 80, ids: [] });
  n.ctx.itens.forEach((i) => { i.certificacao = 'F'; }); SU.paginaSimulado(n.doc, n.w, n.ctx);
  assert.match(n.ponto.textContent, /Melhor nota: 80%/);
  assert.match(n.ponto.textContent, /Fazer outro simulado/);
  assert.strictEqual(SU.paginaSimulado(new Doc(), m.w, m.ctx), null);
  const v = montar(''); v.ctx.itens = [];
  assert.strictEqual(SU.paginaSimulado(v.doc, v.w, v.ctx), 'vazio');
});
