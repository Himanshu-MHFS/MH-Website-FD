/* "Book with Expert Help": a WhatsApp chat (pre-filled with the plan) or a call-back request form, offered beside every Invest Now.
   Shown in the FD Explorer calculator, the company-page plan drawer and the sign-in popup. When Senior Citizen is on,
   the strip is highlighted and the message says so. */
(function () {
  var WA = '917400060800', TEL = '+917400060800', SHOW = '+91 74000 60800';

  function $(s, r) { return (r || document).querySelector(s); }
  function val(s) { var e = $(s); return e ? e.value : ''; }
  function selText(s) { var e = $(s); return e && e.selectedIndex >= 0 ? e.options[e.selectedIndex].text : ''; }
  function inr(n) { n = Math.round(+n || 0); return n ? '₹' + n.toLocaleString('en-IN') : ''; }
  function senior() { var e = $('#sen'); return !!(e && e.checked && !e.disabled); }

  /* what the visitor is looking at, in plain words */
  function planText() {
    if ($('#frc-co')) {                                   // FD Explorer calculator
      var co = selText('#frc-co').replace(/\s*\(up to [^)]*\)\s*$/, '');
      var amt = (val('#frc-amt') || '').replace(/[^\d]/g, '');
      var ten = val('#frc-ten'), pay = selText('#frc-pay');
      return [co, inr(amt), ten ? ten + ' months' : '', pay ? pay.toLowerCase() + ' payout' : ''].filter(Boolean).join(', ');
    }
    var t = $('#dr-title');                               // company page: plan drawer
    if (t && t.textContent && t.textContent !== 'Plan') return t.textContent.replace(/ · /g, ', ') + (val('#dr-amt') ? ', ' + inr(val('#dr-amt')) : '');
    var h = $('h1');
    return h ? h.textContent.trim() : 'a fixed deposit';
  }
  function message(kind) {
    var who = selText('#as'), s = senior();
    var lines = ['Hello MoneyHoney, I would like help booking an FD.', 'Plan: ' + planText() + '.'];
    if (who) lines.push('Investing as: ' + who + (s ? ' (senior citizen)' : '') + '.');
    else if (s) lines.push('I am a senior citizen.');
    lines.push(kind === 'call' ? 'Please call me back on this number.' : 'Please guide me through the booking.');
    return lines.join('\n');
  }
  function waLink(kind) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(message(kind)); }

  var ICON_WA = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z"/></svg>';
  var ICON_PH = '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>';

  function block(variant) {
    var d = document.createElement('div');
    d.className = 'xh xh--' + variant;
    d.innerHTML =
      '<p class="xh__t"><span class="xh__senior">Senior citizen? </span>Prefer to book with expert help?</p>' +
      '<p class="xh__s">Our team can go through the plan with you and help you complete it, on WhatsApp or a phone call.</p>' +
      '<div class="xh__btns">' +
      '<a class="xh__wa" data-kind="chat" href="https://wa.me/' + WA + '" rel="noopener" target="_blank">' + ICON_WA + 'Book with Expert Help<span class="sr-only"> on WhatsApp (opens in a new tab)</span></a>' +
      '<button class="xh__cb" type="button" aria-haspopup="dialog">Request a Call Back</button>' +
      '</div>' +
      '<p class="xh__call">' + ICON_PH + 'Or call us on <a href="tel:' + TEL + '">' + SHOW + '</a></p>';
    d.querySelector('.xh__cb').addEventListener('click', function () { openCallBack(this); });
    Array.prototype.forEach.call(d.querySelectorAll('[data-kind]'), function (a) {
      function upd() { a.href = waLink(a.getAttribute('data-kind')); }
      a.addEventListener('mouseenter', upd); a.addEventListener('focus', upd); a.addEventListener('click', upd); a.addEventListener('touchstart', upd, {passive: true});
    });
    return d;
  }

  /* ---- "Request a Call Back" popup: name, phone, optional preferred date and time.
     Submit shows a thank-you message; see CALLBACK_URL below for where the request is sent. */
  /* CALLBACK_URL: where call-back requests are sent (e.g. a Formspree, Google Apps Script or own-server address).
     While it is empty, requests are NOT sent anywhere: the visitor only sees the thank-you message. */
  var CALLBACK_URL = '';
  var cbDlg, cbOpener;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoDay(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function niceDate(v) {
    var p = v.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]);
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ', ' + pad(d.getDate()) + ' ' +
      ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear();
  }
  function niceTime(v) {
    var p = v.split(':'), h = +p[0], ap = h < 12 ? 'AM' : 'PM';
    return ((h % 12) || 12) + ':' + p[1] + ' ' + ap;
  }
  function buildCallBack() {
    var dlg = document.createElement('dialog');
    dlg.className = 'cbd';
    dlg.setAttribute('aria-labelledby', 'cbd-title');
    dlg.innerHTML =
      '<form class="cbd__form" novalidate>' +
      '<div class="cbd__head"><h2 id="cbd-title">Request a Call Back</h2>' +
      '<button type="button" class="cbd__x" data-cbd-close aria-label="Close">&times;</button></div>' +
      '<p class="cbd__sub">Share your details and our team will call you about <b class="cbd__plan"></b>.</p>' +
      '<div class="cbd__f"><label for="cbd-name">Name</label>' +
      '<input id="cbd-name" name="name" type="text" autocomplete="name" required maxlength="80">' +
      '<p class="cbd__err" id="cbd-name-e" hidden>Enter your name.</p></div>' +
      '<div class="cbd__f"><label for="cbd-phone">Phone Number</label>' +
      '<div class="cbd__ph"><span aria-hidden="true">+91</span><input id="cbd-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" required maxlength="14" placeholder="10-digit mobile number" aria-describedby="cbd-phone-e"></div>' +
      '<p class="cbd__err" id="cbd-phone-e" hidden>Enter a 10-digit mobile number.</p></div>' +
      '<label class="cbd__chk"><input id="cbd-when" type="checkbox" aria-controls="cbd-slot"> Do you want to select a preferred date and time?</label>' +
      '<div class="cbd__slot" id="cbd-slot" hidden>' +
      '<div class="cbd__f"><label for="cbd-date">Preferred Date</label><input id="cbd-date" name="date" type="date">' +
      '<p class="cbd__err" id="cbd-date-e" hidden>Choose a date from today onwards.</p></div>' +
      '<div class="cbd__f"><label for="cbd-time">Preferred Time</label><input id="cbd-time" name="time" type="time">' +
      '<p class="cbd__err" id="cbd-time-e" hidden>Choose a time.</p></div>' +
      '</div>' +
      '<div class="cbd__acts"><button type="button" class="btn btn-secondary" data-cbd-close>Cancel</button>' +
      '<button type="submit" class="btn btn-primary">Submit</button></div>' +
      '</form>' +
      '<div class="cbd__done" hidden role="status">' +
      '<div class="cbd__head"><h2 tabindex="-1" class="cbd__done-t">Thank you!</h2>' +
      '<button type="button" class="cbd__x" data-cbd-close aria-label="Close">&times;</button></div>' +
      '<p class="cbd__msg"></p>' +
      '<div class="cbd__acts"><button type="button" class="btn btn-primary" data-cbd-close>Close</button></div>' +
      '</div>';
    document.body.appendChild(dlg);

    var form = dlg.querySelector('form'), when = dlg.querySelector('#cbd-when'), slot = dlg.querySelector('#cbd-slot');
    var date = dlg.querySelector('#cbd-date'), time = dlg.querySelector('#cbd-time'), phone = dlg.querySelector('#cbd-phone');
    when.addEventListener('change', function () {
      slot.hidden = !when.checked; date.required = time.required = when.checked;
      if (when.checked) date.focus();
    });
    phone.addEventListener('input', function () { phone.value = phone.value.replace(/[^\d ]/g, ''); });
    Array.prototype.forEach.call(dlg.querySelectorAll('.cbd__f input'), function (i) {   // clear a field's error once it is edited
      function clr() { var e = dlg.querySelector('#' + i.id + '-e'); if (e && !e.hidden) { e.hidden = true; i.setAttribute('aria-invalid', 'false'); } }
      i.addEventListener('input', clr); i.addEventListener('change', clr);
    });
    Array.prototype.forEach.call(dlg.querySelectorAll('[data-cbd-close]'), function (b) { b.addEventListener('click', function () { dlg.close(); }); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });   // click outside the box
    dlg.addEventListener('close', function () { if (cbOpener) cbOpener.focus(); });

    function err(id, on, input) {
      dlg.querySelector('#' + id).hidden = !on;
      if (input) { input.setAttribute('aria-invalid', on ? 'true' : 'false'); if (on) input.setAttribute('aria-describedby', id); }
      return on;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = dlg.querySelector('#cbd-name'), num = phone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
      var bad = [];
      if (err('cbd-name-e', !name.value.trim(), name)) bad.push(name);
      if (err('cbd-phone-e', !/^[6-9]\d{9}$/.test(num), phone)) bad.push(phone);
      if (when.checked) {
        if (err('cbd-date-e', !date.value || date.value < isoDay(new Date()), date)) bad.push(date);
        if (err('cbd-time-e', !time.value, time)) bad.push(time);
      } else { err('cbd-date-e', false, date); err('cbd-time-e', false, time); }
      if (bad.length) { bad[0].focus(); return; }

      var lines = ['Hello MoneyHoney, please call me back about an FD.',
        'Name: ' + name.value.trim(), 'Phone: +91 ' + num, 'Plan: ' + planText() + '.'];
      var who = selText('#as');
      if (who) lines.push('Investing as: ' + who + (senior() ? ' (senior citizen)' : '') + '.');
      else if (senior()) lines.push('I am a senior citizen.');
      if (when.checked) lines.push('Preferred time: ' + niceDate(date.value) + ', ' + niceTime(time.value) + '.');
      if (CALLBACK_URL) {
        try {
          fetch(CALLBACK_URL, {method: 'POST', headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
            body: JSON.stringify({name: name.value.trim(), phone: '+91' + num, plan: planText(), investing_as: who || '',
              senior: senior(), preferred_date: when.checked ? date.value : '', preferred_time: when.checked ? time.value : '',
              message: lines.join('\n'), page: location.href})}).catch(function () {});
        } catch (x) {}
      }

      form.hidden = true;
      var done = dlg.querySelector('.cbd__done');
      done.hidden = false;
      done.querySelector('.cbd__done-t').textContent = 'Thank you, ' + name.value.trim() + '!';
      var shown = '+91 ' + num.slice(0, 5) + ' ' + num.slice(5), msg = dlg.querySelector('.cbd__msg');
      msg.innerHTML = '';
      msg.appendChild(document.createTextNode(when.checked ? 'Our FD expert will call ' : 'Our FD expert will call you shortly on '));
      var b = document.createElement('b'); b.textContent = shown; msg.appendChild(b);
      msg.appendChild(document.createTextNode(when.checked ? ' on ' + niceDate(date.value) + ' at ' + niceTime(time.value) + '.' : '.'));
      done.querySelector('.cbd__done-t').focus();
    });
    return dlg;
  }
  function openCallBack(btn) {
    if (!cbDlg) cbDlg = buildCallBack();
    cbOpener = btn;
    var form = cbDlg.querySelector('form');
    form.hidden = false; cbDlg.querySelector('.cbd__done').hidden = true;
    Array.prototype.forEach.call(cbDlg.querySelectorAll('.cbd__err'), function (p) { p.hidden = true; });
    cbDlg.querySelector('#cbd-date').min = isoDay(new Date());
    cbDlg.querySelector('.cbd__plan').textContent = planText();
    if (typeof cbDlg.showModal === 'function') cbDlg.showModal(); else cbDlg.setAttribute('open', '');
    cbDlg.querySelector('#cbd-name').focus();
  }

  function seniorState() {
    var on = senior();
    Array.prototype.forEach.call(document.querySelectorAll('.xh'), function (x) { x.classList.toggle('is-senior', on); });
  }

  function init() {
    var cta = $('.frc__ctaw');                            // FD Explorer: under Invest Now
    if (cta && !$('.xh', cta.parentNode)) cta.appendChild(block('calc'));
    var foot = $('#drawer .drawer__foot');                // company page: above Close / Invest Now
    if (foot && !$('#drawer .xh')) foot.parentNode.insertBefore(block('drawer'), foot);
    var acts = $('#signin .modal__actions');              // company page: sign-in popup
    if (acts && !$('#signin .xh')) acts.parentNode.insertBefore(block('modal'), acts.nextSibling);
    var sen = $('#sen');
    if (sen) sen.addEventListener('change', seniorState);
    seniorState();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
