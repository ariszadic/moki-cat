/* $MOKICAT — site behaviour. Edit config.js (not this file) to change links / CA. */
(function () {
  'use strict';
  var C = Object.assign({ ticker: '$MOKICAT', launchDate: '2027-02-20T00:00:00Z', x: '', telegram: '', contractAddress: '', buyUrl: '', chartUrl: '', explorerUrl: '' }, window.MOKI_CONFIG || {});
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- toast ---------- */
  var toast = $('#toast'), toastText = $('#toastText'), toastTimer;
  function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-show'); }, 2600);
  }

  /* ---------- link helpers ---------- */
  function clean(v) { return (v || '').trim(); }
  function buildUrl(kind, v) {
    v = clean(v);
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    v = v.replace(/^@/, '').replace(/^(www\.)?(x\.com|twitter\.com|t\.me)\//i, '');
    return (kind === 'x' ? 'https://x.com/' : 'https://t.me/') + v;
  }
  var urls = { x: buildUrl('x', C.x), telegram: buildUrl('telegram', C.telegram) };
  var names = { x: 'X', telegram: 'Telegram' };

  $$('[data-social]').forEach(function (a) {
    var k = a.getAttribute('data-social'), url = urls[k];
    if (url) {
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    } else {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        showToast(names[k] + ' — Coming Soon. Stay Ready.');
      });
    }
  });
  ['chartUrl', 'explorerUrl'].forEach(function (k) {
    var u = clean(C[k]);
    $$('[data-link="' + k + '"]').forEach(function (a) {
      if (/^https?:\/\//i.test(u)) { a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.hidden = false; }
    });
  });

  /* ---------- CTA (Stay Ready -> Buy $MOKICAT) ---------- */
  var buyUrl = clean(C.buyUrl);
  var cta = $('#ctaNav');
  if (/^https?:\/\//i.test(buyUrl)) {
    cta.href = buyUrl; cta.target = '_blank'; cta.rel = 'noopener noreferrer';
    $('[data-cta-label]', cta).textContent = 'Buy ' + C.ticker;
  }

  /* ---------- CA ---------- */
  var ca = clean(C.contractAddress), caBar = $('#caBar'), caValue = $('#caValue'), caCopy = $('#caCopy');
  if (ca) { caValue.textContent = ca; caValue.title = ca; caBar.classList.add('is-set'); }
  caCopy.addEventListener('click', function () {
    if (!ca) { showToast('CA drops at launch — Feb 20, 2027. Stay Ready.'); return; }
    var done = function () {
      showToast('Contract address copied');
      caCopy.classList.add('is-done');
      $('span', caCopy).textContent = 'Copied';
      setTimeout(function () { caCopy.classList.remove('is-done'); $('span', caCopy).textContent = 'Copy'; }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(ca).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var t = document.createElement('textarea'); t.value = ca; t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) { showToast('Copy failed — select the address manually'); }
      document.body.removeChild(t);
    }
  });

  /* ---------- countdown ---------- */
  var target = new Date(C.launchDate).getTime();
  var el = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function tick() {
    var diff = target - Date.now();
    if (isNaN(diff)) return;
    if (diff <= 0) {
      el.d.textContent = el.h.textContent = el.m.textContent = el.s.textContent = '00';
      $('#statusText').textContent = 'LIVE NOW • FAIR LAUNCH';
      return false;
    }
    var s = Math.floor(diff / 1000);
    el.d.textContent = pad(Math.floor(s / 86400));
    el.h.textContent = pad(Math.floor(s % 86400 / 3600));
    el.m.textContent = pad(Math.floor(s % 3600 / 60));
    el.s.textContent = pad(s % 60);
    return true;
  }
  if (tick() !== false) { var cdTimer = setInterval(function () { if (tick() === false) clearInterval(cdTimer); }, 1000); }

  /* ---------- nav ---------- */
  var nav = $('#nav'), links = $('#navLinks'), burger = $('#burger');
  var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 8); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }); });
  // "Stay Ready" CTA with no buy link: scroll to community (default anchor behaviour)

  /* ---------- reveal ---------- */
  var revealEls = $$('.reveal, #ring');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (n) { io.observe(n); });
  } else { revealEls.forEach(function (n) { n.classList.add('is-in'); }); }

  /* ---------- teaser player ---------- */
  var tv = $('#teaserVideo'), tPlay = $('#teaserPlay'), tSound = $('#teaserSound');
  var setIcon = function (btn, id) { $('use', btn).setAttribute('href', '#' + id); };
  tv.muted = true;
  var p = tv.play(); if (p && p.catch) p.catch(function () { setIcon(tPlay, 'i-play'); tPlay.setAttribute('aria-label', 'Play video'); });
  tPlay.addEventListener('click', function () {
    if (tv.paused) { tv.play(); } else { tv.pause(); }
  });
  tv.addEventListener('play', function () { setIcon(tPlay, 'i-pause'); tPlay.setAttribute('aria-label', 'Pause video'); });
  tv.addEventListener('pause', function () { setIcon(tPlay, 'i-play'); tPlay.setAttribute('aria-label', 'Play video'); });
  tSound.addEventListener('click', function () {
    tv.muted = !tv.muted;
    if (!tv.muted) { muteVault(); if (tv.paused) tv.play(); }
    syncTeaserSound();
  });
  function syncTeaserSound() {
    setIcon(tSound, tv.muted ? 'i-sound-off' : 'i-sound-on');
    $('span', tSound).textContent = tv.muted ? 'Sound off' : 'Sound on';
    tSound.classList.toggle('is-on', !tv.muted);
    tSound.setAttribute('aria-label', tv.muted ? 'Unmute video' : 'Mute video');
  }

  /* ---------- meme vault ---------- */
  var vids = $$('.vault-video');
  function syncBtn(v) {
    var b = $('.js-sound', v.closest('.clip'));
    b.setAttribute('aria-pressed', String(!v.muted));
    $('span', b).textContent = v.muted ? 'Sound Off' : 'Sound On';
    setIcon(b, v.muted ? 'i-sound-off' : 'i-sound-on');
  }
  function muteVault(except) { vids.forEach(function (v) { if (v !== except) { v.muted = true; syncBtn(v); } }); }
  vids.forEach(function (v) {
    var btn = $('.js-sound', v.closest('.clip'));
    btn.addEventListener('click', function () {
      v.muted = !v.muted;
      if (!v.muted) { muteVault(v); tv.muted = true; syncTeaserSound(); if (v.paused) v.play().catch(function () {}); }
      syncBtn(v);
    });
    // click / tap on the video toggles play
    v.addEventListener('click', function () { if (v.paused) v.play().catch(function () {}); else v.pause(); });
    v.style.cursor = 'pointer';
  });
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { v.play().catch(function () {}); }
        else { v.pause(); if (!v.muted) { v.muted = true; syncBtn(v); } }
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) { vio.observe(v); });
  } else {
    vids.forEach(function (v) { v.addEventListener('mouseenter', function () { v.play().catch(function () {}); }); });
  }
  // pause the teaser when it scrolls off-screen to save battery
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (e.isIntersecting) { if (tv.dataset.userPaused !== '1') tv.play().catch(function () {}); }
        else { tv.pause(); if (!tv.muted) { tv.muted = true; syncTeaserSound(); } }
      });
    }, { threshold: 0.05 }).observe($('#teaserPlayer'));
  }
  tPlay.addEventListener('click', function () { tv.dataset.userPaused = tv.paused ? '1' : '0'; });
})();
