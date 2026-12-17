(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g07', titulo: 'Alucinações, erros de raciocínio, vieses e não determinismo', tipo: 'padrao',
    roteiro: 'Três bandeiras vermelhas surgem sobre uma resposta de IA: uma lupa mostra um caso de teste que cita um critério inexistente (alucinação), uma balança desequilibrada mostra uma priorização incoerente (erro de raciocínio) e um espelho distorcido mostra dados de teste todos de um mesmo perfil (viés). Depois um botão de temperatura esfria a resposta e deixa a saída mais estável.',
    oque: [
      'Alucinação é quando o LLM gera algo que parece plausível mas é factualmente incorreto ou irrelevante para a tarefa, como casos de teste fictícios, scripts que não funcionam ou testes para critérios de aceite inexistentes. Erro de raciocínio é uma falha de lógica, como causa e efeito, condição ou passo a passo, comum em planejamento e priorização. Viés vem dos dados de treinamento e favorece certas informações ou suposições, por exemplo sub-representando perspectivas fora do inglês.',
      'Para detectar alucinações: verificação cruzada com a documentação, consulta a especialistas do domínio e verificações de consistência. Para erros de raciocínio: validação lógica e teste da saída (executar os casos ou scripts gerados). Para vieses: revisar se o material de teste, como dados sintéticos, é representado de forma justa, e se tipos de teste, como os não funcionais, estão sub-representados.',
      'Para mitigar: fornecer contexto completo, dividir prompts em segmentos (encadeamento), usar formatos de dados claros, escolher o modelo apropriado e comparar resultados entre modelos. Para reduzir o não determinismo: diminuir a temperatura e definir sementes aleatórias (quando o modelo permite), sabendo que a reprodutibilidade total não é garantida.'
    ],
    analogia: [
      'A alucinação é o colega que conta com segurança uma história que nunca aconteceu. O erro de raciocínio é a conta que parece certa mas tem um passo errado no meio. O viés é o colega que só conhece um bairro da cidade e recomenda sempre os mesmos lugares.',
      'A temperatura é o termostato da criatividade: mais fria, a resposta fica previsível e repetitiva; mais quente, fica variada e mais arriscada.'
    ],
    veja: ['Na animação, a IA devolve uma lista de casos de teste e o revisor cruza cada item com a especificação. Dois itens ficam vermelhos por citar funções que não existem. Em seguida a temperatura é reduzida e, em três execuções seguidas, a lista fica quase igual.'],
    quando: [
      'Esses riscos estão presentes em toda tarefa de teste com IA e pesam mais quando o prompt é vago, a entrada não traz contexto ou a tarefa exige lógica em várias etapas.',
      'O nível de revisão e verificação deve acompanhar o risco estimado da tarefa: um rascunho de ideias exige menos que scripts que vão para produção.'
    ],
    pontos: [
      'Alucinação: resultado que parece factual mas está incorreto ou irrelevante (casos fictícios, scripts quebrados, critérios inexistentes).',
      'Erro de raciocínio: falha em lógica causal, condicional ou passo a passo; os LLMs usam correspondência de padrões, não raciocínio lógico verdadeiro.',
      'Viés: vem dos dados de treinamento e favorece certas informações, abordagens ou suposições.',
      'Detecção de alucinação: verificação cruzada, consulta a especialistas, verificações de consistência.',
      'Detecção de erros de raciocínio: validação lógica e teste da saída (executar os testes gerados).',
      'Detecção de viés: revisar a representação justa dos dados e tipos de teste sub-representados.',
      'Mitigação: contexto completo, prompts em segmentos, formatos claros, modelo adequado e comparação entre modelos.',
      'Não determinismo: reduzir a temperatura e definir sementes aleatórias diminuem a variação, mas não garantem reprodutibilidade total.',
      'Temperatura controla o grau de aleatoriedade da escolha das palavras: baixa dá saída mais previsível, alta dá saída mais variada. Temperatura, amostragem e formulação do prompt influenciam a variação.',
      'Camadas para mitigar alucinações: fornecer contexto confiável no prompt, pedir justificativa e fontes, verificar a saída contra a fonte e fazer a revisão humana final. Para um caso que cita um requisito inexistente (como RF-099), confira na fonte e descarte o caso se for inventado.',
      'Viés também é inclinação sistemática que favorece ou prejudica certos grupos ou perspectivas. Mitigação: usar exemplos e dados diversos, instruir o modelo a considerar perfis diferentes e revisar criticamente; não existe eliminação total.'
    ],
    armadilhas: [
      'Achar que erro corrigido numa conversa está resolvido para sempre: ele pode reaparecer em outra conversa com o mesmo modelo.',
      'Achar que baixar a temperatura elimina alucinações: ela só reduz a aleatoriedade, e pode deixar a saída repetitiva.',
      'Confundir alucinação (conteúdo incorreto ou inventado) com viés (inclinação sistemática vinda dos dados).',
      'Achar que a IA raciocina como uma pessoa: ela se apoia em padrões estatísticos.',
      'Achar que a semente aleatória está sempre disponível: só algumas implementações a permitem.',
      'Tom confiante e fluente não garante correção: o modelo pode alucinar com fluência.',
      'Erro de raciocínio pode acontecer mesmo com premissas corretas, como errar uma conta de várias etapas com um texto que parece lógico. Código gerado se verifica executando e testando, além da revisão humana.',
      'A verificação cruzada pode comparar a saída com fontes confiáveis e também com outro modelo ou outra execução.'
    ],
    exemplos: [
      'A IA gera um caso de teste para um botão "Exportar PDF" que não existe na especificação: alucinação.',
      'A IA prioriza um caso dependente antes do caso do qual ele depende: erro de raciocínio.',
      'Dados sintéticos de clientes saem quase todos de um mesmo perfil demográfico: viés.'
    ],
    caso: {
      situacao: 'Uma equipe gerou 60 casos de teste com IA e quase os usou sem ler, porque o formato estava impecável.',
      decisao: 'Uma colega cruzou os casos com os critérios de aceite, executou uma amostra e pediu ao modelo, em etapas, que verificasse cada grupo.',
      resultado: 'Sete casos citavam regras inexistentes e foram descartados, e o prompt foi reescrito com o contexto completo.'
    },
    casos: [
      { situacao: 'O modelo sugere testes para um módulo de relatórios que o produto não possui.', problema: 'Há alucinação e risco de gastar tempo com testes inúteis.', solucao: 'Fornecer o contexto completo e cruzar o resultado com a especificação.', resultado: 'Os testes inúteis são descartados e as próximas saídas ficam mais fiéis.' },
      { situacao: 'A priorização de 30 casos mistura riscos e dependências.', problema: 'Erros de raciocínio comprometem a ordem de execução.', solucao: 'Dividir o pedido em etapas verificadas e comparar com outro modelo.', resultado: 'A ordem final respeita as dependências.' },
      { situacao: 'O mesmo prompt gera listas diferentes a cada execução.', problema: 'A variação dificulta a comparação.', solucao: 'Reduzir a temperatura e, se possível, fixar a semente.', resultado: 'A saída fica mais estável, ainda que sem garantia total.' }
    ],
    aprofundamento: [
      'Prompts mal projetados ou sem dados de entrada contextuais aumentam a chance de alucinações, erros de raciocínio e vieses. Fornecer contexto completo e formatos claros e interpretáveis reduz a ambiguidade que o modelo precisaria preencher por conta própria.',
      'O capítulo 4 traz duas técnicas complementares para melhorar a saída: geração aumentada por recuperação (RAG) e ajuste fino. As duas aproximam o modelo do domínio e dos dados da organização.',
      'Contas comuns: 6 de 40 casos alucinados é 15%; 9 de 60 descartados também é 15%.'
    ],
    revisao: [
      'O que é uma alucinação em um LLM? Resultado plausível, porém incorreto ou irrelevante para a tarefa. Alucinação é um resultado que parece factual mas é incorreto ou irrelevante para a tarefa. Em teste, pode ser um caso que cita um critério inexistente.',
      'De onde vêm os vieses de um LLM? Dos dados de treinamento. Os vieses vêm dos dados em que o modelo foi treinado e favorecem certos tipos de informação ou suposições. Eles podem aparecer, por exemplo, em dados de teste sintéticos.',
      'Qual exemplo ilustra um erro de raciocínio do LLM em teste? Priorizar um caso dependente antes do caso de que ele depende. Erros de raciocínio ocorrem em lógica causal, condicional ou passo a passo. Priorizar um caso antes do caso do qual ele depende é um exemplo.',
      'O que acontece ao diminuir a temperatura do LLM na geração? A saída fica mais consistente, com menos aleatoriedade. Diminuir a temperatura reduz a aleatoriedade e torna as respostas mais consistentes. O custo é menos criatividade e mais repetição.',
      'Em que consiste a verificação cruzada para detectar alucinações? Comparar a saída com documentação, requisitos e comportamento conhecido. Consiste em comparar a saída da IA com a documentação existente, os requisitos e o comportamento conhecido do sistema. Ferramentas podem ajudar a achar discrepâncias.',
      'Uma equipe executou os scripts gerados pela IA contra o sistema e viu que dois deles falhavam por lógica incorreta, embora parecessem corretos. Que abordagem de detecção a equipe usou? Teste de saída para detectar erros de raciocínio. Executar os scripts gerados nos objetos de teste revela erros de lógica ou de sintaxe. Isso é o teste de saída, usado para detectar erros de raciocínio.',
      'Uma analista percebeu que todos os nomes e endereços dos dados de teste sintéticos eram de um único país, embora o produto seja global. O que a revisão identificou? Um viés na geração dos dados de teste. Dados concentrados em um único perfil sinalizam viés na geração. A revisão deve checar se os dados sintéticos representam o público de forma justa.',
      'Falso: se uma alucinação foi corrigida em uma conversa, ela não pode reaparecer em outra conversa com o mesmo modelo. O comportamento não determinístico faz com que defeitos aparentemente corrigidos reapareçam em outras conversas. Por isso a verificação deve ser contínua.',
      'Técnicas ajudam a mitigar alucinações, erros de raciocínio e vieses: Fornecer contexto completo no prompt; Dividir prompts complexos em segmentos verificados; Comparar resultados entre modelos. Contexto completo, prompts em segmentos e comparação entre modelos reduzem esses riscos. Dar menos informação ao modelo tende a piorar o resultado.',
      'Estratégias reduzem a variabilidade da saída do LLM: Diminuir a temperatura; Definir sementes aleatórias, quando disponível; Automatizar parte da verificação de saída. Diminuir a temperatura e definir sementes aleatórias reduzem a variação, quando suportado. Nenhuma das duas garante resultados idênticos.',
      'Ordem correta (uma sequência razoável para reduzir erros de uma tarefa de teste com ia): Fornecer contexto completo e formato claro; depois Dividir a tarefa em etapas; depois Comparar resultados entre modelos, se cabível; depois Verificar a saída com revisão ou execução. Primeiro garante-se o contexto e o formato, depois divide-se a tarefa, em seguida compara-se e verifica-se. Esse fluxo reduz a chance de erros chegarem ao testware final.',
      'Associação (cada risco à abordagem de detecção correspondente): Alucinação corresponde a Verificação cruzada com a documentação; Erro de raciocínio corresponde a Validação lógica e teste da saída; Viés corresponde a Revisão da representação justa dos dados. Cada risco pede um tipo de verificação: cruzar fatos, validar a lógica ou revisar a representação. Associá-los orienta a revisão proporcional.',
      'Reduzir a temperatura diminui a aleatoriedade, e definir uma semente aleatória melhora a reprodutibilidade. Diminuir a temperatura reduz a aleatoriedade, e a semente aleatória melhora a reprodutibilidade. Ainda assim a reprodutibilidade total não é garantida.',
      'A IA gerou 40 casos de teste. A revisão cruzada com a especificação mostrou que 6 citavam regras inexistentes. Que porcentagem dos casos era alucinação? Resposta: 15. Dividindo 6 por 40 obtemos 0,15, ou 15 por cento dos casos. Esses casos devem ser descartados ou corrigidos.',
      'Como se chama a inclinação sistemática das saídas de um LLM herdada dos dados de treinamento? viés. Essa inclinação é chamada de viés. Ela pode afetar dados de teste e critérios de aceite gerados.',
      'Em IA generativa, o que se chama de alucinação? Saída plausível porém falsa ou sem fundamento. É uma saída que parece plausível e confiante, mas é falsa ou sem base nos dados ou no contexto. Por isso exige verificação.',
      'O que é viés em um modelo de IA? Inclinação sistemática nas saídas, em geral herdada dos dados. É uma inclinação sistemática nas saídas que favorece ou prejudica certos grupos ou perspectivas, em geral herdada dos dados de treinamento. Pode gerar resultados injustos.',
      'Qual é um exemplo de erro de raciocínio de um LLM? Concluir errado, com texto lógico, em um cálculo de várias etapas. Chegar a uma conclusão incorreta mesmo com premissas corretas, por exemplo errando uma conta com várias etapas. O texto parece lógico, mas o resultado está errado.',
      'Como a verificação cruzada ajuda a detectar alucinações? Comparando a saída com fontes confiáveis ou outras execuções. Comparar a saída com fontes confiáveis, ou com outro modelo ou execução, revela afirmações sem respaldo. Concordância entre execuções não prova correção, mas discordância sinaliza risco.',
      'Como se pode detectar erros em código gerado por um LLM? Executando e testando o código gerado. Executando o código e testando-o com casos de teste, pois falhas aparecem na execução mesmo quando o texto parece correto. A revisão humana complementa.',
      'Qual medida ajuda a mitigar viés nas saídas? Usar exemplos diversos e revisar as saídas criticamente. Usar dados e exemplos diversos, instruir o modelo a considerar diferentes perfis e revisar as saídas com olhar crítico. Não existe eliminação total.',
      'O que controla o parâmetro temperatura de um LLM? O grau de aleatoriedade das respostas. Controla o grau de aleatoriedade da escolha das palavras: valores baixos dão respostas mais previsíveis e valores altos, mais variadas. Afeta a reprodutibilidade.',
      'Que combinação de parâmetros favorece respostas mais reproduzíveis? Temperatura baixa e semente fixa. Temperatura baixa e uso de uma semente fixa, quando suportado, reduzem a variação entre execuções. Mesmo assim, a repetição exata pode não ser garantida.',
      'O LLM gerou um caso de teste que cita um requisito RF-099, que não existe na especificação. Qual deve ser a conduta do testador? Verificar o requisito na fonte e descartar o caso se for inventado. Verificar se o requisito citado existe na documentação real e descartar o caso se for inventado, tratando-o como alucinação. Não se deve confiar em referências sem checar.',
      'Os dados de teste gerados pelo LLM trazem quase sempre nomes e endereços do mesmo perfil de usuário. Qual risco a equipe deve considerar? Viés que reduz a representatividade dos dados de teste. O modelo pode reproduzir o viés dos dados, gerando dados e casos que não representam todos os perfis de usuários. Convém diversificar e revisar.',
      'Ao reexecutar o mesmo prompt, o LLM gera casos de teste diferentes, e o time quer resultados mais estáveis. O que explica e como reduzir o problema? A amostragem causa variação; reduzir temperatura e fixar a semente. A variação vem da amostragem aleatória e pode ser reduzida baixando a temperatura e fixando a semente, quando possível. Também se deve avaliar com várias execuções.',
      'O time usa um LLM para resumir regras de negócio e teme resumos incorretos. Qual sequência de ações reduz o risco de erros? Pedir justificativa, conferir com a fonte e revisar por humano. Pedir justificativa, verificar contra a fonte e submeter a revisão humana forma camadas de proteção. Nenhuma camada sozinha é garantia.',
      'Riscos ligados às saídas de LLMs: Alucinações; Viés; Erros de raciocínio. Alucinações, viés e erros de raciocínio são riscos conhecidos. A cor da fonte não é risco de conteúdo.',
      'Práticas ajudam a detectar saídas erradas: Verificar fontes confiáveis; Executar e testar o código gerado; Revisão humana. Verificar fontes, executar o código gerado e revisar por humanos ajudam. Confiar sem verificar não.',
      'Influenciam a variação das respostas: Temperatura; Amostragem; Formulação do prompt. Temperatura, amostragem e formulação do prompt influenciam. A cor do teclado não.',
      'Falso: uma resposta escrita com tom confiante pelo LLM é necessariamente correta. O tom confiante não garante correção, pois o modelo pode alucinar com fluência. A verificação é necessária.',
      'Ordem correta (as camadas para mitigar alucinações em uma tarefa de teste): Fornecer contexto confiável no prompt; depois Pedir justificativa e fontes; depois Verificar a saída contra a fonte; depois Fazer a revisão humana final. Fornece-se contexto confiável, pede-se justificativa, verifica-se a saída contra a fonte e então se faz a revisão humana. Cada camada reduz o risco.',
      'Associação (cada risco à sua descrição): Alucinação corresponde a Saída plausível, porém falsa; Viés corresponde a Inclinação sistemática nas saídas; Erro de raciocínio corresponde a Conclusão errada apesar de premissas corretas. Esses riscos afetam a confiabilidade das saídas de formas diferentes.',
      'Com temperatura baixa, a saída é mais previsível, e com temperatura alta, é mais variada. A temperatura baixa torna a saída mais previsível. A alta torna mais variada.',
      'De 60 casos gerados por um LLM, 9 citavam requisitos inexistentes e foram descartados. Qual percentual foi descartado? Resposta: 15. Divide-se 9 por 60, o que dá 0,15. Portanto, 15%.',
      'Como se chama a saída plausível porém falsa gerada por um LLM? alucinação. É a alucinação. Exige verificação humana.',
      'Qual parâmetro de um LLM controla o grau de aleatoriedade da escolha das palavras? temperatura. É a temperatura. Valores baixos dão respostas mais previsíveis.'
    ],
    dicas: [
      'Quando a questão descrever algo inventado, é alucinação; lógica quebrada, é erro de raciocínio; inclinação sistemática por causa dos dados, é viés.',
      'Lembre as duas alavancas de reprodutibilidade: temperatura mais baixa e semente aleatória fixa. Nenhuma garante o mesmo resultado sempre.',
      'Detecção de erros de raciocínio inclui executar os testes ou scripts gerados.'
    ],
    pratique: { texto: 'Peça a uma IA 5 casos de teste para uma tela real e marque cada caso como confirmado, duvidoso ou inventado, cruzando com a especificação. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 3, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
