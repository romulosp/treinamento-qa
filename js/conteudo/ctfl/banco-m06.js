(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm06');

  b.unica('oque', 'Feedback antecipado', 'f', 'FL-3.2.1', 'K1', 'Qual é um benefício do feedback antecipado e frequente dos stakeholders?',
    'Ele revela cedo os mal-entendidos de requisitos e evita retrabalho dispendioso. Também ajuda o time a focar no que agrega mais valor.',
    [['Evitar mal-entendidos sobre requisitos e retrabalho caro', 'Corrige o rumo cedo.'], ['Eliminar a necessidade de testes', 'O feedback não substitui testes.'],
      ['Garantir que o produto nunca mude', 'O objetivo é lidar bem com a mudança.'], ['Reduzir a participação dos usuários', 'É o contrário.']])
  .unica('pontos', 'Função de moderador', 'f', 'FL-3.2.3', 'K1', 'Qual função garante o andamento eficaz das reuniões de revisão, com mediação e gestão de tempo?',
    'O moderador, também chamado de facilitador, conduz a reunião e mantém o ambiente seguro. O relator registra e o autor corrige o produto.',
    [['Moderador', 'Facilita a reunião.'], ['Relator', 'Registra as informações.'], ['Autor', 'Cria e corrige o produto.'], ['Gerente', 'Decide o que revisar e dá recursos.']])
  .unica('pontos', 'Atividades da revisão', 'm', 'FL-3.2.2', 'K2', 'Em qual atividade cada revisor avalia sozinho o produto e registra anomalias, recomendações e perguntas?',
    'Na revisão individual, cada revisor aplica técnicas, como listas de verificação, e anota o que encontra. A discussão fica para a comunicação e análise.',
    [['Revisão individual', 'Cada um revisa por conta própria.'], ['Planejamento', 'Define o escopo.'], ['Correção e relatório', 'Trata de defeitos e resultados.'], ['Início da revisão', 'Garante que todos estejam preparados.']])
  .unica('pontos', 'Tipos de revisão', 'm', 'FL-3.2.4', 'K2', 'Qual tipo de revisão é o mais formal e segue o processo genérico completo?',
    'A inspeção é a mais formal e usa métricas para melhorar o ciclo de vida. O walkthrough e a revisão informal são menos rígidos.',
    [['Inspeção', 'Segue todo o processo e coleta métricas.'], ['Revisão informal', 'Não segue processo definido.'], ['Walkthrough', 'É conduzido pelo autor.'], ['Revisão técnica', 'É liderada por um moderador, mas menos formal que a inspeção.']])
  .unica('pontos', 'Fatores de sucesso', 'm', 'FL-3.2.5', 'K1', 'Qual é um fator de sucesso para revisões?',
    'Definir objetivos claros e critérios de saída mensuráveis aumenta as chances de sucesso. Avaliar os participantes nunca deve ser objetivo.',
    [['Definir objetivos claros e critérios de saída mensuráveis', 'Direciona a revisão.'], ['Avaliar o desempenho dos autores', 'Não deve ser objetivo.'],
      ['Revisar todo o produto de uma vez', 'Partes pequenas funcionam melhor.'], ['Evitar o apoio da gerência', 'O apoio é fator de sucesso.']])
  .cenario('caso', 'Escolha do tipo', 'd', 'FL-3.2.4', 'K2', 'Qual tipo de revisão é mais adequado?',
    'Quando há exigência legal e necessidade de trilha de auditoria, a inspeção traz formalidade e métricas. Uma revisão informal não deixa registro.',
    'Um sistema de dosagem de medicamentos precisa de revisão da especificação com registro formal, métricas e critérios de saída, por exigência regulatória.',
    [['Inspeção', 'É o tipo mais formal.'], ['Revisão informal', 'Não gera resultado documentado.'], ['Conversa de corredor', 'Não deixa trilha.'], ['Retrospectiva', 'É outra atividade.']])
  .cenario('exemplos', 'Papéis na revisão', 'd', 'FL-3.2.3', 'K1', 'Quem assume o papel de relator?',
    'O relator reúne as anomalias dos revisores e registra decisões na reunião. O moderador conduz e o autor corrige.',
    'Durante a reunião de revisão, Paula anota as anomalias levantadas, as decisões tomadas e os novos pontos que surgem.',
    [['Paula atua como relator', 'Registra as informações da revisão.'], ['Paula atua como autora', 'Autor cria o produto.'], ['Paula atua como moderadora', 'O moderador conduz.'], ['Paula atua como gerente', 'O gerente dá recursos.']])
  .vf('aprofundamento', 'Autor na inspeção', 'd', 'FL-3.2.3', 'K1', 'Verdadeiro ou falso: em uma inspeção, o autor do produto pode atuar como líder ou relator da revisão.',
    'Na inspeção o autor não pode ser líder nem relator. Isso preserva a independência do processo.',
    false, 'Seria verdade em revisões informais, mas não na inspeção.', 'O syllabus proíbe o autor nesses papéis na inspeção.')
  .multi('pontos', 'Atividades', 'd', 'FL-3.2.2', 'K2', 'Quais destas são atividades do processo de revisão?',
    'O processo genérico tem planejamento, início, revisão individual, comunicação e análise e correção e relatório. Execução de testes dinâmicos não é uma delas.',
    [['Planejamento', 'Define escopo e critérios.'], ['Comunicação e análise de problemas', 'Decide status e ações.'], ['Correção e relatório', 'Gera relatórios de defeitos.']],
    [['Execução de testes de regressão', 'Não faz parte da revisão.'], ['Compilação do código', 'Não é atividade de revisão.']])
  .multi('aprofundamento', 'Fatores de sucesso', 'd', 'FL-3.2.5', 'K1', 'Quais são fatores de sucesso para revisões?',
    'Preparação, treinamento e partes pequenas ajudam. Pressionar os revisores ou avaliar pessoas atrapalha.',
    [['Fornecer tempo suficiente para a preparação', 'Revisores precisam se preparar.'], ['Realizar revisões em partes pequenas', 'Mantém a concentração.'], ['Treinar os participantes em suas funções', 'Todos sabem o que fazer.']],
    [['Usar a revisão para avaliar o desempenho dos participantes', 'Nunca deve ser objetivo.'], ['Revisar o documento inteiro em uma única sessão', 'Perde-se a concentração.']])
  .ordenar('pontos', 'Processo de revisão', 'd', 'FL-3.2.2', 'K2', 'Ordene as atividades do processo de revisão.',
    'O processo começa no planejamento e termina na correção e relatório. A revisão individual precede a discussão.',
    [['Planejamento', 'Define escopo e critérios de saída.'], ['Início da revisão', 'Todos entendem funções e recebem o material.'], ['Revisão individual', 'Cada revisor registra anomalias.'],
      ['Comunicação e análise de problemas', 'Discute status e ações.'], ['Correção e relatório', 'Corrige defeitos e relata resultados.']])
  .associar('pontos', 'Funções', 'd', 'FL-3.2.3', 'K1', 'Associe cada função da revisão à sua responsabilidade.',
    'Cada função tem uma entrega clara. O gerente dá recursos, o autor produz, o moderador facilita e o relator registra.',
    [['Gerente', 'Decide o que revisar e dá recursos', 'Provê equipe e tempo.'], ['Autor', 'Cria e corrige o produto em análise', 'É dono do produto.'],
      ['Moderador', 'Garante reuniões eficazes e ambiente seguro', 'Também chamado de facilitador.'], ['Relator', 'Registra anomalias e decisões', 'Também chamado de registrador.']], ['Escolhe o tipo de ferramenta'])
  .lacunas('pontos', 'Tipos e foco', 'd', 'FL-3.2.4', 'K2', 'Complete a frase sobre tipos de revisão.',
    'O walkthrough é conduzido pelo autor e a revisão técnica busca consenso técnico. A revisão informal não segue processo definido.',
    'No {1}, quem conduz é o autor; na revisão {2}, os revisores são tecnicamente qualificados e liderados por um moderador.',
    [['walkthrough', 'É conduzido pelo autor.'], ['técnica', 'Foca decisões técnicas.']], ['walkthrough', 'técnica', 'informal', 'inspeção'])
  .numerica('casos', 'Divisão em partes', 'd', 'FL-3.2.5', 'K1', 'Um documento tem 120 páginas e a equipe decide revisar no máximo 15 páginas por sessão. Quantas sessões de revisão serão necessárias?',
    'Dividir 120 por 15 dá 8 sessões. Partes pequenas mantêm a concentração dos revisores.',
    8, 0, 'sessões', ['120 / 15 = 8.'])
  .curta('pontos', 'Revisão formal', 'd', 'FL-3.2.4', 'K1', 'Qual é o nome do tipo de revisão mais formal, cujo objetivo principal é encontrar o número máximo de anomalias?',
    'A inspeção segue o processo completo e coleta métricas. É o tipo mais formal de revisão.',
    ['inspeção', 'inspecao'], 'Inspeção é o tipo mais formal de revisão.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
