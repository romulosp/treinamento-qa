// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm12', 220);

  b.unica('oque', 'Dependência', 'd', 'FL-5.1.5', 'K3',
    'O caso mais prioritário depende de um serviço indisponível. O que fazer?',
    'Não vale bloquear tudo; executam-se antes os casos independentes e retoma-se o bloqueado quando possível. A priorização considera dependências.',
    [['Executar os independentes e retomar o bloqueado depois', 'Aproveita o tempo.'],
      ['Parar toda a execução até o serviço voltar', 'Desperdiça tempo.'],
      ['Marcar o caso como aprovado', 'Sem execução não há resultado.'],
      ['Excluir o caso do plano', 'Perde cobertura de algo prioritário.']]);
  b.unica('oque', 'Pirâmide', 'd', 'FL-5.1.6', 'K2',
    'O que a pirâmide de testes sugere sobre a distribuição dos testes?',
    'Muitos testes pequenos e rápidos na base e poucos testes amplos no topo. Isso dá feedback rápido a custo menor.',
    [['Mais testes de unidade na base e menos de interface no topo', 'Equilibra custo e velocidade.'],
      ['Mais testes de interface que de unidade', 'Inverte a pirâmide.'],
      ['Quantidades iguais em todas as camadas', 'Ignora custo e velocidade.'],
      ['Somente testes manuais', 'Foge do modelo.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM12 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
