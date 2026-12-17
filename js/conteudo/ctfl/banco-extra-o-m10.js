// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm10', 200);

  b.unica('oque', 'Suposição de erros', 'd', 'FL-4.4.1', 'K2',
    'Em que se baseia a suposição de erros?',
    'Ela antecipa defeitos prováveis com base na experiência, em defeitos passados e em falhas comuns. Pode ser organizada numa lista de ataques.',
    [['Na experiência e em defeitos conhecidos', 'É a base da técnica.'],
      ['Em medir cobertura de código', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Em tabelas de decisão', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Em sortear entradas sem critério', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Exploratório', 'd', 'FL-4.4.2', 'K2',
    'Como o teste exploratório é conduzido?',
    'Projeto, execução e aprendizado ocorrem juntos, muitas vezes em sessões com uma missão definida. Os resultados orientam os passos seguintes.',
    [['Projetando, executando e aprendendo ao mesmo tempo, em sessões com missão', 'É a essência da técnica.'],
      ['Seguindo scripts completos escritos antes', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Só com ferramentas de carga', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Sem nenhum registro', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Checklist', 'd', 'FL-4.4.3', 'K2',
    'O que é teste baseado em checklist?',
    'O testador verifica itens de uma lista derivada de experiência e de defeitos comuns. A lista precisa ser revisada, pois itens perdem valor.',
    [['Verificar itens de uma lista elaborada a partir de experiência', 'Orienta a cobertura sem scripts rígidos.'],
      ['Executar scripts passo a passo imutáveis', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Medir cobertura de instruções', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Gerar casos automaticamente do código', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Histórias', 'd', 'FL-4.5.1', 'K1',
    'Quais são os 3 Cs de uma história de usuário?',
    'Cartão, conversa e confirmação formam os 3 Cs. O cartão descreve, a conversa detalha e a confirmação define os critérios.',
    [['Cartão, conversa e confirmação', 'São os três elementos.'],
      ['Código, compilação e commit', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Custo, cliente e contrato', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Criar, checar e fechar', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'ATDD', 'd', 'FL-4.5.3', 'K2',
    'No ATDD, quando os testes de aceitação são definidos?',
    'Eles são definidos colaborativamente antes da implementação, a partir dos critérios de aceitação. Assim guiam o desenvolvimento.',
    [['Antes da implementação, com a equipe e o negócio', 'É o princípio test-first.'],
      ['Depois da entrega ao cliente', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Só pelo testador, após o código', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Apenas na produção', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
