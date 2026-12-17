// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm13', 240);

  b.unica('oque', 'Mitigação', 'd', 'FL-5.2.3', 'K2',
    'Qual é uma ação de mitigação para um risco de produto alto?',
    'Aplicar mais testes ou técnicas mais rigorosas na área de maior risco ajuda a reduzir o risco. Também se pode envolver testadores mais experientes.',
    [['Testar com mais profundidade a área de maior risco', 'É uma mitigação.'],
      ['Ignorar a área', 'Não mitiga.'],
      ['Remover os testes dessa área', 'Piora.'],
      ['Esperar um incidente', 'Não mitiga.']]);
  b.unica('oque', 'Nível de risco', 'd', 'FL-5.2.2', 'K2',
    'Quais fatores se combinam para obter o nível de um risco de produto?',
    'Combinando a probabilidade de ocorrência com o impacto. Quanto maior a combinação, maior a prioridade de teste.',
    [['Pela combinação de probabilidade e impacto', 'É a base.'],
      ['Pela opinião do gerente apenas', 'Não é base.'],
      ['Pelo número de testadores', 'Não é base.'],
      ['Pelo tamanho do documento', 'Não é base.']]);
  b.unica('oque', 'Riscos de projeto', 'd', 'FL-5.2.1', 'K1',
    'Qual é um risco de projeto relacionado a pessoas?',
    'A falta de competências na equipe ou a indisponibilidade de profissionais é risco de projeto. Isso afeta prazos e qualidade.',
    [['Falta de competências da equipe de teste', 'Risco de projeto.'],
      ['Cálculo incorreto no sistema', 'É risco de produto.'],
      ['Falha ao salvar dados', 'É risco de produto.'],
      ['Tela com erro de layout', 'É risco de produto.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM13 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
