// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm15', 210);

  b.unica('oque', 'Ferramentas', 'd', 'FL-6.1.1', 'K2',
    'Qual ferramenta ajuda a achar ramificações não exercitadas pelos testes?',
    'Ferramentas de cobertura instrumentam o código e mostram o que foi executado. Assim se localizam trechos sem teste.',
    [['Ferramenta de medição de cobertura', 'Mostra o que foi exercitado.'],
      ['Ferramenta de gestão de defeitos', 'Registra anomalias.'],
      ['Ferramenta de preparação de dados', 'Gera massas de dados.'],
      ['Ferramenta de gestão de requisitos', 'Controla requisitos.']]);
  b.unica('oque', 'Automação', 'd', 'FL-6.2.1', 'K2',
    'Qual cuidado evita a falsa sensação de segurança com automação?',
    'Testes automatizados verificam só o que foi programado e podem deixar passar defeitos. Manter técnicas complementares, como o teste exploratório, reduz esse risco.',
    [['Manter também testes exploratórios e rever os scripts', 'Cobre o que a automação não vê.'],
      ['Confiar em que tudo verde significa sem defeitos', 'É exatamente a falsa segurança.'],
      ['Eliminar os testes manuais', 'Reduz a variedade de abordagens.'],
      ['Nunca atualizar os scripts', 'Scripts desatualizados perdem valor.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM15 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
