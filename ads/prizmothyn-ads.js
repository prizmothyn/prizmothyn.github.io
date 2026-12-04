/*
 * Anuncios de Prizmothyn (plataforma nueva).
 * Cada banner se monta en su propio iframe para que la red no limite
 * la zona a una sola impresión por página.
 */
(function () {
  'use strict';

  var BANNER_SRC = 'https://unfoldedtrade.com/bvXnV/std.GalS0_YbWdcw/neVmO9/u/ZUUOlgkqPUTBcA2tO/TSA/2_NQTwcItJNwzhYn5fM_DzYu2sMjQZ';
  var DETAIL_SRC = 'https://unfoldedtrade.com/bFXuV/s.dfG-lG0DY/WacM/wezmP9guUZjUEllk_PlTKcY2nOKTWAX3QM/DKUBtINiz_Yz5JMXDycowROHQb';
  var SOCIAL_SRC = 'https://unfoldedtrade.com/bvXjV.sPdCGRlg0-YHWIcZ/SeZmc9quLZ/Ucl-kwP/T/cy2ZOKTbAk3WMfj/k/t_NNzzYm5gMIDxcVz/MtwF';
  var POPUNDER_SRC = 'https://funny-tooth.com/cMD_9i6Zb.2r5flaSeWSQb9/NCzTYA5LMTD/c/0kN-Sl0d3HNTjxknw/NdzMQ/5v';

  function inject(src, parent) {
    if (!src) return null;
    var script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-priz-ad', '1');
    script.referrerPolicy = 'no-referrer-when-downgrade';
    script.settings = {};
    script.src = src;
    (parent || document.body || document.head).appendChild(script);
    return script;
  }

  function createFrame(src) {
    var frame = document.createElement('iframe');
    frame.src = 'ads/ad-frame.html?src=' + encodeURIComponent(src);
    frame.className = 'priz-ad-frame';
    frame.title = 'Publicidad';
    frame.setAttribute('scrolling', 'no');
    frame.setAttribute('frameborder', '0');
    frame.setAttribute('data-priz-frame', '1');
    frame.style.cssText = 'border:0;width:300px;height:250px;max-width:100%;display:block;background:transparent;';
    return frame;
  }

  function frameHasAd(frame) {
    try {
      var doc = frame.contentDocument;
      return !!(doc && doc.querySelector('iframe'));
    } catch (error) {
      return false;
    }
  }

  function watchSlot(container, frame, fallbackSrc) {
    var tries = 0;
    var switched = false;
    var timer = window.setInterval(function () {
      if (frameHasAd(frame)) {
        container.classList.remove('is-empty');
        window.clearInterval(timer);
        return;
      }
      tries += 1;
      if (!switched && fallbackSrc && tries >= 16) {
        switched = true;
        frame.src = 'ads/ad-frame.html?src=' + encodeURIComponent(fallbackSrc);
        return;
      }
      if (tries >= 40) {
        container.classList.add('is-empty');
        window.clearInterval(timer);
      }
    }, 500);
  }

  function mount(container, src, fallbackSrc) {
    if (!container || !src || container.getAttribute('data-priz-ad-mounted') === '1') return;
    container.setAttribute('data-priz-ad-mounted', '1');
    var frame = createFrame(src);
    container.appendChild(frame);
    watchSlot(container, frame, fallbackSrc);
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
    mountDetail: function (container) { mount(container, DETAIL_SRC, BANNER_SRC); },
    loadSocialBar: loadSocialBar,
    loadPopunder: loadPopunder
  };
})();
