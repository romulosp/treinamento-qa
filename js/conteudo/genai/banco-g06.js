(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g06');

  b.unica('pontos', 'Métrica de execução', 'f', 'GenAI-2.3.1', 'K2', 'Qual métrica mede a proporção de artefatos gerados que rodam como estão no ambiente de teste?',
    'A taxa de sucesso na execução mede quantos artefatos gerados, como scripts, executam sem erro. Ela mostra o quanto o resultado é utilizável de imediato.',
    [['Taxa de sucesso na execução', 'É essa a definição.'], ['Diversidade', 'Mede a variedade de cenários.'], ['Eficiência de tempo', 'Compara o tempo com o trabalho manual.'], ['Recuperação', 'Mede se todas as instâncias relevantes foram achadas.']])
  .unica('pontos', 'Teste A/B', 'f', 'GenAI-2.3.2', 'K2', 'O que é o teste A/B de prompts?',
    'É criar várias versões de um prompt e avaliar qual produz melhor resultado com base em métricas predefinidas. Assim se escolhe a formulação mais eficaz.',
    [['Comparar versões de prompt por métricas predefinidas', 'É a definição.'], ['Testar a interface do usuário com duas telas', 'Isso é outro tipo de teste.'], ['Rodar o mesmo prompt sem avaliar', 'Não há comparação.'], ['Alternar entre dois modelos sem critério', 'Falta critério de comparação.']])
  .unica('oque', 'Diversidade', 'm', 'GenAI-2.3.1', 'K2', 'O que a métrica diversidade avalia?',
    'Ela avalia se a saída cobre uma ampla gama de entradas e cenários, sem repetição. Casos de borda e comportamentos variados aumentam a diversidade.',
    [['A cobertura de vários cenários e comportamentos, evitando repetição', 'É o objetivo da métrica.'], ['O tempo total de execução', 'Isso é outra métrica.'], ['A ortografia dos casos', 'Não é o foco.'], ['O custo da licença', 'Não é essa a métrica.']])
  .unica('oque', 'Eficiência de tempo', 'm', 'GenAI-2.3.1', 'K2', 'O que mede a eficiência de tempo?',
    'Ela compara o tempo que a IA leva para gerar testes com o tempo do trabalho manual equivalente. O ganho precisa considerar também a revisão.',
    [['O tempo economizado em comparação ao esforço manual', 'É a definição.'], ['A quantidade de requisitos citados', 'Isso seria cobertura.'], ['O número de palavras do prompt', 'Não é a métrica.'], ['A beleza do relatório', 'Não é critério técnico.']])
  .unica('oque', 'Avaliação estatística', 'm', 'GenAI-2.3.1', 'K2', 'Por que as métricas de avaliação da GenAI devem se basear em dados estatisticamente relevantes?',
    'Por causa do comportamento não determinístico, uma única execução pode enganar. Várias execuções mostram o comportamento típico.',
    [['Porque o comportamento não determinístico faz as saídas variarem', 'É o motivo declarado.'], ['Porque o modelo nunca erra', 'Isso é falso.'], ['Porque estatística substitui qualquer revisão', 'Não substitui.'], ['Porque o tamanho do prompt é fixo', 'Não é o motivo.']])
  .cenario('casos', 'Acurácia versus recuperação', 'd', 'GenAI-2.3.1', 'K2', 'Qual métrica a equipe está medindo?',
    'Verificar se foram geradas todas as partições de equivalência válidas e inválidas mede a recuperação. Ela indica se nada relevante ficou de fora.',
    'Uma equipe confere se os casos gerados abrangem todas as partições de equivalência válidas e inválidas de um campo de entrada.',
    [['Recuperação', 'Mede se todas as instâncias relevantes foram identificadas.'], ['Eficiência de tempo', 'Mede economia de tempo.'], ['Taxa de sucesso na execução', 'Mede se os scripts rodam.'], ['Diversidade apenas', 'Seria sobre variedade, não a completude das partições.']])
  .cenario('exemplos', 'Escolha do refinamento', 'd', 'GenAI-2.3.2', 'K2', 'Qual técnica de refinamento a equipe está usando?',
    'Partir de um prompt básico e acrescentar contexto conforme os resultados é modificação iterativa. Isso melhora especificidade e relevância aos poucos.',
    'A equipe começou com um prompt simples, observou resultados vagos e foi acrescentando contexto e ajustando a terminologia a cada rodada.',
    [['Modificação iterativa do prompt', 'Ajustes graduais baseados nos resultados.'], ['Teste A/B', 'Compararia versões lado a lado.'], ['Prompt do sistema', 'Não descreve o processo.'], ['Treinamento do modelo do zero', 'Não é o caso.']])
  .vf('pontos', 'Uma única execução', 'd', 'GenAI-2.3.1', 'K2', 'Verdadeiro ou falso: avaliar um prompt com uma única execução é suficiente para concluir que ele é confiável.',
    'Como as saídas variam, uma execução pode ser sorte ou azar. Métricas confiáveis exigem dados estatisticamente relevantes.',
    false, 'Seria verdade se o modelo fosse determinístico, mas ele não é.', 'O syllabus pede métricas baseadas em dados estatisticamente relevantes.')
  .multi('pontos', 'Técnicas de refinamento', 'd', 'GenAI-2.3.2', 'K2', 'Quais são técnicas para avaliar e refinar prompts?',
    'O syllabus cita modificação iterativa, teste A/B, análise de resultados, feedback do usuário e ajuste de comprimento. Apagar o histórico de execução não é uma técnica.',
    [['Teste A/B de prompts', 'Compara versões por métricas.'], ['Integração do feedback dos usuários', 'Usa a percepção dos testadores.'], ['Ajuste do comprimento e da especificidade do prompt', 'Experimenta níveis de detalhe.']],
    [['Apagar os resultados antigos para não comparar', 'Impede a evolução.'], ['Nunca mudar o prompt', 'Vai contra o refinamento.']])
  .multi('pontos', 'Métricas gerais', 'd', 'GenAI-2.3.1', 'K1', 'Quais itens são métricas gerais citadas no syllabus?',
    'Acurácia, precisão e relevância e ajuste contextual estão entre as métricas gerais. Cor da interface e preço da licença não são métricas de qualidade da saída.',
    [['Acurácia', 'Correção geral da saída.'], ['Precisão', 'Correção frente a um objetivo específico.'], ['Relevância e ajuste contextual', 'Aplicabilidade ao contexto.']],
    [['Cor da interface', 'Não mede a saída.'], ['Preço da licença', 'Não é métrica de qualidade.']])
  .ordenar('veja', 'Ciclo de refinamento', 'd', 'GenAI-2.3.2', 'K2', 'Ordene um ciclo razoável de avaliação e refinamento de prompts.',
    'O ciclo começa com um prompt, avalia por métricas, analisa os erros e ajusta o prompt. Em seguida a nova versão é medida de novo.',
    [['Executar o prompt e coletar o resultado', 'Primeiro passo.'], ['Avaliar o resultado com as métricas definidas', 'Mede a qualidade.'], ['Analisar erros e inconsistências', 'Entende o que melhorar.'], ['Ajustar o prompt e repetir a medição', 'Fecha o ciclo.']])
  .associar('pontos', 'Métrica e exemplo', 'd', 'GenAI-2.3.1', 'K2', 'Associe cada métrica ao seu exemplo.',
    'Cada métrica olha a saída por um ângulo diferente: completude, variedade ou utilidade imediata. Associá-las evita confundir os nomes.',
    [['Recuperação', 'Cobrir as partições válidas e inválidas de uma classe de dados', 'Achar todas as instâncias relevantes.'], ['Diversidade', 'Cobrir comportamentos variados e casos extremos', 'Evitar repetição.'], ['Taxa de sucesso na execução', 'Scripts que rodam sem erros de sintaxe', 'Utilidade imediata.']], ['Eficiência de custo'])
  .lacunas('quando', 'Medindo e refinando', 'd', 'GenAI-2.3.2', 'K1', 'Complete a frase.',
    'O teste A/B compara versões de prompts por métricas predefinidas. As bibliotecas de prompts compartilhadas padronizam a qualidade na equipe.',
    'O teste {1} compara versões de prompt, e as {2} de prompts compartilhadas padronizam a qualidade.',
    [['A/B', 'Compara duas versões.'], ['bibliotecas', 'Reúnem prompts reutilizáveis.']], ['A/B', 'bibliotecas', 'regressão', 'pastas'])
  .numerica('casos', 'Taxa de sucesso', 'd', 'GenAI-2.3.1', 'K3', 'A IA gerou 25 scripts e 20 rodaram sem erros no ambiente de teste. Qual é a taxa de sucesso na execução em porcentagem?',
    'Dividindo 20 por 25 temos 0,8, ou seja, 80 por cento. Os 5 scripts restantes precisam de ajustes ou de um prompt melhor.',
    80, 0, '%', ['20 / 25 = 0,8.', '0,8 x 100 = 80%.'])
  .curta('oque', 'Comparação de versões', 'd', 'GenAI-2.3.2', 'K1', 'Qual é o nome da técnica que cria várias versões de um prompt e avalia qual produz melhor resultado segundo métricas predefinidas?',
    'Essa técnica se chama teste A/B de prompts. Ela compara versões com critérios combinados antes da execução.',
    ['teste A/B', 'teste ab', 'A/B', 'ab test'], 'É o teste A/B de prompts.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
