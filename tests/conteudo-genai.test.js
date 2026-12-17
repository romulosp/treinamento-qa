'use strict';
const test = require('node:test');
const assert = require('node:assert');
const Cat = require('../js/trilhas/catalogo');
const M = require('../js/trilhas/modelo');
const Est = require('../js/trilhas/estado');
const Co = require('../js/avaliacao/correcao');
const Q = require('../js/avaliacao/questao');
const F = require('./fixtures');

const IDS = Array.from({ length: 11 }, (_, i) => 'g' + String(i).padStart(2, '0'));
const trilha = Cat.TRILHAS.filter((t) => t.id === 'genai')[0];
require('../js/conteudo/genai/estrutura');
const aulas = IDS.map((m) => require('../js/conteudo/genai/aula-' + m));
const bancos = IDS.map((m) => require('../js/conteudo/genai/banco-' + m));

const OBJETIVOS = {
  g01: ['1.1.1', '1.1.2', '1.1.3', '1.1.4'],
  g02: ['1.2.1', '1.2.2'],
  g03: ['2.1.1', '2.1.2', '2.1.3'],
  g04: ['2.2.1', '2.2.2'],
  g05: ['2.2.3', '2.2.4', '2.2.5'],
  g06: ['2.3.1', '2.3.2'],
  g07: ['3.1.1', '3.1.2', '3.1.3', '3.1.4'],
  g08: ['3.2.1', '3.2.2', '3.2.3', '3.3.1', '3.4.1'],
  g09: ['4.1.1', '4.1.2', '4.1.3', '4.2.1', '4.2.2'],
  g10: ['5.1.1', '5.1.2', '5.1.3', '5.1.4', '5.2.1', '5.2.2', '5.2.3']
};

test('os seis níveis do CT-GenAI existem e os módulos entram nos níveis certos', () => {
  assert.deepStrictEqual(trilha.niveis.map((n) => n.id), [0, 1, 2, 3, 4, 5]);
  assert.deepStrictEqual(trilha.niveis.map((n) => n.modulos.map((m) => m.id)), [['g00'], ['g01', 'g02'], ['g03', 'g04', 'g05', 'g06'], ['g07', 'g08'], ['g09'], ['g10']]);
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
      assert.ok(b.some((q) => q.objetivo === 'GenAI-' + lo), m + ' sem questão para FL-' + lo);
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
    assert.ok(/^(GenAI-\d+\.\d+\.\d+)$/.test(q.objetivo));
  }); });
});

test('a trilha não conclui com módulos a menos que o previsto', () => {
  const notas = { genai: {} };
  IDS.forEach((m) => { notas.genai[m] = 100; });
  assert.strictEqual(trilha.previstos, 11);
  assert.strictEqual(Est.calcular([trilha], notas)[0].estado, 'concluido');
  delete notas.genai.g10;
  assert.strictEqual(Est.calcular([trilha], notas)[0].estado, 'liberado');
  assert.strictEqual(Est.calcular(Cat.TRILHAS, notas)[3].estado, 'bloqueado');
});

test('estrutura aplicada duas vezes não duplica os níveis', () => {
  const antes = trilha.niveis.length;
  delete require.cache[require.resolve('../js/conteudo/genai/estrutura')];
  require('../js/conteudo/genai/estrutura');
  assert.strictEqual(trilha.niveis.length, antes);
});
