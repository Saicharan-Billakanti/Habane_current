/* HABÄNE Passport — logged-in customers collect stamps for things they do on the site.
   Stored per account in this browser (localStorage). */
(function () {
  if (!window.habaneAuth || !window.habaneApi) return;
  var STAMPS = [
    { id: 'boarded',   name: 'Boarded',    desc: 'Log in to HABÄNE',               icon: '✈' },
    { id: 'insider',   name: 'Insider',    desc: 'Join the newsletter',            icon: '✉' },
    { id: 'navigator', name: 'Navigator',  desc: 'Use Find Your Object',           icon: '◎' },
    { id: 'packer',    name: 'Packer',     desc: 'Add an object to your bag',      icon: '▣' },
    { id: 'curator',   name: 'Curator',    desc: 'Save an object to your wishlist', icon: '♡' },
    { id: 'voice',     name: 'Voice',      desc: 'Vote in the community poll',     icon: '✦' },
    { id: 'tracker',   name: 'Tracker',    desc: 'Track an order',                 icon: '⌖' },
    { id: 'critic',    name: 'Critic',     desc: 'Write a review',                 icon: '★' },
    { id: 'explorer',  name: 'Explorer',   desc: 'Visit 5 different pages',        icon: '☰' },
    { id: 'firstflight', name: 'First Flight', desc: 'Complete an order',          icon: '⚑' }
  ];
  var user = null;
  var key = function () { return 'habane_passport_' + (user && user.id); };
  function load() { try { return JSON.parse(localStorage.getItem(key()) || '{}'); } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(key(), JSON.stringify(d)); } catch (e) {} }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* Server sync: stamps follow the account across devices; local copy is the offline fallback. */
  function push(stamps) {
    if (!habaneApi.savePassport || !habaneAuth.getToken) return Promise.resolve(null);
    return habaneAuth.getToken().then(function (t) { return t ? habaneApi.savePassport(stamps, t) : null; }).catch(function () { return null; });
  }
  function sync() {
    if (!habaneApi.getPassport || !habaneAuth.getToken) return;
    habaneAuth.getToken().then(function (t) { return t ? habaneApi.getPassport(t) : null; }).then(function (res) {
      if (!res) return;
      var local = load(), remote = res.stamps || {}, merged = Object.assign({}, local), toPush = {};
      STAMPS.forEach(function (s) {
        var a = local[s.id], b = remote[s.id];
        if (b && (!a || b < a)) merged[s.id] = b;
        if (merged[s.id] && !b) toPush[s.id] = merged[s.id];
      });
      save(merged); paintFab(); if (panel && !panel.hidden) paintPanel();
      if (Object.keys(toPush).length) push(toPush);
    }).catch(function () {});
  }

  function toast(m) {
    if (window.toast) return window.toast(m);
    var t = document.createElement('div'); t.textContent = m;
    t.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#0a0f5a;color:#fff;padding:12px 20px;z-index:9999;font:600 13px Montserrat,sans-serif';
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
  }
  function award(id) {
    if (!user) return;
    var d = load(); if (d[id]) return;
    d[id] = new Date().toISOString(); save(d);
    var one = {}; one[id] = d[id]; push(one);
    var s = STAMPS.filter(function (x) { return x.id === id; })[0];
    toast('Passport stamped: ' + s.name + ' ' + s.icon);
    paintFab(); if (panel && !panel.hidden) paintPanel();
  }

  /* Track actions by wrapping the API calls the site already makes. */
  function wrap(obj, name, stamp, when) {
    var orig = obj && obj[name]; if (!orig) return;
    obj[name] = function () {
      var r = orig.apply(this, arguments);
      if (r && r.then) r.then(function (res) { if (!when || when(res)) award(stamp); }).catch(function () {});
      else award(stamp);
      return r;
    };
  }
  wrap(habaneApi, 'subscribeNewsletter', 'insider');
  wrap(habaneApi, 'addWishlist', 'curator');
  wrap(habaneApi, 'votePoll', 'voice');
  wrap(habaneApi, 'getOrder', 'tracker');
  wrap(habaneApi, 'submitReview', 'critic');
  if (window.habaneCart) wrap(habaneCart, 'add', 'packer');
  document.addEventListener('click', function (e) { if (e.target.closest('[data-match-open]')) award('navigator'); });
  if (/checkout-success/.test(location.pathname)) window.addEventListener('load', function () { award('firstflight'); });

  function trackVisit() {
    var d = load(), v = d._pages || [], p = location.pathname.split('/').pop() || 'index.html';
    if (v.indexOf(p) < 0) { v.push(p); d._pages = v; save(d); }
    if (v.length >= 5) award('explorer');
  }

  /* UI */
  var fab, panel;
  function ensureUi() {
    if (fab) return;
    var css = document.createElement('style');
    css.textContent = '.pp-fab{position:fixed;left:18px;bottom:18px;z-index:140;background:#0a0f5a;color:#fff;border:1px solid rgba(255,255,255,.25);padding:12px 16px;font:700 11px Montserrat,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;box-shadow:0 10px 30px rgba(10,15,90,.35)}.pp-fab[hidden],.pp-panel[hidden]{display:none}' +
      '.pp-panel{position:fixed;inset:0;z-index:330;background:rgba(6,9,53,.72);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:18px}' +
      '.pp-card{background:#fff;color:#050528;max-width:685px;width:100%;max-height:92vh;overflow:auto;position:relative;border-radius:22px}' +
      '.pp-card iframe{display:block;width:100%;border:0}' +
      '.pp-x{position:absolute;right:16px;top:14px;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.16);border:0;color:#fff;font-size:22px;cursor:pointer;z-index:2}' +
      '.pp-stamps{padding:4px 32px 30px}.pp-stamps h3{font:700 12px Montserrat,sans-serif;letter-spacing:.2em;text-transform:uppercase;border-top:1px solid #d5dae2;padding-top:22px;margin:0 0 18px}' +
      '.pp-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}@media(max-width:640px){.pp-grid{grid-template-columns:repeat(2,1fr)}.pp-stamps{padding:4px 16px 24px}}' +
      '.pp-stamp{text-align:center;font-size:10px}.pp-stamp i{display:grid;place-items:center;width:78px;height:78px;margin:0 auto 8px;border-radius:50%;border:2px dashed #bec5d2;font-style:normal;font-size:28px;color:#bec5d2}' +
      '.pp-stamp.on i{border:3px double #050528;color:#050528;transform:rotate(-8deg)}.pp-stamp:nth-child(even).on i{transform:rotate(7deg)}' +
      '.pp-stamp b{display:block;letter-spacing:.06em;text-transform:uppercase}.pp-stamp span{color:#4a5067;display:block;margin-top:2px;line-height:1.3}';
    document.head.appendChild(css);
    fab = document.createElement('button'); fab.className = 'pp-fab'; fab.type = 'button'; fab.hidden = true;
    fab.onclick = function () { paintPanel(); panel.hidden = false; };
    panel = document.createElement('div'); panel.className = 'pp-panel'; panel.hidden = true;
    panel.addEventListener('click', function (e) { if (e.target === panel || e.target.closest('.pp-x')) panel.hidden = true; });
    document.body.appendChild(fab); document.body.appendChild(panel);
    document.addEventListener('click', function (e) { if (e.target.closest('[data-passport-open]')) { e.preventDefault(); if (user) { paintPanel(); panel.hidden = false; } } });
  }
  function count() { var d = load(); return STAMPS.filter(function (s) { return d[s.id]; }).length; }
  function paintFab() { if (!fab) return; fab.hidden = !user; if (user) fab.textContent = '✈ Passport · ' + count() + '/' + STAMPS.length; }
  // The passport card is the Movement Passport page; only the stamps below it are redrawn.
  function paintPanel() {
    var d = load();
    if (!panel.firstChild) {
      panel.innerHTML = '<div class="pp-card" role="dialog" aria-label="HABÄNE Passport" data-lenis-prevent><button class="pp-x" type="button" aria-label="Close">×</button>' +
        '<iframe src="/HABANE-Movement-Passport.html" title="HABÄNE Movement Passport" width="685" height="900"></iframe><div class="pp-stamps"></div></div>';
    }
    panel.querySelector('.pp-stamps').innerHTML = '<h3>Stamps · ' + count() + ' / ' + STAMPS.length + '</h3><div class="pp-grid">' + STAMPS.map(function (s) {
      var on = !!d[s.id];
      return '<div class="pp-stamp' + (on ? ' on' : '') + '"><i>' + s.icon + '</i><b>' + s.name + '</b><span>' + (on ? new Date(d[s.id]).toLocaleDateString('en-GB') : s.desc) + '</span></div>';
    }).join('') + '</div>';
  }
  function onUser(u) {
    var changed = (u && u.id) !== (user && user.id);
    user = u || null; ensureUi();
    if (user && changed) { award('boarded'); trackVisit(); sync(); }
    paintFab(); if (!user && panel) { panel.hidden = true; panel.innerHTML = ''; }
  }
  habaneAuth.onAuthChange(onUser);
  onUser(habaneAuth.getUser());
})();
