// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm13', 230);

  b.unica('oque', 'Risco de projeto', 'd', 'FL-5.2.1', 'K2',
    'O atraso na entrega do ambiente de teste é exemplo de qual tipo de risco?',
    'Riscos de projeto se relacionam a gestão e controle do projeto, como atrasos e falta de recursos. Os de produto se relacionam à qualidade do software.',
    [['Risco de projeto', 'Afeta prazos e recursos.'],
      ['Risco de produto', 'Afeta o comportamento do software.'],
      ['Risco de segurança de dados apenas', 'Não descreve o atraso.'],
      ['Risco que não precisa ser tratado', 'Todo risco deve ser avaliado.']]);
  b.unica('oque', 'Risco de produto', 'd', 'FL-5.2.2', 'K2',
    'Qual é um exemplo de risco de produto?',
    'Um cálculo de juros incorreto ameaça a qualidade do software e pode causar prejuízo a usuários. Riscos de produto orientam o foco do teste.',
    [['Cálculo de juros incorreto no sistema', 'É uma ameaça à qualidade do produto.'],
      ['Falta de pessoas na equipe de teste', 'Risco de projeto.'],
      ['Mudança no cronograma do cliente', 'Risco de projeto.'],
      ['Orçamento reduzido para licenças', 'Risco de projeto.']]);
  b.unica('oque', 'Análise de risco', 'd', 'FL-5.2.3', 'K2',
    'Que atividades compõem a análise de riscos de produto?',
    'Ela inclui identificar riscos e avaliá-los, considerando probabilidade e impacto. O resultado orienta a priorização do teste.',
    [['Identificação e avaliação dos riscos', 'São as duas etapas.'],
      ['Somente execução de testes', 'Não é análise.'],
      ['Somente correção de defeitos', 'Não é análise.'],
      ['Apenas aprovar o orçamento', 'Não é análise.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM13 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
