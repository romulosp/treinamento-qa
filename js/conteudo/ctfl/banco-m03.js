(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm03');

  b.unica('pontos', 'Ágil e teste', 'f', 'FL-2.1.1', 'K2', 'O que costuma ser favorecido em projetos ágeis no que se refere a testes?',
    'No ágil se espera mudança, então a documentação é leve e a regressão é automatizada. Boa parte do teste manual usa técnicas baseadas em experiência.',
    [['Documentação leve e ampla automação para regressão', 'Atende à necessidade de mudar com frequência.'], ['Documentação detalhada de todos os casos antes de qualquer código', 'É mais típico de modelos sequenciais.'],
      ['Teste dinâmico apenas no fim do projeto', 'No ágil o teste ocorre em toda iteração.'], ['Eliminação do teste de regressão', 'A regressão é ainda mais necessária.']])
  .unica('pontos', 'Shift-left', 'f', 'FL-2.1.5', 'K2', 'Qual é a ideia central da abordagem shift-left?',
    'Shift-left é fazer o teste mais cedo no ciclo de vida, antecipando a detecção de defeitos. Isso não significa abandonar os testes feitos mais tarde.',
    [['Realizar testes mais cedo no ciclo de vida', 'É o princípio do teste antecipado aplicado na prática.'], ['Testar apenas no final para ter o sistema completo', 'É o oposto.'],
      ['Eliminar os testes de sistema', 'Eles continuam necessários.'], ['Mover os testadores para a operação', 'Não é o significado.']])
  .unica('oque', 'Teste como motivador', 'm', 'FL-2.1.3', 'K1', 'Qual abordagem deriva testes a partir dos critérios de aceite antes de a funcionalidade ser desenvolvida?',
    'ATDD cria os testes a partir dos critérios de aceite, antes do código. TDD usa testes de componente e BDD usa o formato Dado, Quando, Então.',
    [['ATDD', 'Parte dos critérios de aceite.'], ['TDD', 'Parte de testes de componente escritos antes do código.'], ['BDD', 'Usa linguagem natural de comportamento.'], ['Modelo em cascata', 'É um ciclo de vida, não uma abordagem orientada a teste.']])
  .unica('oque', 'Retrospectivas', 'm', 'FL-2.1.6', 'K2', 'O que as retrospectivas discutem?',
    'Elas perguntam o que deu certo, o que pode melhorar e como incorporar as melhorias. Os resultados costumam entrar no relatório de conclusão do teste.',
    [['O que foi bem, o que pode melhorar e como manter as melhorias', 'É a pauta típica.'], ['Somente os defeitos ainda abertos', 'A pauta é mais ampla.'], ['Apenas a escala de férias', 'Não é o assunto.'], ['Somente o orçamento do projeto', 'Não é o foco.']])
  .unica('pontos', 'Boas práticas', 'm', 'FL-2.1.2', 'K1', 'Qual é uma boa prática de teste válida para qualquer ciclo de vida?',
    'Independentemente do modelo, cada atividade de desenvolvimento deve ter uma atividade de teste correspondente. Isso assegura controle de qualidade em tudo.',
    [['Para cada atividade de desenvolvimento, há uma atividade de teste correspondente', 'É a primeira boa prática listada.'], ['Todos os níveis de teste devem ter os mesmos objetivos', 'Cada nível tem objetivos próprios.'],
      ['A modelagem de teste só começa depois do código', 'Ela começa na fase correspondente.'], ['Testadores só devem ver o produto pronto', 'Eles revisam rascunhos cedo.']])
  .cenario('exemplos', 'Escolha de abordagem', 'd', 'FL-2.1.3', 'K1', 'Qual abordagem a equipe descreve?',
    'Escrever o teste, ver falhar, codificar para passar e refatorar é o ciclo do TDD. O foco está nos testes de componente.',
    'Uma desenvolvedora escreve um teste de unidade que falha, depois escreve o código mínimo para passar e por fim refatora o código e o teste.',
    [['TDD', 'Descreve o ciclo do desenvolvimento orientado por testes.'], ['ATDD', 'Parte de critérios de aceite, não de testes de unidade.'],
      ['BDD', 'Usa linguagem natural de comportamento.'], ['Retrospectiva', 'É uma reunião de melhoria.']])
  .cenario('caso', 'Aplicando shift-left', 'd', 'FL-2.1.5', 'K2', 'Qual prática do time é um exemplo de shift-left?',
    'Revisar a especificação sob a ótica de teste encontra ambiguidades antes da codificação. Isso antecipa a detecção de defeitos.',
    'Antes de o time começar a codificar a nova tela de pagamento, os testadores leem a especificação e encontram três ambiguidades e uma regra contraditória.',
    [['Revisar a especificação com perspectiva de teste antes da codificação', 'É uma das boas práticas de shift-left.'], ['Adiar os testes até a integração final', 'Vai contra o princípio.'],
      ['Reduzir os testes de regressão para ganhar tempo', 'Não é shift-left.'], ['Eliminar a análise estática', 'Ela é parte do shift-left.']])
  .vf('pontos', 'DevOps e teste manual', 'd', 'FL-2.1.4', 'K2', 'Verdadeiro ou falso: com DevOps e muita automação, os testes manuais deixam de ser necessários.',
    'O DevOps reduz a necessidade de testes manuais repetitivos, mas o teste manual, sobretudo da perspectiva do usuário, continua necessário. A automação reduz, mas não zera, o trabalho manual.',
    false, 'Seria verdade apenas se a automação cobrisse toda a experiência do usuário, o que não ocorre.', 'O syllabus afirma que os testes manuais ainda serão necessários, especialmente do ponto de vista do usuário.')
  .multi('aprofundamento', 'Benefícios de DevOps', 'd', 'FL-2.1.4', 'K2', 'Quais são benefícios do DevOps para o teste?',
    'DevOps traz feedback rápido, ambientes estáveis e menos teste manual repetitivo. Não elimina riscos nem a necessidade de investir em automação.',
    [['Feedback rápido sobre o impacto de mudanças no código existente', 'É o primeiro benefício listado.'], ['Redução do risco de regressão pela escala dos testes automatizados', 'A automação cobre mais.'],
      ['Mais visibilidade das características não funcionais, como performance', 'O pipeline torna essas medições regulares.']],
    [['Remoção da necessidade de definir um pipeline', 'O pipeline precisa ser definido e mantido.'], ['Automação gratuita e imediata', 'Ela exige recursos e esforço.']])
  .multi('aprofundamento', 'Práticas de shift-left', 'd', 'FL-2.1.5', 'K2', 'Quais práticas ilustram o shift-left?',
    'Revisar especificações, escrever testes antes do código, usar CI/CD e fazer análise estática cedo são práticas de shift-left. Esperar o sistema completo é o contrário.',
    [['Escrever casos de teste antes de o código ser escrito', 'Antecipa o teste.'], ['Fazer análise estática antes do teste dinâmico', 'Acha defeitos antes de executar.'],
      ['Começar testes não funcionais já no nível de componente', 'Evita descobertas tardias.']],
    [['Adiar a revisão da especificação para depois da implementação', 'Tira o benefício da antecipação.'], ['Só testar quando o sistema completo estiver implantado', 'É o oposto de shift-left.']])
  .ordenar('oque', 'Ciclo do TDD', 'd', 'FL-2.1.3', 'K1', 'Ordene as etapas do ciclo do desenvolvimento orientado por testes (TDD).',
    'No TDD o teste vem primeiro, o código é escrito para atendê-lo e depois ambos são refatorados. A ordem é o que o define.',
    [['Escrever o teste', 'O teste vem antes do código.'], ['Escrever o código para satisfazer o teste', 'Faz o teste passar.'], ['Refatorar o código e o teste', 'Melhora a estrutura mantendo o comportamento.']])
  .associar('pontos', 'Ciclo de vida e testes', 'd', 'FL-2.1.1', 'K2', 'Associe cada modelo de ciclo de vida a uma característica de teste.',
    'No sequencial, os testes dinâmicos ficam para fases tardias. No iterativo e incremental, há testes em toda iteração, e no ágil a documentação é leve.',
    [['Cascata e modelo em V', 'Teste dinâmico só quando o código existe, e testadores cedo em revisões', 'Modelos sequenciais.'],
      ['Iterativo e incremental', 'Testes estáticos e dinâmicos em toda iteração', 'Cada iteração entrega um incremento.'],
      ['Ágil', 'Documentação leve e automação de regressão', 'A mudança é esperada.']], ['Teste de manutenção'])
  .lacunas('aprofundamento', 'DevOps e CI', 'd', 'FL-2.1.4', 'K2', 'Complete a frase sobre DevOps.',
    'O DevOps promove integração contínua e entrega contínua, o que dá feedback rápido e incentiva o shift-left. As duas siglas são CI e CD.',
    'O DevOps promove práticas técnicas como a integração {1} (CI) e a entrega {2} (CD).',
    [['contínua', 'CI significa integração contínua.'], ['contínua', 'CD significa entrega contínua.']], ['contínua', 'manual', 'tardia', 'isolada'])
  .numerica('casos', 'Impacto da automação', 'd', 'FL-2.1.4', 'K2', 'Uma regressão manual executa 150 testes de 2 minutos cada. Automatizada, ela roda no pipeline sem esforço manual. Quantas horas de trabalho manual cada execução evita?',
    'Multiplicando 150 testes por 2 minutos temos 300 minutos, ou 5 horas, por execução. Em várias execuções a economia cresce rápido.',
    5, 0, 'horas', ['150 x 2 = 300 minutos.', '300 / 60 = 5 horas.'])
  .curta('pontos', 'Sigla', 'd', 'FL-2.1.4', 'K1', 'Qual sigla designa a prática de integrar o código de vários desenvolvedores com frequência, rodando testes automaticamente a cada integração?',
    'A integração contínua, ou CI, dispara a verificação a cada envio de código. É a base do feedback rápido no DevOps.',
    ['CI', 'integração contínua', 'integracao continua'], 'CI vem de Continuous Integration, a integração contínua.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
