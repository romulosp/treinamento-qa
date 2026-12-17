// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm14', 220);

  b.unica('oque', 'Relatório de conclusão', 'd', 'FL-5.3.2', 'K2',
    'O que o relatório de conclusão de teste normalmente resume?',
    'Resume as atividades, os resultados, a avaliação da qualidade e as lições aprendidas. Serve de base para decisões e melhorias futuras.',
    [['Atividades, resultados, qualidade avaliada e lições aprendidas', 'É o seu propósito.'],
      ['Somente o cronograma do próximo ciclo', 'Isso é planejamento.'],
      ['O código-fonte testado', 'Não faz parte do relatório.'],
      ['Os requisitos novos do cliente', 'Pertencem à análise de requisitos.']]);
  b.unica('oque', 'Defeito', 'd', 'FL-5.5.1', 'K3',
    'Qual informação torna um relatório de defeito mais útil ao desenvolvedor?',
    'Passos para reproduzir, resultado esperado e obtido, e versão e ambiente permitem entender e corrigir. Relatos vagos fazem o desenvolvedor perder tempo.',
    [['Passos para reproduzir e resultado esperado versus obtido', 'Torna o defeito reproduzível.'],
      ['Uma opinião sobre quem errou', 'Culpa não ajuda a corrigir.'],
      ['Somente o título curto', 'Pouca informação.'],
      ['A prioridade de marketing da empresa', 'Não ajuda a reproduzir.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM14 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
