(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');

  function ativo(v) { return typeof v === 'string' && v.trim() !== '' && v.trim() !== 'DEFINIR'; }

  // Valor DEFINIR desativa a linha correspondente.
  function montar(doc, ponto, cfg, versao) {
    var l1 = [];
    if (ativo(cfg.autor)) { l1.push('Desenvolvido por: ' + cfg.autor.trim(), ' · '); }
    l1.push(D.el(doc, 'a', { href: 'novidades.html', texto: 'Versão ' + versao.numero }), ' · ',
      D.el(doc, 'a', { href: 'privacidade.html', texto: 'Privacidade' }), ' · ',
      D.el(doc, 'a', { href: 'creditos.html', texto: 'Créditos' }));
    var linhas = [D.el(doc, 'p', {}, l1)];
    if (ativo(cfg.pix)) {
      linhas.push(D.el(doc, 'p', { texto: 'Ajude a manter este projeto vivo.' }));
      linhas.push(D.el(doc, 'p', {}, ['Contribua via Pix: ', D.el(doc, 'strong', { class: 'pix', texto: cfg.pix.trim() })]));
      if (ativo(cfg.pixCodigo) && ativo(cfg.pixQr)) { linhas.push(controlesPix(doc, cfg)); }
    }
    linhas.push(D.el(doc, 'p', {}, [
      'Software livre e de código aberto, sob a ',
      D.el(doc, 'a', { href: cfg.licencaUrl, texto: 'Licença ' + cfg.licenca }), '.'
    ]));
    ponto.appendChild(D.el(doc, 'div', { class: 'rodape-int' }, linhas));
    return linhas.length;
  }

  function controlesPix(doc, cfg) {
    var campo = D.el(doc, 'textarea', { readonly: true, rows: 3, 'aria-label': 'Código Pix Copia e Cola' });
    campo.value = cfg.pixCodigo;
    var status = D.el(doc, 'p', { role: 'status', 'aria-live': 'polite' });
    var copiar = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Copiar código Pix' });
    function selecionar() {
      campo.focus();
      campo.select();
      status.textContent = 'Código selecionado. Use a opção de copiar do seu dispositivo.';
    }
    copiar.addEventListener('click', function () {
      var navegador = doc.defaultView && doc.defaultView.navigator;
      if (!navegador || !navegador.clipboard) { selecionar(); return; }
      return navegador.clipboard.writeText(campo.value).then(function () {
        status.textContent = 'Código Pix copiado.';
      }, selecionar);
    });
    return D.el(doc, 'div', { class: 'pix-controles' }, [
      D.el(doc, 'img', { src: cfg.pixQr, width: 192, height: 192, alt: 'QR Code Pix para contribuição' }),
      campo, copiar, status
    ]);
  }

  function contribuicao(doc, ponto, faixa, cfg) {
    var chave = cfg.pix.trim();
    var abrir = D.el(doc, 'button', { type: 'button', class: 'abrir-contribua', texto: 'Contribua', 'aria-haspopup': 'dialog' });
    var fechar = D.el(doc, 'button', { type: 'button', class: 'fechar-sobre', 'aria-label': 'Fechar', texto: '×' });
    var modal = D.el(doc, 'dialog', { id: 'contribua', 'aria-labelledby': 'contribua-titulo' }, [
      D.el(doc, 'div', { class: 'entre' }, [D.el(doc, 'h2', { id: 'contribua-titulo', texto: 'Contribua' }), fechar]),
      D.el(doc, 'div', { class: 'rodape-int' }, [
        D.el(doc, 'p', { texto: 'Ajude a manter este projeto vivo.' }),
        D.el(doc, 'p', {}, ['Contribua via Pix: ', D.el(doc, 'strong', { class: 'pix', texto: chave })])
      ])
    ]);
    if (ativo(cfg.pixCodigo) && ativo(cfg.pixQr)) { modal.appendChild(controlesPix(doc, cfg)); }
    abrir.addEventListener('click', function () { modal.showModal(); });
    fechar.addEventListener('click', function () { modal.close(); });
    modal.addEventListener('close', function () { abrir.focus(); });
    modal.addEventListener('click', function (evento) {
      if (evento.target !== modal) { return; }
      var borda = modal.getBoundingClientRect();
      if (evento.clientX < borda.left || evento.clientX > borda.right ||
          evento.clientY < borda.top || evento.clientY > borda.bottom) { modal.close(); }
    });
    faixa.appendChild(abrir);
    ponto.appendChild(modal);
  }

  function compacto(doc, ponto, cfg, versao) {
    var faixa = D.el(doc,'div',{class:'rodape-bento'},[
      D.el(doc,'span',{class:'somente-local',texto:'Progresso salvo localmente · Login Google opcional'}),
      D.el(doc,'a',{href:'novidades.html',texto:'Versão '+versao.numero}),
      D.el(doc,'a',{href:'privacidade.html',texto:'Privacidade'}),
      D.el(doc,'a',{href:'creditos.html',texto:'Créditos'}),
      D.el(doc,'a',{href:cfg.licencaUrl,texto:'Licença '+cfg.licenca})
    ]);
    ponto.appendChild(faixa);
    if (ativo(cfg.pix)) { contribuicao(doc, ponto, faixa, cfg); }
  }
  var api = { ativo: ativo, montar: montar, compacto: compacto };
  if (node) { module.exports = api; } else { QA.rodape = api; }
})(typeof window !== 'undefined' ? window : globalThis);
