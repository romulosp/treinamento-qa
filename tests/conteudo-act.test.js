'use strict';
const test = require('node:test');
const assert = require('node:assert');
const Cat = require('../js/trilhas/catalogo');
const M = require('../js/trilhas/modelo');
const Est = require('../js/trilhas/estado');
const Co = require('../js/avaliacao/correcao');
const Q = require('../js/avaliacao/questao');
const F = require('./fixtures');

const IDS = Array.from({ length: 6 }, (_, i) => 't' + String(i).padStart(2, '0'));
const trilha = Cat.TRILHAS.filter((t) => t.id === 'act')[0];
require('../js/conteudo/act/estrutura');
const aulas = IDS.map((m) => require('../js/conteudo/act/aula-' + m));
const bancos = IDS.map((m) => require('../js/conteudo/act/banco-' + m));

const OBJETIVOS = {
  t01: ['1.1.1', '1.1.2', '1.1.3', '1.2.1', '1.2.2', '1.2.3'],
  t02: ['2.1.1', '2.2.1', '2.2.2', '2.3.1', '2.3.2'],
  t03: ['3.1.1', '3.2.1', '3.3.1', '3.3.2'],
  t04: ['4.1.1', '4.1.2', '4.2.1', '4.2.2', '4.3.1', '4.3.2', '4.4.1'],
  t05: ['5.1.1', '5.2.1', '5.2.2', '5.2.3', '5.3.1']
};

test('os seis níveis do CTFL-AcT existem e os módulos entram nos níveis certos', () => {
  assert.deepStrictEqual(trilha.niveis.map((n) => n.id), [0, 1, 2, 3, 4, 5]);
  assert.deepStrictEqual(trilha.niveis.map((n) => n.modulos.map((m) => m.id)), [['t00'], ['t01'], ['t02'], ['t03'], ['t04'], ['t05']]);
  assert.strictEqual(M.validarTrilha(trilha).ok, true, M.validarTrilha(trilha).problemas.join('\n'));
});

test('todas as aulas passam no molde e têm roteiro de animação', () => {
  aulas.forEach((a) => {
    assert.strictEqual(a.resultado.ok, true, a.modulo.id + ': ' + a.resultado.problemas.join('; '));
    assert.ok(a.modulo.roteiro.length > 40, a.modulo.id);
  });
});

test('cada banco tem 15 questões válidas, com 2 fáceis, 3 médias e 10 difíceis', () => {
  bancos.forEach((b, i) => {
    assert.strictEqual(b.resultado.ok, true, IDS[i] + ': ' + b.resultado.problemas.join('; '));
    assert.strictEqual(b.banco.length, 15);
    const cont = (k, v) => b.banco.filter((q) => q[k] === v).length;
    assert.deepStrictEqual(['facil', 'media', 'dificil'].map((d) => cont('dificuldade', d)), [2, 3, 10]);
    const f = {}; b.banco.forEach((q) => { f[q.formato] = (f[q.formato] || 0) + 1; });
    assert.deepStrictEqual(f, { unica: 5, cenario: 2, vf: 1, multi: 2, ordenar: 1, associar: 1, lacunas: 1, numerica: 1, curta: 1 });
  });
});

test('todos os objetivos de aprendizagem têm ao menos uma questão', () => {
  Object.keys(OBJETIVOS).forEach((m) => {
    const b = bancos[IDS.indexOf(m)].banco;
    OBJETIVOS[m].forEach((lo) => {
      assert.ok(b.some((q) => q.objetivo === 'AcT-' + lo), m + ' sem questão para AcT-' + lo);
    });
  });
});

test('o gabarito de cada questão acerta e uma resposta em branco erra', () => {
  bancos.forEach((b) => b.banco.forEach((q) => {
    assert.strictEqual(Co.corrigir(q, F.gabarito(q)).certo, true, q.id);
    assert.strictEqual(Co.corrigir(q, undefined).certo, false, q.id);
  }));
});

test('sem enunciados repetidos e com cada alternativa explicada', () => {
  bancos.forEach((b) => { const vistos = {}; b.banco.forEach((q) => {
    assert.ok(!vistos[q.enunciado], 'enunciado repetido: ' + q.id);
    vistos[q.enunciado] = true;
    assert.strictEqual(Q.validarQuestao(q).ok, true, q.id);
    assert.ok(/^(AcT-\d+\.\d+\.\d+)$/.test(q.objetivo));
  }); });
});

test('a trilha não conclui com módulos a menos que o previsto', () => {
  const notas = { act: {} };
  IDS.forEach((m) => { notas.act[m] = 100; });
  assert.strictEqual(trilha.previstos, 6);
  assert.strictEqual(Est.calcular([trilha], notas)[0].estado, 'concluido');
  delete notas.act.t05;
  assert.strictEqual(Est.calcular([trilha], notas)[0].estado, 'liberado');
  assert.strictEqual(Est.calcular(Cat.TRILHAS, notas)[2].estado, 'bloqueado');
});

test('estrutura aplicada duas vezes não duplica os níveis', () => {
  const antes = trilha.niveis.length;
  delete require.cache[require.resolve('../js/conteudo/act/estrutura')];
  require('../js/conteudo/act/estrutura');
  assert.strictEqual(trilha.niveis.length, antes);
});
