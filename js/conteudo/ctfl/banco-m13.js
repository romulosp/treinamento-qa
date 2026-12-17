(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm13');

  b.unica('oque', 'Nível de risco', 'f', 'FL-5.2.1', 'K1', 'Quais dois fatores determinam o nível de um risco?',
    'O nível de risco combina a probabilidade de ocorrência e o impacto das consequências. Quanto maior o nível, mais importante é tratar o risco.',
    [['Probabilidade e impacto', 'São os dois fatores.'], ['Custo e prazo', 'Não definem o nível.'], ['Autor e revisor', 'Não são fatores.'], ['Esforço e cobertura', 'Não são fatores.']])
  .unica('oque', 'Tipo de risco', 'f', 'FL-5.2.2', 'K2', 'Falha de um fornecedor terceirizado em entregar um componente é um risco de qual tipo?',
    'Problemas com fornecedores são riscos de projeto, pois afetam o gerenciamento e o cronograma. Riscos de produto se ligam às características de qualidade.',
    [['Risco de projeto', 'Afeta cronograma e escopo.'], ['Risco de produto', 'Seria uma falha de qualidade do produto.'], ['Risco residual', 'Não é o tipo.'], ['Risco aceito', 'É uma resposta ao risco.']])
  .unica('pontos', 'Abordagem quantitativa', 'm', 'FL-5.2.1', 'K1', 'Como o nível de risco é calculado na abordagem quantitativa?',
    'Na abordagem quantitativa, o nível é a multiplicação da probabilidade pelo impacto. Na qualitativa, usa-se uma matriz de risco.',
    [['Probabilidade multiplicada pelo impacto', 'É a fórmula quantitativa.'], ['Probabilidade somada ao impacto', 'Não é a fórmula.'], ['Apenas pelo impacto', 'Ignora a probabilidade.'], ['Por votação sem números', 'Isso não é quantitativo.']])
  .unica('pontos', 'Risco de produto', 'm', 'FL-5.2.2', 'K2', 'Qual item é um exemplo de risco de produto?',
    'Cálculo incorreto está ligado à qualidade do produto. Estimativas imprecisas e falta de pessoal são riscos de projeto.',
    [['Cálculo incorreto de uma fatura', 'Afeta a qualidade do produto.'], ['Estimativas de prazo imprecisas', 'Risco de projeto.'], ['Falta de pessoal na equipe', 'Risco de projeto.'], ['Falência do fornecedor', 'Risco de projeto.']])
  .unica('pontos', 'Controle de risco', 'm', 'FL-5.2.4', 'K2', 'O que compõe o controle de riscos do produto?',
    'O controle consiste na mitigação e no monitoramento dos riscos. A análise (identificação e avaliação) vem antes.',
    [['Mitigação e monitoramento', 'São as duas partes.'], ['Identificação e avaliação', 'Compõem a análise.'], ['Planejamento e execução', 'Não são as partes.'], ['Aceite e rejeição', 'Não são as partes.']])
  .cenario('exemplos', 'Classificação', 'd', 'FL-5.2.2', 'K2', 'Que tipo de risco é esse e como ele aparece?',
    'Perda de dados em transferências afeta a qualidade e a função do produto, sendo risco de produto. Pode causar perda de receita e de confiança.',
    'Um banco identificou que um defeito poderia perder transferências de dinheiro, causando perda de receita e de confiança dos clientes.',
    [['Risco de produto, com perda de receita e de reputação como consequências', 'Ligado à qualidade do produto.'], ['Risco de projeto, por afetar o orçamento', 'O foco é o produto.'], ['Não é risco, apenas um defeito comum', 'Há probabilidade e impacto.'], ['Risco de fornecedor', 'Não há fornecedor no cenário.']])
  .cenario('caso', 'Influência da análise', 'd', 'FL-5.2.3', 'K2', 'Como a análise deve influenciar o teste dessa área?',
    'Riscos altos pedem testes mais rigorosos, com mais cobertura, testadores experientes e mais independência. Assim o risco residual diminui.',
    'A análise de risco classificou o módulo de pagamentos com alta probabilidade de defeitos e alto impacto financeiro.',
    [['Com mais rigor: mais cobertura, testadores experientes e independência', 'É o efeito esperado.'], ['Com menos testes, para economizar', 'O contrário.'], ['Sem mudança, pois todos os módulos recebem o mesmo teste', 'A análise serve para diferenciar.'], ['Adiando o teste para depois da liberação', 'Aumenta o risco.']])
  .vf('aprofundamento', 'Probabilidade', 'd', 'FL-5.2.1', 'K1', 'Verdadeiro ou falso: a probabilidade de um risco é um valor maior que zero e menor que um.',
    'Se fosse zero, não seria risco; se fosse um, seria certeza. Por isso a probabilidade fica estritamente entre os dois valores.',
    true, 'Risco pressupõe incerteza.', 'Seria falso se o risco pudesse ter probabilidade zero ou um.')
  .multi('pontos', 'Uso da análise', 'd', 'FL-5.2.3', 'K2', 'Para que os resultados da análise de risco do produto são usados?',
    'Eles definem escopo, níveis e tipos de teste, técnicas, cobertura, esforço e prioridade dos testes. Também indicam se outras atividades reduzem o risco.',
    [['Determinar o escopo dos testes', 'Uso listado.'], ['Escolher técnicas de teste e a cobertura', 'Uso listado.'], ['Priorizar os testes para achar defeitos críticos mais cedo', 'Uso listado.']],
    [['Substituir o plano de teste', 'Alimenta o plano.'], ['Eliminar a necessidade de monitorar', 'O monitoramento continua.']])
  .multi('aprofundamento', 'Respostas ao risco', 'd', 'FL-5.2.4', 'K2', 'Quais são respostas possíveis a um risco analisado?',
    'As respostas incluem mitigar por testes, aceitar, transferir e ter um plano de contingência. Esconder o risco dos stakeholders não é resposta.',
    [['Mitigar o risco por meio de testes', 'Reduz o nível.'], ['Aceitar o risco', 'Consciente.'], ['Transferir o risco', 'Para outra parte.']],
    [['Esconder o risco dos stakeholders', 'Não é resposta legítima.'], ['Ignorar sem avaliar', 'Não é resposta.']])
  .ordenar('pontos', 'Gerenciamento de risco', 'd', 'FL-5.2.4', 'K2', 'Ordene as atividades do gerenciamento de riscos do produto.',
    'Primeiro identificam-se e avaliam-se os riscos, o que forma a análise. Depois, no controle, mitigam-se e monitoram-se.',
    [['Identificar os riscos', 'Gera a lista.'], ['Avaliar os riscos (probabilidade, impacto e nível)', 'Prioriza.'], ['Mitigar os riscos', 'Executa ações.'], ['Monitorar os riscos', 'Verifica eficácia e novos riscos.']])
  .associar('pontos', 'Projeto ou produto', 'd', 'FL-5.2.2', 'K2', 'Associe cada situação ao tipo de risco.',
    'Riscos de projeto ligam-se a pessoas, prazos, tecnologia de apoio e fornecedores. Riscos de produto ligam-se ao comportamento e à qualidade do software.',
    [['Falta de habilidade da equipe', 'Risco de projeto', 'Problema de pessoal.'], ['Fornecedor que não entrega', 'Risco de projeto', 'Problema com fornecedores.'],
      ['Cálculo de imposto errado', 'Risco de produto', 'Defeito funcional.'], ['Vulnerabilidade de segurança', 'Risco de produto', 'Característica de qualidade.']], ['Risco de contrato jurídico'])
  .lacunas('pontos', 'Nível de risco', 'd', 'FL-5.2.1', 'K1', 'Complete a frase.',
    'O nível de risco é medido por dois fatores. Quanto maior ele for, mais importante é tratar o risco.',
    'O nível de risco depende da {1} de ocorrência e do {2} que ela causa.',
    [['probabilidade', 'Chance de ocorrer.'], ['impacto', 'Consequências do evento.']], ['probabilidade', 'impacto', 'custo', 'prazo'])
  .numerica('casos', 'Risco quantitativo', 'd', 'FL-5.2.1', 'K1', 'Um risco tem probabilidade 0,2 de ocorrer e causaria um dano de R$ 50 mil. Qual é o nível de risco, em mil reais, na abordagem quantitativa?',
    'Multiplicando probabilidade por impacto, 0,2 vezes 50 dá 10. O nível é de 10 mil reais.',
    10, 0, 'mil reais', ['0,2 x 50 = 10.'])
  .curta('pontos', 'Abordagem', 'd', 'FL-5.2.3', 'K1', 'Como se chama a abordagem em que as atividades de teste são selecionadas e priorizadas com base na análise e no controle de riscos?',
    'Essa é a abordagem de teste baseado em riscos. Ela usa a análise de risco para concentrar o esforço onde ele mais reduz o risco.',
    ['teste baseado em riscos', 'teste baseado em risco', 'baseado em risco', 'baseado em riscos'], 'É o teste baseado em riscos.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM13 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
