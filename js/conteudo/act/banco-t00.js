(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('act', 't00');

  b.unica('conceitos', 'Sigla AcT', 'f', 'AcT-0.1.0', 'K1', 'O que significa a sigla CTFL-AcT?',
    'CTFL-AcT é a certificação Foundation Level Specialist em Acceptance Testing, ou teste de aceite. Ela trata da colaboração entre negócio e teste.',
    [['Certificação Foundation Level em teste de aceite', 'É o nome da certificação.'], ['Certificação avançada de automação', 'Esse é outro foco.'], ['Curso de gestão de projetos', 'Não é a definição.'], ['Treinamento de segurança', 'Não é a definição.']])
  .unica('conceitos', 'Pré-requisito', 'f', 'AcT-0.2.0', 'K1', 'Qual certificação é pré-requisito do exame CTFL-AcT?',
    'É preciso ter o CTFL, o Foundation Level, antes de fazer o exame de teste de aceite. O conteúdo dele serve de base.',
    [['CTFL, o Foundation Level', 'É o pré-requisito.'], ['CTAL-ATT', 'Não é exigido.'], ['CT-GenAI', 'Não é exigido.'], ['Nenhuma', 'Existe pré-requisito.']])
  .unica('conceitos', 'Níveis K do syllabus', 'm', 'AcT-0.3.0', 'K1', 'Quais níveis cognitivos aparecem nos objetivos deste syllabus?',
    'O syllabus usa K1 (lembrar), K2 (entender) e K3 (aplicar). Não há objetivos K4.',
    [['K1, K2 e K3', 'É o que o syllabus define.'], ['Só K1', 'Há K2 e K3.'], ['K1 a K4', 'Não há K4 aqui.'], ['Só K3', 'Há K1 e K2.']])
  .unica('conceitos', 'Escopo do syllabus', 'm', 'AcT-0.4.0', 'K1', 'Que forma de teste de aceite o syllabus deliberadamente não aborda?',
    'O teste de aceite operacional (OAT) fica de fora, porque costuma ser realizado pelas equipes que vão operar o sistema. O foco é a colaboração entre negócio e teste.',
    [['O teste de aceite operacional (OAT)', 'É o que fica fora.'], ['O teste de aceite do usuário (UAT)', 'É abordado.'], ['O beta teste', 'É abordado.'], ['O teste contratual e regulamentar', 'É abordado.']])
  .unica('conceitos', 'Foco da certificação', 'm', 'AcT-0.5.0', 'K2', 'Qual é o principal objetivo declarado do plano de estudos?',
    'O objetivo é apoiar o trabalho colaborativo entre Product Owners ou analistas de negócio e testadores. Assim se evita o efeito de silos.',
    [['Apoiar a colaboração e evitar silos entre negócio e teste', 'É o objetivo principal.'], ['Ensinar a programar testes automatizados', 'Não é o foco.'], ['Substituir a análise de negócio pelo teste', 'Não é o objetivo.'], ['Treinar apenas desenvolvedores', 'O público é mais amplo.']])
  .cenario('ideias', 'Quem se beneficia', 'd', 'AcT-0.6.0', 'K2', 'Esse perfil se encaixa no público da certificação?',
    'Sim: o syllabus cita explicitamente Product Owners, analistas de negócio, testadores e desenvolvedores entre os públicos. A qualificação serve a quem participa do teste de aceite.',
    'Uma Product Owner quer aprender a escrever critérios de aceite junto com a equipe de teste e entender como os testes derivam deles.',
    [['Sim, Product Owners fazem parte do público', 'O syllabus os inclui.'], ['Não, só testadores podem fazer', 'O público é mais amplo.'], ['Não, só quem programa', 'Não é restrito a programadores.'], ['Sim, mas apenas gerentes de projeto', 'Não é essa a restrição.']])
  .cenario('conceitos', 'Plano de estudo', 'd', 'AcT-0.7.0', 'K3', 'Qual atitude é mais eficiente?',
    'Usar o syllabus como guia mostra o que é cobrado e quanto tempo cada capítulo pede. Assim o estudo se concentra no que cai na prova.',
    'Um aluno tem pouco tempo e quer estudar só o que pode cair no exame de teste de aceite.',
    [['Usar o syllabus como roteiro e treinar com questões', 'Foca no que é cobrado.'], ['Estudar tudo o que existir sobre qualidade', 'É disperso.'], ['Ignorar os objetivos de aprendizagem', 'Eles guiam a prova.'], ['Decorar apenas as siglas', 'Não basta.']])
  .vf('ideias', 'Teste de aceite só no fim', 'd', 'AcT-0.8.0', 'K2', 'Verdadeiro ou falso: o teste de aceite começa apenas depois que o sistema inteiro está pronto.',
    'Os critérios e os testes de aceite podem nascer já na definição dos requisitos, seguindo o princípio do teste antecipado. A execução ocorre depois, mas o trabalho começa cedo.',
    false, 'Seria verdade se toda a atividade de aceite só começasse no fim, mas a análise e o projeto são antecipados.', 'O syllabus incentiva definir critérios de aceite durante os requisitos.')
  .multi('conceitos', 'Papéis do público', 'd', 'AcT-0.9.0', 'K1', 'Quais perfis o syllabus cita como público da certificação?',
    'Analistas de negócio, Product Owners e testadores estão entre os públicos citados. Quem opera data centers não é o foco.',
    [['Analistas de negócio', 'Está no público.'], ['Product Owners', 'Está no público.'], ['Testadores de aceite', 'Está no público.']],
    [['Operadores de infraestrutura apenas', 'Não é o foco.'], ['Pessoas sem nenhuma ligação com software', 'Não é o público.']])
  .multi('conceitos', 'Termos do mapa', 'd', 'AcT-0.10.0', 'K1', 'Quais itens fazem parte da introdução do syllabus?',
    'A introdução apresenta objetivo, resultados de negócio, níveis K, tempos de treinamento, pré-requisitos e fontes de informação. Ela não traz o conteúdo técnico dos capítulos.',
    [['Resultados de negócio', 'Está na introdução.'], ['Níveis cognitivos K', 'Está na introdução.'], ['Tempos de treinamento recomendados', 'Está na introdução.']],
    [['Tabelas de decisão resolvidas', 'Isso é conteúdo de capítulo.'], ['Código-fonte de ferramentas', 'Não faz parte.']])
  .ordenar('ideias', 'Ordem dos capítulos', 'd', 'AcT-0.11.0', 'K1', 'Ordene os capítulos do syllabus como eles aparecem.',
    'A ordem é introdução, critérios e testes de aceite, modelagem de processos e regras de negócio, requisitos não funcionais e teste colaborativo. Cada capítulo constrói sobre o anterior.',
    [['Introdução e relações fundamentais', 'Capítulo 1.'], ['Critérios, teste de aceite e abordagens por experiência', 'Capítulo 2.'], ['Processos e regras de negócio', 'Capítulo 3.'], ['Requisitos não funcionais', 'Capítulo 4.'], ['Teste colaborativo de aceite', 'Capítulo 5.']])
  .associar('conceitos', 'Níveis K', 'd', 'AcT-0.12.0', 'K1', 'Associe cada nível K ao verbo que o descreve.',
    'K1 é lembrar, K2 é entender e K3 é aplicar. Os verbos do objetivo indicam o nível de exigência da questão.',
    [['K1', 'Lembrar ou reconhecer um termo', 'Memorização.'], ['K2', 'Entender e selecionar uma explicação', 'Compreensão.'], ['K3', 'Aplicar uma técnica a um contexto', 'Aplicação.']], ['Criar um novo padrão'])
  .lacunas('conceitos', 'Pré-requisito e foco', 'd', 'AcT-0.13.0', 'K1', 'Complete a frase.',
    'É preciso ter o CTFL antes do exame, e o foco da certificação é a colaboração entre negócio e teste. O teste operacional não faz parte do escopo.',
    'O pré-requisito é o {1}, e o syllabus não aborda o teste de aceite {2}.',
    [['CTFL', 'Foundation Level.'], ['operacional', 'OAT.']], ['CTFL', 'operacional', 'contratual', 'beta'])
  .numerica('ideias', 'Tempo total', 'd', 'AcT-0.14.0', 'K2', 'Os capítulos duram 80, 165, 150, 95 e 110 minutos. Quantas horas de instrução há no total?',
    'A soma é 80 + 165 + 150 + 95 + 110 = 600 minutos. Dividindo por 60, resultam 10 horas.',
    10, 0, 'horas', ['80 + 165 + 150 + 95 + 110 = 600 minutos.', '600 / 60 = 10 horas.'])
  .curta('conceitos', 'Sigla do teste operacional', 'd', 'AcT-0.15.0', 'K1', 'Qual sigla designa o teste de aceite operacional, que o syllabus não aborda?',
    'A sigla é OAT, de Operational Acceptance Testing. Ele é feito por quem vai operar o sistema.',
    ['OAT', 'oat'], 'É o OAT.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoActT00 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
