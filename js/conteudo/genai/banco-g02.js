(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g02');

  b.unica('pontos', 'Geração de oráculos', 'f', 'GenAI-1.2.1', 'K2', 'Qual recurso do LLM ajuda a produzir os resultados esperados de um teste?',
    'Os oráculos de teste definem o resultado esperado de um caso, e o LLM pode sugeri-los. A sugestão continua sendo um rascunho a verificar.',
    [['Geração de oráculos de teste', 'É o recurso que gera os resultados esperados.'], ['Compilação do código-fonte', 'Não é um recurso de teste do LLM.'], ['Gestão de licenças', 'Não tem relação.'], ['Montagem física de servidores', 'Não é função do LLM.']])
  .unica('pontos', 'Definição de chatbot', 'f', 'GenAI-1.2.2', 'K2', 'O que caracteriza um chatbot de IA no apoio ao teste?',
    'O chatbot oferece uma interface de conversa para interagir diretamente com o LLM. O testador faz perguntas e refina as respostas em linguagem natural.',
    [['Interface de conversa com respostas imediatas em linguagem natural', 'É a característica principal.'], ['Integração obrigatória a uma ferramenta por API', 'Isso caracteriza o aplicativo com LLM.'], ['Execução automática sem nenhum prompt', 'Todo uso depende de prompts.'], ['Uso restrito a programadores', 'É acessível a perfis não técnicos.']])
  .unica('oque', 'Análise de requisitos', 'm', 'GenAI-1.2.1', 'K2', 'Como o LLM pode apoiar a análise de requisitos?',
    'Ele pode apontar ambiguidades, inconsistências e informações ausentes e gerar perguntas para os stakeholders. Isso ajuda a esclarecer os requisitos antes de testar.',
    [['Identificando ambiguidades e gerando perguntas para esclarecer', 'É um dos recursos principais.'], ['Eliminando a necessidade de requisitos', 'Eles continuam necessários.'], ['Aprovando o requisito sem revisão', 'Não substitui a validação humana.'], ['Escrevendo o código de produção', 'Não é esse o recurso descrito.']])
  .unica('pontos', 'Aplicativo com LLM', 'm', 'GenAI-1.2.2', 'K2', 'O que diferencia um aplicativo de teste com tecnologia LLM de um chatbot?',
    'O aplicativo integra o LLM por API a ferramentas de teste, para tarefas bem definidas e muitas vezes automatizadas. Isso dá mais personalização e escalabilidade.',
    [['Integra o LLM por API para tarefas definidas e automatizadas', 'É a diferença central.'], ['Só funciona sem conexão com ferramentas', 'É justamente integrado a elas.'], ['Não usa prompts', 'Os prompts continuam essenciais.'], ['É sempre menos escalável', 'A escalabilidade é uma vantagem.']])
  .unica('pontos', 'Suporte à automação', 'm', 'GenAI-1.2.1', 'K2', 'Qual é um exemplo de apoio do LLM à automação de testes?',
    'O LLM pode gerar scripts a partir da descrição de um caso e sugerir melhorias nos scripts existentes. Os scripts gerados devem ser executados e revisados.',
    [['Gerar scripts a partir da descrição do caso de teste', 'É um apoio descrito no syllabus.'], ['Garantir que nunca haverá falhas de script', 'Não há garantia.'], ['Remover a necessidade de ambientes de teste', 'Ambientes continuam necessários.'], ['Substituir o controle de versões', 'Não é função do LLM.']])
  .cenario('exemplos', 'Escolha da interação', 'd', 'GenAI-1.2.2', 'K2', 'Que modelo de interação é mais adequado?',
    'Quando a necessidade é esclarecer dúvidas e explorar ideias de forma interativa, o chatbot é indicado. Ele dá feedback rápido e aceita refinamentos.',
    'Uma testadora novata quer entender rapidamente um conceito de teste e explorar cenários para um requisito, refinando as perguntas aos poucos.',
    [['Um chatbot de IA', 'Ideal para exploração e feedback rápido.'], ['Um aplicativo em lote sem interação', 'Não permite refinar perguntas aos poucos.'], ['Nenhum, só leitura de livros', 'Perde o apoio interativo.'], ['Um agente totalmente autônomo sem revisão', 'É excessivo para a necessidade.']])
  .cenario('casos', 'Geração em escala', 'd', 'GenAI-1.2.2', 'K2', 'Que abordagem atende melhor a necessidade da organização?',
    'Tarefas repetitivas, padronizadas e em grande volume pedem integração por API. O aplicativo de teste com LLM oferece escala e padronização.',
    'Uma empresa precisa gerar, toda semana, rascunhos de casos de teste para centenas de histórias de usuário, sempre no mesmo formato.',
    [['Um aplicativo de teste com LLM integrado por API', 'Dá escala e padronização.'], ['Conversar com um chatbot a cada história', 'Não escala nem padroniza.'], ['Digitar tudo manualmente sem IA', 'Ignora o ganho de produtividade.'], ['Desativar os prompts padronizados', 'Eles são essenciais.']])
  .vf('pontos', 'Prompts em aplicativos', 'd', 'GenAI-1.2.2', 'K2', 'Verdadeiro ou falso: quando o LLM está integrado a uma ferramenta de teste por API, a engenharia de prompts deixa de ser necessária.',
    'Em chatbots e em aplicativos integrados, prompts cuidadosos são essenciais para resultados precisos. A integração só automatiza o envio dos prompts.',
    false, 'Seria verdade se a ferramenta eliminasse o prompt, mas ele continua sendo a base.', 'O syllabus diz que ambos os modelos exigem uma engenharia de prompts sólida.')
  .multi('pontos', 'Recursos do LLM', 'd', 'GenAI-1.2.1', 'K2', 'Quais são recursos do LLM para tarefas de teste?',
    'Entre os recursos estão análise de resultados, geração de dados e criação de testware. Montar hardware e instalar sistemas operacionais não são recursos do LLM.',
    [['Análise de resultados de teste', 'Resume resultados e classifica anomalias.'], ['Geração de dados de teste', 'Cria conjuntos e valores limite.'], ['Criação de testware, como relatórios', 'Apoia planos e relatórios.']],
    [['Instalar sistemas operacionais em servidores', 'Não é função do LLM.'], ['Substituir contratos de licença', 'Não faz parte.']])
  .multi('pontos', 'Vantagens do chatbot', 'd', 'GenAI-1.2.2', 'K2', 'Quais são vantagens dos chatbots de IA no teste?',
    'Os chatbots dão feedback rápido, são fáceis de usar e servem a perfis não técnicos. Não oferecem, por si sós, automação em escala integrada à ferramenta.',
    [['Interface intuitiva acessível a stakeholders não técnicos', 'Amplia o público.'], ['Feedback rápido para tarefas de rotina', 'Ajuda no dia a dia.'], ['Apoio ao teste exploratório e à integração de novos testadores', 'Dá acesso rápido a conhecimento.']],
    [['Integração nativa e em lote com a ferramenta de teste', 'É mais típica do aplicativo com LLM.'], ['Eliminação da revisão humana', 'A revisão continua necessária.']])
  .ordenar('oque', 'Fluxo de uso do chatbot', 'd', 'GenAI-1.2.2', 'K2', 'Ordene os passos de um uso típico de chatbot para analisar um requisito.',
    'Primeiro o testador descreve o pedido, depois recebe a resposta e a avalia. Em seguida refina o prompt e só então incorpora o que foi validado.',
    [['Escrever o prompt com o requisito', 'Início da interação.'], ['Receber a resposta do chatbot', 'A IA devolve um rascunho.'], ['Avaliar a resposta e refinar o prompt', 'Ciclo de melhoria.'], ['Incorporar o resultado validado ao trabalho', 'Só o que foi revisado entra.']])
  .associar('pontos', 'Recurso e exemplo', 'd', 'GenAI-1.2.1', 'K2', 'Associe cada recurso do LLM ao exemplo de uso.',
    'Cada recurso corresponde a uma etapa do processo de teste, da análise ao relato. Relacionar recurso e exemplo reforça o que o LLM faz de útil em cada fase.',
    [['Geração de dados de teste', 'Criar valores limite e combinações', 'Apoia o projeto de teste.'], ['Análise de resultados', 'Resumir execuções e classificar anomalias', 'Apoia o monitoramento.'], ['Criação de testware', 'Redigir um relatório de teste', 'Apoia a documentação.']], ['Instalar o ambiente'])
  .lacunas('quando', 'Chatbot e aplicativo', 'd', 'GenAI-1.2.2', 'K1', 'Complete a frase.',
    'O chatbot oferece interação por conversa, enquanto o aplicativo integra o LLM por API. Em ambos, o resultado depende da qualidade do prompt.',
    'O {1} de IA oferece interação por conversa, e o aplicativo de teste com LLM integra o modelo por {2}.',
    [['chatbot', 'É a interface de conversa.'], ['API', 'É a forma de integração.']], ['chatbot', 'API', 'planilha', 'servidor'])
  .numerica('casos', 'Ganho de tempo', 'd', 'GenAI-1.2.1', 'K2', 'Um testador leva 40 minutos para rascunhar casos de teste de uma história. Com apoio de IA, o rascunho leva 10 minutos, mais 10 minutos de revisão. Quantos minutos são economizados por história?',
    'Com IA o tempo total é 10 mais 10, ou seja, 20 minutos. A economia é 40 menos 20, que dá 20 minutos por história.',
    20, 0, 'minutos', ['10 + 10 = 20.', '40 - 20 = 20.'])
  .curta('oque', 'Oráculo de teste', 'd', 'GenAI-1.2.1', 'K1', 'Como se chama a fonte que define o resultado esperado de um teste, cuja geração o LLM pode apoiar?',
    'O oráculo de teste é a fonte do resultado esperado, usada para decidir se o teste passou. Um oráculo gerado por IA deve ser verificado antes de ser usado.',
    ['oráculo de teste', 'oraculo de teste', 'oráculo', 'oraculo'], 'É o oráculo de teste.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
