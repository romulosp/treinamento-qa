// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm15', 220);

  b.unica('oque', 'Ferramentas', 'd', 'FL-6.1.1', 'K2',
    'Qual ferramenta apoia a rastreabilidade entre requisitos, casos e defeitos?',
    'Ferramentas de gestão de teste organizam o testware e mantêm os vínculos entre artefatos. Isso apoia relatórios e análise de impacto.',
    [['Ferramenta de gestão de teste', 'Mantém rastreabilidade.'],
      ['Ferramenta de análise estática', 'Examina código.'],
      ['Ferramenta de teste de carga', 'Simula volume.'],
      ['Ferramenta de preparação de dados', 'Gera massas de dados.']]);
  b.unica('oque', 'Riscos da automação', 'd', 'FL-6.2.1', 'K2',
    'Qual é um risco comum ao introduzir automação de testes?',
    'Subestimar o tempo, o custo e o esforço de manter os scripts leva a frustração. Expectativas irreais sobre a ferramenta pioram o quadro.',
    [['Subestimar o esforço inicial e de manutenção', 'Risco típico.'],
      ['Reduzir o trabalho repetitivo', 'É benefício.'],
      ['Aumentar a consistência', 'É benefício.'],
      ['Ganhar feedback mais rápido', 'É benefício.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM15 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
