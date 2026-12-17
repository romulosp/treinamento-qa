// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm03', 230);

  b.unica('oque', 'Modelos de ciclo de vida', 'd', 'FL-2.1.1', 'K2',
    'Qual característica define um modelo sequencial, como o cascata?',
    'No modelo sequencial as atividades são executadas em fases, e cada uma começa após o término da anterior. Isso dificulta mudanças tardias e posterga o teste dinâmico.',
    [['As fases são executadas em sequência, cada uma depois da anterior', 'É a essência do modelo sequencial.'],
      ['Entregas pequenas e frequentes com feedback contínuo', 'Isso descreve modelos iterativos e incrementais.'],
      ['As atividades de teste ocorrem em paralelo desde o primeiro dia sem fases', 'Não é o que define o modelo sequencial.'],
      ['O produto nunca passa por fase de requisitos', 'Requisitos fazem parte do modelo.']]);
  b.unica('oque', 'DevOps', 'd', 'FL-2.1.4', 'K2',
    'Que benefício o DevOps traz ao teste?',
    'Com integração e entrega contínuas, o feedback sobre a qualidade chega rápido, e testes automatizados rodam a cada mudança. Isso reduz o risco de regressão ao longo do pipeline.',
    [['Feedback rápido sobre a qualidade por meio de pipelines automatizados', 'Pipelines automatizados dão retorno a cada mudança.'],
      ['Eliminação da necessidade de testes manuais exploratórios', 'Testes manuais ainda são úteis.'],
      ['Separação total entre desenvolvimento e operações', 'DevOps aproxima os dois.'],
      ['Entrega do produto somente ao final do projeto', 'DevOps favorece entregas frequentes.']]);
  b.unica('oque', 'Shift-left', 'd', 'FL-2.1.5', 'K2',
    'Qual prática ilustra a abordagem de shift-left?',
    'Shift-left significa antecipar atividades de teste no ciclo de vida. Revisar requisitos antes da codificação ou escrever testes antes do código são exemplos.',
    [['Revisar os requisitos antes de iniciar a codificação', 'Antecipa o teste para fases iniciais.'],
      ['Adiar o teste de aceite para depois do lançamento', 'Isso é o oposto de antecipar.'],
      ['Criar os testes somente após o fim da implementação', 'Posterga o teste.'],
      ['Reduzir a participação de testadores nas reuniões iniciais', 'Diminui a antecipação.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
