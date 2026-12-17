// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm06', 220);

  b.unica('oque', 'Atividades', 'd', 'FL-3.2.2', 'K2',
    'O que se define na atividade de planejamento da revisão?',
    'Define-se escopo, objetivo, tipo de revisão, papéis, critérios e cronograma. A leitura individual e a reunião vêm depois.',
    [['Escopo, tipo de revisão, papéis e cronograma', 'É o conteúdo do planejamento.'],
      ['As anomalias de cada revisor', 'Surgem na revisão individual.'],
      ['As decisões tomadas na reunião', 'Vêm na comunicação e análise.'],
      ['As correções feitas pelo autor', 'Vêm na correção e relato.']]);
  b.unica('oque', 'Fatores de sucesso', 'd', 'FL-3.2.5', 'K1',
    'Qual fator mais prejudica uma revisão?',
    'Ambiente de crítica pessoal e falta de objetivos tornam a revisão improdutiva. Foco no produto e participantes preparados ajudam.',
    [['Usar a revisão para criticar a pessoa que escreveu o produto', 'Destrói a colaboração.'],
      ['Ter objetivos claros', 'É fator de sucesso.'],
      ['Escolher revisores preparados', 'Favorece a revisão.'],
      ['Limitar o tamanho do material por sessão', 'Evita fadiga.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
