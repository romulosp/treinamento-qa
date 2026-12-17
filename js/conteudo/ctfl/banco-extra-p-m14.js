// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm14', 210);

  b.unica('oque', 'Comunicação', 'd', 'FL-5.3.3', 'K2',
    'Qual forma de comunicar o status diário de testes serve a uma equipe distribuída?',
    'Um painel acessível a todos, atualizado pela esteira, informa o avanço em tempo real. A forma de comunicar deve se adequar ao contexto.',
    [['Um painel compartilhado e atualizado continuamente', 'Atende fusos diferentes.'],
      ['Uma reunião presencial diária', 'Inviável com fusos distintos.'],
      ['Um relatório formal só no fim da iteração', 'Informa tarde demais.'],
      ['Logs brutos por e-mail', 'Dados sem interpretação não comunicam.']]);
  b.unica('oque', 'Reprodutibilidade', 'd', 'FL-5.4.1', 'K2',
    'O que a gestão de configuração garante ao teste?',
    'Ela identifica e controla as versões do objeto de teste e do testware, permitindo reproduzir execuções. Sem isso, um defeito pode ser impossível de repetir.',
    [['Rastrear versões do que foi testado e reproduzir execuções', 'Dá reprodutibilidade.'],
      ['Eliminar defeitos automaticamente', 'Controle de versão não corrige defeitos.'],
      ['Substituir o plano de teste', 'Documentos diferentes, funções diferentes.'],
      ['Dispensar relatórios de defeito', 'Os relatórios continuam necessários.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM14 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
