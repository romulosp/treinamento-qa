(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('att', 'a00');

  b.unica('conceitos', 'Sigla ATT', 'f', 'ATT-0.1.0', 'K1', 'O que significa a sigla CTAL-ATT?',
    'CTAL-ATT é Certified Tester Advanced Level Agile Technical Tester. Trata-se da certificação avançada de teste técnico em contextos ágeis.',
    [['Certified Tester Advanced Level Agile Technical Tester', 'É o nome da certificação.'], ['Certificação em análise de requisitos de negócio', 'Esse é outro foco.'], ['Curso de automação para gerentes', 'Não é a definição.'], ['Treinamento básico de teste', 'Esse seria o Foundation Level.']])
  .unica('conceitos', 'Formato do exame', 'f', 'ATT-0.2.0', 'K1', 'Qual é o formato do exame de certificação CTAL-ATT?',
    'O exame é de múltipla escolha. As perguntas podem usar material de mais de um capítulo.',
    [['Múltipla escolha', 'É o formato do exame.'], ['Entrevista oral', 'Não é o formato.'], ['Projeto prático de seis meses', 'Não é o formato.'], ['Redação aberta', 'Não é o formato.']])
  .unica('conceitos', 'Nível K4', 'm', 'ATT-0.1.0', 'K1', 'O que o nível K4 de um objetivo de aprendizagem exige?',
    'K4 exige analisar, isto é, decompor uma situação e examinar suas partes. É o nível mais alto dos objetivos deste syllabus.',
    [['Analisar', 'É o significado de K4.'], ['Lembrar', 'Isso é K1.'], ['Entender', 'Isso é K2.'], ['Aplicar', 'Isso é K3.']])
  .unica('conceitos', 'Carga do capítulo', 'm', 'ATT-0.3.0', 'K1', 'Quais capítulos do syllabus têm 180 minutos cada?',
    'Teste no ágil e automação de teste têm 180 minutos cada. Requisitos e implantação têm 120 minutos cada.',
    [['Teste no ágil e automação de teste', 'Ambos com 180 minutos.'], ['Engenharia de requisitos e implantação e entrega', 'Ambos com 120 minutos.'], ['Apenas a introdução', 'Ela não é examinável.'], ['Nenhum capítulo', 'Há dois com 180 minutos.']])
  .unica('conceitos', 'Palavras-chave', 'm', 'ATT-0.2.0', 'K1', 'Como as palavras-chave do início de cada capítulo devem ser tratadas?',
    'Todas devem ser lembradas no nível K1. Isso vale mesmo quando nenhum objetivo de aprendizagem as cite.',
    [['Devem ser lembradas no nível K1', 'É a regra do syllabus.'], ['Podem ser ignoradas', 'Podem ser cobradas.'], ['Só valem para o capítulo 1', 'Valem para todos os capítulos.'], ['Só importam em aulas práticas', 'Também aparecem em questões.']])
  .cenario('conceitos', 'Plano de estudo', 'd', 'ATT-0.3.0', 'K2', 'Que decisão está mais alinhada à distribuição do syllabus?',
    'Os capítulos de teste no ágil e de automação somam 360 dos 600 minutos. Dar mais tempo a eles acompanha o peso do conteúdo.',
    'Um candidato tem 12 horas para estudar e quer dividir o tempo pelo peso dos capítulos do syllabus.',
    [['Dar mais tempo a teste no ágil e automação, que juntos somam 360 minutos', 'Acompanha a proporção.'], ['Estudar só o capítulo 4', 'Deixa de fora a maior parte.'], ['Ignorar os capítulos 2 e 3', 'São os mais pesados.'], ['Estudar só as referências', 'Elas não são cobradas além do resumo.']])
  .cenario('ideias', 'Referências do syllabus', 'd', 'ATT-0.2.0', 'K2', 'Qual postura é correta?',
    'Livros e normas são fontes de referência, mas só o que o syllabus resume deles é cobrado. Estudar o resumo do syllabus basta para esse ponto.',
    'Uma candidata se pergunta se precisa ler por inteiro os livros citados na bibliografia do syllabus.',
    [['Não precisa: só o que o syllabus resume deles pode ser cobrado', 'É a regra de referências.'], ['Precisa ler todos antes da prova', 'Não é exigido.'], ['Os livros substituem o syllabus', 'Não substituem.'], ['Os livros são mais cobrados que o syllabus', 'Não é verdade.']])
  .vf('conceitos', 'Curso credenciado', 'd', 'ATT-0.2.0', 'K1', 'Verdadeiro ou falso: concluir um curso credenciado é pré-requisito para fazer o exame CTAL-ATT.',
    'O syllabus afirma que os exames podem ser feitos como parte de um curso credenciado ou de forma independente. A conclusão do curso não é pré-requisito.',
    false, 'Seria verdade se o exame exigisse curso, mas ele não exige.', 'O syllabus diz que a conclusão de um curso credenciado não é pré-requisito.')
  .multi('conceitos', 'Capítulos', 'd', 'ATT-0.3.0', 'K1', 'Quais são capítulos do syllabus CTAL-ATT?',
    'O syllabus tem quatro capítulos: engenharia de requisitos, teste no ágil, automação de teste e implantação e entrega. Gestão de projetos e acessibilidade não são capítulos.',
    [['Engenharia de requisitos', 'Capítulo 1.'], ['Teste no ágil', 'Capítulo 2.'], ['Implantação e entrega', 'Capítulo 4.']],
    [['Gestão de portfólio', 'Não é capítulo.'], ['Acessibilidade digital', 'Não é capítulo.']])
  .multi('ideias', 'Ideias centrais', 'd', 'ATT-0.1.0', 'K2', 'Quais afirmações refletem ideias do curso?',
    'O curso destaca participação do testador no desenvolvimento, automação ajustada ao contexto e linguagem compartilhada. Automatizar tudo sempre não é uma ideia defendida.',
    [['O testador atua junto do desenvolvimento, em requisitos, código e pipeline', 'É uma ideia central.'], ['O nível de automação depende do contexto e do risco', 'É uma ideia central.'], ['Exemplos e linguagem compartilhada aproximam as áreas', 'É uma ideia central.']],
    [['Toda automação deve ser a maior possível, sempre', 'Não é defendido.'], ['Testadores devem ficar longe do código', 'É o oposto.']])
  .ordenar('conceitos', 'Capítulos em ordem', 'd', 'ATT-0.3.0', 'K1', 'Ordene os capítulos do syllabus na sequência em que aparecem.',
    'A ordem vai dos requisitos até a implantação. Esta trilha segue a mesma ordem em seus níveis.',
    [['Engenharia de requisitos', 'Capítulo 1.'], ['Teste no ágil', 'Capítulo 2.'], ['Automação de teste', 'Capítulo 3.'], ['Implantação e entrega', 'Capítulo 4.']])
  .associar('conceitos', 'Níveis K', 'd', 'ATT-0.1.0', 'K1', 'Associe cada nível cognitivo ao seu significado.',
    'Os quatro níveis crescem em profundidade, do lembrar ao analisar. Conhecê-los ajuda a prever o tipo de questão.',
    [['K1', 'Lembrar', 'Reconhecer termos e conceitos.'], ['K2', 'Entender', 'Explicar e descrever.'], ['K3', 'Aplicar', 'Usar numa situação concreta.'], ['K4', 'Analisar', 'Decompor e examinar uma situação.']], ['Memorizar'])
  .lacunas('conceitos', 'Tempo total', 'd', 'ATT-0.3.0', 'K1', 'Complete a frase.',
    'O syllabus exige no mínimo 10 horas de instrução distribuídas em quatro capítulos. O exame é de múltipla escolha.',
    'O syllabus exige no mínimo {1} horas de instrução, distribuídas em {2} capítulos.',
    [['10', 'Total de 600 minutos.'], ['quatro', 'Os capítulos examináveis.']], ['10', 'quatro', 'oito', 'seis'])
  .numerica('conceitos', 'Soma de minutos', 'd', 'ATT-0.3.0', 'K2', 'Os quatro capítulos têm 120, 180, 180 e 120 minutos. Quantos minutos somam?',
    'Somando 120 mais 180 mais 180 mais 120 chegamos a 600 minutos. Isso equivale a 10 horas de instrução.',
    600, 0, 'minutos', ['120 + 180 = 300.', '300 + 180 + 120 = 600.'])
  .curta('conceitos', 'Sigla do exame', 'd', 'ATT-0.1.0', 'K1', 'Qual é a sigla da certificação avançada ISTQB para testadores técnicos em equipes ágeis?',
    'A sigla é CTAL-ATT, de Advanced Level Agile Technical Tester. O ATT no final indica o foco técnico em ágil.',
    ['CTAL-ATT', 'ctal att', 'ctalatt'], 'É a CTAL-ATT.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoAttA00 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
