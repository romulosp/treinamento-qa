(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g04', titulo: 'IA na análise, no projeto e na implementação de teste', tipo: 'padrao',
    roteiro: 'Uma história de usuário e um wireframe entram numa máquina de três estações: análise (condições de teste e critérios de aceite), projeto (casos e dados) e implementação (scripts e agenda). Em cada estação uma lupa humana verifica a saída antes de a peça passar para a próxima.',
    oque: [
      'Na análise de teste, a IA generativa ajuda a achar defeitos na base de teste (ambiguidades, inconsistências, lacunas), gerar condições de teste a partir de requisitos e histórias, priorizar condições por risco, apoiar a análise de cobertura e sugerir técnicas de teste. As entradas podem ser requisitos, histórias, especificações e wireframes, e as saídas são produtos como condições priorizadas e critérios de aceite.',
      'No projeto e na implementação de teste, a IA apoia a geração de casos de teste, a síntese de dados de teste sintéticos que preservam a privacidade, a geração de procedimentos manuais e scripts automatizados e o agendamento e a priorização da execução considerando dependências, riscos e recursos.',
      'A qualidade da entrada decide a qualidade da saída. Por isso se combinam prompts estruturados, encadeamento, poucos disparos e meta prompting, sempre com verificação humana dos resultados intermediários.'
    ],
    analogia: [
      'A análise de teste com IA é como pedir a um estagiário brilhante que leia o requisito e devolva perguntas e checklists. O projeto e a implementação são pedir a ele os rascunhos dos casos e scripts. Em ambos, você é o revisor: o estagiário é rápido, mas pode inventar.',
      'Dados sintéticos são como uma peça de teatro com atores: parecem clientes reais, mas ninguém real é exposto.'
    ],
    veja: ['Na animação, uma tela de cadastro e sua história de usuário alimentam o modelo. Ele devolve critérios de aceite, depois casos de teste em tabela, depois um cenário no estilo Dado, Quando, Então. Em cada etapa um carimbo de "revisado" precisa ser aplicado antes de continuar.'],
    quando: [
      'Use a IA na análise quando a base de teste for grande, vaga ou incompleta e você quiser apontar problemas e levantar condições rapidamente.',
      'Use na modelagem e na implementação para gerar rascunhos de casos, dados sintéticos e scripts, e para sugerir uma ordem de execução, sempre conferindo cobertura, correção e dependências.'
    ],
    pontos: [
      'Análise com IA: identificar defeitos na base de teste, gerar condições de teste, priorizar por risco, apoiar cobertura e sugerir técnicas.',
      'Entradas típicas: requisitos, histórias de usuário, especificações técnicas, wireframes de GUI; saídas: condições priorizadas e critérios de aceite.',
      'Projeto e implementação com IA: casos de teste, dados sintéticos, procedimentos e scripts, agendamento e priorização da execução.',
      'Dados sintéticos preservam a privacidade e podem cobrir situações extremas sem expor informação sensível.',
      'A qualidade e a relevância da entrada afetam diretamente a acurácia da saída.',
      'O encadeamento com verificação humana a cada etapa melhora a análise progressiva (ambiguidades, testabilidade, completude).',
      'Prompts multimodais com wireframe e história podem gerar critérios de aceite; poucos disparos servem para estilo Gherkin.',
      'Indicar a técnica de teste no prompt (por exemplo, partição de equivalência e valores-limite para um campo de idade de 18 a 65), junto com o requisito e o formato de saída, orienta o modelo a produzir casos sistemáticos. Fluxo: escolher o requisito e a técnica, escrever o prompt com o formato de saída, gerar os casos e revisar e ajustar.',
      'Com muitas histórias suspeitas de contradição (por exemplo, 30), peça ao LLM que aponte as contradições e valide os achados com o analista. O LLM sugere condições, lacunas e riscos, mas não aprova a liberação.',
      'Na análise de cobertura, mapeie requisitos ou critérios às condições e casos: 9 de 12 critérios cobertos é 75%. 3 partições com 4 casos cada geram 12 casos.',
      'O oráculo de teste é a referência do resultado esperado; Gherkin é a linguagem de cenários Dado, Quando e Então que o LLM pode ajudar a escrever.'
    ],
    armadilhas: [
      'Achar que a IA entende todo o contexto sem receber a base de teste: sem dados de entrada boa, a saída é genérica.',
      'Achar que dados sintéticos gerados por IA nunca precisam de revisão: eles devem representar o domínio e respeitar as restrições.',
      'Confundir análise de teste (condições, cobertura) com implementação de teste (scripts, ambientes).',
      'Aceitar a priorização da IA sem checar o raciocínio: erros lógicos em várias etapas são comuns.',
      'Nunca cole dados pessoais reais (como CPFs e nomes de clientes) no prompt: substitua por dados fictícios ou anonimizados e verifique a política do fornecedor. Confira também a validade e a diversidade dos dados gerados.',
      'Entradas ambíguas ou incompletas geram saídas ruins, porque o modelo reproduz e amplifica o que recebe. Um pedido como testar o login, sem regras nem contexto, gera casos genéricos.'
    ],
    exemplos: [
      'A IA recebe um wireframe e uma história de cadastro e propõe critérios de aceite sobre campos obrigatórios e mensagens de erro.',
      'Num prompt de poucos disparos, duas histórias com cenários Gherkin guiam a geração dos cenários de uma nova história.',
      'A IA sugere uma ordem de execução que roda primeiro os testes de maior risco e respeita as dependências entre casos.'
    ],
    caso: {
      situacao: 'Um time recebeu uma história de transferência bancária com poucas regras e pouco tempo para planejar os testes.',
      decisao: 'Usou encadeamento: primeiro pediu ambiguidades, corrigiu a lista com o analista, depois gerou condições de teste, cruzou com os critérios de aceite e só então pediu casos em tabela.',
      resultado: 'Surgiram três dúvidas de requisito antes da codificação e os casos cobriram todos os critérios, revisados por uma pessoa.'
    },
    casos: [
      { situacao: 'O time precisa de dados de teste parecidos com os de produção.', problema: 'Usar dados reais expõe informações de clientes.', solucao: 'Gerar dados sintéticos com IA, sem copiar dados reais, e validar o realismo.', resultado: 'Há cobertura de cenários extremos sem expor ninguém.' },
      { situacao: 'Há 80 casos de teste e tempo para executar só uma parte antes da liberação.', problema: 'Não é claro o que priorizar.', solucao: 'Pedir à IA uma priorização com risco e dependências, conferindo o raciocínio manualmente.', resultado: 'A execução começa pelo que mais importa e erros de lógica são corrigidos.' },
      { situacao: 'Os critérios de aceite de uma tela estão incompletos.', problema: 'Casos de teste derivados deles também ficam incompletos.', solucao: 'Enviar a história e o wireframe a um modelo multimodal e rever os critérios gerados.', resultado: 'Os critérios ficam mais claros e testáveis.' }
    ],
    aprofundamento: [
      'No exercício de encadeamento com verificação humana, cada etapa produz um resultado limpo que alimenta a seguinte: primeiro as ambiguidades, depois a testabilidade, por fim a completude. A verificação manual entre as etapas impede que um erro se propague.',
      'Ao priorizar casos, a IA precisa lidar com raciocínio multicritério (risco, dependência, recursos). É justamente aí que os erros de raciocínio aparecem, por isso o resultado deve ser conferido, em especial nas dependências.'
    ],
    revisao: [
      'Qual é um produto típico da análise de teste apoiada por IA? Condições de teste priorizadas. A análise de teste gera condições de teste priorizadas, como critérios de aceite. Isso parte da base de teste fornecida ao modelo.',
      'Qual benefício os dados de teste sintéticos gerados por IA oferecem? Simulam cenários realistas preservando a privacidade. Eles se assemelham aos dados de produção sem expor informações confidenciais. Também podem cobrir situações extremas.',
      'Como a IA ajuda a identificar defeitos na base de teste? Sinalizando ambiguidades, inconsistências e lacunas. O modelo pode sinalizar inconsistências, ambiguidades e informações incompletas e sugerir melhorias. Isso antecipa a descoberta de problemas.',
      'Como a IA pode apoiar a escolha de técnicas de teste? Sugerindo técnicas adequadas ao tipo de requisito ou história. Ela pode sugerir técnicas como valor limite ou partição de equivalência conforme o tipo de requisito. A decisão final continua com o testador.',
      'O que a IA considera ao ajudar a agendar a execução dos testes? Prioridade, riscos, dependências e recursos disponíveis. Ela analisa os casos e suas dependências, otimizando o cronograma por prioridade, riscos, recursos e objetivos. O resultado deve ser conferido.',
      'Uma testadora enviou à IA só a frase "testar o login" e recebeu casos genéricos, que não refletem as regras do sistema. O que mais provavelmente explica o problema? A entrada não trouxe contexto nem dados suficientes. A qualidade e a relevância da entrada afetam diretamente a saída do LLM. Dados vagos produzem resultados vagos.',
      'Uma equipe quer que a IA gere cenários no estilo Gherkin, sempre com o mesmo padrão, a partir de novas histórias de usuário. Qual técnica de prompting a equipe deve usar? Poucos disparos, com exemplos de histórias e cenários. Para fixar um padrão repetitivo, como cenários Dado, Quando, Então, o ideal é usar poucos disparos. Os exemplos mostram ao modelo o formato esperado.',
      'Falso: a priorização de casos de teste feita por IA dispensa conferência do raciocínio. A priorização exige raciocínio multicritério, em que os LLMs podem cometer erros. Por isso o resultado deve ser verificado manualmente.',
      'Tarefas de análise de teste a IA pode apoiar: Gerar condições de teste a partir de requisitos; Priorizar condições com base no risco; Apoiar a análise de cobertura. A IA ajuda a gerar condições, priorizá-las por risco e apoiar a análise de cobertura. Ela não decide sozinha o aceite do produto.',
      'Tarefas de projeto e implementação a IA pode apoiar: Geração de casos de teste; Síntese de dados de teste; Geração de scripts de teste automatizados. A IA pode gerar casos, dados sintéticos e scripts de teste. Ela não elimina a necessidade de revisar o testware gerado.',
      'Ordem correta (as etapas do encadeamento para refinar critérios de aceite de uma história): Identificar ambiguidades na história; depois Avaliar a testabilidade dos critérios; depois Avaliar a completude e finalizar os critérios. A ordem faz sentido porque cada etapa usa a saída limpa da anterior. A verificação humana ocorre entre as etapas.',
      'Associação (cada tarefa de teste à fase em que mais se encaixa): Priorizar condições de teste por risco corresponde a Análise de teste; Gerar dados sintéticos corresponde a Projeto e implementação; Mapear requisitos às condições de teste corresponde a Análise de cobertura. Condições e cobertura pertencem à análise, e casos, dados e scripts pertencem ao projeto e à implementação. Distinguir as fases ajuda a escolher o prompt certo.',
      'A IA pode criar dados sintéticos representativos, que preservam a privacidade dos dados reais. Os dados de teste sintéticos simulam cenários realistas sem expor informações confidenciais. Por isso preservam a privacidade.',
      'Uma história tem 12 critérios de aceite e a IA gerou casos que cobrem 9 deles. Qual é a cobertura percentual dos critérios? Resposta: 75. Dividindo 9 por 12 obtemos 0,75, ou 75 por cento. Os 3 critérios restantes ficaram sem caso.',
      'Que fator da entrada afeta diretamente a acurácia da saída gerada pelo LLM? Responda com uma palavra que descreva a característica da entrada. qualidade. A qualidade da entrada afeta diretamente a saída: dados claros e relevantes produzem resultados melhores. Dados vagos produzem resultados vagos.',
      'Como um LLM pode apoiar a análise de teste? Sugerindo condições de teste a partir dos requisitos para validação. Pode sugerir condições de teste e pontos de risco a partir dos requisitos, que o testador valida. O ganho está na velocidade do primeiro levantamento.',
      'Por que a qualidade da base de teste fornecida ao LLM importa? Entradas ruins geram saídas ruins. Entradas ambíguas ou incompletas levam a saídas ruins, pois o modelo reproduz e amplifica o que recebe. Requisitos claros geram sugestões melhores.',
      'Como o LLM pode ajudar a achar defeitos na base de teste? Apontando ambiguidades, contradições e lacunas para confirmação. Pode apontar ambiguidades, contradições e lacunas nos requisitos, que o testador confirma. Isso antecipa a descoberta de problemas.',
      'Que tarefa de projeto de teste um LLM pode apoiar? Gerar casos, dados e cenários como rascunho. Pode gerar casos de teste, dados e cenários a partir de requisitos e técnicas informadas. O resultado é um rascunho a revisar.',
      'Por que indicar a técnica de teste no prompt de geração de casos? Orienta o modelo a produzir casos sistemáticos. Pedir, por exemplo, partições de equivalência e valores-limite orienta o modelo a produzir casos sistemáticos. Sem isso, a saída fica aleatória.',
      'Qual cuidado vale ao gerar dados de teste com um LLM? Verificar validade e diversidade e evitar dados pessoais reais. Verificar a validade e a diversidade dos dados e evitar o uso de dados pessoais reais no prompt. Os dados sintéticos devem ser plausíveis e seguros.',
      'O time tem 30 histórias de usuário e suspeita que algumas se contradizem. Qual é o uso mais adequado do LLM? Pedir que aponte contradições e validar os achados com o analista. Pedir ao LLM que aponte contradições entre os requisitos e depois confirmar com o analista usa o modelo como apoio sem abrir mão da validação. A decisão é humana.',
      'Para um campo que aceita idades de 18 a 65, a equipe quer casos com valores-limite. Qual prompt tende a produzir casos mais úteis? Prompt com o requisito, a técnica de valores-limite e o formato da saída. Um prompt com o requisito, a técnica de projeto desejada e o formato de saída produz casos sistemáticos e fáceis de revisar. Pedidos vagos geram resultados genéricos.',
      'Um testador quer colar no prompt uma planilha com CPFs e nomes reais de clientes para gerar casos. O que deve ser feito antes de usar o LLM? Substituir por dados fictícios e checar a política do fornecedor. Anonimizar ou substituir os dados reais por dados fictícios e verificar a política de uso do fornecedor. Enviar dados pessoais reais é um risco de privacidade.',
      'Apoios do LLM na análise de teste: Sugerir condições de teste; Apontar lacunas nos requisitos; Propor riscos. Sugerir condições de teste, apontar lacunas e propor riscos são apoios. Aprovar a liberação não é.',
      'Apoios do LLM no projeto de teste: Gerar casos de teste; Gerar dados de teste; Escrever cenários em Gherkin. Geração de casos, de dados e de cenários em Gherkin são apoios. Escolher o orçamento não é.',
      'Cuidados devem acompanhar o uso do LLM nessas tarefas: Revisão humana; Verificação das saídas; Proteção de dados. Revisão humana, verificação das saídas e proteção de dados. Aceitar a saída sem ler é um risco.',
      'Verdadeiro: requisitos ambíguos fornecidos ao LLM costumam gerar saídas de menor qualidade. O modelo depende da qualidade da entrada, e a ambiguidade se propaga para os casos gerados. Requisitos claros ajudam.',
      'Ordem correta (o uso do llm para projetar casos de teste): Escolher o requisito e a técnica de teste; depois Escrever o prompt com o formato de saída; depois Gerar os casos; depois Revisar e ajustar os casos. Define-se o requisito, escolhe-se a técnica, escreve-se o prompt, revisa-se a saída e ajusta-se. A revisão finaliza.',
      'Associação (cada tarefa ao apoio do llm): Análise da base de teste corresponde a Apontar ambiguidades e lacunas; Projeto de casos corresponde a Gerar rascunhos de casos e dados; Documentação corresponde a Escrever cenários em Gherkin. O LLM apoia tarefas diferentes de análise e projeto.',
      'Dados sintéticos são fictícios e ajudam a evitar a exposição de dados pessoais. Dados sintéticos são fictícios. Eles evitam expor informações pessoais.',
      'Um campo tem 3 partições de equivalência. Pede-se 4 casos por partição ao LLM. Quantos casos serão gerados no total? Resposta: 12. Multiplicam-se 3 partições por 4 casos. São 12 casos.',
      'Qual linguagem de cenários, com Dado, Quando e Então, um LLM pode ajudar a escrever? Gherkin. É o Gherkin. Descreve cenários em linguagem natural estruturada.',
      'Que nome se dá à informação que serve de referência para o resultado esperado de um teste? oráculo. É o oráculo de teste. Define quando o teste passa.'
    ],
    dicas: [
      'Associe análise a condições de teste, cobertura e defeitos na base de teste, e projeto e implementação a casos, dados, scripts e agenda.',
      'Dados sintéticos preservam a privacidade; guarde a ideia como resposta a perguntas sobre dados sem expor informação sensível.',
      'Quando o enunciado cobrar a técnica ideal para dividir e verificar etapas, a resposta é encadeamento.'
    ],
    pratique: { texto: 'Pegue uma história de usuário e escreva uma sequência de três prompts encadeados (ambiguidades, testabilidade, completude). Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 2, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
