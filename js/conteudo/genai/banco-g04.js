(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g04');

  b.unica('pontos', 'Produto da análise', 'f', 'GenAI-2.2.1', 'K2', 'Qual é um produto típico da análise de teste apoiada por IA?',
    'A análise de teste gera condições de teste priorizadas, como critérios de aceite. Isso parte da base de teste fornecida ao modelo.',
    [['Condições de teste priorizadas', 'É um produto típico da análise.'], ['Instalação do sistema em produção', 'Não é produto da análise.'], ['Contrato com fornecedor', 'Não é produto de teste.'], ['Manual do usuário final', 'Não é o produto da análise.']])
  .unica('pontos', 'Dados sintéticos', 'f', 'GenAI-2.2.2', 'K2', 'Qual benefício os dados de teste sintéticos gerados por IA oferecem?',
    'Eles se assemelham aos dados de produção sem expor informações confidenciais. Também podem cobrir situações extremas.',
    [['Simulam cenários realistas preservando a privacidade', 'É o benefício principal.'], ['Dispensam qualquer validação', 'Precisam ser avaliados.'], ['Substituem todos os testes funcionais', 'Não substituem os testes.'], ['Eliminam o risco de defeitos', 'Não eliminam defeitos.']])
  .unica('oque', 'Defeitos na base de teste', 'm', 'GenAI-2.2.1', 'K2', 'Como a IA ajuda a identificar defeitos na base de teste?',
    'O modelo pode sinalizar inconsistências, ambiguidades e informações incompletas e sugerir melhorias. Isso antecipa a descoberta de problemas.',
    [['Sinalizando ambiguidades, inconsistências e lacunas', 'É o apoio descrito.'], ['Corrigindo o requisito sem consultar ninguém', 'A correção exige validação humana.'], ['Executando o sistema em produção', 'Não é análise da base.'], ['Apagando requisitos duplicados automaticamente', 'Não é o apoio descrito.']])
  .unica('oque', 'Sugestão de técnicas', 'm', 'GenAI-2.2.1', 'K2', 'Como a IA pode apoiar a escolha de técnicas de teste?',
    'Ela pode sugerir técnicas como valor limite ou partição de equivalência conforme o tipo de requisito. A decisão final continua com o testador.',
    [['Sugerindo técnicas adequadas ao tipo de requisito ou história', 'É o apoio descrito.'], ['Escolhendo a técnica sem possibilidade de revisão', 'A pessoa revisa.'], ['Eliminando a necessidade de técnicas', 'As técnicas continuam úteis.'], ['Escolhendo só técnicas de caixa-preta sempre', 'Não é regra.']])
  .unica('oque', 'Agendamento da execução', 'm', 'GenAI-2.2.2', 'K2', 'O que a IA considera ao ajudar a agendar a execução dos testes?',
    'Ela analisa os casos e suas dependências, otimizando o cronograma por prioridade, riscos, recursos e objetivos. O resultado deve ser conferido.',
    [['Prioridade, riscos, dependências e recursos disponíveis', 'São os critérios citados.'], ['Apenas a ordem alfabética dos casos', 'Não é critério de otimização.'], ['A cor da interface', 'Não tem relação.'], ['Somente o tamanho do arquivo', 'Não é critério.']])
  .cenario('casos', 'Entrada de má qualidade', 'd', 'GenAI-2.2.1', 'K3', 'O que mais provavelmente explica o problema?',
    'A qualidade e a relevância da entrada afetam diretamente a saída do LLM. Dados vagos produzem resultados vagos.',
    'Uma testadora enviou à IA só a frase "testar o login" e recebeu casos genéricos, que não refletem as regras do sistema.',
    [['A entrada não trouxe contexto nem dados suficientes', 'A saída depende da qualidade da entrada.'], ['O modelo está desligado por segurança', 'Não é a explicação.'], ['A IA não gera casos de teste', 'Ela pode gerar.'], ['O login nunca precisa de casos', 'Isso não procede.']])
  .cenario('exemplos', 'Estilo Gherkin', 'd', 'GenAI-2.2.2', 'K3', 'Qual técnica de prompting a equipe deve usar?',
    'Para fixar um padrão repetitivo, como cenários Dado, Quando, Então, o ideal é usar poucos disparos. Os exemplos mostram ao modelo o formato esperado.',
    'Uma equipe quer que a IA gere cenários no estilo Gherkin, sempre com o mesmo padrão, a partir de novas histórias de usuário.',
    [['Poucos disparos, com exemplos de histórias e cenários', 'Fixa o formato desejado.'], ['Nenhuma técnica, apenas uma palavra', 'Perde consistência.'], ['Zero disparo sem formato de saída', 'Dificilmente mantém o padrão.'], ['Somente desligar o modelo', 'Não resolve.']])
  .vf('pontos', 'Revisão da priorização', 'd', 'GenAI-2.2.2', 'K3', 'Verdadeiro ou falso: a priorização de casos de teste feita por IA dispensa conferência do raciocínio.',
    'A priorização exige raciocínio multicritério, em que os LLMs podem cometer erros. Por isso o resultado deve ser verificado manualmente.',
    false, 'Seria verdade se o raciocínio fosse sempre correto, mas ele pode falhar.', 'O syllabus pede verificação manual de erros de raciocínio nesse tipo de tarefa.')
  .multi('pontos', 'Apoios na análise', 'd', 'GenAI-2.2.1', 'K2', 'Quais tarefas de análise de teste a IA pode apoiar?',
    'A IA ajuda a gerar condições, priorizá-las por risco e apoiar a análise de cobertura. Ela não decide sozinha o aceite do produto.',
    [['Gerar condições de teste a partir de requisitos', 'É uma tarefa típica.'], ['Priorizar condições com base no risco', 'Usa probabilidade e impacto.'], ['Apoiar a análise de cobertura', 'Mapeia requisitos às condições.']],
    [['Aprovar sozinha a liberação do produto', 'A decisão é humana.'], ['Substituir as reuniões com stakeholders por completo', 'Não é o apoio descrito.']])
  .multi('pontos', 'Apoios no projeto', 'd', 'GenAI-2.2.2', 'K2', 'Quais tarefas de projeto e implementação a IA pode apoiar?',
    'A IA pode gerar casos, dados sintéticos e scripts de teste. Ela não elimina a necessidade de revisar o testware gerado.',
    [['Geração de casos de teste', 'Rascunhos a partir de requisitos.'], ['Síntese de dados de teste', 'Dados sintéticos representativos.'], ['Geração de scripts de teste automatizados', 'A partir de casos estruturados.']],
    [['Substituir a revisão do testware', 'A revisão continua necessária.'], ['Garantir ausência total de defeitos', 'Ninguém garante isso.']])
  .ordenar('veja', 'Cadeia de análise', 'd', 'GenAI-2.2.1', 'K3', 'Ordene as etapas do encadeamento para refinar critérios de aceite de uma história.',
    'A ordem faz sentido porque cada etapa usa a saída limpa da anterior. A verificação humana ocorre entre as etapas.',
    [['Identificar ambiguidades na história', 'Primeira etapa.'], ['Avaliar a testabilidade dos critérios', 'Segunda etapa.'], ['Avaliar a completude e finalizar os critérios', 'Etapa final.']])
  .associar('exemplos', 'Tarefa e fase', 'd', 'GenAI-2.2.2', 'K2', 'Associe cada tarefa de teste à fase em que mais se encaixa.',
    'Condições e cobertura pertencem à análise, e casos, dados e scripts pertencem ao projeto e à implementação. Distinguir as fases ajuda a escolher o prompt certo.',
    [['Priorizar condições de teste por risco', 'Análise de teste', 'Trabalha com condições.'], ['Gerar dados sintéticos', 'Projeto e implementação', 'Cria testware.'], ['Mapear requisitos às condições de teste', 'Análise de cobertura', 'Verifica lacunas.']], ['Monitoramento'])
  .lacunas('quando', 'Dados e privacidade', 'd', 'GenAI-2.2.2', 'K2', 'Complete a frase.',
    'Os dados de teste sintéticos simulam cenários realistas sem expor informações confidenciais. Por isso preservam a privacidade.',
    'A IA pode criar dados {1} representativos, que preservam a {2} dos dados reais.',
    [['sintéticos', 'Dados criados artificialmente.'], ['privacidade', 'Evita expor informação confidencial.']], ['sintéticos', 'privacidade', 'reais', 'velocidade'])
  .numerica('casos', 'Cobertura de critérios', 'd', 'GenAI-2.2.1', 'K3', 'Uma história tem 12 critérios de aceite e a IA gerou casos que cobrem 9 deles. Qual é a cobertura percentual dos critérios?',
    'Dividindo 9 por 12 obtemos 0,75, ou 75 por cento. Os 3 critérios restantes ficaram sem caso.',
    75, 0, '%', ['9 / 12 = 0,75.', '0,75 x 100 = 75%.'])
  .curta('pontos', 'Entrada de qualidade', 'd', 'GenAI-2.2.1', 'K2', 'Que fator da entrada afeta diretamente a acurácia da saída gerada pelo LLM? Responda com uma palavra que descreva a característica da entrada.',
    'A qualidade da entrada afeta diretamente a saída: dados claros e relevantes produzem resultados melhores. Dados vagos produzem resultados vagos.',
    ['qualidade', 'a qualidade'], 'É a qualidade da entrada.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
