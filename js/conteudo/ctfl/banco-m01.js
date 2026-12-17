(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm01');

  b.unica('oque', 'Objetivos do teste', 'f', 'FL-1.1.1', 'K1', 'Qual destes é um objetivo típico do teste de software?',
    'Testar serve para achar defeitos e falhas, avaliar produtos de trabalho, reduzir risco e dar informação para decisões. Produzir o código final não é objetivo do teste.',
    [['Fornecer informações para que os stakeholders decidam com mais segurança', 'Dar base para decisões é um dos objetivos listados.'],
      ['Escrever o código-fonte do produto', 'Codificar é atividade de desenvolvimento.'],
      ['Eliminar para sempre todos os defeitos do sistema', 'Nenhum teste garante isso.'],
      ['Substituir a necessidade de requisitos', 'O teste usa os requisitos como base.']])
  .unica('oque', 'Teste e depuração', 'f', 'FL-1.1.2', 'K2', 'Qual atividade tem como foco encontrar a causa de uma falha e eliminá-la?',
    'A depuração localiza a causa de uma falha, analisa e elimina o defeito. O teste apenas revela a falha ou o defeito.',
    [['Depuração', 'Depurar é reproduzir, diagnosticar e corrigir.'], ['Teste dinâmico', 'Ele provoca a falha, mas não a corrige.'],
      ['Teste de regressão', 'Ele verifica efeitos colaterais de mudanças.'], ['Revisão de requisitos', 'Ela acha defeitos em documentos.']])
  .unica('pontos', 'Erro, defeito e falha', 'm', 'FL-1.2.3', 'K2', 'Qual sequência descreve corretamente a corrente entre erro, defeito e falha?',
    'Uma pessoa comete um erro, que introduz um defeito em um artefato; se o defeito for executado, pode surgir uma falha. Há defeitos que nunca viram falha.',
    [['Erro humano introduz defeito, que ao ser executado pode causar falha', 'Respeita a ordem causal do syllabus.'],
      ['Falha gera defeito, que causa erro humano', 'Inverte a causalidade.'], ['Defeito gera erro, que causa falha', 'O erro vem do ser humano, antes do defeito.'],
      ['Falha e erro são sinônimos', 'São conceitos distintos.']])
  .unica('aprofundamento', 'Teste e QA', 'm', 'FL-1.2.2', 'K1', 'Como o teste se relaciona com garantia da qualidade (QA) e controle da qualidade (QC)?',
    'Teste é uma forma de controle da qualidade, corretivo e voltado ao produto. A garantia da qualidade é preventiva, voltada ao processo e responsabilidade de todos.',
    [['O teste é uma forma de QC, enquanto QA é preventiva e orientada ao processo', 'É a distinção feita pelo syllabus.'],
      ['Teste e QA são a mesma coisa', 'O syllabus diferencia os dois.'], ['O teste é uma forma de QA e QC é só do cliente', 'QC é do produto.'],
      ['QA é responsabilidade apenas da equipe de testes', 'QA é de todos no projeto.']])
  .unica('oque', 'Verificação e validação', 'm', 'FL-1.1.1', 'K2', 'Qual pergunta descreve a validação?',
    'Validação confere se o sistema atende às necessidades de usuários e stakeholders no ambiente real. Verificação confere se o sistema cumpre a especificação.',
    [['O sistema atende à necessidade real de quem vai usá-lo?', 'Esta é a pergunta da validação.'],
      ['O código segue a especificação escrita?', 'Esta é a pergunta da verificação.'], ['O código compila sem avisos?', 'Compilar não é validar.'],
      ['Os testes estão documentados?', 'Documentação de teste não é validação.']])
  .cenario('exemplos', 'Cenário de causa-raiz', 'd', 'FL-1.2.3', 'K2', 'Qual é a melhor classificação do que aconteceu?',
    'O defeito é a conta errada no código, a falha é a cobrança duplicada observada e o erro foi a distração do desenvolvedor. A causa-raiz investigada pode ser a pressão do prazo.',
    'Sob pressão de prazo, uma pessoa digitou errado a fórmula de juros. O sistema passou a cobrar parcelas duplicadas em alguns contratos.',
    [['O erro foi humano, o defeito está na fórmula e a falha é a cobrança duplicada', 'Separa corretamente as três coisas.'],
      ['O defeito é a cobrança duplicada e a falha é a fórmula', 'Inverte defeito e falha.'],
      ['O erro está no código e a falha na pessoa', 'O erro é do ser humano, não do código.'],
      ['Tudo é falha, pois o termo cobre as três situações', 'Os termos são distintos no vocabulário do teste.']])
  .cenario('casos', 'Depuração ou teste', 'd', 'FL-1.1.2', 'K2', 'Qual atividade a equipe realiza ao reproduzir e diagnosticar a falha?',
    'Reproduzir, diagnosticar e corrigir é o fluxo da depuração. O teste que revelou a falha é anterior, e o de confirmação vem depois.',
    'Um teste dinâmico fez o app fechar sozinho. Uma desenvolvedora repete os passos, descobre o ponto do código que causa o fechamento e o corrige.',
    [['Depuração', 'Foi a atividade de achar e eliminar a causa.'], ['Teste de regressão', 'A regressão ocorre depois, para checar efeitos colaterais.'],
      ['Planejamento de teste', 'Planejamento define objetivos e abordagem.'], ['Revisão estática', 'Não houve leitura sem execução.']])
  .vf('caso', 'Teste estático e depuração', 'd', 'FL-1.1.2', 'K2', 'Verdadeiro ou falso: quando o teste estático encontra um defeito, é preciso reproduzir a falha para depurá-lo.',
    'No teste estático o defeito é achado diretamente, sem execução. Por isso não há falha a reproduzir nem diagnóstico a fazer: basta remover o defeito.',
    false, 'Seria verdade para o teste dinâmico, em que a falha precisa ser reproduzida.', 'O teste estático não causa falhas, então não há o que reproduzir.')
  .multi('oque', 'Objetivos do teste', 'd', 'FL-1.1.1', 'K1', 'Quais itens são objetivos típicos de teste?',
    'Os objetivos incluem avaliar produtos de trabalho, achar falhas, garantir cobertura e criar confiança. Não incluem corrigir o código nem substituir o gerente.',
    [['Avaliar requisitos, histórias e código', 'Produtos de trabalho são avaliados.'], ['Criar confiança na qualidade do objeto de teste', 'É um dos objetivos listados.'],
      ['Verificar conformidade com requisitos legais e contratuais', 'Também consta na lista.']],
    [['Corrigir os defeitos encontrados', 'Corrigir é depuração.'], ['Garantir a ausência de defeitos', 'O teste não prova ausência.']])
  .multi('pontos', 'Contribuição para o sucesso', 'd', 'FL-1.2.1', 'K2', 'Como o teste contribui para o sucesso do projeto?',
    'O teste dá meios econômicos de achar defeitos, mede a qualidade em vários estágios e representa o usuário. Ele não elimina a necessidade de corrigir.',
    [['Oferece uma forma econômica de detectar defeitos', 'Achar cedo custa menos.'], ['Avalia a qualidade para apoiar decisões como a de liberação', 'As medidas alimentam o gerenciamento.'],
      ['Representa indiretamente os usuários no projeto', 'O testador leva a visão do usuário ao time.']],
    [['Substitui a participação dos desenvolvedores', 'Ele não substitui ninguém.'], ['Evita a necessidade de cumprir normas', 'Em alguns casos, o teste ajuda a cumprir normas.']])
  .ordenar('oque', 'Fluxo da depuração', 'd', 'FL-1.1.2', 'K2', 'Coloque na ordem típica o que acontece depois que um teste dinâmico provoca uma falha.',
    'A depuração reproduz a falha, diagnostica a causa e a corrige. Depois, o teste de confirmação checa a correção e a regressão cuida de efeitos colaterais.',
    [['Reproduzir a falha', 'Sem reproduzir não dá para investigar.'], ['Diagnosticar a causa principal', 'Descobre onde está o defeito.'],
      ['Corrigir a causa', 'Elimina o defeito.'], ['Executar o teste de confirmação', 'Confirma que o problema sumiu.'],
      ['Executar testes de regressão', 'Garante que a correção não quebrou outras partes.']])
  .associar('pontos', 'Princípios de teste', 'd', 'FL-1.3.1', 'K2', 'Associe cada situação ao princípio de teste correspondente.',
    'Cada princípio descreve uma lição: mostrar presença, impossibilidade de exaustão, custo da demora, concentração de defeitos e desgaste dos testes. O princípio do contexto fica de fora desta questão.',
    [['Nenhum defeito achado ainda não prova que o sistema está correto', 'O teste mostra presença, não ausência de defeitos', 'Princípio 1.'],
      ['Testar todas as combinações de entradas é inviável', 'Testes exaustivos são impossíveis', 'Princípio 2.'],
      ['Poucos módulos concentram quase todos os defeitos', 'Os defeitos se agrupam', 'Princípio 4.'],
      ['A mesma suíte, repetida por anos, deixou de achar defeitos novos', 'Os testes se degradam', 'Princípio 5.']], ['Os testes dependem do contexto'])
  .lacunas('aprofundamento', 'Princípios', 'd', 'FL-1.3.1', 'K2', 'Complete a frase sobre os princípios de teste.',
    'Corrigir defeitos já no início evita que eles contaminem os artefatos derivados. E um sistema sem defeitos conhecidos ainda pode não satisfazer o usuário.',
    'Testes {1} economizam tempo e dinheiro, e esperar que um sistema sem defeitos atenda ao usuário é a {2} da ausência de defeitos.',
    [['antecipados', 'É o princípio 3.'], ['falácia', 'É o princípio 7.']], ['antecipados', 'falácia', 'exaustivos', 'regra'])
  .numerica('aprofundamento', 'Teste exaustivo', 'd', 'FL-1.3.1', 'K2', 'Um formulário tem 4 campos, e cada um aceita apenas sim ou não. Quantas combinações existem para testar de forma exaustiva?',
    'Cada campo dobra o número de combinações: 2 vezes 2 vezes 2 vezes 2 resulta em 16. Com mais campos, o número explode, o que mostra por que testar tudo é impossível.',
    16, 0, 'combinações', ['Cada campo tem 2 opções.', '2 x 2 x 2 x 2 = 16.'])
  .curta('pontos', 'Agrupamento', 'd', 'FL-1.3.1', 'K1', 'Qual é o nome do princípio segundo o qual poucos componentes concentram a maioria dos defeitos? Responda com uma palavra que complete: "Os defeitos se ...".',
    'O quarto princípio diz que os defeitos se agrupam. Ele ilustra o princípio de Pareto e alimenta o teste baseado em risco.',
    ['agrupam'], 'A frase do princípio é "os defeitos se agrupam".');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
