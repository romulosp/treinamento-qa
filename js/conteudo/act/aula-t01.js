(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAct', './estrutura');

  var M = {
    id: 't01', titulo: 'Relações fundamentais entre negócio, requisitos e teste de aceite', tipo: 'padrao',
    roteiro: 'Uma escada desce de um grande objetivo de negócio até as necessidades e os requisitos. Cada degrau vira uma história de usuário, que recebe uma lista de critérios de aceite, e de cada critério sai um teste de aceite. Depois duas pessoas, uma de negócio e outra de teste, montam as peças juntas, enquanto uma lupa mostra o que acontece quando uma história é vaga.',
    oque: [
      'Os objetivos de negócio dizem aonde a organização quer chegar. As necessidades de negócio descrevem o que falta para chegar lá, e os requisitos descrevem, em detalhe, o que a solução precisa fazer. Quem faz análise de negócio percorre esse caminho do mais geral ao mais específico. Em times ágeis os mesmos níveis existem, só com outros nomes, como funcionalidades e histórias de usuário.',
      'Um critério de aceite é uma afirmação mensurável, que pode ser verdadeira ou falsa, ligada a um requisito ou a uma história de usuário. Ele diz o que testar, não como testar. Já o teste de aceite é derivado do critério e especifica como verificá-lo. Em resumo: o requisito diz o que se quer, o critério diz como saber se foi atendido, e o teste mostra a execução dessa verificação.',
      'A qualidade dos requisitos afeta diretamente o teste. Requisitos vagos ou ambíguos obrigam quem testa a fazer suposições, e isso gera testes inválidos, retrabalho e incerteza sobre a liberação. Em ágil, o checklist INVEST ajuda a avaliar histórias, e a norma ISO/IEC/IEEE 29148 traz boas práticas de engenharia de requisitos.',
      'A análise de negócio e o teste se encaixam: os requisitos detalhados são a base do teste, quem testa contribui para definir e verificar os critérios, e juntos avaliam o impacto de mudanças. Mais adiante, quem faz análise de negócio ajuda na implementação e na execução, revisa scripts, apoia a criação de dados e avalia resultados. Com ATDD e BDD, os testes de aceite nascem já na análise dos requisitos.'
    ],
    analogia: [
      'Pense na reforma de uma casa. O objetivo é morar com mais conforto, a necessidade é uma cozinha maior, o requisito é derrubar uma parede e instalar bancada com tantos metros. O critério de aceite é "a bancada mede 3 metros e suporta a pia", e o teste de aceite é pegar a trena e conferir. Se o pedido for só "quero uma cozinha boa", ninguém sabe o que conferir.',
      'Analista de negócio e testador são como arquiteta e fiscal de obra que combinam a planta antes de a primeira parede subir, em vez de brigar na entrega das chaves.'
    ],
    veja: ['Na animação, a história "o cliente paga com cartão" ganha critérios mensuráveis. Uma versão vaga ("o pagamento deve ser rápido") fica amarela, e a dupla de negócio e teste a reescreve com um número até que o teste possa dar verde ou vermelho.'],
    quando: [
      'Use estas relações sempre que uma história ou requisito chegar para refinamento: pergunte qual objetivo de negócio ela atende, quais critérios a validam e se estão claros o bastante para virar teste.',
      'Use a colaboração entre negócio e teste desde o início do projeto, não só perto da liberação, para que o significado de "aceitável" seja comum a todos.'
    ],
    pontos: [
      'Objetivos de negócio, necessidades de negócio, requisitos de negócio e requisitos de produto descrevem o que deve ser alcançado em níveis de abstração diferentes.',
      'Critérios de aceite são mensuráveis, verdadeiros ou falsos, ligados a um requisito ou história, e dizem o que testar.',
      'Testes de aceite são derivados dos critérios e especificam como verificá-los.',
      'Requisitos vagos ou ambíguos geram suposições, testes inválidos, retrabalho e riscos de qualidade.',
      'O checklist INVEST avalia histórias de usuário, e a ISO/IEC/IEEE 29148 traz boas práticas de engenharia de requisitos.',
      'Quem analisa negócio e quem testa colaboram na definição de critérios, no planejamento por risco, na análise de impacto de mudanças e na avaliação de resultados.',
      'ATDD produz testes de aceite de forma colaborativa; BDD usa Gherkin com Dado, Quando e Então. Ambos tratam os testes como documentação viva.',
      'Critérios de aceite têm duas formas comuns: orientados a regras, uma lista de condições verificáveis, e orientados a cenários, no formato Dado, Quando e Então. No Gherkin, Dado (Given) prepara o contexto, Quando (When) descreve a ação e Então (Then) descreve o resultado observável esperado.',
      'Um bom critério é claro, verificável de forma objetiva e focado no resultado, a ponto de duas pessoas chegarem ao mesmo veredito ao conferi-lo. Ruim: o cadastro de senha deve ser seguro. Bom: a senha deve ter ao menos 8 caracteres com letra e número, e senhas fora disso são rejeitadas com mensagem. Critérios também devem cobrir caminhos de erro e casos extremos, como e-mail repetido e campo vazio, e não só o caminho feliz.'
    ],
    armadilhas: [
      'Achar que critérios de aceite são o mesmo que casos de teste: o critério diz o que, o caso de teste diz como.',
      'Escrever critérios que não podem ser verdadeiros ou falsos, como "o sistema deve ser amigável".',
      'Deixar quem testa de fora da discussão de requisitos e descobrir as ambiguidades só na execução.',
      'Pensar que ATDD e BDD são idênticos em tudo: BDD está ligado ao Gherkin, e ATDD aceita outras formas, textuais ou gráficas.',
      'Esquecer que as mudanças de requisito exigem avaliar o impacto nos testes em conjunto.',
      'Resolver sozinho um conflito entre requisitos ou uma regra cuja razão não está clara: o conflito vai aos responsáveis do negócio para decisão, e critérios e testes são ajustados; a razão por trás de uma regra se esclarece com o analista de negócio, que conhece a necessidade.'
    ],
    exemplos: [
      'Objetivo: reduzir o abandono de carrinho. Necessidade: pagamento mais simples. Requisito: pagar com um clique. Critério: o pedido é concluído em até três telas.',
      'História de usuário com critério: "Dado um cliente cadastrado, quando ele escolhe PIX, então recebe o código em até 5 segundos."',
      'Teste de aceite derivado: acessar a loja com cliente de teste, escolher PIX e cronometrar a exibição do código.'
    ],
    caso: {
      situacao: 'Uma história dizia apenas "o relatório deve ser rápido", e o time de teste aprovou quando a tela abriu em 8 segundos. O cliente rejeitou o resultado na entrega.',
      decisao: 'Negócio e teste reescreveram o critério com um número: o relatório de 10 mil linhas abre em até 3 segundos para 95% das consultas.',
      resultado: 'Os testes passaram a medir exatamente o combinado, e a discussão migrou de opinião para dados.'
    },
    casos: [
      { situacao: 'Uma equipe recebe a história "o usuário deve ter boa experiência de login".', problema: 'Não há como dizer se foi atendida.', solucao: 'Refinar com negócio em critérios mensuráveis: login em até duas telas, mensagem de erro clara e bloqueio após cinco tentativas.', resultado: 'Os testes de aceite passam a ter resultado objetivo.' },
      { situacao: 'Um requisito muda perto da liberação.', problema: 'Ninguém sabe quais testes ficaram obsoletos.', solucao: 'Analista de negócio e testador avaliam juntos o impacto e atualizam critérios e testes.', resultado: 'A regressão cobre apenas o que mudou e o que foi afetado.' },
      { situacao: 'O time quer que os testes sirvam de documentação para o negócio.', problema: 'Os scripts técnicos não são lidos por quem decide.', solucao: 'Escrever os cenários em Gherkin, com Dado, Quando e Então, revisados em conjunto.', resultado: 'Os testes viram documentação viva que o negócio entende.' }
    ],
    aprofundamento: [
      'A rastreabilidade entre objetivos, requisitos, histórias, critérios, testes e defeitos ajuda a ver o que está coberto e o que foi esquecido. Ela também facilita a avaliação do impacto de mudanças.',
      'Em modelos sequenciais, os testes de aceite costumam ser projetados depois que os requisitos fecham. Em ágil, os critérios e os casos nascem nas sessões de refinamento do backlog, o que implementa o princípio do teste antecipado.',
      'Especificação por exemplos segue a mesma ideia de ATDD e BDD: exemplos concretos ilustram as regras de negócio e viram testes. Quando analista e desenvolvedor entendem a mesma regra de jeitos diferentes, reunir negócio, desenvolvimento e teste para escrever exemplos concretos expõe a divergência. Os critérios são definidos por essas três perspectivas juntas, o que reduz a distância entre o que se pediu e o que se entregou.',
      'No ágil, os critérios costumam ser detalhados perto da implementação, para não desperdiçar esforço com itens que mudam ou saem do escopo e para usar o conhecimento mais recente. Projetar os testes de aceite antes do código revela lacunas nos critérios e dá ao time uma definição concreta de pronto. Contas comuns: 5 critérios com 3 casos cada dão 15 casos; se 75% de 24 histórias têm critérios, faltam 6.'
    ],
    revisao: [
      'O que é um critério de aceite? Uma afirmação mensurável que pode ser verdadeira ou falsa. Ele indica o que será testado.',
      'Qual é a relação entre objetivos de negócio, necessidades de negócio e requisitos? Descrevem o que alcançar em níveis de abstração diferentes. Eles descrevem o que deve ser alcançado em níveis de abstração diferentes, do mais geral ao mais específico. Os requisitos detalham a solução que atende às necessidades.',
      'Como os testes de aceite se relacionam com os critérios de aceite? São derivados dos critérios e dizem como verificar. Os casos de teste de aceite são derivados dos critérios e especificam como verificá-los. O critério diz o que testar; o caso de teste diz como.',
      'Qual é o efeito mais provável de requisitos vagos sobre os testes de aceite? Testes baseados em suposições, retrabalho e incerteza. Quem testa faz suposições sobre as expectativas dos stakeholders, e os testes resultantes podem ser inválidos. Isso gera retrabalho e incerteza sobre a liberação.',
      'Qual é um exemplo de colaboração entre analistas de negócio e testadores? Planejar os testes em conjunto com base nos riscos. Planejar os testes com base na análise de riscos, em conjunto, ajuda a desenvolver e priorizar os casos certos. Além disso, as duas funções se ensinam mutuamente.',
      'A história diz "o sistema deve responder rapidamente" e nenhum número aparece. O testador precisa começar a projetar os testes. Qual é a melhor ação do testador? Refinar com o analista de negócio até haver critério mensurável. O testador deve trabalhar com o analista de negócio para resolver a ambiguidade e transformar o pedido em critérios mensuráveis. Testar com suposições geraria testes inválidos.',
      'Uma história de emissão de boleto precisa de um critério de aceite sobre o tempo de geração. Qual critério está bem escrito? O boleto é gerado em até 2 segundos para 95% das solicitações. O critério mensurável, com valor e condição, pode ser verdadeiro ou falso. Os demais são subjetivos ou técnicos.',
      'Falso: o critério de aceite contém os procedimentos detalhados de execução do teste. O critério representa a condição de teste, isto é, o que testar. Os procedimentos detalhados pertencem aos casos de teste de aceite.',
      'Recursos citados para garantir qualidade de requisitos e histórias: Os critérios INVEST; A norma ISO/IEC/IEEE 29148; Revisão conjunta de negócio e teste. O checklist INVEST avalia histórias de usuário, e a norma ISO/IEC/IEEE 29148 oferece boas práticas de engenharia de requisitos. Ambos ajudam a evitar ambiguidades.',
      'Atividades de análise de negócio dão suporte ao teste de aceite: Revisar procedimentos e scripts dos testadores; Ajudar na criação de dados de teste; Apoiar a avaliação dos resultados dos testes. Quem faz análise de negócio revisa scripts, esclarece dúvidas, ajuda na criação de dados e na avaliação dos resultados. Também colabora na conclusão do teste.',
      'Ordem correta (a cadeia do mais geral ao mais específico): Objetivo de negócio; depois Requisito ou história de usuário; depois Critério de aceite; depois Caso de teste de aceite. A cadeia vai do objetivo de negócio até o teste de aceite. Cada degrau detalha o anterior e prepara o próximo.',
      'Associação (cada abordagem à sua característica): ATDD corresponde a Testes de aceite produzidos de forma colaborativa na análise de requisitos; BDD corresponde a Cenários em Dado, Quando e Então; Documentação viva corresponde a Casos de teste que negócio lê e entende. O ATDD produz testes de forma colaborativa e admite formas textuais ou gráficas, enquanto o BDD usa Gherkin com Dado, Quando e Então. Ambos tratam os testes como documentação viva.',
      'Em ágil, os critérios de aceite nascem no refinamento do backlog, aplicando o princípio do teste antecipado. Em ágil, os critérios e os casos de aceite são criados na análise de requisitos e no refinamento do backlog. Isso aplica o princípio do teste antecipado.',
      'Uma história tem 24 critérios de aceite e 18 deles já têm teste. Qual é a cobertura de critérios, em porcentagem? Resposta: 75. A cobertura é 18 dividido por 24, que dá 0,75. Em porcentagem, 75%.',
      'Qual conjunto de critérios é usado em ágil para avaliar a qualidade de histórias de usuário? INVEST. São os critérios INVEST. Eles formam um checklist usado por analistas de negócio, Product Owners, desenvolvedores e testadores.',
      'Qual sequência descreve a derivação típica, do mais abstrato ao mais detalhado? Objetivo de negócio, necessidade, requisito, critério de aceite, teste de aceite. Os objetivos de negócio geram necessidades, que se traduzem em requisitos, e destes saem os critérios de aceite. Os testes de aceite verificam esses critérios.',
      'Qual par representa as duas formas comuns de escrever critérios de aceite? Orientados a regras e orientados a cenários. Os critérios podem ser orientados a regras, em lista de condições verificáveis, ou orientados a cenários, no formato Dado, Quando e Então. A escolha depende do tipo de requisito.',
      'Qual critério de aceite é verificável de forma objetiva? A página de resultados é exibida em até 2 segundos para 95% das buscas. Um critério deve ser claro o bastante para que duas pessoas cheguem ao mesmo veredito ao verificá-lo. Valores, condições e resultados mensuráveis atendem a isso.',
      'Por que requisitos ambíguos aumentam o custo do projeto? Geram interpretações diferentes e retrabalho descoberto tarde. Cada interpretação diferente gera código, testes e discussões que depois precisam ser refeitos. Quanto mais tarde a ambiguidade é descoberta, maior o retrabalho.',
      'Qual é a contribuição principal da análise de negócio para o teste de aceite? Esclarecer necessidades e requisitos que servem de base aos testes. A análise de negócio esclarece necessidades e requisitos, fornecendo a base e o contexto para derivar critérios e testes. Sem isso, os testes tendem a validar suposições.',
      'Qual benefício a colaboração entre analista de negócio e testador traz aos requisitos? Lacunas e ambiguidades são achadas enquanto ainda custam pouco. O olhar do testador sobre testabilidade e casos extremos ajuda a achar lacunas e ambiguidades enquanto o requisito ainda é barato de mudar. O analista, por sua vez, aprende o que torna um requisito verificável.',
      'O que distingue o ATDD de começar a testar só depois de o código ficar pronto? Os critérios viram testes antes do código e orientam o desenvolvimento. No ATDD os critérios de aceite viram testes antes da implementação, orientando o desenvolvimento. Assim, a equipe tem um alvo claro e feedback logo cedo.',
      'Qual característica define o BDD no contexto de aceite? Exemplos de comportamento legíveis por todos servem de especificação e teste. O BDD descreve o comportamento esperado em exemplos legíveis por todos, em geral no formato Dado, Quando e Então, e esses exemplos viram especificação e teste. Facilita a conversa entre negócio e técnica.',
      'Por que, no desenvolvimento ágil, os critérios de aceite costumam ser refinados perto da implementação? Para evitar detalhar o que pode mudar e usar o conhecimento mais recente. Detalhar tarde evita desperdício com itens que mudam ou saem do escopo, e o time já tem mais conhecimento na hora. Mesmo assim, é preciso fechar os critérios antes de implementar.',
      'Qual característica de um requisito favorece a derivação de testes de aceite? Ser claro e permitir concluir sem dúvida se foi atendido. Um requisito testável é claro, completo o bastante e permite concluir sem dúvida se foi atendido. Termos como rápido ou amigável, sem medida, impedem isso.',
      'Quem deve participar da definição de critérios de aceite em uma história de usuário? Negócio, desenvolvimento e teste em conjunto. Negócio, desenvolvimento e teste, cada um com sua perspectiva, definem juntos os critérios. Isso reduz mal-entendidos entre o que se pediu e o que se constrói.',
      'O que é uma necessidade de negócio? O problema ou carência que a organização precisa resolver. É a carência ou problema que a organização precisa resolver para atingir seus objetivos. Os requisitos descrevem como a solução vai atendê-la.',
      'Qual é a vantagem de projetar testes de aceite antes da implementação? Revelar lacunas nos critérios e dar uma definição concreta de pronto. Escrever os testes primeiro força a clareza dos critérios e revela lacunas antes de elas virarem código. Também dá à equipe uma definição concreta do que é pronto.',
      'A história diz: o relatório deve ser gerado rapidamente. Não há tempo limite nem volume de dados definido, e a entrega é na próxima semana. Qual é a ação mais adequada do testador? Pedir ao analista e ao dono do produto limites mensuráveis para o critério. O testador deve conversar com o analista e o dono do produto para transformar o pedido em critérios mensuráveis, como tempo máximo e percentual de casos. Testar com um limite inventado geraria testes inválidos.',
      'Na demonstração ao cliente, descobre-se que a regra de frete grátis do requisito contradiz o critério de aceite aprovado. O código já foi entregue. O que a equipe deveria ter feito para evitar a situação? Refinar histórias e critérios com negócio e teste antes de implementar. A revisão dos requisitos em conjunto, com o testador presente, teria revelado a contradição antes da codificação. Achar o problema no aceite exige refazer código e testes.',
      'Analista e desenvolvedor têm entendimentos diferentes sobre a regra de desconto progressivo, e o testador percebeu isso na reunião de refinamento. Qual abordagem ajuda a alinhar as pessoas? Reunir os três e escrever exemplos concretos da regra de desconto. Discutir exemplos concretos, em formato Dado, Quando e Então, expõe diferenças de entendimento e vira base dos testes. É a essência do BDD e da especificação por exemplos.',
      'Critério: o cadastro de senha deve ser seguro. O time não sabe quantos testes escrever nem o que significa seguro. Qual reescrita torna o critério verificável? A senha deve ter ao menos 8 caracteres com letra e número, e senhas fora disso são rejeitadas com mensagem. O critério deve indicar uma condição e um resultado observáveis, como senha com mínimo de oito caracteres, rejeitando entradas menores. Assim o teste é objetivo.',
      'O testador não entende por que o sistema deve bloquear pedidos acima de determinado valor. O requisito não explica a razão. Quem deve ser consultado para esclarecer a necessidade por trás do requisito? O analista de negócio, para entender a necessidade por trás da regra. O analista de negócio conhece a origem da necessidade e pode explicar o objetivo. Com isso, o testador projeta testes que validam o valor, não só a especificação.',
      'Dois requisitos do mesmo produto se contradizem: um exige exportar dados em planilha para todos os perfis e outro proíbe exportação a perfis externos. Qual é o melhor encaminhamento? Levar o conflito aos responsáveis do negócio e atualizar critérios e testes. Conflitos entre requisitos devem ser levados aos responsáveis pelo negócio para decisão, e os critérios e testes ajustados. Escolher um lado sozinho pode invalidar o aceite.',
      'A história de cadastro só tem critérios para o caminho feliz. Nada diz sobre e-mail repetido ou campo vazio. O que o testador deve sugerir? Acrescentar critérios para e-mail repetido e campo vazio, junto com o analista. Incluir critérios para caminhos de erro e casos extremos, em conversa com o analista, melhora a cobertura do aceite. O testador traz esse olhar de quem tenta quebrar.',
      'Características tornam um critério de aceite bom: Verificável de forma objetiva; Claro e sem ambiguidade; Focado no resultado esperado. Bons critérios são claros, verificáveis e focados no resultado, e podem ser aprovados ou reprovados sem ambiguidade. Descrever a solução técnica ou usar termos vagos os prejudica.',
      'Benefícios da colaboração entre análise de negócio e teste: Menos mal-entendidos nos requisitos; Lacunas encontradas mais cedo; Compreensão compartilhada do que é pronto. A colaboração reduz mal-entendidos e melhora a qualidade dos requisitos, além de acelerar o feedback. Ela não elimina a necessidade de testar.',
      'Efeitos esperados de requisitos mal definidos: Retrabalho e atrasos; Testes baseados em suposições; Rejeição do produto no aceite. Requisitos fracos geram retrabalho, atrasos e testes que validam suposições erradas. Não produzem cobertura maior nem reduzem custos.',
      'Práticas partem dos critérios de aceite para guiar o desenvolvimento: ATDD; BDD; Especificação por exemplos. ATDD e BDD usam critérios e exemplos como ponto de partida, e a especificação por exemplos segue a mesma ideia. A depuração e o teste de carga não têm esse papel.',
      'Pertencem à cadeia que vai do objetivo ao teste de aceite: Objetivo de negócio; Requisito; Critério de aceite. A cadeia inclui objetivo, necessidade, requisito, critério e teste. Elementos como o preço da licença ou o organograma não fazem parte dela.',
      'Falso: o critério de aceite descreve passo a passo como executar o teste. O critério diz o que verificar e o caso de teste diz como. Misturar os dois torna o critério frágil e preso à solução.',
      'Verdadeiro: no ATDD, os testes de aceite são definidos antes da implementação. O ATDD parte dos critérios discutidos entre negócio, desenvolvimento e teste, e os transforma em testes antes do código. Isso guia a implementação.',
      'Verdadeiro: requisitos vagos tendem a gerar testes de aceite baseados em suposições. Sem critérios claros, quem testa preenche as lacunas por conta própria, o que pode invalidar o teste. A clareza dos requisitos é, assim, condição de um bom aceite.',
      'Ordem correta (da camada mais abstrata para a mais concreta): Objetivo de negócio; depois Necessidade de negócio; depois Requisito; depois Critério de aceite; depois Teste de aceite. A cadeia parte do objetivo de negócio e termina no teste de aceite. Cada nível detalha o anterior.',
      'Ordem correta (as etapas do atdd): Discutir a história e seus critérios; depois Transformar os critérios em testes de aceite; depois Implementar a funcionalidade; depois Executar os testes de aceite. O time discute os critérios, os transforma em testes e só então implementa, executando os testes para validar. O ciclo se repete a cada história.',
      'Associação (cada conceito à sua definição): Critério de aceite corresponde a Condição verificável de um requisito ou história; Caso de teste corresponde a Procedimento que mostra como verificar um critério; Requisito corresponde a Descrição do que a solução deve fazer. Cada termo tem um papel distinto na cadeia que leva da necessidade ao teste. Confundi-los gera critérios ruins.',
      'Associação (a abordagem à sua característica principal): ATDD corresponde a Critérios de aceite viram testes antes do código; BDD corresponde a Comportamento descrito em linguagem comum com Dado, Quando e Então; Especificação por exemplos corresponde a Exemplos concretos ilustram as regras de negócio. ATDD, BDD e especificação por exemplos compartilham a ideia de começar pelo comportamento esperado. Cada um dá uma ênfase diferente.',
      'O critério de aceite diz o que verificar, e o caso de teste diz como fazer isso. O critério define o que verificar e o caso de teste define como. Os dois se complementam.',
      'O objetivo de negócio gera a necessidade, que se detalha em requisitos. Os objetivos de negócio dão origem às necessidades, que se traduzem em requisitos. Estes são verificados por critérios de aceite.',
      'Uma história tem 5 critérios de aceite e cada critério exige 3 casos de teste. Quantos casos de teste a história terá? Resposta: 15. Multiplicam-se os critérios pelos casos por critério. Resultam 15 casos.',
      'O backlog tem 24 histórias, e 75% delas já têm critérios de aceite. Quantas ainda não têm? Resposta: 6. Com 75% prontas, 25% faltam. Um quarto de 24 é 6 histórias.',
      'Qual é a sigla, em inglês, do desenvolvimento guiado por testes de aceite? ATDD. A sigla é ATDD, de Acceptance Test Driven Development. Os testes de aceite orientam a implementação.',
      'Qual palavra-chave do formato Dado, Quando e Então indica o resultado esperado, em inglês? Then. A palavra Then, ou Então em português, descreve o resultado observável do cenário. Given prepara o contexto e When descreve a ação.',
      'Qual é a sigla do desenvolvimento guiado por comportamento, em inglês? BDD. A sigla é BDD, de Behavior Driven Development. Ele usa exemplos de comportamento legíveis por todos.'
    ],
    dicas: [
      'Guarde a cadeia: objetivo, necessidade, requisito, história, critério, teste.',
      'Todo critério deve poder ser respondido com sim ou não depois de uma verificação.',
      'Lembre que BDD é associado ao Gherkin e ATDD admite formas textuais ou gráficas de modelar testes.'
    ],
    pratique: { texto: 'Pegue uma história de usuário real ou inventada, escreva três critérios mensuráveis e, para cada um, um teste de aceite com passos. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'act'; })[0], 1, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaActT01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
