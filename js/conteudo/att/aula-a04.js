(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAtt', './estrutura');

  var M = {
    id: 'a04', titulo: 'Automação de teste: técnicas e nível certo', tipo: 'padrao',
    roteiro: 'Uma tabela de dados alimenta um único script, que roda repetidamente com cada linha. Depois palavras-chave coloridas se encaixam como blocos de montar para compor um teste legível. Por fim um medidor de automação sobe e desce enquanto benefícios e limites se equilibram numa balança, e um conjunto de testes cresce a cada iteração.',
    oque: [
      'No teste orientado por dados, a lógica do teste fica separada dos dados: o mesmo procedimento roda várias vezes com linhas diferentes de uma tabela. Isso reduz o esforço de criar e manter testes com passos idênticos e entradas diferentes, facilita ajustar a cobertura e permite que pessoas menos técnicas leiam os dados. Tabelas costumam ser planilhas ou arquivos de texto.',
      'No teste orientado por palavras-chave, define-se um vocabulário de termos do domínio (as palavras-chave) para escrever os procedimentos de teste, o que melhora legibilidade, compreensão e manutenção. Os estilos incluem lista, BDD e DSL (linguagem específica de domínio). As limitações incluem a necessidade de uma estrutura de execução, o esforço de implementar palavras-chave estáveis, o bom desenho do conjunto de palavras e a gestão do glossário.',
      'A automação de teste não é um objetivo em si, mas uma estratégia a serviço dos objetivos de teste, e deve se alinhar à abordagem de teste (analítica, baseada em modelo, metódica, compatível com processo, reativa, dirigida e contra regressão). O nível certo de automação equilibra benefícios (cobertura repetível, execução mais rápida, mais frequência de implantação) contra limitações (esforço de manutenção, testes lentos, falsos positivos e negativos) e desafios como o crescimento do conjunto, o tempo de desenvolvimento e execução e a disponibilidade de pessoal.'
    ],
    analogia: [
      'O teste orientado por dados é como uma máquina de lavar com um único programa que você usa com cargas diferentes: a lógica é a mesma e o que muda é o conteúdo. As palavras-chave são blocos de montar com nomes claros: qualquer pessoa compõe uma construção sem saber como cada bloco foi fabricado.',
      'Decidir o nível de automação é como decidir quantas tarefas de casa entregar a um robô de limpeza: ele economiza tempo no que é repetitivo, mas exige manutenção e não percebe tudo que uma pessoa percebe.'
    ],
    veja: ['Na animação, uma tabela de 5 linhas de cartões e valores roda por um mesmo script de pagamento, gerando 5 execuções. Em seguida, as palavras-chave "Abrir loja", "Adicionar produto" e "Pagar" montam um teste legível. Por fim, uma balança pesa benefícios e limites enquanto o relógio da implantação acelera.'],
    quando: [
      'Use teste orientado por dados quando vários casos têm os mesmos passos e mudam só as entradas. Use palavras-chave quando a legibilidade para negócio e a manutenção do conjunto forem prioridade, tendo estrutura e disciplina de glossário.',
      'Defina o nível de automação a partir da velocidade de implantação, do risco e do contexto: a implantação contínua exige automação suficiente, inclusive de integração e sistema, mas pode ainda precisar de testes manuais.'
    ],
    pontos: [
      'Orientado por dados: separa lógica e dados; tabelas em planilhas ou arquivos de texto; ajusta a cobertura mudando linhas.',
      'Orientado por palavras-chave: vocabulário do domínio; estilos lista, BDD e DSL; melhora legibilidade e manutenção; exige estrutura e glossário.',
      'Palavras-chave podem ser aplicadas em toda a pirâmide de teste, mas podem adicionar abstração desnecessária aos testes de unidade.',
      'A automação de teste é estratégia, não objetivo; vai além da execução (ambiente, dados, comparação de resultados).',
      'Abordagens: analítica (BDD e ATDD), baseada em modelo, metódica (checklists), compatível com processo, reativa, dirigida e contra regressão.',
      'Desafios: volume do conjunto, tempo de desenvolvimento e de execução dos testes, disponibilidade de pessoal.',
      'Benefícios: cobertura repetível, execução mais rápida, maior frequência de implantação; limitações: esforço de manutenção, testes de sistema e desempenho demorados e testes que falham por vários motivos.',
      'Nomes equivalentes: orientado por dados também é chamado dirigido por dados (data-driven); orientado por palavras-chave é dirigido por palavras-chave (keyword-driven). No data-driven cada linha da tabela costuma ser um caso de teste, com entradas e resultado esperado, e o script roda uma vez por linha. Mais casos entram só incluindo linhas, sem mexer no script.',
      'Limitação do data-driven: o script continua sendo código, exige habilidade técnica, e a lógica é a mesma para todas as linhas. Script linear é a abordagem simples de passos fixos escritos em sequência.',
      'Palavras-chave de alto nível expressam ações do negócio (realizar pedido); de baixo nível expressam interações técnicas (clicar num elemento). Cada palavra-chave é implementada em código e reutilizada, e pessoas sem programação podem compor e ler os testes. Construção: identificar ações do negócio, definir as palavras-chave, implementá-las em código e compor os testes.',
      'Falso positivo: o teste reporta falha mas o sistema está correto (defeito no script, no ambiente ou nos dados). Falso negativo: o teste passa embora exista defeito, por verificação insuficiente. Teste instável: o resultado varia sem mudança no código.',
      'Pirâmide de automação: muitos testes de baixo nível (rápidos e baratos) e poucos de interface (lentos e frágeis). Para reduzir uma suíte lenta, priorize os testes rápidos, paralelize e deixe os lentos para etapas posteriores.'
    ],
    armadilhas: [
      'Achar que orientado por dados e orientado por palavras-chave são a mesma coisa: um separa os dados, o outro define um vocabulário de passos.',
      'Reinventar a estrutura de execução de palavras-chave do zero em vez de usar uma existente.',
      'Achar que automatizar tudo é sempre melhor: a frequência de lançamento deve acompanhar as necessidades dos usuários.',
      'Esquecer que um teste automatizado aprovado pode ser não confiável (falso negativo) e um reprovado pode ser falso positivo.',
      'Tratar a automação como só execução de testes: ela também apoia ambiente, dados e comparação de resultados.',
      'Suíte que falha de forma intermitente faz a equipe ignorar resultados. Trate o teste instável assim: identificar, isolar da suíte principal, investigar e corrigir a causa e reintegrar. Não basta reexecutar até passar; um teste que falha sempre às segundas por dados que mudam no fim de semana pede investigar a dependência de dados.',
      'A escolha da abordagem de automação depende dos objetivos, das habilidades da equipe, do tipo de aplicação e da manutenibilidade; não há abordagem única melhor. Equipe com poucos programadores pode aproveitar palavras-chave e ferramentas de baixo código.',
      'A automação não elimina testes manuais e exploratórios nem garante ausência de defeitos: ela automatiza a verificação repetitiva com feedback rápido e libera tempo para exploração e julgamento.'
    ],
    exemplos: [
      'Uma tabela com 20 combinações de login (usuário, senha, resultado esperado) alimenta um único script.',
      'Um teste no estilo BDD usa palavras-chave como partes executáveis da sentença: "Dado que o cliente está logado".',
      'Uma equipe corta testes de interface lentos e reforça testes de API para manter a integração contínua rápida.'
    ],
    caso: {
      situacao: 'Uma equipe tinha 40 scripts quase idênticos para validar regras de frete, e cada mudança de regra exigia editar todos.',
      decisao: 'Separou a lógica dos dados com uma tabela orientada por dados e criou palavras-chave de negócio para os passos comuns, documentadas num glossário.',
      resultado: 'A manutenção caiu para ajustar linhas da tabela, e o pessoal de negócio passou a revisar os casos.'
    },
    casos: [
      { situacao: 'O mesmo fluxo precisa ser testado com 60 combinações de dados.', problema: 'Criar 60 scripts seria caro e frágil.', solucao: 'Usar teste orientado por dados com uma tabela de 60 linhas.', resultado: 'Um único procedimento cobre todas as combinações.' },
      { situacao: 'Os scripts automatizados são ilegíveis para o cliente.', problema: 'O cliente não consegue validar os critérios de aceite.', solucao: 'Adotar palavras-chave e estilo BDD ou DSL.', resultado: 'Os procedimentos ficam legíveis e viram documentação viva.' },
      { situacao: 'A suíte automatizada cresce a cada iteração e atrasa a implantação.', problema: 'O tempo de execução e a manutenção aumentam.', solucao: 'Refatorar testes, priorizar por risco e equilibrar o nível de automação.', resultado: 'A suíte continua útil sem travar as entregas.' }
    ],
    aprofundamento: [
      'Em projetos grandes, raramente existe uma única estratégia de automação. Parte do esforço pode ficar em equipes fora das equipes de iteração, que oferecem a estrutura de regressão como serviço. Isso funciona quando o serviço ajuda as equipes a focar seus objetivos imediatos, mas transfere parte do controle do compromisso.',
      'Para equilibrar benefícios e limitações, a equipe pode minimizar o conjunto com priorização e análise de risco (aumentando o risco por testar menos) ou automatizar o máximo possível. A frequência de lançamentos deve corresponder às necessidades dos usuários, pois muitas versões em pouco tempo podem desagradar mais do que um ritmo mais lento.',
      'Muitos scripts quase idênticos que só mudam valores digitados (por exemplo, 40) indicam que os dados devem sair do script para uma tabela, deixando o script genérico.',
      'Contas comuns: 24 linhas de 15 segundos são 360 segundos, ou 6 minutos; 25 linhas de 4 segundos são 100 segundos; 50 falsos positivos em 200 falhas são 25%.'
    ],
    revisao: [
      'Qual é a ideia básica do teste orientado por dados? Separar a lógica do teste dos dados, rodando o procedimento com várias linhas. A ideia é separar a lógica do teste dos dados de teste. O mesmo procedimento roda várias vezes com linhas diferentes de uma tabela.',
      'Qual conjunto lista estilos de escrita de procedimentos orientados por palavras-chave? Lista, BDD e DSL. Os estilos citados são lista, BDD e DSL. Todos usam palavras-chave como base.',
      'Qual é um benefício das palavras-chave para equipes ágeis? Padronizam o vocabulário e melhoram a legibilidade. Elas padronizam o vocabulário da equipe e deixam os procedimentos mais legíveis para clientes. Isso reduz mal-entendidos.',
      'Por que o volume do conjunto de testes é um desafio da automação ágil? O conjunto cresce a cada iteração, aumentando esforço e tempo. A cada iteração entram novas funcionalidades e, por padrão, mais casos de teste. Com isso crescem o esforço e o tempo para manter, preparar e executar o conjunto.',
      'O que é um falso positivo em teste automatizado? Teste que falha por causa não relacionada à qualidade do produto. É um teste automatizado que falha por um motivo não relacionado à qualidade do produto. Já um teste que passa mas não é confiável é um falso negativo.',
      'Uma equipe precisa testar o cálculo de frete com 80 combinações de peso, região e prazo, sempre com os mesmos passos. Qual técnica é a mais adequada? Teste orientado por dados com uma tabela de entradas. Muitos casos com passos idênticos e entradas diferentes são o cenário típico do teste orientado por dados. Ele mantém um único procedimento e uma tabela de dados.',
      'O cliente quer revisar os testes automatizados, mas não entende o código dos scripts. Qual técnica atende melhor à necessidade? Teste orientado por palavras-chave, no estilo BDD ou DSL. Palavras-chave, em estilo BDD ou DSL, deixam os testes legíveis para o negócio. Isso formaliza critérios de aceite sem perder a linguagem natural.',
      'Falso: a automação de teste é um objetivo de teste em si. A automação é uma estratégia que ajuda a cumprir objetivos maiores, como eficiência e descoberta antecipada de defeitos. Não é um fim em si.',
      'São limitações ou armadilhas do teste orientado por palavras-chave: Necessidade de uma estrutura de execução apropriada; Implementar palavras-chave estáveis exige experiência; Necessidade de gerenciar o glossário de palavras-chave. Exige estrutura de execução, implementação estável de palavras-chave e gestão do glossário. Ter uma única palavra-chave não é uma limitação.',
      'Benefícios da automação de teste para o ritmo de implantação: Nível definido e repetível de cobertura a cada ciclo; Redução do tempo de execução dos testes; Menores limites para maior frequência de implantação. Ela garante cobertura repetível e reduz o tempo de execução. Também permite maior frequência de implantação.',
      'Ordem correta (um raciocínio coerente para definir o nível de automação): Entender o contexto e a velocidade de implantação; depois Pesar benefícios e limitações da automação; depois Definir o conjunto a automatizar, priorizando por risco; depois Monitorar e refatorar o conjunto continuamente. Primeiro reconhece-se o contexto, depois pesam-se benefícios e limitações, depois define-se o escopo e por fim monitora-se e refatora-se. A estratégia evolui com o projeto.',
      'Associação (cada abordagem de teste ao uso da automação descrito no syllabus): Analítica corresponde a BDD e ATDD produzem testes automatizados em paralelo à história; Metódica corresponde a Checklists de teste automatizado executam um conjunto estável; Contra regressão corresponde a Conjunto grande, estável e crescente de testes automatizados. A automação se adapta a cada abordagem: BDD e ATDD na analítica, checklists na metódica e conjunto crescente na contra regressão. Entender isso ajuda a alinhar a automação à estratégia.',
      'No teste orientado por dados, a lógica fica separada da tabela, e no orientado por palavras-chave usa-se um vocabulário do domínio. O teste orientado por dados separa a lógica dos dados, e o orientado por palavras-chave usa um vocabulário do domínio. Ambos reduzem a manutenção.',
      'Um script orientado por dados roda uma vez por linha de uma tabela com 24 linhas, e cada execução leva 15 segundos. Quantos minutos leva rodar toda a tabela? Resposta: 6. Multiplicando 24 linhas por 15 segundos obtemos 360 segundos. Dividindo por 60 chegamos a 6 minutos.',
      'Qual sigla designa a linguagem formal, baseada em palavras-chave, específica de um domínio de negócio? DSL. A sigla é DSL, de Domain-Specific Language, ou linguagem específica de domínio. É um dos estilos de escrever procedimentos orientados por palavras-chave.',
      'Qual é a ideia central do teste dirigido por dados (data-driven)? Um script executado com vários conjuntos de dados externos. O mesmo script de teste é executado várias vezes com conjuntos diferentes de dados, mantidos fora do código, como em planilhas ou arquivos. Isso amplia a cobertura sem duplicar scripts.',
      'Qual benefício a separação entre dados e script traz? Acrescentar casos sem mexer no script. Permite acrescentar casos apenas incluindo linhas de dados, sem alterar o script, e facilita a manutenção. Também facilita que não programadores contribuam com dados.',
      'Qual é uma limitação do teste dirigido por dados? O script exige conhecimento técnico e a lógica é a mesma para todas as linhas. O script continua sendo código e exige habilidade técnica para criar e manter, e o volume de dados pode ser grande. A lógica do teste continua igual para todas as linhas.',
      'O que representa cada linha de uma tabela de dados em um teste data-driven? Um caso de teste com entradas e resultado esperado. Cada linha representa um caso de teste, com entradas e, em geral, o resultado esperado. O script é executado uma vez por linha.',
      'Qual é a ideia central do teste dirigido por palavras-chave (keyword-driven)? Testes escritos com palavras-chave de ação implementadas em código. Os testes são escritos como sequências de palavras-chave que representam ações do negócio, e cada palavra-chave é implementada em código por especialistas. Isso torna os testes legíveis para o negócio.',
      'Qual benefício as palavras-chave oferecem ao negócio? Pessoas sem programação conseguem compor e ler os testes. Pessoas sem conhecimento de programação podem compor e ler testes usando palavras-chave em linguagem de negócio. A reutilização reduz a duplicação.',
      'Qual é uma limitação do teste por palavras-chave? Exige esforço para criar e manter a biblioteca de palavras-chave. Criar e manter a biblioteca de palavras-chave exige esforço e disciplina, e um conjunto mal desenhado fica confuso. Mudanças na aplicação exigem ajustar as implementações.',
      'Como se distinguem palavras-chave de alto e de baixo nível? Alto nível: ações de negócio; baixo nível: interações técnicas. As de alto nível expressam ações do negócio, como realizar pedido, e as de baixo nível expressam interações técnicas, como clicar em um elemento. As de alto nível podem ser compostas por baixas.',
      'O que deve orientar a escolha entre as abordagens de automação? Objetivos, habilidades da equipe e manutenibilidade. A escolha considera os objetivos, as habilidades da equipe, o tipo de aplicação e a manutenibilidade esperada. Não há abordagem única melhor para todos os casos.',
      'Qual é o papel da automação em testes ágeis? Fornecer feedback rápido na verificação repetitiva. Automatizar a verificação repetitiva e fornecer feedback rápido, liberando tempo para testes que exigem exploração e julgamento. Não substitui todo teste manual.',
      'Qual é um benefício de automatizar testes em projetos ágeis? Execução rápida e repetível, com feedback frequente. A execução rápida e repetível dos testes de regressão a cada mudança dá feedback frequente e aumenta a confiança. Reduz também o esforço repetitivo.',
      'O que é um falso positivo em automação de testes? Falha reportada pelo teste mesmo com o sistema correto. É uma falha reportada pelo teste automatizado quando, na verdade, o sistema está correto, por defeito do script, do ambiente ou dos dados. Gera trabalho e desconfiança.',
      'O que é um falso negativo na automação de testes? Teste que passa apesar de existir um defeito. É um teste que passa embora exista um defeito, geralmente por verificação insuficiente. Dá uma falsa sensação de segurança.',
      'Qual desafio o aumento do número de testes automatizados traz? Mais tempo de execução e manutenção, exigindo priorização. Mais testes aumentam o tempo de execução e o esforço de manutenção, exigindo priorização e boa estrutura. Sem cuidado, a suíte se torna lenta e instável.',
      'O que a pirâmide de automação sugere? Muitos testes de baixo nível e poucos de interface. Sugere muitos testes automatizados de baixo nível, rápidos e baratos, e poucos de interface, lentos e frágeis. Isso equilibra custo e confiança.',
      'Uma função de cálculo de frete precisa ser verificada com 60 combinações de peso, região e tipo de entrega. Qual abordagem de automação é a mais adequada? Teste dirigido por dados com uma tabela de combinações. O teste dirigido por dados permite executar o mesmo script com várias combinações de entrada, apenas acrescentando linhas à tabela. Escrever um script por combinação seria inviável.',
      'Analistas de negócio querem montar e ler os testes automatizados sem programar, e a equipe técnica pode manter a infraestrutura. Qual abordagem é a mais adequada? Teste dirigido por palavras-chave. O teste por palavras-chave permite que analistas componham testes com ações de negócio, enquanto especialistas implementam as palavras. Isso aproxima negócio e automação.',
      'A suíte automatizada falha em 10% das execuções por motivos diferentes, e a equipe passou a ignorar os resultados. Qual medida ajuda a restaurar a confiança? Investigar e estabilizar os testes instáveis, isolando-os até a correção. Isolar ou corrigir os testes instáveis, identificar suas causas, como tempo e dados compartilhados, e mantê-los fora do pipeline principal até serem estabilizados. Ignorar as falhas corrói a confiança.',
      'A suíte automatizada leva 3 horas e atrasa o feedback aos desenvolvedores. O que ajuda a reduzir o tempo? Paralelizar e priorizar os testes rápidos antes dos lentos. Priorizar testes rápidos de baixo nível, paralelizar a execução e deixar os mais lentos para etapas posteriores reduz o tempo de feedback. Remover cobertura importante não é solução.',
      'Uma equipe com poucos programadores quer iniciar a automação de testes de aceite. O que deve pesar na escolha? As habilidades da equipe e a manutenibilidade. As habilidades da equipe pesam muito: palavras-chave e ferramentas de baixo código podem aproveitar o conhecimento do negócio, com apoio técnico. Escolher uma abordagem fora da capacidade da equipe gera falhas.',
      'O time tem 40 scripts quase idênticos, que só mudam os valores digitados. Que mudança reduz o esforço de manutenção? Separar os dados do script e usar uma tabela de dados. Mover os dados para fora do script, em uma tabela, e deixar o script genérico reduz a duplicação. Basta incluir linhas novas para novos casos.',
      'Um teste falha toda segunda-feira por causa de uma dependência de dados que muda no fim de semana. Qual deve ser a primeira ação? Investigar e corrigir a dependência de dados. Investigar a causa raiz, que pode ser o script, o ambiente ou os dados, e corrigi-la, em vez de reexecutar até passar. Isso evita a perda de confiança.',
      'Sobre o teste dirigido por dados são corretas: Dados separados do script; Mesmo script com vários conjuntos de dados; Cada linha costuma ser um caso. Os dados ficam separados do script, que é reaproveitado para várias linhas. Cada linha costuma ser um caso de teste.',
      'Sobre o teste por palavras-chave são corretas: Representam ações; São reutilizáveis; O negócio pode compor testes com elas. As palavras-chave representam ações, são implementadas em código e podem ser reutilizadas. O negócio pode compor testes com elas.',
      'Benefícios da automação em contextos ágeis: Feedback rápido; Regressão repetível; Menos esforço manual repetitivo. Feedback rápido, regressão repetível e menos trabalho manual repetitivo são benefícios. Ausência de defeitos não é garantida.',
      'Desafios comuns da automação: Manutenção dos scripts; Testes instáveis; Aumento do tempo de execução. Manutenção dos scripts, testes instáveis e crescimento do tempo de execução são desafios. A automação não é gratuita.',
      'Influenciam a escolha da abordagem de automação: Objetivos da automação; Habilidades da equipe; Manutenibilidade. Objetivos, habilidades da equipe e manutenibilidade influenciam a escolha. A cor do logotipo da ferramenta não influencia.',
      'Verdadeiro: no teste dirigido por dados, os dados costumam ficar separados do script. Essa separação permite reutilizar o script com muitos dados. É a característica central da abordagem.',
      'Verdadeiro: o teste por palavras-chave pode ser compreendido por pessoas sem formação em programação. Palavras-chave de alto nível usam linguagem do negócio, tornando os testes legíveis. A implementação fica com especialistas.',
      'Falso: a automação elimina a necessidade de testes manuais e exploratórios. A automação verifica o que está previsto, e a exploração investiga o inesperado. As duas se complementam.',
      'Ordem correta (as etapas para construir testes por palavras-chave): Identificar as ações do negócio; depois Definir as palavras-chave; depois Implementar as palavras-chave em código; depois Compor os testes com as palavras. Identificam-se as ações do negócio, definem-se as palavras-chave, implementam-se em código e compõem-se os testes. Depois se mantêm.',
      'Ordem correta (o tratamento de um teste instável): Identificar o teste instável; depois Isolá-lo da suíte principal; depois Investigar e corrigir a causa; depois Reintegrá-lo à suíte. Identifica-se o teste, isola-se da suíte principal, investiga-se a causa e corrige-se, para então reintegrá-lo. Isso protege a confiança.',
      'Associação (cada abordagem à sua característica): Dirigido por dados corresponde a Mesmo script com várias linhas de dados; Por palavras-chave corresponde a Testes compostos por ações reutilizáveis; Script linear corresponde a Passos fixos escritos em sequência. As abordagens de automação diferem no modo de organizar dados e ações.',
      'Associação (cada problema de automação à sua descrição): Falso positivo corresponde a Falha reportada sem defeito no sistema; Falso negativo corresponde a Teste aprovado mesmo havendo defeito; Teste instável corresponde a Resultado que varia sem mudança no código. Esses problemas minam a confiança na suíte automatizada.',
      'No teste dirigido por dados, o mesmo script é executado com várias linhas. No teste dirigido por dados, o script é reutilizado. Os dados ficam em uma tabela.',
      'No teste por palavras-chave, cada palavra-chave representa uma ação do negócio. As palavras-chave representam ações de negócio. Elas são implementadas em código.',
      'Uma tabela de dados tem 25 linhas e o script roda uma vez por linha, levando 4 segundos por execução. Quantos segundos leva a execução completa? Resposta: 100. Multiplicam-se 25 linhas por 4 segundos. O total é 100 segundos.',
      'Em uma execução, 200 testes falharam e 50 foram falsos positivos. Qual percentual das falhas foi falso positivo? Resposta: 25. Divide-se 50 por 200, o que dá 0,25. Portanto, 25%.',
      'Qual abordagem de automação executa o mesmo script com várias linhas de dados externos? Responda com a expressão em inglês. data-driven. É o teste data-driven, dirigido por dados. A lógica é a mesma e os dados variam.',
      'Qual abordagem de automação monta testes com ações reutilizáveis chamadas de palavras-chave? Responda em inglês. keyword-driven. É o keyword-driven, dirigido por palavras-chave. Facilita a leitura pelo negócio.',
      'Como se chama a falha reportada por um teste automatizado quando o sistema está correto? falso positivo. É o falso positivo. Pode vir do script, do ambiente ou dos dados.'
    ],
    dicas: [
      'Diferencie as duas técnicas pela pergunta: se o que muda é o dado, é orientado por dados; se o que muda é o vocabulário dos passos, é orientado por palavras-chave.',
      'Memorize os estilos de palavras-chave: lista, BDD e DSL.',
      'Em questões de nível de automação, liste benefícios e limitações antes de escolher.'
    ],
    pratique: { texto: 'Escolha um teste seu e monte uma tabela de dados com 5 linhas (entradas e resultado esperado). Depois liste 3 palavras-chave que usaria para os passos. Em seguida faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'att'; })[0], 4, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaAttA04 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
