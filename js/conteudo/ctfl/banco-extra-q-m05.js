// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm05', 220);

  b.unica('oque', 'Estático e dinâmico', 'd', 'FL-3.1.3', 'K2',
    'Qual defeito o teste dinâmico tende a achar melhor que o estático?',
    'Falhas que dependem de execução, como lentidão sob carga, vazamento de memória e comportamento de integração, aparecem melhor em teste dinâmico. O estático brilha em artefatos como requisitos.',
    [['Lentidão que só aparece sob carga em execução', 'Exige rodar o sistema.'],
      ['Ambiguidade num requisito', 'O estático acha isso direto.'],
      ['Código inalcançável', 'A análise estática detecta sem executar.'],
      ['Contradição entre dois documentos', 'Revisão estática é suficiente.']]);
  b.unica('oque', 'Feedback', 'd', 'FL-3.2.1', 'K2',
    'Por que o feedback frequente das partes interessadas reduz risco?',
    'Mal-entendidos de requisitos aparecem cedo e custam menos para corrigir. Assim se evita construir algo que não atende à necessidade.',
    [['Porque mal-entendidos são descobertos e corrigidos cedo', 'Reduz retrabalho.'],
      ['Porque dispensa os testes dinâmicos', 'Os testes continuam necessários.'],
      ['Porque elimina o cronograma', 'Não tem relação.'],
      ['Porque garante zero defeitos', 'Ninguém garante isso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
