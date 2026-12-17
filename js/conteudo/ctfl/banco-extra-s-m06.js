// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm06', 240);

  b.unica('oque', 'Fatores de sucesso', 'd', 'FL-3.2.3', 'K2',
    'Qual fator contribui para o sucesso de uma revisão?',
    'Objetivos claros e participantes adequados, além de um clima de confiança, favorecem bons resultados. Críticas ao autor, por outro lado, prejudicam o processo.',
    [['Objetivos claros e foco no produto, não no autor', 'Fator de sucesso.'],
      ['Críticas pessoais ao autor', 'Prejudicam a revisão.'],
      ['Revisões sem preparo', 'Reduzem eficácia.'],
      ['Revisar tudo sem limite de tempo', 'Pouco eficaz.']]);
  b.unica('oque', 'Análise individual', 'd', 'FL-3.2.2', 'K2',
    'O que ocorre na atividade de revisão individual?',
    'Cada revisor examina o produto sozinho e anota anomalias, perguntas e recomendações. Em seguida, os achados são comunicados e discutidos.',
    [['Cada revisor examina o produto e anota anomalias', 'É o que ocorre.'],
      ['O autor corrige todos os defeitos sem ler', 'Não ocorre.'],
      ['O produto é distribuído pela primeira vez', 'É a atividade de início.'],
      ['A equipe encerra o projeto', 'Não ocorre.']]);
  b.unica('oque', 'Walkthrough', 'd', 'FL-3.2.5', 'K1',
    'Quem normalmente conduz uma revisão do tipo passo a passo (walkthrough)?',
    'O autor guia os participantes pelo produto, e o objetivo costuma ser esclarecer e obter feedback. Ela pode ser formal ou informal.',
    [['O autor', 'Conduz a apresentação.'],
      ['Um fornecedor externo', 'Não é o padrão.'],
      ['O cliente final sozinho', 'Não é o padrão.'],
      ['Uma ferramenta automática', 'Não é o padrão.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
