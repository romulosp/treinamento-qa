(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g00');

  b.unica('conceitos', 'Requisito de entrada', 'f', 'GenAI-0.1.0', 'K1', 'Qual certificação precisa ser obtida antes do exame do CT-GenAI?',
    'O syllabus exige o Foundation Level antes do exame de testes com IA generativa. Por isso esta trilha só abre depois do CTFL.',
    [['ISTQB Foundation Level', 'É o requisito de entrada declarado no syllabus.'], ['Nenhuma, o exame é aberto', 'Existe requisito de entrada.'], ['Um curso avançado de programação', 'Não é exigido.'], ['Certificação de arquitetura em nuvem', 'Não faz parte do esquema.']])
  .unica('conceitos', 'Níveis K', 'f', 'GenAI-0.2.0', 'K1', 'O que significa o nível K2 em um objetivo de aprendizagem?',
    'K1 é lembrar, K2 é compreender e K3 é aplicar. Quanto maior o número, mais profunda é a habilidade cobrada.',
    [['Compreender', 'K2 pede explicar, distinguir ou resumir.'], ['Lembrar', 'Esse é o K1.'], ['Aplicar', 'Esse é o K3.'], ['Avaliar', 'Não é um nível usado neste syllabus.']])
  .unica('conceitos', 'Distribuição do tempo', 'm', 'GenAI-0.3.0', 'K1', 'Qual capítulo do syllabus tem a maior carga horária?',
    'Engenharia de prompts tem 365 minutos, bem mais que os demais. Isso reflete o peso da prática de escrever e avaliar prompts.',
    [['Engenharia de prompts para testes de software', 'Tem 365 minutos.'], ['Introdução à IA generativa', 'Tem 100 minutos.'], ['Gerenciando os riscos', 'Tem 160 minutos.'], ['Adoção em organizações de teste', 'Tem 80 minutos.']])
  .unica('ideias', 'Objetivo prático', 'm', 'GenAI-0.2.0', 'K2', 'Qual é o papel dos objetivos práticos (HO) do syllabus?',
    'Eles ligam um objetivo K2 ou K3 a um exercício que refina o aprendizado. Não são cobrados diretamente na prova.',
    [['Refinar o aprendizado com prática ligada a um objetivo', 'É a função declarada deles.'], ['Substituir os objetivos de aprendizagem', 'Eles acompanham os objetivos.'], ['Definir o preço do curso', 'Não têm relação com isso.'], ['Listar as normas obrigatórias', 'Esse é outro assunto.']])
  .unica('conceitos', 'Resultados de negócio', 'm', 'GenAI-0.3.0', 'K2', 'Qual item descreve um resultado de negócio esperado de quem obtém o CT-GenAI?',
    'Entre as competências estão criar prompts para teste, conhecer riscos e mitigações e contribuir para uma estratégia de adoção. Treinar modelos do zero não é um desses resultados.',
    [['Contribuir para definir e implementar uma estratégia de IA generativa em testes', 'Corresponde ao resultado de negócio sobre estratégia e roteiro.'], ['Treinar do zero um modelo de linguagem próprio', 'O syllabus não pede isso.'], ['Substituir toda a equipe de teste por agentes', 'Não é um resultado esperado.'], ['Programar redes neurais em baixo nível', 'Está fora do escopo.']])
  .cenario('conceitos', 'Plano de estudo', 'd', 'GenAI-0.3.0', 'K2', 'Qual capítulo merece mais horas, mantida a proporção do syllabus?',
    'O tempo sugerido pelo syllabus indica onde o exame exige mais prática. O capítulo de prompts é o maior e envolve a maior parte dos exercícios.',
    'Ana tem 10 dias para estudar e quer dividir o tempo seguindo a proporção do syllabus. Ela tem dificuldade para escrever prompts.',
    [['Engenharia de prompts, que tem a maior carga horária', 'Combina o peso oficial com a necessidade dela.'], ['Adoção em organizações, por ser o último capítulo', 'É o menor em minutos.'], ['Somente a introdução, por ser a mais fácil', 'Ela deixaria o maior capítulo sem estudo.'], ['Nenhum, basta ler o glossário', 'O glossário não cobre os objetivos.']])
  .cenario('ideias', 'Confiança em IA', 'd', 'GenAI-0.1.0', 'K2', 'Qual postura está alinhada com a ideia central do syllabus?',
    'A IA acelera o trabalho, mas o resultado precisa ser revisado por uma pessoa. A responsabilidade pela qualidade continua com o testador.',
    'Um testador pediu casos de teste à IA e recebeu uma lista longa e bem formatada. O prazo está curto.',
    [['Revisar a lista contra a base de teste antes de usar', 'A saída é plausível, mas não garantida.'], ['Usar direto, porque a IA não erra em testes', 'A IA pode errar.'], ['Descartar a lista, porque IA nunca ajuda', 'O syllabus mostra usos úteis.'], ['Pedir a mesma lista até ficar igual', 'Repetir não substitui a revisão.']])
  .vf('ideias', 'Pré-requisito', 'd', 'GenAI-0.1.0', 'K1', 'Verdadeiro ou falso: o CT-GenAI pode ser feito sem nenhuma outra certificação ISTQB.',
    'O syllabus exige o Foundation Level antes do exame. Por isso a ordem desta trilha começa pelo CTFL.',
    false, 'Seria verdade se não existisse requisito de entrada, mas ele existe.', 'O Foundation Level precisa ser obtido antes do exame do CT-GenAI.')
  .multi('conceitos', 'Resultados esperados', 'd', 'GenAI-0.3.0', 'K2', 'Quais itens são resultados de negócio do CT-GenAI?',
    'O certificado atesta compreensão dos conceitos, habilidade de usar prompts em teste e visão de riscos e de estratégia. Não atesta capacidade de construir modelos do zero.',
    [['Compreender conceitos, recursos e limitações da IA generativa', 'É o primeiro resultado.'], ['Desenvolver habilidades práticas de prompting para teste', 'É o segundo resultado.'], ['Conhecer riscos e mitigações do uso em teste', 'É o terceiro resultado.']],
    [['Desenhar chips para treinar modelos', 'Não faz parte.'], ['Garantir que a IA nunca erre', 'Isso não é possível nem prometido.']])
  .multi('ideias', 'Quem pode se beneficiar', 'd', 'GenAI-0.1.0', 'K2', 'Quais perfis o syllabus cita como público da certificação?',
    'O público inclui quem testa, quem automatiza e quem gerencia, e também quem só quer uma base sobre IA em teste. Não se limita a programadores.',
    [['Testadores e analistas de teste', 'São o núcleo do público.'], ['Gerentes de teste e de projeto', 'O syllabus os cita.'], ['Analistas de negócio e consultores', 'Podem querer entender o uso da IA em teste.']],
    [['Apenas pesquisadores de IA', 'Não é o foco.'], ['Somente quem já é especialista em nuvem', 'Não é exigido.']])
  .ordenar('conceitos', 'Capítulos do syllabus', 'd', 'GenAI-0.3.0', 'K1', 'Ordene os capítulos do syllabus na sequência em que aparecem.',
    'A ordem vai dos conceitos básicos até a adoção na organização. Esta mesma ordem guia os níveis desta trilha.',
    [['Introdução à IA generativa', 'Abre o syllabus.'], ['Engenharia de prompts', 'Vem logo em seguida.'], ['Gerenciando os riscos', 'Terceiro capítulo.'], ['Infraestrutura de teste com LLM', 'Quarto capítulo.'], ['Implementação e integração em organizações', 'Fecha o syllabus.']])
  .associar('conceitos', 'Siglas do syllabus', 'd', 'GenAI-0.2.0', 'K1', 'Associe cada termo ao seu significado.',
    'K1, K2 e K3 indicam a profundidade, e HO indica o exercício prático. Saber distingui-los evita erros de leitura do syllabus.',
    [['K1', 'Lembrar', 'Nível mais básico de conhecimento.'], ['K3', 'Aplicar', 'Usar o conhecimento em uma situação.'], ['HO', 'Objetivo prático', 'Exercício ligado a um objetivo K2 ou K3.']], ['Objetivo de negócio'])
  .lacunas('conceitos', 'Certificação especialista', 'd', 'GenAI-0.1.0', 'K1', 'Complete a frase.',
    'O CT-GenAI é uma certificação de nível especialista que exige o Foundation Level. A sigla do exame vem de Certified Tester.',
    'O CT-GenAI é uma certificação de nível {1} do ISTQB e exige antes o nível {2}.',
    [['especialista', 'É classificada como Specialist Level.'], ['Foundation', 'Foundation Level é o requisito.']], ['especialista', 'Foundation', 'Avançado', 'Expert'])
  .numerica('conceitos', 'Soma de minutos', 'd', 'GenAI-0.3.0', 'K2', 'Os cinco capítulos têm 100, 365, 160, 110 e 80 minutos. Quantos minutos de instrução somam no total?',
    'Somando 100 mais 365 mais 160 mais 110 mais 80 chegamos a 815 minutos. Isso equivale a aproximadamente 13,6 horas de instrução.',
    815, 0, 'minutos', ['100 + 365 = 465.', '465 + 160 + 110 + 80 = 815.'])
  .curta('conceitos', 'Sigla da certificação', 'd', 'GenAI-0.1.0', 'K1', 'Qual é a sigla da certificação ISTQB sobre testes com IA generativa?',
    'A sigla vem de Certified Tester Testing with Generative AI. É esse o nome oficial do esquema que esta trilha prepara.',
    ['CT-GenAI', 'ct genai', 'ctgenai'], 'CT-GenAI é a sigla oficial da certificação.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG00 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
