// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm01', 250);

  b.unica('oque', 'Qualidade e teste', 'd', 'FL-1.2.1', 'K2',
    'Qual é a relação entre teste e garantia da qualidade?',
    'O teste é uma forma de controle da qualidade que avalia o produto, enquanto a garantia de qualidade foca em processos adequados. Ambos contribuem para atingir o nível de qualidade desejado.',
    [['O teste avalia o produto e apoia a garantia de qualidade, que foca nos processos', 'Complementares.'],
      ['São exatamente a mesma coisa', 'Têm focos diferentes.'],
      ['A garantia de qualidade só existe depois do lançamento', 'Atua ao longo do projeto.'],
      ['O teste substitui qualquer melhoria de processo', 'Não substitui.']]);
  b.unica('oque', 'Falácia da ausência de erros', 'd', 'FL-1.3.1', 'K2',
    'Um sistema sem defeitos encontrados, mas que não atende às necessidades do usuário, ilustra qual princípio?',
    'A ausência de defeitos detectados não garante um produto útil. Se o sistema não atende às necessidades dos usuários, ele continua sendo um fracasso.',
    [['A falácia da ausência de erros', 'Sem defeitos não significa útil.'],
      ['O agrupamento de defeitos', 'Fala da concentração de defeitos.'],
      ['O paradoxo do pesticida', 'Fala da repetição dos testes.'],
      ['O teste exaustivo', 'Fala da impossibilidade de testar tudo.']]);
  b.unica('oque', 'Teste depende do contexto', 'd', 'FL-1.3.1', 'K2',
    'Por que o teste de um software médico difere do de um jogo?',
    'O teste depende do contexto: o risco, o domínio e as consequências de uma falha mudam a abordagem. Sistemas críticos exigem mais rigor.',
    [['Porque o contexto e o risco são diferentes', 'O teste se adapta ao contexto.'],
      ['Porque jogos não precisam de teste algum', 'Também precisam.'],
      ['Porque o teste é sempre igual', 'Depende do contexto.'],
      ['Porque software médico não pode ser testado', 'Pode e deve.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
