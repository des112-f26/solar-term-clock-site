// 节气钟 project site: hero dial, stars, section nav, scroll reveal, slide mode.
(function () {
  'use strict';

  // Same hour-to-term mapping as the app: hour 0 = 立冬, 立春 at 06:00, 立夏 at 12:00, 立秋 at 18:00.
  var TERMS = [
    ['立冬', 'Start of Winter', '#4F7A8A'], ['小雪', 'Minor Snow', '#7FA2BA'], ['大雪', 'Major Snow', '#94A9BC'],
    ['冬至', 'Winter Solstice', '#5A66A6'], ['小寒', 'Minor Cold', '#3F6F8F'], ['大寒', 'Major Cold', '#566996'],
    ['立春', 'Start of Spring', '#5E9A4C'], ['雨水', 'Rain Water', '#367F7A'], ['惊蛰', 'Awakening of Insects', '#C0922A'],
    ['春分', 'Spring Equinox', '#CF6F86'], ['清明', 'Pure Brightness', '#4F8F57'], ['谷雨', 'Grain Rain', '#6E9C45'],
    ['立夏', 'Start of Summer', '#DD7743'], ['小满', 'Grain Buds', '#C29C33'], ['芒种', 'Grain in Ear', '#9E8233'],
    ['夏至', 'Summer Solstice', '#D9472E'], ['小暑', 'Minor Heat', '#CC5D48'], ['大暑', 'Major Heat', '#D0553F'],
    ['立秋', 'Start of Autumn', '#C98F33'], ['处暑', 'End of Heat', '#A86A39'], ['白露', 'White Dew', '#7FA8A3'],
    ['秋分', 'Autumn Equinox', '#B4592B'], ['寒露', 'Cold Dew', '#7462A3'], ['霜降', 'Frost Descent', '#8E806C']
  ];
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function pt(r, deg) { var a = (deg - 90) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; }
  function wedge(r1, r2, a0, a1) {
    var p1 = pt(r2, a0), p2 = pt(r2, a1), p3 = pt(r1, a1), p4 = pt(r1, a0);
    return 'M' + p1 + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + p2 + 'L' + p3 + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + p4 + 'Z';
  }

  // ---- hero dial ----
  var dial = document.getElementById('dial');
  var hand, nowLabel = document.getElementById('dial-now'), wedges = [];
  if (dial) {
    el('circle', { r: 252, fill: 'none', stroke: 'rgba(232,200,119,.55)', 'stroke-width': 2 }, dial);
    el('circle', { r: 150, fill: 'rgba(251,239,200,.06)', stroke: 'rgba(251,239,200,.18)' }, dial);
    TERMS.forEach(function (t, i) {
      var a0 = i * 15 + 0.6, a1 = (i + 1) * 15 - 0.6;
      var g = el('g', {}, dial);
      var w = el('path', { d: wedge(156, 236, a0, a1), fill: t[2], opacity: 0.82 }, g);
      el('title', {}, g).textContent = String(i).padStart(2, '0') + ':00  ' + t[0] + ' ' + t[1];
      var p = pt(196, i * 15 + 7.5);
      var tx = el('text', { x: p[0], y: p[1] + 6, 'text-anchor': 'middle', fill: '#fff', 'font-size': 17, 'font-family': 'Noto Serif SC, serif', 'font-weight': 600 }, g);
      tx.textContent = t[0];
      wedges.push(w);
    });
    [0, 6, 12, 18].forEach(function (h) {
      var p = pt(124, h * 15);
      el('text', { x: p[0], y: p[1] + 5, 'text-anchor': 'middle', fill: 'rgba(251,239,200,.6)', 'font-size': 13, 'font-family': 'Inter, sans-serif', 'letter-spacing': 1 }, dial).textContent = String(h).padStart(2, '0');
    });
    hand = el('g', {}, dial);
    el('path', { d: 'M0 -142 L7 0 L0 18 L-7 0 Z', fill: '#FBEFC8' }, hand);
    el('circle', { r: 34, fill: '#F9EDB4', stroke: '#fff', 'stroke-width': 5 }, dial);
    var tick = function () {
      var d = new Date(), h = d.getHours(), m = d.getMinutes() + d.getSeconds() / 60;
      hand.setAttribute('transform', 'rotate(' + ((h + m / 60) * 15) + ')');
      wedges.forEach(function (w, i) { w.setAttribute('opacity', i === h ? 1 : 0.72); w.setAttribute('transform', i === h ? 'scale(1.035)' : ''); });
      var t = TERMS[h];
      nowLabel.innerHTML = 'Right now it’s the <b lang="zh">' + t[0] + '</b> hour: ' + t[1];
    };
    tick(); setInterval(tick, 30000);
  }

  // ---- stars ----
  var stars = document.getElementById('stars');
  if (stars) {
    stars.setAttribute('viewBox', '0 0 1000 1000'); stars.setAttribute('preserveAspectRatio', 'none');
    var seed = 7; var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (var i = 0; i < 70; i++) el('circle', { cx: rnd() * 1000, cy: rnd() * 640, r: rnd() * 1.6 + .4, fill: '#FBEFC8', opacity: (rnd() * .5 + .15).toFixed(2) }, stars);
  }

  // ---- section nav highlight + reveal ----
  var links = {};
  document.querySelectorAll('.bar nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var secs = [].slice.call(document.querySelectorAll('.sec'));
  var mark = function () {
    var mid = window.innerHeight / 2, cur = '';
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= mid) cur = s.id; });
    for (var k in links) links[k].classList.toggle('on', k === cur);
  };
  window.addEventListener('scroll', mark, { passive: true }); mark();
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(function (r) { ro.observe(r); });
  } else {
    document.querySelectorAll('.rv').forEach(function (r) { r.classList.add('in'); });
  }

  // ---- slide mode for the presentation video: P toggles, arrows / PgUp / PgDn move ----
  var slides = function () { return [document.getElementById('top')].concat([].slice.call(document.querySelectorAll('.sec'))); };
  function go(dir) {
    var list = slides(), y = window.scrollY + 80, idx = 0;
    list.forEach(function (s, i) { if (s.offsetTop <= y) idx = i; });
    var next = list[Math.max(0, Math.min(list.length - 1, idx + dir))];
    window.scrollTo({ top: next.offsetTop - (next.id === 'top' ? 0 : 56), behavior: 'smooth' });
  }
  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input, textarea, video')) return;
    if (e.key === 'p' || e.key === 'P') {
      document.body.classList.toggle('present');
      document.querySelectorAll('.rv').forEach(function (r) { r.classList.add('in'); });
    } else if (document.body.classList.contains('present')) {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
    }
  });
})();
