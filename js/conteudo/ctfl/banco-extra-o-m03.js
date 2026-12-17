// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm03', 200);

  b.unica('oque', 'Ciclo de vida e teste', 'd', 'FL-2.1.1', 'K2', 'Uma equipe que trabalhava em fases sequenciais passa a entregar um incremento a cada duas semanas. O que muda de forma mais direta na rotina de teste?',
    'O teste deixa de ser uma etapa final e passa a acontecer em cada iteração, junto do desenvolvimento. Por isso a regressão e o feedback rápido ganham peso.',
    [['As atividades de teste se repetem em cada iteração, em paralelo ao desenvolvimento', 'É a consequência típica de ciclos curtos e iterativos.'],
      ['O teste passa a ocorrer só depois da última iteração', 'Isso descreve o modelo sequencial, não o iterativo.'],
      ['Deixa de existir planejamento de teste', 'O planejamento continua, só que em ciclos menores.'],
      ['Os testadores deixam de falar com os desenvolvedores', 'A colaboração aumenta nesse tipo de ciclo.']]);
  b.unica('oque', 'Boas práticas', 'd', 'FL-2.1.2', 'K2', 'Em um projeto no modelo em V, a testadora quer começar a pensar nos testes de sistema o quanto antes. Qual momento está de acordo com as boas práticas?',
    'Boas práticas dizem que a análise e a modelagem dos testes de um nível começam durante a atividade de desenvolvimento correspondente. Para o teste de sistema, isso é a fase de requisitos.',
    [['Durante a fase de levantamento e especificação dos requisitos', 'Os requisitos são a base do teste de sistema e já permitem derivar condições.'],
      ['Só depois que o código estiver integrado', 'Isso atrasa a detecção de defeitos nos requisitos.'],
      ['Apenas ao receber o sistema completo', 'Perde-se a chance de revisar requisitos cedo.'],
      ['Depois da entrega ao cliente', 'Aí já é tarde para influenciar o projeto.']]);
  b.unica('oque', 'Test-first', 'd', 'FL-2.1.3', 'K2', 'Um time escreve exemplos de uso com o dono do produto, no formato Dado, Quando, Então, antes de programar. Esses exemplos viram testes automatizados. Qual abordagem é essa?',
    'O BDD parte de comportamentos descritos em linguagem próxima ao negócio e os transforma em testes executáveis. Os exemplos orientam o que será construído.',
    [['BDD, desenvolvimento orientado por comportamento', 'Cenários em linguagem natural guiam a implementação.'],
      ['TDD puro, com testes unitários escritos só por desenvolvedores', 'O TDD parte de testes técnicos de unidade.'],
      ['Teste exploratório', 'Não há roteiro prévio nesse tipo de teste.'],
      ['Teste de carga', 'O foco aqui é comportamento, não volume.']]);
  b.unica('oque', 'DevOps', 'd', 'FL-2.1.4', 'K2', 'Com a esteira de entrega contínua, cada alteração é compilada e testada automaticamente. Qual benefício isso traz ao teste?',
    'A esteira devolve feedback rápido sobre cada mudança e reduz o risco de regressão. Mesmo assim, ainda há espaço para testes manuais onde fazem sentido.',
    [['Feedback rápido sobre a qualidade de cada alteração', 'É a vantagem central da integração contínua.'],
      ['Elimina qualquer teste manual', 'Alguns testes continuam sendo melhor feitos à mão.'],
      ['Garante ausência de defeitos', 'Nenhuma automação garante isso.'],
      ['Dispensa a análise de riscos', 'O risco ainda orienta o que testar.']]);
  b.unica('oque', 'Shift-left', 'd', 'FL-2.1.5', 'K2', 'Qual atividade é um exemplo de antecipar o teste, o chamado shift-left?',
    'Antecipar o teste é trazer atividades de verificação para o começo do ciclo. Revisar requisitos antes de codificar é o exemplo mais claro.',
    [['Revisar as histórias com a equipe antes de iniciar a codificação', 'Defeitos achados antes do código custam menos.'],
      ['Planejar a regressão só para a semana da entrega', 'Isso empurra o teste para o fim.'],
      ['Esperar o sistema pronto para escrever os casos', 'É o oposto de antecipar.'],
      ['Adiar o teste de desempenho para a produção', 'Descobrir tarde aumenta o custo.']]);
  b.unica('oque', 'Retrospectivas', 'd', 'FL-2.1.6', 'K2', 'Ao fim da iteração, a equipe percebe que as histórias chegam sem critérios de aceite. Como a retrospectiva ajuda?',
    'A retrospectiva serve para refletir sobre o que funcionou e o que não, e transformar isso em ações de melhoria. Assim o problema dos critérios pode ser tratado já na próxima iteração.',
    [['Gerando ações de melhoria acordadas para as próximas iterações', 'É o propósito da retrospectiva.'],
      ['Substituindo o plano de teste da iteração', 'Ela não substitui planejamento.'],
      ['Medindo o desempenho individual de cada pessoa', 'Esse não é o objetivo e prejudica a abertura.'],
      ['Eliminando a necessidade de refinamento', 'O refinamento continua necessário.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
