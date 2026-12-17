// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm04', 210);

  b.unica('oque', 'Níveis', 'd', 'FL-2.2.1', 'K2',
    'Uma equipe verifica o sistema completo, em ambiente parecido com produção, contra requisitos funcionais e não funcionais. Qual é o nível?',
    'O teste de sistema avalia o comportamento e as capacidades do sistema como um todo. É diferente da aceitação, que valida as necessidades dos usuários.',
    [['Teste de sistema', 'Foca o sistema completo contra os requisitos.'],
      ['Teste de componente', 'Verifica uma unidade isolada.'],
      ['Teste de integração de componentes', 'Foca interfaces entre componentes.'],
      ['Teste de aceitação', 'Valida atendimento às necessidades de negócio.']]);
  b.unica('oque', 'Caixa-preta e branca', 'd', 'FL-2.2.2', 'K2',
    'Qual afirmação sobre teste caixa-branca e caixa-preta é correta?',
    'O teste caixa-preta deriva casos da especificação do comportamento externo. O caixa-branca usa a estrutura interna e pode ser aplicado em vários níveis.',
    [['Caixa-preta se baseia na especificação; caixa-branca, na estrutura interna', 'Distinção correta.'],
      ['Caixa-branca se baseia só na especificação externa', 'Isso descreve a caixa-preta.'],
      ['Caixa-preta exige acesso ao código-fonte', 'Ela dispensa o código.'],
      ['Os dois usam sempre a experiência do testador', 'Isso é técnica baseada em experiência.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
