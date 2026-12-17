(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('att', 'a04');

  b.unica('pontos', 'Ideia central dos dados', 'f', 'ATT-3.1.1', 'K2', 'Qual é a ideia básica do teste orientado por dados?',
    'A ideia é separar a lógica do teste dos dados de teste. O mesmo procedimento roda várias vezes com linhas diferentes de uma tabela.',
    [['Separar a lógica do teste dos dados, rodando o procedimento com várias linhas', 'É a ideia central.'], ['Escrever um script diferente para cada dado', 'É o oposto.'], ['Eliminar os dados de teste', 'Os dados são necessários.'], ['Executar só testes manuais', 'Não é o foco.']])
  .unica('pontos', 'Estilos de palavras-chave', 'f', 'ATT-3.1.2', 'K1', 'Qual conjunto lista estilos de escrita de procedimentos orientados por palavras-chave?',
    'Os estilos citados são lista, BDD e DSL. Todos usam palavras-chave como base.',
    [['Lista, BDD e DSL', 'São os estilos citados.'], ['Caixa-preta, caixa-branca e caixa-cinza', 'São outras classificações.'], ['Manual, mental e visual', 'Não são estilos citados.'], ['Alfa, beta e gama', 'Não são estilos.']])
  .unica('oque', 'Benefício das palavras-chave', 'm', 'ATT-3.1.2', 'K2', 'Qual é um benefício das palavras-chave para equipes ágeis?',
    'Elas padronizam o vocabulário da equipe e deixam os procedimentos mais legíveis para clientes. Isso reduz mal-entendidos.',
    [['Padronizam o vocabulário e melhoram a legibilidade', 'É um benefício apontado.'], ['Eliminam qualquer esforço inicial', 'Há investimento inicial.'], ['Dispensam uma estrutura de execução', 'Ela é necessária.'], ['Impedem a participação do cliente', 'Facilitam a participação.']])
  .unica('oque', 'Desafio do volume', 'm', 'ATT-3.2.1', 'K2', 'Por que o volume do conjunto de testes é um desafio da automação ágil?',
    'A cada iteração entram novas funcionalidades e, por padrão, mais casos de teste. Com isso crescem o esforço e o tempo para manter, preparar e executar o conjunto.',
    [['O conjunto cresce a cada iteração, aumentando esforço e tempo', 'É o desafio descrito.'], ['O conjunto sempre diminui sozinho', 'Não ocorre.'], ['O volume não afeta o tempo de execução', 'Afeta.'], ['Só existe em projetos sequenciais', 'É um desafio ágil.']])
  .unica('oque', 'Falso positivo', 'm', 'ATT-3.2.1', 'K2', 'O que é um falso positivo em teste automatizado?',
    'É um teste automatizado que falha por um motivo não relacionado à qualidade do produto. Já um teste que passa mas não é confiável é um falso negativo.',
    [['Teste que falha por causa não relacionada à qualidade do produto', 'É a definição.'], ['Teste que sempre passa corretamente', 'Isso não é falso positivo.'], ['Teste manual bem feito', 'Não é automatizado.'], ['Teste que detecta um defeito real', 'Isso é um verdadeiro positivo.']])
  .cenario('casos', 'Escolha da técnica', 'd', 'ATT-3.1.1', 'K3', 'Qual técnica é a mais adequada?',
    'Muitos casos com passos idênticos e entradas diferentes são o cenário típico do teste orientado por dados. Ele mantém um único procedimento e uma tabela de dados.',
    'Uma equipe precisa testar o cálculo de frete com 80 combinações de peso, região e prazo, sempre com os mesmos passos.',
    [['Teste orientado por dados com uma tabela de entradas', 'Reduz esforço e manutenção.'], ['Criar 80 scripts independentes', 'Aumenta o esforço.'], ['Somente teste exploratório', 'Não é o caso.'], ['Eliminar a validação do frete', 'Não faz sentido.']])
  .cenario('exemplos', 'Legibilidade para o negócio', 'd', 'ATT-3.1.2', 'K3', 'Qual técnica atende melhor à necessidade?',
    'Palavras-chave, em estilo BDD ou DSL, deixam os testes legíveis para o negócio. Isso formaliza critérios de aceite sem perder a linguagem natural.',
    'O cliente quer revisar os testes automatizados, mas não entende o código dos scripts.',
    [['Teste orientado por palavras-chave, no estilo BDD ou DSL', 'Usa linguagem seminatural.'], ['Scripts em linguagem de programação pura', 'Continuam ilegíveis.'], ['Remover a automação', 'Perde-se o ganho.'], ['Proibir revisão do cliente', 'Contraria o objetivo.']])
  .vf('pontos', 'Automação e objetivo', 'd', 'ATT-3.1.3', 'K2', 'Verdadeiro ou falso: a automação de teste é um objetivo de teste em si.',
    'A automação é uma estratégia que ajuda a cumprir objetivos maiores, como eficiência e descoberta antecipada de defeitos. Não é um fim em si.',
    false, 'Seria verdade se automatizar bastasse, mas ela apoia objetivos de teste.', 'O syllabus diz que a automação de teste não é um objetivo de teste.')
  .multi('pontos', 'Limitações das palavras-chave', 'd', 'ATT-3.1.2', 'K2', 'Quais itens são limitações ou armadilhas do teste orientado por palavras-chave?',
    'Exige estrutura de execução, implementação estável de palavras-chave e gestão do glossário. Ter uma única palavra-chave não é uma limitação.',
    [['Necessidade de uma estrutura de execução apropriada', 'Evitar reinventar a estrutura.'], ['Implementar palavras-chave estáveis exige experiência', 'Compete com o código do produto.'], ['Necessidade de gerenciar o glossário de palavras-chave', 'Evita sinônimos duplicados.']],
    [['Impossibilidade de usar em API', 'Pode ser usado até em API.'], ['Proibição de uso em equipes ágeis', 'Não é proibido.']])
  .multi('pontos', 'Benefícios da automação', 'd', 'ATT-3.2.1', 'K2', 'Quais são benefícios da automação de teste para o ritmo de implantação?',
    'Ela garante cobertura repetível e reduz o tempo de execução. Também permite maior frequência de implantação.',
    [['Nível definido e repetível de cobertura a cada ciclo', 'Dá consistência.'], ['Redução do tempo de execução dos testes', 'Acelera o feedback.'], ['Menores limites para maior frequência de implantação', 'Facilita entregas.']],
    [['Eliminação total de falsos positivos', 'Eles ainda podem ocorrer.'], ['Fim da necessidade de manutenção', 'Há manutenção.']])
  .ordenar('veja', 'Uso da automação no ágil', 'd', 'ATT-3.2.1', 'K2', 'Ordene um raciocínio coerente para definir o nível de automação.',
    'Primeiro reconhece-se o contexto, depois pesam-se benefícios e limitações, depois define-se o escopo e por fim monitora-se e refatora-se. A estratégia evolui com o projeto.',
    [['Entender o contexto e a velocidade de implantação', 'Ponto de partida.'], ['Pesar benefícios e limitações da automação', 'Equilíbrio.'], ['Definir o conjunto a automatizar, priorizando por risco', 'Escopo.'], ['Monitorar e refatorar o conjunto continuamente', 'Evolução.']])
  .associar('pontos', 'Abordagem e papel da automação', 'd', 'ATT-3.1.3', 'K2', 'Associe cada abordagem de teste ao uso da automação descrito no syllabus.',
    'A automação se adapta a cada abordagem: BDD e ATDD na analítica, checklists na metódica e conjunto crescente na contra regressão. Entender isso ajuda a alinhar a automação à estratégia.',
    [['Analítica', 'BDD e ATDD produzem testes automatizados em paralelo à história', 'Testes antes ou junto do código.'], ['Metódica', 'Checklists de teste automatizado executam um conjunto estável', 'Iterações curtas e repetidas.'], ['Contra regressão', 'Conjunto grande, estável e crescente de testes automatizados', 'Manutenção e refatoração contínuas.']], ['Reativa sem testes'])
  .lacunas('quando', 'Dados e palavras-chave', 'd', 'ATT-3.1.1', 'K1', 'Complete a frase.',
    'O teste orientado por dados separa a lógica dos dados, e o orientado por palavras-chave usa um vocabulário do domínio. Ambos reduzem a manutenção.',
    'No teste orientado por {1}, a lógica fica separada da tabela, e no orientado por {2} usa-se um vocabulário do domínio.',
    [['dados', 'Separa lógica e dados.'], ['palavras-chave', 'Usa vocabulário do domínio.']], ['dados', 'palavras-chave', 'carga', 'rede'])
  .numerica('casos', 'Linhas de dados', 'd', 'ATT-3.1.1', 'K3', 'Um script orientado por dados roda uma vez por linha de uma tabela com 24 linhas, e cada execução leva 15 segundos. Quantos minutos leva rodar toda a tabela?',
    'Multiplicando 24 linhas por 15 segundos obtemos 360 segundos. Dividindo por 60 chegamos a 6 minutos.',
    6, 0, 'minutos', ['24 x 15 = 360 segundos.', '360 / 60 = 6 minutos.'])
  .curta('oque', 'Sigla de linguagem', 'd', 'ATT-3.1.2', 'K1', 'Qual sigla designa a linguagem formal, baseada em palavras-chave, específica de um domínio de negócio?',
    'A sigla é DSL, de Domain-Specific Language, ou linguagem específica de domínio. É um dos estilos de escrever procedimentos orientados por palavras-chave.',
    ['DSL', 'dsl'], 'É a DSL.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoAttA04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
