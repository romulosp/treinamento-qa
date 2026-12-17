// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm06', 230);

  b.unica('oque', 'Papéis na revisão', 'd', 'FL-3.2.4', 'K1',
    'Quem registra as anomalias identificadas durante uma reunião de revisão formal?',
    'O escriba documenta anomalias, decisões e pontos levantados na reunião. O autor, por sua vez, é quem criou o produto revisado.',
    [['O escriba', 'É o papel responsável pelo registro.'],
      ['O autor', 'Cria o produto, não registra.'],
      ['O gerente', 'Decide e aloca recursos.'],
      ['O moderador', 'Conduz a reunião.']]);
  b.unica('oque', 'Tipos de revisão', 'd', 'FL-3.2.5', 'K1',
    'Qual tipo de revisão é considerado o mais formal?',
    'A inspeção segue um processo definido, com papéis formais e métricas, e tem o objetivo de encontrar defeitos e melhorar o processo. Já a revisão informal tem baixa formalidade.',
    [['Inspeção', 'É o tipo mais formal.'],
      ['Revisão informal', 'É a menos formal.'],
      ['Passo a passo (walkthrough)', 'Tem formalidade média.'],
      ['Revisão técnica', 'Tem formalidade intermediária.']]);
  b.unica('oque', 'Atividades da revisão', 'd', 'FL-3.2.2', 'K2',
    'O que acontece na atividade de iniciar a revisão?',
    'Nessa atividade o produto de trabalho é distribuído, e o objetivo, o processo e as responsabilidades são explicados aos participantes. Assim todos sabem o que fazer antes da análise individual.',
    [['O produto é distribuído e o objetivo da revisão é explicado', 'Prepara os revisores.'],
      ['As correções são aplicadas e verificadas', 'Isso ocorre depois.'],
      ['O produto é arquivado sem leitura', 'Não faz sentido.'],
      ['Os defeitos são cadastrados na ferramenta pelo gerente', 'Não é a atividade de início.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM06 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
