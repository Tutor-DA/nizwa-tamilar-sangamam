/* Nizwa Tamilar Sangamam — shared behaviour (no libraries). */
(function () {
  'use strict';
  var D = window.NTS || { news: [], events: [], contact: {} };
  var page = document.body.getAttribute('data-page') || 'home';
  var root = document.documentElement;

  /* ---------- language (Tamil first, remembered) ---------- */
  var lang = 'ta';
  try { lang = localStorage.getItem('nts_lang') || 'ta'; } catch (e) {}
  function setLang(l) {
    lang = l; root.setAttribute('lang', l);
    try { localStorage.setItem('nts_lang', l); } catch (e) {}
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.set === l); });
    document.querySelectorAll('[data-ph-ta]').forEach(function (el) { el.placeholder = el.getAttribute('data-ph-' + l); });
    renderAll();
  }
  function t(ta, en) { return '<span data-l="ta">' + ta + '</span><span data-l="en">' + en + '</span>'; }
  window.ntsT = t;

  /* ---------- shared SVG art ---------- */
  var SEAL = '<svg class="seal" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4D9A0"/><stop offset="1" stop-color="#C8792C"/></linearGradient></defs>' +
    '<circle cx="32" cy="32" r="30" fill="#5B4632"/><circle cx="32" cy="32" r="26.5" fill="none" stroke="url(#sg)" stroke-width="1.6" stroke-dasharray="2 3"/>' +
    '<path d="M20 44V30h3v-4h3v4h2V24h8v6h2v-4h3v4h3v14z" fill="url(#sg)"/><path d="M29 44v-6a3 3 0 0 1 6 0v6z" fill="#5B4632"/>' +
    '<path d="M16 46h32" stroke="#F4D9A0" stroke-width="1.6"/><circle cx="32" cy="17" r="2.2" fill="#F4D9A0"/></svg>';
  window.NTS_SEAL = SEAL;
  var ICON = {
    fb: '<svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V14h2.7v8z"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm6-7.9a1.1 1.1 0 1 1-1.1-1.1A1.1 1.1 0 0 1 18 7.1zM21.9 8.1a5.4 5.4 0 0 0-1.5-3.8 5.5 5.5 0 0 0-3.8-1.5c-1.5-.1-6-.1-7.5 0a5.5 5.5 0 0 0-3.8 1.5 5.5 5.5 0 0 0-1.5 3.8c-.1 1.5-.1 6 0 7.5a5.4 5.4 0 0 0 1.5 3.8 5.5 5.5 0 0 0 3.8 1.5c1.5.1 6 .1 7.5 0a5.4 5.4 0 0 0 3.8-1.5 5.5 5.5 0 0 0 1.5-3.8c.1-1.5.1-6 0-7.5zm-2 9.1a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.2.4s-4.1.1-5.2-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.2s-.1-4.1.4-5.2a3 3 0 0 1 1.7-1.7c1.2-.5 4-.4 5.2-.4s4.1-.1 5.2.4a3 3 0 0 1 1.7 1.7c.5 1.2.4 4 .4 5.2s.1 4.1-.4 5.2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.1-.8.9-.9 1.1-.3.2-.6.1a7.6 7.6 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6a.5.5 0 0 0 0-.5c0-.1-.7-1.6-.9-2.2s-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.8a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.3a8.3 8.3 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.3 8.3 0 1 1 12 20.3z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5z"/></svg>'
  };
  window.NTS_ICON = ICON;

  /* ---------- header / footer ---------- */
  var NAV = [
    ['home', 'index.html', 'முகப்பு', 'Home'], ['about', 'about.html', 'எங்களைப் பற்றி', 'About'],
    ['events', 'events.html', 'நிகழ்வுகள்', 'Events'], ['news', 'news.html', 'செய்திகள்', 'News'],
    ['gallery', 'gallery.html', 'படத்தொகுப்பு', 'Gallery'], ['contact', 'contact.html', 'தொடர்பு', 'Contact']
  ];
  var head = document.getElementById('site-head');
  if (head) {
    head.className = 'site-head';
    head.innerHTML = '<div class="wrap nav"><a class="brand" href="index.html">' + SEAL +
      '<span><b>நிஸ்வா தமிழர் சங்கமம்</b><small>Nizwa Tamilar Sangamam</small></span></a>' +
      '<button class="burger" aria-label="Menu" aria-expanded="false">☰</button>' +
      '<ul class="menu">' + NAV.map(function (n) {
        return '<li><a href="' + n[1] + '"' + (n[0] === page ? ' class="on" aria-current="page"' : '') + '>' + t(n[2], n[3]) + '</a></li>';
      }).join('') + '</ul>' +
      '<div class="lang" role="group" aria-label="Language"><button data-set="ta">தமிழ்</button><button data-set="en">EN</button></div></div>';
    var burger = head.querySelector('.burger'), menu = head.querySelector('.menu');
    burger.onclick = function () { var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.textContent = o ? '✕' : '☰'; };
    head.querySelectorAll('.lang button').forEach(function (b) { b.onclick = function () { setLang(b.dataset.set); }; });
    window.addEventListener('scroll', function () { head.classList.toggle('scrolled', scrollY > 10); }, { passive: true });
  }
  var foot = document.getElementById('site-foot');
  if (foot) {
    var c = D.contact || {};
    foot.innerHTML = '<div class="wrap"><div class="fgrid">' +
      '<div><a class="brand" href="index.html" style="color:#F4D9A0">' + SEAL + '<span><b>நிஸ்வா தமிழர் சங்கமம்</b><small>Since 2013 · Nizwa, Oman</small></span></a>' +
      '<p style="margin-top:16px;max-width:380px">' + t('கலாச்சாரம் · சமூகம் · ஒற்றுமை · வளர்ச்சி — ஓமனின் நிஸ்வாவில் வாழும் தமிழ்க் குடும்பங்களின் சங்கமம்.',
        'Culture · Community · Unity · Growth — the gathering of Tamil families living in Nizwa, Oman.') + '</p>' +
      '<div class="socials"><a href="' + c.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + ICON.fb + '</a>' +
      '<a href="' + c.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICON.ig + '</a>' +
      (c.whatsapp ? '<a href="https://wa.me/' + c.whatsapp + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICON.wa + '</a>' : '') +
      (c.email ? '<a href="mailto:' + c.email + '" aria-label="Email">' + ICON.mail + '</a>' : '') + '</div></div>' +
      '<div><h4>' + t('பக்கங்கள்', 'Pages') + '</h4><ul>' + NAV.map(function (n) { return '<li><a href="' + n[1] + '">' + t(n[2], n[3]) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>' + t('எங்களை அணுக', 'Reach us') + '</h4><ul><li>📍 ' + t(c.placeTa, c.placeEn) + '</li>' +
      '<li><a href="' + c.facebook + '" target="_blank" rel="noopener">Facebook · Nizwa Tamilar Sangamam</a></li>' +
      '<li><a href="' + c.instagram + '" target="_blank" rel="noopener">Instagram · @nizwatamilarsangamam</a></li>' +
      '<li><a href="contact.html">' + t('உறுப்பினராக சேர →', 'Become a member →') + '</a></li></ul></div></div>' +
      '<div class="fbase"><span>© ' + new Date().getFullYear() + ' ' + t('நிஸ்வா தமிழர் சங்கமம்', 'Nizwa Tamilar Sangamam') + '</span>' +
      '<span>' + t('யாதும் ஊரே யாவரும் கேளிர்', '“Every town is our town, everyone our kin” — Kaniyan Poongundranar') + '</span></div></div>';
  }
  var topBtn = document.createElement('button'); topBtn.className = 'top'; topBtn.setAttribute('aria-label', 'Back to top'); topBtn.textContent = '↑';
  topBtn.onclick = function () { scrollTo({ top: 0, behavior: 'smooth' }); }; document.body.appendChild(topBtn);
  window.addEventListener('scroll', function () { topBtn.classList.toggle('show', scrollY > 600); }, { passive: true });

  /* ---------- helpers ---------- */
  var MON_TA = ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'];
  var MON_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function parts(d) { var x = new Date(d + 'T12:00:00'); return { d: x.getDate(), m: x.getMonth(), y: x.getFullYear() }; }
  function dateText(d) { var p = parts(d); return t(p.d + ' ' + MON_TA[p.m] + ' ' + p.y, p.d + ' ' + MON_EN[p.m] + ' ' + p.y); }
  var CAT = { festival: ['விழா', 'Festival', '🪔'], meeting: ['கூட்டம்', 'Meeting', '🤝'], kids: ['குழந்தைகள்', 'Kids', '🎤'],
    community: ['சமூகம்', 'Community', '🌴'], wishes: ['வாழ்த்து', 'Wishes', '🎉'] };
  var news = (D.news || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });

  function newsCard(n, i) {
    var c = CAT[n.cat] || CAT.community;
    return '<article class="card rv d' + (i % 3 + 1) + '" data-cat="' + n.cat + '">' +
      '<div class="thumb t-' + n.cat + '" aria-hidden="true"><span>' + c[2] + '</span></div>' +
      '<div class="body"><div class="meta"><span>' + t(c[0], c[1]) + '</span><span>' + dateText(n.date) + '</span></div>' +
      '<h3>' + t(n.ta, n.en) + '</h3><p>' + t(n.bodyTa, n.bodyEn) + '</p></div></article>';
  }
  function evItem(e) {
    var p = parts(e.date);
    return '<div class="ev rv ' + e.status + '"><div class="date"><b>' + p.d + '</b><span>' + t(MON_TA[p.m], MON_EN[p.m]) + ' ' + p.y + '</span></div>' +
      '<div><h3>' + t(e.ta, e.en) + (e.status === 'upcoming' ? '<span class="badge up">' + t('வரவிருக்கிறது', 'Upcoming') + '</span>' : '<span class="badge past">' + t('நடந்தது', 'Held') + '</span>') + '</h3>' +
      '<div class="where">📍 ' + t(e.placeTa, e.placeEn) + '</div><p>' + t(e.descTa, e.descEn) + '</p></div></div>';
  }

  /* ---------- renderers ---------- */
  var filter = 'all';
  function renderAll() {
    var tk = document.querySelector('.ticker .track');
    if (tk) { var items = news.slice(0, 6).map(function (n) { return '<span>' + t(n.ta, n.en) + '</span>'; }).join(''); tk.innerHTML = items + items; }
    var ln = document.getElementById('latest-news');
    if (ln) ln.innerHTML = news.slice(0, 3).map(newsCard).join('');
    var an = document.getElementById('all-news');
    if (an) an.innerHTML = news.filter(function (n) { return filter === 'all' || n.cat === filter; }).map(newsCard).join('') ||
      '<p>' + t('இந்தப் பிரிவில் செய்திகள் இல்லை.', 'No news in this category yet.') + '</p>';
    var ue = document.getElementById('upcoming-events');
    if (ue) ue.innerHTML = (D.events || []).filter(function (e) { return e.status === 'upcoming'; }).map(evItem).join('');
    var ae = document.getElementById('all-events');
    if (ae) ae.innerHTML = (D.events || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).map(evItem).join('');
    var fx = document.getElementById('fest-name');
    if (fx && D.nextFestival) { fx.innerHTML = t(D.nextFestival.ta, D.nextFestival.en); var fn = document.getElementById('fest-note'); if (fn) fn.innerHTML = t(D.nextFestival.noteTa, D.nextFestival.noteEn); }
    observe();
    tilt();
  }
  var chips = document.querySelectorAll('.chip');
  chips.forEach(function (ch) {
    ch.onclick = function () { filter = ch.dataset.f; chips.forEach(function (x) { x.classList.toggle('on', x === ch); }); renderAll(); };
  });

  /* ---------- countdown ---------- */
  var clock = document.querySelector('.clock');
  if (clock && D.nextFestival) {
    var target = new Date(D.nextFestival.date).getTime();
    var cells = clock.querySelectorAll('b');
    (function tickClock() {
      var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      var v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      v.forEach(function (x, i) { cells[i].textContent = String(x).padStart(2, '0'); });
      setTimeout(tickClock, 1000);
    })();
  }

  /* ---------- reveal + counters ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.hasAttribute('data-count')) countUp(e.target);
    });
  }, { threshold: .15 }) : null;
  function observe() {
    document.querySelectorAll('.rv:not(.in),[data-count]:not(.done)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  }
  function countUp(el) {
    el.classList.add('done');
    var end = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '', t0 = performance.now();
    (function step(now) {
      var p = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- card tilt ---------- */
  function tilt() {
    if (!matchMedia('(hover:hover)').matches) return;
    document.querySelectorAll('.card,.pillar').forEach(function (c) {
      if (c._t) return; c._t = 1;
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = 'perspective(800px) rotateY(' + x * 6 + 'deg) rotateX(' + -y * 6 + 'deg) translateY(-4px)';
      });
      c.addEventListener('mouseleave', function () { c.style.transform = ''; });
    });
  }

  /* ---------- hero sparks + kolam path lengths ---------- */
  document.querySelectorAll('.sparks').forEach(function (s) {
    for (var i = 0; i < 26; i++) {
      var d = document.createElement('i');
      d.style.left = Math.random() * 100 + '%'; d.style.bottom = Math.random() * 20 + '%';
      d.style.animationDuration = 6 + Math.random() * 8 + 's'; d.style.animationDelay = -Math.random() * 10 + 's';
      s.appendChild(d);
    }
  });
  document.querySelectorAll('.kolam path,.kolam circle.k').forEach(function (p, i) {
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength())); } catch (e) {}
    p.style.animationDelay = (i * .25) + 's';
  });
  document.querySelectorAll('.kolam .dot').forEach(function (d, i) { d.style.animationDelay = (.02 * i) + 's'; });

  /* ---------- gallery lightbox ---------- */
  var lb = document.querySelector('.lightbox');
  if (lb) {
    var inner = lb.querySelector('.inner');
    document.querySelectorAll('.gallery figure').forEach(function (f) {
      f.tabIndex = 0;
      var open = function () { inner.innerHTML = f.innerHTML; lb.classList.add('open'); lb.querySelector('button').focus(); };
      f.onclick = open; f.onkeydown = function (e) { if (e.key === 'Enter') open(); };
    });
    lb.onclick = function (e) { if (e.target === lb || e.target.tagName === 'BUTTON') lb.classList.remove('open'); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
  }

  /* ---------- forms: build a WhatsApp / email message (nothing is stored) ---------- */
  function toast(msg) {
    var el = document.querySelector('.toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'toast' }));
    el.innerHTML = msg; el.classList.add('show'); setTimeout(function () { el.classList.remove('show'); }, 4200);
  }
  document.querySelectorAll('form[data-send]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [f.getAttribute('data-title')];
      f.querySelectorAll('input,select,textarea').forEach(function (i) {
        if (i.value && i.name) lines.push(i.name + ': ' + i.value);
      });
      var text = encodeURIComponent(lines.join('\n')), c = D.contact || {};
      var url = c.whatsapp ? 'https://wa.me/' + c.whatsapp + '?text=' + text
        : c.email ? 'mailto:' + c.email + '?subject=' + encodeURIComponent(f.getAttribute('data-title')) + '&body=' + text : '';
      if (url) { window.open(url, '_blank'); toast(t('நன்றி! உங்கள் செய்தி தயாராக உள்ளது 🙏', 'Thank you! Your message is ready to send 🙏')); f.reset(); }
      else toast(t('தொடர்பு எண் விரைவில் சேர்க்கப்படும் — Facebook-ல் செய்தி அனுப்புங்கள்', 'Contact number coming soon — please message us on Facebook'));
    });
  });

  setLang(lang);
})();
