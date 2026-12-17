// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm05', 230);

  b.unica('oque', 'Teste estático', 'd', 'FL-3.1.1', 'K1',
    'Qual produto de trabalho pode ser examinado por teste estático?',
    'O teste estático examina produtos sem executar o código, como requisitos, especificações e o próprio código-fonte. Por isso consegue achar defeitos já nas fases iniciais.',
    [['Uma especificação de requisitos', 'Pode ser revisada sem execução.'],
      ['O tempo de resposta do sistema em produção', 'Exige execução.'],
      ['O consumo de memória durante a execução', 'Exige execução.'],
      ['O comportamento sob carga alta', 'Exige execução.']]);
  b.unica('oque', 'Valor do teste estático', 'd', 'FL-3.1.2', 'K2',
    'Qual vantagem o teste estático oferece?',
    'Ele detecta defeitos nas fases iniciais, antes da execução, quando corrigir custa menos. Também melhora a qualidade e a compreensão dos produtos de trabalho.',
    [['Encontrar defeitos cedo, quando a correção custa menos', 'Detecção precoce reduz custo.'],
      ['Substituir completamente o teste dinâmico', 'Os dois são complementares.'],
      ['Garantir 100% de cobertura de código', 'Não mede cobertura de execução.'],
      ['Medir desempenho em ambiente real', 'Isso é teste dinâmico.']]);
  b.unica('oque', 'Estático x dinâmico', 'd', 'FL-3.1.3', 'K2',
    'Qual diferença é correta entre teste estático e dinâmico?',
    'O teste estático encontra defeitos diretamente nos produtos de trabalho, sem executá-los. O dinâmico provoca falhas ao executar o software, e só então se investigam os defeitos.',
    [['O estático acha defeitos diretamente, o dinâmico provoca falhas observáveis', 'É a diferença básica entre os dois.'],
      ['O estático exige execução do código, o dinâmico não', 'Está invertido.'],
      ['Ambos encontram apenas falhas', 'O estático encontra defeitos.'],
      ['Só o estático pode ser feito por humanos', 'O dinâmico também é feito por pessoas.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
