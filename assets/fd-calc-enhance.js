/* FD Calculator page: "Estimate Your FD Returns" look.
   Adds sliders beside the amount and tenure boxes, Senior Citizen / Woman Depositor tick chips, a company logo, and a
   donut + maturity card for the result. The page's own form and calculator keep doing the work: every control here
   writes to the original field and fires its event, and the result is drawn from the page's 'mh-calc' event. */
(function () {
  'use strict';
  var form = document.getElementById('calcForm'), res = document.querySelector('section.res');
  if (!form || !res || !window.mhCalc) return;
  var $ = function (id) { return document.getElementById(id); };
  var ce = function (t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  var num = function (s) { return parseFloat(String(s).replace(/[^\d.]/g, '')) || 0; };
  var fire = function (el, type) { el.dispatchEvent(new Event(type, {bubbles: true})); };
  document.documentElement.classList.add('cx-js');

  /* company badge: short name in a white pill, as in the design */
  var LOGO = {'bajaj-finance': 'Bajaj Finance', 'shriram-finance': 'Shriram Finance', 'mahindra-finance': 'Mahindra & Mahindra Financial Services Limited',
    'icici-home-finance': 'ICICI HFC', 'lic-housing-finance': 'LIC HFL', 'pnb-housing-finance': 'PNB Housing',
    'hdfc-bank': 'HDFC Bank', 'utkarsh-small-finance-bank': 'Utkarsh SFB'};
  var coField = $('co').closest('.field'), logo = ce('span', 'cx-logo'); logo.hidden = true;
  coField.insertBefore(logo, coField.querySelector('.select'));

  /* money boxes show Indian grouping (1,00,000); the original number field stays, hidden, and holds the value */
  var moneyBoxes = [];
  ['amt', 'target'].forEach(function (id) {
    var real = $(id); if (!real) return;
    var box = ce('input', real.className + ' cx-money'); box.type = 'text'; box.inputMode = 'numeric'; box.autocomplete = 'off'; box.id = id + '-view';
    var lab = document.querySelector('label[for="' + id + '"]'); if (lab) lab.setAttribute('for', box.id);
    var show = function () { box.value = Math.round(parseFloat(real.value) || 0).toLocaleString('en-IN'); };
    box.addEventListener('input', function () { real.value = box.value.replace(/\D/g, ''); fire(real, 'input'); });
    box.addEventListener('blur', function () { fire(real, 'change'); show(); });
    real.style.display = 'none'; real.parentNode.insertBefore(box, real);
    moneyBoxes.push({real: real, box: box, show: show}); show();
  });

  /* amount slider (log scale) and tenure slider */
  var MINA = 1000, MAXA = 10000000, LOGR = Math.log(MAXA / MINA);
  function amtFrom(v) { var a = MINA * Math.exp(LOGR * v / 1000), st = a < 100000 ? 1000 : a < 1000000 ? 5000 : 50000; return Math.min(MAXA, Math.max(MINA, Math.round(a / st) * st)); }
  function posOf(a) { return Math.round(1000 * Math.log(Math.min(MAXA, Math.max(MINA, a)) / MINA) / LOGR); }
  function slider(inputId, label, min, max, step, onslide) {
    var inp = $(inputId), f = inp.closest('.field'), sl = ce('input', 'cx-sl'), ends = ce('div', 'cx-ends');
    sl.type = 'range'; sl.min = min; sl.max = max; sl.step = step; sl.setAttribute('aria-label', label);
    ends.setAttribute('aria-hidden', 'true'); ends.appendChild(ce('span')); ends.appendChild(ce('span'));
    var row = f.querySelector('.row2'); row.parentNode.insertBefore(sl, row.nextSibling); sl.parentNode.insertBefore(ends, sl.nextSibling);
    sl.addEventListener('input', function () { onslide(sl); });
    return {inp: inp, sl: sl, ends: ends};
  }
  function paint(sl) { sl.style.setProperty('--p', ((sl.value - sl.min) / (sl.max - sl.min) * 100) + '%'); }
  var A = slider('amt', 'Total investment slider', 0, 1000, 1, function (sl) { A.inp.value = amtFrom(+sl.value); paint(sl); fire(A.inp, 'input'); });
  A.ends.children[0].textContent = inr(MINA); A.ends.children[1].textContent = '₹1,00,00,000';
  var T = slider('ten', 'Tenure slider', 12, 60, 1, function (sl) { T.inp.value = sl.value; paint(sl); fire(T.inp, 'input'); });

  /* Interest Rate box beside Interest Paid */
  var payField = $('pay').closest('.field'), rate = ce('div', 'field cx-rate');
  var rl = ce('span', 'flabel', 'Interest Rate'), ro = ce('output', 'cx-ratebox'); ro.setAttribute('aria-hidden', 'true');
  rate.appendChild(rl); rate.appendChild(ro); payField.parentNode.insertBefore(rate, payField.nextSibling);

  /* Senior Citizen / Woman Depositor ticks (the original dropdowns stay, hidden, and are kept in step) */
  var ticks = ce('div', 'cx-ticks'); ticks.setAttribute('role', 'group'); ticks.setAttribute('aria-label', 'Extra rate');
  function tick(selId, text) {
    var sel = $(selId), lab = ce('label', 'cx-tick'), cb = ce('input'), box = ce('span', 'cx-tickbox');
    cb.type = 'checkbox'; box.setAttribute('aria-hidden', 'true'); lab.appendChild(cb); lab.appendChild(box); lab.appendChild(ce('span', '', text));
    cb.addEventListener('change', function () { sel.value = cb.checked ? 'yes' : 'no'; fire(sel, 'change'); });
    ticks.appendChild(lab); return {cb: cb, sel: sel};
  }
  var tS = tick('senior', document.querySelector('label[for="senior"]').textContent), tW = tick('women', document.querySelector('label[for="women"]').textContent);
  rate.parentNode.insertBefore(ticks, rate.nextSibling);
  var womenNote = $('women').closest('.field').querySelector('.basis');
  if (womenNote) { var wn = ce('p', 'basis cx-wnote', womenNote.textContent); ticks.parentNode.insertBefore(wn, ticks.nextSibling); }

  /* result block: donut + maturity card */
  var R = 70, C = 2 * Math.PI * R, NS = 'http://www.w3.org/2000/svg';
  var out = ce('div', 'cxr'); out.setAttribute('aria-hidden', 'true');
  out.innerHTML =
    '<div class="cxr__chart"><div class="cxr__dwrap"><svg viewBox="0 0 180 180"></svg><div class="cxr__center"><b></b><span>total gain</span></div></div>' +
    '<div class="cxr__legend"><div><i style="background:#16205B"></i><b>Invested Amount</b><small data-k="inv"></small></div><div><i style="background:#FF4A00"></i><b>Total Interest</b><small data-k="ret"></small></div></div></div>' +
    '<div class="cxr__card"><div class="cxr__lbl"></div><div class="cxr__big"></div>' +
    '<dl class="cxr__split"><div><dt>Amount Deposited</dt><dd data-k="dep"></dd></div><div><dt data-k="il"></dt><dd class="is-ret" data-k="int"></dd></div></dl>' +
    '<dl class="cxr__split cxr__split--2"><div><dt data-k="rl"></dt><dd data-k="rt"></dd></div><div><dt data-k="dl"></dt><dd data-k="dt"></dd></div></dl></div>';
  var svg = out.querySelector('svg'), segs = [];
  [['inv', '#16205B'], ['ret', '#FF4A00']].forEach(function (s) {
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', 90); c.setAttribute('cy', 90); c.setAttribute('r', R); c.setAttribute('fill', 'none'); c.setAttribute('stroke', s[1]);
    c.setAttribute('stroke-width', 26); c.setAttribute('transform', 'rotate(-90 90 90)'); svg.appendChild(c); segs.push(c);
  });
  /* hover / focus / click on a slice or legend row highlights it and shows its figure in the centre */
  var cur = {P: 0, I: 0}, on = null, KEYS = ['inv', 'ret'], ctrB = out.querySelector('.cxr__center b'), ctrS = out.querySelector('.cxr__center span');
  var rows = [].slice.call(out.querySelectorAll('.cxr__legend > div'));
  out.removeAttribute('aria-hidden'); out.querySelector('.cxr__dwrap').setAttribute('aria-hidden', 'true');
  function hl(k) {
    on = k;
    segs.forEach(function (c, i) { c.classList.toggle('is-on', KEYS[i] === k); c.classList.toggle('is-off', !!k && KEYS[i] !== k); });
    rows.forEach(function (r, i) { r.setAttribute('aria-pressed', String(KEYS[i] === k)); });
    if (k === 'inv') { ctrB.textContent = inr(cur.P); ctrS.textContent = 'Invested'; }
    else if (k === 'ret') { ctrB.textContent = inr(cur.I); ctrS.textContent = 'Total Interest · ' + (cur.P ? cur.I / cur.P * 100 : 0).toFixed(1) + '%'; }
    else { ctrB.textContent = '+' + (cur.P ? cur.I / cur.P * 100 : 0).toFixed(1) + '%'; ctrS.textContent = 'total gain'; }
  }
  segs.forEach(function (c, i) {
    c.classList.add('cxr__seg');
    c.addEventListener('mouseenter', function () { hl(KEYS[i]); });
    c.addEventListener('mouseleave', function () { hl(null); });
    c.addEventListener('click', function () { hl(on === KEYS[i] ? null : KEYS[i]); });
  });
  rows.forEach(function (r, i) {
    r.classList.add('cxr__lg'); r.setAttribute('role', 'button'); r.tabIndex = 0; r.setAttribute('aria-pressed', 'false');
    r.addEventListener('mouseenter', function () { hl(KEYS[i]); });
    r.addEventListener('mouseleave', function () { hl(null); });
    r.addEventListener('focus', function () { hl(KEYS[i]); });
    r.addEventListener('blur', function () { hl(null); });
    r.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hl(on === KEYS[i] ? null : KEYS[i]); } });
  });
  var head = $('rHead'); head.parentNode.insertBefore(out, head.nextSibling);
  var q = function (k) { return out.querySelector('[data-k="' + k + '"]'); };
  var labels = res.querySelectorAll('.stat__label');

  function update(r) {
    if (!r) return;
    var st = r.stats, I = num(st[1]), M = num(st[2]), P = 0;
    if (r.rows && r.rows.length) { P = r.rows.reduce(function (a, row) { return a + num(row[4]); }, 0); }
    if (!P) P = Math.max(0, M - I);
    var tot = P + I, f = tot ? I / tot : 0, gap = 2;
    segs[1].setAttribute('stroke-dasharray', Math.max(0, C * f - gap).toFixed(2) + ' ' + C.toFixed(2)); segs[1].setAttribute('stroke-dashoffset', '0');
    segs[0].setAttribute('stroke-dasharray', Math.max(0, C * (1 - f) - gap).toFixed(2) + ' ' + C.toFixed(2)); segs[0].setAttribute('stroke-dashoffset', (-C * f).toFixed(2));
    cur.P = P; cur.I = I; hl(on);
    q('inv').textContent = inr(P);
    q('ret').textContent = inr(I) + ' · ' + (P ? I / P * 100 : 0).toFixed(1) + '%';
    out.querySelector('.cxr__lbl').textContent = labels[2] ? labels[2].textContent : '';
    out.querySelector('.cxr__big').textContent = st[2];
    q('dep').textContent = inr(P); q('int').textContent = st[1];
    q('il').textContent = labels[1] ? labels[1].textContent : ''; q('rl').textContent = labels[0] ? labels[0].textContent : ''; q('dl').textContent = labels[3] ? labels[3].textContent : '';
    q('rt').textContent = st[0]; q('dt').textContent = st[3];
    ro.textContent = st[0] + ' p.a.';
    syncControls();
  }

  function syncControls() {
    var inp = A.inp, a = parseFloat(inp.value) || MINA; A.sl.value = posOf(a); paint(A.sl);
    var lbl = document.querySelector('label[for="ten"]'), days = lbl && /Days/i.test(lbl.textContent);
    T.sl.min = days ? 7 : 12; T.sl.max = days ? 1825 : 60;
    T.ends.children[0].textContent = days ? '7 Days' : '12 Months'; T.ends.children[1].textContent = days ? '1825 Days' : '60 Months';
    T.sl.value = parseFloat(T.inp.value) || T.sl.min; paint(T.sl);
    tS.cb.checked = tS.sel.value === 'yes'; tW.cb.checked = tW.sel.value === 'yes';
    moneyBoxes.forEach(function (m) { if (document.activeElement !== m.box) m.show(); });
    var lg = LOGO[$('co').value];
    if (lg) { logo.textContent = lg; logo.hidden = false; } else logo.hidden = true;
  }

  document.addEventListener('mh-calc', function (e) { update(e.detail); });
  update(window.mhCalc());
})();
