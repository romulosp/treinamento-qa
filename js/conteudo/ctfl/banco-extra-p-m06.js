// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm06', 210);

  b.unica('oque', 'Papéis', 'd', 'FL-3.2.3', 'K2',
    'Quem conduz a reunião de revisão, mantém o foco e garante que o processo seja seguido?',
    'O facilitador, ou moderador, conduz a reunião e cuida do processo. O relator documenta, o autor corrige e o gerente provê recursos.',
    [['Facilitador', 'É o papel de conduzir a sessão.'],
      ['Relator', 'Registra anomalias e decisões.'],
      ['Autor', 'Cria o produto revisado e o corrige.'],
      ['Gerente', 'Decide o que revisar e aloca recursos.']]);
  b.unica('oque', 'Walkthrough', 'd', 'FL-3.2.4', 'K2',
    'Qual característica identifica um walkthrough?',
    'No walkthrough o autor conduz os participantes pelo produto, buscando entendimento comum e feedback. A preparação formal pode ser opcional.',
    [['O autor guia os participantes pelo produto de trabalho', 'É o formato típico.'],
      ['Moderador treinado e métricas obrigatórias', 'Isso descreve a inspeção.'],
      ['Conversa sem nenhum participante além do autor', 'Sem participantes não há revisão.'],
      ['Execução automatizada do código', 'Walkthrough não executa o produto.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
