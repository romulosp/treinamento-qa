// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm05', 250);

  b.unica('oque', 'Tipos de defeito detectados', 'd', 'FL-3.1.3', 'K2',
    'Qual defeito o teste dinâmico encontra mais facilmente que o estático?',
    'Problemas de desempenho e de interação com o ambiente aparecem durante a execução. O estático não os revela.',
    [['Problemas de desempenho durante a execução', 'Exige executar.'],
      ['Requisito ambíguo', 'O estático acha.'],
      ['Violação de padrão de código', 'O estático acha.'],
      ['Variável não utilizada', 'O estático acha.']]);
  b.unica('oque', 'Revisão de requisitos', 'd', 'FL-3.1.1', 'K1',
    'Qual é um benefício de revisar requisitos antes da codificação?',
    'A revisão pode revelar ambiguidades, omissões e inconsistências cedo, evitando que se tornem defeitos de código. Assim, o custo de correção é menor.',
    [['Encontrar ambiguidades e omissões antes de virarem código', 'Detecção precoce.'],
      ['Eliminar a necessidade de testar depois', 'Não elimina.'],
      ['Aumentar o custo do projeto sem ganhos', 'Reduz custos.'],
      ['Garantir requisitos sempre corretos', 'Não garante.']]);
  b.unica('oque', 'Frequência do feedback', 'd', 'FL-3.2.1', 'K2',
    'Por que obter feedback com frequência ao longo do desenvolvimento?',
    'Isso permite ajustar rumos com custo baixo, evitando construir algo errado por muito tempo. As partes interessadas validam a direção do produto.',
    [['Permite ajustar rumos cedo, com custo baixo', 'Evita retrabalho.'],
      ['Para aumentar burocracia', 'Não é objetivo.'],
      ['Para atrasar entregas', 'Não é objetivo.'],
      ['Para evitar contato com usuários', 'Não é objetivo.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
