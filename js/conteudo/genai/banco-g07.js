(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g07');

  b.unica('pontos', 'Definição de alucinação', 'f', 'GenAI-3.1.1', 'K1', 'O que é uma alucinação em um LLM?',
    'Alucinação é um resultado que parece factual mas é incorreto ou irrelevante para a tarefa. Em teste, pode ser um caso que cita um critério inexistente.',
    [['Resultado plausível, porém incorreto ou irrelevante para a tarefa', 'É a definição.'], ['Uma falha de hardware', 'Não é isso.'], ['Uma resposta idêntica à anterior', 'Isso é repetição.'], ['Uma saída em outro idioma', 'Não é alucinação.']])
  .unica('pontos', 'Definição de viés', 'f', 'GenAI-3.1.1', 'K1', 'De onde vêm os vieses de um LLM?',
    'Os vieses vêm dos dados em que o modelo foi treinado e favorecem certos tipos de informação ou suposições. Eles podem aparecer, por exemplo, em dados de teste sintéticos.',
    [['Dos dados de treinamento', 'É a origem apontada.'], ['Do teclado do usuário', 'Não é a origem.'], ['Do monitor usado', 'Não tem relação.'], ['Da velocidade da internet', 'Não é a causa.']])
  .unica('oque', 'Erro de raciocínio', 'm', 'GenAI-3.1.1', 'K2', 'Qual exemplo ilustra um erro de raciocínio do LLM em teste?',
    'Erros de raciocínio ocorrem em lógica causal, condicional ou passo a passo. Priorizar um caso antes do caso do qual ele depende é um exemplo.',
    [['Priorizar um caso dependente antes do caso de que ele depende', 'É falha de lógica multicritério.'], ['Escrever um texto em português correto', 'Não é erro.'], ['Responder rapidamente', 'Velocidade não é erro.'], ['Usar uma fonte maior', 'Não tem relação.']])
  .unica('oque', 'Temperatura', 'm', 'GenAI-3.1.4', 'K1', 'O que acontece ao diminuir a temperatura do LLM na geração?',
    'Diminuir a temperatura reduz a aleatoriedade e torna as respostas mais consistentes. O custo é menos criatividade e mais repetição.',
    [['A saída fica mais consistente, com menos aleatoriedade', 'É o efeito esperado.'], ['A saída fica sempre idêntica em qualquer modelo', 'Não há garantia total.'], ['O modelo deixa de alucinar', 'Não elimina alucinações.'], ['O modelo passa a ler imagens', 'Não tem relação.']])
  .unica('oque', 'Verificação cruzada', 'm', 'GenAI-3.1.2', 'K2', 'Em que consiste a verificação cruzada para detectar alucinações?',
    'Consiste em comparar a saída da IA com a documentação existente, os requisitos e o comportamento conhecido do sistema. Ferramentas podem ajudar a achar discrepâncias.',
    [['Comparar a saída com documentação, requisitos e comportamento conhecido', 'É a definição.'], ['Pedir ao modelo para confirmar a si mesmo, apenas', 'Isso não é verificação independente.'], ['Ignorar divergências', 'Não detecta nada.'], ['Apagar a resposta', 'Não detecta alucinação.']])
  .cenario('casos', 'Detecção por execução', 'd', 'GenAI-3.1.2', 'K3', 'Que abordagem de detecção a equipe usou?',
    'Executar os scripts gerados nos objetos de teste revela erros de lógica ou de sintaxe. Isso é o teste de saída, usado para detectar erros de raciocínio.',
    'Uma equipe executou os scripts gerados pela IA contra o sistema e viu que dois deles falhavam por lógica incorreta, embora parecessem corretos.',
    [['Teste de saída para detectar erros de raciocínio', 'Executar os artefatos gerados revela falhas.'], ['Consulta a especialistas do domínio', 'Não foi o que ocorreu.'], ['Redução da temperatura', 'Não é detecção.'], ['Treinamento do modelo', 'Não é o caso.']])
  .cenario('exemplos', 'Viés nos dados', 'd', 'GenAI-3.1.2', 'K3', 'O que a revisão identificou?',
    'Dados concentrados em um único perfil sinalizam viés na geração. A revisão deve checar se os dados sintéticos representam o público de forma justa.',
    'Uma analista percebeu que todos os nomes e endereços dos dados de teste sintéticos eram de um único país, embora o produto seja global.',
    [['Um viés na geração dos dados de teste', 'Representação desequilibrada.'], ['Uma alucinação de código', 'Não se trata de código.'], ['Um erro de conexão', 'Não é o caso.'], ['Uma falha de hardware', 'Não é o caso.']])
  .vf('pontos', 'Erro corrigido', 'd', 'GenAI-3.1.4', 'K2', 'Verdadeiro ou falso: se uma alucinação foi corrigida em uma conversa, ela não pode reaparecer em outra conversa com o mesmo modelo.',
    'O comportamento não determinístico faz com que defeitos aparentemente corrigidos reapareçam em outras conversas. Por isso a verificação deve ser contínua.',
    false, 'Seria verdade se o modelo fosse determinístico e sem memória de variação, mas ele não é.', 'O syllabus diz que os erros podem reaparecer em outra conversa.')
  .multi('pontos', 'Mitigação', 'd', 'GenAI-3.1.3', 'K2', 'Quais técnicas ajudam a mitigar alucinações, erros de raciocínio e vieses?',
    'Contexto completo, prompts em segmentos e comparação entre modelos reduzem esses riscos. Dar menos informação ao modelo tende a piorar o resultado.',
    [['Fornecer contexto completo no prompt', 'Reduz lacunas que o modelo preenche mal.'], ['Dividir prompts complexos em segmentos verificados', 'Pega erros cedo.'], ['Comparar resultados entre modelos', 'Ajuda a detectar saídas duvidosas.']],
    [['Omitir dados relevantes para encurtar o prompt', 'Aumenta o risco.'], ['Aceitar a primeira resposta sem checar', 'Não mitiga.']])
  .multi('pontos', 'Reprodutibilidade', 'd', 'GenAI-3.1.4', 'K1', 'Quais estratégias reduzem a variabilidade da saída do LLM?',
    'Diminuir a temperatura e definir sementes aleatórias reduzem a variação, quando suportado. Nenhuma das duas garante resultados idênticos.',
    [['Diminuir a temperatura', 'Reduz a aleatoriedade.'], ['Definir sementes aleatórias, quando disponível', 'Ajuda a repetir a sequência pseudoaleatória.'], ['Automatizar parte da verificação de saída', 'Torna a avaliação mais consistente.']],
    [['Aumentar a temperatura ao máximo', 'Aumenta a variação.'], ['Trocar de modelo a cada execução', 'Aumenta a variação.']])
  .ordenar('veja', 'Mitigação passo a passo', 'd', 'GenAI-3.1.3', 'K2', 'Ordene uma sequência razoável para reduzir erros de uma tarefa de teste com IA.',
    'Primeiro garante-se o contexto e o formato, depois divide-se a tarefa, em seguida compara-se e verifica-se. Esse fluxo reduz a chance de erros chegarem ao testware final.',
    [['Fornecer contexto completo e formato claro', 'Prepara o prompt.'], ['Dividir a tarefa em etapas', 'Encadeia.'], ['Comparar resultados entre modelos, se cabível', 'Revela inconsistências.'], ['Verificar a saída com revisão ou execução', 'Valida antes de usar.']])
  .associar('pontos', 'Risco e detecção', 'd', 'GenAI-3.1.2', 'K3', 'Associe cada risco à abordagem de detecção correspondente.',
    'Cada risco pede um tipo de verificação: cruzar fatos, validar a lógica ou revisar a representação. Associá-los orienta a revisão proporcional.',
    [['Alucinação', 'Verificação cruzada com a documentação', 'Compara com fontes confiáveis.'], ['Erro de raciocínio', 'Validação lógica e teste da saída', 'Executa e checa a coerência.'], ['Viés', 'Revisão da representação justa dos dados', 'Procura desequilíbrios.']], ['Aumentar a janela de contexto'])
  .lacunas('quando', 'Temperatura e semente', 'd', 'GenAI-3.1.4', 'K1', 'Complete a frase.',
    'Diminuir a temperatura reduz a aleatoriedade, e a semente aleatória melhora a reprodutibilidade. Ainda assim a reprodutibilidade total não é garantida.',
    'Reduzir a {1} diminui a aleatoriedade, e definir uma {2} aleatória melhora a reprodutibilidade.',
    [['temperatura', 'Controla a aleatoriedade.'], ['semente', 'Fixa a sequência pseudoaleatória.']], ['temperatura', 'semente', 'janela', 'rede'])
  .numerica('casos', 'Casos descartados', 'd', 'GenAI-3.1.2', 'K3', 'A IA gerou 40 casos de teste. A revisão cruzada com a especificação mostrou que 6 citavam regras inexistentes. Que porcentagem dos casos era alucinação?',
    'Dividindo 6 por 40 obtemos 0,15, ou 15 por cento dos casos. Esses casos devem ser descartados ou corrigidos.',
    15, 0, '%', ['6 / 40 = 0,15.', '0,15 x 100 = 15%.'])
  .curta('oque', 'Termo da inclinação', 'd', 'GenAI-3.1.1', 'K1', 'Como se chama a inclinação sistemática das saídas de um LLM herdada dos dados de treinamento?',
    'Essa inclinação é chamada de viés. Ela pode afetar dados de teste e critérios de aceite gerados.',
    ['viés', 'vies', 'o viés', 'bias'], 'É o viés.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
