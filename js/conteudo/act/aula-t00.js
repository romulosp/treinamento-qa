(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAct', './estrutura');

  var M = {
    id: 't00', titulo: 'Antes de começar: o mapa da certificação CTFL-AcT', tipo: 'intro',
    roteiro: 'Um mapa se desenha com cinco paradas, uma por capítulo: introdução, critérios e testes de aceite, processos de negócio, requisitos não funcionais e colaboração. Cada parada acende mostrando seus minutos, e no fim duas figuras, a pessoa analista de negócio e a pessoa que testa, apertam as mãos no centro do mapa.',
    analogia: [
      'Preparar-se para esta certificação é como combinar o roteiro de uma viagem a dois: quem entende do negócio e quem entende de teste precisam concordar sobre o destino antes de sair. Esta aula é o mapa dessa viagem; as seguintes são os trechos.',
      'Quem conhece o syllabus, o roteiro oficial do exame, gasta energia onde ela pesa mais e não se perde em desvios.'
    ],
    conceitos: [
      { termo: 'CTFL-AcT', oque: 'Certified Tester Foundation Level Specialist em Acceptance Testing, a certificação do ISTQB sobre teste de aceite e a colaboração entre pessoas de negócio e de teste.', analogia: 'É o diploma de quem sabe combinar o olhar do cliente com o olhar do testador.' },
      { termo: 'Teste de aceite', oque: 'O nível de teste que avalia se o sistema está pronto para ser implantado e usado pelo cliente ou usuário final, do ponto de vista do negócio.', analogia: 'É o test drive antes de assinar a compra do carro.' },
      { termo: 'Syllabus', oque: 'O documento oficial com o que pode ser cobrado no exame: palavras-chave, objetivos de aprendizagem e conteúdo.', analogia: 'É o edital do concurso: o que não está nele não cai.' },
      { termo: 'Objetivo de aprendizagem', oque: 'Uma frase que diz o que você deve ser capaz de fazer depois de estudar um tema, marcada com um nível K.', analogia: 'É a lista de habilidades que o curso promete entregar.' },
      { termo: 'Níveis K', oque: 'K1 é lembrar, K2 é entender e K3 é aplicar. Neste syllabus só aparecem esses três níveis.', analogia: 'É a escada da dificuldade: reconhecer, explicar e usar.' },
      { termo: 'Quem faz a certificação', oque: 'Product Owners, analistas de negócio, testadores, analistas e engenheiros de teste, consultores, gerentes de teste, testadores de aceite e desenvolvedores.', analogia: 'É um curso para todos os que sentam à mesma mesa de refinamento.' },
      { termo: 'Resultados de negócio', oque: 'Seis resultados esperados, três para analistas de negócio e Product Owners e três para testadores, como definir critérios de aceite e colaborar bem.', analogia: 'É a promessa do curso, dividida por função.' },
      { termo: 'Pré-requisito', oque: 'É preciso ter a certificação CTFL (Foundation Level) antes de fazer o exame CTFL-AcT.', analogia: 'É a carteira de motorista exigida antes de dirigir o caminhão.' },
      { termo: 'Fora do escopo', oque: 'O teste de aceite operacional (OAT) não é abordado, porque costuma ser feito por equipes que vão operar o sistema.', analogia: 'É o trecho do mapa que pertence a outra equipe de campo.' },
      { termo: 'Treinamento não oficial', oque: 'Este curso é preparatório e independente. Explica o conteúdo com palavras próprias e não substitui o syllabus nem a certificação oficial.', analogia: 'É um cursinho: ajuda a se preparar, mas a prova é outra coisa.' },
      { termo: 'Objetivo e estrutura do syllabus', oque: 'O objetivo declarado é apoiar o trabalho colaborativo entre Product Owners ou analistas de negócio e testadores, evitando o efeito de silos. A introdução traz objetivo, resultados de negócio, níveis K, tempos de treinamento, pré-requisitos e fontes. Os capítulos, em ordem: 1 Introdução e relações fundamentais; 2 Critérios de aceite, teste de aceite e abordagens baseadas em experiência; 3 Processos e regras de negócio; 4 Requisitos não funcionais; 5 Teste colaborativo de aceite. Usar o syllabus como roteiro, junto com questões de treino, é o jeito mais eficiente de estudar.', analogia: 'É o índice do livro mais o recado do autor: diz para quem o livro foi escrito e em que ordem ler.' }
    ],
    revisao: [
      'O que significa a sigla CTFL-AcT? Certificação Foundation Level em teste de aceite. CTFL-AcT é a certificação Foundation Level Specialist em Acceptance Testing, ou teste de aceite. Ela trata da colaboração entre negócio e teste.',
      'Qual certificação é pré-requisito do exame CTFL-AcT? CTFL, o Foundation Level. É preciso ter o CTFL, o Foundation Level, antes de fazer o exame de teste de aceite. O conteúdo dele serve de base.',
      'Quais níveis cognitivos aparecem nos objetivos deste syllabus? K1, K2 e K3. O syllabus usa K1 (lembrar), K2 (entender) e K3 (aplicar). Não há objetivos K4.',
      'Que forma de teste de aceite o syllabus deliberadamente não aborda? O teste de aceite operacional (OAT). O teste de aceite operacional (OAT) fica de fora, porque costuma ser realizado pelas equipes que vão operar o sistema. O foco é a colaboração entre negócio e teste.',
      'Qual é o principal objetivo declarado do plano de estudos? Apoiar a colaboração e evitar silos entre negócio e teste. O objetivo é apoiar o trabalho colaborativo entre Product Owners ou analistas de negócio e testadores. Assim se evita o efeito de silos.',
      'Uma Product Owner quer aprender a escrever critérios de aceite junto com a equipe de teste e entender como os testes derivam deles. Esse perfil se encaixa no público da certificação? Sim, Product Owners fazem parte do público. Sim: o syllabus cita explicitamente Product Owners, analistas de negócio, testadores e desenvolvedores entre os públicos. A qualificação serve a quem participa do teste de aceite.',
      'Um aluno tem pouco tempo e quer estudar só o que pode cair no exame de teste de aceite. Qual atitude é mais eficiente? Usar o syllabus como roteiro e treinar com questões. Usar o syllabus como guia mostra o que é cobrado e quanto tempo cada capítulo pede. Assim o estudo se concentra no que cai na prova.',
      'Falso: o teste de aceite começa apenas depois que o sistema inteiro está pronto. Os critérios e os testes de aceite podem nascer já na definição dos requisitos, seguindo o princípio do teste antecipado. A execução ocorre depois, mas o trabalho começa cedo.',
      'O syllabus cita como público da certificação: Analistas de negócio; Product Owners; Testadores de aceite. Analistas de negócio, Product Owners e testadores estão entre os públicos citados. Quem opera data centers não é o foco.',
      'Fazem parte da introdução do syllabus: Resultados de negócio; Níveis cognitivos K; Tempos de treinamento recomendados. A introdução apresenta objetivo, resultados de negócio, níveis K, tempos de treinamento, pré-requisitos e fontes de informação. Ela não traz o conteúdo técnico dos capítulos.',
      'Ordem correta (os capítulos do syllabus como eles aparecem): Introdução e relações fundamentais; depois Critérios, teste de aceite e abordagens por experiência; depois Processos e regras de negócio; depois Requisitos não funcionais; depois Teste colaborativo de aceite. A ordem é introdução, critérios e testes de aceite, modelagem de processos e regras de negócio, requisitos não funcionais e teste colaborativo. Cada capítulo constrói sobre o anterior.',
      'Associação (cada nível k ao verbo que o descreve): K1 corresponde a Lembrar ou reconhecer um termo; K2 corresponde a Entender e selecionar uma explicação; K3 corresponde a Aplicar uma técnica a um contexto. K1 é lembrar, K2 é entender e K3 é aplicar. Os verbos do objetivo indicam o nível de exigência da questão.',
      'O pré-requisito é o CTFL, e o syllabus não aborda o teste de aceite operacional. É preciso ter o CTFL antes do exame, e o foco da certificação é a colaboração entre negócio e teste. O teste operacional não faz parte do escopo.',
      'Os capítulos duram 80, 165, 150, 95 e 110 minutos. Quantas horas de instrução há no total? Resposta: 10. A soma é 80 + 165 + 150 + 95 + 110 = 600 minutos. Dividindo por 60, resultam 10 horas.',
      'Qual sigla designa o teste de aceite operacional, que o syllabus não aborda? OAT. A sigla é OAT, de Operational Acceptance Testing. Ele é feito por quem vai operar o sistema.'
    ],
    ideias: [
      'Teste de aceite é conversa entre negócio e teste, não só execução de casos no fim.',
      'Quanto mais cedo os critérios de aceite nascem, menos retrabalho aparece perto da liberação.',
      'O capítulo 1 dura 80 minutos, o 2 dura 165, o 3 dura 150, o 4 dura 95 e o 5 dura 110: no total, 600 minutos, ou 10 horas.'
    ]
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'act'; })[0], 0, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaActT00 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
