// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm01', 230);

  b.unica('oque', 'Objetivos do teste', 'd', 'FL-1.1.1', 'K1',
    'Qual é um objetivo típico do teste de software?',
    'Testar também serve para avaliar produtos de trabalho, como requisitos e histórias de usuário. Além disso, busca provocar falhas e encontrar defeitos.',
    [['Avaliar produtos de trabalho, como requisitos e histórias de usuário', 'O teste inclui avaliar produtos de trabalho, não só o código.'],
      ['Provar que o software não possui nenhum defeito', 'Isso é impossível de provar por testes.'],
      ['Substituir a revisão de contratos com o cliente', 'Contratos não são o foco do teste de software.'],
      ['Definir o cronograma de lançamento do produto', 'Prazos de lançamento são decisão de gestão, não objetivo do teste.']]);
  b.unica('oque', 'Erro, defeito e falha', 'd', 'FL-1.2.2', 'K2',
    'Um analista entendeu errado a regra de desconto, o código foi escrito com essa regra e o cliente recebeu um valor incorreto na fatura. Qual é a ordem correta de erro, defeito e falha?',
    'O erro é o engano humano do analista, o defeito é a regra incorreta presente no código e a falha é o valor errado visto pelo cliente. Essa cadeia mostra por que falhas têm origem em defeitos, que por sua vez nascem de erros.',
    [['Erro: o engano do analista; defeito: a regra errada no código; falha: o valor incorreto na fatura', 'Segue a cadeia erro, defeito e falha.'],
      ['Erro: o valor incorreto na fatura; defeito: o engano do analista; falha: a regra no código', 'A ordem está invertida; o valor errado visto pelo cliente é a falha.'],
      ['Erro: a regra no código; defeito: o valor na fatura; falha: o engano do analista', 'O engano humano é o erro, não a falha.'],
      ['Os três termos significam a mesma coisa nesse caso', 'São conceitos distintos, relacionados em cadeia.']]);
  b.unica('oque', 'Teste exaustivo', 'd', 'FL-1.3.1', 'K2',
    'Por que o princípio de que o teste exaustivo é impossível leva à priorização dos testes?',
    'Como não dá para testar todas as combinações de entradas e condições, o esforço deve ser guiado por risco e prioridades. Assim, o tempo limitado é aplicado onde o retorno é maior.',
    [['Porque é preciso escolher o que testar com base em risco e prioridade', 'Testes limitados exigem escolha orientada por risco.'],
      ['Porque ferramentas automatizadas permitem testar tudo se o orçamento for alto', 'Nem a automação viabiliza testar todas as combinações.'],
      ['Porque basta testar apenas o caminho mais simples', 'Isso ignora riscos relevantes.'],
      ['Porque prioridades são irrelevantes quando se testa muito', 'A quantidade nunca elimina a necessidade de priorizar.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
