(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm08');

  b.unica('oque', 'Estrutura da tabela', 'f', 'FL-4.2.3', 'K3', 'Em uma tabela de decisão, o que representa cada coluna?',
    'Cada coluna é uma regra de decisão, ou seja, uma combinação única de condições com as ações associadas. As condições e ações ficam nas linhas.',
    [['Uma regra, com uma combinação de condições e suas ações', 'É a definição de coluna.'], ['Uma condição isolada', 'As condições ficam nas linhas.'],
      ['Um defeito encontrado', 'Defeitos não entram na tabela.'], ['Um estado do sistema', 'Estados são de outra técnica.']])
  .unica('oque', 'Rótulo de transição', 'f', 'FL-4.2.4', 'K3', 'Qual é a sintaxe comum de rótulo de uma transição em um diagrama de estados?',
    'A forma usual é evento, condição de proteção entre colchetes e ação após a barra. Condição e ação podem ser omitidas.',
    [['evento [condição de proteção] / ação', 'É a sintaxe do syllabus.'], ['ação / evento / estado', 'Ordem incorreta.'], ['estado: ação', 'Não descreve a transição.'], ['condição, evento, resultado', 'Não é o padrão.']])
  .unica('pontos', 'Notação', 'm', 'FL-4.2.3', 'K3', 'O que significa o traço "-" em uma condição da tabela de decisão?',
    'O traço indica que o valor da condição é irrelevante para o resultado. Quem quer dizer "inviável" usa N/A.',
    [['O valor da condição é irrelevante para o resultado', 'É a notação do syllabus.'], ['A condição é falsa', 'Falso é F.'], ['A condição é inviável', 'Inviável é N/A.'], ['A ação deve ocorrer', 'Ação que ocorre é marcada com X.']])
  .unica('pontos', 'Tabela de estados', 'm', 'FL-4.2.4', 'K3', 'O que a tabela de estados mostra explicitamente que o diagrama não mostra?',
    'Nas linhas da tabela ficam os estados e nas colunas os eventos. Células vazias representam as transições inválidas.',
    [['As transições inválidas, em células vazias', 'Só a tabela mostra isso.'], ['Os estados do sistema', 'O diagrama também mostra.'], ['As ações das transições', 'O diagrama também mostra.'], ['Os eventos disparadores', 'O diagrama também mostra.']])
  .unica('pontos', 'Força dos critérios', 'm', 'FL-4.2.4', 'K2', 'Qual critério de cobertura de estados é o mais fraco?',
    'A cobertura de todos os estados costuma ser alcançada sem percorrer todas as transições. Por isso ela é mais fraca que a de transições válidas.',
    [['Todos os estados', 'É o mais fraco.'], ['Transições válidas', 'É mais forte que todos os estados.'], ['Todas as transições', 'É o mais forte.'], ['0-switch', 'É outro nome das transições válidas.']])
  .cenario('caso', 'Contando colunas', 'd', 'FL-4.2.3', 'K3', 'Quantos casos de teste são necessários para cobrir todas as colunas da tabela completa, sem fusão?',
    'Com duas condições booleanas há 2 vezes 2, ou seja, 4 combinações. Cada coluna viável exige um caso de teste.',
    'O frete é grátis se o cliente for premium ou se a compra for de pelo menos R$ 100. A equipe monta a tabela de decisão completa, com todas as combinações das duas condições e sem fusão de colunas.',
    [['4', 'Uma coluna para cada combinação.'], ['2', 'Conta só as condições.'], ['3', 'Seria o caso de uma tabela minimizada.'], ['8', 'Conta mais condições do que existem.']])
  .cenario('exemplos', 'Cobertura de estados e transições', 'd', 'FL-4.2.4', 'K3', 'Qual afirmação sobre a cobertura dos dois casos é correta?',
    'Os dois casos visitam os cinco estados, mas executam 4 das 5 transições válidas, faltando pago para cancelado. Assim, a cobertura de estados é 100% e a de transições válidas é 80%.',
    'Um pedido tem os estados novo, pago, enviado, entregue e cancelado, com cinco transições válidas: novo para pago, novo para cancelado, pago para enviado, pago para cancelado e enviado para entregue. O caso 1 percorre novo, pago, enviado e entregue; o caso 2 percorre novo e cancelado.',
    [['Cobre 100% dos estados e 80% das transições válidas', 'Todos os estados visitados e 4 de 5 transições.'], ['Cobre 100% das transições válidas', 'Falta pago para cancelado.'],
      ['Cobre 80% dos estados', 'Todos os estados foram visitados.'], ['Cobre todas as transições inclusive inválidas', 'Nenhuma inválida foi tentada.']])
  .vf('aprofundamento', 'Todas as transições', 'd', 'FL-4.2.4', 'K2', 'Verdadeiro ou falso: a cobertura total de todas as transições garante a cobertura total de todos os estados e de transições válidas.',
    'Todas as transições incluem as válidas e as inválidas, o que força visitar cada estado. Por isso ela é o critério mais forte.',
    true, 'Cobre as válidas e tenta as inválidas, e assim passa por todos os estados.', 'Seria falso se faltasse alguma transição válida, mas esse não é o caso aqui.')
  .multi('pontos', 'Notação da tabela', 'd', 'FL-4.2.3', 'K3', 'Quais afirmações sobre a notação da tabela de decisão estão corretas?',
    'V e F são verdadeiro e falso, o traço é irrelevante e N/A é inviável. Um X na ação indica que ela deve ocorrer.',
    [['N/A indica condição inviável para a regra', 'É a notação.'], ['X na ação indica que ela deve ocorrer', 'É a notação.'], ['O traço indica valor irrelevante para o resultado', 'É a notação.']],
    [['O traço indica falso', 'Falso é F.'], ['Célula em branco na condição significa verdadeiro', 'Não é a convenção.']])
  .multi('aprofundamento', 'Tabelas de decisão', 'd', 'FL-4.2.3', 'K2', 'Quais são características do teste de tabela de decisão?',
    'Ele cobre combinações de forma sistemática e expõe lacunas. O número de regras cresce de forma exponencial, o que pode exigir minimização.',
    [['Ajuda a encontrar lacunas e contradições nos requisitos', 'Ponto forte.'], ['O número de regras cresce exponencialmente com as condições', 'Ponto fraco.'], ['Pode usar tabelas minimizadas para reduzir regras', 'Estratégia de redução.']],
    [['Dispensa a análise dos requisitos', 'Depende dos requisitos.'], ['Só aceita condições booleanas', 'A entrada estendida aceita valores múltiplos.']])
  .ordenar('pontos', 'Montando a tabela', 'd', 'FL-4.2.3', 'K3', 'Ordene os passos para derivar casos de teste com uma tabela de decisão.',
    'A tabela começa pelas condições e ações, depois se listam as combinações, preenchem-se as ações e simplifica-se. Só então se criam os casos por coluna.',
    [['Identificar condições e ações', 'Define as linhas.'], ['Listar as combinações de condições em colunas', 'Define as regras.'], ['Preencher as ações de cada coluna', 'Completa as regras.'],
      ['Remover colunas inviáveis ou fundir irrelevantes', 'Simplifica a tabela.'], ['Criar um caso de teste por coluna viável', 'Deriva os testes.']])
  .associar('pontos', 'Itens de cobertura', 'd', 'FL-4.2.4', 'K2', 'Associe cada critério ao seu item de cobertura.',
    'A tabela de decisão cobre colunas viáveis. Os critérios de estados cobrem estados, transições válidas ou todas as transições da tabela.',
    [['Tabela de decisão', 'Colunas com combinações viáveis', 'Cada coluna é uma regra.'], ['Todos os estados', 'Estados', 'Cada estado visitado.'],
      ['Transições válidas (0-switch)', 'Transições válidas únicas', 'Cada transição válida executada.'], ['Todas as transições', 'Transições válidas e inválidas', 'As inválidas são tentadas.']], ['Partições de equivalência'])
  .lacunas('pontos', 'Tabelas e estados', 'd', 'FL-4.2.4', 'K2', 'Complete a frase.',
    'O número de regras de uma tabela cresce de forma exponencial. Já a tabela de estados representa as transições inválidas por células vazias.',
    'O número de regras da tabela de decisão cresce {1}, e a tabela de estados mostra as transições inválidas como células {2}.',
    [['exponencialmente', 'Dobra a cada condição booleana.'], ['vazias', 'Marcam transições não definidas.']], ['exponencialmente', 'vazias', 'linearmente', 'cheias'])
  .numerica('casos', 'Colunas da tabela', 'd', 'FL-4.2.3', 'K3', 'Uma tabela de decisão completa tem 3 condições booleanas e nenhuma coluna inviável. Quantos casos de teste cobrem todas as colunas?',
    'Cada condição dobra as combinações: 2 vezes 2 vezes 2 resulta em 8. Cada coluna viável pede um caso.',
    8, 0, 'casos', ['2 x 2 x 2 = 8 colunas.', 'Um caso por coluna viável.'])
  .curta('pontos', 'Nome alternativo', 'd', 'FL-4.2.4', 'K1', 'Qual é o outro nome da cobertura de transições válidas, que usa a notação com um número e a palavra "switch"?',
    'A cobertura de transições válidas também é chamada de cobertura de 0-switch. Ela é o critério mais usado.',
    ['0-switch', '0 switch'], 'Cobertura de 0-switch é a de transições válidas.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM08 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
