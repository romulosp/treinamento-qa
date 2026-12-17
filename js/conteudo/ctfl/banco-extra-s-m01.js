// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm01', 240);

  b.unica('oque', 'Teste e depuração', 'd', 'FL-1.1.2', 'K2',
    'Qual afirmação distingue corretamente o teste da depuração?',
    'O teste pode mostrar falhas causadas por defeitos, enquanto a depuração localiza, analisa e corrige esses defeitos. Depois da correção, faz-se o teste de confirmação para verificar o conserto.',
    [['O teste revela falhas; a depuração encontra e corrige a causa', 'Cada atividade tem um papel diferente.'],
      ['Teste e depuração são sinônimos', 'São atividades distintas.'],
      ['A depuração mostra falhas e o teste corrige defeitos', 'Está invertido.'],
      ['A depuração é sempre feita pelo cliente', 'Normalmente é feita por desenvolvedores.']]);
  b.unica('oque', 'Contribuições do teste', 'd', 'FL-1.2.1', 'K2',
    'Como o teste pode reduzir o risco de falhas em produção?',
    'Ao encontrar defeitos antes da liberação e corrigi-los, a chance de falhas durante a operação diminui. Além disso, a participação do testador em refinamentos melhora a qualidade dos requisitos.',
    [['Encontrando e corrigindo defeitos antes da liberação', 'Menos defeitos presentes em produção.'],
      ['Garantindo que o software esteja livre de defeitos', 'Isso não pode ser garantido.'],
      ['Aumentando o número de funcionalidades', 'Não é a contribuição.'],
      ['Reduzindo o escopo do projeto', 'Não é a contribuição.']]);
  b.unica('oque', 'Paradoxo do pesticida', 'd', 'FL-1.3.1', 'K2',
    'O que o princípio do paradoxo do pesticida recomenda?',
    'Se os mesmos testes são repetidos, eles deixam de encontrar defeitos novos. Por isso os testes e os dados devem ser revistos e atualizados com regularidade.',
    [['Revisar e atualizar os testes com regularidade', 'Evita que os testes percam eficácia.'],
      ['Repetir sempre os mesmos testes para manter a estabilidade', 'Os testes se tornam ineficazes.'],
      ['Reduzir o teste quando o produto amadurece', 'Não decorre do princípio.'],
      ['Eliminar a automação', 'Não decorre do princípio.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
