(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm00');

  b.unica('conceitos', 'ISTQB', 'f', 'FL-0.1.0', 'K1', 'Qual entidade fornece o syllabus aos conselhos membros para que o traduzam e credenciem provedores?',
    'O syllabus nasce no conselho internacional e é repassado aos conselhos de cada país. Os conselhos nacionais traduzem o material e credenciam os cursos.',
    [['O ISTQB', 'Ele é o conselho internacional que publica o syllabus e o entrega aos conselhos membros.'],
      ['O BSTQB', 'O BSTQB é o conselho brasileiro, que recebe o syllabus e não o fornece aos demais conselhos.'],
      ['O provedor de treinamento', 'O provedor usa o syllabus para montar o curso; ele não distribui o documento.'],
      ['O candidato à certificação', 'O candidato apenas estuda a partir do syllabus.']])
  .unica('conceitos', 'Nível K', 'f', 'FL-0.5.0', 'K1', 'O que significa o nível cognitivo K2 em um objetivo de aprendizagem?',
    'Os níveis K indicam a profundidade pedida: K1 lembrar, K2 compreender e K3 aplicar. Em K2 você explica, compara ou resume com as próprias palavras.',
    [['Compreender', 'K2 pede entender o conceito e conseguir explicá-lo ou distingui-lo de outros.'],
      ['Lembrar', 'Lembrar é o K1.'], ['Aplicar', 'Aplicar é o K3, usado nas técnicas de teste.'], ['Avaliar', 'O Foundation Level não usa um nível de avaliação.']])
  .unica('conceitos', 'Palavras-chave', 'm', 'FL-0.5.0', 'K1', 'O que se espera do candidato em relação às palavras-chave listadas no início de cada capítulo?',
    'Todas as palavras-chave devem ser lembradas em K1. Isso vale mesmo para as que nenhum objetivo de aprendizagem cita de forma explícita.',
    [['Que ele as lembre, mesmo sem objetivo explícito', 'A regra do syllabus cobre todas as palavras-chave em K1.'],
      ['Que ele as ignore se não houver objetivo ligado', 'Elas podem cair mesmo sem objetivo associado.'],
      ['Que ele as aplique em cálculos', 'Aplicar é K3 e se limita aos objetivos que pedem isso.'],
      ['Que ele as traduza para o inglês', 'O exame não pede tradução de termos.']])
  .unica('conceitos', 'Exame', 'm', 'FL-0.6.0', 'K1', 'Qual parte do syllabus não é passível de exame?',
    'Todas as seções são examináveis, exceto a introdução e os apêndices. Por isso o capítulo zero serve de orientação, e não de matéria cobrada.',
    [['A introdução e os apêndices', 'Esta é a exceção declarada pelo syllabus.'], ['O capítulo 1', 'Os capítulos 1 a 6 são examináveis.'],
      ['O capítulo 4', 'O capítulo 4 é o mais longo e é cobrado.'], ['As palavras-chave', 'Elas são cobradas em K1.']])
  .unica('conceitos', 'Normas', 'm', 'FL-0.8.0', 'K1', 'Como o exame trata o conteúdo das normas citadas no syllabus, como as da ISO e do IEEE?',
    'As normas servem de estrutura ou de fonte extra. O que pode ser cobrado é somente o resumo que o próprio syllabus traz delas.',
    [['Só o que o syllabus resume delas é examinável', 'Os documentos de norma não são o alvo do exame.'],
      ['O texto completo de cada norma é cobrado', 'Isso extrapola o syllabus.'], ['Normas nunca aparecem na prova', 'O resumo feito no syllabus pode cair.'],
      ['Só normas brasileiras são cobradas', 'As referências são internacionais.']])
  .cenario('conceitos', 'Estratégia de estudo', 'd', 'FL-0.11.0', 'K2', 'Qual é a melhor leitura da situação de Marina?',
    'O capítulo 4 tem 390 dos 1135 minutos, mas o exame pode combinar seções de capítulos diferentes. Priorizar o mais pesado é razoável, desde que os demais não sejam abandonados.',
    'Marina tem pouco tempo e decide estudar apenas o capítulo 4, porque ele tem a maior carga do syllabus (390 minutos).',
    [['Priorizar o capítulo 4 é válido, mas estudar só ele é arriscado porque as questões podem misturar seções', 'A carga indica peso, mas a prova cobre todos os capítulos.'],
      ['Estudar só o capítulo 4 basta, pois ele concentra todos os objetivos', 'Ele não concentra todos os objetivos.'],
      ['Ignorar o capítulo 4, pois só tem K3', 'O capítulo 4 também tem objetivos K2.'],
      ['Estudar só o capítulo com menos minutos para ganhar tempo', 'A carga pequena não torna o conteúdo dispensável.']])
  .cenario('conceitos', 'Credenciamento', 'd', 'FL-0.7.0', 'K2', 'O que esse curso não cumpre?',
    'Cursos credenciados precisam seguir o syllabus e cumprir o mínimo de 1135 minutos de instrução. Um curso de 900 minutos fica abaixo do mínimo.',
    'Uma escola quer vender um curso credenciado de preparação para o Foundation Level com 900 minutos de aula.',
    [['A carga mínima de 1135 minutos exigida do curso credenciado', 'Com 900 minutos a carga fica abaixo do mínimo.'],
      ['A exigência de ter seis capítulos', 'A divisão em capítulos é do syllabus, não uma carga.'],
      ['A obrigação de aplicar o exame no mesmo dia', 'O syllabus diz que o exame pode fazer parte do curso, não que seja obrigatório.'],
      ['A obrigação de ensinar só K1', 'Há objetivos K2 e K3.']])
  .vf('conceitos', 'Palavras-chave', 'd', 'FL-0.5.0', 'K1', 'Verdadeiro ou falso: uma palavra-chave que não aparece em nenhum objetivo de aprendizagem não pode cair no exame.',
    'O syllabus afirma que todas as palavras-chave devem ser lembradas em K1, independentemente de serem citadas nos objetivos. Por isso a pergunta é falsa.',
    false, 'Seria verdade só se a regra isentasse as palavras sem objetivo, o que o syllabus não faz.', 'Todas as palavras-chave são cobráveis em K1, citadas ou não nos objetivos.')
  .multi('conceitos', 'Público-alvo', 'd', 'FL-0.2.0', 'K2', 'Quais perfis também se beneficiam do Foundation Level, segundo o syllabus?',
    'A certificação é para quem testa e também para quem trabalha perto do teste, como product owners e analistas de negócio. O Foundation Level é uma porta de entrada ampla.',
    [['Product Owner', 'Aparece entre os perfis citados.'], ['Analista de negócios', 'Também aparece na lista.'], ['Desenvolvedor de software', 'Desenvolvedores estão no público.']],
    [['Só quem já tem certificação avançada', 'O Foundation é a porta de entrada, sem exigir nível avançado.'],
      ['Só gerentes de teste', 'O público é bem mais amplo.']])
  .multi('conceitos', 'Objetivos de aprendizagem', 'd', 'FL-0.5.0', 'K2', 'Quais afirmações sobre os objetivos de aprendizagem estão corretas?',
    'Os objetivos sustentam os resultados de negócio, mostram o nível K no início de cada capítulo e servem de base para criar o exame. Nenhum deles é opcional.',
    [['Apoiam os resultados de negócio', 'Cada objetivo contribui para uma competência esperada.'], ['São usados para criar o exame', 'O exame é elaborado a partir deles.'],
      ['O nível K de cada um aparece no início do capítulo', 'É onde o syllabus os lista com K1, K2 ou K3.']],
    [['São opcionais para o exame', 'Eles definem o que o exame pode cobrar.'], ['Existem apenas em K1', 'Há K1, K2 e K3.']])
  .ordenar('ideias', 'Capítulos', 'd', 'FL-0.11.0', 'K1', 'Coloque os capítulos do syllabus na ordem em que aparecem.',
    'A ordem do syllabus vai do básico ao específico: fundamentos, ciclo de vida, estático, técnicas, gerenciamento e ferramentas. Memorize essa sequência.',
    [['Fundamentos do teste', 'Abre o syllabus com o vocabulário e os princípios.'], ['Teste no ciclo de vida', 'Encaixa o teste no desenvolvimento.'],
      ['Teste estático', 'Trata de revisões e análise sem execução.'], ['Análise e modelagem de teste', 'Reúne as técnicas.'],
      ['Gerenciamento das atividades de teste', 'Cuida de plano, risco, métricas e defeitos.'], ['Ferramentas de teste', 'Fecha com suporte de ferramentas e automação. Memorize essa sequência.']])
  .associar('conceitos', 'Carga horária', 'd', 'FL-0.11.0', 'K1', 'Associe cada capítulo à sua carga mínima de instrução.',
    'O capítulo 1 tem 180 minutos, o 2 tem 130, o 3 tem 80 e o 6 tem apenas 20. Os 390 minutos pertencem ao capítulo 4.',
    [['Fundamentos do teste', '180 minutos', 'É o terceiro maior capítulo em carga.'], ['Teste no ciclo de vida', '130 minutos', 'Tem carga intermediária.'],
      ['Teste estático', '80 minutos', 'É curto, com revisões e análise estática.'], ['Ferramentas de teste', '20 minutos', 'É o capítulo mais curto.']], ['390 minutos'])
  .lacunas('conceitos', 'Carga total', 'd', 'FL-0.11.0', 'K1', 'Complete a frase sobre a carga do syllabus.',
    'O syllabus pede ao menos 1135 minutos, ou 18 horas e 55 minutos, de instrução em cursos credenciados, divididos em seis capítulos. Os minutos de cada capítulo somam esse total.',
    'O syllabus exige no mínimo {1} minutos de instrução, divididos em {2} capítulos.',
    [['1135', 'Soma das cargas dos capítulos.'], ['6', 'Capítulos de 1 a 6 têm conteúdo examinável.']], ['1135', '6', '5', '900'])
  .numerica('conceitos', 'Carga do capítulo 4', 'd', 'FL-0.11.0', 'K1', 'Quantas horas tem a carga de 390 minutos do capítulo de análise e modelagem de teste?',
    'Dividindo os minutos por 60 obtém-se 6,5 horas, ou 6 horas e 30 minutos. Basta dividir por 60.', 6.5, 0, 'horas', ['390 minutos / 60 = 6,5 horas.'])
  .curta('conceitos', 'BSTQB', 'd', 'FL-0.7.0', 'K1', 'Qual é a sigla do conselho brasileiro membro do ISTQB que credencia provedores de treinamento no país?',
    'O BSTQB representa o ISTQB no Brasil, traduz o syllabus e credencia cursos que o seguem. Ele é a ponte entre o ISTQB e o candidato brasileiro.', ['BSTQB'], 'Brazilian Software Testing Qualifications Board, o conselho membro do Brasil.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM00 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
