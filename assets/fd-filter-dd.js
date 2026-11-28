/* FD Explorer: show the Interest Payout, Tenure, Kind and Company filters as dropdowns.
   The original tick boxes are moved (not copied) into each dropdown, so the
   page's own filter code keeps working unchanged. Without this script the
   filters stay as plain lists. */
(function () {
  var side = document.getElementById('side');
  if (!side || !document.body.classList.contains('fd-ref')) return;
  var WANT = ['Interest Payout', 'Tenure', 'Kind', 'Company'], dds = [];

  side.querySelectorAll('fieldset').forEach(function (fs, n) {
    var lg = fs.querySelector('legend');
    if (!lg || WANT.indexOf(lg.textContent.trim()) < 0) return;
    var boxes = fs.querySelectorAll('input[type=checkbox],input[type=radio]');
    if (!boxes.length) return;
    var id = 'fd-dd-' + n, lgId = lg.id || (lg.id = id + '-l');

    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'fd-dd__btn';
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', id);
    var val = document.createElement('span'); val.className = 'fd-dd__val'; val.id = id + '-v';
    btn.appendChild(val);
    btn.setAttribute('aria-labelledby', lgId + ' ' + val.id);

    var panel = document.createElement('div');
    panel.className = 'fd-dd__panel'; panel.id = id; panel.hidden = true;
    Array.prototype.slice.call(fs.children).forEach(function (c) { if (c !== lg) panel.appendChild(c); });

    fs.classList.add('fd-dd');
    fs.appendChild(btn); fs.appendChild(panel);
    var dd = { fs: fs, btn: btn, panel: panel, val: val, boxes: boxes };
    dds.push(dd);
    btn.addEventListener('click', function () { toggle(dd, panel.hidden); });
    if (boxes[0].type === 'radio') {
      /* one choice only: close after a mouse/touch pick (arrow keys keep it open) */
      var pressed = 0;
      panel.addEventListener('pointerdown', function () { pressed = Date.now(); });
      panel.addEventListener('change', function () {
        if (Date.now() - pressed < 1000) setTimeout(function () { shut(dd); btn.focus(); }, 0);
      });
    }
  });
  if (!dds.length) return;

  function name(b) { return b.parentNode.textContent.trim(); }
  function sync() {
    dds.forEach(function (d) {
      var on = Array.prototype.filter.call(d.boxes, function (b) { return b.checked; });
      d.val.textContent = !on.length ? 'All' : on.length === 1 ? name(on[0]) : on.length + ' selected';
      d.btn.classList.toggle('is-set', on.length > 0);
    });
  }
  function toggle(d, open) {
    dds.forEach(function (o) { if (o !== d) shut(o); });
    d.panel.hidden = !open; d.btn.setAttribute('aria-expanded', open); d.fs.classList.toggle('is-open', open);
    if (open) { var f = d.panel.querySelector('input'); if (f) f.focus(); }
  }
  function shut(d) { d.panel.hidden = true; d.btn.setAttribute('aria-expanded', 'false'); d.fs.classList.remove('is-open'); }

  document.addEventListener('click', function (e) {
    dds.forEach(function (d) { if (!d.fs.contains(e.target)) shut(d); });
    setTimeout(sync, 0);
  });
  document.addEventListener('change', function () { setTimeout(sync, 0); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    dds.forEach(function (d) { if (!d.panel.hidden) { shut(d); d.btn.focus(); } });
  });
  side.addEventListener('focusout', function (e) {
    dds.forEach(function (d) { if (!d.panel.hidden && e.relatedTarget && !d.fs.contains(e.relatedTarget)) shut(d); });
  });
  sync();
})();
