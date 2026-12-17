'use strict';
// Módulos de teste (texto fictício, só para provar o motor).
function palavras(n) { return Array.from({ length: n }, (_, i) => 'p' + i).join(' '); }

function modulo(id, extra) {
  return Object.assign({
    id, titulo: 'Módulo ' + id, tipo: 'padrao',
    oque: ['Texto o que é.'], analogia: ['Como uma cozinha.'], quando: ['Quando precisar.'],
    pontos: ['a', 'b', 'c'], armadilhas: ['a', 'b', 'c'], exemplos: ['a', 'b'],
    caso: { situacao: 's', decisao: 'd', resultado: 'r' },
    casos: [1, 2, 3].map((n) => ({ situacao: 's' + n, problema: 'p', solucao: 'so', resultado: 'r' })),
    dicas: ['a', 'b'], pratique: { texto: 'Faça o teste do módulo.' }
  }, extra || {});
}

function intro(id) {
  return {
    id, titulo: 'Intro', tipo: 'intro', analogia: ['Uma oficina.'],
    conceitos: Array.from({ length: 8 }, (_, i) => ({ termo: 't' + i, oque: 'o' + i, analogia: 'a' + i })),
    ideias: ['um', 'dois', 'tres']
  };
}

// Trilha de teste com dois níveis (0 e 1) e o segundo sem módulos opcionalmente.
function trilha(id, niveis) {
  return { id, titulo: id.toUpperCase(), certificacao: 'Teste', resumo: 'r',
    niveis: niveis.map((n) => ({ id: n.id, titulo: 'Nível ' + n.id, quando: 'Quando precisar do ' + n.id,
      modulos: n.modulos.map((m) => modulo(m)) })), modulos: [] };
}

module.exports = { modulo, intro, trilha, palavras };

// ---- Questões de teste ----
const FRASES = 'Primeira frase da explicação. Segunda frase da explicação.';
function alts(n, certas) {
  return Array.from({ length: n }, (_, i) => ({ texto: 'alt ' + i, porque: 'porque ' + i, correta: certas.includes(i) }));
}

function questao(formato, id, mod, dif, grupo, extra) {
  const base = { id, modulo: mod, secao: 'oque', tema: 'tema', grupo: grupo || ('g-' + id), dificuldade: dif || 'media',
    origem: 'original', objetivo: 'FL-1.1.1', k: 'K2', formato, enunciado: 'Enunciado ' + id, explicacao: FRASES };
  const por = {
    unica: { alternativas: alts(4, [1]) },
    cenario: { cenario: 'Uma equipe testa um sistema.', alternativas: alts(4, [2]) },
    vf: { correta: true, porques: { v: 'é verdade', f: 'seria falso' } },
    multi: { alternativas: alts(5, [0, 2, 4]) },
    ordenar: { itens: ['a', 'b', 'c', 'd'].map((t) => ({ texto: t, porque: 'porque ' + t })) },
    associar: { pares: [1, 2, 3].map((n) => ({ esquerda: 'e' + n, direita: 'd' + n, porque: 'p' + n })), distratores: ['x'] },
    lacunas: { texto: 'A {1} e a {2}.', lacunas: [{ resposta: 'um', porque: 'p1' }, { resposta: 'dois', porque: 'p2' }], banco: ['um', 'dois', 'tres'] },
    numerica: { resposta: 10, tolerancia: 5, unidade: 'casos', passos: ['2 x 5 = 10'] },
    curta: { aceitas: ['teste', 'testar'], porque: 'é o termo' }
  };
  return Object.assign(base, por[formato], extra || {});
}

// Banco de 15 questões por módulo: 2 fáceis, 3 médias, 10 difíceis.
const MIX = ['unica', 'unica', 'unica', 'unica', 'unica', 'cenario', 'cenario', 'vf', 'multi', 'multi', 'ordenar', 'associar', 'lacunas', 'numerica', 'curta'];
function bancoModulo(mod, secoes) {
  return MIX.map((f, i) => questao(f, mod + '-q' + (i + 1), mod, i < 2 ? 'facil' : i < 5 ? 'media' : 'dificil', null,
    { secao: secoes ? secoes[i % secoes.length] : 'oque' }));
}

Object.assign(module.exports, { questao, bancoModulo, alts, MIX });

// Resposta certa (índices originais) de uma questão.
function gabarito(q) {
  switch (q.formato) {
    case 'unica': case 'cenario': return q.alternativas.findIndex((a) => a.correta);
    case 'vf': return q.correta;
    case 'multi': return q.alternativas.map((a, i) => (a.correta ? i : -1)).filter((i) => i >= 0);
    case 'ordenar': return q.itens.map((x, i) => i);
    case 'associar': return q.pares.map((x, i) => i);
    case 'lacunas': return q.lacunas.map((l) => l.resposta);
    case 'numerica': return String(q.resposta);
    default: return q.aceitas[0];
  }
}
module.exports.gabarito = gabarito;
