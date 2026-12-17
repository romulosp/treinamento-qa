// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm11', 250);

  b.unica('oque', 'Objetivo do planejamento', 'd', 'FL-5.1.1', 'K2',
    'Qual é o propósito do planejamento do teste?',
    'Define objetivos, abordagem e recursos para alcançar a qualidade desejada, e se ajusta com base em feedback. O plano é um guia vivo.',
    [['Definir objetivos, abordagem e recursos do teste', 'Propósito.'],
      ['Eliminar riscos por completo', 'Não elimina.'],
      ['Substituir execução', 'Não substitui.'],
      ['Evitar relatórios', 'Não evita.']]);
  b.unica('oque', 'Definição de pronto', 'd', 'FL-5.1.3', 'K2',
    'O que a definição de pronto estabelece em equipes ágeis?',
    'Os critérios que um item deve atender para ser considerado concluído, incluindo atividades de teste. Evita trabalho parcial.',
    [['Os critérios para considerar um item concluído', 'Definição.'],
      ['A data de lançamento', 'Não é isso.'],
      ['O orçamento da iteração', 'Não é isso.'],
      ['A lista de defeitos', 'Não é isso.']]);
  b.unica('oque', 'Entrada no ágil', 'd', 'FL-5.1.4', 'K2',
    'Qual é a definição de preparado em equipes ágeis?',
    'Os critérios que uma história deve atender para entrar em uma iteração, como estar compreendida e estimada. Já a definição de pronto trata da saída da iteração.',
    [['Critérios para uma história entrar na iteração', 'Definição de preparado.'],
      ['Critérios para entregar ao cliente', 'É pronto.'],
      ['Plano financeiro', 'Não é isso.'],
      ['Lista de riscos', 'Não é isso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM11 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
