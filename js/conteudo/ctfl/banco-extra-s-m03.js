// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm03', 240);

  b.unica('oque', 'Boas práticas de teste', 'd', 'FL-2.1.2', 'K2',
    'Qual é uma boa prática de teste independente do modelo de ciclo de vida?',
    'Para cada atividade de desenvolvimento deve existir uma atividade de teste correspondente, e os testes devem ser planejados cedo. Isso mantém a qualidade ao longo de todo o ciclo.',
    [['Ter uma atividade de teste correspondente a cada atividade de desenvolvimento', 'É boa prática geral.'],
      ['Testar somente no final do projeto', 'Posterga.'],
      ['Evitar a revisão de requisitos', 'Não é boa prática.'],
      ['Escrever testes só depois do lançamento', 'Tarde demais.']]);
  b.unica('oque', 'BDD', 'd', 'FL-2.1.3', 'K2',
    'Qual formato é típico do desenvolvimento orientado a comportamento (BDD)?',
    'O BDD descreve o comportamento esperado em linguagem natural, com cenários no formato Dado, Quando e Então. Esses cenários servem de base para testes automatizados.',
    [['Cenários em linguagem natural no formato Dado, Quando e Então', 'É o formato típico.'],
      ['Código-fonte sem qualquer descrição', 'Não é BDD.'],
      ['Tabelas de defeitos antigos', 'Não é BDD.'],
      ['Planilhas de custo', 'Não é BDD.']]);
  b.unica('oque', 'Retrospectivas', 'd', 'FL-2.1.6', 'K1',
    'Qual é o propósito de uma retrospectiva?',
    'A retrospectiva reúne a equipe, ao fim de uma iteração, para discutir o que funcionou e o que melhorar. O resultado alimenta a melhoria contínua do processo.',
    [['Discutir o que melhorar no processo e no produto', 'Melhoria contínua.'],
      ['Apresentar o plano financeiro', 'Não é o propósito.'],
      ['Demitir o membro menos produtivo', 'Não é o propósito.'],
      ['Substituir os testes de regressão', 'Não é o propósito.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
