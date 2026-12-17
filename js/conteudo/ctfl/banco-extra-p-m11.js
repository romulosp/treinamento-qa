// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm11', 210);

  b.unica('oque', 'Critérios de saída', 'd', 'FL-5.1.3', 'K2',
    'Qual item é um critério de saída típico do teste?',
    'Critérios de saída definem quando o teste pode terminar, como cobertura acordada e riscos residuais aceitáveis. Pré-condições de início são critérios de entrada.',
    [['Cobertura acordada atingida e risco residual aceitável', 'Indica que se pode encerrar.'],
      ['A build estar implantada no ambiente', 'É critério de entrada.'],
      ['Os casos de teste terem sido escritos', 'É pré-condição, de entrada.'],
      ['A equipe ter recebido treinamento', 'É pré-condição de início.']]);
  b.unica('oque', 'Extrapolação', 'd', 'FL-5.1.4', 'K2',
    'Em que se baseia a estimativa por extrapolação?',
    'Ela usa medições colhidas no próprio projeto e projeta o esforço restante. Quanto mais observações, melhor a projeção.',
    [['Em medições do projeto em andamento projetadas para o restante', 'Usa dados reais do projeto.'],
      ['Em proporções históricas de outros projetos', 'Isso é estimativa por razões.'],
      ['No consenso de especialistas', 'Isso é estimativa baseada em especialistas.'],
      ['Em sortear valores', 'Não é técnica reconhecida.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM11 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
