// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm08', 210);

  b.unica('oque', 'Tabela', 'd', 'FL-4.2.3', 'K3',
    'Regra: cliente VIP e cupom válido recebem desconto. Para VIP sem cupom, qual a ação?',
    'A ação só ocorre quando as duas condições são verdadeiras. Sem cupom, a regra não é satisfeita e não há desconto.',
    [['Nenhum desconto', 'A condição do cupom falhou.'],
      ['Desconto total', 'Exigiria as duas condições.'],
      ['Desconto parcial', 'A tabela não define parcial.'],
      ['Erro de sistema', 'Combinação válida, sem erro.']]);
  b.unica('oque', 'Transições', 'd', 'FL-4.2.4', 'K3',
    'Um caixa exige cartão antes da senha. Digitar a senha sem cartão testa o quê?',
    'Esse evento não tem transição definida a partir do estado atual, logo é uma transição inválida. Testá-la verifica a robustez do sistema.',
    [['Uma transição inválida', 'Evento sem transição prevista.'],
      ['Uma transição válida', 'Não está no modelo.'],
      ['O estado final', 'Nada foi concluído.'],
      ['Uma ação de entrada', 'Não houve mudança de estado.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM08 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
