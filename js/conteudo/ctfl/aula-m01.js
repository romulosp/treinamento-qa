(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaCtfl', './estrutura');

  var M = {
    id: 'm01', titulo: 'O que é teste, por que testar e os sete princípios', tipo: 'padrao',
    roteiro: 'Um detetive passa a lupa sobre uma tela de aplicativo. Um erro humano vira defeito escondido no código e, quando o fluxo passa por ele, vira falha visível. Em seguida sete cartas dos princípios são viradas, uma a uma.',
    oque: [
      'Teste de software é um conjunto de atividades para descobrir defeitos e avaliar a qualidade de um produto. A coisa examinada se chama objeto de teste: pode ser um código, uma tela, um requisito, uma história de usuário ou até um documento. Testar não é apenas rodar o programa e conferir o resultado; inclui planejar, analisar, modelar, executar, acompanhar e concluir.',
      'O teste faz duas perguntas diferentes. Verificação pergunta se o sistema cumpre o que foi especificado. Validação pergunta se o sistema atende à necessidade real de quem vai usá-lo no ambiente de verdade. Um produto pode passar na verificação e falhar na validação.',
      'Quanto à forma, o teste pode ser dinâmico, quando o software é executado, ou estático, quando se examina sem executar, por meio de revisões e análise estática. Os objetivos típicos incluem achar defeitos e falhas, avaliar produtos de trabalho, garantir cobertura, reduzir risco, confirmar requisitos e normas, dar informação para decisões, criar confiança e validar se o produto está completo. Esses objetivos mudam conforme o contexto: nível de teste, risco, ciclo de vida e negócio.'
    ],
    analogia: [
      'Pense num fiscal de obra. Ele não constrói a casa, mas inspeciona fundações, fiação e acabamento, e entrega ao dono um retrato honesto do estado da obra. O fiscal não prova que a casa é perfeita; mostra o que está errado e o quanto se pode confiar nela.',
      'Já a depuração é o pedreiro abrindo a parede para descobrir de onde vem a infiltração e consertar. O fiscal aponta o sintoma; o pedreiro acha e elimina a causa. E o erro, o defeito e a falha formam uma corrente: a pessoa que erra, a falha escondida na obra e a goteira que aparece na chuva.'
    ],
    veja: ['Na animação, um erro humano (uma pessoa cansada digitando) cai dentro do código como uma peça trocada. A peça só aparece como falha na tela quando o fluxo passa por ela, e o princípio 4 pinta de vermelho as poucas áreas onde os defeitos se juntam.'],
    quando: [
      'Estes conceitos valem o tempo todo: ao ler um requisito, ao escrever um caso de teste, ao discutir com o time por que ainda não dá para liberar, e em qualquer pergunta de exame que misture termos como erro, defeito e falha.',
      'Os sete princípios servem de bússola quando surge uma decisão difícil: quanto testar, onde testar primeiro e como explicar à gerência que testar tudo é impossível.'
    ],
    pontos: [
      'Teste avalia a qualidade e busca defeitos; pode ser dinâmico (executa) ou estático (não executa).',
      'Verificação confere o produto com a especificação; validação confere com a necessidade real do usuário.',
      'Depurar é achar a causa de uma falha e eliminá-la: reproduzir, diagnosticar e corrigir. Testar é outra atividade.',
      'Teste é uma forma de controle de qualidade (QC), corretivo e voltado ao produto; garantia da qualidade (QA) é preventiva e voltada ao processo.',
      'Erro humano gera defeito, e o defeito executado pode gerar falha. Causa-raiz é o motivo fundamental por trás do problema.',
      'Os sete princípios: presença de defeitos, teste exaustivo impossível, teste antecipado, agrupamento de defeitos, teste se degrada, dependência de contexto e falácia da ausência de defeitos.',
      'O teste contribui para o sucesso do projeto dando informação para decisões como a de liberar a versão.',
      'Objetivos típicos: avaliar produtos de trabalho, achar falhas e defeitos, garantir cobertura, reduzir risco, verificar requisitos e conformidade, informar decisões e criar confiança.',
      'Erro (engano) é a ação humana; defeito (bug, falta) fica no artefato; falha é o desvio na execução; efeitos são as consequências.',
      'Erros nascem de pressão de prazo, complexidade, cansaço, falta de treino e comunicação falha; o ambiente também pode causar falhas.',
      'Princípio 4 também se chama aglomerado de defeitos (Pareto); princípio 5, paradoxo do pesticida.',
      'Depois de uma falha: reproduzir, diagnosticar e corrigir (depuração), e então confirmação e regressão.'
    ],
    armadilhas: [
      'Dizer que testar é só executar o sistema: o estático também é teste, e planejar, analisar e concluir fazem parte.',
      'Confundir teste com QA: QA cuida do processo todo e é responsabilidade de todos; teste é uma das formas de controle de qualidade.',
      'Trocar defeito por falha: o defeito está no artefato, a falha é o comportamento errado observado. Um defeito pode nunca virar falha.',
      'Achar que nenhum defeito encontrado prova correção: o princípio 1 diz que o teste mostra presença, não ausência.',
      'Achar que corrigir todos os defeitos garante um bom produto: a falácia da ausência de defeitos lembra que o sistema ainda pode não servir ao usuário.',
      'Achar que todo defeito precisa de reprodução de falha para ser depurado: no teste estático o defeito é achado diretamente no artefato, então não há falha a reproduzir nem diagnóstico a fazer; basta removê-lo.',
      'Confundir causa-raiz com efeito: a causa-raiz é a condição fundamental, subjacente, que levou ao erro (um requisito ambíguo, uma revisão pulada, um processo de backup que satura a rede). O travamento, o valor errado na fatura e o cliente prejudicado são efeitos.',
      'Tratar o teste de confirmação como depuração: reexecutar o caso que falhou depois da correção é teste, porque compara o resultado com o esperado; a depuração termina na correção.'
    ],
    exemplos: [
      'Um aplicativo de banco cobra tarifa em dobro por um erro de cálculo: o defeito está na regra, a falha é a cobrança errada na fatura.',
      'Uma revisão de requisitos descobre que "o sistema deve ser rápido" não tem número: um defeito encontrado sem executar nada, por teste estático.',
      'Um teste dinâmico trava o app no cadastro; o desenvolvedor reproduz a falha, acha o campo sem validação e corrige. O time refaz o teste para confirmar.'
    ],
    caso: {
      situacao: 'Uma loja virtual lançou o desconto de 10% para clientes novos. Dias depois, clientes antigos também recebiam o desconto.',
      decisao: 'A equipe tratou como falha observada, reproduziu o caso, diagnosticou uma condição trocada na regra e fez a depuração. Depois fez o teste de confirmação e uma regressão nas regras de preço próximas.',
      resultado: 'A análise de causa-raiz mostrou que o requisito nunca dizia como identificar cliente novo. A equipe passou a revisar requisitos antes de codificar.'
    },
    casos: [
      { situacao: 'O gerente pede "garantia de zero defeitos" antes da liberação.', problema: 'Prometer ausência total de defeitos ignora que testar mostra presença e não ausência.', solucao: 'Explicar os princípios 1 e 2 e oferecer informação sobre risco e cobertura.', resultado: 'A decisão passa a usar dados de risco residual em vez de uma promessa impossível.' },
      { situacao: 'Quase todos os defeitos aparecem no módulo de pagamentos.', problema: 'Distribuir o esforço de teste igualmente desperdiça tempo.', solucao: 'Aplicar o princípio do agrupamento de defeitos e reforçar o teste nesse módulo.', resultado: 'Mais defeitos são achados com o mesmo esforço total.' },
      { situacao: 'Uma suíte automatizada roda há dois anos sem achar defeito novo.', problema: 'Os testes se degradam quando repetidos sem mudança.', solucao: 'Revisar casos e dados e escrever testes novos, mantendo a regressão que protege.', resultado: 'Voltam a aparecer defeitos que a suíte antiga não enxergava.' }
    ],
    aprofundamento: [
      'Teste e QA se relacionam assim: o QC usa os resultados dos testes para corrigir defeitos do produto, e o QA usa os mesmos resultados como retrato do desempenho dos processos de desenvolvimento e de teste.',
      'O teste ajuda o projeto porque custa pouco para achar defeitos antes do usuário, mede a qualidade em vários estágios e representa o usuário quando ele não pode estar na sala. Também ajuda a cumprir requisitos contratuais, legais e normativos.',
      'Princípio 2: com 4 campos de sim ou não existem 16 combinações; com 30 campos já passam de um bilhão. Por isso usamos técnicas, priorização e risco. Princípio 3: um defeito de requisito corrigido cedo evita código, testes e documentos errados derivados dele.',
      'Por que o teste é necessário: pessoas erram em qualquer produto de trabalho, e defeitos em software presente no dia a dia podem causar perda de dinheiro, de tempo e de reputação, e até lesões ou mortes em sistemas como equipamentos médicos. O teste reduz o risco de falhas em operação, avalia diretamente a qualidade do objeto de teste em vários pontos do ciclo, dá evidência objetiva para a decisão de liberar e ajuda a cumprir exigências contratuais, legais e regulatórias. A participação do testador em revisões e refinamentos também melhora a qualidade dos requisitos antes do código.',
      'Análise de causa-raiz: busca a origem fundamental de um problema para que ações de processo evitem a reincidência de defeitos semelhantes no futuro. Exemplo: o erro foi digitar 99,90 em vez de 9,90; o defeito é a constante errada no código; a falha é o valor exibido ao cliente; a causa-raiz é a conferência por pares prevista no processo que não foi feita.',
      'Custo do defeito tardio: um defeito descoberto tarde costuma custar mais para corrigir, porque já se propagou para desenho, código, testes e documentos derivados. O syllabus não fixa uma taxa universal de crescimento; o custo depende do contexto. Por isso o teste antecipado economiza tempo e dinheiro.',
      'Dependência de contexto na prática: um sistema crítico, como um dispositivo médico ou um banco regulado, pede teste mais rigoroso, técnicas formais, maior independência, documentação e rastreabilidade; um sistema interno de baixo risco pode usar sessões exploratórias e checklists leves. Reaproveitar a mesma suíte num contexto diferente, mesmo com o código idêntico, ignora esse princípio.',
      'Verificação e validação em uma frase cada: verificação pergunta se estamos construindo o produto corretamente, conforme a especificação (construir certo); validação pergunta se estamos construindo o produto que o usuário precisa (construir a coisa certa). Exaustão em números: 5 listas de 6 opções, 2 caixas binárias e um campo com 1000 valores já dão 6 elevado a 5 vezes 4 vezes 1000, cerca de 31 milhões de combinações.',
      'Objetivos típicos do teste: Avaliar produtos de trabalho como requisitos, histórias de usuário, desenho e código; provocar falhas e encontrar defeitos; garantir a cobertura exigida; reduzir o nível de risco de qualidade inadequada; verificar se os requisitos especificados foram atendidos; verificar a conformidade com requisitos contratuais, legais e regulatórios; dar às partes interessadas informação para decisões; criar confiança na qualidade; e validar se o objeto de teste está completo e funciona como esperado. Garantir ausência total de defeitos nunca é objetivo.',
      'Erro, defeito, falha e efeitos: Erro, também chamado de engano, é a ação humana que produz um resultado incorreto. Defeito (também bug ou falta) é a imperfeição deixada no artefato. Falha é o desvio observável do comportamento esperado durante a execução. Os efeitos são as consequências da falha, como prejuízo, perda de dados ou cliente insatisfeito.',
      'Origem dos erros: As causas comuns de erros humanos são pressão de prazo, complexidade do produto, do processo ou da infraestrutura, cansaço, falta de treinamento e comunicação falha. Falhas também podem vir de condições do ambiente, como radiação ou campo eletromagnético afetando o firmware.',
      'Nomes alternativos dos princípios 4 e 5: Princípio 5 tem dois nomes, os testes se desgastam (degradam) e paradoxo do pesticida. Princípio 4 também aparece como agrupamento ou aglomerado de defeitos (defect clustering), uma aplicação do princípio de Pareto.',
      'Fluxo depois de uma falha: Reproduzir a falha, diagnosticar a causa, corrigir a causa (estas três são depuração), executar o teste de confirmação (reteste) e executar testes de regressão.'
    ],
    revisao: [
      { grupo: '1.1 O que é teste', tipo: 'escolha', pergunta: 'O que é um objeto de teste?',
        resposta: 'O item que está sendo testado: um componente, um sistema, um requisito, um modelo ou um documento.', porque: 'O teste examina qualquer produto de trabalho, não só código em execução.' },
      { grupo: '1.1 O que é teste', tipo: 'escolha', pergunta: 'Qual pergunta descreve a verificação, e qual descreve a validação?',
        resposta: 'Verificação: o sistema cumpre a especificação? Validação: o sistema atende à necessidade real de quem vai usá-lo?', porque: 'Verificação é construir certo, conforme a especificação. Validação é construir a coisa certa, para usuários e partes interessadas no ambiente real.' },
      { grupo: '1.1 Objetivos do teste', tipo: 'escolha', pergunta: 'Quais são os objetivos típicos do teste, segundo o syllabus?',
        resposta: ['Avaliar produtos de trabalho, como requisitos, histórias de usuário, desenho e código', 'Provocar falhas e encontrar defeitos', 'Garantir a cobertura exigida do objeto de teste', 'Reduzir o nível de risco de qualidade inadequada', 'Verificar se os requisitos especificados foram atendidos', 'Verificar a conformidade com requisitos contratuais, legais e regulatórios', 'Dar às partes interessadas informação para decisões, como a de liberar', 'Criar confiança no nível de qualidade', 'Validar se o objeto de teste está completo e funciona como esperado'], porque: 'O teste não se limita a executar código: avaliar requisitos e histórias também é teste.' },
      { grupo: '1.1 Objetivos do teste', tipo: 'vf', pergunta: 'Garantir que o software saia sem nenhum defeito é um objetivo típico do teste.',
        resposta: 'Falso.', porque: 'É impossível, porque o teste mostra presença, não ausência, de defeitos. Também não são objetivos do teste: corrigir o código (depuração), implementar recursos (desenvolvimento), implantar em produção (operações), dimensionar orçamento e equipe (gestão), acompanhar o cronograma do projeto (gerência), comprovar a aderência do processo a padrões (QA) e resolver incidentes de produção (suporte).' },
      { grupo: '1.1 Objetivos do teste', tipo: 'cenario', pergunta: 'A diretoria de um hospital vai decidir se lança o novo agendamento de consultas com base no trabalho de teste. Que resultado do teste corresponde a um objetivo típico?',
        resposta: 'Aumentar a confiança no nível de qualidade e fornecer informação que apoie a decisão de lançamento.', porque: 'O mesmo vale para um portal público de agendamento de vacinas: confiança e informação para liberar são objetivos típicos. Prometer que não haverá falhas em produção, não.' },
      { grupo: '1.1 Objetivos do teste', tipo: 'cenario', pergunta: 'Na semana anterior ao lançamento de um pagamento instantâneo, a equipe simula transferências para diminuir a incerteza sobre o risco de fraude. Qual objetivo isso representa?',
        resposta: 'Reduzir o nível de risco de qualidade inadequada.', porque: 'Não é avaliar produtos de trabalho, porque nada está sendo revisado. Não é provocar falhas, porque o propósito declarado é reduzir incerteza. E não é conformidade regulatória, porque nenhuma norma está sendo conferida.' },
      { grupo: '1.1 Objetivos do teste', tipo: 'cenario', pergunta: 'Antes de haver código, a testadora e a responsável pelo produto leem juntas as histórias e o modelo de dados e acham uma ambiguidade, um critério ausente e uma divergência com regra de negócio. Qual objetivo foi perseguido?',
        resposta: 'Avaliar produtos de trabalho.', porque: 'Nada foi executado, então não houve falha provocada. Nenhum caso de teste foi criado, então não é cobertura. E não havia exigência normativa em jogo.' },
      { grupo: '1.1 Objetivos do teste', tipo: 'escolha', pergunta: 'Qual contribuição do teste sustenta a confiança em um produto?',
        resposta: 'Dar evidência objetiva sobre defeitos encontrados, riscos e cobertura alcançada.', porque: 'É essa evidência que aumenta a confiança, e não a promessa de perfeição.' },
      { grupo: '1.1 Teste e depuração', tipo: 'escolha', pergunta: 'O que distingue o teste da depuração?',
        resposta: 'O teste revela falhas causadas por defeitos. A depuração, feita pelo desenvolvedor, localiza, analisa e corrige o defeito.', porque: 'São atividades complementares e distintas. O teste pode ser feito por várias pessoas, inclusive desenvolvedores, e não previne defeitos por si: prevenir é papel de revisões, padrões de código e outras práticas de qualidade.' },
      { grupo: '1.1 Teste e depuração', tipo: 'ordem', pergunta: 'Depois que um teste dinâmico provoca uma falha, qual é a ordem típica do trabalho?',
        resposta: ['Reproduzir a falha', 'Diagnosticar a causa', 'Corrigir a causa', 'Executar o teste de confirmação', 'Executar testes de regressão'], porque: 'As três primeiras etapas são depuração. A confirmação checa o conserto, e a regressão procura efeitos colaterais.' },
      { grupo: '1.1 Teste e depuração', tipo: 'vf', pergunta: 'Quando o teste estático encontra um defeito, é preciso reproduzir a falha para depurá-lo.',
        resposta: 'Falso.', porque: 'No teste estático o defeito é achado direto no artefato, sem execução. Não há falha a reproduzir nem diagnóstico a fazer: basta remover o defeito.' },
      { grupo: '1.1 Teste e depuração', tipo: 'cenario', pergunta: 'Numa sprint, a equipe (a) executou scripts automatizados e analisou os resultados, (b) reproduziu um problema com um depurador, (c) alterou o código para corrigir um cálculo e (d) escreveu casos de teste a partir de um requisito. Quais tarefas são teste?',
        resposta: '(a) e (d).', porque: '(b) e (c) são depuração. Qualquer par que misture as duas listas está errado.' },
      { grupo: '1.1 Teste e depuração', tipo: 'cenario', pergunta: 'No checkout de um e-commerce, a suíte aponta total errado. A desenvolvedora levanta hipóteses (arredondamento, moeda, impostos), elimina uma a uma, acha o defeito e corrige. O que diferencia o trabalho do testador do trabalho dela?',
        resposta: 'O teste compara o comportamento externo com o esperado e produz informação sobre a falha. A investigação persegue a causa interna até localizar e eliminar o defeito.', porque: 'A depuração é trabalho de desenvolvimento, não uma etapa do teste. O teste não prova ausência de defeitos, e depois da correção ainda vêm a confirmação e a regressão.' },
      { grupo: '1.1 Teste e depuração', tipo: 'cenario', pergunta: 'Uma única engenheira executa um caso, vê o valor do frete divergente e registra a falha. Depois examina o código, corrige a condição e reexecuta o caso, que passa. O que ela fez, em ordem?',
        resposta: 'Primeiro testou, comparando o obtido com o esperado e registrando a falha. Depois depurou, localizando e corrigindo o defeito. Por fim fez o teste de confirmação.', porque: 'A mesma pessoa pode fazer as duas atividades, mas elas continuam separadas, com objetivos e produtos diferentes.' },
      { grupo: '1.1 Teste e depuração', tipo: 'cenario', pergunta: 'Num app de bilhetagem, o estorno não volta em 24 horas. O desenvolvedor reproduz a falha, acha um lote noturno que ignora solicitações do dia anterior e corrige o código. O que ainda falta, e por que é teste?',
        resposta: 'O teste de confirmação: reexecutar o caso que falhou, de preferência com a mesma testadora, e comparar o resultado com o esperado.', porque: 'A depuração termina quando elimina a causa. Reexecutar e comparar com o resultado esperado é teste.' },
      { grupo: '1.2 Por que testar', tipo: 'escolha', pergunta: 'Por que o teste é necessário?',
        resposta: 'Porque pessoas erram em qualquer produto de trabalho, e o teste reduz o risco de falhas em operação.', porque: 'Defeitos podem causar perda de dinheiro, de tempo e de reputação, e até lesões ou mortes. Erros também nascem em requisitos e documentos, não só no código. O teste não refatora código e não substitui revisões nem análise estática.' },
      { grupo: '1.2 Por que testar', tipo: 'escolha', pergunta: 'Como o teste contribui para o sucesso do projeto?',
        resposta: ['É uma forma econômica de detectar defeitos', 'Avalia a qualidade em vários estágios e apoia decisões, como a de liberar', 'Representa indiretamente os usuários no projeto', 'Ajuda a cumprir requisitos contratuais, legais e regulatórios'], porque: 'O teste não elimina a necessidade de corrigir. A participação do testador em refinamentos também melhora a qualidade dos requisitos.' },
      { grupo: '1.2 Por que testar', tipo: 'cenario', pergunta: 'Folha de pagamento ou bomba de infusão de medicamentos: por que esses sistemas precisam de teste rigoroso?',
        resposta: 'Porque um defeito de cálculo ou de dosagem pode virar falha em produção, com prejuízo financeiro e jurídico ou dano grave ao paciente.', porque: 'O teste reduz esse risco antes da liberação. Nenhuma quantidade de teste prova que o sistema está isento de defeitos.' },
      { grupo: '1.2 Por que testar', tipo: 'cenario', pergunta: 'Uma fintech gera relatórios para o banco central, com multas acima de R$ 500 mil por irregularidade, e a diretoria acha o módulo simples demais para testar. Qual razão justifica o teste?',
        resposta: 'Demonstrar que os relatórios atendem à exigência regulatória, reduzindo o risco de falhas e de sanções.', porque: 'Não são razões válidas: eliminar todos os defeitos, substituir revisões e análise estática ou zerar o retrabalho do projeto.' },
      { grupo: '1.2 Por que testar', tipo: 'cenario', pergunta: 'Um motor de reservas aéreas tem SLA com multa de R$ 2.000 por hora fora do ar. Qual é o argumento central para defender o orçamento de testes?',
        resposta: 'O teste avalia a qualidade do motor contra os requisitos de disponibilidade do SLA e dá evidência objetiva para a decisão de liberar.', porque: 'O teste não garante isenção de defeitos e não substitui a auditoria do SLA em produção. O contrato define requisitos que o teste examina, e essa avaliação vale por si.' },
      { grupo: '1.2 Teste, QA e QC', tipo: 'escolha', pergunta: 'Como o teste se relaciona com o controle da qualidade (QC) e a garantia da qualidade (QA)?',
        resposta: 'O teste é uma forma de QC, corretiva e voltada ao produto. A QA é preventiva, voltada ao processo e responsabilidade de todos.', porque: 'O QC usa os resultados para corrigir o produto. A QA define processos e padrões que evitam defeitos e dão confiança de que a qualidade será atingida. Os dois juntos levam ao nível de qualidade desejado.' },
      { grupo: '1.2 Teste, QA e QC', tipo: 'cenario', pergunta: 'Uma Head de QA define padrões de revisão de código, métricas de processo e a definição de pronto, e explica que executar testes é só uma parte do programa de qualidade. Qual afirmação está correta?',
        resposta: 'O teste é controle de qualidade que coleta informação sobre o produto. A garantia da qualidade define processos e padrões que previnem defeitos.', porque: 'QA não é sinônimo de teste nem subatividade dele, e o teste não abrange toda a QA: revisões e padrões de código têm efeito preventivo sem depender de execução.' },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'escolha', pergunta: 'Qual é a cadeia correta entre erro, defeito e falha?',
        resposta: 'Uma pessoa comete um erro, que introduz um defeito num artefato. Se o defeito for executado, pode causar uma falha.', porque: 'Erro (ou engano) é a ação humana. Defeito (bug, falta) é a imperfeição no artefato. Falha é o desvio observável na execução. Há defeitos que nunca viram falha.' },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'escolha', pergunta: 'O que é a causa-raiz, e por que analisá-la?',
        resposta: 'É a condição fundamental, subjacente, que levou ao erro. Tratá-la evita que defeitos semelhantes se repitam.', porque: 'A análise de causa-raiz busca a origem mais precoce e alimenta melhorias de processo. Sintomas, gatilhos e coincidências de horário não são causa-raiz.' },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'cenario', pergunta: 'Sob pressão de prazo, uma pessoa digita errado a fórmula de juros, e o sistema passa a cobrar parcelas duplicadas. Como classificar cada parte?',
        resposta: ['Erro: a digitação errada', 'Defeito: a fórmula errada no código', 'Falha: a cobrança duplicada', 'Causa-raiz provável: a pressão do prazo'] },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'cenario', pergunta: 'O programador queria a condição “i ≤ 10”, digitou o sinal de menor sem o igual, e o relatório saiu sem a última linha. Que termo descreve o sinal errado no código-fonte?',
        resposta: 'Defeito.', porque: 'A digitação é o erro, o sinal errado no código é o defeito e o relatório incompleto é a falha.' },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'cenario', pergunta: 'Um programador copia um bloco de cálculo para outro módulo e esquece de trocar a constante (0,15 onde devia ser 0,10). Os descontos saem inflados. O que é a ação de copiar sem atualizar?',
        resposta: 'Erro.', porque: 'A constante 0,15 no código é o defeito, os descontos inflados são a falha, e o incidente é o registro criado quando a falha foi observada.' },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'cenario', pergunta: 'O desenvolvedor entende mal o requisito e usa a porcentagem errada de imposto. As faturas saem com total incorreto. O que são os totais incorretos?',
        resposta: 'A falha.', porque: 'O engano na interpretação é o erro e a fórmula errada é o defeito. Se o requisito era ambíguo, a ambiguidade é a causa-raiz.' },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'cenario', pergunta: 'A taxa urgente deveria ser R$ 9,90, mas a desenvolvedora digitou 99,90, e a conferência de pares prevista não foi feita. O cliente viu R$ 99,90 e cancelou. Identifique as quatro partes.',
        resposta: ['Erro: digitar 99,90', 'Defeito: a constante incorreta no código-fonte', 'Falha: o campo exibir R$ 99,90 ao cliente', 'Causa-raiz: a conferência de pares prevista que não foi executada'] },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'cenario', pergunta: 'No fim apressado da sprint, um desenvolvedor copia a validação do módulo de frete para o de vale-presentes sem ajustar os limites, e a revisão por pares é pulada. Um vale válido é recusado no checkout. Qual é o erro?',
        resposta: 'Copiar e colar a regra sem adaptá-la.', porque: 'O código com a regra incompatível é o defeito, a recusa no checkout é a falha e a revisão pulada é a causa-raiz.' },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'cenario', pergunta: 'A regra dizia “reembolsar 70% se a conexão cair antes de 5 minutos”, o desenvolvedor leu “após”, e a especificação era um rascunho sem revisão. Qual é a causa-raiz?',
        resposta: 'A entrega do rascunho sem revisão e sem conferência da interpretação com o autor da regra.', porque: 'A leitura equivocada é o erro, a condição invertida é o defeito e as recusas de reembolso são a falha.' },
      { grupo: '1.2 Erro, defeito, falha e causa-raiz', tipo: 'cenario', pergunta: 'Causa-raiz ou efeito? (1) O app do banco trava com sobrenomes de mais de 20 caracteres, porque a coluna tem 20 e a tela aceita 50. (2) Pedidos falham às segundas de manhã, porque o backup satura a rede. (3) O prontuário mostra idades erradas, porque o cálculo usa a data de criação do registro.',
        resposta: ['Causa-raiz 1: a divergência de tamanho entre coluna e tela. Efeitos: travamento, dados cortados e mensagens de erro', 'Causa-raiz 2: o backup consumindo a rede. Efeitos: timeouts e transações que falham. A segunda-feira é só coincidência de horário', 'Causa-raiz 3: o campo de data errado no cálculo. Efeitos: idades incorretas e decisões tomadas com base nelas'], porque: 'A causa-raiz é a condição subjacente mais precoce. Sintomas, gatilhos (como a entrada do usuário) e a camada de apresentação não são causa-raiz.' },
      { grupo: '1.3 Os sete princípios', tipo: 'associacao', pergunta: 'Associe cada situação ao princípio correspondente.',
        pares: [['Nenhum defeito achado não prova que o sistema está correto', '1. O teste mostra presença, não ausência'], ['Testar todas as combinações é inviável', '2. Teste exaustivo é impossível'], ['Corrigir cedo evita contaminar os artefatos derivados', '3. Teste antecipado economiza tempo e dinheiro'], ['Poucos módulos concentram quase todos os defeitos', '4. Os defeitos se agrupam'], ['A mesma suíte, repetida por anos, deixou de achar defeitos novos', '5. Os testes se degradam'], ['Um app médico pede outro rigor que um jogo', '6. O teste depende do contexto'], ['Sem defeitos, mas sem servir ao usuário', '7. Falácia da ausência de defeitos']], porque: 'Uma palavra para cada princípio: presença, exaustivo, antecipado, agrupam, degradam, contexto, falácia.' },
      { grupo: '1.3 Os sete princípios', tipo: 'cenario', pergunta: 'Todos os 500 testes automatizados passaram, e o líder avisa à gerência que o sistema está livre de defeitos. Qual princípio desmente a conclusão?',
        resposta: 'O teste mostra a presença de defeitos, não a ausência.', porque: 'Testes que passam reduzem a probabilidade de defeitos escondidos, mas não a zeram.' },
      { grupo: '1.3 Os sete princípios', tipo: 'calculo', pergunta: 'Quantas combinações há em (a) 4 campos de sim ou não e (b) 5 listas de 6 opções, 2 caixas binárias e um campo com 1.000 valores?',
        resposta: ['(a) 2 × 2 × 2 × 2 = 16', '(b) 6⁵ × 2² × 1.000 = 7.776 × 4 × 1.000 = 31.104.000'], porque: 'Por isso o teste exaustivo é impossível, exceto em casos triviais. O esforço se guia por técnicas, risco e prioridade, e o tempo vai para onde o retorno é maior.' },
      { grupo: '1.3 Os sete princípios', tipo: 'cenario', pergunta: 'A revisão de requisitos acha ambiguidades antes de qualquer código, e a correção sai bem mais barata do que sairia no teste de sistema. Qual princípio explica o ganho?',
        resposta: 'Teste antecipado economiza tempo e dinheiro.', porque: 'Um defeito achado tarde costuma custar mais, porque já se propagou para desenho, código e testes. O syllabus não fixa uma taxa universal de crescimento: o custo depende do contexto.' },
      { grupo: '1.3 Os sete princípios', tipo: 'lacuna', pergunta: 'Complete: “Os defeitos se ...”. Depois, aplique: 70% dos defeitos vêm de 15% do código, ou 82 de 140 defeitos estão em 4 de 26 módulos. O que fazer?',
        resposta: 'Agrupam. Concentrar o esforço de teste nesses módulos.', porque: 'É o princípio 4, aglomerado de defeitos (defect clustering), uma aplicação do princípio de Pareto que alimenta o teste baseado em risco.' },
      { grupo: '1.3 Os sete princípios', tipo: 'cenario', pergunta: 'A mesma suíte de regressão, usada há 18 meses, quase não acha defeitos novos, enquanto falhas graves escapam para produção. O que o princípio recomenda?',
        resposta: 'Revisar a suíte e criar casos e dados para condições e caminhos ainda não exercitados.', porque: 'É o paradoxo do pesticida, ou os testes se degradam. Automatizar ou repetir mais a mesma suíte não amplia a detecção, e a queda na taxa de falhas não prova que não restam defeitos.' },
      { grupo: '1.3 Os sete princípios', tipo: 'cenario', pergunta: 'Um motor de login biométrico, sem nenhuma mudança de código, sai dos totens de uma academia para o app de um banco. A equipe quer reaproveitar a mesma suíte, porque “o produto é o mesmo”. Qual princípio deve orientar a decisão?',
        resposta: 'O teste depende do contexto.', porque: 'Não há forma universal de testar. Num banco, riscos, usuários e regulação pedem outros tipos e outra profundidade de teste. Pesticida, agrupamento e exaustão tratam de outras questões.' },
      { grupo: '1.3 Os sete princípios', tipo: 'cenario', pergunta: 'A mesma empresa testa o banco digital com plano documentado, rastreabilidade e testadores independentes, e o portal interno de reembolso com sessões exploratórias e checklists leves. Por que as duas abordagens são adequadas?',
        resposta: 'Porque o teste depende do contexto: cada equipe adaptou as práticas aos riscos, às exigências regulatórias e às restrições do seu produto.', porque: 'Sistemas críticos, como um dispositivo de suporte de vida, pedem mais rigor, técnicas formais, independência e documentação. Não é a metodologia (ágil ou cascata) nem o número de usuários que decide, e impor uniformidade ignora o princípio.' },
      { grupo: '1.3 Os sete princípios', tipo: 'cenario', pergunta: 'Um app de delivery sai com todos os critérios de saída atendidos e nenhum defeito aberto, mas os usuários abandonam o app porque o pedido exige cinco confirmações. Qual princípio isso ilustra?',
        resposta: 'A falácia da ausência de defeitos.', porque: 'Um sistema sem defeitos conhecidos ainda pode não atender às necessidades e expectativas dos usuários. Não é pesticida, porque os testes seguiam achando defeitos, nem exaustão, nem contexto.' },
      { grupo: '1.3 Os sete princípios', tipo: 'cenario', pergunta: 'A equipe revisou requisitos cedo e economizou retrabalho. Agora, com a suíte toda verde, a diretoria quer anunciar que ficou provado que o sistema não tem defeitos. Quais dois princípios leem corretamente esse histórico?',
        resposta: 'Teste antecipado economiza tempo e dinheiro, e o teste mostra presença, não ausência, de defeitos.', porque: 'A suíte verde não prova ausência. Exaustão, agrupamento, pesticida e falácia tratam de outras questões, e a falácia alerta para o oposto: sem defeitos conhecidos, o sistema ainda pode frustrar os usuários.' }
    ],
    dicas: [
      'Decore a corrente: erro (pessoa), defeito (artefato), falha (comportamento). Perguntas de exame trocam essas palavras para testar você.',
      'Em "teste ou depuração?", teste revela a falha ou o defeito; depuração acha a causa e corrige.',
      'Associe cada princípio a uma palavra: presença, exaustivo, antecipado, agrupam, degradam, contexto, falácia.'
    ],
    pratique: { texto: 'Faça o teste do módulo e use o resultado para revisar os pontos em que errar. Antes, tente enumerar de memória os sete princípios sem consultar a aula.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'ctfl'; })[0], 1, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaCtflM01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
