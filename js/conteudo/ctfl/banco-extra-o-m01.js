// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm01', 200);

  b.unica('oque', 'Objetivos', 'd', 'FL-1.1.1', 'K2',
    'Uma equipe quer justificar o trabalho de teste à diretoria. Qual argumento reflete um objetivo típico do teste?',
    'Entre os objetivos do teste estão evitar falhas, verificar requisitos, validar o produto e dar confiança e informação para decisões. Garantir ausência total de defeitos não é um objetivo possível.',
    [['Dar informações que ajudem as partes interessadas a decidir sobre a liberação', 'Informar para decidir é objetivo típico.'],
      ['Provar que o sistema não tem nenhum defeito', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Substituir o desenvolvimento do código', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Reduzir o orçamento do projeto a zero', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Teste e depuração', 'd', 'FL-1.1.2', 'K2',
    'Após o teste revelar uma falha, quem faz o quê?',
    'O teste evidencia falhas causadas por defeitos. A depuração, feita pelo desenvolvedor, localiza, analisa e corrige o defeito.',
    [['O testador registra a falha e o desenvolvedor a depura e corrige', 'Divide corretamente testar e depurar.'],
      ['O testador corrige o código e o desenvolvedor reexecuta os testes', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Ambos fazem exatamente a mesma atividade', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O teste corrige a causa da falha', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Necessidade do teste', 'd', 'FL-1.2.1', 'K2',
    'Por que um sistema de folha de pagamento precisa de teste rigoroso?',
    'Um defeito de cálculo pode virar falha em produção e gerar pagamentos errados e prejuízo. O teste reduz esse risco antes da liberação.',
    [['Para reduzir o risco de falhas que gerem prejuízo financeiro e jurídico', 'Falhas em produção têm custo alto.'],
      ['Porque o teste elimina a necessidade de revisões', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Porque o teste conserta o código automaticamente', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Porque defeitos só surgem na fase de codificação', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'QA e QC', 'd', 'FL-1.2.2', 'K2',
    'Qual afirmação distingue corretamente garantia da qualidade e controle da qualidade?',
    'A garantia da qualidade é orientada a processo e à prevenção de defeitos. O teste é uma forma de controle da qualidade, orientado ao produto.',
    [['QA foca em processo e prevenção; o teste é atividade de QC voltada ao produto', 'Distinção do syllabus.'],
      ['QA e QC são sinônimos', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O teste é uma atividade de QA que previne defeitos no processo', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['QC trata só da gestão de pessoas', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Erro, defeito e falha', 'd', 'FL-1.2.3', 'K2',
    'O desenvolvedor, com pressa, digita o sinal errado numa condição, e o relatório sai incompleto. Qual é o defeito?',
    'O erro é a ação humana equivocada; o defeito é a imperfeição que ela deixa no código; a falha é o comportamento incorreto na execução. A pressa pode ser a causa-raiz.',
    [['A condição com o sinal errado no código-fonte', 'É a imperfeição deixada no artefato.'],
      ['O relatório incompleto exibido ao usuário', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['A pressa do desenvolvedor', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['A digitação em si', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Princípios', 'd', 'FL-1.3.1', 'K2',
    'Depois de muitas rodadas, a mesma suíte de regressão quase não acha defeitos novos. Qual ação se alinha ao princípio relacionado?',
    'Repetir os mesmos testes perde eficácia, e a suíte precisa ser revisada e renovada. Novas condições e dados reabrem a chance de achar defeitos.',
    [['Revisar a suíte e criar casos para condições ainda não exercitadas', 'Renova a capacidade de detecção.'],
      ['Repetir a suíte com mais frequência', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Concluir que o sistema não tem defeitos', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Remover os testes que passam', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
