// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm10', 230);

  b.unica('oque', 'Teste exploratório', 'd', 'FL-4.4.2', 'K2',
    'Qual característica descreve uma sessão de teste exploratório?',
    'O teste exploratório combina projeto, execução e aprendizado simultâneos, normalmente em sessões com tempo limitado e uma carta de teste. Os resultados guiam a próxima investigação.',
    [['Projeto e execução simultâneos, em sessão com tempo limitado e carta', 'É o formato típico.'],
      ['Casos totalmente escritos antes e executados sem variação', 'É teste roteirizado.'],
      ['Execução sem registro nenhum', 'Há notas da sessão.'],
      ['Uso exclusivo de ferramentas de automação', 'É essencialmente manual.']]);
  b.unica('oque', 'Checklist', 'd', 'FL-4.4.3', 'K2',
    'De onde costumam vir os itens de um checklist de teste?',
    'Eles vêm da experiência, de dados sobre defeitos anteriores e do conhecimento sobre como o software falha. Os itens são de alto nível e precisam ser interpretados.',
    [['Da experiência, de defeitos anteriores e do conhecimento de falhas', 'Base do teste baseado em checklist.'],
      ['Apenas de scripts de automação', 'Não é a origem.'],
      ['Somente de normas legais', 'Normas podem contribuir, mas não são a base típica.'],
      ['De sorteio aleatório de funções', 'Não é método.']]);
  b.unica('oque', 'Teste colaborativo', 'd', 'FL-4.5.1', 'K2',
    'O que é a abordagem dos três amigos?',
    'Reúne negócio, desenvolvimento e teste para discutir uma história de usuário antes da implementação. Assim se esclarecem critérios e se evitam mal-entendidos.',
    [['Negócio, desenvolvimento e teste discutem a história antes de implementá-la', 'Combina três perspectivas.'],
      ['Três testadores executam o mesmo teste em paralelo', 'Não é isso.'],
      ['Três revisões formais seguidas', 'Não é isso.'],
      ['Três ambientes de teste distintos', 'Não é isso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
