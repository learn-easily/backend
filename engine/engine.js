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

// ---------- ინტერაქტიული სლაიდები (ix-*): ლექტორი აჭერს, კლასი კარნახობს ----------
// .ix-score[data-teams="A,B"]      ქულების დაფა — ყველა დაფა ერთ ლექციაში ერთ ქულებს აჩვენებს (sessionStorage)
// .ix-quiz[data-options]  > .ix-q[data-a][data-options?] (კითხვა) > .why          რაუნდები, პასუხის ღილაკები
// .ix-order > .ix-item[data-n][data-hint?]                                     სწორი რიგის აწყობა
// .ix-sort[data-cols="A,B"] > .ix-item[data-c="0|1"][data-why?]                  დახარისხება ორ სვეტში
// .ix-rest[data-parts] > .ix-q[data-a="DELETE /api/x/{id}"] > .why              REST მისამართის აწყობა
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const stop = el => ['click', 'keydown', 'dblclick'].forEach(t => el.addEventListener(t, e => { if (t !== 'keydown' || e.key === ' ' || e.key === 'Enter') e.stopPropagation(); }));
  const flash = (b, cls) => { b.classList.remove(cls); void b.offsetWidth; b.classList.add(cls); };

  // ქულები
  const KEY = 'ix-score:' + location.pathname;
  const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const boards = [...document.querySelectorAll('.ix-score')];
  const drawScores = () => {
    const s = load(), max = Math.max(0, ...Object.values(s));
    boards.forEach(el => {
      el.innerHTML = '🏆 ' + el.dataset.teams.split(',').map(t => t.trim()).map(t =>
        `<span class="tm${max && s[t] === max ? ' lead' : ''}"><b>${esc(t)}</b><span class="pt">${s[t] || 0}</span><button class="ix-btn" data-t="${esc(t)}" data-d="1">+1</button><button class="ix-btn ghost" data-t="${esc(t)}" data-d="-1">−</button></span>`).join('');
    });
  };
  boards.forEach(el => {
    stop(el);
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-t]'); if (!b) return;
      const s = load(); s[b.dataset.t] = Math.max(0, (s[b.dataset.t] || 0) + +b.dataset.d);
      try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (err) {}
      drawScores();
    });
  });
  drawScores();

  // რაუნდები (ix-quiz და ix-rest)
  function rounds(el, renderBody) {
    const qs = [...el.querySelectorAll(':scope > .ix-q')];
    const card = document.createElement('div'); card.className = 'ix-card';
    const body = document.createElement('div'), msg = document.createElement('div'), foot = document.createElement('div');
    msg.className = 'ix-msg'; foot.className = 'ix-foot';
    foot.innerHTML = '<span class="ix-count"></span><span class="ix-row"><button class="ix-btn ghost" data-nav="-1">← წინა</button><button class="ix-btn" data-nav="1">შემდეგი →</button></span>';
    card.append(body, msg); el.append(card, foot); stop(el);
    let i = 0;
    const show = () => {
      const q = qs[i]; msg.className = 'ix-msg'; msg.innerHTML = '';
      foot.querySelector('.ix-count').textContent = `${i + 1} / ${qs.length}`;
      renderBody(body, q, (ok, extra) => {
        const why = q.querySelector('.why');
        msg.className = 'ix-msg ' + (ok ? 'ok' : 'bad');
        msg.innerHTML = ok ? '✅ ' + (why ? why.innerHTML : 'სწორია!') : '❌ ' + (extra || 'არა — სცადეთ კიდევ');
      });
    };
    foot.addEventListener('click', e => { const b = e.target.closest('[data-nav]'); if (!b) return; i = Math.max(0, Math.min(qs.length - 1, i + +b.dataset.nav)); show(); });
    show();
  }
  document.querySelectorAll('.ix-quiz').forEach(el => rounds(el, (body, q, say) => {
    const opts = (q.dataset.options || el.dataset.options).split('|');
    body.innerHTML = `<div class="q">${q.querySelector('.q')?.innerHTML || ''}</div><div class="ix-row" style="margin-top:16px">${opts.map(o => `<button class="ix-btn mono" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    body.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      const ok = b.dataset.o === q.dataset.a;
      flash(b, ok ? 'ok' : 'bad'); say(ok, q.dataset.hint);
    });
  }));
  document.querySelectorAll('.ix-rest').forEach(el => rounds(el, (body, q, say) => {
    const methods = (el.dataset.methods || 'GET|POST|PUT|PATCH|DELETE').split('|'), parts = el.dataset.parts.split('|');
    let m = '', path = [];
    body.innerHTML = `<div class="q">${q.querySelector('.q').innerHTML}</div>
      <div class="built"><span class="m">—</span><span class="p"></span></div>
      <div class="ix-row">${methods.map(x => `<button class="ix-btn mono" data-m="${x}">${x}</button>`).join('')}</div>
      <div class="ix-row" style="margin-top:10px">${parts.map(x => `<button class="ix-btn mono" data-p="${esc(x)}">${esc(x)}</button>`).join('')}
        <button class="ix-btn ghost" data-undo>⌫</button><button class="ix-btn" data-check style="margin-left:auto">შემოწმება ✓</button></div>`;
    const draw = () => { body.querySelector('.m').textContent = m || '—'; body.querySelector('.p').textContent = path.join(''); body.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); };
    body.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.m) m = b.dataset.m;
      else if (b.dataset.p) path.push(b.dataset.p);
      else if ('undo' in b.dataset) path.pop();
      else if ('check' in b.dataset) {
        const ok = `${m} ${path.join('')}` === q.dataset.a;
        flash(b, ok ? 'ok' : 'bad');
        say(ok, !m ? 'ჯერ მეთოდი აირჩიეთ' : `ჯერ არა — ${m !== q.dataset.a.split(' ')[0] ? 'მეთოდს' : 'მისამართს'} გადახედეთ`);
      }
      draw();
    };
    draw();
  }));

  // რიგის აწყობა
  document.querySelectorAll('.ix-order').forEach(el => {
    const items = [...el.querySelectorAll('.ix-item')], total = items.length;
    const line = document.createElement('div'), pool = document.createElement('div'), msg = document.createElement('div'), foot = document.createElement('div');
    line.className = 'line'; pool.className = 'pool'; msg.className = 'ix-msg'; foot.className = 'ix-foot';
    foot.innerHTML = '<span class="ix-count"></span><button class="ix-btn ghost" data-reset>↺ თავიდან</button>';
    items.forEach(it => { it.classList.add('ix-btn'); pool.append(it); });
    el.append(line, pool, msg, foot); stop(el);
    let next = 1;
    const count = () => foot.querySelector('.ix-count').textContent = `${next - 1} / ${total}`;
    pool.addEventListener('click', e => {
      const it = e.target.closest('.ix-item'); if (!it) return;
      if (+it.dataset.n === next) {
        if (next > 1) line.insertAdjacentHTML('beforeend', '<span class="ar">→</span>');
        it.classList.add('ok'); line.append(it); next++;
        msg.className = 'ix-msg ok'; msg.innerHTML = next > total ? '✅ სრული გზა აწყობილია!' : (it.dataset.why ? '✅ ' + it.dataset.why : '✅');
      } else { flash(it, 'bad'); msg.className = 'ix-msg bad'; msg.innerHTML = '❌ ' + (it.dataset.hint || 'ჯერ ადრეა — რა ხდება მანამდე?'); }
      count();
    });
    foot.addEventListener('click', e => { if (!e.target.closest('[data-reset]')) return;
      items.sort(() => Math.random() - .5).forEach(it => { it.classList.remove('ok', 'bad'); pool.append(it); }); line.innerHTML = ''; next = 1; msg.innerHTML = ''; count(); });
    count();
  });

  // დახარისხება
  document.querySelectorAll('.ix-sort').forEach(el => {
    const names = el.dataset.cols.split(','), items = [...el.querySelectorAll('.ix-item')];
    const pool = document.createElement('div'), cols = document.createElement('div'), msg = document.createElement('div');
    pool.className = 'ix-row'; cols.className = 'cols'; msg.className = 'ix-msg'; cols.style.setProperty('--n', names.length);
    cols.innerHTML = names.map((n, c) => `<div class="col" data-c="${c}"><h4>${esc(n)}</h4></div>`).join('');
    items.forEach(it => { it.classList.add('ix-btn'); pool.append(it); });
    el.append(pool, cols, msg); stop(el);
    let sel = null;
    pool.addEventListener('click', e => { const it = e.target.closest('.ix-item'); if (!it) return; sel?.classList.remove('on'); sel = it; it.classList.add('on'); cols.querySelectorAll('.col').forEach(c => c.classList.add('hot')); });
    cols.addEventListener('click', e => {
      const col = e.target.closest('.col'); if (!col || !sel) return;
      if (sel.dataset.c === col.dataset.c) { sel.classList.remove('on'); sel.classList.add('ok'); col.append(sel); msg.className = 'ix-msg ok'; msg.innerHTML = '✅ ' + (sel.dataset.why || 'სწორია'); sel = null; cols.querySelectorAll('.col').forEach(c => c.classList.remove('hot')); }
      else { flash(sel, 'bad'); msg.className = 'ix-msg bad'; msg.innerHTML = '❌ ' + (sel.dataset.hint || 'არა — დაფიქრდით, სად ხდება ეს'); }
    });
  });
})();
