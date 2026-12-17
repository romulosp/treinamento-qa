// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm08', 220);

  b.unica('oque', 'Tabela de decisão', 'd', 'FL-4.2.3', 'K2',
    'O que representam condições e ações em uma tabela de decisão?',
    'Condições são as entradas ou causas e ações são os resultados esperados. Cada coluna combina valores de condições com as ações resultantes.',
    [['Condições são as causas; ações são os efeitos esperados', 'Definição da técnica.'],
      ['Condições são os estados; ações, os eventos', 'Isso descreve diagramas de estado.'],
      ['Condições são os casos; ações, os dados', 'Inverte os conceitos.'],
      ['Condições são as ferramentas; ações, os defeitos', 'Sem relação.']]);
  b.unica('oque', 'Estados', 'd', 'FL-4.2.4', 'K2',
    'O que é uma transição inválida em um modelo de estados?',
    'É um evento que não deveria causar mudança a partir do estado atual. Testá-la verifica se o sistema reage corretamente ao inesperado.',
    [['Evento sem transição definida para o estado atual', 'É o par estado e evento não previsto.'],
      ['A transição inicial do modelo', 'É uma transição válida.'],
      ['Qualquer transição que falhou no teste', 'Falha é resultado, não tipo de transição.'],
      ['A transição que leva ao estado final', 'Pode ser válida.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM08 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
