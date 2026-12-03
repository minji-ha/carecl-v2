/* careCL 게시판 — 갤러리 상세 사진 뷰어 (2026-12-04)
   [data-bd-viewer] 안: 큰 사진 .bd-viewer__main > img, 썸네일 .bd-viewer__thumbs button[data-src]
   좌우 버튼 · 썸네일 클릭 · 키보드 ← → · 손가락으로 밀기 */
(function () {
  document.querySelectorAll('[data-bd-viewer]').forEach(function (v) {
    var main = v.querySelector('.bd-viewer__main > img');
    var num = v.querySelector('.bd-viewer__num b');
    var thumbs = Array.prototype.slice.call(v.querySelectorAll('.bd-viewer__thumbs button'));
    if (!main || !thumbs.length) return;
    var cur = 0;

    function go(i) {
      i = (i + thumbs.length) % thumbs.length;
      if (i === cur) return;
      cur = i;
      thumbs.forEach(function (b, k) {
        b.classList.toggle('is-on', k === i);
        if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      thumbs[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      if (num) num.textContent = i + 1;
      main.classList.add('is-swap');
      setTimeout(function () {
        main.onload = function () { main.classList.remove('is-swap'); };
        main.src = thumbs[i].getAttribute('data-src');
        if (main.complete) main.classList.remove('is-swap');
      }, 180);
    }

    thumbs.forEach(function (b, k) { b.addEventListener('click', function () { go(k); }); });
    var p = v.querySelector('.bd-viewer__btn--prev'), n = v.querySelector('.bd-viewer__btn--next');
    if (p) p.addEventListener('click', function () { go(cur - 1); });
    if (n) n.addEventListener('click', function () { go(cur + 1); });
    document.addEventListener('keydown', function (e) {
      if (/input|select|textarea/i.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') go(cur - 1);
      if (e.key === 'ArrowRight') go(cur + 1);
    });
    var x0 = null, box = main.parentNode;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
    });
  });
})();
