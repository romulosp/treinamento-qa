// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm08', 230);

  b.unica('oque', 'Tabela de decisão', 'd', 'FL-4.2.3', 'K3',
    'Uma tabela com três condições booleanas independentes e sem colapsar regras tem quantas colunas de regras?',
    'Cada condição tem dois valores, então há 2 elevado a 3, ou seja, oito combinações. Cada combinação gera uma coluna de regra.',
    [['Oito', '2 elevado a 3.'],
      ['Três', 'Seria o número de condições.'],
      ['Seis', 'Soma indevida.'],
      ['Nove', 'Cálculo incorreto.']]);
  b.unica('oque', 'Cobertura de transições', 'd', 'FL-4.2.4', 'K2',
    'O que significa 100% de cobertura de transições válidas?',
    'Todas as transições válidas do modelo devem ter sido exercitadas pelo menos uma vez pelos testes. Transições inválidas exigem casos próprios.',
    [['Cada transição válida foi exercitada ao menos uma vez', 'É a definição do critério.'],
      ['Cada estado foi visitado, mesmo sem usar todas as transições', 'Seria cobertura de estados.'],
      ['Todas as transições inválidas foram testadas', 'Não é isso.'],
      ['Todos os caminhos possíveis foram executados', 'É mais forte.']]);
  b.unica('oque', 'Tabela de estados', 'd', 'FL-4.2.4', 'K2',
    'O que uma tabela de estados mostra que o diagrama de transição tende a omitir?',
    'A tabela lista todas as combinações de estado e evento, deixando visíveis as transições inválidas. O diagrama costuma mostrar só as válidas.',
    [['As transições inválidas', 'Células vazias ou marcadas revelam essas combinações.'],
      ['A cobertura de instruções', 'É assunto de caixa-branca.'],
      ['A lista de defeitos encontrados', 'Não está no modelo.'],
      ['O orçamento do teste', 'Não está no modelo.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM08 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
