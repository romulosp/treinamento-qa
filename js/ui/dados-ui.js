(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var bk = usar('backup', '../dados/backup');

  // Controles de backup e de apagar dados, na página de privacidade.
  function montar(doc, win, ponto, store, relogio, atualizar) {
    var estado = D.el(doc, 'p', { class: 'conta-aviso', role: 'status', 'aria-live': 'polite' });
    var agora = relogio || Date.now;
    function dizer(t) { estado.textContent = t; }

    var baixar = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Baixar meu backup' });
    baixar.addEventListener('click', function () {
      desarmar();
      var b = bk.gerar(store, agora());
      var url = win.URL.createObjectURL(new win.Blob([b.texto], { type: 'application/json' }));
      var a = D.el(doc, 'a', { href: url, download: b.nome });
      doc.body.appendChild(a); a.click(); doc.body.removeChild(a);
      win.URL.revokeObjectURL(url);
      dizer('Backup gerado: ' + b.nome + '.');
    });

    var arquivo = D.el(doc, 'input', { hidden: true, id: 'arquivo-backup', type: 'file', accept: '.json,application/json' });
    arquivo.addEventListener('change', function () {
      var f = arquivo.files && arquivo.files[0];
      if (!f) { return; }
      desarmar(); arquivo.value = '';
      if (f.size > 1000000) { dizer(bk.MOTIVOS.tamanho); return; }
      var leitor = new win.FileReader();
      leitor.onerror = function () { dizer(bk.MOTIVOS.ilegivel); };
      leitor.onload = function () {
        var r = bk.ler(leitor.result);
        if (!r.ok) { dizer(bk.MOTIVOS[r.motivo]); return; }
        var n = bk.restaurar(store, r.itens);
        if (atualizar) { atualizar(); }
        dizer('Backup aplicado: ' + n + ' item(ns) atualizado(s).');
      };
      leitor.readAsText(f);
    });

    var apagar = D.el(doc, 'button', { type: 'button', class: 'botao perigo', texto: 'Apagar meus dados' });
    var armado = false;
    var restaurar = D.el(doc, 'button', { type: 'button', class: 'botao secundario', texto: 'Restaurar backup' });
    restaurar.addEventListener('click', function () { desarmar(); arquivo.click(); });
    var cancelar = D.el(doc, 'button', { type: 'button', class: 'botao secundario', texto: 'Cancelar', hidden: true });
    function rotular(btn, nome, texto) {
      if (QA && QA.icones) {
        btn.textContent = '';
        btn.appendChild(QA.icones.criar(doc, nome, 15));
        btn.appendChild(doc.createTextNode(texto));
      }
    }
    rotular(baixar, 'download', baixar.textContent);
    rotular(restaurar, 'upload', restaurar.textContent);
    rotular(apagar, 'trash-2', apagar.textContent);
    function desarmar() {
      armado = false; cancelar.setAttribute('hidden', '');
      apagar.textContent = 'Apagar meus dados'; rotular(apagar, 'trash-2', apagar.textContent);
      dizer('');
    }
    cancelar.addEventListener('click', function () { desarmar(); apagar.focus(); });
    apagar.addEventListener('click', function () {
      if (!armado) {
        armado = true; cancelar.removeAttribute('hidden'); apagar.textContent = 'Confirmar: apagar tudo';
        dizer('Isso apaga progresso, notas e nome neste navegador e não tem volta. Baixe um backup antes. Clique de novo para confirmar.');
        return;
      }
      store.apagarTudo(); desarmar();
      if (atualizar) { atualizar(); }
      dizer('Dados apagados.');
    });

    ponto.appendChild(D.el(doc, 'div', { class: 'conta-acoes' }, [baixar, restaurar, arquivo, apagar, cancelar]));
    ponto.appendChild(estado);
    return { baixar: baixar, arquivo: arquivo, apagar: apagar, cancelar: cancelar, restaurar: restaurar };
  }

  var api = { montar: montar };
  if (node) { module.exports = api; } else { QA.dadosUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);
