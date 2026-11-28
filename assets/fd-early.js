/* Early Withdrawal guide: company picker. Without script every company is listed in turn. */
(function () {
  var tabs = [].slice.call(document.querySelectorAll('.ew-tab')), panels = [].slice.call(document.querySelectorAll('.ew-panel'));
  if (!tabs.length) return;
  document.documentElement.classList.add('ew-js');
  function show(id, focus) {
    tabs.forEach(function (t) { var on = t.getAttribute('aria-controls') === id; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    panels.forEach(function (p) { p.classList.toggle('is-on', p.id === id); });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function (e) { e.preventDefault(); show(t.getAttribute('aria-controls')); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return; e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length].getAttribute('aria-controls'), true);
    });
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#dk-"], .ew-panel a[href^="#"]'); if (!a) return;
    var id = a.getAttribute('href').slice(1); if (document.getElementById(id) && document.getElementById(id).classList.contains('ew-panel')) { e.preventDefault(); show(id); document.getElementById(id).scrollIntoView({block: 'start'}); }
  });
  var h = location.hash.slice(1), el = h && document.getElementById(h);
  show(el && el.classList.contains('ew-panel') ? h : tabs[0].getAttribute('aria-controls'));
})();
