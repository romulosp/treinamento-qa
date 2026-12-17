(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g02', titulo: 'Recursos do LLM, chatbots e aplicativos de teste', tipo: 'padrao',
    roteiro: 'Uma bancada de teste mostra sete gavetas acesas, uma por capacidade do LLM: requisitos, casos, oráculos, dados, automação, resultados e documentos. Depois a tela divide em dois caminhos: de um lado um balão de conversa (chatbot), do outro uma esteira conectada por API dentro da ferramenta de teste.',
    oque: [
      'Os LLMs leem e escrevem linguagem natural e código. Por isso entendem requisitos, especificações, capturas de tela, código, casos de teste e relatórios de defeito. No teste, os principais recursos são: analisar e melhorar requisitos, apoiar a criação de casos, gerar oráculos de teste (resultados esperados), gerar dados de teste, apoiar a automação, analisar resultados e criar testware, como planos e relatórios.',
      'Há duas formas de usar a IA generativa. O chatbot de IA oferece uma conversa livre: o testador pergunta, refina e recebe respostas na hora. O aplicativo de teste com tecnologia LLM integra o modelo por API a uma ferramenta, para tarefas bem definidas e muitas vezes automatizadas, com mais personalização e escala.'
    ],
    analogia: [
      'O chatbot é como um colega sentado ao lado: você conversa, pede ajustes e ele responde. O aplicativo com LLM é como uma máquina na linha de produção, programada para executar um passo específico, de forma repetível, para muita gente.',
      'Os sete recursos são como as ferramentas de um canivete suíço: cada uma serve a uma tarefa, mas o canivete não substitui o artesão que decide o que cortar.'
    ],
    veja: ['Na animação, uma história de usuário entra por um lado. No caminho do chatbot, ela vai e volta com refinamentos manuais. No caminho do aplicativo, ela passa por uma esteira que devolve casos de teste num formato fixo, sem conversa.'],
    quando: [
      'Use o chatbot para tarefas de rotina, exploração de requisitos, aprendizado de conceitos e apoio ao teste exploratório, onde o feedback rápido e a conversa ajudam.',
      'Use o aplicativo integrado quando a tarefa for repetitiva e bem definida, como gerar casos em lote, analisar defeitos ou sintetizar dados, e quando houver necessidade de escala e padronização.'
    ],
    pontos: [
      'Recursos: análise e melhoria de requisitos, apoio à criação de casos, geração de oráculos e de dados, apoio à automação, análise de resultados e criação de testware.',
      'Os LLMs podem apontar ambiguidades, inconsistências e informações ausentes em requisitos e gerar perguntas para os stakeholders.',
      'Chatbot de IA: interface de conversa, resposta imediata, bom para tarefas de rotina, exploração e integração de novos testadores, acessível a perfis não técnicos.',
      'Aplicativo de teste com LLM: integração por API, tarefas bem definidas e automatizadas, mais personalização e escalabilidade.',
      'Em usos avançados, organizações criam agentes de IA para funções específicas de teste.',
      'Em ambos os modelos de interação, uma engenharia de prompts sólida é essencial para resultados precisos e relevantes.',
      'Três formas de usar IA generativa em teste: chatbot de IA (conversa geral com o LLM), ferramenta de teste conhecida que incorpora recursos de IA (por exemplo, sugerir casos) e aplicativo próprio baseado em LLM, que encaixa o modelo num fluxo específico com prompts predefinidos, dados controlados e integrações. Para todos gerarem casos no mesmo formato a partir do repositório, o aplicativo com prompts padronizados é o mais adequado.',
      'Uso responsável de um LLM para gerar casos: definir a tarefa e os requisitos de entrada, escrever o prompt com contexto, gerar a saída e revisar e corrigir antes de usar. No chatbot: escrever o prompt, receber a resposta, avaliar e refinar e incorporar o resultado validado.',
      'A responsabilidade pela qualidade do teste continua com o testador e a equipe, nunca com o modelo. O LLM pode errar, alucinar ou omitir riscos; por isso as saídas são revisadas, dados sensíveis são protegidos e resultados são validados antes do uso.'
    ],
    armadilhas: [
      'Achar que o chatbot e o aplicativo de teste são a mesma coisa: diferem em flexibilidade, integração e escala.',
      'Achar que o oráculo gerado pela IA é sempre confiável: é um rascunho a verificar.',
      'Achar que os chatbots servem só a pessoas técnicas: a interface de conversa os torna acessíveis a stakeholders não técnicos.',
      'Achar que a IA substitui a engenharia de prompts quando há integração por API: os prompts continuam essenciais.',
      'Uma lista de ambiguidades gerada pelo LLM pode conter falsos problemas: valide cada ponto com o analista antes de agir.',
      'Ao calcular economia com IA, some o tempo de rascunho e o de revisão: 40 minutos manuais contra 10 de rascunho mais 10 de revisão economizam 20; 40 casos de 3 minutos (120) contra 2 minutos cada (80) economizam 40.'
    ],
    exemplos: [
      'Um analista pede ao chatbot que liste ambiguidades em um requisito de login e recebe perguntas para levar ao product owner.',
      'Uma ferramenta de gestão de testes chama um LLM por API para gerar rascunhos de casos de teste a cada história nova.',
      'Um engenheiro de automação pede ao modelo que transforme um caso de teste em script e sugira melhorias num script existente.'
    ],
    caso: {
      situacao: 'Uma equipe novata em teste exploratório queria ajuda para cobrir um sistema de agendamento sem documentação completa.',
      decisao: 'Usou um chatbot de IA para explorar requisitos, listar cenários e gerar perguntas, refinando as respostas passo a passo e revisando tudo com uma especialista.',
      resultado: 'O grupo ganhou um roteiro inicial rápido e um conjunto de dúvidas para esclarecer, sem tratar a saída como definitiva.'
    },
    casos: [
      { situacao: 'Um requisito diz que o sistema deve responder rápido.', problema: 'A frase é vaga e gera interpretações diferentes.', solucao: 'Pedir à IA que aponte ambiguidades e proponha perguntas ao stakeholder.', resultado: 'O requisito ganha critérios mensuráveis antes do desenvolvimento.' },
      { situacao: 'Uma organização gera casos de teste em lote para centenas de histórias.', problema: 'Conversar com um chatbot história por história não escala.', solucao: 'Integrar o LLM por API à ferramenta de teste, com prompts padronizados.', resultado: 'O processo é repetível e fácil de auditar.' },
      { situacao: 'Um relatório de defeitos precisa ser classificado por gravidade e prioridade.', problema: 'O volume é grande e o tempo, curto.', solucao: 'Pedir ao LLM um resumo e uma classificação inicial, revisados por uma pessoa.', resultado: 'A triagem fica mais rápida sem abrir mão da decisão humana.' }
    ],
    aprofundamento: [
      'Mesmo quando o LLM gera dados de teste, valores limite e combinações, ele pode errar. A verificação cruzada com a base de teste continua obrigatória, e o risco de cada tarefa dita o nível de revisão.',
      'Em implementações avançadas, os aplicativos viram agentes que combinam o LLM com ferramentas, tema do capítulo 4. O que muda é o grau de autonomia, não a necessidade de supervisão.',
      'Na geração de dados de teste, o LLM produz rapidamente dados variados e realistas, inclusive casos extremos e em grande volume, mas a conferência humana continua necessária.'
    ],
    revisao: [
      'Qual recurso do LLM ajuda a produzir os resultados esperados de um teste? Geração de oráculos de teste. Os oráculos de teste definem o resultado esperado de um caso, e o LLM pode sugeri-los. A sugestão continua sendo um rascunho a verificar.',
      'O que caracteriza um chatbot de IA no apoio ao teste? Interface de conversa com respostas imediatas em linguagem natural. O chatbot oferece uma interface de conversa para interagir diretamente com o LLM. O testador faz perguntas e refina as respostas em linguagem natural.',
      'Como o LLM pode apoiar a análise de requisitos? Identificando ambiguidades e gerando perguntas para esclarecer. Ele pode apontar ambiguidades, inconsistências e informações ausentes e gerar perguntas para os stakeholders. Isso ajuda a esclarecer os requisitos antes de testar.',
      'O que diferencia um aplicativo de teste com tecnologia LLM de um chatbot? Integra o LLM por API para tarefas definidas e automatizadas. O aplicativo integra o LLM por API a ferramentas de teste, para tarefas bem definidas e muitas vezes automatizadas. Isso dá mais personalização e escalabilidade.',
      'Qual é um exemplo de apoio do LLM à automação de testes? Gerar scripts a partir da descrição do caso de teste. O LLM pode gerar scripts a partir da descrição de um caso e sugerir melhorias nos scripts existentes. Os scripts gerados devem ser executados e revisados.',
      'Uma testadora novata quer entender rapidamente um conceito de teste e explorar cenários para um requisito, refinando as perguntas aos poucos. Que modelo de interação é mais adequado? Um chatbot de IA. Quando a necessidade é esclarecer dúvidas e explorar ideias de forma interativa, o chatbot é indicado. Ele dá feedback rápido e aceita refinamentos.',
      'Uma empresa precisa gerar, toda semana, rascunhos de casos de teste para centenas de histórias de usuário, sempre no mesmo formato. Que abordagem atende melhor a necessidade da organização? Um aplicativo de teste com LLM integrado por API. Tarefas repetitivas, padronizadas e em grande volume pedem integração por API. O aplicativo de teste com LLM oferece escala e padronização.',
      'Falso: quando o LLM está integrado a uma ferramenta de teste por API, a engenharia de prompts deixa de ser necessária. Em chatbots e em aplicativos integrados, prompts cuidadosos são essenciais para resultados precisos. A integração só automatiza o envio dos prompts.',
      'Recursos do LLM para tarefas de teste: Análise de resultados de teste; Geração de dados de teste; Criação de testware, como relatórios. Entre os recursos estão análise de resultados, geração de dados e criação de testware. Montar hardware e instalar sistemas operacionais não são recursos do LLM.',
      'Vantagens dos chatbots de IA no teste: Interface intuitiva acessível a stakeholders não técnicos; Feedback rápido para tarefas de rotina; Apoio ao teste exploratório e à integração de novos testadores. Os chatbots dão feedback rápido, são fáceis de usar e servem a perfis não técnicos. Não oferecem, por si sós, automação em escala integrada à ferramenta.',
      'Ordem correta (os passos de um uso típico de chatbot para analisar um requisito): Escrever o prompt com o requisito; depois Receber a resposta do chatbot; depois Avaliar a resposta e refinar o prompt; depois Incorporar o resultado validado ao trabalho. Em seguida refina o prompt e só então incorpora o que foi validado.',
      'Associação (cada recurso do llm ao exemplo de uso): Geração de dados de teste corresponde a Criar valores limite e combinações; Análise de resultados corresponde a Resumir execuções e classificar anomalias; Criação de testware corresponde a Redigir um relatório de teste. Cada recurso corresponde a uma etapa do processo de teste, da análise ao relato. Relacionar recurso e exemplo reforça o que o LLM faz de útil em cada fase.',
      'O chatbot de IA oferece interação por conversa, e o aplicativo de teste com LLM integra o modelo por API. O chatbot oferece interação por conversa, enquanto o aplicativo integra o LLM por API. Em ambos, o resultado depende da qualidade do prompt.',
      'Um testador leva 40 minutos para rascunhar casos de teste de uma história. Com apoio de IA, o rascunho leva 10 minutos, mais 10 minutos de revisão. Quantos minutos são economizados por história? Resposta: 20. Com IA o tempo total é 10 mais 10, ou seja, 20 minutos. A economia é 40 menos 20, que dá 20 minutos por história.',
      'Como se chama a fonte que define o resultado esperado de um teste, cuja geração o LLM pode apoiar? oráculo de teste. O oráculo de teste é a fonte do resultado esperado, usada para decidir se o teste passou. Um oráculo gerado por IA deve ser verificado antes de ser usado.',
      'Como um LLM pode apoiar a definição de resultados esperados (oráculos) de teste? Sugerindo resultados esperados que o testador revisa e valida. Pode sugerir resultados esperados a partir de requisitos e exemplos, que o testador então revisa e valida. A responsabilidade pela correção continua humana.',
      'Qual tarefa de análise de requisitos um LLM pode apoiar? Apontar ambiguidades e inconsistências em requisitos. Pode apontar ambiguidades, omissões e inconsistências em requisitos, e sugerir perguntas ao analista. As sugestões precisam de revisão.',
      'Como um LLM pode apoiar a automação de testes? Gerando rascunhos de scripts que são revisados e adaptados. Pode gerar rascunhos de scripts e dados de teste que o testador revisa, adapta e executa. O código gerado deve ser verificado antes do uso.',
      'Qual benefício o LLM oferece na geração de dados de teste? Gerar dados variados e realistas rapidamente, com conferência humana. Gera rapidamente dados variados e realistas, inclusive casos extremos, em grande volume. É preciso conferir validade e evitar dados pessoais reais.',
      'O que é um chatbot baseado em LLM? Interface de conversa em que o LLM responde em linguagem natural. É uma interface de conversa em que o usuário envia mensagens e o LLM responde em linguagem natural. Serve para tarefas gerais de apoio.',
      'O que diferencia um aplicativo baseado em LLM de um chatbot genérico? Integra o LLM a um fluxo específico com prompts e dados predefinidos. O aplicativo incorpora o LLM a um fluxo específico, com prompts predefinidos, dados e integrações, para uma tarefa definida. O usuário não precisa escrever tudo.',
      'Qual característica define ferramentas de teste com recursos de IA generativa? Ferramentas de teste que incorporam recursos de IA generativa. São ferramentas de teste conhecidas que incorporam recursos de IA, como sugerir casos ou consertar scripts, dentro do fluxo existente. O fornecedor precisa ser avaliado.',
      'Por que a saída do LLM em tarefas de teste precisa de revisão humana? O LLM pode errar e o testador responde pelo resultado. O LLM pode errar, alucinar ou omitir riscos, e o testador responde pela qualidade do resultado. A revisão reduz esse risco.',
      'O time precisa escrever em poucas horas casos de teste para uma nova tela de cadastro. Como o LLM pode ajudar sem comprometer a qualidade? Gerar um rascunho de casos e revisá-los antes de usar. Gerando um primeiro conjunto de casos a partir dos requisitos, que o testador revisa, corrige e complementa. O ganho de tempo vem do rascunho, não da dispensa da revisão.',
      'Uma empresa quer que todos os testadores gerem casos no mesmo formato, usando sempre os requisitos do repositório. Qual opção é a mais adequada para ter prompts padronizados e dados controlados? Um aplicativo baseado em LLM com prompts predefinidos e integração ao repositório. Um aplicativo baseado em LLM, com prompts predefinidos e integrações, dá consistência e controle. O chatbot livre depende do que cada pessoa escreve.',
      'O LLM listou dez possíveis ambiguidades em uma especificação. O que o testador deve fazer com a lista gerada? Validar os pontos com o analista antes de agir. Deve validar cada ponto com o analista, pois o LLM pode apontar falsos problemas ou perder outros. A lista serve de ponto de partida.',
      'Tarefas de teste um LLM pode apoiar: Análise de requisitos; Geração de dados de teste; Rascunho de casos de teste. Pode apoiar análise de requisitos, geração de dados e rascunhos de casos e scripts. Não pode assumir a responsabilidade pelo resultado.',
      'Formas de usar IA generativa em teste: Chatbot de IA; Ferramenta de teste com recursos de IA; Aplicativo próprio baseado em LLM. Chatbots, ferramentas de teste com IA e aplicativos próprios baseados em LLM são formas. Cada uma tem riscos e custos distintos.',
      'Cuidados são recomendados ao usar LLM em teste: Revisar as saídas; Proteger dados sensíveis; Validar antes de usar. Revisar as saídas, proteger dados sensíveis e validar os resultados antes de usá-los. Confiar cegamente é um risco.',
      'Falso: o uso de um LLM transfere ao modelo a responsabilidade pela qualidade do teste. A responsabilidade permanece com o testador e a equipe, que devem revisar e validar o resultado. O LLM é uma ferramenta de apoio.',
      'Ordem correta (o uso responsável de um llm para gerar casos de teste): Definir a tarefa e os requisitos de entrada; depois Escrever o prompt com contexto; depois Gerar a saída; depois Revisar e corrigir antes de usar. Define-se a tarefa, escreve-se o prompt com contexto, gera-se a saída, revisa-se e só então se adota. A revisão fecha o processo.',
      'Associação (cada opção de uso de ia generativa à sua descrição): Chatbot de IA corresponde a Interface de conversa geral com o LLM; Ferramenta de teste com IA corresponde a Ferramenta de teste que incorpora recursos de IA; Aplicativo próprio com LLM corresponde a Solução específica com prompts e dados definidos. As opções diferem no controle e na especificidade.',
      'O oráculo de teste define o resultado esperado, e o testador deve validar a sugestão do LLM. Oráculos de teste definem o resultado esperado. O LLM pode sugerir, e o testador valida.',
      'Escrever 40 casos de teste leva 3 minutos por caso. Com um LLM, o rascunho de cada caso leva 1 minuto, mais 1 minuto de revisão. Quantos minutos o time economiza no total? Resposta: 40. Sem o LLM são 40 x 3 = 120 minutos. Com o LLM são 40 x 2 = 80 minutos. A economia é de 40 minutos.',
      'Como se chama o mecanismo que define o resultado esperado de um teste? oráculo. É o oráculo de teste. Serve de referência para decidir se o teste passou.',
      'Como se chama a interface que permite conversar com um LLM por mensagens? chatbot. É o chatbot. Responde em linguagem natural.'
    ],
    dicas: [
      'Quando a questão falar de conversa rápida, esclarecimento e exploração, pense em chatbot; quando falar de API, tarefas definidas e escala, pense em aplicativo com LLM.',
      'Lembre os sete recursos como uma cadeia que acompanha o processo de teste, da análise de requisitos até a documentação.',
      'Toda resposta que fala em qualidade do resultado leva à engenharia de prompts.'
    ],
    pratique: { texto: 'Liste três tarefas do seu dia que um chatbot resolveria e duas que pediriam um aplicativo integrado à ferramenta de teste. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 1, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
