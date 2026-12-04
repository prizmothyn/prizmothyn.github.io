/*
 * Anuncios de Prizmothyn (plataforma nueva).
 * Carga cada formato y lo monta en la zona correspondiente.
 */
(function () {
  'use strict';

  var BANNER_SRC = 'https://unfoldedtrade.com/bvXnV/std.GalS0_YbWdcw/neVmO9/u/ZUUOlgkqPUTBcA2tO/TSA/2_NQTwcItJNwzhYn5fM_DzYu2sMjQZ';
  var DETAIL_SRC = 'https://unfoldedtrade.com/bFXuV/s.dfG-lG0DY/WacM/wezmP9guUZjUEllk_PlTKcY2nOKTWAX3QM/DKUBtINiz_Yz5JMXDycowROHQb';
  var SOCIAL_SRC = 'https://unfoldedtrade.com/bvXjV.sPdCGRlg0-YHWIcZ/SeZmc9quLZ/Ucl-kwP/T/cy2ZOKTbAk3WMfj/k/t_NNzzYm5gMIDxcVz/MtwF';
  var POPUNDER_SRC = 'https://funny-tooth.com/cMD_9i6Zb.2r5flaSeWSQb9/NCzTYA5LMTD/c/0kN-Sl0d3HNTjxknw/NdzMQ/5v';

  function createScript(src) {
    var script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-priz-ad', '1');
    script.referrerPolicy = 'no-referrer-when-downgrade';
    script.settings = {};
    script.src = src;
    return script;
  }

  function inject(src, parent) {
    if (!src) return null;
    var script = createScript(src);
    (parent || document.body || document.head).appendChild(script);
    return script;
  }

  // El anuncio se inserta como hermano del <script>. Si la red no responde,
  // ocultamos el hueco para no dejar espacios vacíos.
  function watchSlot(container) {
    var finished = false;
    function hasAd() {
      return !!(container.querySelector('iframe') || container.querySelector('[id]:not(script)'));
    }
    function finish() {
      if (finished) return;
      finished = true;
      observer.disconnect();
      if (!hasAd()) container.classList.add('is-empty');
    }
    var observer = new MutationObserver(function () {
      if (!hasAd()) return;
      finished = true;
      container.classList.remove('is-empty');
      observer.disconnect();
    });
    observer.observe(container, { childList: true, subtree: true });
    window.setTimeout(finish, 10000);
  }

  function mount(container, src) {
    if (!container || !src || container.getAttribute('data-priz-ad-mounted') === '1') return;
    container.setAttribute('data-priz-ad-mounted', '1');
    var script = createScript(src);
    container.appendChild(script);
    watchSlot(container);
  }

  var socialStarted = false;
  function loadSocialBar() {
    if (socialStarted) return;
    socialStarted = true;
    inject(SOCIAL_SRC, document.body);
  }

  var popunderStarted = false;
  function loadPopunder() {
    if (popunderStarted) return;
    popunderStarted = true;
    inject(POPUNDER_SRC, document.body);
  }

  function start() {
    loadPopunder();
    window.setTimeout(loadSocialBar, 4000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  window.PrizmothynAds = {
    mountBanner: function (container) { mount(container, BANNER_SRC); },
    mountDetail: function (container) { mount(container, DETAIL_SRC); },
    loadSocialBar: loadSocialBar,
    loadPopunder: loadPopunder
  };
})();
