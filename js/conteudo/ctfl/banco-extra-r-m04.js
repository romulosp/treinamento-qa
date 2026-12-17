// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm04', 230);

  b.unica('oque', 'Níveis de teste', 'd', 'FL-2.2.1', 'K2',
    'No teste de componente, o que normalmente se verifica?',
    'Esse nível testa componentes isoladamente, em geral com apoio de stubs e drivers e feito pelos desenvolvedores. O foco é a lógica interna da unidade.',
    [['O comportamento de componentes isoladamente', 'É o foco do teste de componente.'],
      ['O fluxo completo de negócio ponta a ponta com usuários finais', 'Isso é teste de sistema ou de aceite.'],
      ['A interação entre sistemas de terceiros em produção', 'É teste de integração de sistemas ou monitoramento.'],
      ['A usabilidade em campo com clientes reais', 'É aceite.']]);
  b.unica('oque', 'Tipos de teste', 'd', 'FL-2.2.2', 'K1',
    'Qual é um exemplo de teste não funcional?',
    'Teste de desempenho avalia características como eficiência de resposta, e por isso é não funcional. Testes funcionais, ao contrário, verificam o que o sistema faz.',
    [['Teste de desempenho sob carga', 'Avalia uma característica de qualidade, não uma função.'],
      ['Verificar se o cálculo de frete devolve o valor esperado', 'Isso é funcional.'],
      ['Verificar se o login aceita credenciais válidas', 'Isso é funcional.'],
      ['Verificar se o botão grava o cadastro', 'Isso é funcional.']]);
  b.unica('oque', 'Teste de aceite', 'd', 'FL-2.2.1', 'K2',
    'Quem costuma conduzir o teste de aceite do usuário?',
    'O teste de aceite valida se o sistema atende às necessidades do negócio e geralmente envolve usuários ou representantes deles. Seu foco é a confiança para liberar o produto.',
    [['Usuários ou seus representantes', 'Validam se o sistema serve ao negócio.'],
      ['Apenas os desenvolvedores, durante a codificação', 'Isso se aproxima do teste de componente.'],
      ['Somente a equipe de infraestrutura', 'Não é papel típico do aceite.'],
      ['Nenhuma pessoa, pois é sempre automatizado', 'O aceite envolve julgamento humano.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
