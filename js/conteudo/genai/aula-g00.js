(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g00', titulo: 'Antes de começar: o mapa da certificação CT-GenAI', tipo: 'intro',
    roteiro: 'Um mapa com cinco paradas se desenha na tela, uma por capítulo, cada uma mostrando os minutos de estudo. Ao final, um cadeado marcado FL se abre: sem o Foundation Level você não chega à parada do exame.',
    analogia: [
      'Pense numa expedição de montanha. Antes de subir, o guia mostra o mapa: quantos acampamentos existem, quanto tempo leva cada trecho e o equipamento exigido na entrada. Esta aula é esse mapa, e as próximas são os trechos da subida.',
      'Quem sobe sem mapa gasta energia em desvios. Quem conhece o syllabus, o roteiro oficial do exame, põe o esforço onde mais pesa.'
    ],
    conceitos: [
      { termo: 'CT-GenAI', oque: 'Certificação de nível especialista do ISTQB sobre testes com IA generativa. Cobre conceitos, engenharia de prompts, riscos, infraestrutura e adoção em organizações de teste.', analogia: 'É uma especialização depois da graduação: parte do que você já sabe de teste e acrescenta o uso de IA.' },
      { termo: 'Requisito de entrada', oque: 'O Foundation Level precisa ser obtido antes do exame do CT-GenAI. Por isso esta trilha vem depois do CTFL.', analogia: 'É o pré-requisito de uma disciplina: sem cursar a básica, a avançada não abre.' },
      { termo: 'Syllabus', oque: 'O documento oficial que lista o que pode ser cobrado: temas, palavras-chave e objetivos de aprendizagem. A prova é elaborada a partir dele.', analogia: 'É o edital do concurso: o que não está nele não cai.' },
      { termo: 'Objetivo de aprendizagem', oque: 'Uma frase que diz o que você deve ser capaz de fazer depois de estudar um tema, como lembrar, explicar ou aplicar. Cada capítulo começa pela sua lista.', analogia: 'É a lista de habilidades que o instrutor promete que você terá no fim.' },
      { termo: 'Nível K', oque: 'A profundidade cobrada: K1 é lembrar, K2 é compreender e K3 é aplicar. No CT-GenAI há objetivos nos três níveis.', analogia: 'É a diferença entre reconhecer uma receita, explicar por que ela funciona e cozinhá-la.' },
      { termo: 'Objetivo prático (HO)', oque: 'Exercícios com IA ligados a um objetivo K2 ou K3, de H0 (demonstração) a H2 (exercício com dicas). Não são cobrados na prova, mas refinam o aprendizado.', analogia: 'É a aula de laboratório que acompanha a teoria.' },
      { termo: 'Palavras-chave', oque: 'Termos listados no início de cada capítulo. Todos devem ser lembrados no nível K1, mesmo que nenhum objetivo os cite.', analogia: 'São os nomes das ferramentas na caixa: você precisa saber chamar cada uma pelo nome certo.' },
      { termo: 'Resultados de negócio', oque: 'São cinco competências esperadas de quem se certifica: entender conceitos e limites da IA generativa, criar prompts para teste, conhecer riscos e mitigações, conhecer aplicações e contribuir para uma estratégia de adoção.', analogia: 'São as entregas do curso, como o perfil de saída de uma formação profissional.' },
      { termo: 'Distribuição do conteúdo', oque: 'Cinco capítulos: introdução à IA generativa (100 min), engenharia de prompts (365 min), riscos (160 min), infraestrutura com LLM (110 min) e adoção (80 min). O de prompts é o maior.', analogia: 'É como dividir o tempo de estudo: a maior fatia vai para onde a prova mais exige prática.' },
      { termo: 'Treinamento não oficial', oque: 'Este curso é preparatório e independente. Ele explica o conteúdo com palavras próprias e não substitui o syllabus nem a certificação oficial do BSTQB e do ISTQB.', analogia: 'É um cursinho: ajuda a se preparar, mas o diploma vem da banca oficial.' },
      { termo: 'Público e carga total', oque: 'O syllabus se dirige a testadores e analistas de teste, automatizadores, gerentes de teste e de projeto, analistas de negócio e consultores que usam ou vão adotar IA generativa em teste. Os cinco capítulos somam 815 minutos, cerca de 13,6 horas de instrução.', analogia: 'É o cartaz do curso: diz para quem ele é e quanto tempo dura.' }
    ],
    revisao: [
      'Qual certificação precisa ser obtida antes do exame do CT-GenAI? ISTQB Foundation Level. O syllabus exige o Foundation Level antes do exame de testes com IA generativa. Por isso esta trilha só abre depois do CTFL.',
      'O que significa o nível K2 em um objetivo de aprendizagem? Compreender. K1 é lembrar, K2 é compreender e K3 é aplicar. Quanto maior o número, mais profunda é a habilidade cobrada.',
      'Qual capítulo do syllabus tem a maior carga horária? Engenharia de prompts para testes de software. Engenharia de prompts tem 365 minutos, bem mais que os demais. Isso reflete o peso da prática de escrever e avaliar prompts.',
      'Qual é o papel dos objetivos práticos (HO) do syllabus? Refinar o aprendizado com prática ligada a um objetivo. Eles ligam um objetivo K2 ou K3 a um exercício que refina o aprendizado. Não são cobrados diretamente na prova.',
      'Qual item descreve um resultado de negócio esperado de quem obtém o CT-GenAI? Contribuir para definir e implementar uma estratégia de IA generativa em testes. Entre as competências estão criar prompts para teste, conhecer riscos e mitigações e contribuir para uma estratégia de adoção. Treinar modelos do zero não é um desses resultados.',
      'Ana tem 10 dias para estudar e quer dividir o tempo seguindo a proporção do syllabus. Ela tem dificuldade para escrever prompts. Qual capítulo merece mais horas, mantida a proporção do syllabus? Engenharia de prompts, que tem a maior carga horária. O tempo sugerido pelo syllabus indica onde o exame exige mais prática. O capítulo de prompts é o maior e envolve a maior parte dos exercícios.',
      'Um testador pediu casos de teste à IA e recebeu uma lista longa e bem formatada. O prazo está curto. Qual postura está alinhada com a ideia central do syllabus? Revisar a lista contra a base de teste antes de usar. A IA acelera o trabalho, mas o resultado precisa ser revisado por uma pessoa. A responsabilidade pela qualidade continua com o testador.',
      'Falso: o CT-GenAI pode ser feito sem nenhuma outra certificação ISTQB. O syllabus exige o Foundation Level antes do exame. Por isso a ordem desta trilha começa pelo CTFL.',
      'São resultados de negócio do CT-GenAI: Compreender conceitos, recursos e limitações da IA generativa; Desenvolver habilidades práticas de prompting para teste; Conhecer riscos e mitigações do uso em teste. O certificado atesta compreensão dos conceitos, habilidade de usar prompts em teste e visão de riscos e de estratégia. Não atesta capacidade de construir modelos do zero.',
      'O syllabus cita como público da certificação: Testadores e analistas de teste; Gerentes de teste e de projeto; Analistas de negócio e consultores. O público inclui quem testa, quem automatiza e quem gerencia, e também quem só quer uma base sobre IA em teste. Não se limita a programadores.',
      'Ordem correta (os capítulos do syllabus na sequência em que aparecem): Introdução à IA generativa; depois Engenharia de prompts; depois Gerenciando os riscos; depois Infraestrutura de teste com LLM; depois Implementação e integração em organizações. A ordem vai dos conceitos básicos até a adoção na organização. Esta mesma ordem guia os níveis desta trilha.',
      'Associação (cada termo ao seu significado): K1 corresponde a Lembrar; K3 corresponde a Aplicar; HO corresponde a Objetivo prático. K1, K2 e K3 indicam a profundidade, e HO indica o exercício prático. Saber distingui-los evita erros de leitura do syllabus.',
      'O CT-GenAI é uma certificação de nível especialista do ISTQB e exige antes o nível Foundation. O CT-GenAI é uma certificação de nível especialista que exige o Foundation Level. A sigla do exame vem de Certified Tester.',
      'Os cinco capítulos têm 100, 365, 160, 110 e 80 minutos. Quantos minutos de instrução somam no total? Resposta: 815. Somando 100 mais 365 mais 160 mais 110 mais 80 chegamos a 815 minutos. Isso equivale a aproximadamente 13,6 horas de instrução.',
      'Qual é a sigla da certificação ISTQB sobre testes com IA generativa? CT-GenAI. A sigla vem de Certified Tester Testing with Generative AI. É esse o nome oficial do esquema que esta trilha prepara.'
    ],
    ideias: [
      'A IA generativa é uma ajudante poderosa e falível: tudo que ela produz em teste precisa ser verificado por uma pessoa.',
      'Entrada boa gera saída boa: estruturar o prompt, dar contexto e dividir a tarefa vale mais que pedir tudo de uma vez.',
      'Todo uso de IA em teste pesa benefícios contra riscos de qualidade, privacidade, segurança, custo e ambiente.'
    ]
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 0, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG00 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
