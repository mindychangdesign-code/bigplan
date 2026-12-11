// 下滑後導覽列懸浮：捲離頂端時加上半透明底與陰影
(function () {
  var bar = document.querySelector('[data-topbar]');
  if (!bar) return;
  function update() { bar.classList.toggle('is-stuck', window.scrollY > 8); }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// 首頁展品輪播：滑到展區才從第一件開始，每 3 秒換一幅，滑過或聚焦時暫停
(function () {
  var section = document.getElementById('works');
  if (!section) return;

  var track = section.querySelector('.track');
  var pieces = Array.prototype.slice.call(section.querySelectorAll('.exhibit'));
  var dots = Array.prototype.slice.call(section.querySelectorAll('.dot'));
  var counter = section.querySelector('[data-counter]');
  var N = pieces.length;
  var INTERVAL = 3000;
  var i = 0;
  var inView = false;
  var paused = false;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(k) {
    i = (k + N) % N;
    track.style.setProperty('--i', i);
    pieces.forEach(function (el, n) {
      var active = n === i;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-hidden', active ? 'false' : 'true');
      el.querySelectorAll('a').forEach(function (a) { a.tabIndex = active ? 0 : -1; });
    });
    dots.forEach(function (d, n) {
      d.classList.toggle('is-active', n === i);
      d.setAttribute('aria-current', n === i ? 'true' : 'false');
    });
    if (counter) counter.textContent = '0' + (i + 1);
  }

  section.querySelector('[data-prev]').addEventListener('click', function () { show(i - 1); schedule(); });
  section.querySelector('[data-next]').addEventListener('click', function () { show(i + 1); schedule(); });
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); schedule(); }); });

  section.addEventListener('mouseenter', function () { paused = true; });
  section.addEventListener('mouseleave', function () { paused = false; });
  section.addEventListener('focusin', function () { paused = true; });
  section.addEventListener('focusout', function (e) {
    if (!section.contains(e.relatedTarget)) paused = false;
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      if (e.isIntersecting && !inView) { inView = true; show(0); schedule(); }
      else if (!e.isIntersecting && inView) { inView = false; }
    }, { threshold: 0.35 }).observe(section);
  } else {
    inView = true;
  }

  var timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (inView && !paused && !reduceMotion) show(i + 1);
      schedule();
    }, INTERVAL);
  }
  schedule();

  show(0);
})();
