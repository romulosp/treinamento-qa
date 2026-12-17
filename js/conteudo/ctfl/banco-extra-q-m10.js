// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm10', 220);

  b.unica('oque', 'Suposição de erros', 'd', 'FL-4.4.1', 'K2',
    'Um testador sabe que campos de data costumam falhar com ano bissexto. Que técnica aplica ao testar isso?',
    'Antecipar defeitos prováveis com base no conhecimento de falhas comuns é a suposição de erros. Ela complementa técnicas sistemáticas.',
    [['Suposição de erros', 'Parte de falhas conhecidas.'],
      ['Particionamento de equivalência', 'Parte da especificação em partições.'],
      ['Cobertura de instruções', 'Parte do código.'],
      ['Tabela de decisão', 'Parte de combinações de regras.']]);
  b.unica('oque', 'ATDD', 'd', 'FL-4.5.3', 'K3',
    'O critério diz que transferências acima de R$ 500 são negadas. Qual conjunto de testes é mais adequado?',
    'Bons testes cobrem o exemplo e as fronteiras: dentro do limite, exatamente no limite e logo acima dele. Só o exemplo literal deixa o comportamento da regra sem verificação.',
    [['Valores abaixo de 500, igual a 500 e acima de 500', 'Cobre limite e vizinhança.'],
      ['Somente um valor acima de 500', 'Ignora fronteiras e o caso aceito.'],
      ['Somente 500', 'Não mostra a negação.'],
      ['Qualquer valor aleatório', 'Sem critério.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
