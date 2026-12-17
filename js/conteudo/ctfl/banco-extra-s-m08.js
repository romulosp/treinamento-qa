// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm08', 240);

  b.unica('oque', 'Leitura da tabela', 'd', 'FL-4.2.3', 'K2',
    'Em uma tabela de decisão, o que cada coluna de regra representa?',
    'Cada coluna combina valores de condições e define as ações resultantes. Assim, a coluna é uma situação de negócio testável.',
    [['Uma combinação de condições e as ações correspondentes', 'É o que a coluna contém.'],
      ['Um defeito encontrado', 'Não é isso.'],
      ['Um perfil de usuário', 'Não é isso.'],
      ['Um módulo do sistema', 'Não é isso.']]);
  b.unica('oque', 'Sequência de estados', 'd', 'FL-4.2.4', 'K3',
    'Um pedido passa por Novo, Pago e Enviado. Qual sequência exercita apenas transições válidas?',
    'Seguir a ordem do modelo, de Novo para Pago e de Pago para Enviado, usa apenas transições válidas. Pular de Novo para Enviado violaria o modelo.',
    [['Novo, Pago, Enviado', 'Ordem prevista.'],
      ['Novo, Enviado', 'Transição não prevista.'],
      ['Enviado, Novo', 'Retorno não previsto.'],
      ['Pago, Novo', 'Retorno não previsto.']]);
  b.unica('oque', 'Tabela colapsada', 'd', 'FL-4.2.3', 'K2',
    'O que significa colapsar uma tabela de decisão?',
    'Combinar regras que levam às mesmas ações e em que uma condição não influencia o resultado, marcada como irrelevante. Isso reduz o número de colunas e de testes.',
    [['Reunir regras cuja condição é irrelevante para o resultado', 'Reduz colunas.'],
      ['Apagar as ações', 'Não é isso.'],
      ['Duplicar as regras', 'Não é isso.'],
      ['Criar condições novas', 'Não é isso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM08 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
