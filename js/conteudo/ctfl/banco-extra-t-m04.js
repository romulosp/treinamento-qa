// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm04', 250);

  b.unica('oque', 'Teste de integração', 'd', 'FL-2.2.1', 'K2',
    'Qual é o foco do teste de integração de componentes?',
    'Verifica as interfaces e as interações entre componentes. Defeitos típicos são dados trocados incorretamente.',
    [['As interfaces e interações entre componentes', 'É o foco.'],
      ['A lógica interna de uma função isolada', 'Seria teste de componente.'],
      ['A satisfação do usuário final', 'Seria aceite.'],
      ['O desempenho em produção', 'Seria teste não funcional.']]);
  b.unica('oque', 'Teste de sistema', 'd', 'FL-2.2.1', 'K2',
    'O que o teste de sistema avalia?',
    'Avalia o comportamento do sistema como um todo, incluindo requisitos funcionais e não funcionais, em ambiente próximo ao real. O foco é a ponta a ponta.',
    [['O comportamento do sistema completo, de ponta a ponta', 'É o escopo.'],
      ['Apenas uma função isolada', 'Seria componente.'],
      ['Somente a documentação', 'Não é isso.'],
      ['Apenas o código', 'Não é isso.']]);
  b.unica('oque', 'Teste de regressão', 'd', 'FL-2.2.2', 'K2',
    'Quando o teste de regressão é indicado?',
    'Após mudanças no software, para verificar que a alteração não causou efeitos colaterais em áreas já funcionais. É forte candidato à automação.',
    [['Após mudanças, para detectar efeitos colaterais', 'Objetivo da regressão.'],
      ['Apenas antes do primeiro código', 'Não faz sentido.'],
      ['Somente no fim do projeto', 'Seria tarde.'],
      ['Nunca, se há revisão de código', 'Revisão não substitui.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
