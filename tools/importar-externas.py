#!/usr/bin/env python3
"""Importa questões da fonte externa (ironidesflj/ctfl-question-bank-ptbr, MIT) para os módulos do CTFL.

Uso: python3 tools/importar-externas.py   (a partir de apps/treinamento-ctfl)
Entrada : tools/fonte-externa/ironidesflj/ctfl-questions-ptbr.json  e  /tmp/originais.json (gerado por tools/dump-originais.js)
Saída   : js/conteudo/ctfl/banco-extra-mNN.js  e  tools/relatorio-importacao.md
Só biblioteca padrão. Questões de provas oficiais e conteúdo fora do syllabus ficam em quarentena.
"""
import difflib, json, math, re, sys, collections

FONTE = 'tools/fonte-externa/ironidesflj/ctfl-questions-ptbr.json'
ORIG = sys.argv[1] if len(sys.argv) > 1 else '/tmp/originais.json'
META = {'fonte': 'ironidesflj/ctfl-question-bank-ptbr', 'licenca': 'MIT', 'autoria': 'ironidesflj'}
QUARENTENA = {
    'ch1-02': 'muito parecida com questão de exame oficial', 'ch4-61': 'muito parecida com questão de exame oficial',
    'ch4-75': 'muito parecida com questão de exame oficial', 'ch5-50': 'muito parecida com questão de exame oficial',
    'ch4-70': 'conteúdo complementar fora do syllabus 4.0', 'ch4-81': 'conteúdo complementar fora do syllabus 4.0',
    'ch2-24': 'caso de uso não faz parte do syllabus 4.0'}
CAPITULO = {1: ['m01', 'm02'], 2: ['m03', 'm04'], 3: ['m05', 'm06'], 4: ['m07', 'm08', 'm09', 'm10'], 5: ['m11', 'm12', 'm13', 'm14'], 6: ['m15']}
OBJ_MOD = {'1.1': 'm01', '1.2': 'm01', '1.3': 'm01', '1.4': 'm02', '1.5': 'm02', '2.1': 'm03', '2.2': 'm04', '2.3': 'm04', '3.1': 'm05', '3.2': 'm06',
           '4.1': 'm07', '4.3': 'm09', '4.4': 'm10', '4.5': 'm10', '5.2': 'm13', '5.3': 'm14', '5.4': 'm14', '5.5': 'm14', '6.1': 'm15', '6.2': 'm15'}
DIF = {1: 'f', 2: 'm', 3: 'd'}
DECISOES = 'tools/revisao/decisoes.txt'


def ler_decisoes():
    """Revisão feita em 16/12/2026: id -> (objetivo, motivo do descarte ou None)."""
    d = {}
    for l in open(DECISOES):
        if l.startswith('ch'):
            p = l.strip().split(' ', 2)
            d[p[0]] = (p[1], p[2].replace('DESCARTAR ', '', 1) if len(p) > 2 else None)
    return d


def modulo_de(lo):
    p = lo.replace('FL-', '').split('.')
    if len(p) != 3: return None
    k = p[0] + '.' + p[1]
    if k == '4.2': return 'm07' if p[2] in ('1', '2') else 'm08'
    if k == '5.1': return 'm11' if int(p[2]) <= 4 else 'm12'
    return OBJ_MOD.get(k)


def norm(s):
    s = re.sub(r'[^a-z0-9 ]', ' ', re.sub('[\u0300-\u036f]', '', __import__('unicodedata').normalize('NFD', s.lower())))
    return re.sub(r'\s+', ' ', s).strip()


def seguro(t):  # o validador do app rejeita "<"
    return t.replace('<=', '≤').replace('>=', '≥').replace('<', '＜').strip()


def aspas(t):
    return "'" + seguro(t).replace('\\', '\\\\').replace("'", "\\'").replace('\n', ' ') + "'"


def main():
    fonte = json.load(open(FONTE))
    orig = json.load(open(ORIG))
    qs = fonte['questoes']
    dec = ler_decisoes()
    norm_orig = [(o, norm(o['enunciado'])) for o in orig]
    # TF-IDF dos originais por questão (enunciado + alternativas) para inferir o objetivo
    docs = [norm(o['enunciado'] + ' ' + ' '.join(o['alternativas'])).split() for o in orig]
    df = collections.Counter(w for d in docs for w in set(d))
    N = len(docs)
    idf = lambda w: math.log((N + 1) / (df.get(w, 0) + 1)) + 1
    def vec(ws):
        c = collections.Counter(ws); v = {w: n * idf(w) for w, n in c.items()}
        nr = math.sqrt(sum(x * x for x in v.values())) or 1
        return {w: x / nr for w, x in v.items()}
    vo = [vec(d) for d in docs]
    cos = lambda a, b: sum(x * b.get(w, 0) for w, x in a.items())

    por_mod = collections.defaultdict(list); rel = {'quar': [], 'dup': [], 'quase': [], 'inf': [], 'ruins': [], 'desc': [], 'rev': 0, 'mudou': []}
    for x in qs:
        pt = x['pt']
        if x['id'] in QUARENTENA: rel['quar'].append((x['id'], QUARENTENA[x['id']])); continue
        if len(pt['options']) != 4 or not 0 <= x['answer'] < 4 or len(set(norm(o) for o in pt['options'])) != 4:
            rel['ruins'].append((x['id'], 'alternativas inválidas')); continue
        nq = norm(pt['q']); best = (0, None)
        for o, n in norm_orig:
            r = difflib.SequenceMatcher(None, nq, n).ratio()
            if r > best[0]: best = (r, o['id'])
        if best[0] >= 0.80: rel['dup'].append((x['id'], best[1], round(best[0], 2))); continue
        if best[0] >= 0.60: rel['quase'].append((x['id'], best[1], round(best[0], 2)))
        lo = x.get('lo')
        if x['id'] in dec:
            novo, motivo = dec[x['id']]
            if motivo: rel['desc'].append((x['id'], motivo)); continue
            rel['rev'] += 1
            if lo != novo: rel['mudou'].append((x['id'], lo or 'sem objetivo', novo))
            lo = novo
        mod = modulo_de(lo) if lo else None; inferido = False
        cands = CAPITULO[x['chapter']]
        if mod is None:
            v = vec(norm(pt['q'] + ' ' + ' '.join(pt['options'])).split())
            sc = [(cos(v, vo[i]), i) for i, o in enumerate(orig) if o['modulo'] in cands]
            sc.sort(reverse=True)
            s, i = sc[0]
            mod = orig[i]['modulo']; lo = orig[i]['objetivo']; inferido = True
            rel['inf'].append((x['id'], mod, lo, round(s, 2)))
        if mod not in cands: mod = cands[0] if mod is None else mod
        corr = pt['options'][x['answer']]
        por_mod[mod].append((x, lo, inferido))

    for mod in sorted(por_mod):
        n = 0
        linhas = []
        for x, lo, inf in sorted(por_mod[mod], key=lambda t: t[0]['id']):
            pt = x['pt']; k = 'K%d' % x['kLevel']
            alts = ', '.join(aspas(o) for o in pt['options'])
            tema = 'Questões complementares'
            linhas.append("  b.add(['%s', '%s', '%s', '%s', %s, %s,\n    %s,\n    [%s], %d%s]);" % (
                x['id'], k, DIF[x['kLevel']], lo, aspas(tema), aspas(pt['q']), aspas(pt['exp']), alts, x['answer'], ", true" if inf else ''))
        cab = """// Questões importadas de %(f)s (licença MIT, © ironidesflj). Gerado por tools/importar-externas.py; não edite à mão.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').importar('ctfl', '%(m)s', { fonte: '%(f)s', licenca: 'MIT', autoria: 'ironidesflj' });

""" % {'f': META['fonte'], 'm': mod}
        rod = """
  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraCtfl%s = api; }
})(typeof window !== 'undefined' ? window : globalThis);
""" % mod.upper()
        open('js/conteudo/ctfl/banco-extra-%s.js' % mod, 'w').write(cab + '\n'.join(linhas) + '\n' + rod)

    tot = sum(len(v) for v in por_mod.values())
    r = ['# Relatório da importação (fonte: ironidesflj/ctfl-question-bank-ptbr, MIT)', '',
         'Importadas: %d de %d. Quarentena: %d. Duplicadas das originais: %d. Inválidas: %d. Objetivo inferido sem revisão: %d. Revisadas à mão (gabarito e objetivo): %d. Descartadas na revisão: %d.' % (
             tot, len(qs), len(rel['quar']), len(rel['dup']), len(rel['ruins']), len(rel['inf']), rel['rev'] + len(rel['desc']), len(rel['desc'])), '',
         '## Por módulo'] + ['- %s: %d' % (m, len(por_mod[m])) for m in sorted(por_mod)]
    r += ['', '## Quarentena'] + ['- %s: %s' % t for t in rel['quar']]
    r += ['', '## Descartadas por duplicar questão original (similaridade ≥ 0,80)'] + ['- %s ≈ %s (%s)' % t for t in rel['dup']]
    r += ['', '## Parecidas com originais (0,60 a 0,80), mantidas'] + ['- %s ≈ %s (%s)' % t for t in rel['quase']]
    r += ['', '## Descartadas na revisão de gabarito e syllabus'] + ['- %s: %s' % t for t in rel['desc']]
    r += ['', '## Objetivo corrigido na revisão (antes → depois)'] + ['- %s: %s → %s' % t for t in rel['mudou']]
    r += ['', '## Objetivo inferido por similaridade e ainda sem revisão'] + ['- %s → %s %s (sim %s)' % t for t in rel['inf']]
    open('tools/relatorio-importacao.md', 'w').write('\n'.join(r) + '\n')
    print('\n'.join(r[:4]))


main()
