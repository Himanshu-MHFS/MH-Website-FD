/* FD Explorer: "Estimate Your FD Returns" calculator.
   Rates are the general (non-senior) rates for 12 to 60 months, taken from the FD Explorer data.
   Update DATA when company rates change. */
(function () {
  'use strict';
  var DATA = [{"id":"bajaj-finance","name":"Bajaj Finance","kind":"NBFC","method":"fractional","pays":["cumulative","monthly","quarterly","half-yearly","yearly"],"min":15000,"href":"../bajaj-finance/index.html","wef":"1 May 2026","r":{"12":[6.6,6.41,6.44,6.49,6.6],"13":[6.6,6.41,6.44,6.49,6.6],"14":[6.6,6.41,6.44,6.49,6.6],"15":[6.6,6.41,6.44,6.49,6.6],"16":[6.6,6.41,6.44,6.49,6.6],"17":[6.6,6.41,6.44,6.49,6.6],"18":[6.85,6.64,6.68,6.74,6.85],"19":[6.85,6.64,6.68,6.74,6.85],"20":[6.85,6.64,6.68,6.74,6.85],"21":[6.85,6.64,6.68,6.74,6.85],"22":[6.85,6.64,6.68,6.74,6.85],"23":[6.85,6.64,6.68,6.74,6.85],"24":[6.85,6.64,6.68,6.74,6.85],"25":[6.85,6.64,6.68,6.74,6.85],"26":[6.85,6.64,6.68,6.74,6.85],"27":[6.85,6.64,6.68,6.74,6.85],"28":[6.85,6.64,6.68,6.74,6.85],"29":[6.85,6.64,6.68,6.74,6.85],"30":[6.85,6.64,6.68,6.74,6.85],"31":[7.4,7.16,7.2,7.27,7.4],"32":[7.4,7.16,7.2,7.27,7.4],"33":[7.4,7.16,7.2,7.27,7.4],"34":[7.4,7.16,7.2,7.27,7.4],"35":[7.4,7.16,7.2,7.27,7.4],"36":[7.4,7.16,7.2,7.27,7.4],"37":[7.4,7.16,7.2,7.27,7.4],"38":[7.4,7.16,7.2,7.27,7.4],"39":[7.4,7.16,7.2,7.27,7.4],"40":[7.4,7.16,7.2,7.27,7.4],"41":[7.4,7.16,7.2,7.27,7.4],"42":[7.4,7.16,7.2,7.27,7.4],"43":[7.4,7.16,7.2,7.27,7.4],"44":[7.4,7.16,7.2,7.27,7.4],"45":[7.4,7.16,7.2,7.27,7.4],"46":[7.4,7.16,7.2,7.27,7.4],"47":[7.4,7.16,7.2,7.27,7.4],"48":[7.4,7.16,7.2,7.27,7.4],"49":[7.4,7.16,7.2,7.27,7.4],"50":[7.4,7.16,7.2,7.27,7.4],"51":[7.4,7.16,7.2,7.27,7.4],"52":[7.4,7.16,7.2,7.27,7.4],"53":[7.4,7.16,7.2,7.27,7.4],"54":[7.4,7.16,7.2,7.27,7.4],"55":[7.4,7.16,7.2,7.27,7.4],"56":[7.4,7.16,7.2,7.27,7.4],"57":[7.4,7.16,7.2,7.27,7.4],"58":[7.4,7.16,7.2,7.27,7.4],"59":[7.4,7.16,7.2,7.27,7.4],"60":[7.4,7.16,7.2,7.27,7.4]}},{"id":"shriram-finance","name":"Shriram Finance","kind":"NBFC","method":"monthly-rests","pays":["cumulative","monthly","quarterly","half-yearly","yearly"],"min":5000,"href":"../shriram-finance/index.html","wef":"2 Jul 2026","r":{"12":[6.85,6.64,6.68,6.74,6.85],"18":[7.05,6.83,6.87,6.93,7.05],"19":[7.05,6.83,6.87,6.93,7.05],"20":[7.05,6.83,6.87,6.93,7.05],"21":[7.05,6.83,6.87,6.93,7.05],"22":[7.05,6.83,6.87,6.93,7.05],"23":[7.05,6.83,6.87,6.93,7.05],"24":[7.1,6.88,6.92,6.98,7.1],"25":[7.1,6.88,6.92,6.98,7.1],"26":[7.1,6.88,6.92,6.98,7.1],"27":[7.1,6.88,6.92,6.98,7.1],"28":[7.1,6.88,6.92,6.98,7.1],"29":[7.1,6.88,6.92,6.98,7.1],"30":[7.1,6.88,6.92,6.98,7.1],"31":[7.1,6.88,6.92,6.98,7.1],"32":[7.1,6.88,6.92,6.98,7.1],"33":[7.1,6.88,6.92,6.98,7.1],"34":[7.1,6.88,6.92,6.98,7.1],"35":[7.1,6.88,6.92,6.98,7.1],"36":[7.5,7.25,7.3,7.36,7.5],"37":[7.5,7.25,7.3,7.36,7.5],"38":[7.5,7.25,7.3,7.36,7.5],"39":[7.5,7.25,7.3,7.36,7.5],"40":[7.5,7.25,7.3,7.36,7.5],"41":[7.5,7.25,7.3,7.36,7.5],"42":[7.5,7.25,7.3,7.36,7.5],"43":[7.5,7.25,7.3,7.36,7.5],"44":[7.5,7.25,7.3,7.36,7.5],"45":[7.5,7.25,7.3,7.36,7.5],"46":[7.5,7.25,7.3,7.36,7.5],"47":[7.5,7.25,7.3,7.36,7.5],"48":[7.5,7.25,7.3,7.36,7.5],"49":[7.5,7.25,7.3,7.36,7.5],"50":[7.5,7.25,7.3,7.36,7.5],"51":[7.5,7.25,7.3,7.36,7.5],"52":[7.5,7.25,7.3,7.36,7.5],"53":[7.5,7.25,7.3,7.36,7.5],"54":[7.5,7.25,7.3,7.36,7.5],"55":[7.5,7.25,7.3,7.36,7.5],"56":[7.5,7.25,7.3,7.36,7.5],"57":[7.5,7.25,7.3,7.36,7.5],"58":[7.5,7.25,7.3,7.36,7.5],"59":[7.5,7.25,7.3,7.36,7.5],"60":[7.5,7.25,7.3,7.36,7.5]}},{"id":"mahindra-finance","name":"Mahindra & Mahindra Financial Services Limited","kind":"NBFC","method":"fractional","pays":["cumulative","monthly","quarterly","half-yearly","yearly"],"min":{"cumulative":5000,"monthly":50000,"quarterly":50000,"half-yearly":25000,"yearly":25000},"href":"../mahindra-finance/index.html","wef":"22 May 2026","r":{"12":[6.6,6.4,6.45,6.5,6.6],"18":[6.6,6.4,6.45,6.5,6.6],"24":[6.85,6.65,6.7,6.75,6.85],"30":[6.85,6.65,6.7,6.75,6.85],"36":[7.4,7.15,7.2,7.25,7.4],"42":[7.4,7.15,7.2,7.25,7.4],"48":[7.45,7.2,7.25,7.3,7.45],"60":[7.45,7.2,7.25,7.3,7.45]}},{"id":"icici-home-finance","name":"ICICI Home Finance","kind":"Housing Finance Company","method":"years-months","pays":["cumulative","monthly","quarterly","yearly"],"min":{"cumulative":10000,"monthly":40000,"quarterly":20000,"yearly":10000},"href":"../icici-home-finance/index.html","wef":"6 Jul 2026","r":{"12":[6.85,6.6,6.65,6.85],"13":[6.85,6.6,6.65,6.85],"14":[6.85,6.6,6.65,6.85],"15":[6.85,6.6,6.65,6.85],"16":[6.85,6.6,6.65,6.85],"17":[6.85,6.6,6.65,6.85],"18":[6.85,6.6,6.65,6.85],"19":[6.85,6.6,6.65,6.85],"20":[6.85,6.6,6.65,6.85],"21":[6.85,6.6,6.65,6.85],"22":[6.85,6.6,6.65,6.85],"23":[6.85,6.6,6.65,6.85],"24":[6.95,6.7,6.75,6.95],"25":[6.95,6.7,6.75,6.95],"26":[6.95,6.7,6.75,6.95],"27":[6.95,6.7,6.75,6.95],"28":[6.95,6.7,6.75,6.95],"29":[6.95,6.7,6.75,6.95],"30":[6.95,6.7,6.75,6.95],"31":[6.95,6.7,6.75,6.95],"32":[6.95,6.7,6.75,6.95],"33":[6.95,6.7,6.75,6.95],"34":[6.95,6.7,6.75,6.95],"35":[6.95,6.7,6.75,6.95],"36":[7.1,6.85,6.9,7.1],"37":[7.1,6.85,6.9,7.1],"38":[7.1,6.85,6.9,7.1],"39":[7.1,6.85,6.9,7.1],"40":[7.1,6.85,6.9,7.1],"41":[7.1,6.85,6.9,7.1],"42":[7.1,6.85,6.9,7.1],"43":[7.1,6.85,6.9,7.1],"44":[7.1,6.85,6.9,7.1],"45":[7.1,6.85,6.9,7.1],"46":[7.1,6.85,6.9,7.1],"47":[7.1,6.85,6.9,7.1],"48":[7.2,6.95,7.0,7.2],"49":[7.2,6.95,7.0,7.2],"50":[7.2,6.95,7.0,7.2],"51":[7.2,6.95,7.0,7.2],"52":[7.2,6.95,7.0,7.2],"53":[7.2,6.95,7.0,7.2],"54":[7.2,6.95,7.0,7.2],"55":[7.2,6.95,7.0,7.2],"56":[7.2,6.95,7.0,7.2],"57":[7.2,6.95,7.0,7.2],"58":[7.2,6.95,7.0,7.2],"59":[7.2,6.95,7.0,7.2],"60":[7.2,6.95,7.0,7.2]}},{"id":"lic-housing-finance","name":"LIC Housing Finance","kind":"Housing Finance Company","method":"years-months","pays":["cumulative","monthly","quarterly","yearly"],"min":{"cumulative":20000,"monthly":200000,"quarterly":200000,"yearly":20000},"href":"../lic-housing-finance/index.html","wef":"1 Sep 2026","r":{"12":[6.7,6.5,6.55,6.7],"15":[6.75,6.55,6.6,6.75],"18":[6.85,6.65,6.65,6.85],"24":[6.95,6.75,6.75,6.95],"36":[7.2,6.95,7.0,7.2],"60":[7.35,7.1,7.15,7.35]}},{"id":"pnb-housing-finance","name":"PNB Housing Finance","kind":"Housing Finance Company","method":"years-months","pays":["cumulative","monthly","quarterly","half-yearly","yearly"],"min":25000,"href":"../pnb-housing-finance/index.html","wef":"23 Jun 2026","r":{"12":[6.7,6.5,6.54,6.59,6.7],"13":[6.7,6.5,6.54,6.59,6.7],"14":[6.7,6.5,6.54,6.59,6.7],"15":[6.7,6.5,6.54,6.59,6.7],"16":[6.7,6.5,6.54,6.59,6.7],"17":[6.7,6.5,6.54,6.59,6.7],"18":[6.7,6.5,6.54,6.59,6.7],"19":[6.7,6.5,6.54,6.59,6.7],"20":[6.7,6.5,6.54,6.59,6.7],"21":[6.7,6.5,6.54,6.59,6.7],"22":[6.7,6.5,6.54,6.59,6.7],"23":[6.7,6.5,6.54,6.59,6.7],"24":[6.85,6.64,6.68,6.73,6.85],"25":[6.85,6.64,6.68,6.73,6.85],"26":[6.85,6.64,6.68,6.73,6.85],"27":[6.85,6.64,6.68,6.73,6.85],"28":[6.85,6.64,6.68,6.73,6.85],"29":[6.85,6.64,6.68,6.73,6.85],"30":[6.85,6.64,6.68,6.73,6.85],"31":[6.85,6.64,6.68,6.73,6.85],"32":[6.85,6.64,6.68,6.73,6.85],"33":[6.85,6.64,6.68,6.73,6.85],"34":[6.85,6.64,6.68,6.73,6.85],"35":[6.85,6.64,6.68,6.73,6.85],"36":[7.1,6.88,6.92,6.98,7.1],"37":[7.1,6.88,6.92,6.98,7.1],"38":[7.1,6.88,6.92,6.98,7.1],"39":[7.1,6.88,6.92,6.98,7.1],"40":[7.1,6.88,6.92,6.98,7.1],"41":[7.1,6.88,6.92,6.98,7.1],"42":[7.1,6.88,6.92,6.98,7.1],"43":[7.1,6.88,6.92,6.98,7.1],"44":[7.1,6.88,6.92,6.98,7.1],"45":[7.1,6.88,6.92,6.98,7.1],"46":[7.1,6.88,6.92,6.98,7.1],"47":[7.1,6.88,6.92,6.98,7.1],"48":[7.1,6.88,6.92,6.98,7.1],"49":[7.1,6.88,6.92,6.98,7.1],"50":[7.1,6.88,6.92,6.98,7.1],"51":[7.1,6.88,6.92,6.98,7.1],"52":[7.1,6.88,6.92,6.98,7.1],"53":[7.1,6.88,6.92,6.98,7.1],"54":[7.1,6.88,6.92,6.98,7.1],"55":[7.1,6.88,6.92,6.98,7.1],"56":[7.1,6.88,6.92,6.98,7.1],"57":[7.1,6.88,6.92,6.98,7.1],"58":[7.1,6.88,6.92,6.98,7.1],"59":[7.1,6.88,6.92,6.98,7.1],"60":[7.25,7.02,7.06,7.12,7.25]}},{"id":"hdfc-bank","name":"HDFC Bank","kind":"Bank","method":"bank-quarterly","pays":["cumulative","monthly","quarterly"],"min":5000,"href":"../hdfc-bank/index.html","wef":"19 May 2026","r":{"12":[6.25,6.22,6.25],"13":[6.25,6.22,6.25],"14":[6.25,6.22,6.25],"15":[6.35,6.32,6.35],"16":[6.35,6.32,6.35],"17":[6.35,6.32,6.35],"18":[6.45,6.42,6.45],"19":[6.45,6.42,6.45],"20":[6.45,6.42,6.45],"21":[6.45,6.42,6.45],"22":[6.45,6.42,6.45],"23":[6.45,6.42,6.45],"24":[6.45,6.42,6.45],"25":[6.45,6.42,6.45],"26":[6.45,6.42,6.45],"27":[6.45,6.42,6.45],"28":[6.45,6.42,6.45],"29":[6.45,6.42,6.45],"30":[6.45,6.42,6.45],"31":[6.45,6.42,6.45],"32":[6.45,6.42,6.45],"33":[6.45,6.42,6.45],"34":[6.45,6.42,6.45],"35":[6.45,6.42,6.45],"36":[6.45,6.42,6.45],"37":[6.5,6.47,6.5],"38":[6.5,6.47,6.5],"39":[6.5,6.47,6.5],"40":[6.5,6.47,6.5],"41":[6.5,6.47,6.5],"42":[6.5,6.47,6.5],"43":[6.5,6.47,6.5],"44":[6.5,6.47,6.5],"45":[6.5,6.47,6.5],"46":[6.5,6.47,6.5],"47":[6.5,6.47,6.5],"48":[6.5,6.47,6.5],"49":[6.5,6.47,6.5],"50":[6.5,6.47,6.5],"51":[6.5,6.47,6.5],"52":[6.5,6.47,6.5],"53":[6.5,6.47,6.5],"54":[6.5,6.47,6.5],"55":[6.5,6.47,6.5],"56":[6.5,6.47,6.5],"57":[6.5,6.47,6.5],"58":[6.5,6.47,6.5],"59":[6.5,6.47,6.5],"60":[6.5,6.47,6.5]}},{"id":"utkarsh-small-finance-bank","name":"Utkarsh Small Finance Bank","kind":"Small Finance Bank","method":"bank-quarterly","pays":["cumulative","monthly","quarterly"],"min":1000,"href":"../utkarsh-small-finance-bank/index.html","wef":"5 May 2026","r":{"12":[6.0,5.97,6.0],"13":[7.25,7.21,7.25],"14":[7.25,7.21,7.25],"15":[7.25,7.21,7.25],"16":[7.25,7.21,7.25],"17":[7.25,7.21,7.25],"18":[7.25,7.21,7.25],"19":[7.25,7.21,7.25],"20":[7.25,7.21,7.25],"21":[7.25,7.21,7.25],"22":[7.25,7.21,7.25],"23":[7.25,7.21,7.25],"24":[7.5,7.45,7.5],"25":[7.5,7.45,7.5],"26":[7.5,7.45,7.5],"27":[7.5,7.45,7.5],"28":[7.5,7.45,7.5],"29":[7.5,7.45,7.5],"30":[7.5,7.45,7.5],"31":[7.5,7.45,7.5],"32":[7.5,7.45,7.5],"33":[7.5,7.45,7.5],"34":[7.5,7.45,7.5],"35":[7.5,7.45,7.5],"36":[7.5,7.45,7.5],"37":[7.25,7.21,7.25],"38":[7.25,7.21,7.25],"39":[7.25,7.21,7.25],"40":[7.25,7.21,7.25],"41":[7.25,7.21,7.25],"42":[7.25,7.21,7.25],"43":[7.25,7.21,7.25],"44":[7.25,7.21,7.25],"45":[7.25,7.21,7.25],"46":[7.25,7.21,7.25],"47":[7.25,7.21,7.25],"48":[7.25,7.21,7.25],"49":[7.0,6.96,7.0],"50":[7.0,6.96,7.0],"51":[7.0,6.96,7.0],"52":[7.0,6.96,7.0],"53":[7.0,6.96,7.0],"54":[7.0,6.96,7.0],"55":[7.0,6.96,7.0],"56":[7.0,6.96,7.0],"57":[7.0,6.96,7.0],"58":[7.0,6.96,7.0],"59":[7.0,6.96,7.0],"60":[7.0,6.96,7.0]}}];
  var PAY = {cumulative: 'At Maturity', monthly: 'Monthly', quarterly: 'Quarterly', 'half-yearly': 'Half-Yearly', yearly: 'Yearly'};
  var PER_YEAR = {monthly: 12, quarterly: 4, 'half-yearly': 2, yearly: 1};
  var EVERY = {monthly: 'every month', quarterly: 'every quarter', 'half-yearly': 'every six months', yearly: 'every year'};
  var COMP_LABEL = 'Annually';
  var LOGO = {
    'bajaj-finance': ['bajaj-finance.gif', '#005DAC'], 'shriram-finance': ['shriram-finance.svg'],
    'mahindra-finance': ['mahindra-finance.png'], 'icici-home-finance': ['icici-home-finance.png'],
    'lic-housing-finance': ['lic-housing-finance.svg'], 'pnb-housing-finance': ['pnb-housing-finance.webp'],
    'hdfc-bank': ['hdfc-bank.svg'], 'utkarsh-small-finance-bank': ['utkarsh-small-finance-bank.png', '#4A2C7D']
  };
  var MIN_AMT = 5000, MAX_AMT = 10000000, DEFAULT_CO = 'shriram-finance';

  var root = document.getElementById('frc');
  if (!root || !DATA.length) return;
  var $ = function (s) { return root.querySelector(s); };
  var el = {
    co: $('#frc-co'), amt: $('#frc-amt'), amtR: $('#frc-amt-r'), ten: $('#frc-ten'), tenR: $('#frc-ten-r'),
    tenMin: $('#frc-ten-min'), tenMax: $('#frc-ten-max'), pay: $('#frc-pay'), warn: $('#frc-warn'),
    sen: $('#frc-sen'), wom: $('#frc-wom'), hint: $('#frc-hint'),
    rate: $('#frc-rate'), link: $('#frc-link'), donut: $('#frc-donut'), mat: $('#frc-mat'), matL: $('#frc-mat-l'),
    dep: $('#frc-dep'), int: $('#frc-int'), per: $('#frc-per'), tbody: $('#frc-tbody'), thR: $('#frc-th-r'),
    rateV: $('#frc-rate-v'), wef: $('#frc-wef'), center: $('#frc-center'), lg: root.querySelectorAll('.frc__lg')
  };
  var byId = {};
  DATA.forEach(function (c) { byId[c.id] = c; c.months = Object.keys(c.r).map(Number).sort(function (a, b) { return a - b; }); });

  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  var S = {co: byId[DEFAULT_CO] || DATA[0], amt: 100000, m: 36, pay: 'cumulative', sen: false, wom: false};

  /* Senior citizen and woman depositor rates come from the explorer below (window.mhFdx), so they match its plan cards.
     The extra is taken as the gap to the general rate, which keeps this calculator on the same base rate as before. */
  var XC = {};
  function xrates(pay, sen, wom) {
    var key = pay + '|' + sen + '|' + wom;
    if (!XC[key]) {
      var map = {};
      (window.mhFdx ? window.mhFdx('individual', pay, sen, wom) : []).forEach(function (x) { (map[x[0] + '|' + x[2]] = map[x[0] + '|' + x[2]] || []).push(x[4]); });
      XC[key] = map;
    }
    return XC[key];
  }
  function extraFor(c, m, pay, base, sen, wom) {
    if (!sen && !wom) return 0;
    var k = c.id + '|' + m + 'm', g = xrates(pay, false, false)[k], a = xrates(pay, sen, wom)[k];
    if (!g || !a) return 0;
    var i = 0, best = 1e9;
    g.forEach(function (v, j) { if (Math.abs(v - base) < best) { best = Math.abs(v - base); i = j; } });
    return Math.max(0, (a[i] || g[i]) - g[i]);
  }

  /* Amount slider runs on a log scale so small and large amounts are both easy to reach. */
  var LOGR = Math.log(MAX_AMT / MIN_AMT);
  function amtFromSlider(v) {
    var a = MIN_AMT * Math.exp(LOGR * v / 1000);
    var step = a < 100000 ? 1000 : a < 1000000 ? 5000 : 50000;
    return Math.min(MAX_AMT, Math.max(MIN_AMT, Math.round(a / step) * step));
  }
  function sliderFromAmt(a) { return Math.round(1000 * Math.log(Math.min(MAX_AMT, Math.max(MIN_AMT, a)) / MIN_AMT) / LOGR); }
  function fill(r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }

  function rateFor(c, m, pay) { return c.r[m][c.pays.indexOf(pay)]; }

  /* Value of a cumulative deposit after k months: interest compounds annually,
     with simple interest for any months after the last full year. */
  function cumValue(c, P, r, k) {
    var i = r / 100, y = Math.floor(k / 12);
    return P * Math.pow(1 + i, y) * (1 + i * (k - 12 * y) / 12);
  }
  /* Interest paid out by month k on a payout deposit; the final row includes the last broken period. */
  function paidBy(P, r, pay, k, last) {
    if (last) return P * r / 100 * k / 12;
    var n = PER_YEAR[pay]; return P * r / 100 / n * Math.floor(k / (12 / n));
  }

  function nearestMonth(c, m) {
    return c.months.reduce(function (b, x) { return Math.abs(x - m) < Math.abs(b - m) ? x : b; }, c.months[0]);
  }
  function minFor(c, pay) { return typeof c.min === 'number' ? c.min : (c.min[pay] || c.min.cumulative); }
  function mLabel(m) { return m + ' Months'; }

  function buildCompanies() {
    var groups = {};
    DATA.forEach(function (c) { (groups[c.kind] = groups[c.kind] || []).push(c); });
    Object.keys(groups).forEach(function (k) {
      var og = document.createElement('optgroup'); og.label = k;
      groups[k].forEach(function (c) {
        var o = document.createElement('option'); o.value = c.id;
        var top = Math.max.apply(null, c.months.map(function (m) { return c.r[m][0]; }));
        o.textContent = c.name + ' (up to ' + top.toFixed(2) + '%)';
        og.appendChild(o);
      });
      el.co.appendChild(og);
    });
    el.co.value = S.co.id;
  }
  function syncCompany() {
    var c = S.co;
    el.tenR.min = 0; el.tenR.max = c.months.length - 1;
    el.tenMin.textContent = mLabel(c.months[0]); el.tenMax.textContent = mLabel(c.months[c.months.length - 1]);
    el.pay.innerHTML = '';
    c.pays.forEach(function (p) { var o = document.createElement('option'); o.value = p; o.textContent = PAY[p]; el.pay.appendChild(o); });
    if (c.pays.indexOf(S.pay) < 0) S.pay = 'cumulative';
    el.pay.value = S.pay;
    S.m = nearestMonth(c, S.m);
  }

  /* Interactive donut: hover or tap a slice, or its legend button, to see its amount and share. */
  var D = {inv: 0, ret: 0, on: null, built: false}, R = 70, C = 2 * Math.PI * R;
  function buildDonut() {
    var ns = 'http://www.w3.org/2000/svg';
    ['inv', 'ret'].forEach(function (k) {
      var c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', 90); c.setAttribute('cy', 90); c.setAttribute('r', R);
      c.setAttribute('class', 'frc__seg frc__seg--' + k); c.setAttribute('data-k', k);
      c.setAttribute('transform', 'rotate(-90 90 90)');
      c.setAttribute('stroke-dasharray', '0 ' + C.toFixed(2));
      c.addEventListener('mouseenter', function () { hl(k); });
      c.addEventListener('mouseleave', function () { hl(null); });
      c.addEventListener('click', function () { hl(D.on === k ? null : k); });
      el.donut.appendChild(c);
    });
    Array.prototype.forEach.call(el.lg, function (b) {
      var k = b.getAttribute('data-k');
      b.addEventListener('mouseenter', function () { hl(k); });
      b.addEventListener('mouseleave', function () { hl(null); });
      b.addEventListener('focus', function () { hl(k); });
      b.addEventListener('blur', function () { hl(null); });
      b.addEventListener('click', function () { hl(D.on === k ? null : k); });
    });
    D.built = true;
  }
  function center(big, small) {
    el.center.querySelector('b').textContent = big;
    el.center.querySelector('span').textContent = small;
  }
  function hl(k) {
    D.on = k;
    Array.prototype.forEach.call(root.querySelectorAll('.frc__seg'), function (c) {
      var mine = c.getAttribute('data-k') === k;
      c.classList.toggle('is-on', mine);
      c.classList.toggle('is-off', !!k && !mine);
    });
    Array.prototype.forEach.call(el.lg, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === k)); });
    var t = D.inv + D.ret;
    if (!t) return;
    if (k === 'inv') center(inr(D.inv), 'Invested · ' + (D.inv / t * 100).toFixed(1) + '%');
    else if (k === 'ret') center(inr(D.ret), 'Returns · ' + (D.ret / t * 100).toFixed(1) + '%');
    else center('+' + (D.ret / D.inv * 100).toFixed(1) + '%', 'total gain');
  }
  function donut(inv, ret) {
    if (!D.built) buildDonut();
    D.inv = inv; D.ret = ret;
    var t = inv + ret, f = ret / t, gap = 2;
    var segs = root.querySelectorAll('.frc__seg');
    /* returns slice starts at 12 o'clock; the invested slice follows it */
    segs[1].setAttribute('stroke-dasharray', Math.max(0, C * f - gap).toFixed(2) + ' ' + C.toFixed(2));
    segs[1].setAttribute('stroke-dashoffset', '0');
    segs[0].setAttribute('stroke-dasharray', Math.max(0, C * (1 - f) - gap).toFixed(2) + ' ' + C.toFixed(2));
    segs[0].setAttribute('stroke-dashoffset', (-C * f).toFixed(2));
    root.querySelector('[data-v="inv"]').textContent = inr(inv) + ' · ' + (inv / t * 100).toFixed(1) + '%';
    root.querySelector('[data-v="ret"]').textContent = inr(ret) + ' · ' + (ret / t * 100).toFixed(1) + '%';
    el.donut.setAttribute('aria-label', 'Invested ' + inr(inv) + ', estimated returns ' + inr(ret));
    hl(D.on);
  }

  function render() {
    var c = S.co, P = S.amt, m = S.m, pay = S.pay, r0 = rateFor(c, m, pay);
    var ex = extraFor(c, m, pay, r0, S.sen, S.wom), r = Math.round((r0 + ex) * 100) / 100;
    if (el.hint) {
      var exS = S.sen ? extraFor(c, m, pay, r0, true, false) : 0, exT = ex, lines = [];
      if (S.sen) lines.push(exS > 0 ? 'Includes +' + exS.toFixed(2) + '% extra for Senior Citizen' : 'No extra rate for Senior Citizen on this plan');
      if (S.wom) { var exW = Math.round((exT - exS) * 100) / 100; lines.push(exW > 0 ? 'Includes +' + exW.toFixed(2) + '% extra for Woman Depositor' : 'No extra rate for Woman Depositor on this plan'); }
      el.hint.hidden = !lines.length; el.hint.innerHTML = '';
      lines.forEach(function (t) { var d = document.createElement('span'); d.textContent = t; el.hint.appendChild(d); });
    }
    el.amt.value = P.toLocaleString('en-IN');
    el.amtR.value = sliderFromAmt(P); fill(el.amtR);
    el.ten.value = m; el.tenR.value = c.months.indexOf(m); fill(el.tenR);
    el.rate.textContent = r.toFixed(2) + '% p.a. for ' + mLabel(m) + ', ' + PAY[pay].toLowerCase() + ' payout · ' + (pay === 'cumulative' ? 'compounded ' + COMP_LABEL.toLowerCase() : 'no compounding');
    if (el.wef) el.wef.textContent = 'Rates w.e.f. ' + c.wef;
    el.link.href = c.href; el.link.textContent = 'View ' + c.name + ' FD';
    var lg = LOGO[c.id], box = root.querySelector('#frc-logo');
    if (lg && box) {
      box.querySelector('img').src = '../../assets/logos/' + lg[0];
      box.style.background = lg[1] || '#fff';
      box.hidden = false;
    } else if (box) box.hidden = true;

    el.rateV.textContent = r.toFixed(2) + '% p.a.';
    var mn = minFor(c, pay);
    el.warn.hidden = P >= mn;
    el.warn.textContent = 'The minimum deposit for ' + c.name + (pay === 'cumulative' ? '' : ' with ' + PAY[pay].toLowerCase() + ' payout') + ' is ' + inr(mn) + '.';

    var rows = [], k;
    for (k = 12; k < m; k += 12) rows.push(k);
    rows.push(m);
    var cum = pay === 'cumulative', ret;
    el.thR.textContent = cum ? 'Estimated Returns' : 'Interest Received';
    
    el.tbody.innerHTML = '';
    rows.forEach(function (k, idx) {
      var last = idx === rows.length - 1;
      var gain = cum ? cumValue(c, P, r, k) - P : paidBy(P, r, pay, k, last);
      var tr = document.createElement('tr'); if (last) tr.className = 'is-final';
      [mLabel(k), inr(P), inr(gain)].forEach(function (v, i) {
        var td = document.createElement('td'); td.textContent = v;
        td.setAttribute('data-label', ['Tenure', 'Total Investment', el.thR.textContent][i]);
        tr.appendChild(td);
      });
      el.tbody.appendChild(tr);
      if (last) ret = gain;
    });

    el.matL.textContent = cum ? 'Maturity Amount' : 'Total You Receive';
    el.mat.textContent = inr(P + ret);
    el.dep.textContent = inr(P);
    el.int.textContent = inr(ret);
    el.per.hidden = cum;
    if (!cum) el.per.textContent = 'You get about ' + inr(P * r / 100 / PER_YEAR[pay]) + ' ' + EVERY[pay] + ', and ' + inr(P) + ' back at maturity.';
    donut(P, ret);
  }

  function readAmt() {
    var v = parseInt(String(el.amt.value).replace(/[^\d]/g, ''), 10);
    if (!isFinite(v)) v = MIN_AMT;
    S.amt = Math.min(MAX_AMT * 10, Math.max(1000, v));
  }

  buildCompanies(); syncCompany();
  el.co.addEventListener('change', function () { S.co = byId[el.co.value]; syncCompany(); render(); });
  el.amtR.addEventListener('input', function () { S.amt = amtFromSlider(+el.amtR.value); render(); });
  el.amt.addEventListener('change', function () { readAmt(); render(); });
  el.amt.addEventListener('keydown', function (e) { if (e.key === 'Enter') { readAmt(); render(); } });
  el.tenR.addEventListener('input', function () { S.m = S.co.months[+el.tenR.value]; render(); });
  el.ten.addEventListener('change', function () {
    var v = parseInt(el.ten.value, 10); S.m = nearestMonth(S.co, isFinite(v) ? v : S.m); render();
  });
  el.pay.addEventListener('change', function () { S.pay = el.pay.value; render(); });
  el.sen.addEventListener('change', function () { S.sen = el.sen.checked; render(); });
  el.wom.addEventListener('change', function () { S.wom = el.wom.checked; render(); });
  render();
})();
