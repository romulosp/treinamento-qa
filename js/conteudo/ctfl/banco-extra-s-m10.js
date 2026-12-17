// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm10', 240);

  b.unica('oque', 'Suposição de erros', 'd', 'FL-4.4.1', 'K2',
    'Como se elaboram testes por suposição de erros?',
    'O testador lista erros, defeitos e falhas prováveis com base na experiência e em dados de defeitos, e projeta testes para expô-los. Exemplos são divisão por zero e campos vazios.',
    [['Listando erros prováveis pela experiência e criando testes para expô-los', 'Lista de erros guia os testes.'],
      ['Aplicando partições de equivalência', 'É outra técnica.'],
      ['Cobrindo todas as instruções', 'É caixa-branca.'],
      ['Executando casos aleatórios sem critério', 'Não é a técnica.']]);
  b.unica('oque', 'Teste baseado em checklist', 'd', 'FL-4.4.3', 'K2',
    'Quais são as vantagens do teste baseado em checklist?',
    'Ele traz consistência e ajuda a lembrar condições importantes. Contudo, os itens de alto nível exigem interpretação, o que gera variação entre testadores.',
    [['Dar consistência e lembrar de condições importantes', 'Vantagem típica.'],
      ['Eliminar a necessidade de experiência', 'Ainda exige experiência.'],
      ['Garantir cobertura total', 'Não garante.'],
      ['Substituir o planejamento', 'Não substitui.']]);
  b.unica('oque', 'Critérios de aceitação', 'd', 'FL-4.5.2', 'K2',
    'Qual é o formato comum de critérios de aceitação em ATDD?',
    'Pode ser orientado a cenários, como Dado, Quando e Então, ou orientado a regras, como listas de verificação. Os critérios guiam os testes e o desenvolvimento.',
    [['Cenários Dado, Quando e Então ou listas de regras', 'Formatos comuns.'],
      ['Somente gráficos de Gantt', 'Não é isso.'],
      ['Contratos jurídicos', 'Não é isso.'],
      ['Código de produção', 'Não é isso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
