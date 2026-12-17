// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm07', 250);

  b.unica('oque', 'Partições válidas e inválidas', 'd', 'FL-4.2.1', 'K3',
    'Um campo aceita um CEP de 8 dígitos. Qual teste cobre uma partição inválida?',
    'Valores com quantidade de dígitos diferente de oito formam partições inválidas, como sete dígitos. Cada partição inválida requer um teste próprio.',
    [['Um CEP com sete dígitos', 'É partição inválida.'],
      ['Um CEP com oito dígitos', 'É válido.'],
      ['Outro CEP de oito dígitos', 'Mesma partição válida.'],
      ['Nenhum teste é necessário', 'Inválidas devem ser testadas.']]);
  b.unica('oque', 'Limite superior', 'd', 'FL-4.2.2', 'K3',
    'Faixa válida de 0 a 100. Quais valores testam o limite superior pelo método de dois valores?',
    'Testa-se o limite e o valor vizinho fora da faixa. Para 100, são 100 e 101.',
    [['100 e 101', 'Limite e vizinho.'],
      ['99 e 100', 'Ambos válidos.'],
      ['0 e 1', 'É o inferior.'],
      ['50 e 51', 'Não são limites.']]);
  b.unica('oque', 'Escolha de técnica', 'd', 'FL-4.1.1', 'K2',
    'Qual fator ajuda a escolher uma técnica de teste?',
    'O tipo de componente, o risco e a documentação disponível influenciam a escolha. Não existe técnica melhor em todos os casos.',
    [['O risco e a documentação disponível', 'Influenciam a escolha.'],
      ['A cor do monitor', 'Irrelevante.'],
      ['O número de cafés', 'Irrelevante.'],
      ['O sobrenome do gerente', 'Irrelevante.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
