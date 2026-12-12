(() => {
  // the study window (P) follows the deck over this channel; title is unique per lecture
  let bc = null; try { bc = new BroadcastChannel('deck-' + document.title); } catch (e) {}
  const deck = document.getElementById('deck');
  const slides = [...deck.querySelectorAll('.slide')];
  const hud = { sec: document.querySelector('#hud .sec'), num: document.querySelector('#hud .num'), dots: document.querySelector('#hud .dots') };
  const bar = document.getElementById('bar');
  const ov = document.getElementById('overview');

  // ----- build step groups per slide -----
  const groups = slides.map(s => {
    const els = [...s.querySelectorAll('.step, .trigger, .codestep')].filter(e => !e.closest('.study'));
    const g = [];
    els.forEach(e => { if (e.hasAttribute('data-with') && g.length) g[g.length - 1].push(e); else g.push([e]); });
    return g;
  });
  // sections
  let curSec = '';
  const sections = slides.map(s => (curSec = s.dataset.section ?? curSec));

  // typing lengths
  document.querySelectorAll('.typing').forEach(t => { t.style.setProperty('--n', t.textContent.length); if (!t.style.getPropertyValue('--t')) t.style.setProperty('--t', Math.max(.6, t.textContent.length * .045) + 's'); });

  // svg draw lengths
  document.querySelectorAll('.draw path,.draw line,.draw polyline,path.draw,line.draw,.autodraw path,path.autodraw').forEach(p => {
    try { const L = Math.ceil(p.getTotalLength()) + 2; p.style.setProperty('--len', L); } catch (e) {}
  });

  let i = 0, k = 0;
  const parseHash = () => { const m = location.hash.match(/#\/?(\d+)(?:\.(\d+))?/); if (m) { i = Math.min(slides.length - 1, Math.max(0, +m[1] - 1)); k = Math.min(groups[i].length, +(m[2] || 0)); } };
  parseHash();

  function smil(root, filter) {
    root.querySelectorAll('animate,animateMotion,animateTransform,set').forEach(a => {
      if (filter(a)) { try { a.beginElement(); } catch (e) {} }
    });
  }
  function ranges(spec) {
    const out = new Set();
    String(spec).split(',').forEach(p => { const [a, b] = p.split('-').map(Number); for (let x = a; x <= (b || a); x++) out.add(x); });
    return out;
  }

  let prevI = -1, prevK = -1;
  function render(forward) {
    slides.forEach((s, x) => { s.classList.toggle('active', x === i); s.classList.toggle('past', x < i); });
    const s = slides[i];
    groups[i].forEach((g, x) => g.forEach(e => e.classList.toggle('shown', x < k)));
    // data-hide triggers: hide target element(s) once the trigger is shown
    s.querySelectorAll('[data-hide]').forEach(t => {
      s.querySelectorAll(t.dataset.hide).forEach(el => el.classList.toggle('gone', t.classList.contains('shown')));
    });
    // code highlights
    s.querySelectorAll('pre.code[id]').forEach(pre => {
      const steps = [...s.querySelectorAll(`.codestep[data-for="${pre.id}"]`)].filter(c => c.classList.contains('shown'));
      const last = steps[steps.length - 1];
      const lines = [...pre.querySelectorAll('.ln')];
      if (!last || last.dataset.lines === 'all') { lines.forEach(l => l.classList.remove('hl', 'dim')); return; }
      const set = ranges(last.dataset.lines);
      lines.forEach((l, n) => { const on = set.has(n + 1); l.classList.toggle('hl', on); l.classList.toggle('dim', !on); });
      // a scrolling block brings the highlighted lines into view
      const first = lines.find(l => l.classList.contains('hl'));
      if (first && pre.scrollHeight > pre.clientHeight) pre.scrollTo({ top: Math.max(first.offsetTop - 40, 0), behavior: 'smooth' });
    });
    // animations
    if (i !== prevI) {
      smil(s, a => a.hasAttribute('data-auto'));
    }
    if (i === prevI && k > prevK) {
      for (let x = prevK; x < k; x++) groups[i][x].forEach(e => smil(e, a => !a.hasAttribute('data-auto')));
    } else if (i !== prevI && k > 0) {
      for (let x = 0; x < k; x++) groups[i][x].forEach(e => smil(e, a => !a.hasAttribute('data-auto')));
    }
    if (i === prevI && k > prevK) groups[i][k - 1].forEach(e => e.classList.contains('codestep') || reveal(e));
    prevI = i; prevK = k;
    // hud
    hud.sec.textContent = sections[i] || '';
    hud.num.textContent = `${i + 1} / ${slides.length}`;
    const n = groups[i].length;
    hud.dots.innerHTML = n ? Array.from({ length: n }, (_, x) => x < k ? '<b>●</b>' : '○').join('') : '';
    bar.style.width = ((i + (n ? k / n : 1)) / slides.length * 100) + '%';
    history.replaceState(null, '', `#/${i + 1}${k ? '.' + k : ''}`);
    try { bc && bc.postMessage({ t: 'state', i, k }); } catch (e) {}
    [...ov.children].forEach((b, x) => b.classList.toggle('cur', x === i));
  }

  // a step shown inside a scrolling block (long card, question list) scrolls that block so the step is visible
  function reveal(e) {
    const s = slides[i], z = deck.getBoundingClientRect().width / 1600 || 1;
    for (let c = e.parentElement; c && c !== s; c = c.parentElement) {
      if (!/(auto|scroll)/.test(getComputedStyle(c).overflowY) || c.scrollHeight <= c.clientHeight + 2) continue;
      const r = e.getBoundingClientRect(), cr = c.getBoundingClientRect();
      const dy = r.height > cr.height ? r.top - cr.top : r.bottom > cr.bottom ? r.bottom - cr.bottom : r.top < cr.top ? r.top - cr.top : 0;
      if (dy) c.scrollBy({ top: dy / z + Math.sign(dy) * 16, behavior: 'smooth' });
      return;
    }
  }
  function next() { if (k < groups[i].length) k++; else if (i < slides.length - 1) { i++; k = 0; } render(true); }
  function prev() { if (k > 0) { k--; prevK = k; } else if (i > 0) { i--; k = groups[i].length; } render(false); }
  function go(x, all) { i = Math.max(0, Math.min(slides.length - 1, x)); k = all ? groups[i].length : 0; render(true); }

  // overview
  slides.forEach((s, x) => {
    const b = document.createElement('button');
    const t = s.querySelector('h1,h2,h3')?.textContent.trim() || s.dataset.title || 'სლაიდი';
    b.innerHTML = `<small>${x + 1} · ${sections[x] || ''}</small>${t}`;
    b.onclick = e => { e.stopPropagation(); ov.classList.remove('open'); go(x); };
    ov.appendChild(b);
  });

  if (bc) bc.onmessage = ({ data }) => {
    if (data.t === 'hello') bc.postMessage({ t: 'state', i, k });
    if (data.t === 'go') go(data.n);
  };
  const openStudy = () => {
    const w = Math.min(1440, Math.max(1100, Math.round(screen.availWidth * .7))), h = screen.availHeight;
    window.open('study.html?live#s-' + (i + 1), 'study-' + document.title, `width=${w},height=${h}`);
  };

  // break timer: click / S — start · pause, double click — reset; at zero: "⏰ დროა!" + a short beep
  function breakTimer(el) {
    const total = (+el.dataset.min || 10) * 60000, t = el.querySelector('.t'), small = el.querySelector('small');
    let left = total, end = 0, tick = 0;
    const fmt = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    const show = () => { t.textContent = left > 0 ? fmt(left) : '⏰ დროა!'; el.style.setProperty('--left', Math.max(0, left / total)); };
    const beep = () => { try { const a = new AudioContext(); [0, .35, .7].forEach(d => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.2, a.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d + .3); o.connect(g).connect(a.destination); o.start(a.currentTime + d); o.stop(a.currentTime + d + .3); }); } catch (e) {} };
    const stop = () => { clearInterval(tick); tick = 0; };
    const run = () => { end = performance.now() + left; el.classList.add('run'); el.classList.remove('paused'); small.textContent = 'მიდის · დააჭირე — პაუზა';
      tick = setInterval(() => { left = Math.max(0, end - performance.now()); show(); if (!left) { stop(); el.classList.remove('run'); el.classList.add('done'); small.textContent = 'ორჯერ დააჭირე — თავიდან'; beep(); } }, 250); };
    el.toggle = () => { if (!left) return; if (tick) { stop(); left = Math.max(0, end - performance.now()); el.classList.add('paused'); small.textContent = 'პაუზა · დააჭირე — გაგრძელება'; show(); } else run(); };
    el.reset = () => { stop(); left = total; el.classList.remove('run', 'paused', 'done'); small.textContent = 'დააჭირე ან S — ტაიმერი დაიწყება'; show(); };
    el.addEventListener('click', e => { e.stopPropagation(); el.toggle(); });
    el.addEventListener('dblclick', e => { e.stopPropagation(); el.reset(); });
    el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') e.stopPropagation(); });
    show();
  }
  document.querySelectorAll('.break-timer').forEach(breakTimer);

  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key, code = e.code;
    if (key === 'ArrowRight') { e.preventDefault(); e.shiftKey ? go(i + 1) : next(); }
    else if (key === 'ArrowLeft') { e.preventDefault(); e.shiftKey ? go(i - 1) : prev(); }
    else if ([' ', 'Enter', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Backspace'].includes(key)) { e.preventDefault(); }
    else if (key === 'Home') go(0);
    else if (key === 'End') go(slides.length - 1, true);
    else if (code === 'KeyO' || key === 'Escape') ov.classList.toggle('open', key === 'Escape' ? false : !ov.classList.contains('open'));
    else if (code === 'KeyF') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); }
    else if (code === 'KeyS' && slides[i].querySelector('.break-timer')) { slides[i].querySelector('.break-timer').toggle(); }
    else if (code === 'KeyA') { k = groups[i].length; render(true); }
    else if (code === 'KeyT' && window.toggleTheme) toggleTheme();
    else if (code === 'KeyP' && document.body.dataset.study) { e.preventDefault(); openStudy(); }
  });
  addEventListener('hashchange', () => { const oi = i, ok = k; parseHash(); if (oi !== i || ok !== k) render(true); });

  function fit() {
    // 16:9 on wide screens; grow canvas height up to 16:10 so MacBook-style screens have no bars
    const H = Math.max(900, Math.min(1000, Math.round(1600 * innerHeight / innerWidth)));
    deck.style.setProperty('--h', H + 'px');
    deck.style.setProperty('--s', Math.min(innerWidth / 1600, innerHeight / H));
  }
  setTimeout(() => document.getElementById('help')?.classList.add('hide'), 6000);
  addEventListener('resize', fit); fit();
  render(true);
})();
