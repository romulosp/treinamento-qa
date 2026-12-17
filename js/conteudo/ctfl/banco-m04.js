(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm04');

  b.unica('pontos', 'Teste de componente', 'f', 'FL-2.2.1', 'K2', 'Qual nível de teste se concentra em testar componentes isoladamente, normalmente com frameworks de teste de unidade?',
    'O teste de componente, também chamado de teste de unidade, isola cada parte. Costuma ser feito por desenvolvedores em seus ambientes.',
    [['Teste de componente', 'É o nível do teste isolado de unidades.'], ['Teste de sistema', 'Foca o comportamento do sistema inteiro.'],
      ['Teste de aceite', 'Valida a prontidão para implantação.'], ['Teste de integração de sistemas', 'Foca interfaces externas.']])
  .unica('pontos', 'Confirmação', 'f', 'FL-2.2.3', 'K2', 'O que o teste de confirmação verifica?',
    'O teste de confirmação verifica se o defeito original foi corrigido. A verificação de efeitos colaterais é função do teste de regressão.',
    [['Se o defeito original foi corrigido com sucesso', 'É a definição de confirmação.'], ['Se a correção quebrou outras partes do sistema', 'Isso é regressão.'],
      ['Se o requisito foi bem escrito', 'Isso é revisão.'], ['Se o código segue o padrão de estilo', 'Isso é análise estática.']])
  .unica('pontos', 'Tipos de teste', 'm', 'FL-2.2.2', 'K2', 'Qual afirmação descreve corretamente o teste não funcional?',
    'O teste não funcional avalia quão bem o sistema se comporta, verificando características como performance, usabilidade e segurança. Ele pode ocorrer em qualquer nível.',
    [['Avalia atributos de qualidade como performance, usabilidade e segurança', 'São características da ISO 25010.'], ['Avalia somente as funções que o sistema deve executar', 'Isso é teste funcional.'],
      ['Só pode ser feito depois do aceite', 'Pode começar cedo.'], ['Só se aplica ao nível de componente', 'Aplica-se a todos os níveis.']])
  .unica('pontos', 'Níveis de teste', 'm', 'FL-2.2.1', 'K2', 'Qual nível concentra-se no teste das interfaces e interações entre componentes?',
    'A integração de componentes verifica as interfaces e interações entre as partes. Ela depende da estratégia de integração, como bottom-up, top-down ou big-bang.',
    [['Integração de componentes', 'É o foco desse nível.'], ['Componente', 'Testa partes isoladas.'], ['Aceite', 'Valida a necessidade do usuário.'], ['Sistema', 'Foca o sistema como um todo.']])
  .unica('oque', 'Manutenção', 'm', 'FL-2.3.1', 'K2', 'Qual destes eventos aciona o teste de manutenção?',
    'O teste de manutenção é acionado por modificações, migração ou atualização do ambiente e aposentadoria do sistema. Todos ocorrem em sistemas já em produção.',
    [['Migração do sistema para outra plataforma', 'É um acionador listado.'], ['A escrita do primeiro requisito do projeto', 'Ainda não há sistema em produção.'],
      ['A escolha do nome do produto', 'Não envolve alteração do sistema.'], ['A assinatura do contrato', 'Não é um acionador técnico.']])
  .cenario('casos', 'Nível ou tipo', 'd', 'FL-2.2.1', 'K2', 'Qual nível de teste está sendo executado?',
    'Testar a conversa do sistema com uma operadora de cartão externa em um ambiente semelhante ao de produção é teste de integração de sistemas. O foco é a interface com outro sistema.',
    'A loja virtual testa a comunicação com a operadora de cartão de crédito, um serviço externo, em um ambiente parecido com o de produção.',
    [['Integração de sistemas', 'Interfaces com serviços externos.'], ['Componente', 'Não é um teste isolado.'], ['Aceite do usuário', 'Não é o aceite.'], ['Integração de componentes', 'Seria entre partes do mesmo sistema.']])
  .cenario('caso', 'Escopo da manutenção', 'd', 'FL-2.3.1', 'K2', 'Qual fator indica que a equipe deve ampliar o escopo da regressão?',
    'O escopo do teste de manutenção depende do risco da mudança, do tamanho do sistema e do tamanho da mudança. Mudanças grandes em sistemas críticos exigem mais testes.',
    'A empresa vai trocar o motor de cálculo de impostos de um grande sistema financeiro, usado por milhares de clientes.',
    [['O alto risco e o tamanho da mudança em um sistema grande', 'Esses fatores definem o escopo.'], ['O tamanho da equipe de testes', 'Não define o escopo da regressão.'],
      ['O nome do fornecedor do ambiente', 'Não é fator.'], ['A cor da interface', 'Não é relevante.']])
  .vf('pontos', 'Tipos em todos os níveis', 'd', 'FL-2.2.2', 'K2', 'Verdadeiro ou falso: os testes funcional, não funcional, caixa-preta e caixa-branca podem ser aplicados em todos os níveis de teste.',
    'Os quatro tipos podem ser aplicados a todos os níveis, embora o foco mude em cada um. Diferentes técnicas derivam testes para todos eles.',
    true, 'Cada tipo é um agrupamento de atividades que atravessa os níveis.', 'Seria falso se cada tipo ficasse preso a um nível, mas o syllabus diz o contrário.')
  .multi('pontos', 'Formas de aceite', 'd', 'FL-2.2.1', 'K2', 'Quais são formas de teste de aceite?',
    'As principais formas são UAT, aceite operacional, aceite contratual e normativo, teste alfa e teste beta. Teste de componente é um nível distinto.',
    [['Teste de aceite do usuário (UAT)', 'Feito pelos usuários previstos.'], ['Teste de aceite operacional', 'Verifica prontidão de operação.'], ['Teste beta', 'Usuários reais testam em seus ambientes.']],
    [['Teste de componente', 'Outro nível.'], ['Teste de integração de componentes', 'Outro nível.']])
  .multi('aprofundamento', 'Manutenção', 'd', 'FL-2.3.1', 'K2', 'Quais situações exigem testes de manutenção?',
    'Modificações, atualizações de ambiente e aposentadoria acionam o teste de manutenção. A modificação pode ser planejada ou um hot fix.',
    [['Aprimoramento planejado em uma versão', 'É uma modificação.'], ['Migração do sistema para outra plataforma', 'Exige testar o novo ambiente e a conversão de dados.'],
      ['Aposentadoria com arquivamento de dados', 'Pode exigir testes de arquivamento e restauração.']],
    [['Criação do primeiro protótipo', 'Ainda não há sistema em produção.'], ['Início do planejamento do projeto', 'Antes de existir o sistema.']])
  .ordenar('pontos', 'Níveis de teste', 'd', 'FL-2.2.1', 'K2', 'Ordene os níveis de teste do mais focado em partes isoladas ao mais próximo da entrega.',
    'Os níveis crescem em abrangência: do componente isolado até a validação do aceite. A integração de sistemas fica entre o sistema e o aceite.',
    [['Teste de componente', 'Parte isolada.'], ['Teste de integração de componentes', 'Interfaces entre partes.'], ['Teste de sistema', 'Sistema como um todo.'],
      ['Teste de integração de sistemas', 'Interfaces externas.'], ['Teste de aceite', 'Validação final.']])
  .associar('pontos', 'Confirmação e regressão', 'd', 'FL-2.2.3', 'K2', 'Associe cada situação ao teste correspondente.',
    'Confirmação e regressão têm focos opostos: o defeito corrigido e os possíveis efeitos colaterais. Teste de manutenção é o guarda-chuva para sistemas em produção.',
    [['Executar o caso que falhou para ver se o defeito foi embora', 'Teste de confirmação', 'Foca o defeito original.'],
      ['Rodar a suíte de preços para ver se a correção quebrou algo', 'Teste de regressão', 'Foca efeitos colaterais.'],
      ['Testar uma correção urgente em um sistema em produção', 'Teste de manutenção', 'Aplica-se a mudanças em sistemas em produção.']], ['Teste de componente'])
  .lacunas('pontos', 'Tipos', 'd', 'FL-2.2.2', 'K2', 'Complete a frase sobre tipos de teste.',
    'O teste funcional avalia o que o sistema faz, e o teste não funcional avalia quão bem ele se comporta. A ISO 25010 lista as características de qualidade.',
    'O teste {1} avalia o que o sistema faz, enquanto o teste {2} avalia quão bem ele se comporta.',
    [['funcional', 'Verifica as funções.'], ['não funcional', 'Verifica as características de qualidade.']], ['funcional', 'não funcional', 'estático', 'exaustivo'])
  .numerica('pontos', 'Regressão guiada por impacto', 'd', 'FL-2.2.3', 'K2', 'A suíte de regressão tem 240 casos. A análise de impacto indica que 30% deles cobrem as áreas afetadas pela mudança. Quantos casos devem ser executados primeiro?',
    'Trinta por cento de 240 é 72. A análise de impacto ajuda a priorizar a regressão quando o tempo é curto.',
    72, 0, 'casos', ['240 x 0,30 = 72.'])
  .curta('pontos', 'Tipo de teste', 'd', 'FL-2.2.2', 'K1', 'Como se chama o tipo de teste baseado na estrutura interna do sistema, como código e fluxos de dados? Responda com duas palavras.',
    'O teste caixa-branca deriva testes da implementação e da estrutura interna. Seu objetivo é cobrir essa estrutura até um nível aceitável.',
    ['caixa-branca', 'caixa branca'], 'Caixa-branca é baseado na estrutura; caixa-preta é baseado na especificação.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
