// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm13', 220);

  b.unica('oque', 'Nível de risco', 'd', 'FL-5.2.1', 'K3',
    'Probabilidade 4 e impacto 3, ambos de 1 a 5. Qual o nível de risco pelo produto?',
    'O nível combina probabilidade e impacto, aqui 4 vezes 3, que dá 12. Valores mais altos pedem mais atenção do teste.',
    [['12', '4 vezes 3.'],
      ['7', 'Soma em vez de produto.'],
      ['1', 'Resultado sem base.'],
      ['3', 'É só o impacto.']]);
  b.unica('oque', 'Resposta ao risco', 'd', 'FL-5.2.4', 'K2',
    'Qual medida é uma resposta de teste a um risco de produto alto?',
    'Planejar testes mais profundos, antecipados e com pessoal experiente reduz a chance de o risco se concretizar sem ser notado. Ignorar o risco não o elimina.',
    [['Testes mais profundos e antecipados na área de risco', 'Direciona esforço ao que importa.'],
      ['Testar menos para economizar', 'Aumenta a exposição.'],
      ['Não registrar o risco', 'Torna impossível acompanhá-lo.'],
      ['Excluir a área do escopo', 'O risco permanece.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM13 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
