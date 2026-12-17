// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm15', 250);

  b.unica('oque', 'Ferramentas de cobertura', 'd', 'FL-6.1.1', 'K2',
    'Para que serve uma ferramenta de cobertura de código?',
    'Mede quais partes do código foram executadas pelos testes, ajudando a achar áreas não testadas. Assim a equipe decide onde criar testes adicionais.',
    [['Medir quais partes do código foram executadas', 'Função.'],
      ['Gerar requisitos', 'Não gera.'],
      ['Contratar testadores', 'Não faz isso.'],
      ['Aprovar versões', 'Não faz isso.']]);
  b.unica('oque', 'Benefícios e riscos', 'd', 'FL-6.2.1', 'K2',
    'Qual afirmação sobre ferramentas de teste é correta?',
    'Trazem ganhos de eficiência, mas exigem esforço de introdução, treinamento e manutenção. Os benefícios dependem da boa adoção.',
    [['Trazem benefícios, mas exigem esforço de introdução e manutenção', 'Visão equilibrada.'],
      ['Resolvem todos os problemas', 'Falso.'],
      ['Nunca geram custo', 'Falso.'],
      ['Dispensam planejamento', 'Falso.']]);
  b.unica('oque', 'Ferramentas de defeito', 'd', 'FL-6.1.1', 'K2',
    'O que uma ferramenta de gestão de defeitos oferece?',
    'Registro, acompanhamento e relatórios sobre defeitos, com seu estado ao longo do ciclo. Isso dá visibilidade do que foi corrigido e do que está pendente.',
    [['Registro e acompanhamento do ciclo dos defeitos', 'Função.'],
      ['Execução de carga', 'Não é função.'],
      ['Edição de imagens', 'Não é função.'],
      ['Compilação', 'Não é função.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM15 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
