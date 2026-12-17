'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const F = require('./fixtures');
const X = require('../js/avaliacao/progresso');
const PU = require('../js/ui/progresso-ui');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const N = require('../js/nucleo/eventos-nomes');
const Est = require('../js/trilhas/estado');
const Av = require('../js/ui/avisos');

const loja = () => S.criar({ storage: null });

test('premiar dá XP uma vez e o bônus uma vez', () => {
  const st = loja();
  assert.strictEqual(X.premiar(st, 'ctfl', 'm1', 75), 100);
  assert.strictEqual(X.premiar(st, 'ctfl', 'm1', 80), 0);
  assert.strictEqual(X.premiar(st, 'ctfl', 'm1', 95), 50);
  assert.strictEqual(X.premiar(st, 'ctfl', 'm1', 95), 0);
  assert.strictEqual(X.total(st), 150);
  assert.strictEqual(X.revisao(st), 5);
  assert.strictEqual(X.total(st), 155);
});

test('faixas: limites, falta e faixa máxima', () => {
  assert.strictEqual(X.faixa(0).atual.id, 'branca');
  assert.strictEqual(X.faixa(199).atual.id, 'branca');
  assert.strictEqual(X.faixa(200).atual.id, 'amarela');
  const f = X.faixa(350);
  assert.deepStrictEqual([f.proxima.id, f.falta, f.pct], ['laranja', 150, 50]);
  const m = X.faixa(9999);
  assert.deepStrictEqual([m.atual.id, m.proxima, m.pct], ['preta', null, 100]);
});

test('dado corrompido do XP é ignorado', () => {
  const st = loja(); st.gravar('xp', { etapas: { a: -1 }, revisoes: 0 });
  assert.strictEqual(X.total(st), 0);
});

test('nome é limpo e conclusão não muda', () => {
  const st = loja();
  assert.strictEqual(X.nome(st), '');
  assert.strictEqual(X.gravarNome(st, '  Ana <b> Souza '), 'Ana b Souza');
  assert.strictEqual(X.nome(st), 'Ana b Souza');
  assert.strictEqual(X.conclusao(st, 'ctfl', 5), 5);
  assert.strictEqual(X.conclusao(st, 'ctfl', 99), 5);
});

test('ligar premia só provas aprovadas', () => {
  const st = loja(); const bus = Ev.criar();
  const off = X.ligar(bus, st);
  bus.emit(N.TESTE_REPROVADO, { trilha: 'ctfl', etapa: 'a', nota: 10 });
  bus.emit(N.TESTE_APROVADO, {});
  bus.emit(N.TESTE_APROVADO, { trilha: 'ctfl', etapa: 'a', nota: 91 });
  bus.emit(N.TESTE_APROVADO, { trilha: 'ctfl', etapa: 'b' });
  assert.strictEqual(X.total(st), 150 + 100);
  off();
});

function montar(search, notas) {
  const trilhas = [F.trilha('ctfl', [{ id: 1, modulos: ['m1', 'm2'] }])];
  trilhas[0].titulo = 'CTFL 4.0'; trilhas[0].certificacao = 'Fundação';
  const st = loja();
  Object.keys(notas || {}).forEach((m) => st.gravar('ctfl.nota.' + m, notas[m]));
  const n = P.lerNotas(st, trilhas);
  const itens = P.itensCatalogo(trilhas, Est.calcular(trilhas, n));
  const doc = new Doc(); const ponto = doc.ponto('aula');
  const w = janela(doc, 'https:', search);
  let impresso = 0; w.print = () => { impresso++; };
  const ctx = { trilhas, notas: n, store: st, avisos: Av.criar(doc, doc.ponto('conteudo')), itens, agora: () => new Date(2026, 11, 15).getTime() };
  return { doc, ponto, w, ctx, st, impresso: () => impresso };
}
const botao = (m, t) => m.ponto.achar((n) => n.tag === 'button' && n.textContent.startsWith(t))[0];

test('progresso: faixa, XP e trilhas; link do certificado só se concluída', () => {
  let m = montar('');
  X.premiar(m.st, 'ctfl', 'm1', 95);
  assert.strictEqual(PU.paginaProgresso(m.doc, m.w, m.ctx), 'progresso');
  assert.match(m.ponto.textContent, /Faixa branca/);
  assert.match(m.ponto.textContent, /150 XP/);
  assert.match(m.ponto.textContent, /Faltam 50 XP/);
  assert.match(m.ponto.textContent, /0 de 2 módulos/);
  assert.ok(!m.ponto.porTag('a').some(n=>n.attrs.href.startsWith('certificado.html')));
  m = montar('', { m1: 80, m2: 90 });
  X.premiar(m.st, 'ctfl', 'x', 95); X.premiar(m.st, 'ctfl', 'y', 95); X.premiar(m.st, 'ctfl', 'z', 95);
  X.premiar(m.st, 'ctfl', 'w', 95); X.premiar(m.st, 'ctfl', 'v', 95); X.premiar(m.st, 'ctfl', 'u', 95);
  X.premiar(m.st, 'ctfl', 't', 95); X.premiar(m.st, 'ctfl', 's', 95); X.premiar(m.st, 'ctfl', 'r', 95);
  X.premiar(m.st, 'ctfl', 'q', 95); X.premiar(m.st, 'ctfl', 'p', 95); X.premiar(m.st, 'ctfl', 'o', 95);
  X.premiar(m.st, 'ctfl', 'n', 95); X.premiar(m.st, 'ctfl', 'l', 95); X.premiar(m.st, 'ctfl', 'k', 95);
  X.premiar(m.st, 'ctfl', 'j', 95); X.premiar(m.st, 'ctfl', 'i', 95); X.premiar(m.st, 'ctfl', 'h', 95);
  X.premiar(m.st, 'ctfl', 'g', 95); X.premiar(m.st, 'ctfl', 'f', 95);
  PU.paginaProgresso(m.doc, m.w, m.ctx);
  assert.match(m.ponto.textContent, /Faixa/);
  assert.strictEqual(m.ponto.porTag('a')[0].attrs.href, 'certificado.html?trilha=ctfl');
  assert.strictEqual(PU.paginaProgresso(new Doc(), m.w, m.ctx), null);
});

test('certificado indisponível sem conclusão ou trilha inválida', () => {
  let m = montar('?trilha=ctfl');
  assert.strictEqual(PU.paginaCertificado(m.doc, m.w, m.ctx), 'indisponivel');
  m = montar('?trilha=xyz', { m1: 80, m2: 90 });
  assert.strictEqual(PU.paginaCertificado(m.doc, m.w, m.ctx), 'indisponivel');
  assert.strictEqual(PU.paginaCertificado(new Doc(), m.w, m.ctx), null);
});

test('certificado: nome, data fixa, aviso de não oficial e imprimir', () => {
  const m = montar('?trilha=ctfl', { m1: 80, m2: 90 });
  assert.strictEqual(PU.paginaCertificado(m.doc, m.w, m.ctx), 'certificado');
  assert.match(m.ponto.textContent, /Nome do aluno/);
  assert.match(m.ponto.textContent, /Concluído em 15\/12\/2026/);
  assert.match(m.ponto.textContent, /Não é a certificação oficial/);
  const c = m.ponto.achar((n) => n.tag === 'input')[0];
  c.value = 'Rômulo Penha'; botao(m, 'Salvar nome').disparar('click');
  assert.match(m.ponto.porClasse('certificado-nome')[0].textContent, /Rômulo Penha/);
  c.value = ''; botao(m, 'Salvar nome').disparar('click');
  assert.match(m.ponto.porClasse('certificado-nome')[0].textContent, /Nome do aluno/);
  botao(m, 'Imprimir').disparar('click');
  assert.strictEqual(m.impresso(), 1);
  assert.strictEqual(PU.dataBr(new Date(2026, 0, 5).getTime()), '05/01/2026');
});
