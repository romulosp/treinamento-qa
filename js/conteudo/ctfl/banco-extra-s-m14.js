// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm14', 240);

  b.unica('oque', 'Relatório de progresso', 'd', 'FL-5.3.2', 'K2',
    'O que o relatório de progresso do teste comunica?',
    'Informa o andamento em relação ao plano, impedimentos e riscos, além de métricas. Ajuda as partes interessadas a decidir.',
    [['O andamento em relação ao plano, impedimentos e riscos', 'É o conteúdo típico.'],
      ['Somente a lista de funcionários', 'Não é isso.'],
      ['Os preços de licenças', 'Não é isso.'],
      ['O código-fonte', 'Não é isso.']]);
  b.unica('oque', 'Ciclo do defeito', 'd', 'FL-5.5.1', 'K2',
    'Qual dado agrega valor a um relatório de defeito?',
    'Passos para reproduzir, resultado esperado e obtido, ambiente e severidade. Isso permite que o desenvolvedor reproduza e corrija.',
    [['Passos para reproduzir e resultados esperado e obtido', 'Facilitam a correção.'],
      ['Apenas a palavra erro', 'Pouco útil.'],
      ['Opinião sobre o autor', 'Não é útil.'],
      ['Nenhum detalhe', 'Pouco útil.']]);
  b.unica('oque', 'Itens de configuração', 'd', 'FL-5.4.1', 'K2',
    'Por que versionar o testware e o software juntos ajuda?',
    'Permite reproduzir o teste na versão exata em que um defeito apareceu. Assim, resultados podem ser comparados com precisão.',
    [['Permite reproduzir o teste na versão em que o defeito apareceu', 'Rastreabilidade de versões.'],
      ['Reduz o número de defeitos automaticamente', 'Não faz isso.'],
      ['Dispensa relatórios', 'Não dispensa.'],
      ['Elimina a automação', 'Não elimina.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM14 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
