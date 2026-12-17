// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm13', 250);

  b.unica('oque', 'Impacto e probabilidade', 'd', 'FL-5.2.2', 'K2',
    'Qual par de valores indica maior prioridade de teste?',
    'Maior probabilidade combinada a maior impacto gera maior nível de risco e prioridade. Por isso essas áreas recebem testes antes e com mais profundidade.',
    [['Probabilidade alta e impacto alto', 'Maior risco.'],
      ['Probabilidade baixa e impacto baixo', 'Menor risco.'],
      ['Probabilidade nula', 'Sem risco.'],
      ['Impacto nulo', 'Sem risco.']]);
  b.unica('oque', 'Resposta ao risco', 'd', 'FL-5.2.3', 'K2',
    'Qual é uma resposta possível a um risco de produto?',
    'Pode-se mitigar, transferir, aceitar ou evitar o risco; o teste é uma forma de mitigação. Testar mais a fundo as áreas arriscadas reduz a chance de falhas.',
    [['Mitigar com testes mais profundos', 'Resposta válida.'],
      ['Fingir que não existe', 'Não é resposta.'],
      ['Esperar o cliente reclamar', 'Não é resposta.'],
      ['Remover todos os testes', 'Piora.']]);
  b.unica('oque', 'Exemplos de risco', 'd', 'FL-5.2.1', 'K2',
    'Qual item é um risco de projeto?',
    'Falta de recursos ou prazos irreais afetam o projeto, não diretamente a qualidade do software. Por isso são tratados no gerenciamento do projeto.',
    [['Prazos irreais definidos pelo cliente', 'Risco de projeto.'],
      ['Falha na regra de negócio', 'Risco de produto.'],
      ['Dados corrompidos', 'Risco de produto.'],
      ['Tela com erro', 'Risco de produto.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM13 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
