// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm01', 220);

  b.unica('oque', 'Teste e qualidade', 'd', 'FL-1.2.1', 'K2',
    'Qual contribuição do teste ajuda a sustentar a confiança em um produto?',
    'O teste fornece informações sobre defeitos, riscos e cobertura que apoiam decisões. Essa evidência é o que aumenta a confiança, e não a promessa de perfeição.',
    [['Dar evidência objetiva sobre defeitos, riscos e cobertura', 'Evidência embasa a confiança.'],
      ['Garantir que nenhum defeito exista', 'Nenhum teste garante isso.'],
      ['Aprovar o produto sem executar nada', 'Sem execução ou revisão não há evidência.'],
      ['Esconder falhas para manter o cronograma', 'Ocultar falhas elimina a utilidade do teste.']]);
  b.unica('oque', 'Princípios', 'd', 'FL-1.3.1', 'K2',
    'Um módulo concentra a maioria dos defeitos das últimas versões. Qual decisão se apoia no princípio do agrupamento?',
    'Defeitos tendem a se agrupar em poucos módulos, e o histórico ajuda a prever onde. Concentrar esforço onde há mais defeitos é a decisão coerente.',
    [['Dar mais atenção de teste a esse módulo', 'Segue o princípio do agrupamento.'],
      ['Reduzir os testes nesse módulo, pois já foi muito testado', 'Ignora a concentração.'],
      ['Testar todos os módulos exatamente igual', 'Desperdiça esforço.'],
      ['Eliminar a análise histórica de defeitos', 'Perde a informação que orienta a decisão.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
