/* "Documents Required to Open a Fixed Deposit": adds a Company dropdown.
   For now every company uses the general list already on the page.
   To give a company its own list later, fill LISTS below, e.g.
     'hdfc-bank': { all: ['PAN', 'Aadhaar', ...], nri: ['Passport', ...] }
   Keys of each list are the panel ids without "dk-" (all, minor, nri, huf,
   sole, firm, company, trust, ajp, govt). Anything not listed falls back to
   the general list. */
(function () {
  if (!document.body.classList.contains('fd-ref')) return;
  var split = document.querySelector('#dk-all') && document.querySelector('#dk-all').closest('.ew-split');
  if (!split) return;

  var COMPANIES = [
    ['bajaj-finance', 'Bajaj Finance'],
    ['hdfc-bank', 'HDFC Bank'],
    ['icici-home-finance', 'ICICI Home Finance'],
    ['lic-housing-finance', 'LIC Housing Finance'],
    ['mahindra-finance', 'Mahindra & Mahindra Financial Services Limited'],
    ['pnb-housing-finance', 'PNB Housing Finance'],
    ['shriram-finance', 'Shriram Finance'],
    ['utkarsh-small-finance-bank', 'Utkarsh Small Finance Bank']
  ];
  var LISTS = {};

  var panels = split.querySelectorAll('.ew-panel[id^="dk-"]');
  var general = {};
  panels.forEach(function (p) {
    general[p.id] = { list: p.querySelector('.ew-doclist').innerHTML, pill: p.querySelector('.ew-pill').textContent };
  });

  var wrap = document.createElement('div');
  wrap.className = 'fd-dkco';
  wrap.innerHTML = '<label class="fl" for="dk-co">Company<select class="select" id="dk-co">' +
    COMPANIES.map(function (c) { return '<option value="' + c[0] + '">' + c[1] + '</option>'; }).join('') +
    '</select></label>';
  split.parentNode.insertBefore(wrap, split);
  var sel = wrap.querySelector('select');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function show() {
    var own = LISTS[sel.value] || {};
    panels.forEach(function (p) {
      var key = p.id.slice(3), items = own[key], ul = p.querySelector('.ew-doclist'), pill = p.querySelector('.ew-pill');
      if (items && items.length) {
        ul.innerHTML = items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
        pill.textContent = items.length + (items.length === 1 ? ' document' : ' documents');
      } else {
        ul.innerHTML = general[p.id].list; pill.textContent = general[p.id].pill;
      }
    });
  }
  sel.addEventListener('change', show);
})();
