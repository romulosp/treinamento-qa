// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm02', 210);

  b.unica('oque', 'Monitoramento', 'd', 'FL-1.4.1', 'K2',
    'No meio da execução, defeitos demais atrasam o cronograma e a gestora decide reduzir o escopo do ciclo. Que atividade do processo ela exerce?',
    'Monitoramento e controle compara o progresso real com o plano e toma ações corretivas. Reduzir o escopo diante do atraso é uma dessas ações.',
    [['Monitoramento e controle', 'Compara plano e realidade e age sobre o desvio.'],
      ['Análise de teste', 'Deriva condições da base de teste, sem tratar de desvios.'],
      ['Implementação de teste', 'Prepara suítes e ambiente antes de executar.'],
      ['Conclusão de teste', 'Encerra o ciclo e consolida lições.']]);
  b.unica('oque', 'Base de teste', 'd', 'FL-1.4.4', 'K1',
    'O que é a base de teste?',
    'A base de teste reúne os artefatos dos quais se derivam condições e casos, como requisitos, histórias e modelos. Ela é o ponto de partida da análise.',
    [['Os artefatos usados para derivar condições e casos de teste', 'É a definição.'],
      ['O ambiente onde os testes rodam', 'Isso é o ambiente de teste.'],
      ['O resultado dos testes executados', 'Isso é resultado, não base.'],
      ['A ferramenta que automatiza os casos', 'Ferramenta não é base de teste.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
