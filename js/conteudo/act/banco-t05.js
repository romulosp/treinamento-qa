(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('act', 't05');

  b.unica('pontos', 'Decisões de liberação', 'f', 'AcT-5.2.2', 'K1', 'Qual item é uma decisão possível com base no relatório de resumo do teste?',
    'O sistema pode ser liberado como está, liberado com reservas ou rejeitado até a correção de defeitos críticos. Essas são as opções citadas.',
    [['Liberar com reservas', 'É uma opção.'], ['Descartar o projeto automaticamente', 'Não é uma opção citada.'], ['Ignorar os defeitos abertos', 'Não é uma opção.'], ['Transferir o defeito ao cliente', 'Não é uma opção.']])
  .unica('pontos', 'Quem avalia o impacto', 'f', 'AcT-5.2.1', 'K1', 'Quem avalia o impacto de negócio de um defeito na análise de defeitos?',
    'O analista de negócio, junto com quem testa, avalia o impacto nos processos de negócio. Isso permite definir a prioridade.',
    [['O analista de negócio, em colaboração com o testador', 'É o trabalho conjunto.'], ['Apenas o desenvolvedor', 'Não é só dele.'], ['Ninguém, a prioridade é aleatória', 'Há análise.'], ['Apenas a ferramenta', 'Não basta.']])
  .unica('oque', 'Linguagem dos relatórios', 'm', 'AcT-5.2.2', 'K2', 'Como as informações de progresso devem ser apresentadas aos stakeholders de negócio?',
    'Sem detalhes técnicos e na linguagem do público-alvo. Esses stakeholders conhecem o domínio, mas nem sempre os detalhes de implementação.',
    [['Sem detalhes técnicos, na linguagem do público', 'É o recomendado.'], ['Com logs e siglas técnicas', 'Não é adequado.'], ['Apenas em código-fonte', 'Não é adequado.'], ['Sem métricas', 'Métricas fazem parte.']])
  .unica('oque', 'Rastreabilidade', 'm', 'AcT-5.2.3', 'K2', 'Qual é a vantagem da rastreabilidade entre requisitos, histórias, critérios, testes e defeitos?',
    'Ela esclarece dependências e dá acesso simples a informações relacionadas. Com rastreabilidade bidirecional, é possível analisar a cobertura de forma sistemática.',
    [['Esclarece dependências e permite análise de cobertura', 'É a vantagem.'], ['Elimina a necessidade de revisão', 'Não elimina.'], ['Substitui os testes', 'Não substitui.'], ['Dispensa os critérios', 'Não dispensa.']])
  .unica('oque', 'Escopo das ferramentas', 'm', 'AcT-5.3.1', 'K1', 'De quais domínios vêm as ferramentas para atividades de teste de aceite?',
    'Elas vêm dos domínios da análise de negócio e do teste de software. Por isso há ferramentas de requisitos, processos, testes e defeitos.',
    [['Análise de negócio e teste de software', 'São os domínios.'], ['Somente hardware', 'Não são.'], ['Somente jogos', 'Não são.'], ['Somente contabilidade', 'Não são.']])
  .cenario('casos', 'Defeito com impacto', 'd', 'AcT-5.2.1', 'K3', 'Qual é a melhor forma de analisar o defeito?',
    'Negócio e teste devem explorar o caminho no modelo e as regras envolvidas para avaliar o impacto no negócio. Só então definem a prioridade.',
    'Um defeito mostra que o desconto de cliente fiel não é aplicado. O testador não sabe se isso pode atrasar a liberação.',
    [['Explorar o caminho do processo e as regras de negócio para medir o impacto', 'Análise conjunta.'], ['Fechar o defeito sem analisar', 'Perde risco.'], ['Esperar o cliente reclamar', 'Tarde demais.'], ['Prioridade crítica para tudo', 'Sem análise.']])
  .cenario('exemplos', 'Liberar com reservas', 'd', 'AcT-5.2.2', 'K3', 'Qual decisão se encaixa melhor?',
    'Liberar com reservas, comunicando os erros conhecidos e a solução alternativa ao suporte, é adequado. O defeito de baixo risco não justifica rejeitar a versão.',
    'Há um defeito conhecido, de baixo impacto e com solução alternativa clara, e o negócio quer lançar.',
    [['Liberar com reservas e informar o suporte', 'É a decisão adequada.'], ['Rejeitar a versão inteira', 'É exagero.'], ['Liberar sem comunicar ninguém', 'Perde transparência.'], ['Cancelar o produto', 'Não se justifica.']])
  .vf('pontos', 'Relatório com jargão', 'd', 'AcT-5.2.2', 'K2', 'Verdadeiro ou falso: relatórios para gerentes de negócio devem trazer os detalhes técnicos de implementação.',
    'Esses públicos conhecem o domínio, mas nem sempre os detalhes de implementação. O relatório deve usar a linguagem do público e evitar detalhes técnicos.',
    false, 'Seria verdade se o público fosse técnico, mas os stakeholders de negócio precisam de linguagem de negócio.', 'O syllabus afirma que a apresentação deve ser sem detalhes técnicos.')
  .multi('pontos', 'Controle de qualidade', 'd', 'AcT-5.2.3', 'K2', 'Quais atividades de controle de qualidade são citadas para o teste de aceite?',
    'Revisão dos critérios, revisão dos casos de teste, rastreabilidade e revisão dos relatórios. Elas reduzem o risco de defeitos que escapam para produção.',
    [['Revisão dos critérios de aceite', 'É citada.'], ['Revisão dos casos de teste de aceite', 'É citada.'], ['Análise de cobertura com base na rastreabilidade', 'É citada.']],
    [['Apagar os defeitos antigos', 'Não é citada.'], ['Evitar qualquer revisão', 'Contraria o controle.']])
  .multi('pontos', 'Habilidades de colaboração', 'd', 'AcT-5.1.1', 'K3', 'Quais objetivos o time deve buscar com as técnicas de colaboração?',
    'Conhecer-se, comunicar-se com abertura e visualizar objetivos comuns estão entre eles. Também se busca resolver problemas com humor e negociação.',
    [['Conhecer e entender uns aos outros', 'Mantém a coesão.'], ['Comunicar-se abertamente em ambiente de confiança', 'Revela dúvidas.'], ['Visualizar objetivos comuns', 'Alinha o time.']],
    [['Evitar falar de preocupações', 'Contraria a abertura.'], ['Trabalhar de forma isolada', 'Contraria a colaboração.']])
  .ordenar('veja', 'Fluxo de um defeito', 'd', 'AcT-5.2.1', 'K2', 'Ordene o tratamento de um defeito no aceite.',
    'Quem testa relata a diferença entre o resultado real e o esperado, depois se analisa o impacto no negócio, define-se a prioridade e documenta-se a decisão. O fluxo é colaborativo.',
    [['Relatar a diferença entre o resultado real e o esperado', 'Testador.'], ['Analisar o impacto nos processos de negócio', 'Negócio e teste.'], ['Definir a prioridade do defeito', 'Baixa, média, alta ou crítica.'], ['Documentar a decisão no relatório de defeito', 'Registro final.']])
  .associar('pontos', 'Tipos de ferramenta', 'd', 'AcT-5.3.1', 'K1', 'Associe cada ferramenta ao uso no teste de aceite.',
    'A gestão de requisitos descreve critérios e dá rastreabilidade, a de defeitos gerencia o ciclo de vida de incidentes, e a baseada em modelo gera casos de modelos de processo. Cada tipo atende a uma necessidade.',
    [['Gestão de requisitos', 'Descrever critérios e rastrear testes', 'Rastreabilidade.'], ['Gestão de defeitos', 'Gerenciar o ciclo de vida dos incidentes', 'Defeitos.'], ['Teste baseado em modelo', 'Gerar casos de modelos de processos de negócio', 'Derivação.']], ['Compilar o código'])
  .lacunas('quando', 'Prioridades e decisões', 'd', 'AcT-5.2.2', 'K2', 'Complete a frase.',
    'A prioridade do defeito é definida conforme o impacto no negócio. O relatório de resumo indica se os critérios de qualidade foram atingidos.',
    'O relatório de {1} indica se as metas de {2} foram atingidas.',
    [['resumo', 'Resumo do teste.'], ['qualidade', 'Critérios de qualidade.']], ['resumo', 'qualidade', 'código', 'custo'])
  .numerica('casos', 'Defeitos corrigidos', 'd', 'AcT-5.2.2', 'K3', 'Foram abertos 40 defeitos e 30 já foram corrigidos e retestados. Quantos por cento ainda estão abertos?',
    'Dez dos 40 defeitos ainda estão abertos. Dez dividido por 40 resulta em 25%.',
    25, 0, '%', ['40 - 30 = 10.', '10 / 40 = 0,25 = 25%.'])
  .curta('pontos', 'Resultado de rejeição', 'd', 'AcT-5.2.2', 'K1', 'Que tipo de defeito, se existir, leva à rejeição do sistema até que seja corrigido e retestado?',
    'São os defeitos críticos. Enquanto eles existirem, o lançamento é adiado ou substituído por soluções alternativas.',
    ['crítico', 'críticos', 'critico', 'criticos'], 'São os defeitos críticos.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoActT05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
