(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var L = usar('labs', './registro');

  // Tudo local: não há chamada a nenhum modelo, chave ou rede.
  function tokens(v) {
    var texto = String(v.texto == null ? '' : v.texto).trim();
    var janela = L.num(v.janela);
    if (!texto || !(janela >= 1)) { return L.erro('Escreva um texto e informe o tamanho da janela de contexto (em tokens).'); }
    var palavras = texto.split(/\s+/).length;
    var t = Math.ceil(texto.length / 4);
    var pct = Math.round((t * 100) / janela);
    return { ok: true, linhas: [
      'Caracteres: ' + texto.length + '. Palavras: ' + palavras + '.',
      'Tokens aproximados: ' + t + ' (regra prática de cerca de 4 caracteres por token; o valor real depende do tokenizador).',
      'Uso da janela de contexto: ' + pct + '%.',
      pct > 100 ? 'O texto não cabe na janela: divida em partes ou resuma.' : 'O texto cabe na janela, mas lembre de deixar espaço para a resposta.'] };
  }

  var COMPONENTES = [
    ['Função', /^\s*(fun[cç][aã]o|papel|persona)\s*:/im], ['Contexto', /^\s*contexto\s*:/im], ['Instrução', /^\s*instru[cç][aã]o\s*:/im],
    ['Dados de entrada', /^\s*dados(\s+de\s+entrada)?\s*:/im], ['Restrições', /^\s*restri[cç][oõ]es?\s*:/im], ['Formato de saída', /^\s*formato(\s+de\s+sa[ií]da)?\s*:/im]
  ];

  function estrutura(v) {
    var texto = String(v.texto == null ? '' : v.texto);
    if (!texto.trim()) { return L.erro('Escreva um prompt, um componente por linha, como "Função: analista de testes".'); }
    var presentes = COMPONENTES.filter(function (c) { return c[1].test(texto); });
    var linhas = COMPONENTES.map(function (c) { return (c[1].test(texto) ? '✔ ' : '✖ ') + c[0]; });
    linhas.push(presentes.length + ' de 6 componentes. ' + (presentes.length === 6 ? 'Prompt completo.' : 'Complete os que faltam para um resultado mais preciso.'));
    return { ok: true, linhas: linhas };
  }

  function custo(v) {
    var t = L.num(v.tokensDia); var preco = L.num(v.preco); var dias = L.num(v.dias);
    if (!(t >= 0 && preco >= 0 && dias >= 1)) { return L.erro('Informe tokens por dia, preço por milhão de tokens e número de dias.'); }
    var total = t * dias;
    return { ok: true, linhas: ['Tokens no período: ' + L.fmt(total) + '.', 'Custo estimado: ' + L.fmt((total / 1000000) * preco) + ' no período.', 'Compare modelos e tamanhos: modelos menores costumam custar menos por token.'] };
  }

  var labs = [
    { id: 'tokens', titulo: 'Contagem de tokens', intro: 'Estime os tokens de um texto e o uso da janela de contexto.', campos: [{ id: 'texto', rotulo: 'Texto', tipo: 'area', valor: 'Gere casos de teste para o login com usuário e senha.' }, { id: 'janela', rotulo: 'Janela de contexto (tokens)', tipo: 'numero', valor: 8000 }], executar: tokens },
    { id: 'estrutura-prompt', titulo: 'Estrutura do prompt', intro: 'Escreva um componente por linha e confira os seis componentes.', campos: [{ id: 'texto', rotulo: 'Prompt', tipo: 'area', valor: 'Função: analista de testes\nContexto: aplicativo de pagamentos\nInstrução: gere condições de teste\nDados: história de usuário\nRestrições: só o fluxo de cartão\nFormato: tabela' }], executar: estrutura },
    { id: 'custo', titulo: 'Custo recorrente', intro: 'Estime o custo de uso de um modelo ao longo do tempo.', campos: [{ id: 'tokensDia', rotulo: 'Tokens por dia', tipo: 'numero', valor: 50000 }, { id: 'preco', rotulo: 'Preço por milhão de tokens', tipo: 'numero', valor: 2 }, { id: 'dias', rotulo: 'Dias', tipo: 'numero', valor: 30 }], executar: custo }
  ];
  L.registrar('genai', labs);

  var api = { labs: labs, tokens: tokens, estrutura: estrutura, custo: custo };
  if (node) { module.exports = api; } else { QA.labsGenai = api; }
})(typeof window !== 'undefined' ? window : globalThis);
