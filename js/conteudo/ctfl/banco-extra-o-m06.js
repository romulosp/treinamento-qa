// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm06', 200);

  b.unica('oque', 'Feedback', 'd', 'FL-3.2.1', 'K2',
    'Qual prática exemplifica obter feedback cedo das partes interessadas?',
    'Mostrar protótipos e revisar histórias antes de desenvolver evita construir a interpretação errada. O custo de corrigir é bem menor nessa fase.',
    [['Revisar as histórias com o negócio antes de programar', 'Acha mal-entendidos cedo.'],
      ['Esperar o aceite final para mostrar o produto', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Só testar em produção', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Evitar reuniões com o negócio', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Processo de revisão', 'd', 'FL-3.2.2', 'K2',
    'Em qual atividade da revisão o autor corrige os defeitos e os resultados são relatados?',
    'A última atividade é a correção e relato, quando defeitos são corrigidos e as métricas, reportadas. A revisão individual vem antes.',
    [['Correção e relato', 'Fecha o ciclo da revisão.'],
      ['Planejamento', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Início da revisão', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Revisão individual', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Papéis', 'd', 'FL-3.2.3', 'K2',
    'Qual papel decide o que será revisado e garante recursos para a revisão?',
    'O gerente decide o que revisar e provê tempo e pessoas. O facilitador conduz a reunião e o autor cria o produto.',
    [['Gerente', 'Provê recursos e decide o escopo.'],
      ['Relator', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Autor', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Revisor', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Tipos', 'd', 'FL-3.2.4', 'K2',
    'Qual tipo de revisão busca consenso e decisões técnicas entre pares qualificados?',
    'A revisão técnica reúne pares qualificados para discutir e decidir. O walkthrough é conduzido pelo autor.',
    [['Revisão técnica', 'Foca consenso técnico.'],
      ['Revisão informal', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Walkthrough', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Inspeção', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Sucesso das revisões', 'd', 'FL-3.2.5', 'K2',
    'Qual fator contribui para uma revisão bem-sucedida?',
    'Objetivos claros, participantes certos e foco no produto, não na pessoa, favorecem o sucesso. Críticas ao autor prejudicam o clima.',
    [['Foco em achar defeitos no produto, não em criticar o autor', 'Mantém o ambiente produtivo.'],
      ['Usar a revisão para avaliar o desempenho do autor', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Revisar documentos enormes numa única sessão', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Dispensar objetivos definidos', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
