// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm09', 230);

  b.unica('oque', 'Cobertura de instruções', 'd', 'FL-4.3.1', 'K3',
    'Um trecho tem 10 instruções executáveis e os testes executaram 8. Qual é a cobertura de instruções?',
    'A cobertura é a razão entre as instruções executadas e o total, ou seja, 8 de 10. Resulta em 80%.',
    [['80%', '8 dividido por 10.'],
      ['8%', 'Erro de escala.'],
      ['20%', 'Seria a parcela não coberta.'],
      ['100%', 'Nem todas foram executadas.']]);
  b.unica('oque', 'Instruções x decisões', 'd', 'FL-4.3.2', 'K2',
    'Qual relação existe entre cobertura de decisões e de instruções?',
    'Alcançar 100% de cobertura de decisões garante 100% de cobertura de instruções, mas o inverso não vale. Por isso a cobertura de decisões é considerada mais forte.',
    [['100% de decisões implica 100% de instruções', 'Decisões é mais forte.'],
      ['100% de instruções implica 100% de decisões', 'É o inverso e está errado.'],
      ['As duas são sempre equivalentes', 'Não são equivalentes.'],
      ['Nenhuma relação existe', 'Existe uma relação de força.']]);
  b.unica('oque', 'Valor da caixa-branca', 'd', 'FL-4.3.3', 'K2',
    'Qual vantagem as técnicas de caixa-branca trazem?',
    'Elas consideram a implementação inteira e permitem detectar defeitos mesmo quando a especificação é vaga ou incompleta. Também medem objetivamente o que já foi exercitado.',
    [['Considerar a implementação inteira, mesmo com especificação vaga', 'Observa a estrutura real.'],
      ['Dispensar o conhecimento do código', 'Exigem conhecer o código.'],
      ['Substituir o teste funcional', 'Complementam.'],
      ['Garantir ausência de defeitos', 'Nenhuma técnica garante.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
