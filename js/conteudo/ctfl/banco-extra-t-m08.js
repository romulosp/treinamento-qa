// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm08', 250);

  b.unica('oque', 'Regras da tabela', 'd', 'FL-4.2.3', 'K3',
    'Uma tabela tem duas condições booleanas. Quantas regras há sem colapsar?',
    'Com duas condições binárias existem 2 elevado a 2, ou seja, 4 combinações. Cada combinação vira uma coluna de regra a ser testada.',
    [['Quatro', '2 elevado a 2.'],
      ['Dois', 'É o número de condições.'],
      ['Seis', 'Erro.'],
      ['Oito', 'É para três condições.']]);
  b.unica('oque', 'Eventos e ações', 'd', 'FL-4.2.4', 'K2',
    'Em um modelo de estados, o que é um evento?',
    'É o acontecimento que dispara uma transição entre estados. A transição pode ter condições de guarda e ações associadas.',
    [['O acontecimento que dispara a transição', 'Definição.'],
      ['O estado final do sistema', 'Não é evento.'],
      ['O defeito encontrado', 'Não é evento.'],
      ['O testador responsável', 'Não é evento.']]);
  b.unica('oque', 'Uso da tabela', 'd', 'FL-4.2.3', 'K2',
    'Quando a tabela de decisão é especialmente útil?',
    'Quando o comportamento depende de combinações de condições e regras de negócio complexas. Ela torna as combinações explícitas.',
    [['Quando há combinações de condições nas regras de negócio', 'Uso típico.'],
      ['Quando há só uma condição', 'Menos útil.'],
      ['Para medir desempenho', 'Não se aplica.'],
      ['Para revisar código', 'Não se aplica.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM08 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
