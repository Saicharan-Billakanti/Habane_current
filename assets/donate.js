/* "Support HABÄNE" link. The address is saved in the admin (Content → Studio & Community → Donate / support link).
   Until one is saved nothing is shown. Added to the footer of every page and to the Connect area where there is one. */
(function () {
  var base = ((window.HABANE_CONFIG && window.HABANE_CONFIG.baseUrl) || 'https://habane-backend.my3-digital-in.workers.dev').replace(/\/+$/, '');
  var KEY = 'habane_donate_v1';

  function show(url) {
    if (!/^https:\/\//i.test(url || '')) return;
    var label = '♥ Support HABÄNE';
    function link(cls, html) {
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('data-donate', '');
      if (cls) a.className = cls;
      a.innerHTML = html;
      return a;
    }
    var track = document.querySelector('.footer__top a[href="track-order.html"]');
    if (track && !document.querySelector('.footer__top [data-donate]')) track.insertAdjacentElement('afterend', link('', '<span>♥ Support us</span><i>↗</i>'));
    var socials = document.querySelector('.newsletter__socials');
    if (socials && !socials.querySelector('[data-donate]')) socials.appendChild(link('newsletter__social', label));
  }

  function run() {
    try {
      var c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (c && Date.now() - c.t < 600000) return show(c.u);
    } catch (e) {}
    fetch(base + '/api/v1/homepage')
      .then(function (r) { return r.json(); })
      .then(function (r) {
        var u = (r.data && r.data.studio && r.data.studio.donate_url) || '';
        try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), u: u })); } catch (e) {}
        show(u);
      })
      .catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
