/* Shared behaviour: icons, avatars, booking, orders, forms, WhatsApp. Edit config.js, not this file. */
(function () {
  'use strict';
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return (S.currency || '$') + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- icons ---------- */
  var ICONS = {
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    file: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 13h5M10 17h5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .6 3.2 2.4 3.5 5.2"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    home: '<path d="M3 11l9-7.5L21 11"/><path d="M5.5 9.5V20h13V9.5M10 20v-6h4v6"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7.5h2M13 7.5h2M9 11.5h2M13 11.5h2M10 21v-4h4v4"/>',
    ruler: '<path d="M3 16.5L16.5 3 21 7.5 7.5 21z"/><path d="M7 12l2.5 2.5M10 9l2 2M13 6l2.5 2.5"/>',
    leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/>',
    coffee: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3v3.5h-7"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
    bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    box: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M12 9v11.5M3.5 13h17M12 9c-3 0-5-1.2-5-3s2.5-2.5 5 .5c2.5-3 5-2.3 5-.5S15 9 12 9z"/>',
    wa: '<path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-3.9A8 8 0 1 1 20 12z"/><path d="M9.2 8.8c.2 2.4 2.7 4.9 5.1 5.3l1.3-1.3-1.8-1-.9.7c-.9-.3-1.9-1.3-2.2-2.2l.7-.9-1-1.8z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }
  function icons(root) { $$('[data-i]', root).forEach(function (el) { el.innerHTML = ic(el.dataset.i); }); }

  /* ---------- illustrated portraits (swap for real photos with <img>) ---------- */
  function avatar(v) {
    var p = v.split(','), tn = ['#F2CDA8', '#D9A06F', '#A8704A', '#6B4330'][p[0] | 0], st = p[1] | 0, bg = p[2], sh = p[3], hr = p[4];
    var back = st === 1 ? '<path d="M23 38c-2-17 6-26 17-26s19 9 17 26l3 22H20z" fill="' + hr + '"/>' : st === 3 ? '<circle cx="40" cy="30" r="21" fill="' + hr + '"/>' : '';
    var front = st === 0 ? '<path d="M26.5 32c-1-12 6-18 14-18s15 6 13 18c-3-6-7-8-13.5-8s-10 2-13.5 8z" fill="' + hr + '"/>' :
      st === 1 ? '<path d="M27 31c3-8 8-10 14-10s10 3 12 10c-5-3-9-4-13-4s-9 1-13 4z" fill="' + hr + '"/>' :
      st === 2 ? '<path d="M26.5 32c-1-12 6-18 14-18s14 5 13 18c-3-5-7-7-13-7s-11 2-14 7zM27 38c2 11 8 15 13 15s11-4 13-15c-3 5-8 7-13 7s-10-2-13-7z" fill="' + hr + '"/>' :
      '<path d="M28 30c2-6 6-8 12-8s10 2 12 8c-4-2-8-3-12-3s-8 1-12 3z" fill="' + hr + '"/>';
    return '<svg viewBox="0 0 80 80" role="img" aria-label="Portrait illustration"><rect width="80" height="80" fill="' + bg + '"/>' + back +
      '<path d="M10 82c0-17 13-25 30-25s30 8 30 25z" fill="' + sh + '"/><rect x="34" y="46" width="12" height="13" rx="5" fill="' + tn + '"/><ellipse cx="40" cy="36" rx="13" ry="15" fill="' + tn + '"/>' + front +
      '<circle cx="35" cy="37" r="1.6" fill="#1C1917"/><circle cx="45" cy="37" r="1.6" fill="#1C1917"/><path d="M36 44q4 3 8 0" stroke="#1C1917" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
  }
  function avatars(root) { $$('[data-av]', root).forEach(function (el) { el.innerHTML = avatar(el.dataset.av); }); }

  /* ---------- helpers ---------- */
  function wa(text) { return 'https://wa.me/' + (S.whatsapp || '') + '?text=' + encodeURIComponent(text || S.waMessage || ''); }
  function post(fd) {
    if (!S.formEndpoint) return Promise.resolve();
    return fetch(S.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: fd }).then(function (r) { if (!r.ok) throw new Error('send'); });
  }
  var validMail = function (v) { return /^\S+@\S+\.\S+$/.test(v); };

  /* ---------- modal shell ---------- */
  var lastFocus, card;
  function shell() {
    var o = $('#bk');
    if (o) return o;
    o = document.createElement('div'); o.id = 'bk'; o.className = 'bk';
    o.innerHTML = '<div class="bk-card" role="dialog" aria-modal="true" aria-labelledby="bkT" tabindex="-1"></div>';
    document.body.appendChild(o);
    card = $('.bk-card', o);
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    return o;
  }
  function show(html) {
    var o = shell(); card.innerHTML = html; icons(card);
    if (!o.classList.contains('open')) { lastFocus = document.activeElement; o.classList.add('open'); document.body.classList.add('lock'); }
    card.focus(); card.scrollTop = 0;
  }
  function close() {
    var o = $('#bk'); if (!o || !o.classList.contains('open')) return;
    o.classList.remove('open'); document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus();
  }
  function head(title, sub) {
    return '<div class="bk-head"><div><h3 id="bkT">' + esc(title) + '</h3>' + (sub ? '<p>' + sub + '</p>' : '') + '</div><button class="bk-x" data-close aria-label="Close">&times;</button></div>';
  }

  /* ---------- booking (native scheduler, or Calendly if S.calendly is set) ---------- */
  function book(plan) {
    var title = S.bookTitle || 'Book a call', dur = S.duration || 30;
    if (S.calendly) {
      show(head(title, dur + ' minutes') + '<iframe class="cal" src="' + esc(S.calendly) + '" title="Scheduling calendar" loading="lazy"></iframe>');
      return;
    }
    var days = [], d = new Date(); d.setHours(0, 0, 0, 0);
    while (days.length < 8) { d.setDate(d.getDate() + 1); if ((S.daysOff || [0]).indexOf(d.getDay()) < 0) days.push(new Date(d)); }
    var hours = S.hours || ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
    var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').replace('_', ' ');
    var st = { day: 0, time: null };
    var fmt = function (x, o) { return x.toLocaleDateString('en-GB', o); };

    function step1() {
      var dh = days.map(function (x, i) { return '<button class="day' + (i === st.day ? ' on' : '') + '" data-day="' + i + '"><small>' + fmt(x, { weekday: 'short' }) + '</small><b>' + x.getDate() + '</b><small>' + fmt(x, { month: 'short' }) + '</small></button>'; }).join('');
      var sh = hours.map(function (h, i) { var taken = (days[st.day].getDate() * 7 + i * 3) % 5 === 0; return '<button class="slot' + (h === st.time ? ' on' : '') + '" data-slot="' + h + '"' + (taken ? ' disabled' : '') + '>' + h + '</button>'; }).join('');
      show(head(title, dur + ' minutes' + (plan ? ' &middot; ' + esc(plan) : '')) +
        '<p class="bk-lab">1. Pick a day</p><div class="days">' + dh + '</div><p class="bk-lab">2. Pick a time <span>(' + esc(tz) + ')</span></p><div class="slots">' + sh + '</div>' +
        '<button class="btn-a" data-next ' + (st.time ? '' : 'disabled') + '>Continue</button><p class="bk-note">Free, no commitment. You will get a confirmation by email.</p>');
    }
    function step2() {
      var label = fmt(days[st.day], { weekday: 'long', day: 'numeric', month: 'long' }) + ' at ' + st.time;
      show(head('Your details', '<span class="chip">' + label + '</span>') +
        '<form id="bkF" novalidate><label class="fld">Full name<input name="name" required autocomplete="name"></label>' +
        '<label class="fld">Email<input name="email" type="email" required autocomplete="email"></label>' +
        '<label class="fld">Phone / WhatsApp (optional)<input name="phone" type="tel" autocomplete="tel"></label>' +
        '<label class="fld">What should we prepare?<textarea name="message" rows="3"></textarea></label>' +
        '<input class="sr" name="_gotcha" tabindex="-1" autocomplete="off"><p class="bk-err" role="alert"></p>' +
        '<button class="btn-a" type="submit">Confirm booking</button><button type="button" class="btn-t" data-back>Back</button></form>');
      $('#bkF').addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target, err = $('.bk-err', f);
        if (!f.name.value.trim() || !validMail(f.email.value.trim())) { err.textContent = 'Please enter your name and a valid email.'; return; }
        if (f._gotcha.value) return;
        var fd = new FormData(f);
        fd.append('_subject', 'New booking: ' + label); fd.append('booking', label); fd.append('timezone', tz); fd.append('plan', plan || '');
        var b = $('.btn-a', f); b.disabled = true; b.textContent = 'Sending...';
        post(fd).then(function () { done(f.name.value.trim().split(' ')[0], label); })
          .catch(function () { b.disabled = false; b.textContent = 'Confirm booking'; err.textContent = 'Could not send. Please try again or message us on WhatsApp.'; });
      });
    }
    function done(name, label) {
      var s = new Date(days[st.day]), p = st.time.split(':'); s.setHours(+p[0], +p[1], 0, 0);
      var z = function (x) { return x.toISOString().replace(/[-:]|\.\d{3}/g, ''); };
      var ics = 'data:text/calendar;charset=utf8,' + encodeURIComponent('BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nDTSTART:' + z(s) + '\r\nDTEND:' + z(new Date(s.getTime() + dur * 60000)) + '\r\nSUMMARY:' + title + ' (' + (S.brand || '') + ')\r\nEND:VEVENT\r\nEND:VCALENDAR');
      show('<div class="ok"><div class="tick"><span data-i="check"></span></div><h3 id="bkT">You are booked, ' + esc(name) + '.</h3><p>' + esc(label) + '. A confirmation is on its way to your inbox.</p>' +
        '<a class="btn-o" href="' + ics + '" download="booking.ics">Add to my calendar</a><a class="btn-o" target="_blank" rel="noopener" href="' + wa('Hi, I just booked ' + label) + '">Message us on WhatsApp</a><button class="btn-t" data-close>Close</button></div>');
    }
    card = shell() && $('.bk-card');
    shell().onclick = function (e) {
      var t = e.target.closest('[data-day],[data-slot],[data-next],[data-back],[data-close]');
      if (!t) { if (e.target === shell()) close(); return; }
      if (t.hasAttribute('data-close')) return close();
      if (t.dataset.day != null) { st.day = +t.dataset.day; st.time = null; step1(); }
      else if (t.dataset.slot) { st.time = t.dataset.slot; step1(); }
      else if (t.hasAttribute('data-next') && st.time) step2();
      else if (t.hasAttribute('data-back')) step1();
    };
    step1();
  }

  /* ---------- order (payment link and/or WhatsApp) ---------- */
  function order(id) {
    var p = (S.products || {})[id]; if (!p) return;
    var st = { q: 1, f: 'once' }, link = (S.payLinks || {})[id];
    var freqs = S.frequencies || [['once', 'One-time purchase']];
    function total() { var t = p.price * st.q; return st.f !== 'once' ? t * (1 - (S.subDiscount || 0)) : t; }
    function msg(n, ph, ad) { return 'Hello, I would like to order: ' + st.q + ' x ' + p.name + (st.f !== 'once' ? ' (subscription: ' + st.f + ')' : '') + '. Total ' + money(total()) + '. Name: ' + n + ', phone: ' + ph + ', delivery: ' + ad; }
    show(head(p.name, esc(p.note || '')) +
      '<form id="ordF" novalidate><div class="ord-row"><span>Quantity</span><div class="qty"><button type="button" data-q="-1" aria-label="Fewer">&minus;</button><b id="oq">1</b><button type="button" data-q="1" aria-label="More">+</button></div></div>' +
      (freqs.length > 1 ? '<label class="fld">Delivery<select name="frequency" id="of">' + freqs.map(function (f) { return '<option value="' + f[0] + '">' + f[1] + '</option>'; }).join('') + '</select></label>' : '') +
      '<label class="fld">Full name<input name="name" required autocomplete="name"></label><label class="fld">Phone / WhatsApp<input name="phone" type="tel" required autocomplete="tel"></label>' +
      '<label class="fld">Email<input name="email" type="email" required autocomplete="email"></label><label class="fld">Delivery address<textarea name="address" rows="2" required></textarea></label>' +
      '<input class="sr" name="_gotcha" tabindex="-1" autocomplete="off"><div class="ord-total"><span>Total</span><b id="ot">' + money(total()) + '</b></div><p class="bk-err" role="alert"></p>' +
      '<button class="btn-a" type="submit">' + (link ? 'Place order and pay' : 'Place order') + '</button><button type="button" class="btn-o" id="ordWa">Order on WhatsApp instead</button></form>');
    var f = $('#ordF'), upd = function () { $('#oq').textContent = st.q; $('#ot').textContent = money(total()); };
    f.addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) { st.q = Math.max(1, Math.min(20, st.q + +b.dataset.q)); upd(); } });
    if ($('#of')) $('#of').addEventListener('change', function (e) { st.f = e.target.value; upd(); });
    $('#ordWa').addEventListener('click', function () {
      window.open(wa(msg(f.name.value || '(name)', f.phone.value || '(phone)', f.address.value || '(address)')), '_blank', 'noopener');
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var err = $('.bk-err', f);
      if (!f.name.value.trim() || !f.phone.value.trim() || !validMail(f.email.value.trim()) || !f.address.value.trim()) { err.textContent = 'Please complete all fields with a valid email.'; return; }
      if (f._gotcha.value) return;
      var fd = new FormData(f); fd.append('_subject', 'New order: ' + p.name); fd.append('order', st.q + ' x ' + p.name); fd.append('total', money(total())); fd.append('delivery_plan', st.f);
      var b = $('.btn-a', f); b.disabled = true; b.textContent = 'Sending...';
      post(fd).then(function () {
        show('<div class="ok"><div class="tick"><span data-i="check"></span></div><h3 id="bkT">Order received, thank you.</h3><p>' + st.q + ' &times; ' + esc(p.name) + ' &middot; ' + money(total()) + '</p>' +
          (link ? '<a class="btn-a" target="_blank" rel="noopener" href="' + esc(link) + '">Continue to secure payment</a>' : '<p>We will confirm payment details by WhatsApp or email shortly.</p>') +
          '<a class="btn-o" target="_blank" rel="noopener" href="' + wa(msg(f.name.value, f.phone.value, f.address.value)) + '">Confirm on WhatsApp</a><button class="btn-t" data-close>Close</button></div>');
      }).catch(function () { b.disabled = false; b.textContent = link ? 'Place order and pay' : 'Place order'; err.textContent = 'Could not send. Please try again or use WhatsApp.'; });
    });
    shell().onclick = function (e) { if (e.target === shell() || e.target.closest('[data-close]')) close(); };
  }

  /* ---------- wiring ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-book],[data-pay],[data-order]'); if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-order')) return order(t.dataset.order);
    if (t.hasAttribute('data-pay')) { var l = (S.payLinks || {})[t.dataset.pay]; if (l) { window.open(l, '_blank', 'noopener'); return; } return book(t.dataset.plan || t.dataset.pay); }
    book(t.dataset.book);
  });

  $$('[data-wa]').forEach(function (a) { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  if (S.whatsapp) {
    var fl = document.createElement('a'); fl.className = 'wa-float'; fl.href = wa(); fl.target = '_blank'; fl.rel = 'noopener'; fl.setAttribute('aria-label', 'Chat on WhatsApp'); fl.innerHTML = ic('wa'); document.body.appendChild(fl);
  }

  $$('form[data-form]').forEach(function (f) {
    var m = $('.f-msg', f);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = f.email && f.email.value.trim();
      if (!validMail(em || '') || ($('[name=message]', f) && f.message.required && !f.message.value.trim())) { m.textContent = 'Please enter a valid email' + (f.message ? ' and a short message.' : '.'); return; }
      if (f._gotcha && f._gotcha.value) return;
      var fd = new FormData(f); fd.append('_subject', f.dataset.form);
      m.textContent = 'Sending...';
      post(fd).then(function () { m.textContent = 'Thank you. We will be in touch within one working day.'; f.reset(); })
        .catch(function () { m.textContent = 'Something went wrong. Please message us on WhatsApp.'; });
    });
  });

  var burger = $('#burger'), menu = $('#menu'), hdr = $('.nav');
  if (burger) {
    var set = function (o) { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); };
    burger.addEventListener('click', function () { set(!menu.classList.contains('open')); });
    $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  }
  if (hdr) { var sc = function () { hdr.classList.toggle('stuck', window.scrollY > 8); }; sc(); window.addEventListener('scroll', sc, { passive: true }); }
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  icons(document); avatars(document);
  window.SiteKit = { icons: icons, avatar: avatar, ic: ic };
})();
