'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const F = require('./fixtures');
const L = require('../js/labs/registro');
const ctfl = require('../js/labs/ctfl');
const genai = require('../js/labs/genai');
const att = require('../js/labs/att');
const LU = require('../js/ui/lab-ui');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const N = require('../js/nucleo/eventos-nomes');
const Est = require('../js/trilhas/estado');
const CAB = require('../js/ui/cabecalho');

function todos() {
  L.limpar();
  L.registrar('ctfl', ctfl.labs || []); L.registrar('genai', genai.labs || []); L.registrar('att', att.labs || []);
}
const vals = (lab) => Object.fromEntries(lab.campos.map((c) => [c.id, c.valor]));
const rodar = (t, id, v) => { const lab = L.obter(t, id); return L.rodar(lab, Object.assign(vals(lab), v || {})); };

test('registro: num, fmt, validação e duplicados', () => {
  assert.strictEqual(L.num('2,5'), 2.5);
  assert.ok(Number.isNaN(L.num('')));
  assert.ok(Number.isNaN(L.num(null)));
  assert.strictEqual(L.fmt(2), '2');
  assert.strictEqual(L.fmt(2.456), '2,46');
  L.limpar();
  const ok = { id: 'a-1', titulo: 't', intro: 'i', campos: [], executar: () => ({ ok: true, linhas: ['x'] }) };
  assert.strictEqual(L.registrar('x', [ok, ok, { id: 'Ruim' }, null]), 1);
  assert.strictEqual(L.lista('x').length, 1);
  assert.strictEqual(L.lista('nada').length, 0);
  assert.strictEqual(L.obter('x', 'zz'), null);
  assert.strictEqual(L.rodar({ executar: () => { throw new Error('x'); } }).ok, false);
  assert.strictEqual(L.rodar({ executar: () => null }).ok, false);
  assert.strictEqual(L.rodar(ok).linhas[0], 'x');
  assert.strictEqual(L.rodar({ executar: () => ({ linhas: ['a'] }) }).ok, false);
});

test('todos os laboratórios rodam com os valores de exemplo', () => {
  todos();
  assert.deepStrictEqual([L.lista('ctfl').length, L.lista('genai').length, L.lista('att').length], [7, 3, 4]);
  ['ctfl', 'genai', 'att'].forEach((t) => L.lista(t).forEach((lab) => {
    const r = L.rodar(lab, vals(lab));
    assert.ok(r.linhas.length > 0, lab.id);
    assert.ok(r.linhas.every((x) => !/[<>]/.test(x)), lab.id);
  }));
});

test('ctfl: caminhos de sucesso e de erro', () => {
  todos();
  assert.match(rodar('ctfl', 'particao').linhas.join(' '), /18 a 65/);
  assert.strictEqual(rodar('ctfl', 'particao', { min: '9', max: '3' }).ok, false);
  assert.match(rodar('ctfl', 'valor-limite', { min: '1', max: '10' }).linhas[0], /4 casos/);
  assert.strictEqual(rodar('ctfl', 'valor-limite', { min: 'a' }).ok, false);
  assert.match(rodar('ctfl', 'tabela-decisao', { condicoes: '3' }).linhas.join(' '), /8 combinações/);
  assert.match(rodar('ctfl', 'tabela-decisao', { condicoes: '4' }).linhas[0], /16/);
  assert.strictEqual(rodar('ctfl', 'tabela-decisao', { condicoes: '9' }).ok, false);
  assert.match(rodar('ctfl', 'transicao').linhas.join(' '), /71%/);
  assert.match(rodar('ctfl', 'transicao', { executadas: '7' }).linhas.join(' '), /Todas/);
  assert.strictEqual(rodar('ctfl', 'transicao', { validas: '99' }).ok, false);
  assert.strictEqual(rodar('ctfl', 'transicao', { estados: 'x' }).ok, false);
  assert.match(rodar('ctfl', 'cobertura').linhas.join(' '), /80%/);
  assert.match(rodar('ctfl', 'cobertura', { cobertos: '50' }).linhas.join(' '), /atingida/);
  assert.strictEqual(rodar('ctfl', 'cobertura', { cobertos: '90' }).ok, false);
  assert.match(rodar('ctfl', 'estimativa').linhas[0], /7/);
  assert.strictEqual(rodar('ctfl', 'estimativa', { provavel: '1' }).ok, false);
  assert.match(rodar('ctfl', 'risco', { probabilidade: '5', impacto: '5' }).linhas[0], /alto/);
  assert.match(rodar('ctfl', 'risco', { probabilidade: '3', impacto: '3' }).linhas[0], /médio/);
  assert.match(rodar('ctfl', 'risco', { probabilidade: '1', impacto: '2' }).linhas[0], /baixo/);
  assert.strictEqual(rodar('ctfl', 'risco', { probabilidade: '0' }).ok, false);
});

test('genai: tokens, prompt e custo', () => {
  todos();
  assert.match(rodar('genai', 'tokens').linhas.join(' '), /cabe na janela/);
  assert.match(rodar('genai', 'tokens', { janela: '2' }).linhas.join(' '), /não cabe/);
  assert.strictEqual(rodar('genai', 'tokens', { texto: ' ' }).ok, false);
  assert.match(rodar('genai', 'estrutura-prompt').linhas.join(' '), /./);
  const incompleto = rodar('genai', 'estrutura-prompt', { texto: 'Função: analista' });
  assert.ok(incompleto.linhas.join(' ').includes('Contexto'));
  assert.strictEqual(rodar('genai', 'estrutura-prompt', { texto: '' }).ok, false);
  assert.match(rodar('genai', 'custo').linhas.join(' '), /3/);
  assert.strictEqual(rodar('genai', 'custo', { dias: '0' }).ok, false);
});

test('att: BDD, carta, TDD e automação', () => {
  todos();
  assert.strictEqual(rodar('att', 'cenario-bdd').ok, true);
  assert.strictEqual(rodar('att', 'cenario-bdd', { texto: '' }).ok, false);
  const ruim = rodar('att', 'cenario-bdd', { texto: 'Quando eu clico no botão\nEntão funciona' });
  assert.strictEqual(ruim.ok, false);
  assert.ok(ruim.linhas.length >= 3);
  assert.strictEqual(rodar('att', 'carta-teste').ok, true);
  assert.strictEqual(rodar('att', 'carta-teste', { objetivo: '', area: '', duracao: '10' }).linhas.length, 3);
  ['vermelho', 'verde', 'refatorar'].forEach((f) => ['falha', 'passa'].forEach((r) => assert.strictEqual(rodar('att', 'ciclo-tdd', { fase: f, resultado: r }).ok, true)));
  assert.strictEqual(rodar('att', 'ciclo-tdd', { fase: 'x' }).ok, false);
  assert.match(rodar('att', 'tempo-automacao').linhas[2], /Economia/);
  assert.strictEqual(rodar('att', 'tempo-automacao', { testes: '0' }).ok, false);
});

// ---- UI ----
function montar(search, estado) {
  todos();
  const trilhas = [F.trilha('ctfl', [{ id: 1, modulos: ['m1'] }]), F.trilha('att', [{ id: 1, modulos: ['a1'] }])];
  trilhas[0].titulo = 'CTFL'; trilhas[1].titulo = 'ATT';
  const st = S.criar({ storage: null }); const bus = Ev.criar();
  const notas = P.lerNotas(st, trilhas);
  const itens = P.itensCatalogo(trilhas, Est.calcular(trilhas, notas));
  if (estado) { itens.forEach((i) => { i.estado = estado; }); }
  const doc = new Doc(); const ponto = doc.ponto('aula');
  const w = janela(doc, 'https:', search);
  const ctx = { trilhas, notas, store: st, bus, itens, agora: () => 5000 };
  return { doc, ponto, w, ctx, st, bus };
}
const botao = (m, t) => m.ponto.achar((n) => n.tag === 'button' && n.textContent.startsWith(t))[0];

test('ui: início lista as trilhas com laboratórios e bloqueia as travadas', () => {
  const m = montar('');
  assert.strictEqual(LU.paginaLaboratorio(m.doc, m.w, m.ctx), 'lista');
  assert.ok(m.ponto.textContent.includes('Abrir laboratórios'));
  assert.ok(m.ponto.textContent.includes('🔒'));
  assert.strictEqual(LU.paginaLaboratorio(new Doc(), m.w, m.ctx), null);
  L.limpar();
  const v = montar(''); L.limpar();
  assert.strictEqual(LU.paginaLaboratorio(v.doc, v.w, v.ctx), 'vazio');
});

test('ui: lista da trilha, lab inexistente e trilha bloqueada', () => {
  const m = montar('?trilha=ctfl');
  assert.strictEqual(LU.paginaLaboratorio(m.doc, m.w, m.ctx), 'trilha');
  assert.strictEqual(m.ponto.porClasse('cartao').length, 7);
  const x = montar('?trilha=ctfl&lab=nao-existe');
  assert.strictEqual(LU.paginaLaboratorio(x.doc, x.w, x.ctx), 'inexistente');
  const b = montar('?trilha=att');
  assert.ok(LU.paginaLaboratorio(b.doc, b.w, b.ctx) !== 'trilha');
  const v = montar('?trilha=ctfl'); L.limpar();
  assert.strictEqual(LU.paginaLaboratorio(v.doc, v.w, v.ctx), 'vazio');
});

test('ui: executar grava a conclusão uma vez e emite o evento', () => {
  const m = montar('?trilha=ctfl&lab=particao');
  const eventos = []; m.bus.on(N.LAB_CONCLUIDO, (d) => eventos.push(d));
  assert.strictEqual(LU.paginaLaboratorio(m.doc, m.w, m.ctx), 'lab');
  botao(m, 'Executar').disparar('click');
  assert.ok(m.ponto.porTag('li').length >= 3);
  assert.strictEqual(LU.feito(m.st, 'ctfl', 'particao'), true);
  botao(m, 'Executar').disparar('click');
  assert.deepStrictEqual(eventos, [{ trilha: 'ctfl', lab: 'particao' }]);
  m.ponto.porTag('form')[0].disparar('submit', { preventDefault() {} });
  m.ponto.porTag('form')[0].disparar('submit');
  const l = montar('?trilha=ctfl'); l.st.gravar('ctfl.lab.particao', 1);
  LU.paginaLaboratorio(l.doc, l.w, l.ctx);
  assert.ok(l.ponto.textContent.includes('✔'));
});

test('ui: entrada inválida não conclui; área, seleção e valores digitados funcionam', () => {
  const m = montar('?trilha=ctfl&lab=particao');
  LU.paginaLaboratorio(m.doc, m.w, m.ctx);
  m.ponto.porTag('input').forEach((i) => { i.value = 'x'; });
  botao(m, 'Executar').disparar('click');
  assert.strictEqual(LU.feito(m.st, 'ctfl', 'particao'), false);
  assert.strictEqual(m.ponto.porTag('li').length, 1);
  const a = montar('?trilha=att&lab=ciclo-tdd', 'liberado');
  LU.paginaLaboratorio(a.doc, a.w, a.ctx);
  assert.strictEqual(a.ponto.porTag('select').length, 2);
  botao(a, 'Executar').disparar('click');
  const t = montar('?trilha=att&lab=cenario-bdd', 'liberado');
  LU.paginaLaboratorio(t.doc, t.w, t.ctx);
  assert.strictEqual(t.ponto.porTag('textarea').length, 1);
  t.ponto.porTag('textarea')[0].value = 'Quando eu clico';
  botao(t, 'Executar').disparar('click');
  assert.strictEqual(LU.feito(t.st, 'att', 'cenario-bdd'), false);
  const s = montar('?trilha=ctfl&lab=particao'); s.ctx.bus = null; s.ctx.agora = null;
  LU.paginaLaboratorio(s.doc, s.w, s.ctx);
  botao(s, 'Executar').disparar('click');
  assert.strictEqual(LU.feito(s.st, 'ctfl', 'particao'), true);
});

test('menu inclui Laboratórios', () => {
  assert.ok(JSON.stringify(CAB).length > 0);
  const doc = new Doc(); const ponto = doc.ponto('x');
  CAB.montar(doc, ponto, { pagina: 'laboratorio', temas: [{ id: 'a', nome: 'A' }], temaAtual: 'a', aoTema() {} });
  assert.ok(ponto.textContent.includes('Laboratórios'));
});
