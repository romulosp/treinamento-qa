(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm11');

  b.unica('oque', 'Plano de teste', 'f', 'FL-5.1.1', 'K2', 'Qual é uma finalidade do plano de teste?',
    'O plano descreve objetivos, recursos e processos e serve de meio de comunicação com a equipe e os stakeholders. Ele também mostra se o teste segue a política e a estratégia da organização.',
    [['Servir de meio de comunicação com a equipe e com os stakeholders', 'É uma das finalidades listadas.'], ['Substituir a execução dos testes', 'O plano não executa.'], ['Garantir que não haverá defeitos', 'Nenhum documento garante isso.'], ['Registrar os defeitos encontrados', 'Isso é relatório de defeitos.']])
  .unica('oque', 'DoR e DoD', 'f', 'FL-5.1.3', 'K2', 'No desenvolvimento ágil, como se chamam os critérios de saída?',
    'Os critérios de saída são chamados de Definição de Feito (DoD). Os de entrada para uma história são a Definição de Pronto (DoR).',
    [['Definição de Feito (DoD)', 'É o nome ágil dos critérios de saída.'], ['Definição de Pronto (DoR)', 'É o nome dos critérios de entrada.'], ['Plano de liberação', 'Não é o nome.'], ['Linha de base', 'É um conceito de configuração.']])
  .unica('pontos', 'Planejamento de liberação', 'm', 'FL-5.1.2', 'K1', 'Qual contribuição do testador faz parte do planejamento de liberação?',
    'No planejamento da liberação, o testador participa da escrita de histórias e critérios de aceite testáveis, da análise de risco e da estimativa. Também ajuda a definir a abordagem de teste da versão.',
    [['Participar da escrita de histórias e critérios de aceite testáveis', 'Contribuição típica.'], ['Executar todos os testes de regressão da versão', 'Não é planejamento.'], ['Corrigir os defeitos das histórias', 'É tarefa de desenvolvimento.'], ['Aprovar o orçamento da empresa', 'Não é papel do testador.']])
  .unica('pontos', 'Estimativa', 'm', 'FL-5.1.4', 'K3', 'Qual técnica de estimativa usa cartões numerados e é uma variante do Wideband Delphi?',
    'O Planning Poker usa cartões com números que representam o tamanho do esforço. Os participantes estimam e discutem até chegar a um consenso.',
    [['Planning Poker', 'É a variante ágil do Wideband Delphi.'], ['Estimativa de três pontos', 'Usa o, m e p.'], ['Estimativa baseada em índices', 'Usa dados históricos.'], ['Extrapolação', 'Projeta medidas atuais.']])
  .unica('pontos', 'Critério de saída', 'm', 'FL-5.1.3', 'K2', 'Em que situação o esgotamento do orçamento pode ser considerado critério de saída válido?',
    'Mesmo sem atingir outros critérios, pode ser aceitável encerrar o teste se os stakeholders analisaram e aceitaram o risco. Sem essa aceitação, é só um problema.',
    [['Quando os stakeholders analisaram e aceitaram o risco de operar com menos teste', 'É a condição do syllabus.'], ['Sempre, automaticamente', 'Exige aceite do risco.'], ['Nunca, em nenhuma situação', 'Pode ser válido.'], ['Somente quando todos os defeitos foram corrigidos', 'Aí outros critérios já foram atendidos.']])
  .cenario('exemplos', 'Escolha da técnica de estimativa', 'd', 'FL-5.1.4', 'K3', 'Qual técnica de estimativa a equipe está usando?',
    'Usar a média do esforço das três iterações anteriores é extrapolação, adequada a ciclos iterativos. A técnica projeta o trabalho restante com base nas medições do próprio projeto.',
    'Um time ágil estima o esforço de teste da próxima iteração como a média do esforço das três últimas iterações.',
    [['Extrapolação', 'Projeta medições do projeto atual.'], ['Estimativa baseada em índices', 'Usa dados de outros projetos.'], ['Wideband Delphi', 'Usa consenso de especialistas.'], ['Estimativa de três pontos', 'Usa o, m e p.']])
  .cenario('caso', 'Critérios de entrada não atendidos', 'd', 'FL-5.1.3', 'K2', 'Qual é a consequência provável?',
    'Quando os critérios de entrada não são atendidos, a atividade tende a ser mais difícil, demorada, cara e arriscada. É melhor resolver ou replanejar antes de começar.',
    'A equipe começou o teste de sistema sem o ambiente pronto e sem dados de teste, apesar de esses itens serem critérios de entrada.',
    [['A atividade fica mais difícil, demorada, cara e arriscada', 'É o efeito descrito.'], ['O teste fica mais barato', 'O contrário.'], ['Não há impacto relevante', 'Há impacto.'], ['O teste torna-se desnecessário', 'Não.']])
  .vf('aprofundamento', 'Precisão', 'd', 'FL-5.1.4', 'K3', 'Verdadeiro ou falso: a estimativa de tarefas pequenas costuma ser mais precisa do que a de tarefas grandes.',
    'Estimar tarefas pequenas é mais preciso, e por isso tarefas grandes devem ser decompostas. Ainda assim, toda estimativa está sujeita a erro.',
    true, 'A decomposição reduz a incerteza de cada parte.', 'Seria falso se o tamanho não afetasse a precisão, mas ele afeta.')
  .multi('pontos', 'Conteúdo do plano', 'd', 'FL-5.1.1', 'K2', 'Quais itens fazem parte do conteúdo típico de um plano de teste?',
    'O plano inclui contexto, riscos, abordagem, stakeholders e cronograma. Resultados reais da execução ficam nos registros e relatórios.',
    [['Registro de riscos', 'Riscos do produto e do projeto.'], ['Abordagem de teste, com níveis, tipos e técnicas', 'Parte central.'], ['Orçamento e cronograma', 'Fazem parte.']],
    [['Registros de execução de cada teste', 'São produtos da execução.'], ['Código-fonte do produto', 'Não faz parte.']])
  .multi('aprofundamento', 'Critérios de entrada', 'd', 'FL-5.1.3', 'K2', 'Quais são critérios de entrada típicos?',
    'Critérios de entrada tratam de recursos, material de teste e qualidade inicial. Cobertura alcançada é critério de saída.',
    [['Disponibilidade de ambientes e dados de teste', 'Recursos.'], ['Disponibilidade de requisitos testáveis', 'Material de teste.'], ['Testes de fumaça aprovados', 'Qualidade inicial.']],
    [['Nível de cobertura alcançado', 'É critério de saída.'], ['Número de defeitos não resolvidos ao final', 'É critério de saída.']])
  .ordenar('pontos', 'Wideband Delphi', 'd', 'FL-5.1.4', 'K3', 'Ordene as etapas do Wideband Delphi.',
    'Cada especialista estima sozinho e as estimativas são reunidas. Se houver divergência, discute-se e se reestima, repetindo até o consenso.',
    [['Cada especialista estima isoladamente', 'Evita influência.'], ['Os resultados são reunidos', 'Compara as estimativas.'], ['Quando há desvios fora da faixa, discute-se', 'Troca de feedback.'],
      ['Cada especialista reestima isoladamente', 'Nova rodada.'], ['Repete-se até chegar a um consenso', 'Encerra o processo.']])
  .associar('pontos', 'Técnicas de estimativa', 'd', 'FL-5.1.4', 'K2', 'Associe cada técnica à sua descrição.',
    'Cada técnica tem uma base: dados históricos, medições atuais, consenso de especialistas ou três estimativas ponderadas. Reconheça a técnica pela base de dados.',
    [['Baseada em índices', 'Usa proporções de projetos anteriores', 'Ex.: razão 3 para 2.'], ['Extrapolação', 'Projeta o restante com medições do projeto atual', 'Ex.: média das três últimas iterações.'],
      ['Wideband Delphi', 'Especialistas estimam e debatem até o consenso', 'Planning Poker é uma variante.'], ['Três pontos', 'Combina estimativas otimista, provável e pessimista', 'E é (o + 4m + p) / 6.']], ['Priorização por risco'])
  .lacunas('pontos', 'Três pontos', 'd', 'FL-5.1.4', 'K3', 'Complete a explicação da fórmula de três pontos.',
    'Na fórmula, o é a estimativa otimista, m a mais provável e p a pessimista. A estimativa final pondera o m com peso quatro.',
    'Na estimativa de três pontos, m é a estimativa mais {1} e p é a mais {2}.',
    [['provável', 'É o m de "most likely".'], ['pessimista', 'É o p.']], ['provável', 'pessimista', 'otimista', 'rápida'])
  .numerica('casos', 'Estimativa de três pontos', 'd', 'FL-5.1.4', 'K3', 'As estimativas de um especialista são otimista 4, mais provável 10 e pessimista 22 (em homens-hora). Qual é a estimativa final E pela fórmula (o + 4m + p) / 6?',
    'Substituindo, E é (4 + 40 + 22) dividido por 6. O resultado é 66 dividido por 6, ou seja, 11.',
    11, 0, 'homens-hora', ['4 + 4 x 10 + 22 = 66.', '66 / 6 = 11.'])
  .curta('pontos', 'Sigla', 'd', 'FL-5.1.3', 'K1', 'Qual é a sigla, em inglês, da Definição de Pronto, que são os critérios de entrada de uma história no ágil?',
    'DoR vem de Definition of Ready. Ela define o que uma história precisa ter para iniciar o desenvolvimento ou o teste.',
    ['DoR'], 'Definition of Ready é a definição de pronto.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM11 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
