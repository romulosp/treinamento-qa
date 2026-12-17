// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm06', 250);

  b.unica('oque', 'Papel do moderador', 'd', 'FL-3.2.4', 'K1',
    'Qual é a responsabilidade do moderador (facilitador) em uma revisão?',
    'Garante que a reunião corra bem, administra o tempo e mantém o foco no produto. Também medeia conflitos.',
    [['Conduzir a reunião e garantir seu bom andamento', 'Papel do facilitador.'],
      ['Escrever o produto revisado', 'É o autor.'],
      ['Registrar as anomalias', 'É o escriba.'],
      ['Alocar o orçamento', 'É o gerente.']]);
  b.unica('oque', 'Correção e relatório', 'd', 'FL-3.2.2', 'K2',
    'O que ocorre na atividade de correção e relato da revisão?',
    'Os defeitos encontrados são registrados, corrigidos e acompanhados, e métricas são coletadas. Os critérios de saída são verificados.',
    [['Defeitos são registrados, corrigidos e acompanhados', 'É o que ocorre.'],
      ['O produto é distribuído pela primeira vez', 'É o início.'],
      ['Cada revisor lê sozinho', 'É a análise individual.'],
      ['A equipe define o orçamento', 'Não ocorre.']]);
  b.unica('oque', 'Revisão técnica', 'd', 'FL-3.2.5', 'K1',
    'Qual é o foco típico de uma revisão técnica?',
    'Avaliar o produto por pares técnicos, buscando consenso e identificando defeitos. Costuma envolver especialistas.',
    [['Pares técnicos buscam consenso e defeitos', 'Foco da revisão técnica.'],
      ['Apenas decorar o ambiente', 'Não é isso.'],
      ['Cumprir burocracia do cliente', 'Não é isso.'],
      ['Apresentar o produto ao mercado', 'Não é isso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
