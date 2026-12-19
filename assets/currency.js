/* HABÄNE — display currency follows the country flag. Prices are stored in EUR; this converts for display. */
(function (g) {
  'use strict';
  var KEY = 'habane_currency_cc', RATE_KEY = 'habane_fx_v1';
  var EUR = 'AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK'.split(' ');
  var MAP = { GB:'GBP', US:'USD', CA:'CAD', AU:'AUD', NZ:'NZD', CH:'CHF', IN:'INR', JP:'JPY', KR:'KRW', CN:'CNY', HK:'HKD', SG:'SGD', AE:'AED', SA:'SAR', IL:'ILS', TR:'TRY', ZA:'ZAR', EG:'EGP', NG:'NGN', MX:'MXN', BR:'BRL', AR:'ARS', CL:'CLP', DK:'DKK', SE:'SEK', NO:'NOK', IS:'ISK', PL:'PLN', CZ:'CZK', HU:'HUF', RO:'RON', BG:'BGN' };
  EUR.forEach(function (c) { MAP[c] = 'EUR'; });
  var FALLBACK = { EUR:1, USD:1.08, GBP:0.85, CAD:1.47, AUD:1.65, NZD:1.78, CHF:0.95, INR:90, JPY:165, KRW:1480, CNY:7.8, HKD:8.4, SGD:1.45, AED:3.97, SAR:4.05, ILS:4.0, TRY:35, ZAR:20, EGP:52, NGN:1700, MXN:19.5, BRL:5.5, ARS:1000, CLP:1000, DKK:7.46, SEK:11.3, NOK:11.6, ISK:150, PLN:4.3, CZK:25, HUF:395, RON:4.97, BGN:1.96 };
  var rates = FALLBACK;
  try { var c = JSON.parse(localStorage.getItem(RATE_KEY) || 'null'); if (c && c.r) rates = Object.assign({}, FALLBACK, c.r); if (!c || Date.now() - c.t > 43200000) refresh(); } catch (e) { refresh(); }
  function refresh() {
    try {
      fetch('https://open.er-api.com/v6/latest/EUR').then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.rates) { localStorage.setItem(RATE_KEY, JSON.stringify({ t: Date.now(), r: d.rates })); rates = Object.assign({}, FALLBACK, d.rates); }
      }).catch(function () {});
    } catch (e) {}
  }
  var cc = 'DE';
  try { cc = localStorage.getItem(KEY) || 'DE'; } catch (e) {}
  var used = null;
  function code() { return MAP[cc] || 'EUR'; }
  function convert(eur) { return Number(eur) * (rates[code()] || 1); }
  function format(eur, digits) {
    used = code();
    var cur = code();
    var o = { style: 'currency', currency: cur };
    if (digits === 0) { o.maximumFractionDigits = 0; }
    try { return new Intl.NumberFormat(cur === 'EUR' ? 'de-DE' : 'en-' + (cc === 'GB' ? 'GB' : cc === 'IN' ? 'IN' : 'US'), o).format(convert(eur)); }
    catch (e) { return convert(eur).toFixed(2) + ' ' + cur; }
  }
  function symbol() {
    try { var p = new Intl.NumberFormat('en', { style: 'currency', currency: code(), currencyDisplay: 'narrowSymbol' }).formatToParts(0); for (var i = 0; i < p.length; i++) if (p[i].type === 'currency') return p[i].value; } catch (e) {}
    return code();
  }
  function paintFooter() {
    var a = document.querySelectorAll('[data-footer-currency]'), b = document.querySelectorAll('[data-footer-region]'), i;
    for (i = 0; i < a.length; i++) a[i].textContent = code() + ' (' + symbol() + ')';
    for (i = 0; i < b.length; i++) b[i].textContent = (EUR.indexOf(cc) > -1 ? 'EU' : cc) + ' / EN';
  }
  // Every euro amount written on the page (static text, store content, scripts) is converted where it appears.
  var AMOUNT = /€\s?(\d[\d.,]*\d|\d)|(\d[\d.,]*\d|\d)\s?€/g;
  function toNumber(s, german) {
    if (german || /^\d{1,3}(\.\d{3})+$/.test(s)) return Number(s.replace(/\./g, '').replace(',', '.'));
    return Number(s.replace(/,/g, ''));
  }
  function convertText(node) {
    var t = node.nodeValue, el = node.parentElement;
    if (t.indexOf('€') < 0 || !el || el.closest('script,style,textarea,[contenteditable="true"],[data-footer-currency]')) return;
    var n = t.replace(AMOUNT, function (m, after, before) {
      var v = toNumber(after || before, !!before);
      return isFinite(v) ? format(v, v % 1 ? undefined : 0) : m;
    });
    if (n !== t) node.nodeValue = n;
  }
  function convertPage(root) {
    if (code() === 'EUR' || !root) return;
    if (root.nodeType === 3) return convertText(root);
    var w = document.createTreeWalker(root, 4), list = [], x;
    while ((x = w.nextNode())) list.push(x);
    list.forEach(convertText);
  }
  function start() {
    paintFooter();
    convertPage(document.body);
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        if (r.type === 'characterData') convertPage(r.target);
        else Array.prototype.forEach.call(r.addedNodes, convertPage);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function setCountry(c2) {
    c2 = String(c2 || '').toUpperCase();
    if (!c2) return;
    var before = code();
    cc = c2;
    try { localStorage.setItem(KEY, cc); } catch (e) {}
    paintFooter();
    // Amounts already on screen are in the old currency: reload to redraw them.
    // Only if the choice was saved, otherwise the reloaded page would ask again and loop.
    if (used && used !== code()) { try { if (localStorage.getItem(KEY) === cc) location.reload(); } catch (e) {} }
    else if (before !== code()) convertPage(document.body);
  }
  g.habaneCurrency = { setCountry: setCountry, format: format, convert: convert, code: code, symbol: symbol, paintFooter: paintFooter };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(window);
