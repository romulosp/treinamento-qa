(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g06', titulo: 'Avaliar resultados e refinar prompts', tipo: 'padrao',
    roteiro: 'Duas versões de um prompt, A e B, rodam lado a lado. Um painel mede cada saída com sete medidores: acurácia, precisão, recuperação, relevância, diversidade, taxa de sucesso na execução e eficiência de tempo. A versão com os melhores medidores ganha uma estrela e vira a nova base do ciclo de refinamento.',
    oque: [
      'Para saber se a IA ajudou, é preciso medir. As métricas gerais para avaliar a saída de um LLM em tarefas de teste são: acurácia (correção geral frente a um padrão escrito por especialistas), precisão (correção em relação a um objetivo específico), recuperação (capacidade de achar todas as instâncias relevantes), relevância e ajuste contextual, diversidade (variedade de entradas e cenários), taxa de sucesso na execução (artefatos que rodam como estão) e eficiência de tempo (tempo economizado frente ao trabalho manual).',
      'Como o comportamento do LLM é não determinístico, as métricas devem se basear em dados estatisticamente relevantes, isto é, em várias execuções e não em uma só.',
      'Com as métricas em mãos, refina-se o prompt: modificação iterativa, teste A/B de prompts, análise dos resultados, integração do feedback dos usuários e ajuste de comprimento e especificidade. Compartilhar bibliotecas de prompts na equipe padroniza e acelera a melhoria.'
    ],
    analogia: [
      'Medir a saída da IA é como avaliar um novo funcionário com uma planilha de desempenho: ele acerta? Acha tudo que deveria? Entrega no formato correto? Economiza meu tempo? E o refinamento do prompt é o feedback que você dá para ele melhorar semana a semana.',
      'O teste A/B de prompts é uma prova de sabor: duas receitas, o mesmo grupo de avaliadores e um critério de comparação combinado antes de provar.'
    ],
    veja: ['Na animação, a versão A do prompt gera casos que cobrem 6 de 10 requisitos e a versão B cobre 9 de 10, mas B tem dois scripts que não rodam. O painel mostra os dois resultados e o ciclo de refinamento ajusta o prompt B para corrigir o formato dos scripts.'],
    quando: [
      'Meça sempre que a IA for usada de forma repetida ou em escala, quando a decisão de adotá-la depender de evidência, e quando um prompt for compartilhado pela equipe.',
      'Refine quando a saída tiver imprecisões, inconsistências com a base de teste ou nível de detalhe inadequado, e quando os testadores reportarem que o resultado é confuso.'
    ],
    pontos: [
      'Métricas gerais: acurácia, precisão, recuperação, relevância e ajuste contextual, diversidade, taxa de sucesso na execução e eficiência de tempo.',
      'Existem também métricas específicas da tarefa para atividades de teste específicas.',
      'A avaliação pode ser por revisão manual ou automatizada, comparando a saída com uma referência predefinida.',
      'Por causa do não determinismo, as métricas precisam de dados estatisticamente relevantes.',
      'Técnicas de refinamento: modificação iterativa, teste A/B, análise de resultados, feedback do usuário e ajuste de comprimento e especificidade.',
      'Mais contexto às vezes ajuda; em outros casos, prompts mais curtos generalizam melhor.',
      'Bibliotecas de prompts compartilhadas padronizam a qualidade e promovem a cultura de melhoria.',
      'Recuperação também é chamada revocação (recall). Precisão: entre os itens que o modelo apontou, quantos estavam certos. Revocação: entre os itens que existiam, quantos o modelo encontrou. Exemplo: 10 defeitos apontados, todos corretos, de 50 reais, dá precisão alta e revocação baixa (20%): o modelo deixa passar muitos defeitos.',
      'Acurácia, numa tarefa como classificar defeitos, é a proporção de respostas corretas sobre o total avaliado; ela não distingue tipos de erro.',
      'Para comparar duas versões de prompt, execute cada uma várias vezes sobre as mesmas entradas e compare as métricas. Ao avaliar uma solução com LLM, olhe qualidade das saídas, tempo gasto e custo.'
    ],
    armadilhas: [
      'Confundir acurácia (correção geral) com precisão (correção em relação a um objetivo específico) e com recuperação (achar todas as instâncias relevantes).',
      'Concluir que um prompt é bom com base em uma única execução, ignorando o não determinismo.',
      'Achar que mais longo é sempre melhor: o tamanho ideal é encontrado por experimentação.',
      'Achar que métrica alta dispensa revisão humana: a verificação continua proporcional ao risco.',
      'Casos gerados muito repetidos indicam baixa diversidade: ajuste o prompt para pedir variedade (por exemplo, com exemplos e formato de saída mais específico) e reavalie com as mesmas entradas, comparando com a versão anterior.'
    ],
    exemplos: [
      'Taxa de sucesso na execução: 18 de 20 scripts gerados rodam sem erro, ou seja, 90%.',
      'Recuperação: os casos gerados cobrem as partições válidas e inválidas de uma classe de dados.',
      'Teste A/B: dois prompts geram casos para a mesma história e a equipe compara cobertura e relevância.'
    ],
    caso: {
      situacao: 'Uma equipe usava um prompt que gerava casos de teste, mas as pessoas reclamavam que os casos eram repetitivos e nem sempre rodavam.',
      decisao: 'Definiu métricas (diversidade e taxa de sucesso na execução), criou duas versões do prompt para um teste A/B, coletou feedback e ajustou o nível de detalhe.',
      resultado: 'A nova versão aumentou a diversidade e a taxa de sucesso, e passou para a biblioteca de prompts da equipe.'
    },
    casos: [
      { situacao: 'A IA gera 20 scripts e só 12 rodam sem ajustes.', problema: 'O ganho de tempo prometido não aparece.', solucao: 'Medir a taxa de sucesso na execução e refinar o prompt com formato e restrições mais claros.', resultado: 'Mais scripts passam a rodar de primeira.' },
      { situacao: 'Os casos gerados são todos parecidos entre si.', problema: 'Faltam cenários extremos e variações.', solucao: 'Medir a diversidade e pedir explicitamente casos de borda no prompt.', resultado: 'A cobertura de comportamentos aumenta.' },
      { situacao: 'Duas pessoas escrevem prompts diferentes para o mesmo fim.', problema: 'Não se sabe qual é melhor.', solucao: 'Fazer teste A/B com métricas definidas antes e dados de várias execuções.', resultado: 'A equipe adota o melhor prompt com base em evidência.' }
    ],
    aprofundamento: [
      'Acurácia compara o resultado com padrões escritos por especialistas, e um exemplo é o grau em que os casos gerados cobrem todos os requisitos. Precisão mede a correção em relação a um objetivo específico, como identificar corretamente anomalias. Recuperação mede se foram encontradas todas as instâncias relevantes, como as partições de equivalência válidas e inválidas.',
      'Na análise de resultados, entender os tipos de erro e inconsistência com relação à base de teste ajuda a desenhar prompts que evitem defeitos parecidos nas próximas iterações. É um ciclo: medir, analisar, ajustar e medir de novo.',
      'Contas comuns: 20 de 25 scripts rodando sem erro é 80%; 18 de 20 é 90%; 41 de 50 execuções válidas é 82%.'
    ],
    revisao: [
      'Qual métrica mede a proporção de artefatos gerados que rodam como estão no ambiente de teste? Taxa de sucesso na execução. A taxa de sucesso na execução mede quantos artefatos gerados, como scripts, executam sem erro. Ela mostra o quanto o resultado é utilizável de imediato.',
      'O que é o teste A/B de prompts? Comparar versões de prompt por métricas predefinidas. É criar várias versões de um prompt e avaliar qual produz melhor resultado com base em métricas predefinidas. Assim se escolhe a formulação mais eficaz.',
      'O que a métrica diversidade avalia? A cobertura de vários cenários e comportamentos, evitando repetição. Ela avalia se a saída cobre uma ampla gama de entradas e cenários, sem repetição. Casos de borda e comportamentos variados aumentam a diversidade.',
      'O que mede a eficiência de tempo? O tempo economizado em comparação ao esforço manual. Ela compara o tempo que a IA leva para gerar testes com o tempo do trabalho manual equivalente. O ganho precisa considerar também a revisão.',
      'Por que as métricas de avaliação da GenAI devem se basear em dados estatisticamente relevantes? Porque o comportamento não determinístico faz as saídas variarem. Por causa do comportamento não determinístico, uma única execução pode enganar. Várias execuções mostram o comportamento típico.',
      'Uma equipe confere se os casos gerados abrangem todas as partições de equivalência válidas e inválidas de um campo de entrada. Qual métrica a equipe está medindo? Recuperação. Verificar se foram geradas todas as partições de equivalência válidas e inválidas mede a recuperação. Ela indica se nada relevante ficou de fora.',
      'A equipe começou com um prompt simples, observou resultados vagos e foi acrescentando contexto e ajustando a terminologia a cada rodada. Qual técnica de refinamento a equipe está usando? Modificação iterativa do prompt. Partir de um prompt básico e acrescentar contexto conforme os resultados é modificação iterativa. Isso melhora especificidade e relevância aos poucos.',
      'Falso: avaliar um prompt com uma única execução é suficiente para concluir que ele é confiável. Como as saídas variam, uma execução pode ser sorte ou azar. Métricas confiáveis exigem dados estatisticamente relevantes.',
      'Técnicas para avaliar e refinar prompts: Teste A/B de prompts; Integração do feedback dos usuários; Ajuste do comprimento e da especificidade do prompt. O syllabus cita modificação iterativa, teste A/B, análise de resultados, feedback do usuário e ajuste de comprimento. Apagar o histórico de execução não é uma técnica.',
      'São métricas gerais citadas no syllabus: Acurácia; Precisão; Relevância e ajuste contextual. Acurácia, precisão e relevância e ajuste contextual estão entre as métricas gerais. Cor da interface e preço da licença não são métricas de qualidade da saída.',
      'Ordem correta (um ciclo razoável de avaliação e refinamento de prompts): Executar o prompt e coletar o resultado; depois Avaliar o resultado com as métricas definidas; depois Analisar erros e inconsistências; depois Ajustar o prompt e repetir a medição. O ciclo começa com um prompt, avalia por métricas, analisa os erros e ajusta o prompt. Em seguida a nova versão é medida de novo.',
      'Associação (cada métrica ao seu exemplo): Recuperação corresponde a Cobrir as partições válidas e inválidas de uma classe de dados; Diversidade corresponde a Cobrir comportamentos variados e casos extremos; Taxa de sucesso na execução corresponde a Scripts que rodam sem erros de sintaxe. Cada métrica olha a saída por um ângulo diferente: completude, variedade ou utilidade imediata. Associá-las evita confundir os nomes.',
      'O teste A/B compara versões de prompt, e as bibliotecas de prompts compartilhadas padronizam a qualidade. O teste A/B compara versões de prompts por métricas predefinidas. As bibliotecas de prompts compartilhadas padronizam a qualidade na equipe.',
      'A IA gerou 25 scripts e 20 rodaram sem erros no ambiente de teste. Qual é a taxa de sucesso na execução em porcentagem? Resposta: 80. Dividindo 20 por 25 temos 0,8, ou seja, 80 por cento. Os 5 scripts restantes precisam de ajustes ou de um prompt melhor.',
      'Qual é o nome da técnica que cria várias versões de um prompt e avalia qual produz melhor resultado segundo métricas predefinidas? teste A/B. Essa técnica se chama teste A/B de prompts. Ela compara versões com critérios combinados antes da execução.',
      'Por que avaliar o desempenho do LLM em tarefas de teste com métricas? Para comparar prompts e modelos de forma objetiva. As métricas permitem comparar prompts e modelos de forma objetiva e decidir se o resultado é bom o bastante. Sem elas, a avaliação é impressionista.',
      'O que mede a acurácia de uma saída em tarefas como classificar defeitos? A proporção de respostas corretas sobre o total. Mede a proporção de respostas corretas sobre o total de respostas avaliadas. Não distingue tipos de erro.',
      'Qual é a diferença entre precisão e revocação (recall)? Precisão: acertos entre os apontados; revocação: encontrados entre os existentes. A precisão mede quantos dos itens apontados eram de fato corretos, e a revocação mede quantos dos itens corretos existentes foram encontrados. Ambas se complementam.',
      'O que a diversidade mede na geração de casos de teste? O quanto os casos diferem e cobrem situações variadas. Mede o quanto os casos gerados diferem entre si e cobrem situações variadas, evitando repetição. Alta repetição indica baixa diversidade.',
      'Por que uma única execução não basta para avaliar um prompt? Porque as saídas variam e várias execuções dão uma visão confiável. As saídas variam entre execuções, e várias execuções permitem estimar a média e a variabilidade. Uma só pode enganar.',
      'O que é refinar um prompt? Ajustar o prompt iterativamente a partir dos resultados avaliados. É ajustar o prompt de forma iterativa, a partir dos resultados avaliados, para melhorar a qualidade das saídas. Cada versão é comparada com a anterior.',
      'A equipe tem duas versões de um prompt de geração de casos e quer decidir qual usar. Como a equipe deve comparar as versões? Executar cada versão várias vezes sobre as mesmas entradas e comparar métricas. Executar cada versão várias vezes sobre o mesmo conjunto de entradas e comparar as métricas, como taxa de sucesso e diversidade. Uma única comparação pode ser enganosa.',
      'Os casos gerados repetem muito os mesmos cenários, e o time quer melhorar o prompt. Qual é o ciclo adequado de refinamento? Ajustar o prompt para pedir variedade e reavaliar com as mesmas entradas. Avaliar, identificar as falhas, ajustar o prompt e reavaliar com as mesmas entradas, repetindo até atingir a meta. Mudar sem medir não prova melhora.',
      'Um LLM apontou 10 defeitos, todos corretos, mas existiam 50 defeitos reais no código. O que a métrica indica? Baixa revocação: o modelo deixa passar muitos defeitos. Baixa revocação mostra que o modelo deixa passar muitos defeitos reais, mesmo que os apontados estejam corretos. É um risco quando perder defeitos é caro.',
      'Métricas úteis para avaliar saídas do LLM em teste: Acurácia; Precisão e revocação; Diversidade. Acurácia, precisão, revocação e diversidade são exemplos. O número de funcionários não é métrica da saída.',
      'Ações fazem parte do refinamento de prompts: Ajustar as instruções; Incluir exemplos; Especificar melhor o formato de saída. Ajustar instruções, incluir exemplos e especificar o formato de saída melhoram o prompt. Ignorar os resultados não.',
      'Merecem atenção ao avaliar uma solução com LLM: Qualidade das saídas; Tempo gasto; Custo. Qualidade das saídas, tempo e custo são fatores. A cor da interface não é fator de qualidade da saída.',
      'Falso: uma única execução basta para concluir qual versão de prompt é melhor. As saídas variam, e uma só execução pode não representar o comportamento médio. São necessárias várias execuções.',
      'Ordem correta (o ciclo de refinamento de um prompt): Executar o prompt sobre as entradas de teste; depois Avaliar com as métricas definidas; depois Ajustar o prompt; depois Reavaliar e comparar com a versão anterior. Executa-se o prompt, avaliam-se as métricas, ajusta-se e reavalia-se, repetindo até a meta. A comparação entre versões guia as decisões.',
      'Associação (cada métrica ao que ela mede): Acurácia corresponde a Proporção de respostas corretas; Revocação corresponde a Proporção dos itens corretos que foram encontrados; Diversidade corresponde a Variedade dos casos gerados.',
      'No refinamento, o prompt é ajustado e a avaliação mede o efeito. O refinamento ajusta o prompt a partir dos resultados. A avaliação mede o efeito.',
      'Em 50 execuções de um prompt, 41 geraram casos válidos. Qual é a taxa de sucesso, em porcentagem? Resposta: 82. Divide-se 41 por 50, o que dá 0,82. A taxa é 82%.',
      'Como se chama a métrica que mede a proporção de respostas corretas sobre o total? acurácia. É a acurácia. Não diferencia tipos de erro.',
      'Como se chama o teste que compara duas versões de um prompt (A e B) com a mesma base de entradas? Responda com a sigla em inglês. A/B. É o teste A/B. Compara resultados para escolher a melhor versão.'
    ],
    dicas: [
      'Memorize os sete nomes de métrica e um exemplo curto de cada; as questões costumam pedir para associar nome e exemplo.',
      'Se a pergunta falar em comparar duas versões de prompt, pense em teste A/B; se falar em partir de um prompt básico e ir acrescentando contexto, pense em modificação iterativa.',
      'Lembre que, por causa do não determinismo, uma única execução não basta para avaliar.'
    ],
    pratique: { texto: 'Escolha um prompt que você usa e defina duas métricas para avaliá-lo (por exemplo, taxa de sucesso na execução e diversidade). Anote como mediria cada uma e faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 2, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
