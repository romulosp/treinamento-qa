// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm09', 250);

  b.unica('oque', 'Instruções executáveis', 'd', 'FL-4.3.1', 'K2',
    'O que mede a cobertura de instruções?',
    'Mede a proporção de instruções executáveis exercitadas pelos testes. Instruções não executadas indicam código não testado.',
    [['A proporção de instruções executáveis exercitadas', 'Definição.'],
      ['A proporção de requisitos testados', 'É outra métrica.'],
      ['O número de defeitos achados', 'Não é isso.'],
      ['O tempo de execução', 'Não é isso.']]);
  b.unica('oque', 'Decisões', 'd', 'FL-4.3.2', 'K2',
    'Quando a cobertura de decisões é 100%?',
    'Quando cada resultado possível de cada decisão, verdadeiro e falso, foi exercitado ao menos uma vez. Testar só um dos resultados deixa a cobertura incompleta.',
    [['Quando todos os resultados de cada decisão foram exercitados', 'Definição.'],
      ['Quando só o resultado verdadeiro foi testado', 'Insuficiente.'],
      ['Quando o código compila', 'Não é isso.'],
      ['Quando há um teste por função', 'Não é isso.']]);
  b.unica('oque', 'Cobertura e qualidade', 'd', 'FL-4.3.3', 'K2',
    'Por que alta cobertura não significa testes de boa qualidade?',
    'Pode-se executar o código sem verificar resultados relevantes. A qualidade depende também das verificações feitas.',
    [['Porque o código pode ser executado sem verificar resultados relevantes', 'Cobertura mede execução.'],
      ['Porque cobertura não existe', 'Existe.'],
      ['Porque cobertura mede requisitos', 'Não mede.'],
      ['Porque alta cobertura sempre garante qualidade', 'Falso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
