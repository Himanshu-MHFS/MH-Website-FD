/* fd-fold.js: shortens long FD pages by folding sections. Nothing is removed.
   - The section's own heading becomes the button that opens it (no new wording),
     except the Explorer, which gets a "Show all / Show fewer plans" button.
   - Folded content uses hidden="until-found", so the browser's Find (Ctrl+F) still
     finds it and opens the section. Links into a folded section open it. Printing opens all.
   - Runs only on pages with body.fd-ref. If this script does not run, every section
     stays open exactly as before. */
(function () {
  'use strict';
  var body = document.body;
  if (!body || !body.classList.contains('fd-ref')) return;

  var untilFound = 'onbeforematch' in body;
  var folds = [];
  var n = 0;
  function uid() { n += 1; return 'fd-fold-' + n; }

  function hide(el) { el.setAttribute('hidden', untilFound ? 'until-found' : ''); }

  function fold(heading, parts, startOpen) {
    parts = parts.filter(function (el) { return el && el.nodeType === 1; });
    if (!heading || !parts.length) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fd-fold__btn';
    while (heading.firstChild) btn.appendChild(heading.firstChild);
    heading.appendChild(btn);
    heading.classList.add('fd-fold__h');
    var ids = parts.map(function (el) {
      if (!el.id) el.id = uid();
      el.classList.add('fd-fold__part');
      el.addEventListener('beforematch', function () { set(true); });
      return el.id;
    });
    btn.setAttribute('aria-controls', ids.join(' '));
    function set(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      heading.classList.toggle('is-open', open);
      parts.forEach(function (el) { if (open) el.removeAttribute('hidden'); else hide(el); });
    }
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    set(!!startOpen);
    folds.push({ heading: heading, parts: parts, set: set, btn: btn });
  }

  function after(a, b) { return !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING); }
  function kids(el, skip) { return Array.prototype.filter.call(el.children, function (c) { return c !== skip; }); }

  /* 1. FD Interest Rates: each bank group (Public, Private, Small Finance, Co-operative, Foreign) */
  document.querySelectorAll('section.br-grp').forEach(function (sec) {
    var h = sec.querySelector(':scope > h2');
    if (h) fold(h, kids(sec, h), false);
  });

  /* 2. Bank and company pages: the cards under "About Company".
        "Documents" (the download tiles) stays open. */
  var aboutCo = document.getElementById('about-company');
  var aboutFd = document.getElementById('about-fd');
  if (aboutCo) {
    document.querySelectorAll('.uc-card').forEach(function (card) {
      if (!after(aboutCo, card) || card.querySelector('.uc-doc')) return;
      if (aboutFd && after(aboutFd, card)) return; /* "About Fixed Deposit" cards stay open */
      var h = card.querySelector(':scope > h3');
      if (h) fold(h, kids(card, h), false);
    });
  }

  /* 3. FD Calculator: the "How the FD Calculator Works" article (up to the next h2) */
  Array.prototype.forEach.call(document.querySelectorAll('.sr-content > h2'), function (h) {
    if (h.textContent.trim().indexOf('How the FD Calculator Works') !== 0) return;
    var parts = [];
    for (var el = h.nextElementSibling; el && el.tagName !== 'H2'; el = el.nextElementSibling) parts.push(el);
    fold(h, parts, false);
  });

  /* 4. FD Explorer: show the first 10 plans, then "Show all plans" */
  var table = document.querySelector('#plans, table.plans');
  if (table) {
    var LIMIT = 10;
    var holder = table.closest('.fx-res') || table.parentElement;
    var anchor = table.closest('.table-wrap') || table;
    var more = document.createElement('button');
    more.type = 'button';
    more.className = 'btn btn-secondary fd-more';
    holder.classList.add('fd-capped');
    anchor.insertAdjacentElement('afterend', more);
    var capped = true;
    function rows() { return table.tBodies[0] ? table.tBodies[0].rows.length : 0; }
    function sync() {
      var total = rows();
      more.hidden = total <= LIMIT;
      more.textContent = capped ? 'Show all ' + total + ' plans' : 'Show fewer plans';
      more.setAttribute('aria-expanded', capped ? 'false' : 'true');
      holder.classList.toggle('fd-capped', capped);
    }
    more.addEventListener('click', function () {
      capped = !capped;
      sync();
      if (capped) table.scrollIntoView({ block: 'start' });
    });
    new MutationObserver(sync).observe(table, { childList: true, subtree: true });
    sync();
  }

  /* Links into a folded section open it */
  function openFor(target) {
    if (!target) return;
    folds.forEach(function (f) {
      if (f.heading === target || f.heading.contains(target) || target.contains(f.heading) ||
          f.parts.some(function (p) { return p === target || p.contains(target); })) f.set(true);
    });
  }
  function onHash() {
    if (!location.hash) return;
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) { openFor(t); t.scrollIntoView(); }
  }
  window.addEventListener('hashchange', onHash);
  if (location.hash) onHash();

  /* Printing shows everything, then restores */
  var before = [];
  window.addEventListener('beforeprint', function () {
    before = folds.map(function (f) { return f.btn.getAttribute('aria-expanded') === 'true'; });
    folds.forEach(function (f) { f.set(true); });
    body.classList.add('fd-print');
  });
  window.addEventListener('afterprint', function () {
    folds.forEach(function (f, i) { f.set(before[i]); });
    body.classList.remove('fd-print');
  });
})();
