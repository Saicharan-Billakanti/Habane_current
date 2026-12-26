/* Studio notebook, community poll (login required) and Connect section. Content comes from the admin
   (Content → Studio & Community); defaults below are used until something is saved. */
(function () {
  var root = document.getElementById('hs-root');
  if (!root) return;
  var DEFAULT_PAGES = [
    { category: 'DESIGN', title: 'WHY WE DESIGNED THE X1 AROUND REPAIRABILITY FIRST', body: 'Most luggage is designed to be replaced. We started from the opposite assumption - and it changed everything about how the X1 is constructed.', note: 'Built to be repaired, not replaced.', image: '', link: 'blog.html' },
    { category: 'CULTURE', title: 'THE MIGRANT ACCELERATOR AND THE BIRTH OF HABÄNE', body: 'How a programme for founders who move between worlds gave us the space to ask better questions about what travel gear should be.', note: 'Between places, better perspective.', image: '', link: 'blog.html' },
    { category: 'ENGINEERING', title: 'GERMAN ENGINEERING DISCIPLINE APPLIED TO A TRAVEL SYSTEM', body: 'What happens when you apply automotive engineering thinking to everyday carry? We found out.', note: 'Precision, packed.', image: '', link: 'blog.html' }
  ];
  var DEFAULT_POLL = { question: 'Which principle should we never compromise on?', options: ['Repairability', 'Material Quality', 'Lifetime Durability', 'Sustainability', 'Simplicity', 'Lightweight'].map(function (l) { return { id: l.toLowerCase().replace(/\s+/g, '-'), label: l }; }) };
  var DEFAULT_SOCIAL = [['Instagram', 'https://www.instagram.com/habaneway/'], ['Facebook', 'https://www.facebook.com/habaneway'], ['X', 'https://x.com/habaneway'], ['LinkedIn', 'https://www.linkedin.com/company/habane/'], ['YouTube', 'https://www.youtube.com/@habaneway']].map(function (a) { return { platform: a[0], url: a[1] }; });
  var cfg = {};

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /** Admin text may contain b/i/u/br only — everything else is escaped. */
  function rich(h) {
    return esc(h).replace(/&lt;(\/?)(b|i|u|strong|em)&gt;/gi, '<$1$2>').replace(/&lt;br\s*\/?&gt;/gi, '<br>').replace(/&lt;div&gt;/gi, '<br>').replace(/&lt;\/div&gt;/gi, '');
  }
  function img(p) { return p ? (window.habaneImageUrl ? window.habaneImageUrl(p) : p) : ''; }
  function safeUrl(u) { return /^(https?:\/\/|mailto:|[a-z0-9_\-./?=&#]+$)/i.test(u || '') ? u : '#'; }

  /* ── Notebook ── */
  var pages = DEFAULT_PAGES, spread = 0;
  function pageHtml(p, n, side) {
    if (!p) return '<div class="hs-page hs-page--' + side + ' hs-page--empty"></div>';
    return '<div class="hs-page hs-page--' + side + '"><div class="hs-page__head"><span>' + String(n).padStart(2, '0') + '</span><span>' + esc(p.category) + '</span></div>' +
      '<h3>' + esc(p.title) + '</h3><div class="hs-page__body">' + rich(p.body) + '</div>' +
      (p.image ? '<div class="hs-page__photo"><img src="' + esc(img(p.image)) + '" alt="" loading="lazy"></div>' : '') +
      (p.note ? '<div class="hs-page__note">' + esc(p.note) + '</div>' : '') +
      (p.link ? '<a class="hs-page__more" href="' + esc(safeUrl(p.link)) + '">Read more →</a>' : '') + '</div>';
  }
  function renderBook(dir) {
    var book = root.querySelector('.hs-book'), nav = root.querySelector('.hs-book__nav');
    var i = spread * 2;
    book.className = 'hs-book' + (dir ? ' is-turning-' + dir : '');
    book.querySelectorAll('.hs-page').forEach(function (e) { e.remove(); });
    var spine = book.querySelector('.hs-book__spine');
    spine.insertAdjacentHTML('beforebegin', pageHtml(pages[i], i + 1, 'l'));
    spine.insertAdjacentHTML('afterend', pageHtml(pages[i + 1], i + 2, 'r'));
    var last = Math.ceil(pages.length / 2) - 1;
    nav.querySelector('[data-hs-prev]').disabled = spread <= 0;
    nav.querySelector('[data-hs-next]').disabled = spread >= last;
    nav.querySelector('.hs-book__count').textContent = (spread + 1) + ' / ' + (last + 1);
  }

  /* ── Poll ── */
  var poll = null, pending = null, mine = null;
  function pollHtml() {
    var p = poll;
    var rows = p.options.map(function (o) {
      return '<button type="button" class="hs-opt' + (mine === o.id ? ' is-mine' : '') + '" data-hs-vote="' + esc(o.id) + '"><span class="hs-opt__dot"></span><span style="flex:1"><span style="display:flex"><span class="hs-opt__label">' + esc(o.label) + '</span><span class="hs-opt__pct">' + (o.percent || 0) + '%</span></span><span class="hs-opt__bar"><i style="width:' + (o.percent || 0) + '%"></i></span></span></button>';
    }).join('');
    var r = 56, c = 2 * Math.PI * r, top = Math.max.apply(null, p.options.map(function (o) { return o.percent || 0; }).concat([0]));
    return rows + '<div class="hs-poll__msg" data-hs-msg></div>';
  }
  function paintPoll() {
    var el = root.querySelector('[data-hs-poll]'); if (!el || !poll) return;
    el.innerHTML = pollHtml();
    var total = root.querySelector('[data-hs-total]');
    var r = 62, c = 2 * Math.PI * r, share = poll.total ? 0.26 + 0.2 * Math.min(1, poll.total / 5000) : 0;
    if (total) total.innerHTML = '<svg width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="' + r + '" fill="none" stroke="#eef0f6" stroke-width="9"/><circle cx="75" cy="75" r="' + r + '" fill="none" stroke="#0a0f5a" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + (c * share) + ' ' + c + '"/></svg><b>' + Number(poll.total).toLocaleString('en-US') + '</b>';
    var foot = root.querySelector('[data-hs-thanks]'); if (foot) foot.innerHTML = mine ? 'Thank you for<br>sharing your voice.' : 'Log in and cast your vote.';
  }
  function msg(t) { var m = root.querySelector('[data-hs-msg]'); if (m) m.textContent = t; }
  function loadPoll() {
    if (!window.habaneApi || !habaneApi.getPoll) return fallbackPoll();
    var tokenP = window.habaneAuth && habaneAuth.getToken ? habaneAuth.getToken() : Promise.resolve(null);
    return tokenP.then(function (t) { return habaneApi.getPoll(t); }).then(function (d) {
      poll = d; if (!poll.options.length) poll = null; mine = d.my_vote; if (!poll) return fallbackPoll(); paintPoll();
    }).catch(fallbackPoll);
  }
  function fallbackPoll() {
    var o = (cfg.poll && cfg.poll.options && cfg.poll.options.length) ? cfg.poll.options : DEFAULT_POLL.options;
    poll = { question: (cfg.poll && cfg.poll.question) || DEFAULT_POLL.question, total: 0, options: o.map(function (x) { return { id: x.id, label: x.label, votes: 0, percent: 0 }; }) };
    paintPoll();
  }
  function vote(id) {
    var user = window.habaneAuth && habaneAuth.getUser();
    if (!user) {
      pending = id; msg('Please log in to cast your vote.');
      var b = document.querySelector('[data-login-open]'); if (b) b.click();
      return;
    }
    habaneAuth.getToken().then(function (t) { return habaneApi.votePoll(id, t); }).then(function (d) { poll = d; mine = d.my_vote; paintPoll(); msg('Vote saved.'); })
      .catch(function (e) { msg((e && e.message) || 'Could not save your vote.'); });
  }

  /* ── Layout ── */
  function build() {
    var social = (cfg.social && cfg.social.length ? cfg.social : DEFAULT_SOCIAL).filter(function (s) { return s.url; });
    var reels = cfg.reels || [];
    root.innerHTML =
      '<section class="hs hs-studio" id="studio"><div><p class="hs__label">FROM THE STUDIO</p><h2>What we are thinking about.</h2><hr><p class="hs-studio__desc">Notes from the field.<br>Ideas we\'re building, breaking<br>and rebuilding.</p></div>' +
      '<div class="hs-binder"><div class="hs-book"><div class="hs-book__spine">' + new Array(11).join('<i></i>') + '</div></div>' +
      '<div class="hs-book__nav"><button type="button" data-hs-prev aria-label="Turn page left">← Turn left</button><span class="hs-book__count"></span><button type="button" data-hs-next aria-label="Turn page right">Turn right →</button></div></div></section>' +
      '<section class="hs hs-voice" id="community"><p class="hs__label">07 — YOUR VOICE</p><h2>Which principle should never be compromised?</h2><div class="hs-voice__grid">' +
      '<div class="hs-card"><div class="hs-card__tag">WE BELIEVE</div><p style="font-size:18px">Good decisions aren\'t<br>made alone.<br><mark>They\'re made together.</mark></p><div class="hs-card__foot">Vote and shape<br>what comes next.</div></div>' +
      '<div class="hs-card"><div class="hs-card__tag">YOUR VOICE</div><p data-hs-q style="margin-bottom:22px"></p><div data-hs-poll></div></div>' +
      '<div class="hs-card"><div class="hs-card__tag">LIVE UPDATE</div><div class="hs-ring" data-hs-total></div><div class="hs-card__foot" data-hs-thanks style="text-align:center"></div></div>' +
      '<div class="hs-card"><div class="hs-card__tag">WE LISTEN</div><p style="font-size:18px">Every insight,<br>every vote,<br>helps us build better.</p><div class="hs-card__foot">Check back every<br>week to see how<br>things are shaping up.</div></div></div></section>' +
      '<section class="hs hs-connect" id="connect"><p class="hs__label">11 — CONNECT</p><div><h2>Stay inside<br>the movement.</h2><p class="hs-connect__sub">No noise. Only the important things — new objects, updates from the studio and invitations to shape what we build next.</p>' +
      (/^https:\/\//i.test(cfg.donate_url || '') ? '<a class="hs-donate" data-hs-donate target="_blank" rel="noopener noreferrer" href="' + esc(cfg.donate_url) + '">♥ Support us</a>' : '') +
        (/^https:\/\//i.test(cfg.donate_monthly_url || '') ? ' <a class="hs-donate" data-hs-donate target="_blank" rel="noopener noreferrer" href="' + esc(cfg.donate_monthly_url) + '">♥ Support monthly</a>' : '') +
        (/^https:\/\//i.test((cfg.donate_url || '') + (cfg.donate_monthly_url || '')) ? '<p class="hs-connect__sub" style="font-size:12px;margin-top:12px">Support is voluntary and goes to the founder’s work on HABÄNE. Tips and monthly support start at 10 euros. No product, shares or financial return.</p>' : '') + '</div>' +
      '<div><form class="hs-form" data-hs-sub><input type="email" required placeholder="your@email.com" aria-label="Email address"><button type="submit">Subscribe ↗</button></form><p class="hs-note" data-hs-subnote>No spam. Unsubscribe at any time.</p>' +
      '<div class="hs-social">' + social.map(function (s) { return '<a href="' + esc(safeUrl(s.url)) + '" target="_blank" rel="noopener">' + esc(s.platform) + '</a>'; }).join('') + '</div>' +
      (reels.length ? '<div class="hs-reels">' + reels.map(function (u, i) { return '<a href="' + esc(safeUrl(u)) + '" target="_blank" rel="noopener">▶ Reel ' + (i + 1) + '</a>'; }).join('') + '</div>' : '') + '</div></section>';
    root.querySelector('[data-hs-q]').textContent = (poll && poll.question) || (cfg.poll && cfg.poll.question) || DEFAULT_POLL.question;
    renderBook();
  }
  root.addEventListener('click', function (e) {
    var v = e.target.closest('[data-hs-vote]'); if (v) return vote(v.getAttribute('data-hs-vote'));
    if (e.target.closest('[data-hs-prev]') && spread > 0) { spread--; renderBook('prev'); }
    if (e.target.closest('[data-hs-next]') && spread < Math.ceil(pages.length / 2) - 1) { spread++; renderBook('next'); }
  });
  root.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-hs-sub]'); if (!f) return; e.preventDefault();
    var note = root.querySelector('[data-hs-subnote]'), email = f.querySelector('input').value.trim();
    note.textContent = 'Subscribing…';
    habaneApi.subscribeNewsletter({ email: email, consent_text: 'I agree to receive HABÄNE updates.', source: 'connect' })
      .then(function () { note.textContent = 'Almost done: check your inbox and confirm your email.'; f.reset(); })
      .catch(function (err) { note.textContent = (err && err.message) || 'Could not subscribe right now.'; });
  });

  build(); fallbackPoll();
  (window._homepageDataPromise || Promise.resolve(null)).then(function (hp) {
    var s = hp && hp.studio; if (s) cfg = s;
    if (cfg.notebook && cfg.notebook.length) pages = cfg.notebook;
    spread = 0; build(); loadPoll();
  });
  if (window.habaneAuth) habaneAuth.onAuthChange(function (u) {
    loadPoll().then(function () { if (u && pending) { var id = pending; pending = null; vote(id); } });
  });
})();
