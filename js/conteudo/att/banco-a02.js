(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('att', 'a02');

  b.unica('pontos', 'Ciclo do TDD', 'f', 'ATT-2.1.1', 'K2', 'No ciclo vermelho, verde, refatorar do TDD, o que acontece na etapa vermelha?',
    'Na etapa vermelha escreve-se um teste que falha e descreve uma expectativa ainda não implementada. Só depois se escreve o código para passar.',
    [['Escreve-se um teste que falha, descrevendo uma expectativa não implementada', 'É a etapa vermelha.'], ['Escreve-se o código de produção completo', 'Isso viria depois.'], ['Refatora-se o design', 'Essa é a terceira etapa.'], ['Publica-se a versão', 'Não faz parte do ciclo.']])
  .unica('pontos', 'Estrutura Given-When-Then', 'f', 'ATT-2.1.2', 'K2', 'No BDD, qual seção descreve os resultados esperados do comportamento?',
    'A seção Then, ou Então, descreve os resultados esperados. Given descreve o estado inicial e When descreve a ação.',
    [['Then (Então)', 'Descreve os resultados esperados.'], ['Given (Dado)', 'Descreve as pré-condições.'], ['When (Quando)', 'Descreve a ação que dispara o comportamento.'], ['Refactor', 'Não é seção de cenário.']])
  .unica('oque', 'Característica de unidade', 'm', 'ATT-2.1.1', 'K2', 'O que significa dizer que um teste de unidade deve ser atômico?',
    'Atômico significa testar apenas a funcionalidade relacionada a ele. Assim a falha aponta claramente a causa.',
    [['Testa apenas a funcionalidade a que se refere', 'É o significado de atômico.'], ['Roda sempre no mesmo horário', 'Isso não é atômico.'], ['Depende de outros testes', 'É o oposto de isolado.'], ['Usa dados aleatórios', 'Isso prejudica o determinismo.']])
  .unica('oque', 'Padrão de três passos', 'm', 'ATT-2.1.1', 'K2', 'Quais são os três passos típicos de um teste de unidade?',
    'O padrão é organizar (preparar o ambiente), atuar (executar a operação) e afirmar (verificar o resultado). Ele estrutura qualquer teste de unidade.',
    [['Organizar, atuar e afirmar', 'É o padrão citado.'], ['Planejar, comprar e instalar', 'Não é o padrão.'], ['Ler, escrever e apagar', 'Não é o padrão.'], ['Compilar, publicar e vender', 'Não é o padrão.']])
  .unica('oque', 'Foco do ATDD', 'm', 'ATT-2.1.3', 'K2', 'Qual é uma característica do ATDD?',
    'O ATDD separa a intenção do teste, legível por todos, da sua implementação automatizada. Isso permite que pessoas de negócio participem.',
    [['Separa a intenção do teste, legível, da sua implementação', 'É a característica central.'], ['Exclui o cliente da discussão', 'O cliente participa.'], ['Dispensa exemplos', 'Os exemplos são centrais.'], ['Só vale para testes de unidade', 'Foca testes de aceite.']])
  .cenario('casos', 'Teste instável', 'd', 'ATT-2.1.1', 'K3', 'Qual característica de teste de unidade está sendo violada?',
    'Um teste que passa ou falha nas mesmas condições sem mudar o código não é determinístico. A solução é isolar o que causa a variação.',
    'Um teste de unidade passa de manhã e falha à tarde, sem nenhuma mudança no código, porque depende da hora atual do sistema.',
    [['Ser determinístico', 'Deve produzir o mesmo resultado nas mesmas condições.'], ['Ser atômico', 'O problema não é o escopo.'], ['Ser documentado', 'Não é a característica violada.'], ['Ser legível', 'Não é a característica violada.']])
  .cenario('exemplos', 'Cenário BDD ruim', 'd', 'ATT-2.1.2', 'K3', 'Qual melhoria alinha o passo às diretrizes do syllabus?',
    'Os passos When devem descrever ações semânticas e não técnicas, a menos que o botão seja o foco do teste. A ação semântica sobrevive a mudanças de interface.',
    'Um cenário diz: Quando o usuário clica no botão azul no canto direito. A equipe quer um cenário mais estável.',
    [['Trocar por uma ação semântica, como "o usuário confirma o pedido"', 'Descreve a intenção do usuário.'], ['Acrescentar a cor e a posição de todos os botões', 'Aumenta a fragilidade.'], ['Remover a seção When', 'O cenário perde sentido.'], ['Escrever em primeira pessoa', 'As diretrizes pedem terceira pessoa.']])
  .vf('pontos', 'Passos Then', 'd', 'ATT-2.1.2', 'K2', 'Verdadeiro ou falso: os passos Then devem descrever estados genéricos de sucesso ou erro, como "o sistema funciona".',
    'Os passos Then devem descrever observações ou estados específicos. Um resultado genérico não permite verificar nada de concreto.',
    false, 'Seria verdade se bastasse dizer que funcionou, mas isso não é verificável.', 'O syllabus diz que Then não deve especificar estados genéricos de sucesso ou erro.')
  .multi('pontos', 'Características do teste de unidade', 'd', 'ATT-2.1.1', 'K2', 'Quais características um bom teste de unidade deve ter?',
    'Deve ser determinístico, isolado e rápido. Depender de outros testes e de serviços externos dificulta o isolamento.',
    [['Determinístico', 'Mesma condição, mesmo resultado.'], ['Isolado', 'Não depende de outros testes.'], ['Rápido', 'Dá feedback imediato.']],
    [['Depender da ordem de execução dos outros testes', 'Contraria o isolamento.'], ['Ser lento, para ser minucioso', 'Contraria a rapidez.']])
  .multi('pontos', 'Diretrizes de cenários', 'd', 'ATT-2.1.2', 'K2', 'Quais itens fazem parte das diretrizes para formular cenários BDD?',
    'Os cenários devem descrever um comportamento específico do ponto de vista de um usuário e ser isolados e atômicos. Devem usar a terceira pessoa.',
    [['Descrever um comportamento específico do ponto de vista de um usuário', 'Primeira diretriz.'], ['Ser isolados e atômicos', 'Podem rodar em qualquer ordem.'], ['Usar a terceira pessoa nos passos', 'Diretriz de redação.']],
    [['Depender de um cenário anterior', 'Contraria o isolamento.'], ['Usar linguagem restrita a programadores', 'Devem ser compreensíveis por todos.']])
  .ordenar('oque', 'Ciclo do TDD', 'd', 'ATT-2.1.1', 'K2', 'Ordene as etapas do ciclo do TDD.',
    'O teste vem primeiro e deve falhar, depois o código mínimo o faz passar, e só então se refatora. Esse ritmo curto é a base do TDD.',
    [['Escrever um teste que falha', 'Vermelho.'], ['Escrever o código mínimo para passar', 'Verde.'], ['Refatorar mantendo os testes passando', 'Refatoração.']])
  .associar('pontos', 'Abordagem e foco', 'd', 'ATT-2.1.3', 'K2', 'Associe cada abordagem ao seu foco principal.',
    'O TDD foca o desenvolvedor, o BDD usa a sintaxe Given, When, Then e o ATDD foca a colaboração em exemplos de aceite. Reconhecer essas diferenças evita trocar as siglas.',
    [['TDD', 'Focado no desenvolvedor, com testes de unidade primeiro', 'Ciclo vermelho, verde, refatorar.'], ['BDD', 'Cenários executáveis em linguagem compartilhada', 'Given, When, Then.'], ['ATDD', 'Exemplos de aceite descobertos em colaboração', 'Separa intenção e implementação.']], ['Teste de carga'])
  .lacunas('quando', 'Acrônimo FIRST', 'd', 'ATT-2.1.1', 'K1', 'Complete a frase.',
    'No acrônimo FIRST, F é de rápido e I é de isolado. Os outros termos são reproduzível, autovalidado e completo.',
    'No FIRST, o F significa {1} e o I significa {2}.',
    [['rápido', 'Fast.'], ['isolado', 'Isolated.']], ['rápido', 'isolado', 'frágil', 'inicial'])
  .numerica('casos', 'Cenários a partir de critérios', 'd', 'ATT-2.1.2', 'K3', 'Uma história tem 5 critérios de aceite, e 2 deles exigem 3 cenários cada, enquanto os outros 3 exigem 1 cenário cada. Quantos cenários BDD serão escritos?',
    'Os dois critérios maiores geram 2 vezes 3, ou 6 cenários. Os três restantes geram 3 cenários, e o total é 9.',
    9, 0, 'cenários', ['2 x 3 = 6.', '6 + 3 x 1 = 9.'])
  .curta('oque', 'Sigla de aceite', 'd', 'ATT-2.1.3', 'K1', 'Qual sigla designa o desenvolvimento orientado por testes de aceite?',
    'A sigla é ATDD, de Acceptance Test Driven Development. Ela nomeia a prática de guiar o desenvolvimento por exemplos de aceite.',
    ['ATDD', 'atdd'], 'É o ATDD.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoAttA02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
