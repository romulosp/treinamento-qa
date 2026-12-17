// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm09', 220);

  b.unica('oque', 'Decisões', 'd', 'FL-4.3.2', 'K3',
    'Um se sem senão foi exercitado só com a condição verdadeira. A cobertura de decisões é completa?',
    'Cobertura de decisões exige exercitar verdadeiro e falso. Só o ramo verdadeiro dá 50 por cento dessa decisão, mesmo com 100 por cento das instruções.',
    [['Não, falta o resultado falso', 'Metade dos resultados foi exercitada.'],
      ['Sim, pois todas as instruções rodaram', 'Cobertura de instruções não cobre decisões.'],
      ['Sim, pois só há uma decisão', 'Há dois resultados possíveis.'],
      ['Depende do número de testadores', 'Sem relação.']]);
  b.unica('oque', 'Caixa-branca', 'd', 'FL-4.3.3', 'K2',
    'Qual afirmação sobre 100% de cobertura de instruções é correta?',
    'Alcançar 100% mostra que cada instrução foi executada, mas não prova ausência de defeitos nem testa todos os ramos. É uma medida de minúcia, não de qualidade final.',
    [['Não garante que todas as decisões foram testadas nem que não há defeitos', 'Cobertura é indicador, não garantia.'],
      ['Garante a ausência de defeitos', 'Nenhuma cobertura garante.'],
      ['Equivale a cobrir todos os caminhos', 'Caminhos são bem mais.'],
      ['Dispensa testes caixa-preta', 'As técnicas se complementam.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
