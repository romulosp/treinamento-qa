// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm02', 220);

  b.unica('oque', 'Tarefas', 'd', 'FL-1.4.2', 'K2',
    'Qual saída é típica da modelagem de teste?',
    'A modelagem transforma condições de teste em casos e suítes, definindo como testar. Já preparar ambiente e dados pertence à implementação.',
    [['Casos de teste derivados das condições', 'Define como testar.'],
      ['A lista de condições de teste', 'É saída da análise.'],
      ['O ambiente configurado', 'É saída da implementação.'],
      ['O relatório de conclusão', 'É saída da conclusão.']]);
  b.unica('oque', 'Independência', 'd', 'FL-1.5.3', 'K2',
    'Qual desvantagem pode surgir quando o teste é feito por uma equipe totalmente separada?',
    'A separação total pode gerar isolamento, falta de colaboração e menos conhecimento do contexto. A vantagem é a visão menos enviesada.',
    [['Isolamento e comunicação mais difícil com o desenvolvimento', 'É a desvantagem típica.'],
      ['Mais viés do autor sobre o código', 'Quem testa o próprio código é que sofre viés.'],
      ['Menos defeitos encontrados por padrão', 'Não é regra.'],
      ['Dispensa de relatórios de defeito', 'Os relatórios continuam necessários.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
