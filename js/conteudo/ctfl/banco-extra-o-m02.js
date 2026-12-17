// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm02', 200);

  b.unica('oque', 'Processo de teste', 'd', 'FL-1.4.1', 'K2',
    'Qual atividade do processo de teste é responsável por definir o que será testado, a partir da base de teste?',
    'A análise de teste identifica as condições de teste a partir da base de teste. A modelagem define como testar, derivando casos.',
    [['Análise de teste', 'Gera condições de teste.'],
      ['Implementação de teste', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Conclusão de teste', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Monitoramento e controle', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Contexto do processo', 'd', 'FL-1.4.2', 'K2',
    'Qual fator de contexto mais afeta o rigor e a documentação do teste de um software de dispositivo médico?',
    'O domínio e os requisitos regulatórios influenciam a formalidade, a rastreabilidade e a documentação do teste. Já um site interno simples admite processo leve.',
    [['Requisitos regulatórios e risco à vida do paciente', 'Exigem rigor e evidências.'],
      ['A cor da interface', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O tamanho do monitor dos testadores', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['A preferência pessoal do gerente', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Testware', 'd', 'FL-1.4.3', 'K2',
    'Que produto de trabalho pertence à implementação do teste?',
    'A implementação produz procedimentos, scripts, suítes, dados e ambiente prontos para executar. O plano vem do planejamento.',
    [['Uma suíte de testes com seus dados e ambiente preparados', 'É saída da implementação.'],
      ['O plano de teste do release', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O relatório de conclusão', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['A lista de condições de teste', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Rastreabilidade', 'd', 'FL-1.4.4', 'K2',
    'Para que serve a rastreabilidade entre requisitos e casos de teste?',
    'Ela permite avaliar a cobertura dos requisitos e o impacto de mudanças, mostrando quais testes reexecutar. Também apoia relatórios mais claros.',
    [['Avaliar cobertura e impacto de mudanças', 'Liga requisito a teste nos dois sentidos.'],
      ['Dispensar a execução dos testes', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Garantir ausência de defeitos', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Substituir a análise de riscos', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Papéis', 'd', 'FL-1.4.5', 'K2',
    'Qual tarefa é típica do papel de gestão de teste, e não do papel de teste?',
    'A gestão de teste planeja, monitora, controla e conclui a atividade. O papel de teste analisa, modela, implementa e executa.',
    [['Monitorar o progresso contra o plano e decidir ajustes', 'É controle do teste.'],
      ['Derivar condições de teste da base', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Escrever os passos dos casos', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Executar os testes e registrar anomalias', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
