/* "Compare FD Rates by Tenure": line chart of cumulative individual rates, 12 to 60 months.
   Two pools: the 8 FDs on MoneyHoney (rate slabs from their own pages) and every other bank in this page's
   rate tables (read from the table cells, so the chart follows the tables). Up to 8 lines at once; each line keeps
   the colour it was given when picked, so adding or removing one never repaints the others.
   Solid line = on MoneyHoney, dashed line = other bank. */
(function () {
  var PALETTE = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948"];
  var MIN = 2, MAX = PALETTE.length, LO_M = 12, HI_M = 60;

  // [from month, to month, rate]; a slab with from === to is a single offered tenure
  var MH = [
    {id: "bajaj-finance", type: "NBFCs FD", name: "Bajaj Finance", short: "Bajaj", s: [[12, 17, 6.60], [18, 30, 6.85], [31, 60, 7.40]]},
    {id: "shriram-finance", type: "NBFCs FD", name: "Shriram Finance", short: "Shriram", s: [[12, 12, 6.85], [18, 23, 7.05], [24, 35, 7.10], [36, 60, 7.50]]},
    {id: "mahindra-finance", type: "NBFCs FD", name: "Mahindra & Mahindra Financial Services Limited", short: "Mahindra", s: [[12, 12, 6.60], [18, 18, 6.60], [24, 24, 6.85], [30, 30, 6.85], [36, 36, 7.40], [42, 42, 7.40], [48, 48, 7.45], [60, 60, 7.45]]},
    {id: "icici-home-finance", type: "Housing Finance FD", name: "ICICI Home Finance", short: "ICICI HF", s: [[12, 23, 6.85], [24, 35, 6.95], [36, 47, 7.10], [48, 60, 7.20]]},
    {id: "lic-housing-finance", type: "Housing Finance FD", name: "LIC Housing Finance", short: "LIC HF", s: [[12, 12, 6.70], [15, 15, 6.75], [18, 18, 6.85], [24, 24, 6.95], [36, 36, 7.20], [60, 60, 7.35]]},
    {id: "pnb-housing-finance", type: "Housing Finance FD", name: "PNB Housing Finance", short: "PNB HF", s: [[12, 23, 6.70], [24, 35, 6.85], [36, 59, 7.10], [60, 60, 7.25]]},
    {id: "hdfc-bank", type: "Bank FD", name: "HDFC Bank", short: "HDFC", s: [[12, 14, 6.25], [15, 17, 6.35], [18, 36, 6.45], [37, 60, 6.50]]},
    {id: "utkarsh-small-finance-bank", type: "Bank FD", name: "Utkarsh Small Finance Bank", short: "Utkarsh", s: [[12, 12, 6.00], [13, 23, 7.25], [24, 36, 7.50], [37, 48, 7.25], [49, 60, 7.00]]}
  ];
  MH.forEach(function (f) {
    f.mh = true; f.pts = [];
    f.s.forEach(function (x) { for (var m = x[0]; m <= x[1]; m++) f.pts.push([m, x[2]]); });
  });

  // every other bank, straight from the rate tables below
  var OTHER = [], GROUPS = [];
  [].forEach.call(document.querySelectorAll(".br-grp"), function (sec) {
    var h = sec.querySelector("h2"), g = {name: h ? h.firstChild.textContent.trim() : "Banks", items: []};
    [].forEach.call(sec.querySelectorAll("tbody tr[id]"), function (tr) {
      if (MH.some(function (f) { return f.id === tr.id; })) return;
      var nm = tr.querySelector(".br-name"); if (!nm) return;
      var pts = [];
      [].forEach.call(tr.querySelectorAll("td[data-label]"), function (td) {
        var m = /^(\d+) (Year|Years|Months)$/.exec(td.getAttribute("data-label")); if (!m) return;
        var months = m[2] === "Months" ? +m[1] : 12 * m[1], v = parseFloat(td.textContent);
        if (!isNaN(v) && months >= LO_M && months <= HI_M) pts.push([months, v]);
      });
      if (pts.length < 2) return;
      pts.sort(function (a, b) { return a[0] - b[0]; });
      var b = {id: "bank:" + tr.id, name: nm.textContent.trim(), group: g.name, pts: pts};
      b.short = b.name.replace(/ (Small Finance Bank|Co-operative Bank|Sahakari Bank|Bank)( \(India\))?$/, "") || b.name;
      g.items.push(b); OTHER.push(b);
    });
    if (g.items.length) GROUPS.push(g);
  });
  var ALL = MH.concat(OTHER), byId = {};
  ALL.forEach(function (f) { byId[f.id] = f; });
  function rateAt(f, m) { for (var i = 0; i < f.pts.length; i++) if (f.pts[i][0] === m) return f.pts[i][1]; return null; }

  var root = document.getElementById("rc");
  if (!root) return;
  var mhSel = root.querySelector("#rc-mh"), mhBox = root.querySelector(".rc__mh"), otherSel = root.querySelector("#rc-other"), otherBox = root.querySelector(".rc__others");
  var hint = root.querySelector(".rc__hint"), count = root.querySelector(".rc__count");
  var plot = root.querySelector(".rc__plot"), tip = root.querySelector(".rc__tip");
  var tbody = root.querySelector(".rc__table tbody"), thead = root.querySelector(".rc__table thead tr");
  var NS = "http://www.w3.org/2000/svg", W, H, L, R, T = 18, B = 44, PW, PH, active = null;

  var selected = [], slot = {};
  function add(id) {
    if (selected.indexOf(id) >= 0 || !byId[id]) return true;
    if (selected.length >= MAX) { say("You can compare up to " + MAX + " FDs at a time. Remove one to add another."); return false; }
    var used = selected.map(function (x) { return slot[x]; });
    for (var k = 0; k < MAX; k++) if (used.indexOf(k) < 0) { slot[id] = k; break; }
    selected.push(id); return true;
  }
  function remove(id) {
    if (selected.length <= MIN) { say("Keep at least two FDs selected to compare."); return false; }
    selected.splice(selected.indexOf(id), 1); delete slot[id]; return true;
  }
  function colorOf(id) { return PALETTE[slot[id]]; }
  function say(t) { hint.textContent = t; }
  ["shriram-finance", "bank:state-bank-of-india"].forEach(add);

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function sv(tag, attrs) { var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }
  function key(f) { var k = el("span", "rc__key" + (f.mh ? "" : " rc__key--dash")); k.style.color = colorOf(f.id) || "#C9C2B3"; return k; }

  // both pools: a grouped dropdown; picked FDs become removable chips
  function fillSelect(sel, prompt, groups) {
    var first = el("option", "", prompt); first.value = ""; sel.appendChild(first);
    groups.forEach(function (g) {
      var og = document.createElement("optgroup"); og.label = g.name + " (" + g.items.length + ")";
      g.items.forEach(function (f) { var o = el("option", "", f.name); o.value = f.id; og.appendChild(o); });
      sel.appendChild(og);
    });
    sel.addEventListener("change", function () {
      if (!sel.value) return;
      say(""); add(sel.value); sel.value = ""; update();
    });
  }
  var MH_GROUPS = ["NBFCs FD", "Housing Finance FD", "Bank FD"].map(function (t) {
    return {name: t, items: MH.filter(function (f) { return f.type === t; })};
  });
  fillSelect(mhSel, "Add an FD on MoneyHoney…", MH_GROUPS);
  fillSelect(otherSel, "Add a bank FD to compare…", GROUPS);

  function chips(box, ids) {
    while (box.firstChild) box.removeChild(box.firstChild);
    ids.forEach(function (id) {
      var f = byId[id], chip = el("span", "rc__chip");
      chip.appendChild(key(f)); chip.appendChild(el("span", "", f.name));
      var x = el("button", "rc__x", "×"); x.type = "button"; x.setAttribute("aria-label", "Remove " + f.name);
      x.addEventListener("click", function () { say(""); if (remove(id)) update(); });
      chip.appendChild(x); box.appendChild(chip);
    });
  }

  function update() {
    chips(mhBox, selected.filter(function (id) { return byId[id].mh; }));
    chips(otherBox, selected.filter(function (id) { return !byId[id].mh; }));
    [mhSel, otherSel].forEach(function (sel) {
      [].forEach.call(sel.querySelectorAll("option"), function (o) { if (o.value) o.disabled = selected.indexOf(o.value) >= 0; });
      sel.disabled = selected.length >= MAX;
    });
    count.textContent = selected.length + " of " + MAX + " selected";
    if (window.__rcSync) window.__rcSync();
    render();
  }

  var svg = sv("svg", {role: "img", "aria-labelledby": "rc-title rc-desc"});
  plot.insertBefore(svg, tip);

  function render() {
    W = Math.max(300, plot.clientWidth); H = W < 600 ? 300 : 380;
    var list = selected.map(function (id) { return byId[id]; }), labels = list.length <= 4;
    L = W < 600 ? 46 : 52; R = labels ? (W < 700 ? 84 : 190) : 16;
    PW = W - L - R; PH = H - T - B;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("width", W); svg.setAttribute("height", H);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var vals = [], monthSet = {};
    list.forEach(function (f) { f.pts.forEach(function (p) { vals.push(p[1]); }); });
    // the crosshair stops at the standard tenures plus any month a selected bank publishes
    [12, 18, 24, 30, 36, 42, 48, 54, 60].forEach(function (m) { monthSet[m] = 1; });
    list.forEach(function (f) { if (!f.mh) f.pts.forEach(function (p) { monthSet[p[0]] = 1; }); });
    var stops = Object.keys(monthSet).map(Number).sort(function (a, b) { return a - b; });
    var span = Math.max.apply(null, vals) - Math.min.apply(null, vals), step = span > 3 ? 1 : span > 1.5 ? 0.5 : 0.25;
    var lo = Math.floor(Math.min.apply(null, vals) / step) * step, hi = Math.ceil(Math.max.apply(null, vals) / step) * step;
    if (hi - lo < 2 * step) { lo -= step; hi += step; }
    var x = function (m) { return L + PW * (m - LO_M) / (HI_M - LO_M); };
    var y = function (v) { return T + PH * (hi - v) / (hi - lo); };

    for (var g = lo; g <= hi + 1e-9; g += step) {
      svg.appendChild(sv("line", {x1: L, x2: L + PW, y1: y(g), y2: y(g), class: "rc__grid"}));
      var t = sv("text", {x: L - 10, y: y(g) + 4, "text-anchor": "end", class: "rc__axis"}); t.textContent = g.toFixed(2) + "%"; svg.appendChild(t);
    }
    for (var m = LO_M; m <= HI_M; m += (W < 600 ? 12 : 6)) {
      var tx = sv("text", {x: x(m), y: T + PH + 22, "text-anchor": "middle", class: "rc__axis"}); tx.textContent = m; svg.appendChild(tx);
    }
    var xl = sv("text", {x: L + PW / 2, y: H - 4, "text-anchor": "middle", class: "rc__axis rc__axis--title"}); xl.textContent = "Tenure (months)"; svg.appendChild(xl);
    var cross = sv("line", {y1: T, y2: T + PH, class: "rc__cross", visibility: "hidden"}); svg.appendChild(cross);

    var ends = [];
    list.forEach(function (f) {
      var c = colorOf(f.id), d = "";
      f.pts.forEach(function (p) { d += (d ? "L" : "M") + x(p[0]).toFixed(1) + " " + y(p[1]).toFixed(1); });
      var path = sv("path", {d: d, fill: "none", stroke: c, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round"});
      if (!f.mh) path.setAttribute("stroke-dasharray", "6 4");
      svg.appendChild(path);
      stops.forEach(function (m) {
        var v = rateAt(f, m); if (v == null || (f.mh && m % 6)) return;
        svg.appendChild(sv("circle", {cx: x(m), cy: y(v), r: 4, fill: c, stroke: "#fff", "stroke-width": 2, class: "rc__dot", "data-m": m}));
      });
      var last = f.pts[f.pts.length - 1];
      ends.push({f: f, y: y(last[1])});
    });

    // direct labels only while the chart is uncrowded (4 lines or fewer); the chips are the legend
    if (labels) {
      ends.sort(function (a, b) { return a.y - b.y; });
      for (var k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 18) ends[k].y = ends[k - 1].y + 18;
      ends.forEach(function (e) {
        var t = sv("text", {x: L + PW + 12, y: e.y + 4, class: "rc__end"}); t.textContent = W < 700 ? e.f.short : e.f.name; svg.appendChild(t);
      });
    }

    var hit = sv("rect", {x: L - 20, y: T, width: PW + 40, height: PH, fill: "transparent", tabindex: 0, class: "rc__hit",
      "aria-label": "Rates by tenure. Use the left and right arrow keys to move between tenures."});
    svg.appendChild(hit);

    function show(i) {
      active = i; var mo = stops[i];
      cross.setAttribute("x1", x(mo)); cross.setAttribute("x2", x(mo)); cross.setAttribute("visibility", "visible");
      [].forEach.call(svg.querySelectorAll(".rc__dot"), function (c) { c.setAttribute("r", +c.getAttribute("data-m") === mo ? 6 : 4); });
      while (tip.firstChild) tip.removeChild(tip.firstChild);
      tip.appendChild(el("div", "rc__tip-h", mo + " months"));
      list.slice().sort(function (a, b) { return (rateAt(b, mo) || 0) - (rateAt(a, mo) || 0); }).forEach(function (f) {
        var v = rateAt(f, mo), row = el("div", "rc__tip-row" + (v == null ? " is-na" : ""));
        row.appendChild(key(f)); row.appendChild(el("strong", "", v == null ? "–" : v.toFixed(2) + "%"));
        row.appendChild(el("span", "", f.name));
        if (f.mh) row.appendChild(el("em", "rc__tag", "On MoneyHoney"));
        tip.appendChild(row);
      });
      tip.hidden = false;
      var box = plot.getBoundingClientRect(), px = x(mo) / W * box.width, tw = tip.offsetWidth;
      tip.style.left = Math.max(0, Math.min(box.width - tw, px + (px + tw + 16 > box.width ? -tw - 16 : 16))) + "px";
    }
    function hide() { active = null; cross.setAttribute("visibility", "hidden"); tip.hidden = true;
      [].forEach.call(svg.querySelectorAll(".rc__dot"), function (c) { c.setAttribute("r", 4); }); }
    function nearest(evt) {
      var p = svg.createSVGPoint(); p.x = evt.clientX; p.y = evt.clientY;
      var mo = LO_M + (p.matrixTransform(svg.getScreenCTM().inverse()).x - L) / PW * (HI_M - LO_M), best = 0;
      stops.forEach(function (s, i) { if (Math.abs(s - mo) < Math.abs(stops[best] - mo)) best = i; });
      return best;
    }
    hit.addEventListener("pointermove", function (e) { show(nearest(e)); });
    hit.addEventListener("pointerdown", function (e) { show(nearest(e)); });
    hit.addEventListener("pointerleave", hide);
    hit.addEventListener("focus", function () { show(active == null ? 0 : Math.min(active, stops.length - 1)); });
    hit.addEventListener("blur", hide);
    hit.addEventListener("keydown", function (e) {
      var i = active == null ? 0 : active;
      if (e.key === "ArrowRight") i = Math.min(stops.length - 1, i + 1);
      else if (e.key === "ArrowLeft") i = Math.max(0, i - 1);
      else if (e.key === "Escape") { hide(); return; }
      else return;
      e.preventDefault(); show(i);
    });

    // table view: the same numbers without hovering
    while (thead.children.length > 1) thead.removeChild(thead.lastChild);
    list.forEach(function (f) { var th = el("th", "", f.name); th.scope = "col"; thead.appendChild(th); });
    while (tbody.firstChild) tbody.removeChild(tbody.firstChild);
    stops.forEach(function (mo) {
      var tr = el("tr"), th = el("th", "", mo + " months"); th.scope = "row"; tr.appendChild(th);
      list.forEach(function (f) { var v = rateAt(f, mo); tr.appendChild(el("td", "", v == null ? "–" : v.toFixed(2) + "%")); });
      tbody.appendChild(tr);
    });
  }

  // "Add to compare" buttons in the rate tables: every bank row, and the FDs on MoneyHoney
  var inView = false, BTNS = [], tray = null, trayOn = false, trayMsg = "";
  function rowId(tr) {
    if (tr.id && byId["bank:" + tr.id]) return "bank:" + tr.id;
    var a = tr.querySelector('a[href^="../"]'), m = a && /^\.\.\/([^\/]+)\//.exec(a.getAttribute("href"));
    return m && byId[m[1]] ? m[1] : null;
  }
  function buildTray() {
    tray = el("div", "rct"); tray.setAttribute("role", "region"); tray.setAttribute("aria-label", "FDs selected to compare"); tray.hidden = true;
    document.body.appendChild(tray);
  }
  function drawTray() {
    if (!tray) buildTray();
    tray.hidden = !trayOn || inView; if (!trayOn) return;
    while (tray.firstChild) tray.removeChild(tray.firstChild);
    var head = el("div", "rct__head"); head.appendChild(el("b", "", "Compare FDs"));
    head.appendChild(el("span", "rct__n", selected.length + " of " + MAX)); tray.appendChild(head);
    var list = el("div", "rct__list");
    selected.forEach(function (id) {
      var f = byId[id], c = el("span", "rct__chip"); c.appendChild(key(f)); c.appendChild(el("span", "", f.short || f.name));
      var x = el("button", "rct__x", "\u00d7"); x.type = "button"; x.setAttribute("aria-label", "Remove " + f.name);
      x.addEventListener("click", function () { say(""); trayMsg = ""; if (!remove(id)) trayMsg = hint.textContent; update(); });
      c.appendChild(x); list.appendChild(c);
    });
    tray.appendChild(list);
    if (trayMsg) tray.appendChild(el("p", "rct__msg", trayMsg));
    var go = el("a", "rct__go", "View graph \u2193"); go.href = "#rc"; tray.appendChild(go);
  }
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { inView = e[0].isIntersecting; if (window.__rcSync) window.__rcSync(); }, {rootMargin: "-25% 0px -25% 0px"}).observe(root);
  window.__rcSync = function () {
    BTNS.forEach(function (b) {
      var on = selected.indexOf(b.id) >= 0;
      b.el.setAttribute("aria-pressed", on); b.el.classList.toggle("is-on", on);
      b.el.lastChild.textContent = on ? "Added" : "Compare";
    });
    drawTray();
  };
  [].forEach.call(document.querySelectorAll(".br-t tbody tr"), function (tr) {
    var id = rowId(tr), cell = tr.querySelector("td.br-first"); if (!id || !cell) return;
    var b = el("button", "rc__add"); b.type = "button";
    var box = el("span", "rc__addi"); box.setAttribute("aria-hidden", "true");
    b.appendChild(box); b.appendChild(el("span", "", "Compare"));
    b.setAttribute("aria-label", "Compare " + byId[id].name + " in the graph");
    b.addEventListener("click", function () {
      say(""); trayMsg = "";
      var on = selected.indexOf(id) >= 0, ok = on ? remove(id) : add(id);
      if (!ok) trayMsg = hint.textContent; else trayOn = true;
      if (!trayMsg) trayOn = true;
      update();
    });
    cell.appendChild(b); BTNS.push({id: id, el: b});
  });


  update();
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (Math.abs(plot.clientWidth - W) > 2) render(); }, 120); });
})();
