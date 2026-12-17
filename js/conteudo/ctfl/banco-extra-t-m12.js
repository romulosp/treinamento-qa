// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm12', 250);

  b.unica('oque', 'Extrapolação', 'd', 'FL-5.1.5', 'K2',
    'Em que consiste a estimativa por extrapolação?',
    'Mede-se o esforço em parte do trabalho e projeta-se o restante a partir dessa tendência. Usa dados do próprio projeto.',
    [['Projetar o restante com base em dados medidos do próprio projeto', 'Definição.'],
      ['Usar dados de outras empresas apenas', 'Não é isso.'],
      ['Sortear valores', 'Não é isso.'],
      ['Usar um único palpite', 'Não é isso.']]);
  b.unica('oque', 'Ordem de execução', 'd', 'FL-5.1.6', 'K3',
    'Dois casos têm prioridades diferentes e sem dependência. Qual ordem seguir?',
    'Executa-se primeiro o de prioridade mais alta, por conter o maior risco. Assim, falhas críticas aparecem cedo.',
    [['Executar primeiro o de maior prioridade', 'Prioriza risco.'],
      ['Executar o de menor prioridade primeiro', 'Adia o risco.'],
      ['Escolher ao acaso', 'Ignora prioridade.'],
      ['Não executar nenhum', 'Sem justificativa.']]);
  b.unica('oque', 'Quadrante Q4', 'd', 'FL-5.1.7', 'K1',
    'Que tipo de teste está no quadrante Q4?',
    'Testes de tecnologia que criticam o produto, como desempenho e segurança. Muitas vezes usam ferramentas.',
    [['Desempenho e segurança', 'Típico do Q4.'],
      ['Testes de componente', 'É Q1.'],
      ['Testes exploratórios', 'É Q3.'],
      ['Testes funcionais automatizados', 'É Q2.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM12 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
