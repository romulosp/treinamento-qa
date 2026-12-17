// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm12', 230);

  b.unica('oque', 'Três pontos', 'd', 'FL-5.1.5', 'K3',
    'Na estimativa de três pontos, otimista 2, mais provável 5 e pessimista 14 dias. Qual é a estimativa pela fórmula (a+4m+b)/6?',
    'Calcula-se (2 + 4x5 + 14) dividido por 6, o que dá 36 sobre 6. O resultado é 6 dias.',
    [['6 dias', '36 dividido por 6.'],
      ['5 dias', 'É só o valor mais provável.'],
      ['7 dias', 'Cálculo incorreto.'],
      ['8 dias', 'É a média simples.']]);
  b.unica('oque', 'Estimativa por proporção', 'd', 'FL-5.1.5', 'K2',
    'Em que se baseia a estimativa por proporção?',
    'Usa dados históricos de projetos semelhantes, como a razão entre esforço de desenvolvimento e de teste, para estimar o novo projeto. Depende da similaridade entre projetos.',
    [['Em dados históricos de projetos semelhantes', 'Aplica razões históricas.'],
      ['Em votação anônima de especialistas apenas', 'Seria outra técnica.'],
      ['Em intuição individual sem dados', 'Não é a base.'],
      ['No número de defeitos já resolvidos no projeto atual', 'Não é a base.']]);
  b.unica('oque', 'Priorização', 'd', 'FL-5.1.6', 'K3',
    'Dois casos têm a mesma prioridade, mas o segundo depende do resultado do primeiro. Qual ordem seguir?',
    'Dependências podem exigir que um caso rode antes de outro, mesmo com prioridade igual. Executar o primeiro permite que o segundo seja executado.',
    [['Executar primeiro o caso de que o outro depende', 'A dependência dita a ordem.'],
      ['Executar o dependente primeiro', 'Não teria como executá-lo.'],
      ['Executar ao acaso', 'Ignora a dependência.'],
      ['Descartar ambos', 'Sem justificativa.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM12 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
