// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm04', 220);

  b.unica('oque', 'Regressão', 'd', 'FL-2.2.3', 'K2',
    'Por que o teste de regressão é bom candidato à automação?',
    'A suíte é executada muitas vezes e cresce com o tempo, o que torna a repetição manual cara. Automatizar libera pessoas para tarefas que exigem julgamento.',
    [['Porque se repete muitas vezes e tende a crescer', 'O retorno vem da repetição.'],
      ['Porque é executado uma só vez', 'Se fosse única, não compensaria.'],
      ['Porque exige muita criatividade a cada rodada', 'Criatividade favorece testes exploratórios.'],
      ['Porque nunca encontra defeitos', 'Encontra, sim, efeitos colaterais.']]);
  b.unica('oque', 'Análise de impacto', 'd', 'FL-2.3.1', 'K2',
    'Qual é o objetivo da análise de impacto no teste de manutenção?',
    'Ela identifica as partes do sistema e os testes afetados por uma mudança. Assim se decide o que reexecutar, sem testar tudo nem testar de menos.',
    [['Identificar o que a mudança afeta e quais testes reexecutar', 'Define o escopo da regressão.'],
      ['Escolher a ferramenta de automação', 'Não é o foco.'],
      ['Estimar o salário da equipe', 'Sem relação.'],
      ['Substituir os testes por revisões', 'Não substitui.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
