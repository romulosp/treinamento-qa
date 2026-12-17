'use strict';
const test = require('node:test');
const assert = require('node:assert');
const Pr = require('../js/avaliacao/prova');
const Pl = require('../js/avaliacao/plano');
const B = require('../js/avaliacao/banco');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const Cat = require('../js/trilhas/catalogo');
const M = require('../js/trilhas/modelo');
const F = require('./fixtures');
const { Doc } = require('./fakedom');

function cenario() {
  const trilha = F.trilha('t', [{ id: 0, modulos: ['m1'] }, { id: 1, modulos: ['m2'] }]);
  const store = S.criar({ storage: null }); const bus = Ev.criar(); const eventos = [];
  ['teste:aprovado', 'teste:reprovado', 'modulo:concluido', 'quiz:aprovado'].forEach((n) => bus.on(n, (d) => eventos.push([n, d])));
  const plano = Pl.montarPlano(trilha);
  const banco = F.bancoModulo('m1');
  return { trilha, store, bus, eventos, plano, banco, etapa: Pl.porId(plano, 'teste-m1') };
}
const certas = (prova) => prova.questoes.map(F.gabarito);

test('AC-09: recarregar retoma o mesmo relógio e a mesma prova', () => {
  const c = cenario();
  const a = Pr.iniciar(c.store, c.trilha, c.etapa, c.banco, { agora: () => 1000, estendido: true });
  const b = Pr.iniciar(c.store, c.trilha, c.etapa, c.banco, { agora: () => 99999 });
  assert.strictEqual(a.sessao.inicio, 1000);
  assert.strictEqual(b.sessao.inicio, 1000);
  assert.strictEqual(b.sessao.estendido, true);
  assert.deepStrictEqual(b.questoes.map((q) => q.id), a.questoes.map((q) => q.id));
  assert.deepStrictEqual(b.ordens, a.ordens);
  assert.strictEqual(a.total, 1080);
  assert.strictEqual(a.tentativa, 1);
  assert.strictEqual(a.questoes.length, 15);
  assert.strictEqual(a.ordens.filter(Boolean).length, 12);
});

test('AC-09: tempo esgotado envia como está e conta as em branco como erradas', () => {
  const c = cenario();
  const p = Pr.iniciar(c.store, c.trilha, c.etapa, c.banco);
  const r = Pr.enviar(c.store, c.bus, p, [], true);
  assert.strictEqual(r.nota, 0);
  assert.strictEqual(r.emBranco, 15);
  assert.strictEqual(r.esgotado, true);
  assert.strictEqual(r.aprovado, false);
  assert.strictEqual(c.store.ler(Pr.chaveSessao('t', 'teste-m1'), null), null);
  assert.deepStrictEqual(c.eventos[0][0], 'teste:reprovado');
  assert.strictEqual(c.eventos[0][1].erradas.length, 15);
});

test('AC-12: aprovar o teste do módulo grava a nota e emite os eventos', () => {
  const c = cenario();
  const p = Pr.iniciar(c.store, c.trilha, c.etapa, c.banco);
  const r = Pr.enviar(c.store, c.bus, p, certas(p), false);
  assert.strictEqual(r.nota, 100); assert.strictEqual(r.aprovado, true); assert.strictEqual(r.acertos, 15);
  assert.strictEqual(r.primeiraAprovacao, true);
  assert.strictEqual(c.store.ler('t.nota.m1', null), 100);
  assert.deepStrictEqual(c.eventos.map((e) => e[0]), ['teste:aprovado', 'modulo:concluido', 'quiz:aprovado']);
  assert.deepStrictEqual(c.eventos[2][1], { trilha: 't', nivel: 0 });
  assert.deepStrictEqual(r.desempenho.facilMedia, { total: 5, acertos: 5, pontos: 5 });
  assert.deepStrictEqual(r.desempenho.dificil, { total: 10, acertos: 10, pontos: 10 });
  assert.deepStrictEqual(r.revisar, []);
});

test('AC-07/AC-12: reprovar depois de aprovado não regride nada', () => {
  const c = cenario();
  Pr.enviar(c.store, c.bus, Pr.iniciar(c.store, c.trilha, c.etapa, c.banco), certas(Pr.iniciar(c.store, c.trilha, c.etapa, c.banco)), false);
  c.eventos.length = 0;
  const p2 = Pr.iniciar(c.store, c.trilha, c.etapa, c.banco);
  assert.strictEqual(p2.tentativa, 2);
  const r = Pr.enviar(c.store, c.bus, p2, [], false);
  assert.strictEqual(r.nota, 0);
  const reg = Pr.lerRegistro(c.store, 't', 'teste-m1');
  assert.strictEqual(reg.melhor, 100); assert.strictEqual(reg.aprovada, true); assert.strictEqual(reg.tentativas, 2);
  assert.strictEqual(reg.ultima, 0);
  assert.strictEqual(c.store.ler('t.nota.m1', null), 100);
  assert.deepStrictEqual(c.eventos.map((e) => e[0]), ['teste:reprovado']);
  assert.strictEqual(Pr.resultadosDe(c.store, 't', c.plano)['teste-m1'].aprovada, true);
});

test('AC-12: aprovação parcial do nível não emite quiz:aprovado; links de revisão por seção', () => {
  const c = cenario();
  c.trilha.niveis[0].modulos.push(F.modulo('m3'));
  const banco = F.bancoModulo('m1', ['oque', 'pontos', 'dicas']);
  const p = Pr.iniciar(c.store, c.trilha, c.etapa, banco);
  const resp = certas(p); resp[0] = undefined; resp[1] = undefined; resp[2] = undefined;
  const r = Pr.enviar(c.store, c.bus, p, resp, false);
  assert.strictEqual(r.erradas.length, 3);
  assert.strictEqual(r.revisar[0].modulo, 'm1');
  assert.ok(r.revisar[0].secoes.length >= 1);
  const p2 = Pr.iniciar(c.store, c.trilha, c.etapa, banco);
  Pr.enviar(c.store, c.bus, p2, certas(p2), false);
  assert.ok(c.eventos.some((e) => e[0] === 'modulo:concluido'));
  assert.ok(!c.eventos.some((e) => e[0] === 'quiz:aprovado'));
});

test('prova cumulativa não grava nota de módulo; registro adulterado é ignorado', () => {
  const c = cenario();
  const banco = F.bancoModulo('m1').concat(F.bancoModulo('m2'));
  const final = Pl.porId(c.plano, 'final');
  const p = Pr.iniciar(c.store, c.trilha, final, banco);
  assert.strictEqual(p.questoes.length, 4);
  const r = Pr.enviar(c.store, c.bus, p, certas(p), false);
  assert.strictEqual(r.nota, 100);
  assert.strictEqual(c.store.ler('t.nota.m1', null), null);
  c.store.gravar('t.prova.teste-m1', { melhor: 500, tentativas: 'x' });
  assert.strictEqual(Pr.lerRegistro(c.store, 't', 'teste-m1').tentativas, 0);
  c.store.gravar('t.sessao.teste-m1', { inicio: 'x' });
  assert.strictEqual(Pr.iniciar(c.store, c.trilha, c.etapa, c.banco, { agora: () => 5 }).sessao.inicio, 5);
});

test('banco: só entra banco válido; consulta e limpeza', () => {
  B.limpar();
  assert.strictEqual(B.tem('t', 'm1'), false);
  assert.strictEqual(B.registrar('t', 'm1', [{ id: 'x' }], F.modulo('m1')).ok, false);
  assert.strictEqual(B.tem('t', 'm1'), false);
  assert.ok(B.registrar('t', 'm1', F.bancoModulo('m1'), F.modulo('m1')).ok);
  assert.strictEqual(B.obter('t', 'm1').length, 15);
  assert.strictEqual(B.banco('t', ['m1', 'm2']).length, 15);
  B.limpar();
  assert.strictEqual(B.obter('t', 'm1'), null);
});

test('banco: valida as seções contra o módulo do catálogo', () => {
  B.limpar();
  const t = Cat.TRILHAS[0]; const antes = t.niveis;
  t.niveis = [{ id: 0, titulo: 'n', quando: 'q', modulos: [F.modulo('c01')] }];
  try {
    assert.ok(B.registrar('ctfl', 'c01', F.bancoModulo('c01')).ok);
    assert.strictEqual(B.registrar('ctfl', 'c02', F.bancoModulo('c02')).ok, true);
    assert.strictEqual(B.registrar('ctfl', 'c01', F.bancoModulo('c01', ['nada'])).ok, false);
    assert.strictEqual(B.registrar('inexistente', 'c01', F.bancoModulo('c01')).ok, true);
  } finally { t.niveis = antes; B.limpar(); }
  assert.ok(M.modulosDe(t).length === 0);
});

function scripts(doc) { return doc.body.porTag('script'); }

test('AC-13: carga sob demanda, falha e nova tentativa', () => {
  B.limpar();
  const doc = new Doc(); let res = 'nada';
  B.carregar(doc, 't', ['m1'], (e) => { res = e; });
  assert.strictEqual(res, 'nada');
  const s = scripts(doc)[0];
  assert.strictEqual(s.attrs.src, 'js/conteudo/t/banco-m1.js');
  s.onerror();
  assert.match(res, /Não foi possível carregar/);
  const doc2 = new Doc(); res = 'nada';
  B.carregar(doc2, 't', ['m1'], (e) => { res = e; });
  B.registrar('t', 'm1', F.bancoModulo('m1'), F.modulo('m1'));
  scripts(doc2)[0].onload();
  assert.strictEqual(res, null);
  let chamou = null;
  B.carregar(doc2, 't', ['m1'], (e) => { chamou = e; });
  assert.strictEqual(chamou, null);
  B.limpar();
  const doc3 = new Doc(); res = 'nada';
  B.carregar(doc3, 't', ['m1'], (e) => { res = e; });
  scripts(doc3)[0].onload();
  assert.match(res, /inválido/);
  res = 'nada';
  B.carregar(new Doc(), 't', ['../x'], (e) => { res = e; });
  assert.strictEqual(res, 'Módulo inválido.');
  B.limpar();
  const doc4 = new Doc(); const chamadas = [];
  B.carregar(doc4, 't', ['m1', 'm2'], (e) => chamadas.push(e));
  B.registrar('t', 'm1', F.bancoModulo('m1'), F.modulo('m1'));
  B.registrar('t', 'm2', F.bancoModulo('m2'), F.modulo('m2'));
  scripts(doc4).forEach((x) => x.onload());
  assert.deepStrictEqual(chamadas, [null]);
  B.limpar();
});
