// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm07', 240);

  b.unica('oque', 'Partições com duas variáveis', 'd', 'FL-4.2.1', 'K3',
    'Um sistema dá desconto conforme o valor da compra: até 100, sem desconto; de 101 a 500, 5%; acima de 500, 10%. Quantas partições válidas existem?',
    'Há três faixas válidas, cada uma com comportamento distinto. Um valor de cada basta para a cobertura das válidas.',
    [['Três', 'Cada faixa é uma partição.'],
      ['Uma', 'Ignora faixas.'],
      ['Quatro', 'Soma indevida.'],
      ['Cinco', 'Erro de contagem.']]);
  b.unica('oque', 'Três valores', 'd', 'FL-4.2.2', 'K3',
    'Faixa válida de 1 a 10. Quais valores a análise de valor limite com três valores usa no limite inferior?',
    'Com três valores por limite, usa-se o limite, seu vizinho abaixo e seu vizinho acima. Para 1, são 0, 1 e 2.',
    [['0, 1 e 2', 'Vizinho abaixo, limite e vizinho acima.'],
      ['1, 5 e 10', 'Não são os limites.'],
      ['0 e 1 apenas', 'É o método de dois valores.'],
      ['9, 10 e 11', 'É o limite superior.']]);
  b.unica('oque', 'Limites em intervalos', 'd', 'FL-4.2.2', 'K2',
    'Por que defeitos tendem a ocorrer nos limites das partições?',
    'Desenvolvedores costumam errar operadores de comparação e condições de limite, como usar menor em vez de menor ou igual. Por isso os limites são bons pontos de teste.',
    [['Porque erros em operadores de comparação são comuns nos limites', 'Explica a eficácia da técnica.'],
      ['Porque limites nunca falham', 'Falso.'],
      ['Porque os usuários só digitam valores extremos', 'Falso.'],
      ['Porque limites são sempre inválidos', 'Falso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
