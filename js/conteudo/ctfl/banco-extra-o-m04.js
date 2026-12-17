// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm04', 200);

  b.unica('oque', 'Níveis de teste', 'd', 'FL-2.2.1', 'K2',
    'Dois componentes de um mesmo sistema são testados em conjunto para verificar suas interfaces. Qual nível é esse?',
    'Teste de integração de componentes verifica as interações entre componentes. O de componente testa cada unidade isolada.',
    [['Integração de componentes', 'Foca interfaces internas.'],
      ['Teste de componente', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Teste de sistema', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Teste de aceitação', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Tipos de teste', 'd', 'FL-2.2.2', 'K2',
    'Qual par classifica corretamente teste de desempenho e teste de cálculo de juros?',
    'Teste funcional avalia o que o sistema faz. Teste não funcional avalia atributos como desempenho e usabilidade.',
    [['Desempenho é não funcional; cálculo de juros é funcional', 'Distinção correta.'],
      ['Os dois são funcionais', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Os dois são não funcionais', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Desempenho é funcional; juros é não funcional', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Confirmação e regressão', 'd', 'FL-2.2.3', 'K2',
    'Após corrigir um defeito, a equipe reexecuta o teste que falhou e também uma suíte de áreas vizinhas. Como se chamam?',
    'O teste de confirmação verifica se a correção funcionou. O de regressão procura efeitos colaterais em áreas que funcionavam.',
    [['Confirmação e regressão, respectivamente', 'Cada um com seu objetivo.'],
      ['Regressão e confirmação, respectivamente', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Ambos são regressão', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Ambos são confirmação', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Manutenção', 'd', 'FL-2.3.1', 'K2',
    'Qual situação aciona o teste de manutenção?',
    'Modificações, migrações e a retirada de um sistema em operação acionam o teste de manutenção. A criação de um sistema novo é desenvolvimento.',
    [['A migração de um sistema em produção para outra plataforma', 'Migração é gatilho típico.'],
      ['O primeiro desenvolvimento de um sistema novo', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O planejamento inicial do projeto', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O treinamento dos usuários', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Aceitação', 'd', 'FL-2.2.1', 'K2',
    'Quem normalmente conduz o teste de aceitação do usuário?',
    'Usuários de negócio verificam se o sistema atende às necessidades deles. Já o teste de componente costuma ficar com desenvolvedores.',
    [['Usuários de negócio, em ambiente próximo ao real', 'Validam o atendimento às necessidades.'],
      ['Só o desenvolvedor do módulo', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O compilador', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['A ferramenta de análise estática', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
