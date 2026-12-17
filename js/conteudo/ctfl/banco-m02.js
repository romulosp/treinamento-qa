(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm02');

  b.unica('pontos', 'Análise de teste', 'f', 'FL-1.4.1', 'K2', 'Qual pergunta a atividade de análise de teste responde?',
    'A análise identifica o que testar a partir da base de teste, com critérios de cobertura mensuráveis. A modelagem responde como testar.',
    [['O que testar?', 'A análise define as condições de teste.'], ['Como testar?', 'Essa é a pergunta da modelagem.'],
      ['Quem vai corrigir?', 'Isso pertence à depuração.'], ['Quando liberar?', 'É uma decisão de gerenciamento.']])
  .unica('pontos', 'Papéis no teste', 'f', 'FL-1.4.5', 'K2', 'Qual papel é responsável principalmente por planejamento, monitoramento, controle e conclusão do teste?',
    'O papel de gerenciamento de teste cuida da visão geral do processo. O testador cuida do lado técnico: análise, modelagem, implementação e execução.',
    [['Gerenciamento de teste', 'Concentra planejamento, controle e conclusão.'], ['Testador', 'O testador foca nas atividades técnicas.'],
      ['Desenvolvedor', 'Não é um papel de teste do syllabus.'], ['Auditor', 'Não é um papel do syllabus.']])
  .unica('pontos', 'Testware', 'm', 'FL-1.4.3', 'K2', 'Qual item é produto de trabalho da implementação de teste?',
    'A implementação cria ou obtém o que é necessário para rodar: procedimentos, scripts, conjuntos e dados de teste, além do ambiente. Casos de teste nascem na modelagem.',
    [['Scripts de teste automatizados', 'Fazem parte dos produtos da implementação.'], ['Itens de cobertura', 'Pertencem à modelagem.'],
      ['Relatório de conclusão', 'É produto da conclusão.'], ['Registro de riscos', 'É produto do planejamento.']])
  .unica('pontos', 'Rastreabilidade', 'm', 'FL-1.4.4', 'K2', 'Qual é um benefício direto da rastreabilidade entre base de teste e testware?',
    'Com os vínculos, dá para medir a cobertura de requisitos, avaliar o risco residual e analisar o impacto de mudanças. Ela não elimina a necessidade de executar testes.',
    [['Avaliar a cobertura dos requisitos pelos casos de teste', 'É o exemplo central do syllabus.'], ['Dispensar a execução dos testes', 'A execução continua sendo necessária.'],
      ['Impedir que o requisito mude', 'Ela ajuda a lidar com a mudança.'], ['Garantir que não existam defeitos', 'Nenhum recurso garante isso.']])
  .unica('oque', 'Equipe completa', 'm', 'FL-1.5.2', 'K1', 'O que caracteriza a abordagem de equipe completa?',
    'Qualquer integrante com a habilidade necessária pode fazer qualquer tarefa, e todos são responsáveis pela qualidade. A prática vem da Extreme Programming.',
    [['Todos são responsáveis pela qualidade e podem executar tarefas conforme suas habilidades', 'É a definição do syllabus.'],
      ['Só testadores são responsáveis pela qualidade', 'Isso contradiz a abordagem.'], ['A equipe se divide em silos de teste e desenvolvimento', 'É o oposto da colaboração pretendida.'],
      ['Testadores independentes são obrigatórios', 'A abordagem não exige isso.']])
  .cenario('casos', 'Rastreabilidade em ação', 'd', 'FL-1.4.4', 'K2', 'Qual recurso permite achar rapidamente os casos de teste afetados?',
    'A rastreabilidade entre requisitos e casos de teste mostra o impacto da mudança. Sem ela, a equipe teria de ler todos os casos.',
    'O requisito de frete grátis mudou de R$ 80 para R$ 100 e a equipe precisa saber quais casos de teste devem ser atualizados.',
    [['A rastreabilidade entre o requisito e os casos de teste', 'Liga o requisito aos testes afetados.'], ['Uma nova suíte exaustiva', 'Testar tudo é impossível.'],
      ['O relatório de conclusão do último projeto', 'Ele resume o passado, não liga casos a requisitos.'], ['A independência dos testes', 'Independência não localiza casos.']])
  .cenario('casos', 'Escolhendo a independência', 'd', 'FL-1.5.3', 'K2', 'Qual é a melhor justificativa para a escolha?',
    'Testadores externos reconhecem outros tipos de falhas por terem outro viés e visão técnica. A independência muito alta é típica de contextos críticos.',
    'Um fabricante de dispositivos médicos exige que o sistema de segurança seja testado por uma empresa de fora da organização.',
    [['Testadores externos têm independência muito alta e outra perspectiva, útil em sistemas críticos', 'Corresponde ao nível mais alto de independência.'],
      ['Testadores externos conhecem melhor o código que os autores', 'Familiaridade não é o benefício da independência.'],
      ['Isso elimina qualquer necessidade de testes de componente', 'Os testes de componente continuam sendo úteis.'],
      ['Isso garante que não haverá defeitos', 'Nada garante isso.']])
  .vf('aprofundamento', 'Independência', 'd', 'FL-1.5.3', 'K2', 'Verdadeiro ou falso: a independência dos testes substitui a familiaridade com o código, por isso os desenvolvedores não devem testar o que escrevem.',
    'A independência dá outro olhar, mas não substitui a familiaridade. Desenvolvedores encontram muitos defeitos no próprio código.',
    false, 'Seria verdade só se a independência fosse sempre melhor, o que o syllabus nega.', 'Os dois olhares se complementam; por isso o ideal é combinar níveis de independência.')
  .multi('pontos', 'Fatores de contexto', 'd', 'FL-1.4.2', 'K2', 'Quais fatores de contexto influenciam o processo de teste?',
    'Stakeholders, equipe, domínio de negócio, aspectos técnicos, restrições, fatores organizacionais, ciclo de vida e ferramentas moldam o processo. A cor do logotipo não faz parte.',
    [['Domínio do negócio e criticidade do objeto de teste', 'Aparece como fator contextual.'], ['Restrições de escopo, tempo e orçamento', 'Restrições do projeto contam.'],
      ['Ciclo de vida de desenvolvimento adotado', 'Muda o escopo e o momento dos testes.']],
    [['A cor do logotipo do produto', 'Nada tem a ver com o contexto de teste.'], ['O nome do cliente', 'Não é um fator listado.']])
  .multi('oque', 'Atividades e produtos', 'd', 'FL-1.4.3', 'K2', 'Quais pares de atividade e produto de trabalho estão corretos?',
    'Planejamento gera plano e riscos, modelagem gera casos e itens de cobertura, conclusão gera o relatório. Já os registros de teste vêm da execução.',
    [['Planejamento: plano de testes', 'O plano é produto do planejamento.'], ['Modelagem: casos de teste priorizados', 'Casos nascem na modelagem.'],
      ['Conclusão: relatório de conclusão do teste', 'Resume o resultado ao final.']],
    [['Execução: critérios de saída', 'Os critérios fazem parte do plano.'], ['Análise: scripts automatizados', 'Scripts vêm da implementação.']])
  .ordenar('pontos', 'Atividades do processo', 'd', 'FL-1.4.1', 'K2', 'Ordene as atividades na sequência lógica típica, lembrando que na prática elas podem se sobrepor.',
    'A ordem lógica começa no planejamento e termina na conclusão. Na prática, as atividades se repetem e se sobrepõem.',
    [['Planejamento', 'Define objetivos e abordagem.'], ['Análise', 'Descobre o que testar.'], ['Modelagem', 'Define como testar.'],
      ['Implementação', 'Prepara os testes para rodar.'], ['Execução', 'Roda e registra resultados.'], ['Conclusão', 'Encerra e registra lições aprendidas.']])
  .associar('pontos', 'Testware por atividade', 'd', 'FL-1.4.3', 'K2', 'Associe cada produto de trabalho à atividade que o gera.',
    'Produtos de trabalho apontam a atividade: plano no planejamento, condições na análise, casos na modelagem, relatório de defeitos na execução. A conclusão aparece como distrator nesta questão.',
    [['Plano de testes', 'Planejamento', 'É o principal produto dessa atividade.'], ['Condições de teste priorizadas', 'Análise', 'Resultam da análise da base.'],
      ['Casos de teste e cartas de teste', 'Modelagem', 'Nascem na modelagem.'], ['Registros de teste e relatórios de defeito', 'Execução', 'São gerados ao rodar os testes.']], ['Conclusão'])
  .lacunas('pontos', 'Papéis e habilidades', 'd', 'FL-1.5.1', 'K2', 'Complete a frase sobre habilidades e papéis.',
    'Boa comunicação ajuda a relatar defeitos sem ofender, e atenção aos detalhes ajuda a achar os defeitos difíceis. Já o papel de gerenciamento cuida do planejamento.',
    'A habilidade de {1} é crucial porque testadores costumam dar más notícias, e o papel de {2} de teste cuida do planejamento e do controle.',
    [['comunicação', 'Evita que a crítica ao produto vire crítica à pessoa.'], ['gerenciamento', 'Cuida de planejar, controlar e concluir.']], ['comunicação', 'gerenciamento', 'automação', 'execução'])
  .numerica('casos', 'Cobertura de rastreabilidade', 'd', 'FL-1.4.4', 'K2', 'Um projeto tem 24 requisitos e 18 deles estão ligados a pelo menos um caso de teste. Qual é a cobertura de requisitos, em percentual?',
    'A cobertura é a razão entre requisitos cobertos e total: 18 dividido por 24 é 0,75, ou 75%. Os 6 requisitos restantes não têm teste e precisam de atenção.',
    75, 0, '%', ['18 / 24 = 0,75.', '0,75 x 100 = 75%.'])
  .curta('oque', 'Testware', 'd', 'FL-1.4.3', 'K1', 'Qual é o nome do conjunto de produtos de trabalho criados pelas atividades de teste, como casos, scripts, dados e relatórios?',
    'Testware é o termo para os produtos de trabalho de teste. Seu gerenciamento por configuração garante consistência e integridade.',
    ['testware'], 'Testware é o nome dado aos produtos de trabalho das atividades de teste.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
