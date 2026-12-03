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
