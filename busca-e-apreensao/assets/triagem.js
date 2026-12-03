/*
 * Formulário de triagem: monta uma mensagem organizada e abre o WhatsApp
 * do escritório. Nada é gravado neste site nem enviado a terceiros.
 */
(function () {
  var form = document.getElementById('form-triagem');
  if (!form) return;

  var TELEFONE = '5562982712108';
  var situacao = form.querySelectorAll('input[name="situacao"]');
  var campoData = document.getElementById('tri-data-campo');
  var rotuloData = document.getElementById('tri-data-rotulo');
  var processo = form.querySelectorAll('input[name="processo"]');
  var campoNumero = document.getElementById('tri-numero-campo');
  var erro = document.getElementById('tri-erro');

  var ROTULOS_DATA = {
    'notificacao-banco': 'Data em que recebeu a notificação',
    'cartorio': 'Data em que recebeu a notificação do cartório',
    'apreendido': 'Data da apreensão do veículo',
    'leiloado': 'Data aproximada do leilão ou da venda'
  };

  function valor(nome) {
    var el = form.elements[nome];
    return el ? (el.value || '').trim() : '';
  }

  function textoMarcado(nome) {
    var el = form.querySelector('input[name="' + nome + '"]:checked');
    return el ? el.getAttribute('data-texto') || el.value : '';
  }

  function dataBR(iso) {
    var p = (iso || '').split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : '';
  }

  function atualizar() {
    var s = valor('situacao');
    var mostrarData = Object.prototype.hasOwnProperty.call(ROTULOS_DATA, s);
    campoData.hidden = !mostrarData;
    if (mostrarData) rotuloData.textContent = ROTULOS_DATA[s] + ' (se souber)';
    campoNumero.hidden = valor('processo') !== 'sim';
  }

  Array.prototype.forEach.call(situacao, function (r) { r.addEventListener('change', atualizar); });
  Array.prototype.forEach.call(processo, function (r) { r.addEventListener('change', atualizar); });
  atualizar();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    erro.hidden = true;

    if (!valor('situacao') || !valor('nome') || !valor('cidade')) {
      erro.hidden = false;
      erro.textContent = 'Preencha a sua situação, o seu nome e a sua cidade.';
      (form.querySelector('[name="situacao"]:checked') ? form.elements.nome : situacao[0]).focus();
      return;
    }

    var linhas = ['Olá, Dr. Adonias. Respondi a triagem do site (busca e apreensão):', ''];
    linhas.push('• Situação: ' + textoMarcado('situacao'));
    if (valor('veiculo')) linhas.push('• Veículo: ' + textoMarcado('veiculo'));
    if (valor('banco')) linhas.push('• Banco/financeira: ' + valor('banco'));
    if (!campoData.hidden && valor('data')) linhas.push('• ' + ROTULOS_DATA[valor('situacao')] + ': ' + dataBR(valor('data')));
    if (valor('parcelas')) linhas.push('• Parcelas pagas: ' + valor('parcelas'));
    if (valor('processo')) {
      var p = '• Já existe processo: ' + textoMarcado('processo');
      if (valor('processo') === 'sim' && valor('numero')) p += ' (nº ' + valor('numero') + ')';
      linhas.push(p);
    }
    linhas.push('• Nome: ' + valor('nome'));
    linhas.push('• Cidade: ' + valor('cidade'));
    linhas.push('', 'Posso enviar o contrato e os documentos por aqui.');

    if (typeof window.conversaoBuscaApreensao === 'function') {
      window.conversaoBuscaApreensao('triagem');
    }

    var url = 'https://wa.me/' + TELEFONE + '?text=' + encodeURIComponent(linhas.join('\n'));
    var janela = window.open(url, '_blank', 'noopener');
    if (!janela) window.location.href = url;
  });
})();
