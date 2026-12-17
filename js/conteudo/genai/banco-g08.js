(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g08');

  b.unica('pontos', 'Minimização de dados', 'f', 'GenAI-3.2.3', 'K2', 'O que significa minimização de dados no uso de IA generativa em teste?',
    'Significa evitar processar dados confidenciais, a menos que seja legalmente permitido, e usar só o necessário. Isso reduz o risco de privacidade.',
    [['Usar apenas a quantidade necessária de dados e evitar os confidenciais', 'É a definição.'], ['Usar o máximo de dados reais possível', 'É o oposto.'], ['Guardar todos os dados para sempre', 'Não é minimização.'], ['Enviar tudo a um chatbot público', 'Aumenta o risco.']])
  .unica('pontos', 'Vetor de ataque', 'f', 'GenAI-3.2.2', 'K2', 'Como se chama o ataque em que se manipulam dados de treinamento ou avaliações para comprometer o resultado?',
    'Esse é o envenenamento de dados. Ele corrompe a base que o modelo usa para aprender ou avaliar.',
    [['Envenenamento de dados', 'Manipula dados de treinamento ou avaliações.'], ['Manipulação de contexto', 'Tenta extrair dados de treinamento por solicitações longas.'], ['Geração de código malicioso', 'Faz o modelo gerar backdoors.'], ['Anonimização', 'É uma medida de proteção.']])
  .unica('oque', 'Riscos de privacidade', 'm', 'GenAI-3.2.1', 'K2', 'Qual é um risco de privacidade de dados no uso de IA generativa em teste?',
    'A ferramenta pode armazenar e processar dados sensíveis sem consentimento ou controle claro do usuário. Isso gera risco de uso indevido ou acesso não autorizado.',
    [['A ferramenta pode guardar e usar dados sensíveis sem controle claro', 'É a falta de controle sobre o uso dos dados.'], ['O modelo sempre apaga todos os dados', 'Não há essa garantia.'], ['A IA nunca recebe dados pessoais', 'Ela pode receber.'], ['Não há nenhuma norma aplicável', 'Há normas e regulamentos.']])
  .unica('oque', 'Impacto da imagem', 'm', 'GenAI-3.3.1', 'K2', 'Segundo o syllabus, qual atividade tende a consumir mais energia?',
    'Gerar uma imagem com um modelo avançado pode consumir tanta energia quanto carregar um smartphone. Gerar texto consome apenas uma pequena fração.',
    [['Gerar uma imagem com um modelo avançado', 'Consome bem mais energia.'], ['Gerar uma frase curta de texto', 'Consome pouco.'], ['Ler um e-mail', 'Não é a atividade em questão.'], ['Abrir um arquivo local', 'Não envolve o modelo.']])
  .unica('pontos', 'Norma de gestão', 'm', 'GenAI-3.4.1', 'K1', 'Qual norma especifica requisitos para um sistema de gestão de IA em uma organização?',
    'A ISO/IEC 42001 trata do sistema de gestão de IA nas organizações. Ela ajuda a manter consistência e confiabilidade no uso da IA.',
    [['ISO/IEC 42001', 'Especifica requisitos de um sistema de gestão de IA.'], ['GDPR', 'É um regulamento de proteção de dados.'], ['NIST AI RMF', 'É uma estrutura de gestão de riscos de IA.'], ['Lei de IA da UE', 'É um regulamento que classifica por risco.']])
  .cenario('casos', 'Uso de dados reais', 'd', 'GenAI-3.2.3', 'K3', 'Qual é a medida mais adequada antes de enviar o relatório à IA?',
    'Anonimizar ou pseudonimizar os dados evita expor informações pessoais. Depois disso o conteúdo pode ser enviado a um ambiente aprovado.',
    'Uma testadora quer pedir à IA que analise um relatório de defeitos que contém nomes, e-mails e números de documentos de clientes.',
    [['Anonimizar ou pseudonimizar os dados e usar um ambiente aprovado', 'Reduz a exposição.'], ['Enviar como está para ganhar tempo', 'Expõe dados pessoais.'], ['Desativar qualquer controle de acesso', 'Piora a segurança.'], ['Compartilhar o relatório em redes sociais', 'Expõe ainda mais.']])
  .cenario('exemplos', 'Ambiente seguro', 'd', 'GenAI-3.2.3', 'K2', 'Qual opção de ambiente se adapta melhor?',
    'Para dados muito confidenciais, a organização pode instalar o LLM na própria infraestrutura. Isso dá mais controle sobre o fluxo dos dados.',
    'Uma organização lida com dados extremamente confidenciais e quer o máximo de controle sobre onde o LLM roda e para onde os dados vão.',
    [['Instalar o LLM na infraestrutura da organização', 'Maior controle dos dados.'], ['Usar um chatbot público gratuito', 'Menor controle.'], ['Enviar tudo por e-mail pessoal', 'Não é seguro.'], ['Não usar nenhuma regra', 'Aumenta o risco.']])
  .vf('pontos', 'GDPR e IA', 'd', 'GenAI-3.2.3', 'K2', 'Verdadeiro ou falso: o GDPR proíbe explicitamente o uso de aplicações de IA generativa.',
    'O GDPR não restringe explicitamente a IA generativa, mas oferece salvaguardas que limitam o que pode ser feito. Elas dizem respeito à legalidade e às finalidades do tratamento de dados.',
    false, 'Seria verdade se houvesse uma proibição explícita, mas ela não existe.', 'O syllabus diz que os regulamentos não restringem explicitamente a GenAI, mas impõem salvaguardas.')
  .multi('pontos', 'Vetores de ataque', 'd', 'GenAI-3.2.2', 'K2', 'Quais itens são vetores de ataque citados no syllabus?',
    'Manipulação de contexto, manipulação de solicitações e geração de código malicioso são vetores citados. Atualização de software legítima não é um ataque.',
    [['Manipulação de contexto', 'Solicitações para extrair dados de treinamento.'], ['Manipulação de solicitações', 'Dados que desviam o resultado da IA.'], ['Geração de código malicioso', 'Backdoors gerados durante o uso.']],
    [['Atualização legítima de software', 'Não é um ataque.'], ['Backup periódico', 'É uma boa prática.']])
  .multi('pontos', 'Mitigações', 'd', 'GenAI-3.2.3', 'K2', 'Quais são estratégias de mitigação para privacidade e segurança?',
    'Minimização, anonimização, criptografia e treinamento são medidas citadas. Elas se complementam em vez de substituir umas às outras.',
    [['Minimização de dados', 'Usar só o necessário.'], ['Anonimização e pseudonimização', 'Mascarar informação sensível.'], ['Armazenamento e transmissão seguros', 'Criptografia e controles de acesso.']],
    [['Compartilhar credenciais para agilizar', 'Piora a segurança.'], ['Desativar auditorias', 'Reduz a proteção.']])
  .ordenar('veja', 'Fluxo seguro de dados', 'd', 'GenAI-3.2.3', 'K3', 'Ordene um fluxo razoável para usar dados de teste com IA com segurança.',
    'Primeiro se decide o que é necessário, depois se protege a informação e só então se envia ao ambiente aprovado. Por fim, a saída é revisada por uma pessoa.',
    [['Minimizar: escolher só os dados necessários', 'Reduz a exposição.'], ['Anonimizar ou pseudonimizar o que for sensível', 'Remove a identificação.'], ['Enviar a um ambiente aprovado e seguro', 'Controla o fluxo.'], ['Revisar a saída gerada', 'Garante a qualidade.']])
  .associar('pontos', 'Normas e regulamentos', 'd', 'GenAI-3.4.1', 'K1', 'Associe cada norma ou estrutura à sua descrição.',
    'Cada documento tem foco diferente: gestão, ciclo de vida, regulação por risco e gestão de riscos. Conhecê-los é uma exigência de lembrança em K1.',
    [['ISO/IEC 42001', 'Requisitos para gestão de sistemas de IA em uma organização', 'Norma de gestão.'], ['Lei de IA da UE', 'Regulamento que classifica aplicações por nível de risco', 'Exige transparência e responsabilidade.'], ['NIST AI RMF', 'Estrutura de gerenciamento de riscos de IA', 'Foca justiça, transparência e segurança.']], ['ISO 9001'])
  .lacunas('quando', 'Proteção de dados', 'd', 'GenAI-3.2.3', 'K1', 'Complete a frase.',
    'A anonimização mascara informações sensíveis, e a minimização limita os dados ao necessário. Ambas reduzem o risco de privacidade.',
    'A {1} mascara informações sensíveis, e a {2} de dados usa só o necessário.',
    [['anonimização', 'Troca dados por não identificáveis.'], ['minimização', 'Limita ao necessário.']], ['anonimização', 'minimização', 'ampliação', 'cópia'])
  .numerica('casos', 'Energia acumulada', 'd', 'GenAI-3.3.1', 'K2', 'Suponha que cada consulta consuma 0,3 Wh. Quantos Wh consomem 2000 consultas?',
    'Multiplicando 2000 por 0,3 temos 600 Wh. Mesmo uma tarefa pequena soma muito quando repetida.',
    600, 0, 'Wh', ['2000 x 0,3 = 600.'])
  .curta('oque', 'Sigla de proteção de dados', 'd', 'GenAI-3.2.1', 'K1', 'Qual é a sigla do regulamento europeu de proteção de dados citado no syllabus?',
    'O regulamento é o GDPR, o Regulamento Geral de Proteção de Dados da União Europeia. Seu descumprimento pode gerar disputas legais.',
    ['GDPR', 'gdpr', 'RGPD'], 'É o GDPR.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG08 = api; }
})(typeof window !== 'undefined' ? window : globalThis);
