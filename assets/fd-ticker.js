/* Scrolling "Live Rates" bar fixed to the bottom of every page.
   To change rates, edit RATES below: [tile initials, name, top rate p.a. (individual), FD page folder]. */
(function () {
  var RATES = [
    ["USFB", "Utkarsh SFB", "8.10%", "utkarsh-small-finance-bank"],
    ["SF", "Shriram Finance", "7.50%", "shriram-finance"],
    ["MMF", "Mahindra & Mahindra Financial Services Limited", "7.45%", "mahindra-finance"],
    ["BAF", "Bajaj Finance", "7.40%", "bajaj-finance"],
    ["IHF", "ICICI Home Finance", "7.35%", "icici-home-finance"],
    ["LIC", "LIC Housing Finance", "7.35%", "lic-housing-finance"],
    ["PNB", "PNB Housing Finance", "7.25%", "pnb-housing-finance"],
    ["HB", "HDFC Bank", "6.50%", "hdfc-bank"]
  ];

  // Official logo for each company (assets/logos). Bajaj Finance and Utkarsh logos are white, so they sit on their brand colour.
  var LOGOS = {
    "bajaj-finance": ["bajaj-finance.gif", "#005DAC"], "shriram-finance": ["shriram-finance.svg", ""],
    "mahindra-finance": ["mahindra-finance.png", ""], "icici-home-finance": ["icici-home-finance.png", ""],
    "lic-housing-finance": ["lic-housing-finance.svg", ""], "pnb-housing-finance": ["pnb-housing-finance.webp", ""],
    "hdfc-bank": ["hdfc-bank.svg", ""], "utkarsh-small-finance-bank": ["utkarsh-small-finance-bank.png", "#4A2C7D"]
  };

  var script = document.currentScript;
  var base = script ? script.src : location.href;

  var css =
    ".fdt{position:fixed;left:0;right:0;bottom:0;z-index:35;display:flex;align-items:center;height:44px;" +
    "background:#fff;border-top:1px solid var(--sr-rule,#E5DCCC);box-shadow:0 -2px 10px rgba(22,32,91,.08);" +
    "font-family:var(--font-family-body,Inter,system-ui,sans-serif);color:var(--sr-text,#16205B)}" +
    ".fdt__label{flex:none;display:flex;align-items:center;gap:8px;height:100%;padding:0 16px;background:#fff;" +
    "font-size:11px;font-weight:700;letter-spacing:.12em;color:var(--sr-muted,#5A6084);border-right:1px solid var(--sr-rule,#E5DCCC);position:relative;z-index:1}" +
    ".fdt__dot{width:8px;height:8px;border-radius:50%;background:var(--sr-orange,#FF4A00);animation:fdt-pulse 1.6s ease-in-out infinite}" +
    ".fdt__view{flex:1;overflow:hidden;height:100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent);" +
    "mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent)}" +
    ".fdt__track{display:flex;width:max-content;height:100%;animation:fdt-scroll 40s linear infinite}" +
    ".fdt:hover .fdt__track,.fdt:focus-within .fdt__track{animation-play-state:paused}" +
    ".fdt__set{display:flex;align-items:center;height:100%}" +
    ".fdt__item{display:flex;align-items:center;gap:8px;height:100%;padding:0 22px;white-space:nowrap;text-decoration:none;color:inherit;" +
    "border-right:1px solid var(--sr-rule,#E5DCCC)}" +
    ".fdt__item:hover .fdt__name{color:var(--sr-orange,#FF4A00)}" +
    ".fdt__item:focus-visible{outline:2px solid var(--sr-orange,#FF4A00);outline-offset:-4px}" +
    ".fdt__logo{flex:none;display:flex;align-items:center;justify-content:center;width:92px;height:32px;padding:3px 7px;border-radius:6px;" +
    "background:#fff;border:1px solid var(--sr-rule,#E5DCCC)}" +
    ".fdt__logo img{display:block;width:100%;height:100%;object-fit:contain}" +
    ".fdt__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
    ".fdt__name{font-size:13px;color:var(--sr-text-2,#3B4170);transition:color .15s}" +
    ".fdt__rate{font-family:var(--font-family-display,'Source Serif 4',Georgia,serif);font-size:16px;font-weight:600;color:var(--sr-ink,#0C1240)}" +
    ".fdt__upto{font-family:Inter,Arial,sans-serif;font-size:11px;font-weight:500;color:var(--sr-muted,#525F7F);margin-right:3px}" +
    ".fdt__star{font-size:12px;font-weight:600;margin-left:1px;vertical-align:baseline;position:relative;top:-3px;line-height:0}" +
    "@keyframes fdt-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}" +
    "@keyframes fdt-pulse{0%,100%{opacity:1}50%{opacity:.35}}" +
    "@media (max-width:600px){.fdt__label{padding:0 10px}.fdt__label span{display:none}.fdt__item{padding:0 16px}}" +
    "@media (prefers-reduced-motion:reduce){.fdt__track{animation:none}.fdt__view{overflow-x:auto}.fdt__dot{animation:none}}" +
    "@media print{.fdt{display:none}}";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function buildSet(hidden) {
    var set = el("div", "fdt__set");
    if (hidden) set.setAttribute("aria-hidden", "true");
    RATES.forEach(function (r) {
      var a = el("a", "fdt__item");
      a.href = new URL("../fixed-deposits/" + r[3] + "/index.html", base).href;
      a.title = r[1] + " FD: up to " + r[2] + " p.a.";
      if (hidden) a.tabIndex = -1;
      var lg = LOGOS[r[3]], box = el("span", "fdt__logo");
      if (lg) {
        var img = el("img"); img.alt = ""; img.src = new URL("logos/" + lg[0], base).href;
        if (lg[1]) { box.style.background = lg[1]; box.style.borderColor = lg[1]; }
        box.appendChild(img);
        a.appendChild(box);
        a.appendChild(el("span", "fdt__name", r[1]));
      } else {
        box.textContent = r[0];
        a.appendChild(box);
        a.appendChild(el("span", "fdt__name", r[1]));
      }
      var rt = el("span", "fdt__rate");
      rt.appendChild(el("small", "fdt__upto", "Upto "));
      rt.appendChild(document.createTextNode(r[2]));
      rt.appendChild(el("sup", "fdt__star", "*"));
      a.appendChild(rt);
      set.appendChild(a);
    });
    return set;
  }

  function mount() {
    if (document.querySelector(".fdt")) return;
    var style = el("style");
    style.textContent = css;
    document.head.appendChild(style);

    var bar = el("aside", "fdt");
    bar.setAttribute("aria-label", "FD rates");
    var label = el("div", "fdt__label");
    label.appendChild(el("i", "fdt__dot"));
    label.appendChild(el("span", "", "LIVE RATES"));
    var view = el("div", "fdt__view");
    var track = el("div", "fdt__track");
    track.appendChild(buildSet(false));
    track.appendChild(buildSet(true)); // second copy makes the loop seamless
    view.appendChild(track);
    bar.appendChild(label);
    bar.appendChild(view);
    document.body.appendChild(bar);

    // keep the footer clear of the bar
    var pad = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
    document.body.style.paddingBottom = pad + 44 + "px";
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
