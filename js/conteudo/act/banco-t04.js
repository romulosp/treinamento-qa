(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('act', 't04');

  b.unica('pontos', 'Perspectivas de performance', 'f', 'AcT-4.3.2', 'K1', 'Quais são as três perspectivas dos critérios de aceite de performance?',
    'São a do usuário, a do negócio e a técnica. Os critérios devem tratar as três.',
    [['Usuário, negócio e técnica', 'São as perspectivas.'], ['Cliente, servidor e rede apenas', 'Não é a divisão.'], ['Passado, presente e futuro', 'Não é a divisão.'], ['Custo, prazo e escopo', 'Não é a divisão.']])
  .unica('pontos', 'Qualidade em uso', 'f', 'AcT-4.1.2', 'K1', 'Qual item faz parte das características de qualidade em uso da ISO 25010?',
    'Satisfação é uma das cinco características: efetividade, eficiência, satisfação, liberdade de risco e cobertura de contexto. Elas descrevem o resultado da interação com o sistema.',
    [['Satisfação', 'É uma característica.'], ['Portabilidade', 'É característica de produto.'], ['Manutenção', 'É característica de produto.'], ['Compatibilidade', 'É característica de produto.']])
  .unica('oque', 'Definição de usabilidade', 'm', 'AcT-4.2.1', 'K2', 'Com que três qualidades a usabilidade é definida pela ISO 25010?',
    'Usuários específicos atingem metas específicas com eficácia, eficiência e satisfação num contexto de uso. O contexto é parte da definição.',
    [['Eficácia, eficiência e satisfação', 'É a definição.'], ['Custo, prazo e escopo', 'Não é a definição.'], ['Velocidade, brilho e cor', 'Não é a definição.'], ['Segurança, memória e rede', 'Não é a definição.']])
  .unica('oque', 'Tipos de teste de performance', 'm', 'AcT-4.3.1', 'K2', 'Qual lista contém tipos de teste de performance citados no syllabus?',
    'Testes de carga, estresse, resistência e estabilidade estão entre os tipos. Cada um mede algo diferente do sistema sob carga.',
    [['Carga, estresse, resistência e estabilidade', 'São os tipos.'], ['Apenas regressão', 'Não é de performance.'], ['Somente exploratório', 'Não é de performance.'], ['Fumaça e sanidade apenas', 'Não são os citados.']])
  .unica('oque', 'Papel de quem testa em segurança', 'm', 'AcT-4.4.1', 'K2', 'Por que critérios de aceite de segurança precisam ser definidos?',
    'Porque os requisitos de segurança devem ser verificáveis de forma objetiva. Critérios mensuráveis, como autenticação e autorização, permitem casos de teste de alto nível.',
    [['Para tornar os requisitos de segurança verificáveis objetivamente', 'É a razão.'], ['Para dispensar a análise de riscos', 'Ela continua necessária.'], ['Porque segurança não pode ser testada', 'Pode ser testada.'], ['Apenas para cumprir burocracia', 'Há razão técnica.']])
  .cenario('casos', 'Performance subjetiva', 'd', 'AcT-4.3.2', 'K3', 'Qual critério de aceite é adequado?',
    'O critério deve ser objetivo, com tempo, carga e percentual. Assim evita-se avaliação subjetiva da performance na execução do teste.',
    'O requisito diz "a busca deve ser rápida". A equipe precisa de um critério de aceite.',
    [['95% das buscas respondem em até 2 segundos com 300 usuários simultâneos', 'É mensurável.'], ['A busca deve parecer rápida', 'É subjetivo.'], ['A busca usa a melhor tecnologia', 'É técnico.'], ['A busca deve ser ótima', 'Não mede nada.']])
  .cenario('exemplos', 'Contexto de uso', 'd', 'AcT-4.2.1', 'K3', 'Qual pilar de análise de UX descreve essa preocupação?',
    'Esse é o pilar de análise de contexto, que considera luz, movimento e condições físicas e psicológicas. Dispositivos e plataformas também entram.',
    'Um aplicativo de entregas será usado por motoristas em movimento, sob sol forte, com uma mão livre.',
    [['Análise de contexto', 'Trata das condições de uso.'], ['Análise da concorrência', 'Olha para outros produtos.'], ['Análise de usuários', 'Trata do perfil das pessoas.'], ['Análise de custos', 'Não é pilar de UX.']])
  .vf('pontos', 'Escopo do aceite', 'd', 'AcT-4.1.1', 'K2', 'Verdadeiro ou falso: o teste de aceite deve se limitar aos requisitos funcionais.',
    'O aceite deve cobrir requisitos funcionais e não funcionais. Falhas em características como desempenho e usabilidade levam à rejeição da solução.',
    false, 'Seria verdade se só o funcional importasse, mas o syllabus cobra os dois.', 'O aceite deve cobrir requisitos não funcionais, cada vez mais importantes.')
  .multi('pontos', 'Pilares de UX', 'd', 'AcT-4.2.1', 'K1', 'Quais são pilares da análise de requisitos de UX?',
    'São análise de usuários, de tarefas, de contexto e da concorrência. Orçamento e linguagem de programação não são pilares.',
    [['Análise de usuários', 'É um pilar.'], ['Análise de tarefas', 'É um pilar.'], ['Análise da concorrência', 'É um pilar.']],
    [['Análise do orçamento', 'Não é pilar.'], ['Análise da linguagem de programação', 'Não é pilar.']])
  .multi('pontos', 'Métodos de usabilidade', 'd', 'AcT-4.2.2', 'K2', 'Quais métodos de teste de usabilidade o syllabus cita?',
    'Listas de verificação, revisões de especialistas, pensar em voz alta, biometria e análise de logs estão entre os métodos. Sorteio não é método.',
    [['Revisão por especialistas em usabilidade', 'É um método.'], ['Pensar em voz alta', 'É um método.'], ['Análise de arquivos de log', 'É um método.']],
    [['Sorteio de telas', 'Não é método.'], ['Medir linhas de código', 'Não mede usabilidade.']])
  .ordenar('veja', 'Ciclo de performance', 'd', 'AcT-4.3.1', 'K2', 'Ordene o ciclo de melhoria de performance.',
    'Primeiro se testa sob carga, depois se analisam os resultados, em seguida modifica-se a arquitetura se preciso e se repete até atingir a meta. O ciclo é iterativo.',
    [['Executar o teste de performance com carga simulada', 'Gera medições.'], ['Analisar os resultados contra os requisitos', 'Compara com a meta.'], ['Modificar a arquitetura, se necessário', 'Ex.: mais capacidade.'], ['Repetir até atingir a meta', 'Ciclo iterativo.']])
  .associar('pontos', 'Características da ISO 25010', 'd', 'AcT-4.1.1', 'K2', 'Associe cada subcaracterística à sua característica.',
    'Comportamento temporal pertence à eficiência de performance, acessibilidade pertence à usabilidade e confidencialidade pertence à segurança. A associação ajuda a escolher o que testar.',
    [['Comportamento temporal', 'Eficiência de performance', 'Tempo de resposta.'], ['Acessibilidade', 'Usabilidade', 'Uso por todos.'], ['Confidencialidade', 'Segurança', 'Proteção do dado.']], ['Mão de obra'])
  .lacunas('quando', 'Perspectivas', 'd', 'AcT-4.3.2', 'K2', 'Complete a frase.',
    'Do ponto de vista do usuário, o tempo de resposta percebido reflete a experiência. Do ponto de vista do negócio, importam usuários simultâneos e tipos de transação.',
    'O tempo de resposta {1} reflete a perspectiva do {2}.',
    [['percebido', 'Experiência real.'], ['usuário', 'Quem usa.']], ['percebido', 'usuário', 'medido', 'servidor'])
  .numerica('casos', 'Meta de performance', 'd', 'AcT-4.3.2', 'K3', 'O critério pede 95% das 400 transações em até 3 segundos. Quantas transações, no mínimo, devem atender ao limite?',
    'Noventa e cinco por cento de 400 é 380. Portanto pelo menos 380 transações devem responder em até 3 segundos.',
    380, 0, 'transações', ['400 x 0,95 = 380.'])
  .curta('pontos', 'Norma de qualidade', 'd', 'AcT-4.1.1', 'K1', 'Qual norma ISO define as características de qualidade do produto e a qualidade em uso (informe só o número)?',
    'É a ISO 25010. Ela organiza o modelo de qualidade de produto de software e sistema e o modelo de qualidade em uso.',
    ['25010', 'ISO 25010', 'iso 25010', 'ISO/IEC 25010'], 'É a ISO 25010.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoActT04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
