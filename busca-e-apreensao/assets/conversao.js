/*
 * Google Ads: conversão PRÓPRIA da seção Busca e Apreensão.
 *
 * Esta seção não usa a conversão da área trabalhista. Para ativar:
 *   1. Google Ads → Metas → Conversões → Nova ação de conversão → Site.
 *      Nome sugerido: "Contato WhatsApp – Busca e apreensão". Categoria: Contato.
 *   2. Em "Configurar manualmente com código", copie o rótulo de conversão
 *      (o trecho depois da barra em send_to: 'AW-18446976384/ESTE_TRECHO').
 *   3. Cole o rótulo abaixo, no lugar de COLE_AQUI_O_ROTULO, e publique este arquivo.
 *
 * Enquanto o rótulo não for colado, nenhuma conversão é enviada
 * (nada é misturado com a área trabalhista).
 */
(function () {
  var CONTA = 'AW-18446976384';
  var ROTULO = 'COLE_AQUI_O_ROTULO';

  function configurado() {
    return ROTULO && ROTULO.indexOf('COLE_AQUI') === -1;
  }

  /* origem: 'whatsapp' (clique em botão) ou 'triagem' (formulário enviado) */
  window.conversaoBuscaApreensao = function (origem) {
    if (!configurado() || typeof window.gtag !== 'function') return;
    window.gtag('event', 'conversion', {
      send_to: CONTA + '/' + ROTULO,
      value: 1.0,
      currency: 'BRL',
      origem: origem || 'whatsapp'
    });
  };

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest
      ? e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]')
      : null;
    if (a) window.conversaoBuscaApreensao('whatsapp');
  }, true);
})();
