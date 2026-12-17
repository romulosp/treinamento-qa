// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm05', 240);

  b.unica('oque', 'Análise estática', 'd', 'FL-3.1.1', 'K1',
    'Que tipo de problema a análise estática por ferramenta costuma achar?',
    'Ferramentas de análise estática encontram, sem executar o código, problemas como variáveis não usadas, violações de padrão e vulnerabilidades. Isso complementa a revisão humana.',
    [['Violações de padrão e variáveis não usadas', 'Sem executar o código.'],
      ['Lentidão sob carga de milhares de usuários', 'Exige execução.'],
      ['Falha de rede em produção', 'Exige execução.'],
      ['Insatisfação do usuário final', 'Exige execução.']]);
  b.unica('oque', 'Feedback das partes interessadas', 'd', 'FL-3.2.1', 'K2',
    'Qual benefício do feedback antecipado das partes interessadas?',
    'Ele ajuda a identificar mal-entendidos nos requisitos cedo, reduzindo retrabalho. Assim o produto final se alinha melhor às necessidades.',
    [['Identificar mal-entendidos cedo e reduzir retrabalho', 'Melhora o alinhamento.'],
      ['Atrasar a entrega para esperar aprovação final', 'Não é benefício.'],
      ['Aumentar defeitos em produção', 'Efeito oposto.'],
      ['Evitar qualquer mudança', 'Mudanças ainda ocorrem.']]);
  b.unica('oque', 'Defeitos que o estático acha', 'd', 'FL-3.1.2', 'K2',
    'Qual defeito o teste estático é especialmente bom em encontrar?',
    'Requisitos ambíguos ou inconsistentes e código inalcançável são achados estáticos típicos. Isso ocorre sem executar o software.',
    [['Requisitos ambíguos ou inconsistentes', 'Detectáveis por revisão.'],
      ['Vazamento de memória que só aparece após horas', 'Exige execução.'],
      ['Gargalo de desempenho em produção', 'Exige execução.'],
      ['Falha intermitente de rede', 'Exige execução.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
