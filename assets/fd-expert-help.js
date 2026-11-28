/* "Book with Expert Help": a WhatsApp chat (pre-filled with the plan) or a phone call, offered beside every Invest Now.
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
      '<a class="xh__cb" data-kind="call" href="https://wa.me/' + WA + '" rel="noopener" target="_blank">Request a Call Back<span class="sr-only"> on WhatsApp (opens in a new tab)</span></a>' +
      '</div>' +
      '<p class="xh__call">' + ICON_PH + 'Or call us on <a href="tel:' + TEL + '">' + SHOW + '</a></p>';
    Array.prototype.forEach.call(d.querySelectorAll('[data-kind]'), function (a) {
      function upd() { a.href = waLink(a.getAttribute('data-kind')); }
      a.addEventListener('mouseenter', upd); a.addEventListener('focus', upd); a.addEventListener('click', upd); a.addEventListener('touchstart', upd, {passive: true});
    });
    return d;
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
