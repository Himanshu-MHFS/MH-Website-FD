/* FD Calculator: "Download Cashflow" button above the Interest Schedule.
   Builds an .xlsx in the browser, laid out like the Money Honey cashflow sheet (company block, FD details, Cash Flow Schedule,
   Total row, disclaimer). It reads the page's own result ('mh-calc' / window.mhCalc), so the file always matches what is on screen. */
(function () {
  'use strict';
  var tab = document.getElementById('ytab');
  if (!tab || !window.mhCalc) return;
  var $ = function (id) { return document.getElementById(id); };
  var num = function (s) { return parseFloat(String(s).replace(/[^\d.]/g, '')) || 0; };
  var MON = {Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11};
  var serial = function (y, m, d) { return Math.round((Date.UTC(y, m, d) - Date.UTC(1899, 11, 30)) / 864e5); };
  function parseDay(t) { var p = String(t).trim().split(/\s+/); return p.length === 3 && MON[p[1]] != null ? serial(+p[2], MON[p[1]], +p[0]) : null; }
  function isoDay(v) { var p = String(v).split('-'); return p.length === 3 ? serial(+p[0], +p[1] - 1, +p[2]) : null; }
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var selText = function (id) { var e = $(id); return e && e.selectedOptions && e.selectedOptions[0] ? e.selectedOptions[0].textContent.trim() : ''; };
  var rateOf = function (r) { return Math.round(parseFloat(r.stats[0]) * 100) / 10000; };

  var DISC = ['Disclaimer: The interest rates provided are indicative and subject to change without prior notice. Actual interest payout dates and amounts may vary slightly due to bank holidays, leap years, or rounding adjustments. Please refer to your official statement from the company for the exact credited amount.',
    'In cumulative schemes, the maturity amount includes the principal and the total accrued interest over the deposit tenure. In non-cumulative schemes, the maturity amount reflects only the principal, with periodic interest payouts as per the selected frequency.',
    'Tax Deducted at Source (TDS) is applicable on interest income as per prevailing tax laws. TDS credit can be claimed while filing your Income Tax Return (ITR). To avoid TDS deduction, eligible investors may submit Form 121 to the company, subject to applicable conditions.',
    'The platform provides products that may or may not be suitable for certain categories of investors. Investors and advisors/brokers using the platform are urged to conduct their own research before investing or recommending investments into the product offerings.',
    'We do not assert that the data content is 100% accurate, and we do not guarantee the settlement of trades conducted on this platform.',
    'The content of this communication is provided for informational purposes only and does not constitute an offer to invest or provide investment advice/recommendation or to avail of any service. Recipients of this communication are explicitly advised to conduct their own due diligence regarding their specific investment objectives and financial position and to seek independent advice as deemed necessary before making any investment decisions.',
    'Investments in financial products inherently entail market risk. Recipients must carefully read the offer document before making any investment decisions. The macro/microeconomic views, market trends, business, sectoral, or financial outlook expressed herein are the sole opinions of Money Honey Financial Services Private Limited and should not be construed as guidelines or recommendations for any course of action by the reader.',
    'The information, opinions, or views contained in this document are based on prevailing conditions and are subject to change without notice. Forward-looking statements are not guarantees and may change without prior notification. The information provided is intended as a general guide and description of the products and should not be considered part of an offer or solicitation of an offer or contract.',
    'No information contained herein shall form the basis of or be part of any agreement, and no warranty, representation, or covenant is given or implied as to the accuracy or completeness of the whole or any part of this information. Prospective investors are strongly advised to conduct their own inquiries, perform due diligence, and satisfy themselves on all aspects of the product and other terms before making any investment decision at their absolute discretion.',
    'Money Honey Financial Services Private Limited, its employees, or any of its directors shall not be held liable for any direct or indirect damages or losses, if any, resulting from investments made based on the information provided in this communication or using the platform.'].join('\n\n');

  /* ---- the sheet: cells[row][col] = {v, s, t}, plus merges, widths, heights ---- */
  var S = {def: 0, title: 1, addr: 2, link: 3, stamp: 4, sect: 5, lab: 6, txt: 7, date: 8, pct: 9, money: 10, th: 11, due: 12, btxt: 13, bdate: 14, bint: 15, bpct: 16, bmoney: 17, tlab: 18, tint: 19, tmoney: 20, disc: 21};
  function build() {
    var r = window.mhCalc(), none = {senior: 'no', women: 'no'};
    if (!r || !r.rows || !r.rows.length) return null;
    var rows = r.rows, P = rows.reduce(function (a, x) { return a + num(x[4]); }, 0), I = num(r.stats[1]), total = rateOf(r);
    var baseR = window.mhCalc(none), base = baseR ? rateOf(baseR) : total, sen = 0, wom = 0;
    if ($('senior') && $('senior').value === 'yes') { var a = window.mhCalc({senior: 'yes', women: 'no'}); sen = a ? Math.max(0, rateOf(a) - base) : 0; }
    if ($('women') && $('women').value === 'yes') { var b = window.mhCalc({senior: 'no', women: 'yes'}); wom = b ? Math.max(0, rateOf(b) - base) : 0; }
    sen = Math.round(sen * 1e4) / 1e4; wom = Math.round(wom * 1e4) / 1e4;
    var start = isoDay($('start').value), co = selText('co'), scheme = selText('series');
    var tl = document.querySelector('label[for="ten"]'), unit = tl && /Days/i.test(tl.textContent) ? 'Days' : 'Months';
    var C = {}, M = [], put = function (rw, c, v, s) { (C[rw] = C[rw] || {})[c] = {v: v, s: s}; };
    var merge = function (a, b, s) { M.push(a + ':' + b); if (s != null) { var m = /([A-Z]+)(\d+):([A-Z]+)(\d+)/.exec(a + ':' + b); for (var x = m[1].charCodeAt(0); x <= m[3].charCodeAt(0); x++) for (var y = +m[2]; y <= +m[4]; y++) if (!(C[y] && C[y][x - 64])) put(y, x - 64, null, s); } };
    var now = new Date(), pad = function (n) { return (n < 10 ? '0' : '') + n; }, mn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    put(1, 1, 'Money Honey Financial Services Pvt Ltd', S.title); merge('A1', 'I1', S.title);
    put(2, 1, '1st Floor, Nahar Singh Industrial Building, Ram Mandir Road, Opp Movie Star Theater, Goregaon (W), Mumbai - 400104', S.addr); merge('A2', 'I2', S.addr);
    put(3, 1, 'https://moneyhoney.co.in/', S.link); merge('A3', 'I3', S.link);
    put(5, 1, '****SYSTEM GENERATED CASHFLOW - DATE: ' + pad(now.getDate()) + '-' + mn[now.getMonth()] + '-' + now.getFullYear() + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes()) + '***', S.stamp); merge('A5', 'I5', S.stamp);
    put(7, 1, co + ' FD Investment Details', S.sect); merge('A7', 'E7', S.sect);
    var det = [['Scheme', scheme, S.txt], ['Investment Date', start, S.date], ['Tenure', ($('ten').value || '') + ' ' + unit, S.txt], ['Payment Frequency', selText('pay'), S.txt],
      ['Base Interest Rate (p.a.)', base, S.pct], ['Senior Citizen Benefits (p.a.)', sen, S.pct], ['Woman Depositor Benefits (p.a.)', wom, S.pct], ['Total Interest Rate (p.a.)', total, S.pct],
      ['Investment Amount (Rs)', P, S.money], ['Total Interest Amount (Rs)', I, S.money], ['Maturity Amount (Rs)', /cumul/i.test(selText('pay')) ? P + I : P, S.money], ['Maturity Date', parseDay(r.stats[3]), S.date]];
    det.forEach(function (d, i) { var rw = 8 + i; put(rw, 1, d[0], S.lab); merge('A' + rw, 'B' + rw, S.lab); put(rw, 3, d[1], d[2]); merge('C' + rw, 'E' + rw, d[2]); });
    var h = 8 + det.length + 1;
    put(h, 1, 'Cash Flow Schedule', S.sect); merge('A' + h, 'H' + h, S.sect);
    ['Due Date', 'Payment Date', 'Cash Flow Type', 'Days', 'Interest Rate', 'Interest To Be Paid', 'Principal To Be Paid', 'Principal Outstanding'].forEach(function (t, i) { put(h + 1, i + 1, t, S.th); });
    var rw = h + 2, flow = function (due, type, days, intr, prin, out) {
      put(rw, 1, due, S.due); put(rw, 2, due, S.bdate); put(rw, 3, type, S.btxt); put(rw, 4, days, S.bint); put(rw, 5, total, S.bpct); put(rw, 6, intr, S.bmoney); put(rw, 7, prin, S.bmoney); put(rw, 8, out, S.bmoney); rw++;
    }, sumD = 0, sumI = 0, sumP = 0;
    flow(start, 'Investment', 0, 0, -P, P);
    rows.forEach(function (x) {
      var d = parseDay(x[1]), days = num(x[2]), it = num(x[3]), pr = num(x[4]);
      flow(d, 'Interest Payout', days, it, 0, P); sumD += days; sumI += it;
      if (pr > 0) { flow(d, 'Maturity Payout', days, 0, pr, 0); sumP += pr; }
    });
    put(rw, 1, 'Total', S.tlab); put(rw, 2, null, S.tlab); put(rw, 3, null, S.tlab); put(rw, 4, sumD, S.tint); put(rw, 5, null, S.tlab); put(rw, 6, sumI, S.tmoney); put(rw, 7, sumP, S.tmoney); put(rw, 8, null, S.tlab);
    merge('A' + rw, 'C' + rw, null);
    var dr = rw + 2; put(dr, 1, DISC, S.disc); merge('A' + dr, 'L' + (dr + 20), S.disc);
    return {C: C, M: M, last: dr + 20, name: co};
  }

  /* ---- minimal .xlsx writer (stored zip, inline strings) ---- */
  var X = {
    ct: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
    rels: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
    wb: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Cashflow" sheetId="1" r:id="rId1"/></sheets></workbook>',
    wbrels: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'
  };
  function styles() {
    var fonts = ['<font><sz val="11"/><name val="Calibri"/></font>', '<font><b/><sz val="18"/><name val="Calibri"/></font>', '<font><u/><sz val="11"/><color rgb="FF0563C1"/><name val="Calibri"/></font>',
      '<font><b/><sz val="9"/><name val="Calibri"/></font>', '<font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>', '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>'];
    var fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>', '<fill><patternFill patternType="solid"><fgColor rgb="FFFBE5D6"/></patternFill></fill>',
      '<fill><patternFill patternType="solid"><fgColor rgb="FFE25438"/></patternFill></fill>', '<fill><patternFill patternType="solid"><fgColor rgb="FF7B538A"/></patternFill></fill>', '<fill><patternFill patternType="solid"><fgColor rgb="FF000000"/></patternFill></fill>'];
    var thin = '<border><left style="thin"><color auto="1"/></left><right style="thin"><color auto="1"/></right><top style="thin"><color auto="1"/></top><bottom style="thin"><color auto="1"/></bottom><diagonal/></border>';
    var money = '[&gt;=10000000]##\\,##\\,##\\,##0;[&gt;=100000]\\ ##\\,##\\,##0.00;##,##0.00';
    var xf = function (font, fill, border, fmt, al) { return '<xf numFmtId="' + fmt + '" fontId="' + font + '" fillId="' + fill + '" borderId="' + border + '" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment ' + al + '/></xf>'; };
    var L = 'horizontal="left" vertical="center"', R = 'horizontal="right" vertical="center"', Cn = 'horizontal="center" vertical="center"', V = 'vertical="center"';
    var xfs = [xf(0, 0, 0, 0, ''), xf(1, 2, 0, 0, Cn), xf(0, 2, 0, 0, Cn), xf(2, 2, 0, 0, Cn), xf(3, 0, 0, 0, Cn), xf(4, 3, 1, 0, L), xf(5, 4, 1, 0, L), xf(0, 0, 1, 0, R), xf(0, 0, 1, 164, R), xf(0, 0, 1, 10, R), xf(0, 0, 1, 165, R),
      xf(5, 5, 1, 0, V), xf(5, 4, 1, 164, V), xf(0, 0, 1, 0, V), xf(0, 0, 1, 164, V), xf(0, 0, 1, 1, V), xf(0, 0, 1, 10, V), xf(0, 0, 1, 165, V), xf(5, 5, 1, 0, V), xf(5, 5, 1, 1, V), xf(5, 5, 1, 165, V),
      xf(0, 0, 0, 0, 'horizontal="left" vertical="top" wrapText="1"')];
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="dd\\-mmm\\-yyyy"/><numFmt numFmtId="165" formatCode="' + money + '"/></numFmts>' +
      '<fonts count="' + fonts.length + '">' + fonts.join('') + '</fonts><fills count="' + fills.length + '">' + fills.join('') + '</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>' + thin + '</borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + xfs.length + '">' + xfs.join('') + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  }
  var colName = function (n) { return String.fromCharCode(64 + n); };
  function sheet(m) {
    var W = [12.2, 13.5, 16, 10.7, 14.3, 19, 21, 20.3, 16.5, 12, 12, 14.9], out = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>';
    W.forEach(function (w, i) { out += '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; });
    out += '</cols><sheetData>';
    var rn = Object.keys(m.C).map(Number).sort(function (a, b) { return a - b; });
    rn.forEach(function (r) {
      var ht = r === 1 ? ' ht="23.5" customHeight="1"' : '';
      out += '<row r="' + r + '"' + ht + '>';
      Object.keys(m.C[r]).map(Number).sort(function (a, b) { return a - b; }).forEach(function (c) {
        var cell = m.C[r][c], ref = colName(c) + r, v = cell.v;
        if (v == null) out += '<c r="' + ref + '" s="' + cell.s + '"/>';
        else if (typeof v === 'number') out += '<c r="' + ref + '" s="' + cell.s + '"><v>' + v + '</v></c>';
        else out += '<c r="' + ref + '" s="' + cell.s + '" t="inlineStr"><is><t xml:space="preserve">' + esc(v) + '</t></is></c>';
      });
      out += '</row>';
    });
    out += '</sheetData><mergeCells count="' + m.M.length + '">' + m.M.map(function (x) { return '<mergeCell ref="' + x + '"/>'; }).join('') + '</mergeCells><pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/></worksheet>';
    return out;
  }
  var CRC = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    var enc = new TextEncoder(), parts = [], cen = [], off = 0;
    var u16 = function (n) { return [n & 255, (n >>> 8) & 255]; }, u32 = function (n) { return [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]; };
    files.forEach(function (f) {
      var nm = enc.encode(f[0]), data = enc.encode(f[1]), crc = crc32(data);
      var head = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(data.length), u32(data.length), u16(nm.length), u16(0));
      parts.push(new Uint8Array(head), nm, data);
      cen.push([].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(data.length), u32(data.length), u16(nm.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(off)), Array.prototype.slice.call(nm));
      off += head.length + nm.length + data.length;
    });
    var cd = [].concat.apply([], cen);
    var end = [].concat(u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(cd.length), u32(off), u16(0));
    parts.push(new Uint8Array(cd), new Uint8Array(end));
    return new Blob(parts, {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }
  function download() {
    var m = build(); if (!m) return;
    var blob = zip([['[Content_Types].xml', X.ct], ['_rels/.rels', X.rels], ['xl/workbook.xml', X.wb], ['xl/_rels/workbook.xml.rels', X.wbrels], ['xl/styles.xml', styles()], ['xl/worksheets/sheet1.xml', sheet(m)]]);
    var a = document.createElement('a'), url = URL.createObjectURL(blob);
    a.href = url; a.download = m.name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-FD-Cashflow.xlsx';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  /* button, right above the schedule table */
  var wrap = tab.closest('.table-wrap') || tab, bar = document.createElement('div'), btn = document.createElement('button');
  bar.className = 'cf-bar'; btn.type = 'button'; btn.className = 'cf-btn';
  btn.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg><span>Download Cashflow</span>';
  btn.addEventListener('click', download); bar.appendChild(btn); wrap.parentNode.insertBefore(bar, wrap);
  /* second button, beside "Proceed": jumps to the Interest Schedule below */
  var pr = document.querySelector('.cx-proceed'), sh = document.querySelector('#ytab') && document.querySelector('#ytab').closest('section, div.table-wrap');
  var h2 = tab.closest('.table-wrap') && tab.closest('.table-wrap').previousElementSibling;
  while (h2 && !/^H[1-6]$/.test(h2.tagName)) h2 = h2.previousElementSibling;
  if (pr && h2) {
    var b2 = document.createElement('a');
    h2.id = h2.id || 'interest-schedule';
    b2.href = '#' + h2.id; b2.className = 'btn btn-secondary cx-cf';
    b2.innerHTML = '<span>See Interest Schedule</span><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>';
    b2.addEventListener('click', function (e) {
      e.preventDefault();
      h2.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
      h2.setAttribute('tabindex', '-1'); h2.focus({preventScroll: true});
    });
    pr.appendChild(b2);
  }
})();
