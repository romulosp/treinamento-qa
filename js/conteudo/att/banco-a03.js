(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('att', 'a03');

  b.unica('pontos', 'Duração da sessão', 'f', 'ATT-2.2.2', 'K2', 'Qual duração típica uma carta de teste deve comportar?',
    'A carta não deve ser pequena nem grande demais: deve caber em uma sessão de 60 a 120 minutos. Isso mantém a exploração focada.',
    [['De 60 a 120 minutos', 'É a faixa citada.'], ['Cerca de 5 minutos', 'É curto demais.'], ['Uma semana inteira', 'É longo demais.'], ['Sem limite de tempo', 'Perde o foco.']])
  .unica('pontos', 'Débito técnico', 'f', 'ATT-2.3.2', 'K2', 'O que é débito técnico?',
    'É o esforço extra necessário no futuro por causa de uma solução inferior escolhida agora por ser mais fácil. Costuma ser incorrido por concessões e pelo acúmulo de pequenas mudanças.',
    [['Esforço extra futuro causado por soluções inferiores adotadas agora', 'É a definição.'], ['Uma dívida financeira da empresa', 'Não é financeiro.'], ['Um tipo de teste de carga', 'Não é teste.'], ['Um relatório de defeitos', 'Não é relatório.']])
  .unica('oque', 'Objetivo da refatoração', 'm', 'ATT-2.3.1', 'K2', 'Qual é o efeito esperado da refatoração sobre o comportamento observável?',
    'A refatoração limpa e simplifica o código e os testes sem alterar o comportamento. Os testes devem continuar passando.',
    [['Nenhuma mudança no comportamento observável', 'É o propósito.'], ['Mudança nas funcionalidades entregues', 'Isso seria evolução.'], ['Remoção dos testes de regressão', 'Não é o objetivo.'], ['Aumento obrigatório da cobertura', 'Não é obrigatório.']])
  .unica('oque', 'Análise estática', 'm', 'ATT-2.3.2', 'K2', 'O que caracteriza a análise de código estática?',
    'É o exame sistemático do código por uma ferramenta, sem executá-lo. Seus resultados apontam problemas ou indicadores que pedem avaliação.',
    [['Exame do código por uma ferramenta, sem executá-lo', 'É a definição.'], ['Exame manual feito só pelo autor', 'Isso não é análise estática.'], ['Execução do sistema em produção', 'Não é estática.'], ['Teste de carga', 'Não é análise estática.']])
  .unica('oque', 'Participação em revisão', 'm', 'ATT-2.3.2', 'K2', 'Qual habilidade um testador precisa para participar de revisões de código?',
    'Precisa entender a linguagem de programação do código, mas não habilidades avançadas de codificação. Ele contribui com a perspectiva de teste.',
    [['Compreender a linguagem usada, sem precisar de habilidade avançada de codificação', 'É o que o syllabus afirma.'], ['Ser o autor do código', 'Não é necessário.'], ['Ser arquiteto sênior obrigatoriamente', 'Não é exigido.'], ['Nenhuma compreensão do código', 'É preciso entender a linguagem.']])
  .cenario('casos', 'Risco em sistema crítico', 'd', 'ATT-2.2.1', 'K4', 'Qual combinação a tabela de sistemas críticos recomenda?',
    'Em sistemas de missão ou segurança crítica, o risco alto tem automação e caixa-preta altamente recomendadas, com exploratório recomendado. A tabela é um exemplo adaptável.',
    'Uma equipe testa um sistema de segurança crítica e precisa definir a estratégia para uma funcionalidade de risco alto.',
    [['Automação e caixa-preta altamente recomendadas, com exploratório recomendado', 'Segue a primeira tabela.'], ['Somente teste exploratório, sem automação', 'Não é o exemplo da tabela.'], ['Nenhum teste, por já ter revisão', 'Não faz sentido em risco alto.'], ['Somente caixa-preta indiferente', 'Não corresponde.']])
  .cenario('exemplos', 'Escolha em sistema não crítico', 'd', 'ATT-2.2.1', 'K4', 'Qual abordagem a tabela destaca para o risco baixo nesse contexto?',
    'Em sistemas não críticos, o teste exploratório é altamente recomendado em todos os níveis, enquanto automação e caixa-preta não são usados no risco baixo. O custo-benefício é melhor assim.',
    'Uma equipe testa um aplicativo interno não crítico e precisa decidir como cobrir uma funcionalidade de risco baixo.',
    [['Teste exploratório altamente recomendado', 'É o destaque da tabela.'], ['Automação extensa de todos os fluxos', 'Aparece como não usar no risco baixo.'], ['Nenhum teste exploratório', 'Contraria a tabela.'], ['Somente revisão de contratos', 'Não é a abordagem.']])
  .vf('pontos', 'Refatoração e resultados', 'd', 'ATT-2.3.1', 'K2', 'Verdadeiro ou falso: a refatoração de testes deve alterar o resultado da execução dos testes.',
    'A refatoração não deve influenciar o resultado da execução. Se o resultado muda, deixou de ser refatoração.',
    false, 'Seria verdade se refatorar fosse mudar o comportamento, mas não é.', 'O syllabus diz que a refatoração não deve influenciar o resultado da execução do teste.')
  .multi('pontos', 'Itens ao criar cartas', 'd', 'ATT-2.2.2', 'K2', 'Quais perguntas devem ser consideradas ao analisar uma história para criar uma carta de teste?',
    'Devem-se considerar os usuários, a funcionalidade principal e as ações possíveis. A cor do logotipo da empresa não importa.',
    [['Quem são os usuários da história', 'Define o foco.'], ['Qual é a funcionalidade principal', 'Define o objeto da exploração.'], ['Quais ações o usuário pode executar', 'Aponta os caminhos a explorar.']],
    [['Qual é a cor do logotipo da empresa', 'Não é relevante.'], ['Quantos servidores a empresa possui', 'Não é relevante.']])
  .multi('pontos', 'Benefícios de revisão', 'd', 'ATT-2.3.2', 'K2', 'Quais são benefícios das revisões de código e da análise estática?',
    'Elas ajudam a identificar defeitos, gerenciar débito técnico e compartilhar conhecimento. Não garantem ausência de defeitos.',
    [['Identificar defeitos e gerenciar débito técnico', 'É o objetivo principal.'], ['Treinar e compartilhar conhecimento na equipe', 'Benefício adicional.'], ['Melhorar a legibilidade e a manutenção do código', 'Benefício adicional.']],
    [['Garantir que não existam defeitos', 'Não há garantia.'], ['Eliminar a necessidade de testes', 'Não eliminam.']])
  .ordenar('oque', 'Etapas da refatoração', 'd', 'ATT-2.3.1', 'K2', 'Ordene as etapas da refatoração de casos de teste.',
    'Identificam-se os testes, analisa-se o impacto, refatora-se, executa-se de novo e avalia-se. A avaliação encerra o processo quando o limite de qualidade é atendido.',
    [['Identificação', 'Achar os testes que pedem refatoração.'], ['Análise', 'Avaliar o impacto na suíte de regressão.'], ['Refatoração', 'Mudar a estrutura interna dos testes.'], ['Execução', 'Reexecutar e verificar resultados.'], ['Avaliação', 'Encerrar quando o limite de qualidade for atendido.']])
  .associar('pontos', 'Nível de recomendação', 'd', 'ATT-2.2.1', 'K2', 'Associe cada situação ao seu tratamento na tabela de combinação do syllabus (sistema de segurança crítica).',
    'A tabela mostra que o rigor cresce com o risco, com mais recomendações de automação e caixa-preta no risco alto. O exploratório é recomendado em toda a faixa e destacado no risco baixo.',
    [['Risco alto', 'Automatizados e caixa-preta altamente recomendados', 'Maior rigor.'], ['Risco médio', 'Todos os três recomendados', 'Equilíbrio.'], ['Risco baixo', 'Exploratórios altamente recomendados', 'Menos automação.']], ['Nenhum teste'])
  .lacunas('quando', 'Revisão e análise', 'd', 'ATT-2.3.2', 'K1', 'Complete a frase.',
    'A revisão de código é feita por pessoas, e a análise estática é feita por uma ferramenta. As duas ajudam a controlar o débito técnico.',
    'A revisão de código é feita por {1}, e a análise de código estática é feita por uma {2}.',
    [['pessoas', 'Duas ou mais, incluindo o autor.'], ['ferramenta', 'Examina o código sem executar.']], ['pessoas', 'ferramenta', 'máquina virtual', 'prova'])
  .numerica('casos', 'Duração das sessões', 'd', 'ATT-2.2.2', 'K3', 'Uma equipe planeja 6 sessões exploratórias de 90 minutos cada. Quantas horas de teste exploratório serão gastas?',
    'Multiplicando 6 sessões por 90 minutos obtemos 540 minutos. Dividindo por 60 chegamos a 9 horas.',
    9, 0, 'horas', ['6 x 90 = 540 minutos.', '540 / 60 = 9 horas.'])
  .curta('oque', 'Reunião final da sessão', 'd', 'ATT-2.2.2', 'K1', 'Como se chama a reunião em que as informações de uma sessão exploratória são coletadas e resumidas, mostrando progresso, cobertura e eficiência?',
    'É a reunião de balanço, também chamada de debriefing. Nela as descobertas da sessão são agregadas para gerar um resumo.',
    ['reunião de balanço', 'reuniao de balanco', 'balanço', 'debriefing'], 'É a reunião de balanço.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoAttA03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
