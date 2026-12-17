(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaCtfl', './estrutura');

  var M = {
    id: 'm00', titulo: 'Antes de começar: o mapa da certificação', tipo: 'intro',
    roteiro: 'Um mapa se desenha na tela com seis paradas, uma por capítulo. Cada parada acende mostrando os minutos de estudo e, ao final, a bandeira da certificação sobe no topo.',
    analogia: [
      'Estudar para uma certificação é como planejar uma viagem longa. Antes de arrumar a mala, você olha o mapa: quantas paradas existem, quanto tempo cada trecho leva e o que a fronteira exige. Esta aula é o mapa; as seguintes são os trechos da estrada.',
      'Quem viaja sem mapa até chega a algum lugar, mas gasta combustível em desvios. Quem conhece o syllabus (o roteiro oficial do exame) gasta a energia onde ela pesa mais.'
    ],
    conceitos: [
      { termo: 'ISTQB', oque: 'O conselho internacional que define o esquema de certificação em teste de software e publica os syllabi. Ele entrega o roteiro de estudo aos conselhos de cada país.', analogia: 'É a federação que escreve as regras do campeonato para todos os países.' },
      { termo: 'BSTQB', oque: 'O conselho brasileiro, membro do ISTQB. Traduz o syllabus, credencia provedores de treinamento e aplica os exames no Brasil.', analogia: 'É a federação local que organiza o campeonato na sua cidade seguindo as regras da federação internacional.' },
      { termo: 'Syllabus', oque: 'O documento oficial que lista o que pode cair no exame: temas, palavras-chave e objetivos de aprendizagem. O exame é elaborado a partir dele.', analogia: 'É o edital de um concurso: tudo que cai está nele.' },
      { termo: 'Objetivo de aprendizagem (LO)', oque: 'Uma frase que diz o que você deve ser capaz de fazer depois de estudar um tema, como identificar, explicar ou usar. O Foundation Level tem 64 deles.', analogia: 'É a lista de habilidades que o instrutor vai conferir no fim da aula.' },
      { termo: 'Nível K', oque: 'A profundidade cobrada em cada objetivo: K1 é lembrar, K2 é compreender e K3 é aplicar. Todo o conteúdo dos capítulos pode ser cobrado em K1.', analogia: 'É como a diferença entre reconhecer uma receita, explicar por que ela funciona e cozinhá-la de verdade.' },
      { termo: 'Palavras-chave', oque: 'Os termos listados no início de cada capítulo. Todos devem ser lembrados (K1), mesmo quando nenhum objetivo os cita explicitamente.', analogia: 'São os nomes das ferramentas na caixa: você precisa saber chamar cada uma pelo nome.' },
      { termo: 'Resultados de negócio', oque: 'São 14 competências que a pessoa certificada demonstra, como entender por que testar, escolher abordagens conforme o contexto e relatar defeitos com clareza. Os objetivos de aprendizagem as sustentam.', analogia: 'É o que a empresa ganha ao contratar quem tem o diploma.' },
      { termo: 'Credenciamento', oque: 'O reconhecimento que o conselho dá a um curso que segue o syllabus. O curso credenciado cumpre a carga mínima de 1135 minutos de instrução.', analogia: 'É o selo de qualidade na porta da escola de condução.' },
      { termo: 'Normas de referência', oque: 'Normas como as da ISO e do IEEE aparecem como fonte de apoio. O exame cobra só o que o syllabus resume delas, não o texto das normas.', analogia: 'É a biblioteca citada na bibliografia: você não precisa decorar os livros, só o resumo que o professor apresentou.' },
      { termo: 'Carga por capítulo', oque: 'Os seis capítulos, nesta ordem: 1 Fundamentos do teste (180 minutos), 2 Teste no ciclo de vida (130), 3 Teste estático (80), 4 Análise e modelagem de teste (390, o maior, 6 horas e meia), 5 Gerenciamento das atividades de teste (335) e 6 Ferramentas de teste (20). Somam 1135 minutos, ou 18 horas e 55 minutos, a carga mínima de um curso credenciado; um curso de 900 minutos não cumpre o mínimo.', analogia: 'É a grade horária do curso: cada matéria tem seu tempo, e a soma é a carga mínima do diploma.' },
      { termo: 'O que é examinável', oque: 'Todas as seções do syllabus podem ser cobradas, exceto a introdução e os apêndices. O nível K de cada objetivo aparece no início do capítulo, e os objetivos são a base usada para criar as questões do exame.', analogia: 'É saber que o prefácio e os anexos do edital não caem na prova, mas todos os capítulos sim.' },
      { termo: 'Para quem é', oque: 'O Foundation Level serve a quem testa e também a quem trabalha perto do teste: product owners, analistas de negócio, desenvolvedores, gerentes de projeto e de qualidade, consultores e quem quer uma base comum de vocabulário de teste.', analogia: 'É como um curso de primeiros socorros: não é só para médicos, serve a todos que podem precisar agir.' }
    ],
    revisao: [
      'Qual entidade fornece o syllabus aos conselhos membros para que o traduzam e credenciem provedores? O ISTQB. O syllabus nasce no conselho internacional e é repassado aos conselhos de cada país. Os conselhos nacionais traduzem o material e credenciam os cursos.',
      'O que significa o nível cognitivo K2 em um objetivo de aprendizagem? Compreender. Os níveis K indicam a profundidade pedida: K1 lembrar, K2 compreender e K3 aplicar. Em K2 você explica, compara ou resume com as próprias palavras.',
      'O que se espera do candidato em relação às palavras-chave listadas no início de cada capítulo? Que ele as lembre, mesmo sem objetivo explícito. Todas as palavras-chave devem ser lembradas em K1. Isso vale mesmo para as que nenhum objetivo de aprendizagem cita de forma explícita.',
      'Qual parte do syllabus não é passível de exame? A introdução e os apêndices. Todas as seções são examináveis, exceto a introdução e os apêndices. Por isso o capítulo zero serve de orientação, e não de matéria cobrada.',
      'Como o exame trata o conteúdo das normas citadas no syllabus, como as da ISO e do IEEE? Só o que o syllabus resume delas é examinável. As normas servem de estrutura ou de fonte extra. O que pode ser cobrado é somente o resumo que o próprio syllabus traz delas.',
      'Marina tem pouco tempo e decide estudar apenas o capítulo 4, porque ele tem a maior carga do syllabus (390 minutos). Qual é a melhor leitura da situação de Marina? Priorizar o capítulo 4 é válido, mas estudar só ele é arriscado porque as questões podem misturar seções. O capítulo 4 tem 390 dos 1135 minutos, mas o exame pode combinar seções de capítulos diferentes. Priorizar o mais pesado é razoável, desde que os demais não sejam abandonados.',
      'Uma escola quer vender um curso credenciado de preparação para o Foundation Level com 900 minutos de aula. O que esse curso não cumpre? A carga mínima de 1135 minutos exigida do curso credenciado. Cursos credenciados precisam seguir o syllabus e cumprir o mínimo de 1135 minutos de instrução. Um curso de 900 minutos fica abaixo do mínimo.',
      'Falso: uma palavra-chave que não aparece em nenhum objetivo de aprendizagem não pode cair no exame. O syllabus afirma que todas as palavras-chave devem ser lembradas em K1, independentemente de serem citadas nos objetivos.',
      'Também se beneficiam do Foundation Level, segundo o syllabus: Product Owner; Analista de negócios; Desenvolvedor de software. A certificação é para quem testa e também para quem trabalha perto do teste, como product owners e analistas de negócio. O Foundation Level é uma porta de entrada ampla.',
      'Sobre os objetivos de aprendizagem estão corretas: Apoiam os resultados de negócio; São usados para criar o exame; O nível K de cada um aparece no início do capítulo. Os objetivos sustentam os resultados de negócio, mostram o nível K no início de cada capítulo e servem de base para criar o exame. Nenhum deles é opcional.',
      'Ordem correta (os capítulos do syllabus na ordem em que aparecem): Fundamentos do teste; depois Teste no ciclo de vida; depois Teste estático; depois Análise e modelagem de teste; depois Gerenciamento das atividades de teste; depois Ferramentas de teste. A ordem do syllabus vai do básico ao específico: fundamentos, ciclo de vida, estático, técnicas, gerenciamento e ferramentas. Memorize essa sequência.',
      'Associação (cada capítulo à sua carga mínima de instrução): Fundamentos do teste corresponde a 180 minutos; Teste no ciclo de vida corresponde a 130 minutos; Teste estático corresponde a 80 minutos; Ferramentas de teste corresponde a 20 minutos. O capítulo 1 tem 180 minutos, o 2 tem 130, o 3 tem 80 e o 6 tem apenas 20. Os 390 minutos pertencem ao capítulo 4.',
      'O syllabus exige no mínimo 1135 minutos de instrução, divididos em 6 capítulos. O syllabus pede ao menos 1135 minutos, ou 18 horas e 55 minutos, de instrução em cursos credenciados, divididos em seis capítulos. Os minutos de cada capítulo somam esse total.',
      'Quantas horas tem a carga de 390 minutos do capítulo de análise e modelagem de teste? Resposta: 6,5. Dividindo os minutos por 60 obtém-se 6,5 horas, ou 6 horas e 30 minutos. Basta dividir por 60.',
      'Qual é a sigla do conselho brasileiro membro do ISTQB que credencia provedores de treinamento no país? BSTQB. O BSTQB representa o ISTQB no Brasil, traduz o syllabus e credencia cursos que o seguem. Ele é a ponte entre o ISTQB e o candidato brasileiro.'
    ],
    ideias: [
      'O syllabus manda: se um tema não está nele, não cai; se está, pode cair em K1 mesmo sem objetivo próprio.',
      'Os seis capítulos pesam diferente em minutos, e o de análise e modelagem de teste é o mais longo; ainda assim, uma questão pode misturar seções de capítulos diferentes.',
      'Entender vale mais que decorar: a maior parte dos objetivos pede compreender (K2) ou aplicar (K3), e é isso que este treinamento vai exercitar com analogias, casos e provas.'
    ]
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'ctfl'; })[0], 0, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaCtflM00 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
