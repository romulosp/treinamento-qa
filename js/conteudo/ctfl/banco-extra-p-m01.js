// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm01', 210);

  b.unica('oque', 'Objetivos', 'd', 'FL-1.1.1', 'K2',
    'Uma líder de teste explica ao time que o trabalho deles inclui verificar se os requisitos foram implementados e avaliar produtos de trabalho como histórias. Qual afirmação está correta?',
    'Verificar requisitos e avaliar produtos de trabalho, como requisitos e histórias, estão entre os objetivos típicos do teste. Por isso o teste não se limita a executar o código.',
    [['O teste também pode avaliar produtos de trabalho, como requisitos e histórias', 'Avaliar artefatos cedo é um objetivo típico.'],
      ['O teste só existe depois que há código executável', 'Revisões e análises estáticas são teste e ocorrem antes do código.'],
      ['O teste serve apenas para provar que não restam defeitos', 'Provar ausência de defeitos é impossível.'],
      ['Corrigir os defeitos faz parte do objetivo do teste', 'Corrigir é depuração, atividade de desenvolvimento.']]);
  b.unica('oque', 'Causa-raiz', 'd', 'FL-1.2.3', 'K2',
    'Uma regra de desconto foi mal entendida porque o requisito era ambíguo. O código saiu errado e clientes foram cobrados a mais. Qual é a causa-raiz?',
    'A causa-raiz é a origem mais profunda que, se tratada, evita o problema. Aqui, a ambiguidade do requisito levou ao erro, ao defeito no código e à falha na cobrança.',
    [['O requisito ambíguo', 'É o evento original da cadeia.'],
      ['A cobrança errada vista pelos clientes', 'É a falha, o efeito visível.'],
      ['A regra de desconto errada no código', 'É o defeito, consequência do erro.'],
      ['A leitura equivocada do desenvolvedor', 'É o erro humano, que a ambiguidade provocou.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
