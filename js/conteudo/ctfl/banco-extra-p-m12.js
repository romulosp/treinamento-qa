// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm12', 210);

  b.unica('oque', 'Prioridade', 'd', 'FL-5.1.5', 'K3',
    'Com pouco tempo, qual ordem de execução faz mais sentido?',
    'Priorizar por risco coloca primeiro o que mais pode causar dano, respeitando dependências. Assim o que sobra sem teste é o menos perigoso.',
    [['Primeiro o teste que cobre o risco mais alto', 'Reduz a exposição ao risco.'],
      ['Primeiro o mais curto', 'Rapidez não mede importância.'],
      ['Pela ordem alfabética do módulo', 'Critério sem relação com risco.'],
      ['O mais antigo na planilha', 'Idade do caso não indica risco.']]);
  b.unica('oque', 'Quadrantes', 'd', 'FL-5.1.7', 'K2',
    'Testes de componente automatizados que apoiam o time ficam em qual quadrante?',
    'Testes de componente e unitários são voltados à tecnologia e apoiam a equipe, o quadrante Q1. Eles guiam o desenvolvimento.',
    [['Q1', 'Tecnologia que apoia o time.'],
      ['Q2', 'Negócio que apoia o time.'],
      ['Q3', 'Negócio que critica o produto.'],
      ['Q4', 'Tecnologia que critica o produto.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM12 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
