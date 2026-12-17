(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAtt', './estrutura');

  var M = {
    id: 'a00', titulo: 'Antes de começar: o mapa da certificação CTAL-ATT', tipo: 'intro',
    roteiro: 'Um mapa se desenha com quatro paradas, uma por capítulo: requisitos, teste no ágil, automação e implantação. Cada parada acende mostrando seus minutos e, no fim, uma bandeira de nível avançado sobe no topo.',
    analogia: [
      'Estudar para uma certificação avançada é como planejar uma trilha de montanha com mais desnível. Antes de partir você olha o mapa: quantos trechos, quanto tempo cada um leva e que equipamento é preciso. Esta aula é o mapa; as seguintes são os trechos.',
      'Quem conhece o syllabus, o roteiro oficial do exame, gasta energia onde ela pesa mais e não se perde em desvios.'
    ],
    conceitos: [
      { termo: 'CTAL-ATT', oque: 'Certified Tester Advanced Level Agile Technical Tester. É uma certificação avançada do ISTQB para quem testa de forma técnica em equipes ágeis, com foco em requisitos, TDD, BDD, automação e entrega contínua.', analogia: 'É a especialização técnica depois do curso básico de teste.' },
      { termo: 'Syllabus', oque: 'O documento oficial com o que pode ser cobrado: palavras-chave, objetivos de aprendizagem e conteúdo. A prova é feita a partir dele.', analogia: 'É o edital do concurso: o que não está nele não cai.' },
      { termo: 'Objetivo de aprendizagem', oque: 'Uma frase que diz o que você deve ser capaz de fazer depois de estudar um tema, como entender, aplicar ou analisar.', analogia: 'É a lista de habilidades que o curso promete entregar.' },
      { termo: 'Níveis K', oque: 'K1 é lembrar, K2 é entender, K3 é aplicar e K4 é analisar. Neste nível avançado aparecem objetivos até K4, bem mais exigentes que o Foundation.', analogia: 'É a escada da dificuldade: reconhecer, explicar, usar e dissecar.' },
      { termo: 'Palavras-chave', oque: 'Termos listados no início de cada capítulo. Todos devem ser lembrados em K1, mesmo quando nenhum objetivo os cita.', analogia: 'São os nomes das peças da caixa de ferramentas.' },
      { termo: 'Formato do exame', oque: 'O exame é de múltipla escolha. As perguntas podem usar material de mais de um capítulo, e todos os capítulos são examináveis, exceto a introdução e os apêndices.', analogia: 'É uma prova objetiva em que um problema pode juntar assuntos de vários capítulos.' },
      { termo: 'Distribuição do conteúdo', oque: 'Quatro capítulos: engenharia de requisitos (120 min), teste no ágil (180 min), automação de teste (180 min) e implantação e entrega (120 min), num total de 10 horas de instrução.', analogia: 'É como dividir o tempo de estudo pelo peso de cada parte.' },
      { termo: 'Credenciamento', oque: 'Um conselho nacional, como o BSTQB, pode credenciar provedores de treinamento cujo curso segue o syllabus. A conclusão de um curso credenciado não é pré-requisito para o exame.', analogia: 'É o selo de qualidade de uma escola, mas a prova pode ser feita sem ela.' },
      { termo: 'Referências', oque: 'Normas, livros e outros syllabi aparecem como fonte de apoio. O exame cobra só o que o syllabus resume deles, não o texto original.', analogia: 'É a bibliografia: serve de consulta, não de decoreba.' },
      { termo: 'Treinamento não oficial', oque: 'Este curso é preparatório e independente. Ele explica o conteúdo com palavras próprias e não substitui o syllabus nem a certificação oficial.', analogia: 'É um cursinho: ajuda a se preparar, mas a prova oficial é a banca quem aplica.' }
    ],
    revisao: [
      'O que significa a sigla CTAL-ATT? Certified Tester Advanced Level Agile Technical Tester. CTAL-ATT é Certified Tester Advanced Level Agile Technical Tester. Trata-se da certificação avançada de teste técnico em contextos ágeis.',
      'Qual é o formato do exame de certificação CTAL-ATT? Múltipla escolha. O exame é de múltipla escolha. As perguntas podem usar material de mais de um capítulo.',
      'O que o nível K4 de um objetivo de aprendizagem exige? Analisar. K4 exige analisar, isto é, decompor uma situação e examinar suas partes. É o nível mais alto dos objetivos deste syllabus.',
      'Quais capítulos do syllabus têm 180 minutos cada? Teste no ágil e automação de teste. Teste no ágil e automação de teste têm 180 minutos cada. Requisitos e implantação têm 120 minutos cada.',
      'Como as palavras-chave do início de cada capítulo devem ser tratadas? Devem ser lembradas no nível K1. Todas devem ser lembradas no nível K1. Isso vale mesmo quando nenhum objetivo de aprendizagem as cite.',
      'Um candidato tem 12 horas para estudar e quer dividir o tempo pelo peso dos capítulos do syllabus. Que decisão está mais alinhada à distribuição do syllabus? Dar mais tempo a teste no ágil e automação, que juntos somam 360 minutos. Os capítulos de teste no ágil e de automação somam 360 dos 600 minutos. Dar mais tempo a eles acompanha o peso do conteúdo.',
      'Uma candidata se pergunta se precisa ler por inteiro os livros citados na bibliografia do syllabus. Qual postura é correta? Não precisa: só o que o syllabus resume deles pode ser cobrado. Livros e normas são fontes de referência, mas só o que o syllabus resume deles é cobrado. Estudar o resumo do syllabus basta para esse ponto.',
      'Falso: concluir um curso credenciado é pré-requisito para fazer o exame CTAL-ATT. O syllabus afirma que os exames podem ser feitos como parte de um curso credenciado ou de forma independente. A conclusão do curso não é pré-requisito.',
      'Capítulos do syllabus CTAL-ATT: Engenharia de requisitos; Teste no ágil; Implantação e entrega. O syllabus tem quatro capítulos: engenharia de requisitos, teste no ágil, automação de teste e implantação e entrega. Gestão de projetos e acessibilidade não são capítulos.',
      'Refletem ideias do curso: O testador atua junto do desenvolvimento, em requisitos, código e pipeline; O nível de automação depende do contexto e do risco; Exemplos e linguagem compartilhada aproximam as áreas. O curso destaca participação do testador no desenvolvimento, automação ajustada ao contexto e linguagem compartilhada. Automatizar tudo sempre não é uma ideia defendida.',
      'Ordem correta (os capítulos do syllabus na sequência em que aparecem): Engenharia de requisitos; depois Teste no ágil; depois Automação de teste; depois Implantação e entrega. A ordem vai dos requisitos até a implantação. Esta trilha segue a mesma ordem em seus níveis.',
      'Associação (cada nível cognitivo ao seu significado): K1 corresponde a Lembrar; K2 corresponde a Entender; K3 corresponde a Aplicar; K4 corresponde a Analisar. Os quatro níveis crescem em profundidade, do lembrar ao analisar. Conhecê-los ajuda a prever o tipo de questão.',
      'O syllabus exige no mínimo 10 horas de instrução, distribuídas em quatro capítulos. O syllabus exige no mínimo 10 horas de instrução distribuídas em quatro capítulos. O exame é de múltipla escolha.',
      'Os quatro capítulos têm 120, 180, 180 e 120 minutos. Quantos minutos somam? Resposta: 600. Somando 120 mais 180 mais 180 mais 120 chegamos a 600 minutos. Isso equivale a 10 horas de instrução.',
      'Qual é a sigla da certificação avançada ISTQB para testadores técnicos em equipes ágeis? CTAL-ATT. A sigla é CTAL-ATT, de Advanced Level Agile Technical Tester. O ATT no final indica o foco técnico em ágil.'
    ],
    ideias: [
      'O teste técnico ágil acontece junto do desenvolvimento: o testador participa de requisitos, de código e de pipeline.',
      'Automação é meio, não fim: o nível certo depende do contexto, do risco e da velocidade de entrega.',
      'Exemplos concretos e linguagem compartilhada (histórias, cenários, palavras-chave) aproximam negócio, desenvolvimento e teste.'
    ]
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'att'; })[0], 0, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaAttA00 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
