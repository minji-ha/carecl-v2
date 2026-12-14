/* careCL AI 맞춤 상담 — 디자인 확인용 동작 (2026-12-14)
   실제 질문 · 답변 · 로그인 · 남은 횟수는 개발 화면(React) 로직을 그대로 쓰면 된다. 이 파일은 시안용.
   상태 바로 열기: consult-chat.html?state=start|none|chat|thinking|agent|blocked|limit|error */
(function () {
  var root = document.querySelector('.cs-page--chat');
  if (!root) return;
  function $(s, r) { return (r || root).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || root).querySelectorAll(s)); }
  var start = $('.cs-start'), starters = $('.cs-suggest--start'), turns = $('.cs-turns'), thread = $('.cs-thread');
  var form = $('.cs-input'), ta = $('textarea', form), send = $('button', form), err = $('.cs-error'), quota = $('.cs-quota'), neu = $('.cs-new');
  var panelImg = $('.cs-panel__img'), panelName = $('[data-panel-name]'), chip = $('.cs-device-chip'), emptyImg = panelImg.getAttribute('src');
  var left = 10, busy = false, timers = [];
  var qs = $$('.cs-suggest-chip', starters).map(function (b) { return b.textContent; });

  function tpl(sel) { return $(sel).content.cloneNode(true); }
  function down() { thread.scrollTo({ top: thread.scrollHeight, behavior: 'smooth' }); }
  function sync() {
    send.disabled = busy || ta.disabled || !ta.value.trim();
    ta.style.height = ''; ta.style.height = Math.min(140, Math.max(46, ta.scrollHeight)) + 'px';
  }
  function setQuota(n) {
    left = n;
    var out = n <= 0;
    quota.textContent = root.dataset.quota.replace('{n}', n);
    quota.classList.toggle('cs-quota-out', out);
    ta.disabled = out; ta.placeholder = out ? root.dataset.phOut : root.dataset.ph;
    $$('.cs-suggest-chip').forEach(function (b) { b.disabled = out; });
    sync();
  }
  function device(code) {
    var hit = null;
    $$('.cs-device-btn').forEach(function (b) {
      var on = b.dataset.device === code;
      b.classList.toggle('cs-device-on', on); b.setAttribute('aria-pressed', on);
      if (on) hit = b;
    });
    panelImg.src = hit ? hit.dataset.photo : emptyImg;
    panelName.textContent = hit ? hit.dataset.short : panelName.dataset.empty;
    chip.hidden = !hit;
  }
  function view() {   // 대화가 시작되면 첫 화면(기기 선택 · 추천 질문)을 접는다
    var has = !!turns.children.length;
    start.hidden = has; turns.hidden = false; neu.hidden = !has; starters.hidden = has;
  }
  function clear() { timers.forEach(clearTimeout); timers = []; busy = false; turns.innerHTML = ''; err.hidden = true; ta.value = ''; }

  function submit(q) {
    q = q.trim();
    if (!q || busy || left <= 0) return;
    busy = true; err.hidden = true; ta.value = ''; sync();
    $$('.cs-suggest', turns).forEach(function (e) { e.remove(); });
    var t = document.createElement('div'); t.className = 'cs-turn is-new';
    var me = document.createElement('div'); me.className = 'cs-bubble cs-me'; me.textContent = q;
    t.appendChild(me); t.appendChild(tpl('template[data-thinking]')); turns.appendChild(t); view(); down();
    var words = root.dataset.think.split('|');
    [1, 2].forEach(function (i) { timers.push(setTimeout(function () { $('.cs-thinking-text', t).textContent = words[i]; }, i * 850)); });
    timers.push(setTimeout(function () {
      $('.cs-botrow', t).remove();
      var i = qs.indexOf(q);
      t.appendChild(tpl('template[data-answer="' + (i < 0 ? 'x' : i) + '"]'));
      var s = document.createElement('div'); s.className = 'cs-suggest';
      s.innerHTML = '<div class="cs-suggest-label"></div><div class="cs-suggest-list"></div>';
      s.firstChild.textContent = root.dataset.sug;
      qs.forEach(function (x) {
        if (x === q) return;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'cs-suggest-chip'; b.textContent = x; s.lastChild.appendChild(b);
      });
      t.appendChild(s); busy = false; setQuota(left - 1); down();
    }, 2600));
  }

  function state(name) {
    clear(); device(name === 'start' ? '' : name === 'none' ? 'none' : 'techfit');
    var tp = $('template[data-state="' + name + '"]');
    if (tp) turns.appendChild(tp.content.cloneNode(true));
    busy = name === 'thinking';
    if (name === 'error') { err.textContent = root.dataset.err; err.hidden = false; ta.value = qs[1]; }
    setQuota(name === 'limit' ? 0 : tp ? 8 : 10);
    view(); thread.scrollTop = tp ? thread.scrollHeight : 0;
    $$('.cs-states button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.go === name); });
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button, a');
    if (!b) return;
    if (b.matches('.cs-device-btn')) { device(b.dataset.device); if (turns.children.length) { view(); thread.scrollTop = thread.scrollHeight; } }
    else if (b.matches('.cs-suggest-chip')) submit(b.textContent);
    else if (b === chip) {   // 기기 다시 고르기 — 대화는 잠시 가리고 기기 선택만
      start.hidden = false; if (turns.children.length) turns.hidden = true;
      thread.scrollTop = 0; $('.cs-device-on').focus({ preventScroll: true });
    }
    else if (b === neu) { clear(); view(); sync(); ta.focus(); }
    else if (b.matches('[data-go]')) { state(b.dataset.go); history.replaceState(null, '', '?state=' + b.dataset.go); window.scrollTo(0, 0); }
    else if (b.matches('a[href="#"]')) e.preventDefault();
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); submit(ta.value); });
  ta.addEventListener('input', sync);
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(ta.value); } });

  var want = new URLSearchParams(location.search).get('state');
  state($('.cs-states [data-go="' + (/^[a-z]+$/.test(want || '') ? want : 'start') + '"]') ? (want || 'start') : 'start');
})();
