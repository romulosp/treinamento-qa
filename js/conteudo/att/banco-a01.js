(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('att', 'a01');

  b.unica('pontos', 'Mapa de histórias', 'f', 'ATT-1.1.1', 'K2', 'O que representa o eixo horizontal de um mapeamento de histórias?',
    'O eixo horizontal representa a ordem de prioridade das histórias, e o vertical a sofisticação da implementação. Isso ajuda a derivar o smoke test.',
    [['A ordem de prioridade das histórias', 'É o significado do eixo horizontal.'], ['A sofisticação da implementação', 'Isso é o eixo vertical.'], ['O custo do projeto', 'Não é o eixo.'], ['O número de testadores', 'Não é o eixo.']])
  .unica('pontos', 'Persona', 'f', 'ATT-1.1.1', 'K2', 'O que é uma persona na engenharia de requisitos?',
    'Persona é um personagem fictício ou arquétipo que ilustra como usuários típicos interagem com o sistema. Ajuda a achar lacunas e critérios de aceite.',
    [['Um arquétipo de usuário que ilustra como o sistema será usado', 'É a definição.'], ['Um tipo de defeito', 'Não é isso.'], ['Uma ferramenta de automação', 'Não é isso.'], ['Um relatório de teste', 'Não é isso.']])
  .unica('oque', 'Elicitação quantitativa', 'm', 'ATT-1.1.2', 'K2', 'Para que tipo de situação o questionário quantitativo é mais adequado?',
    'Ele usa perguntas fechadas e serve a muitos stakeholders, especialmente para critérios de aceite não funcionais. Gera dados numéricos comparáveis.',
    [['Muitos stakeholders e critérios não funcionais', 'É o uso indicado.'], ['Um único stakeholder em conversa aberta', 'Isso é a entrevista.'], ['Escrever código de produção', 'Não é elicitação.'], ['Apenas revisar contratos', 'Não é o foco.']])
  .unica('oque', 'Entrevista qualitativa', 'm', 'ATT-1.1.2', 'K2', 'O que a entrevista qualitativa fornece?',
    'Ela é flexível e traz informações sobre antecedentes, contextos e causas. Dela se derivam critérios de aceite relacionados ao contexto da história.',
    [['Contexto, antecedentes e causas, de onde derivam critérios de aceite', 'É a sua contribuição.'], ['Apenas números exatos', 'Isso é do quantitativo.'], ['Somente código-fonte', 'Não fornece código.'], ['Medições automáticas', 'Não se trata disso.']])
  .unica('oque', 'Casos de uso', 'm', 'ATT-1.1.1', 'K2', 'Como os casos de uso ajudam os testadores?',
    'Eles ajudam a garantir histórias testáveis e bem dimensionadas, a revelar stakeholders esquecidos e a identificar interfaces e pontos de integração. Também mostram a relação entre épicos e histórias.',
    [['Revelando stakeholders esquecidos e pontos de integração', 'É um dos benefícios.'], ['Eliminando a necessidade de histórias', 'Não elimina.'], ['Executando os testes automaticamente', 'Não executam testes.'], ['Substituindo o product owner', 'Não substituem.']])
  .cenario('casos', 'Conflito de critérios', 'd', 'ATT-1.1.2', 'K4', 'Qual etapa da engenharia de requisitos trata do problema?',
    'Conflitos entre stakeholders devem ser identificados, negociados e resolvidos na etapa de negociação e validação. Conflitos esquecidos comprometem o projeto.',
    'Duas áreas do negócio querem regras diferentes para o cancelamento de pedidos, e os critérios de aceite ficaram contraditórios.',
    [['Negociação e validação', 'É a etapa que resolve conflitos.'], ['Documentação apenas', 'Registra, mas não resolve o conflito.'], ['Gestão de configuração apenas', 'Controla mudanças, não negocia.'], ['Nenhuma, o conflito se resolve sozinho', 'Conflitos esquecidos prejudicam o projeto.']])
  .cenario('exemplos', 'Escolha de elicitação', 'd', 'ATT-1.1.2', 'K4', 'Qual técnica de elicitação é mais adequada?',
    'Um grande número de pessoas e um critério não funcional pedem um questionário quantitativo. Ele gera dados numéricos para uma conclusão mensurável.',
    'A equipe precisa de um critério de aceite numérico para tempo de resposta, com opiniões de centenas de usuários.',
    [['Questionário quantitativo', 'Atende a muitos usuários e gera números.'], ['Entrevista qualitativa com uma só pessoa', 'Não escala nem gera números.'], ['Prototipagem sem consulta', 'Não colhe opinião numérica.'], ['Revisão de código', 'Não é elicitação.']])
  .vf('pontos', 'Quem faz requisitos', 'd', 'ATT-1.1.1', 'K2', 'Verdadeiro ou falso: no ágil, as técnicas de engenharia de requisitos são responsabilidade exclusiva do analista de negócios.',
    'No ágil elas são aplicadas durante todo o projeto, com participação de toda a equipe. A abordagem é menos formal e usa feedback contínuo.',
    false, 'Seria verdade em projetos tradicionais formais, mas no ágil toda a equipe participa.', 'O syllabus diz que toda a equipe ágil participa, e não só o analista ou o product owner.')
  .multi('pontos', 'Técnicas de análise', 'd', 'ATT-1.1.1', 'K2', 'Quais itens são técnicas de engenharia de requisitos citadas para analisar histórias e épicos?',
    'Storyboards, personas e diagramas estão entre elas. Profiling de memória não é técnica de requisitos.',
    [['Storyboards', 'Visualizam o fluxo.'], ['Personas', 'Representam tipos de usuário.'], ['Diagramas, como UML e entidade-relacionamento', 'Mostram estrutura e fluxo.']],
    [['Profiling de memória', 'É técnica de desempenho.'], ['Compilação incremental', 'Não é técnica de requisitos.']])
  .multi('pontos', 'Avaliar critérios', 'd', 'ATT-1.1.2', 'K3', 'Quais técnicas podem ser usadas para identificar e avaliar critérios de aceite?',
    'INVEST, SMART e técnicas de teste como valor limite servem para isso. Medir linhas de código não avalia um critério de aceite.',
    [['INVEST', 'Avalia a qualidade da história.'], ['SMART', 'Avalia se o critério é específico e mensurável.'], ['Análise de valor limite', 'Ajuda a especificar limites testáveis.']],
    [['Contar linhas de código', 'Não avalia critérios.'], ['Escolher a cor do botão', 'Não avalia critérios.']])
  .ordenar('oque', 'Etapas da engenharia de requisitos', 'd', 'ATT-1.1.2', 'K2', 'Ordene as etapas da engenharia de requisitos.',
    'Começa-se descobrindo as necessidades, depois registra-se e negocia-se e, por fim, gerencia-se a mudança. A ordem mostra o ciclo de vida do requisito.',
    [['Elicitação', 'Descobrir e entender necessidades.'], ['Documentação', 'Registrar de forma clara.'], ['Negociação e validação', 'Resolver conflitos e validar.'], ['Gestão', 'Controlar as mudanças.']])
  .associar('pontos', 'Técnica e benefício', 'd', 'ATT-1.1.1', 'K2', 'Associe cada técnica a um benefício para o testador.',
    'Cada técnica expõe um tipo de lacuna: de fluxo, de prioridade ou de tipos de usuário. Associá-las ajuda a escolher a certa em cada caso.',
    [['Storyboard', 'Visualizar o fluxo funcional e achar lacunas de lógica', 'Contexto visual.'], ['Mapeamento de histórias', 'Determinar o fluxo básico para o smoke test', 'Prioridade e sofisticação.'], ['Personas', 'Identificar tipos de usuário e critérios', 'Usuários típicos.']], ['Gerar código automaticamente'])
  .lacunas('quando', 'Questionários', 'd', 'ATT-1.1.2', 'K2', 'Complete a frase.',
    'O questionário quantitativo usa perguntas fechadas e gera números, enquanto o qualitativo usa perguntas abertas. O qualitativo serve a menos stakeholders.',
    'O questionário {1} usa perguntas fechadas e gera dados numéricos, e o {2} usa perguntas abertas.',
    [['quantitativo', 'Gera números.'], ['qualitativo', 'Explora o porquê.']], ['quantitativo', 'qualitativo', 'visual', 'técnico'])
  .numerica('casos', 'Pesquisa de satisfação', 'd', 'ATT-1.1.2', 'K3', 'Em um questionário quantitativo, 240 de 300 pessoas respondem que o tempo de resposta é aceitável. Que porcentagem considera aceitável?',
    'Dividindo 240 por 300 obtemos 0,8, ou 80 por cento. Esse número pode virar parte de um critério de aceite não funcional.',
    80, 0, '%', ['240 / 300 = 0,8.', '0,8 x 100 = 80%.'])
  .curta('pontos', 'Siglas de qualidade', 'd', 'ATT-1.1.2', 'K1', 'Qual sigla de seis letras, usada para avaliar a qualidade de histórias de usuário, significa Independente, Negociável, Valiosa, Estimável, Pequena e Testável?',
    'A sigla é INVEST, formada pelas iniciais em inglês dessas características. Ela também pode ajudar a avaliar critérios de aceite.',
    ['INVEST', 'invest'], 'É o INVEST.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoAttA01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
