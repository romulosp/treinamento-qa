// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm15', 230);

  b.unica('oque', 'Ferramentas de teste', 'd', 'FL-6.1.1', 'K2',
    'Que tipo de ferramenta apoia a integração contínua e o pipeline de entrega?',
    'Ferramentas de CI/CD automatizam build, testes e implantação, dando feedback rápido. Elas se integram ao controle de versões.',
    [['Ferramentas de CI/CD', 'Automatizam o pipeline.'],
      ['Ferramentas de edição de planilhas', 'Não são de pipeline.'],
      ['Ferramentas de design gráfico', 'Não são de pipeline.'],
      ['Ferramentas de contabilidade', 'Não são de pipeline.']]);
  b.unica('oque', 'Benefícios da automação', 'd', 'FL-6.2.1', 'K1',
    'Qual é um benefício da automação de testes?',
    'Automatizar reduz trabalho manual repetitivo e aumenta a consistência na execução. Também permite rodar mais testes em menos tempo.',
    [['Menos trabalho repetitivo e execução mais consistente', 'Benefícios típicos.'],
      ['Eliminação total do teste manual', 'Não elimina.'],
      ['Aumento automático da qualidade do código', 'Não ocorre sozinho.'],
      ['Custo de manutenção zero', 'Scripts exigem manutenção.']]);
  b.unica('oque', 'Riscos da automação', 'd', 'FL-6.2.1', 'K1',
    'Qual risco é comum ao automatizar testes?',
    'Subestimar o esforço de manutenção dos scripts é um risco frequente. Expectativas irreais sobre ganhos também comprometem projetos de automação.',
    [['Subestimar o esforço de manutenção dos scripts', 'Risco comum.'],
      ['Automação nunca traz risco', 'Traz riscos.'],
      ['Scripts nunca precisam de atualização', 'Precisam.'],
      ['Ferramentas dispensam planejamento', 'Exigem planejamento.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM15 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
