// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm04', 240);

  b.unica('oque', 'Confirmação e regressão', 'd', 'FL-2.2.3', 'K2',
    'Após corrigir um defeito, qual teste verifica se a correção funcionou?',
    'O teste de confirmação reexecuta os testes que falharam para checar se o defeito foi resolvido. Já o de regressão verifica efeitos colaterais em outras áreas.',
    [['Teste de confirmação', 'Verifica a correção.'],
      ['Teste de regressão', 'Procura efeitos colaterais.'],
      ['Teste de aceite operacional', 'Outro objetivo.'],
      ['Teste de carga', 'Outro objetivo.']]);
  b.unica('oque', 'Caixa-branca como tipo', 'd', 'FL-2.2.2', 'K2',
    'Qual alternativa descreve o teste de caixa-branca como tipo de teste?',
    'Baseia-se na estrutura interna do componente ou sistema, como código e arquitetura. Mede a cobertura das estruturas exercitadas.',
    [['Baseia-se na estrutura interna, como código e arquitetura', 'É a definição.'],
      ['Baseia-se apenas na documentação de usuário', 'Seria caixa-preta.'],
      ['Avalia somente a aparência da tela', 'Não é isso.'],
      ['É feito exclusivamente por usuários finais', 'Não é isso.']]);
  b.unica('oque', 'Gatilhos da manutenção', 'd', 'FL-2.3.1', 'K2',
    'Qual situação dispara o teste de manutenção?',
    'Modificações, migrações e descontinuação do software são gatilhos. Mudanças no ambiente operacional também exigem testes.',
    [['Migração do sistema para uma nova plataforma', 'É um gatilho típico.'],
      ['Contratação de uma nova secretária', 'Não afeta o software.'],
      ['Troca da mobília do escritório', 'Não afeta o software.'],
      ['Mudança do horário do almoço', 'Não afeta o software.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
