(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm14');

  b.unica('oque', 'Monitoramento', 'f', 'FL-5.3.2', 'K2', 'Qual é a finalidade do monitoramento de testes?',
    'O monitoramento coleta informações para avaliar o progresso e verificar se os critérios de saída foram cumpridos. O controle usa essas informações para agir.',
    [['Coletar informações para avaliar o progresso e os critérios de saída', 'É o objetivo.'], ['Corrigir os defeitos', 'É depuração.'], ['Escrever os casos de teste', 'É modelagem.'], ['Aprovar o orçamento', 'Não é monitoramento.']])
  .unica('oque', 'Configuração', 'f', 'FL-5.4.1', 'K2', 'O que o gerenciamento de configuração oferece aos testes?',
    'Oferece disciplina para identificar, controlar e rastrear produtos de trabalho como itens de configuração. Também permite voltar a uma linha de base anterior.',
    [['Identificar, controlar e rastrear os produtos de trabalho', 'É o apoio ao teste.'], ['Executar os testes automaticamente', 'Não é função do CM.'], ['Estimar o esforço', 'Não é função.'], ['Substituir a rastreabilidade', 'Ele a mantém.']])
  .unica('pontos', 'Métricas', 'm', 'FL-5.3.1', 'K1', 'A densidade de defeitos é um exemplo de qual tipo de métrica?',
    'Densidade de defeitos, número de defeitos achados e percentual de detecção são métricas de defeitos. Métricas de cobertura e de risco são outros grupos.',
    [['Métrica de defeitos', 'É o grupo certo.'], ['Métrica de cobertura', 'Mede o que foi coberto.'], ['Métrica de custo', 'Mede custos.'], ['Métrica de risco', 'Mede risco residual.']])
  .unica('pontos', 'Controle', 'm', 'FL-5.3.2', 'K2', 'Qual é um exemplo de diretriz de controle de testes?',
    'Repriorizar os testes quando um risco identificado se torna um problema é uma diretriz de controle. Ela usa as informações do monitoramento.',
    [['Repriorizar os testes quando um risco vira um problema', 'Ação corretiva.'], ['Apenas medir o número de testes', 'Isso é monitoramento.'], ['Arquivar o plano', 'Não é controle.'], ['Escrever o relatório de conclusão', 'Pertence à conclusão.']])
  .unica('pontos', 'Relatório de defeito', 'm', 'FL-5.5.1', 'K3', 'Qual é um objetivo típico de um relatório de defeito?',
    'Um relatório dá aos responsáveis informação suficiente para resolver o problema, permite acompanhar a qualidade do produto e traz ideias para melhorar os processos. Os três objetivos estão no syllabus.',
    [['Dar informação suficiente para resolver o problema', 'É o primeiro objetivo.'], ['Substituir o plano de teste', 'Não substitui.'], ['Evitar a correção do defeito', 'O oposto.'], ['Medir o desempenho individual do autor', 'Não é objetivo.']])
  .cenario('caso', 'Tipo de relatório', 'd', 'FL-5.3.2', 'K2', 'Que relatório deve ser preparado?',
    'Ao concluir um nível de teste, prepara-se o relatório de conclusão, com resumo, desvios, métricas, riscos e lições aprendidas. O de progresso é emitido durante o teste.',
    'A equipe concluiu o nível de teste de sistema e os critérios de saída foram atendidos.',
    [['O relatório de conclusão do teste', 'Resume o nível concluído.'], ['Um relatório de progresso diário', 'É emitido durante o teste.'], ['Somente uma mensagem de chat sem registro', 'Não substitui o relatório.'], ['Um plano de teste novo', 'Não é o relatório.']])
  .cenario('exemplos', 'Defeito mal escrito', 'd', 'FL-5.5.1', 'K3', 'O que deve ser acrescentado ao relatório para que ele seja útil?',
    'Para que o defeito seja resolvido, faltam os passos de reprodução, os resultados esperado e real e o ambiente. Sem eles, não é possível reproduzir nem diagnosticar.',
    'O relatório de defeito diz apenas: "A tela de pagamento não funciona". O desenvolvedor não consegue reproduzir o problema.',
    [['Passos para reproduzir, resultado esperado e real, ambiente e evidências', 'Dados necessários.'], ['Somente um adjetivo mais forte', 'Não adianta.'], ['O nome do desenvolvedor responsável pela falha', 'Não é o que falta.'], ['A estimativa de esforço do projeto', 'Não é do relatório.']])
  .vf('pontos', 'Frequência de relatórios', 'd', 'FL-5.3.2', 'K2', 'Verdadeiro ou falso: relatórios de progresso para pessoas da mesma equipe costumam ser frequentes e informais.',
    'Quanto mais próximo o público, mais frequente e informal o relatório. Relatórios de projeto concluído seguem um modelo definido e são emitidos uma vez.',
    true, 'O formato se adapta ao público.', 'Seria falso se todo relatório fosse formal, mas isso depende do contexto.')
  .multi('pontos', 'Conteúdo do defeito', 'd', 'FL-5.5.1', 'K3', 'Quais itens fazem parte de um relatório de defeito de teste dinâmico?',
    'O relatório traz identificador, título, descrição para reprodução, resultados esperado e real, severidade, prioridade e status. O código-fonte inteiro não faz parte.',
    [['Resultados esperado e real', 'Dados essenciais.'], ['Severidade e prioridade de correção', 'Classificação.'], ['Identificação do objeto de teste e do ambiente', 'Contexto.']],
    [['O código-fonte completo do sistema', 'Não faz parte.'], ['O currículo do testador', 'Não faz parte.']])
  .multi('aprofundamento', 'Comunicação de status', 'd', 'FL-5.3.3', 'K2', 'Quais são meios de comunicar o status do teste?',
    'O status pode ser comunicado de forma verbal, por painéis, por canais eletrônicos, por documentação online ou por relatórios formais. A escolha depende do contexto e do público.',
    [['Painéis de CI/CD e gráficos de burn-down', 'Painéis.'], ['Comunicação verbal com a equipe', 'Verbal.'], ['Relatórios de teste formais', 'Formais.']],
    [['Silêncio até o fim do projeto', 'Não comunica.'], ['Somente rumores', 'Não é meio.']])
  .ordenar('pontos', 'Fluxo de defeitos', 'd', 'FL-5.5.1', 'K2', 'Ordene o fluxo típico de gerenciamento de um defeito.',
    'O fluxo vai do registro da anomalia ao fechamento do relatório. No meio, ela é analisada, classificada e recebe uma resposta.',
    [['Registrar a anomalia', 'Início do fluxo.'], ['Analisar a anomalia', 'Entender o que é.'], ['Classificar', 'Definir severidade e tipo.'], ['Decidir a resposta, como consertar ou manter', 'Escolher o tratamento.'], ['Fechar o relatório de defeito', 'Fim do fluxo.']])
  .associar('pontos', 'Métricas', 'd', 'FL-5.3.1', 'K1', 'Associe cada exemplo ao grupo de métricas.',
    'As métricas se agrupam em progresso, defeitos, cobertura, risco, custo e qualidade do produto. O exemplo indica o grupo.',
    [['Casos executados e não executados', 'Progresso do teste', 'Mostra andamento.'], ['Densidade de defeitos', 'Defeitos', 'Mede defeitos por tamanho.'],
      ['Cobertura de requisitos', 'Cobertura', 'Mede o coberto.'], ['Nível de risco residual', 'Risco', 'Mede o que sobra.']], ['Custo de licenças'])
  .lacunas('pontos', 'Linha de base', 'd', 'FL-5.4.1', 'K2', 'Complete a frase sobre gerenciamento de configuração.',
    'Um item aprovado para teste vira uma linha de base e só muda por controle formal. Assim é possível reproduzir resultados antigos.',
    'Quando um item de configuração é aprovado para teste, ele vira uma {1}, que só pode ser alterada por um controle formal de {2}.',
    [['linha de base', 'Também chamada de baseline.'], ['alterações', 'Controle de mudanças.']], ['linha de base', 'alterações', 'risco', 'versão'])
  .numerica('casos', 'Taxa de aprovação', 'd', 'FL-5.3.1', 'K1', 'Foram executados 120 casos de teste e 90 passaram. Qual é o percentual de casos aprovados entre os executados?',
    'Dividindo 90 por 120 obtém-se 0,75, ou 75%. Os outros 30 casos falharam.',
    75, 0, '%', ['90 / 120 = 0,75.', '0,75 x 100 = 75%.'])
  .curta('oque', 'Sigla', 'd', 'FL-5.4.1', 'K1', 'Qual é a sigla em inglês do gerenciamento de configuração?',
    'CM vem de Configuration Management. Ele garante identificação, controle e rastreabilidade dos itens.',
    ['CM'], 'Configuration Management é gerenciamento de configuração.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM14 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
