// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm13', 210);

  b.unica('oque', 'Tipos de risco', 'd', 'FL-5.2.2', 'K2',
    'O fornecedor pode atrasar o ambiente de teste. Que risco é esse?',
    'É risco de projeto, pois ameaça a capacidade de executar o plano. Riscos de produto afetam a qualidade do que é entregue.',
    [['Risco de projeto', 'Afeta prazo e execução.'],
      ['Risco de produto', 'Diz respeito ao comportamento do produto.'],
      ['Nenhum risco', 'Dependências externas são riscos reais.'],
      ['Risco regulatório', 'Não há exigência legal envolvida.']]);
  b.unica('oque', 'Resposta ao risco', 'd', 'FL-5.2.3', 'K2',
    'Um risco de produto alto foi identificado. Como o teste deve responder?',
    'O nível de risco guia o esforço, a profundidade e a ordem do teste. Riscos altos recebem mais atenção e mais cedo.',
    [['Testes mais profundos e antecipados nessa área', 'O esforço acompanha o risco.'],
      ['Testar tudo com a mesma profundidade', 'Ignora a diferença de risco.'],
      ['Adiar essa área para o fim', 'Descobriria tarde o que é mais perigoso.'],
      ['Remover essa área do escopo', 'Não elimina o risco.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM13 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
