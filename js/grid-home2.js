/* GRID 메인 v2 — 화면에 들어오면 [data-v2-in]에 is-in */
(function () {
  var els = [].slice.call(document.querySelectorAll('[data-v2-in]'));
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

/* 22개 부위 — 1203: 스크롤하면 Upper → Mid → Lower 자동 변경 (PC는 사진을 고정해 두고 넘어가는 동안 바뀜). 탭을 눌러도 된다 */
(function () {
  var box = document.querySelector('[data-v2map]');
  if (!box) return;
  var track = box.querySelector('[data-zm-track]');
  var zm = box.querySelector('.v2zm');
  var tabs = [].slice.call(box.querySelectorAll('.v2zm__tab'));
  var dots = [].slice.call(box.querySelectorAll('.v2zm__dot'));
  var lists = [].slice.call(box.querySelectorAll('.v2zm__ol'));
  var cur = -1;
  function show(i) {
    if (i === cur) return;
    cur = i;
    var z = i < 0 ? '' : tabs[i].dataset.zone;
    tabs.forEach(function (t, k) { var on = k === (i < 0 ? 0 : i); t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
    dots.forEach(function (d) { d.classList.toggle('is-on', d.dataset.zone === z); });
    lists.forEach(function (l, k) { l.classList.toggle('is-on', k === (i < 0 ? 0 : i)); });
  }
  // 진행 막대 (구역 3칸)
  var prog = document.createElement('div');
  prog.className = 'v2zm__prog';
  prog.setAttribute('aria-hidden', 'true');
  var bars = tabs.map(function () { var i = document.createElement('i'); prog.appendChild(i); return i; });
  zm.appendChild(prog);

  var pc = window.matchMedia ? matchMedia('(min-width:1081px)') : { matches: true };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function layout() {
    if (!track) return;
    if (pc.matches) {
      var h = zm.offsetHeight;
      track.style.setProperty('--zmH', h + 'px');
      track.style.setProperty('--zmTop', Math.max(84, (innerHeight - h) / 2) + 'px');
    }
  }
  function progress() {
    var vh = innerHeight;
    if (pc.matches && track) {
      var r = track.getBoundingClientRect();
      var top = Math.max(84, (vh - zm.offsetHeight) / 2);
      var dist = r.height - zm.offsetHeight;
      return { p: (top - r.top) / dist, seen: r.top < vh * .7 };
    }
    var ir = zm.getBoundingClientRect();
    return { p: (vh * .78 - ir.top) / (vh * .62), seen: ir.top < vh * .78 };
  }
  var ticking = false;
  function update() {
    ticking = false;
    var o = progress();
    if (!o.seen) { show(-1); bars.forEach(function (b) { b.style.setProperty('--p', 0); }); return; }
    var n = tabs.length, p = Math.max(0, Math.min(.9999, o.p));
    bars.forEach(function (b, i) { b.style.setProperty('--p', Math.max(0, Math.min(1, p * n - i)).toFixed(3)); });
    show(Math.floor(p * n));
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      if (pc.matches && track && !still) {
        var r = track.getBoundingClientRect();
        var top = Math.max(84, (innerHeight - zm.offsetHeight) / 2);
        var dist = r.height - zm.offsetHeight;
        window.scrollTo({ top: scrollY + r.top - top + dist * (i + .5) / tabs.length, behavior: 'smooth' });
      } else { show(i); }
    });
  });
  layout(); update();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', function () { layout(); onScroll(); });
  if (pc.addEventListener) pc.addEventListener('change', function () { layout(); onScroll(); });
})();

/* 5초 스탬핑 영상 — 소리 켜기/끄기, 화면 밖에서는 멈춤 */
(function () {
  var v = document.querySelector('.v2stamp__video');
  if (!v) return;
  var b = document.querySelector('.v2stamp__snd');
  if (b) b.addEventListener('click', function () {
    v.muted = !v.muted;
    if (!v.muted) { v.play(); }
    b.setAttribute('aria-pressed', v.muted ? 'false' : 'true');
    var en = document.documentElement.lang === 'en';
    b.setAttribute('aria-label', v.muted ? (en ? 'Turn sound on' : '소리 켜기') : (en ? 'Turn sound off' : '소리 끄기'));
  });
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; }
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { if (v.autoplay) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } } else { v.pause(); } });
  }, { threshold: .25 }).observe(v);
})();

/* 6 Aging Types — 예전 5 STEPS 효과: PC는 섹션이 화면에 붙어 있는 동안 카드가 서로 다른 시점·높이에서 내려와 한 줄로,
   1080 이하는 화면에 들어올 때 하나씩 내려앉는다 */
(function () {
  var sec = document.querySelector('[data-v2drop]');
  if (!sec || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cards = [].slice.call(sec.querySelectorAll('[data-v2drop-card]'));
  var note = sec.querySelector('.v2types__note');
  var pc = matchMedia('(min-width: 1081px)');
  var LAND = [0, .1, .2, .05, .15, .08];
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  sec.classList.add('is-drop');
  function frame() {
    if (!pc.matches) return;
    var r = sec.getBoundingClientRect();
    var q = clamp(-r.top / Math.max(1, r.height - innerHeight));
    cards.forEach(function (c, i) {
      c.style.setProperty('--p', ease(clamp((q - LAND[i]) / .5)).toFixed(4));
      c.style.setProperty('--t', clamp((q - .7 - i * .03) / .12).toFixed(3));
    });
    if (note) note.style.setProperty('--nt', clamp((q - .88) / .1).toFixed(3));
  }
  var tick = false;
  function req() { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; frame(); }); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  frame();
  // 1080 이하
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting && !pc.matches) { e.target.style.setProperty('--p', 1); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' }) : null;
  function arm() {
    if (pc.matches) { req(); return; }
    if (note) note.style.setProperty('--nt', 1);
    cards.forEach(function (c) {
      c.style.setProperty('--t', 1);
      if (io) { c.style.setProperty('--p', 0); io.observe(c); } else c.style.setProperty('--p', 1);
    });
  }
  arm();
  if (pc.addEventListener) pc.addEventListener('change', arm);
})();
