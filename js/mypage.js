/* 마이페이지 퍼블리싱 확인용 (mypage.html · mypage-inquiry.html) — 운영에서는 개발 코드(React)가 같은 일을 한다.
   상태 버튼 · 문의 펼치기 · 작성 폼 열고 닫기 · 글자 수 */
(function () {
  var out = document.querySelector('[data-mp-out]');
  if (!out) return;
  var nav = document.querySelector('.mp-states');

  function state(name) {
    var tp = document.querySelector('template[data-state="' + name + '"]');
    if (!tp) return;
    out.innerHTML = '';
    out.appendChild(tp.content.cloneNode(true));
    nav.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.go === name); });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button, a');
    if (!b) return;
    if (b.matches('[data-go]')) { state(b.dataset.go); history.replaceState(null, '', '?state=' + b.dataset.go); return; }
    if (b.matches('.mp-inq__head')) {
      var it = b.parentNode, open = !it.classList.contains('is-open');
      var body = it.querySelector('.mp-inq__body');
      if (open && !body) {   // 예시 화면엔 펼친 본문이 하나뿐이라, 닫힌 줄은 같은 상태의 펼친 본문 모양만 빌려 온다
        body = document.createElement('div'); body.className = 'mp-inq__body';
        body.innerHTML = '<p class="mp-inq__text">디자인 확인용 예시 내용입니다.</p><p class="mp-inq__waiting">문의가 접수되었습니다. 답변이 등록되면 이 자리에 보입니다.</p>';
        it.appendChild(body);
      }
      if (body) body.hidden = !open;
      it.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
      return;
    }
    if (b.matches('.mp-link-btn')) { state('write'); return; }
    if (b.matches('.mp-state--act button') && /문의/.test(b.textContent)) { state('first'); return; }
    if (b.matches('.mp-inq-form .mp-btn--ghost')) { state(document.querySelector('template[data-state="list"]') ? 'list' : 'empty'); return; }
    if (b.matches('a[href="#"]') || b.matches('.mp-inq-form [type=submit]')) e.preventDefault();
  });

  document.addEventListener('input', function (e) {
    var f = e.target.closest('.mp-inq-form');
    if (!f) return;
    var ta = f.querySelector('textarea'), t = f.querySelector('input');
    f.querySelector('.mp-inq-form__count').textContent = ta.value.length + ' / 2000자';
    f.querySelector('[type=submit]').disabled = !t.value.trim();
  });

  var want = new URLSearchParams(location.search).get('state');
  state(want && document.querySelector('template[data-state="' + want + '"]') ? want : document.querySelector('template[data-state]').dataset.state);
})();
