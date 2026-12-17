(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAct', './estrutura');

  var M = {
    id: 't04', titulo: 'Teste de aceite de requisitos não funcionais: usabilidade, performance e segurança', tipo: 'padrao',
    roteiro: 'Sete caixas de características de qualidade se acendem uma a uma. Depois uma pessoa usuária anda com um celular sob chuva, cercada por quatro placas de análise. A seguir um medidor de tempo de resposta sobe junto com o número de usuários simultâneos, vistos de três ângulos: usuário, negócio e técnica. Por fim um cadeado ganha critérios de acesso mensuráveis.',
    oque: [
      'O teste de aceite deve cobrir requisitos funcionais e não funcionais. Não tratar bem características como desempenho ou usabilidade pode causar insatisfação, perda de vendas, rejeição da solução, riscos de responsabilidade e exposição pública. A ISO 25010 organiza o modelo de qualidade do produto em oito características, das quais o syllabus lista sete não funcionais com suas subcaracterísticas: eficiência de performance, compatibilidade, usabilidade, confiabilidade, segurança, manutenção e portabilidade. A estratégia de teste de aceite deve selecionar e priorizar as que valem para o contexto.',
      'A qualidade em uso, também da ISO 25010, tem cinco características ligadas ao resultado da interação com o sistema: efetividade, eficiência, satisfação, liberdade de risco e cobertura de contexto. Elas são úteis no aceite porque falam da experiência real de quem usa.',
      'Usabilidade é o grau em que usuários específicos atingem metas específicas com eficácia, eficiência e satisfação num contexto de uso. A experiência do usuário (UX) amplia a ideia com fatores estéticos e emocionais. A análise de requisitos de UX tem quatro pilares: análise de usuários, de tarefas, de contexto e da concorrência. Há várias maneiras de testar usabilidade no aceite: avaliações com listas de verificação, revisões de especialistas, passo a passo com pensar em voz alta, avaliações com biometria e análise de arquivos de log. A acessibilidade deve ser considerada nos critérios e nos testes.',
      'Em performance, o teste mede capacidade de resposta e estabilidade sob carga simulada, e pode envolver testes de carga, estresse, resistência e estabilidade. No aceite, quem analisa negócio e quem testa definem critérios objetivos sob três perspectivas: do usuário (tempo percebido), do negócio (usuários simultâneos, tipos de transação e tempos esperados) e técnica (recursos e arquitetura). Em segurança, os requisitos devem integrar-se à análise de riscos, com critérios mensuráveis (autenticação, autorização, criptografia, privacidade) e casos de teste de alto nível; testes mais técnicos ficam com especialistas.'
    ],
    analogia: [
      'Um sistema que só cumpre funções é como um carro que anda, mas é barulhento, lento na ladeira e fácil de roubar. As características não funcionais são o conforto, o desempenho e a trava das portas: quem compra repara nelas logo.',
      'Os quatro pilares de UX são como preparar uma festa: quem vem (usuários), o que farão (tarefas), onde acontece (contexto) e o que a casa vizinha faz de bom (concorrência).'
    ],
    veja: ['Na animação, uma pessoa usa um aplicativo bancário no sol, andando. O brilho dificulta ler o saldo, e o contexto aparece no painel de análise. Em seguida um gráfico de tempo de resposta cruza a linha limite de 3 segundos quando a carga aumenta.'],
    quando: [
      'Use a lista da ISO 25010 para escolher e priorizar as características que importam ao negócio antes de escrever critérios de aceite.',
      'Use critérios objetivos de performance e segurança sempre que os requisitos citarem rapidez, capacidade ou proteção, para evitar julgamentos subjetivos na execução.'
    ],
    pontos: [
      'Sete características não funcionais da ISO 25010: eficiência de performance, compatibilidade, usabilidade, confiabilidade, segurança, manutenção e portabilidade.',
      'Qualidade em uso: efetividade, eficiência, satisfação, liberdade de risco e cobertura de contexto.',
      'Usabilidade mede eficácia, eficiência e satisfação; UX acrescenta fatores estéticos e emocionais.',
      'Quatro pilares de UX: usuários, tarefas, contexto e concorrência.',
      'Testes de usabilidade: listas de verificação, revisão de especialistas, pensar em voz alta, biometria e análise de logs.',
      'Critérios de performance sob três perspectivas: usuário, negócio e técnica; tipos de teste: carga, estresse, resistência e estabilidade.',
      'Segurança entra na análise de riscos, com critérios mensuráveis e casos de teste de alto nível; parte pode ser feita por especialistas.',
      'A oitava característica de produto da ISO/IEC 25010 é a adequação funcional; as outras sete são não funcionais. Exemplos de subcaracterísticas: eficiência de performance trata do comportamento temporal, do uso de recursos e da capacidade; compatibilidade trata de coexistir com outros produtos e de interoperabilidade (trocar informações); confiabilidade inclui maturidade, disponibilidade, tolerância a falhas e capacidade de recuperação; usabilidade inclui adequação de reconhecimento (perceber antes do uso se o produto serve), aprendizado e acessibilidade (por exemplo, botões com rótulo para leitor de tela); segurança inclui confidencialidade e controle de acesso; portabilidade trata da adaptação a ambientes diferentes.',
      'Tipos de teste de performance e seus objetivos: carga verifica o comportamento sob a carga esperada; estresse vai além da carga prevista para achar o ponto de ruptura e ver como o sistema falha e se recupera; resistência (endurance) mantém carga por longo período e revela degradação gradual e vazamento de memória que testes curtos não mostram; pico (spike) simula um aumento súbito e curto de acessos, como de 200 para 5.000 usuários numa promoção relâmpago.'
    ],
    armadilhas: [
      'Escrever "o sistema deve ser rápido" sem número ou condição de carga.',
      'Achar que desempenho é só responsabilidade da equipe de operação, e não do aceite.',
      'Confundir características de qualidade do produto com as de qualidade em uso.',
      'Usar apenas uma perspectiva de performance, como a do usuário, e esquecer negócio e técnica.',
      'Tratar acessibilidade como detalhe e não como parte dos critérios e testes.',
      'Aceitar performance só pela métrica do servidor: 300 ms no servidor não garantem que a tela apareça rápido. O aceite mede também o tempo percebido pelo usuário em condições reais e discute a meta com o negócio.',
      'Confundir eficácia com eficiência na qualidade em uso: se todos concluem o pedido, a eficácia é boa; se levam o dobro do tempo previsto, a eficiência é baixa.'
    ],
    exemplos: [
      'Critério de performance: 95% das consultas respondem em até 3 segundos com 500 usuários simultâneos.',
      'Teste de usabilidade: observar três pessoas usuárias reais fazendo uma compra, pensando em voz alta.',
      'Critério de segurança: após cinco tentativas inválidas de login, a conta é bloqueada por 15 minutos.'
    ],
    caso: {
      situacao: 'Um portal de matrículas foi aprovado nos testes funcionais, mas na abertura das inscrições ficou lento e muitos alunos desistiram.',
      decisao: 'Para o próximo período, negócio e teste definiram critérios de performance sob três perspectivas e um teste de carga com o número de inscrições previsto.',
      resultado: 'O portal foi ajustado antes do período, e a abertura correu sem filas de erro.'
    },
    casos: [
      { situacao: 'Um aplicativo será usado por pessoas idosas ao ar livre.', problema: 'Os testes de laboratório não captam leitura sob sol e dificuldade motora.', solucao: 'Fazer análise de usuários e de contexto e avaliar acessibilidade com usuários reais.', resultado: 'Os critérios de aceite incluem fonte maior e contraste adequado.' },
      { situacao: 'A área de segurança só testa no fim.', problema: 'Requisitos de proteção ficam sem critérios.', solucao: 'Definir critérios mensuráveis de autenticação, autorização e privacidade já nos requisitos.', resultado: 'Os testes de alto nível nascem junto com a análise de riscos.' },
      { situacao: 'Um sistema deve atender muita gente em datas específicas.', problema: 'Não há número de usuários simultâneos.', solucao: 'Levantar com o negócio os picos e escrever critérios de tempo de resposta para essa carga.', resultado: 'O teste de carga reproduz a realidade.' }
    ],
    aprofundamento: [
      'Os testes de performance no aceite costumam ser conduzidos principalmente no aceite operacional, mas quem analisa negócio e quem testa devem participar dos critérios e dos casos de teste. O ciclo de teste, análise e melhoria se repete até a meta ser atingida.',
      'A falta de usabilidade pode levar à frustração, à recusa de uso e, nos casos mais críticos, a lesões. O contexto de uso, como luz, ruído, estresse ou movimento, altera muito a experiência.',
      'Métodos de usabilidade: o teste com usuários representativos, observando tarefas reais, dá evidência direta de onde está a dificuldade (por exemplo, idosos travando na finalização da compra); a avaliação heurística é feita por especialistas com princípios reconhecidos e não exige usuários; questionários de satisfação complementam. Etapas do teste com usuários: definir objetivos e tarefas, recrutar usuários representativos, observar a execução e analisar as dificuldades propondo melhorias. Etapas do teste de performance: definir metas, planejar o teste e o ambiente, executar a carga e analisar contra as metas.',
      'Papel do testador de aceite em segurança: transformar requisitos do negócio em critérios verificáveis (bloqueio após cinco tentativas, mensagens que não vazam dados), criar cenários de abuso e acionar especialistas para testes aprofundados; ele não assume sozinho todo o teste de segurança. Contas: 95% de 400 transações são 380; 950 de 1.000 respostas na meta são 95%; 400 usuários com 2 requisições por segundo geram 800 requisições por segundo.'
    ],
    revisao: [
      'Quais são as três perspectivas dos critérios de aceite de performance? Usuário, negócio e técnica. São a do usuário, a do negócio e a técnica. Os critérios devem tratar as três.',
      'Qual item faz parte das características de qualidade em uso da ISO 25010? Satisfação. Satisfação é uma das cinco características: efetividade, eficiência, satisfação, liberdade de risco e cobertura de contexto. Elas descrevem o resultado da interação com o sistema.',
      'Com que três qualidades a usabilidade é definida pela ISO 25010? Eficácia, eficiência e satisfação. Usuários específicos atingem metas específicas com eficácia, eficiência e satisfação num contexto de uso. O contexto é parte da definição.',
      'Qual lista contém tipos de teste de performance citados no syllabus? Carga, estresse, resistência e estabilidade. Testes de carga, estresse, resistência e estabilidade estão entre os tipos. Cada um mede algo diferente do sistema sob carga.',
      'Por que critérios de aceite de segurança precisam ser definidos? Para tornar os requisitos de segurança verificáveis objetivamente. Porque os requisitos de segurança devem ser verificáveis de forma objetiva. Critérios mensuráveis, como autenticação e autorização, permitem casos de teste de alto nível.',
      'O requisito diz "a busca deve ser rápida". A equipe precisa de um critério de aceite. Qual critério de aceite é adequado? 95% das buscas respondem em até 2 segundos com 300 usuários simultâneos. O critério deve ser objetivo, com tempo, carga e percentual. Assim evita-se avaliação subjetiva da performance na execução do teste.',
      'Um aplicativo de entregas será usado por motoristas em movimento, sob sol forte, com uma mão livre. Qual pilar de análise de UX descreve essa preocupação? Análise de contexto. Esse é o pilar de análise de contexto, que considera luz, movimento e condições físicas e psicológicas. Dispositivos e plataformas também entram.',
      'Falso: o teste de aceite deve se limitar aos requisitos funcionais. O aceite deve cobrir requisitos funcionais e não funcionais. Falhas em características como desempenho e usabilidade levam à rejeição da solução.',
      'Pilares da análise de requisitos de UX: Análise de usuários; Análise de tarefas; Análise da concorrência. São análise de usuários, de tarefas, de contexto e da concorrência. Orçamento e linguagem de programação não são pilares.',
      'Métodos de teste de usabilidade o syllabus cita: Revisão por especialistas em usabilidade; Pensar em voz alta; Análise de arquivos de log. Listas de verificação, revisões de especialistas, pensar em voz alta, biometria e análise de logs estão entre os métodos. Sorteio não é método.',
      'Ordem correta (o ciclo de melhoria de performance): Executar o teste de performance com carga simulada; depois Analisar os resultados contra os requisitos; depois Modificar a arquitetura, se necessário; depois Repetir até atingir a meta. Primeiro se testa sob carga, depois se analisam os resultados, em seguida modifica-se a arquitetura se preciso e se repete até atingir a meta. O ciclo é iterativo.',
      'Associação (cada subcaracterística à sua característica): Comportamento temporal corresponde a Eficiência de performance; Acessibilidade corresponde a Usabilidade; Confidencialidade corresponde a Segurança. Comportamento temporal pertence à eficiência de performance, acessibilidade pertence à usabilidade e confidencialidade pertence à segurança. A associação ajuda a escolher o que testar.',
      'O tempo de resposta percebido reflete a perspectiva do usuário. Do ponto de vista do usuário, o tempo de resposta percebido reflete a experiência. Do ponto de vista do negócio, importam usuários simultâneos e tipos de transação.',
      'O critério pede 95% das 400 transações em até 3 segundos. Quantas transações, no mínimo, devem atender ao limite? Resposta: 380. Noventa e cinco por cento de 400 é 380. Portanto pelo menos 380 transações devem responder em até 3 segundos.',
      'Qual norma ISO define as características de qualidade do produto e a qualidade em uso (informe só o número)? 25010. É a ISO 25010. Ela organiza o modelo de qualidade de produto de software e sistema e o modelo de qualidade em uso.',
      'Qual norma define o modelo de características de qualidade de produto de software usado como referência no aceite? ISO/IEC 25010. A ISO/IEC 25010 define características como adequação funcional, eficiência de desempenho, usabilidade e segurança. Serve de lista de verificação para requisitos não funcionais.',
      'Qual alternativa descreve a característica eficiência de desempenho da ISO 25010? Tempo de resposta, uso de recursos e capacidade. Ela trata do comportamento no tempo, do uso de recursos e da capacidade do produto sob determinadas condições. É a base dos testes de performance.',
      'O que a característica compatibilidade da ISO 25010 abrange? Coexistir e trocar informações com outros sistemas. Abrange a coexistência com outros produtos no mesmo ambiente e a interoperabilidade, ou seja, a troca de informações com outros sistemas. Ambas importam no aceite de integrações.',
      'O que a qualidade em uso mede? Os resultados do uso real, como eficácia e satisfação. Mede o efeito do produto na experiência real do usuário em um contexto, por meio de eficácia, eficiência, satisfação, ausência de riscos e cobertura de contexto. É avaliada no aceite com usuários.',
      'Qual característica de usabilidade trata de o usuário reconhecer se o produto é adequado à sua necessidade? Adequação de reconhecimento. A adequação de reconhecimento permite ao usuário perceber, antes do uso, se o produto serve ao que precisa. Outras subcaracterísticas incluem facilidade de aprendizado e acessibilidade.',
      'Por que o contexto de uso é importante na usabilidade? A usabilidade depende de usuários, objetivos e ambiente. A usabilidade depende de quem usa, com qual objetivo e em qual ambiente, e o mesmo produto pode ser fácil em um contexto e difícil em outro. Por isso os testes consideram usuários reais.',
      'Qual método avalia a usabilidade observando usuários realizando tarefas típicas? Teste de usabilidade com observação de tarefas. O teste de usabilidade com usuários observa tarefas reais e registra dificuldades. Questionários e avaliações heurísticas complementam o método.',
      'O que é uma avaliação heurística de usabilidade? Especialistas avaliam a interface com princípios de usabilidade. Especialistas examinam a interface com base em princípios reconhecidos de usabilidade e apontam problemas. Não exige usuários, o que a torna rápida e barata.',
      'O que verifica um teste de carga? O comportamento sob a carga esperada. Verifica o comportamento do sistema sob uma carga esperada, como o número usual de usuários simultâneos. Compara tempos de resposta e uso de recursos com as metas.',
      'Qual é o objetivo do teste de estresse? Achar o ponto de ruptura e ver como o sistema falha e se recupera. O teste de estresse leva o sistema além da carga prevista para achar o ponto de ruptura e avaliar como ele falha e se recupera. Mostra a margem de segurança.',
      'O que o teste de resistência (endurance) procura revelar? Degradação gradual e vazamentos em uso prolongado. Ele mantém uma carga por longo período para detectar problemas que se acumulam, como vazamento de memória e degradação gradual. Um teste curto não os mostraria.',
      'Por que o aceite de performance considera a perspectiva do usuário além das métricas técnicas? Porque a percepção de rapidez do usuário pode diferir da métrica técnica. O que importa ao negócio é a percepção de rapidez do usuário, que pode diferir do tempo de servidor. Medir só o servidor pode esconder lentidão percebida.',
      'Qual é o papel típico do testador de aceite em segurança? Verificar requisitos de segurança e colaborar com especialistas. Ele verifica se os requisitos de segurança do negócio estão atendidos e colabora com especialistas para aprofundar as verificações. Não precisa ser especialista para levantar cenários de abuso.',
      'Qual característica da ISO 25010 trata de o sistema operar sem falhas e se recuperar delas? Confiabilidade. A confiabilidade inclui maturidade, disponibilidade, tolerância a falhas e capacidade de recuperação. Interessa muito ao aceite de sistemas críticos.',
      'Uma loja online vai fazer uma promoção relâmpago e espera que, em poucos minutos, o número de usuários simultâneos salte de 200 para 5.000 e volte ao normal. Qual tipo de teste de performance é o mais adequado? Teste de pico com aumento súbito de carga. O teste de pico (spike) simula um aumento súbito e curto de acessos e verifica como o sistema reage e se recupera. É o que reproduz o cenário descrito.',
      'Usuários mais velhos relatam dificuldade para finalizar a compra no aplicativo, mas a equipe não sabe em que ponto a dificuldade ocorre. Qual é a melhor estratégia de avaliação? Teste de usabilidade com observação dos usuários na tarefa de compra. Observar usuários reais executando as tarefas dá evidência direta das dificuldades e permite corrigir a interface. Questionários posteriores complementam o que foi observado.',
      'O tempo de resposta do servidor é de 300 ms, mas os usuários reclamam que a tela demora a mostrar o resultado. O que o testador de aceite deve fazer? Medir o tempo percebido pelo usuário em condições reais. Deve avaliar também o tempo percebido pelo usuário, em condições reais, e discutir com o negócio a meta adequada. A métrica do servidor sozinha não representa a experiência.',
      'O negócio exige que contas sejam bloqueadas após cinco tentativas de login falhas, e a equipe quer saber como aceitar isso. Qual é a contribuição do testador de aceite? Criar critérios verificáveis para o bloqueio e envolver especialistas quando necessário. Ele transforma o requisito em critérios verificáveis, como bloqueio após tentativas e mensagens sem vazar dados, e aciona especialistas para testes mais profundos. Assim a segurança entra no aceite.',
      'Em um teste de aceite com usuários, todos concluíram o pedido, mas levaram em média o dobro do tempo previsto. Qual característica da qualidade em uso o resultado ilustra? Boa eficácia e baixa eficiência. A eficiência mede o esforço de recursos para alcançar o objetivo, aqui o tempo gasto na tarefa. A eficácia, por outro lado, trata de completar a tarefa.',
      'O sistema funciona bem nos testes curtos, mas após dois dias em produção ele fica lento e precisa ser reiniciado por falta de memória. Qual tipo de teste teria revelado o problema antes? Teste de resistência (endurance). Um teste de resistência, com carga mantida por horas, mostraria o consumo crescente de memória. Testes curtos de carga não duram o suficiente.',
      'Usuários cegos não conseguem usar o sistema porque os botões não têm rótulo para leitor de tela. Qual característica de usabilidade está em risco? Acessibilidade. A acessibilidade garante que pessoas com diferentes capacidades possam usar o produto, por exemplo com leitores de tela. Ela é subcaracterística da usabilidade.',
      'Características de qualidade de produto da ISO 25010: Confiabilidade; Segurança; Portabilidade. A norma lista adequação funcional, eficiência de desempenho, compatibilidade, usabilidade, confiabilidade, segurança, manutenibilidade e portabilidade. Retorno sobre investimento não é uma delas.',
      'Tipos de teste de performance: Teste de carga; Teste de estresse; Teste de resistência. Teste de carga, de estresse e de resistência são tipos usuais. Teste de instalação não é teste de performance.',
      'Métodos para avaliar usabilidade: Teste com usuários; Questionários de satisfação; Avaliação heurística. Teste com usuários, questionários e avaliação heurística são métodos conhecidos. A análise estática do código não avalia a experiência do usuário.',
      'Atividades de segurança cabem ao aceite colaborativo: Verificar requisitos de segurança do negócio; Criar cenários de abuso; Acionar especialistas quando necessário. O aceite verifica requisitos de segurança do negócio, cria cenários de abuso e aciona especialistas quando preciso. Assumir toda a segurança sozinho e sem apoio não é esperado.',
      'Ajudam a definir metas de performance no aceite: Tempo de resposta aceitável para o usuário; Volume esperado de usuários; Critérios mensuráveis. Metas se baseiam em necessidades do negócio e do usuário, como tempo aceitável e número de usuários, e em medições claras. Metas vagas não são verificáveis.',
      'Falso: a usabilidade independe do perfil dos usuários. A usabilidade depende do contexto, incluindo quem usa e para quê. O mesmo produto pode ser fácil para um grupo e difícil para outro.',
      'Verdadeiro: o teste de estresse aplica carga acima do esperado para achar o ponto de ruptura. O objetivo é ver como o sistema falha e se recupera além dos limites previstos. Isso orienta decisões de capacidade.',
      'Falso: o testador de aceite deve assumir sozinho todo o teste de segurança, sem apoio de especialistas. O testador verifica os requisitos de negócio e escala quando necessário, trabalhando com especialistas. Testes aprofundados exigem competência específica.',
      'Ordem correta (as etapas de um teste de performance): Definir metas de performance; depois Planejar o teste e o ambiente; depois Executar a carga; depois Analisar os resultados contra as metas. Define-se a meta, planeja-se o teste, executa-se a carga e analisa-se o resultado contra a meta. A análise pode gerar novo ciclo.',
      'Ordem correta (as etapas de um teste de usabilidade com usuários): Definir objetivos e tarefas; depois Recrutar usuários representativos; depois Observar a execução das tarefas; depois Analisar as dificuldades e propor melhorias. Define-se o objetivo, recrutam-se usuários, executam-se as tarefas com observação e analisam-se as dificuldades. Os achados alimentam melhorias.',
      'Associação (cada teste de performance ao seu objetivo): Teste de carga corresponde a Verificar o comportamento sob a carga esperada; Teste de estresse corresponde a Achar o ponto de ruptura além da carga prevista; Teste de resistência corresponde a Detectar degradação em uso prolongado.',
      'Associação (a característica da iso 25010 ao seu foco): Usabilidade corresponde a Facilidade de uso e acessibilidade; Segurança corresponde a Proteção de dados e controle de acesso; Portabilidade corresponde a Adaptação a diferentes ambientes. Cada característica trata de um aspecto diferente da qualidade do produto.',
      'O teste de carga usa a carga esperada e o de estresse vai além dela. O teste de carga usa a carga esperada. O de estresse vai além dela.',
      'A usabilidade depende do contexto de uso, que inclui os usuários e o ambiente. A usabilidade depende de quem usa e de onde usa. Por isso se fala em contexto de uso.',
      'Em um teste de carga, 1.000 requisições foram feitas e 950 responderam em menos de 2 segundos. Qual percentual respondeu dentro da meta? Resposta: 95. Divide-se 950 por 1.000, o que dá 0,95. Logo, 95% das requisições atenderam à meta.',
      'Um teste simula 400 usuários simultâneos, cada um fazendo 2 requisições por segundo. Qual é a carga total em requisições por segundo? Resposta: 800. Multiplicam-se os usuários pela taxa individual. São 400 x 2 = 800 requisições por segundo.',
      'Qual é o número da norma ISO/IEC que define as características de qualidade de produto de software usadas no aceite? 25010. É a ISO/IEC 25010, que descreve o modelo de qualidade do produto e de qualidade em uso. É a referência para requisitos não funcionais.',
      'Como se chama o teste de performance que simula um aumento súbito e curto de carga? Responda em inglês. spike. É o teste de spike, ou de pico. Mostra a reação do sistema a variações bruscas.',
      'Qual característica da ISO 25010 trata da facilidade de uso e de aprendizado do produto? usabilidade. É a usabilidade, que inclui subcaracterísticas como aprendizado e acessibilidade. É central no aceite com usuários.'
    ],
    dicas: [
      'Memorize os quatro pilares de UX: usuários, tarefas, contexto, concorrência.',
      'Para performance, lembre as três perspectivas: usuário, negócio e técnica.',
      'Separe a lista das sete características de produto da lista das cinco de qualidade em uso.'
    ],
    pratique: { texto: 'Escolha uma funcionalidade e escreva um critério de aceite mensurável para cada uma: usabilidade, performance e segurança. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'act'; })[0], 4, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaActT04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
