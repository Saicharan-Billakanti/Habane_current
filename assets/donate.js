/* "Support HABÄNE" link. The address is saved in the admin (Content → Studio & Community → Donate / support link).
   Until one is saved nothing is shown. Added to the footer of every page and to the Connect area where there is one. */
(function () {
  var base = ((window.HABANE_CONFIG && window.HABANE_CONFIG.baseUrl) || 'https://habane-backend.my3-digital-in.workers.dev').replace(/\/+$/, '');
  var KEY = 'habane_donate_v2';

  function show(once, monthly) {
    var ok = function (u) { return /^https:\/\//i.test(u || ''); };
    if (!ok(once) && !ok(monthly)) return;
    function link(cls, url, html) {
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('data-donate', '');
      if (cls) a.className = cls;
      a.innerHTML = html;
      return a;
    }
    var track = document.querySelector('.footer__top a[href="track-order.html"]');
    if (track && !document.querySelector('.footer__top [data-donate]')) {
      var last = track;
      if (ok(once)) { var a1 = link('', once, '<span>\u2665 Support us</span><i>\u2197</i>'); last.insertAdjacentElement('afterend', a1); last = a1; }
      if (ok(monthly)) last.insertAdjacentElement('afterend', link('', monthly, '<span>\u2665 Support monthly</span><i>\u2197</i>'));
    }
    var socials = document.querySelector('.newsletter__socials');
    if (socials && !socials.querySelector('[data-donate]')) {
      if (ok(once)) socials.appendChild(link('newsletter__social', once, '\u2665 Support us'));
      if (ok(monthly)) socials.appendChild(link('newsletter__social', monthly, '\u2665 Support monthly'));
      var note = document.createElement('p');
      note.className = 'newsletter__note';
      note.setAttribute('data-donate', '');
      note.style.marginTop = '14px';
      note.textContent = 'Support is voluntary and goes to the founder\u2019s work on HAB\u00c4NE. Tips and monthly support start at 10 euros. No product, shares or financial return.';
      socials.insertAdjacentElement('afterend', note);
    }
  }

  function run() {
    try {
      var c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (c && Date.now() - c.t < 600000) return show(c.u, c.m);
    } catch (e) {}
    fetch(base + '/api/v1/homepage')
      .then(function (r) { return r.json(); })
      .then(function (r) {
        var s = (r.data && r.data.studio) || {}, u = s.donate_url || '', m = s.donate_monthly_url || '';
        try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), u: u, m: m })); } catch (e) {}
        show(u, m);
      })
      .catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
