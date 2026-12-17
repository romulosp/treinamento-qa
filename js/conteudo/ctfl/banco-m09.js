(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm09');

  b.unica('oque', 'Item de instrução', 'f', 'FL-4.3.1', 'K2', 'Qual é o item de cobertura do teste de instrução?',
    'No teste de instrução o item é cada instrução executável do código. A cobertura é a fração delas exercitada pelos testes.',
    [['As instruções executáveis', 'É o item do teste de instrução.'], ['As ramificações', 'São o item do teste de ramificação.'], ['As partições', 'São o item do EP.'], ['Os requisitos', 'Não são item de código.']])
  .unica('oque', 'Item de ramificação', 'f', 'FL-4.3.2', 'K2', 'No teste de ramificação, o que é uma ramificação?',
    'Uma ramificação é uma transferência de controle entre dois nós do grafo de fluxo de controle. Pode ser condicional ou incondicional.',
    [['Uma transferência de controle entre dois nós do grafo de fluxo', 'É a definição.'], ['Uma linha de código qualquer', 'Isso é instrução.'], ['Um defeito de decisão', 'Não é o conceito.'], ['Um requisito de negócio', 'Não é item de código.']])
  .unica('pontos', 'Hierarquia', 'm', 'FL-4.3.2', 'K2', 'Qual relação existe entre cobertura de ramificação e de instrução?',
    'Qualquer conjunto de testes com 100% de ramificação também tem 100% de instrução. O inverso não é verdadeiro.',
    [['100% de ramificação implica 100% de instrução', 'A ramificação substitui a instrução.'], ['100% de instrução implica 100% de ramificação', 'O inverso não vale.'], ['Não há relação entre elas', 'Há relação de hierarquia.'], ['São sempre idênticas', 'Não são.']])
  .unica('pontos', 'Ponto fraco', 'm', 'FL-4.3.3', 'K2', 'Qual é um ponto fraco das técnicas de caixa-branca?',
    'Se o software não implementar um requisito, a caixa-branca pode não detectar a falta. A técnica só enxerga o que existe no código.',
    [['Não detectar requisitos que não foram implementados', 'Só vê o que há no código.'], ['Ignorar a implementação', 'Ela considera toda a implementação.'], ['Exigir sempre especificação perfeita', 'Funciona mesmo com especificação vaga.'], ['Impedir medir cobertura', 'Ela mede.']])
  .unica('pontos', 'Limite da cobertura', 'm', 'FL-4.3.1', 'K2', 'O que 100% de cobertura de instrução NÃO garante?',
    'Cobertura de instrução não garante que todas as decisões do código foram testadas. Ela também não revela defeitos que dependem de dados.',
    [['Que toda a lógica de decisão foi testada', 'Pode deixar ramos sem teste.'], ['Que cada instrução executou ao menos uma vez', 'É o que ela garante.'], ['Que o código foi executado', 'É o que ela garante.'], ['Que existe um teste por instrução', 'Não é isso que ela afirma.']])
  .cenario('exemplos', 'Instrução versus ramificação', 'd', 'FL-4.3.2', 'K3', 'Quais coberturas o único teste atinge?',
    'O teste entra na condição, executando as duas instruções e cobrindo 100% das instruções. Só o ramo verdadeiro foi exercitado e o falso não, então a ramificação fica em 50%.',
    'O código é: se a for maior que 0, então x recebe 1; depois y recebe 2. Um único teste usa a igual a 5.',
    [['100% de instrução e 50% de ramificação', 'Falta exercitar o ramo falso.'], ['100% de ramificação e 50% de instrução', 'Inverte a relação.'], ['50% de instrução e 100% de ramificação', 'Impossível.'], ['0% de instrução', 'O teste executa o código.']])
  .cenario('caso', 'Quando usar', 'd', 'FL-4.3.3', 'K2', 'Qual vantagem da caixa-branca justifica a escolha?',
    'A caixa-branca considera toda a implementação, e por isso acha defeitos mesmo com a especificação vaga ou desatualizada. A caixa-preta depende de a especificação estar correta.',
    'A especificação do módulo de impostos está desatualizada e incompleta, mas o código é acessível ao time.',
    [['Considera toda a implementação, mesmo com especificação fraca', 'É um ponto forte do syllabus.'], ['Dispensa qualquer outro teste', 'Não dispensa.'], ['Encontra requisitos não implementados', 'É um ponto fraco.'], ['Elimina a necessidade de código', 'Ela depende do código.']])
  .vf('pontos', 'Garantia', 'd', 'FL-4.3.2', 'K2', 'Verdadeiro ou falso: com 100% de cobertura de ramificação, é garantido que todos os defeitos do código foram encontrados.',
    'Mesmo com 100% de ramificação, defeitos que dependem de dados específicos ou de um caminho particular podem escapar. Cobertura não prova ausência de defeitos.',
    false, 'Seria verdade se a cobertura provasse correção, o que o primeiro princípio nega.', 'A cobertura mede o que foi exercitado, não o que foi corrigido.')
  .multi('pontos', 'Valor', 'd', 'FL-4.3.3', 'K2', 'Quais afirmações sobre o valor da caixa-branca estão corretas?',
    'A caixa-branca considera todo o código e mede a cobertura de forma objetiva. Também pode ser usada em teste estático, como execução a seco.',
    [['Considera toda a implementação do software', 'Ponto forte comum.'], ['Fornece uma medida objetiva de cobertura', 'Mostra onde falta testar.'], ['Pode ser usada em teste estático, como execução a seco', 'Serve para revisar código ainda não executável.']],
    [['Detecta requisitos ausentes', 'Ponto fraco.'], ['Dispensa a caixa-preta', 'Elas se complementam.']])
  .multi('aprofundamento', 'Ramificações', 'd', 'FL-4.3.2', 'K2', 'Quais itens correspondem a ramificações condicionais?',
    'Ramificações condicionais surgem em decisões: resultado verdadeiro ou falso de um if, casos de um switch e entrada ou saída de um laço. Código em linha reta é incondicional.',
    [['O resultado verdadeiro de um if', 'Ramo condicional.'], ['O resultado falso de um if', 'Ramo condicional.'], ['A decisão de sair de um laço', 'Ramo condicional.']],
    [['Duas instruções seguidas em linha reta', 'É transferência incondicional.'], ['Um comentário no código', 'Não é instrução executável.']])
  .ordenar('pontos', 'Medindo cobertura', 'd', 'FL-4.3.1', 'K2', 'Ordene os passos para medir a cobertura de instrução.',
    'Primeiro se conta o total de instruções, depois se executam os testes e se contam as exercitadas. O resultado é a divisão em percentual.',
    [['Identificar as instruções executáveis do código', 'Define o total.'], ['Executar os casos de teste', 'Exercita o código.'], ['Contar as instruções exercitadas', 'Define o numerador.'],
      ['Dividir as exercitadas pelo total', 'Calcula a razão.'], ['Expressar o resultado em percentual', 'Fecha a medida.']])
  .associar('pontos', 'Critério e item', 'd', 'FL-4.3.2', 'K2', 'Associe cada técnica ao seu item de cobertura.',
    'O teste de instrução cobre instruções, o de ramificação cobre transferências de controle, o EP cobre partições e a tabela de decisão cobre colunas. Cada técnica tem seu próprio item.',
    [['Teste de instrução', 'Instruções executáveis', 'Cada linha que executa.'], ['Teste de ramificação', 'Ramificações do grafo de fluxo', 'Cada transferência de controle.'],
      ['Particionamento de equivalência', 'Partições', 'Cada partição.'], ['Tabela de decisão', 'Colunas viáveis', 'Cada regra.']], ['Sessões de teste'])
  .lacunas('aprofundamento', 'Cobertura', 'd', 'FL-4.3.2', 'K2', 'Complete a frase sobre cobertura.',
    'A cobertura de ramificação é mais exigente do que a de instrução. Por isso ela a substitui.',
    'A cobertura de {1} substitui a cobertura de instrução, pois 100% de ramificação atinge também 100% de {2}.',
    [['ramificação', 'É o critério mais forte.'], ['instrução', 'É o critério incluído.']], ['ramificação', 'instrução', 'partição', 'decisão'])
  .numerica('casos', 'Cobertura de instrução', 'd', 'FL-4.3.1', 'K2', 'Um módulo tem 40 instruções executáveis e os testes exercitam 34 delas. Qual é a cobertura de instrução, em percentual?',
    'A cobertura é 34 dividido por 40, que dá 0,85, ou 85%. Restam 6 instruções sem execução.',
    85, 0, '%', ['34 / 40 = 0,85.', '0,85 x 100 = 85%.'])
  .curta('pontos', 'Critério mais forte', 'd', 'FL-4.3.2', 'K1', 'Entre cobertura de instrução e cobertura de ramificação, qual é a mais forte? Responda com uma palavra.',
    'A cobertura de ramificação inclui a de instrução. Por isso é a mais forte das duas.',
    ['ramificação', 'ramificacao'], 'A ramificação substitui a instrução na hierarquia.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
