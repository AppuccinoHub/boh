/* BOH Drills (boh-drill-v1): fast recall drills, built once for every level and unit.
   Created by Assunta Scotto, December 7, 2026. Original work. (c) Assunta Scotto. All rights reserved.
   Two modes, both from one data list:
     "sort" = Sort it!  the noun shows, the student taps its box (e.g. il / lo / la / l').
     "type" = Type it!  the noun shows with a blank, the student types the missing word (e.g. the article), Enter checks.
   Rules (Assunta, Dec 7 2026): count-up clock, "beat your best", no countdown; every noun in the bank each round;
   a miss shows the right answer + a one-line tip and the noun comes back 3 cards later (once);
   2 misses in a row -> the next 2 cards are easy ones (Win Ladder); words missed before come early next time.
   Boh Cashi (Italiano 2 coin rule, Nov 11 2026): first finish of a drill pays 25 BC; a replay pays 5 BC only when it beats
   your best time; 0 BC is never shown. A best time counts only at 80% right on the first try.
   BC goes to the level's inbox (cfg.inbox) and the level page adds it next time it opens.
   Voice: speechSynthesis in Italian; assets/bohvoice.js (loaded by the page) plays Sara's recording when one exists.
   Usage: BohDrill.mount(document.getElementById('app'), cfg)  (see drills/articoli/index.html for cfg). */
(function (W) {
  'use strict';
  if (W.BohDrill) return;
  var D = W.document;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function norm(s) { return String(s || '').toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim(); }
  function clock(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function say(t) { try { var S = W.speechSynthesis; if (!S) return; S.cancel(); var u = new W.SpeechSynthesisUtterance(t); u.lang = 'it-IT'; u.rate = 0.9; S.speak(u); } catch (e) {} }

  function mount(root, cfg) {
    var KEY = cfg.key, st = load();
    function load() { try { return JSON.parse(W.localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } }
    function save() { try { W.localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
    function pay(n) { if (n <= 0) return; try { var c = parseInt(W.localStorage.getItem(cfg.inbox) || '0', 10) || 0; W.localStorage.setItem(cfg.inbox, String(c + n)); } catch (e) {} }
    st.best = st.best || {}; st.done = st.done || {}; st.miss = st.miss || {};
    var R = null, timer = null;

    function top(back) {
      return '<div class="dr-top">' + (back ? '<button class="dr-back" data-a="menu">&larr; Drills</button>' : '<a class="dr-back" href="' + esc(cfg.backHref) + '">&larr; ' + esc(cfg.backLabel) + '</a>') +
        '<span class="dr-sp"></span><span class="dr-stamp">' + esc(cfg.title) + '</span></div>';
    }
    function menu() {
      stop(); R = null;
      var h = top(false) + '<main class="dr-main"><h1 class="dr-h1">' + esc(cfg.title) + '</h1><p class="dr-sub">Pick one. Beat your best time.</p>';
      cfg.modes.forEach(function (m) {
        var b = st.best[m.id];
        h += '<button class="dr-pick" data-a="start" data-m="' + esc(m.id) + '"><b>' + esc(m.name) + '</b><span>' + esc(m.how) + '</span>' +
          '<em class="' + (b ? 'dr-best' : '') + '">' + (b ? 'Your best: ' + clock(b) : 'No best yet') + '</em></button>';
      });
      h += '<p class="dr-note">Every round uses all ' + cfg.nouns.length + ' words. Words you miss come first next time.</p></main>';
      root.innerHTML = h;
    }
    function deckFor(m) {
      var easy = [], rest = [];
      var cards = cfg.nouns.map(function (n) { return m.card(n); }).filter(Boolean);
      cards = shuffle(cards);
      cards.sort(function (a, b) { return (st.miss[b.key] || 0) - (st.miss[a.key] || 0); });   // missed words first (stable among ties after shuffle)
      return cards;
    }
    function start(id) {
      var m = cfg.modes.filter(function (x) { return x.id === id; })[0]; if (!m) return;
      R = { m: m, q: deckFor(m), i: 0, first: 0, total: 0, missRun: 0, missed: [], again: {}, t0: Date.now(), streak: 0, fb: null, locked: false };
      R.total = R.q.length;
      timer = W.setInterval(tick, 500);
      draw();
    }
    function stop() { if (timer) { W.clearInterval(timer); timer = null; } }
    function tick() { var c = root.querySelector('.dr-clock'); if (c && R) c.textContent = clock(Date.now() - R.t0); }
    function card() { return R.q[R.i]; }
    function draw() {
      var c = card(), m = R.m, done = R.i, pct = Math.round(100 * done / R.q.length);
      var h = top(true) + '<main class="dr-main"><div class="dr-hud"><span>' + Math.min(done + 1, R.q.length) + ' / ' + R.q.length + '</span>' +
        '<span class="dr-clock" aria-label="Time">' + clock(Date.now() - R.t0) + '</span><span class="dr-streak">' + R.streak + ' di fila</span></div>' +
        '<div class="dr-bar"><i style="width:' + pct + '%"></i></div>' +
        '<section class="dr-card" aria-live="polite">' + (c.kick ? '<div class="dr-kick">' + esc(c.kick) + '</div>' : '') +
        '<div class="dr-word">' + esc(c.show) + '</div>' + (c.en ? '<div class="dr-en">' + esc(c.en) + '</div>' : '') + '</section>';
      if (m.kind === 'sort') {
        h += '<div class="dr-boxes" role="group" aria-label="Pick the article">' + m.boxes.map(function (b, k) {
          var cls = 'dr-box' + (R.fb && R.fb.right === b ? ' is-right' : '') + (R.fb && R.fb.pick === b && R.fb.pick !== R.fb.right ? ' is-wrong' : '');
          return '<button class="' + cls + '" data-a="pick" data-v="' + esc(b) + '"' + (R.locked ? ' disabled' : '') + '><span class="dr-k">' + (k + 1) + '</span>' + esc(b) + '</button>';
        }).join('') + '</div>';
      } else {
        h += '<form class="dr-type" data-a="type"><label for="dr-in">' + esc(m.label) + '</label><div class="dr-row"><input id="dr-in" autocomplete="off" autocapitalize="off" spellcheck="false"' + (R.locked ? ' disabled' : '') + '>' +
          '<button class="dr-go"' + (R.locked ? ' disabled' : '') + '>Check</button></div><div class="dr-acc">' + ["'", 'à', 'è', 'ì', 'ò', 'ù'].map(function (x) { return '<button type="button" class="dr-ac" data-a="acc" data-v="' + x + '"' + (R.locked ? ' disabled' : '') + '>' + x + '</button>'; }).join('') + '</div></form>';
      }
      if (R.fb) h += '<div class="dr-fb ' + (R.fb.ok ? 'ok' : 'no') + '" role="status"><b>' + esc(R.fb.head) + '</b> ' + esc(R.fb.text) + (R.fb.ok ? '' : '<button class="dr-next" data-a="next">Next &rsaquo;</button>') + '</div>';
      h += '</main>';
      root.innerHTML = h;
      var inp = root.querySelector('#dr-in'); if (inp && !R.locked) inp.focus();
      var nx = root.querySelector('.dr-next'); if (nx) nx.focus();
    }
    function answer(v) {
      if (!R || R.locked) return;
      var c = card(), ok = c.accept.indexOf(norm(v)) !== -1;
      if (!norm(v)) return;
      say(c.full);
      if (ok) {
        if (!c.again) R.first++;
        R.streak++; R.missRun = 0;
        if (st.miss[c.key]) { st.miss[c.key] = Math.max(0, st.miss[c.key] - 1); if (!st.miss[c.key]) delete st.miss[c.key]; }
        R.fb = { ok: true, head: pickOne(cfg.cheers), text: c.full, pick: v, right: c.answer };
        R.locked = true; draw();
        W.setTimeout(advance, 650);
      } else {
        R.streak = 0; R.missRun++;
        st.miss[c.key] = (st.miss[c.key] || 0) + 1;
        if (R.missed.indexOf(c.full) === -1) R.missed.push(c.full);
        if (!c.again) { var cp = JSON.parse(JSON.stringify(c)); cp.again = true; R.q.splice(Math.min(R.i + 4, R.q.length), 0, cp); }
        if (R.missRun >= 2) easyNext();
        R.fb = { ok: false, head: 'Non ancora.', text: c.full + ' · ' + c.tip, pick: v, right: c.answer };
        R.locked = true; draw();
      }
    }
    function easyNext() {   // Win Ladder: bring 2 easy cards forward
      var got = 0;
      for (var k = R.i + 1; k < R.q.length && got < 2; k++) if (R.q[k].easy && !R.q[k].again) { var x = R.q.splice(k, 1)[0]; R.q.splice(R.i + 1 + got, 0, x); got++; }
      R.missRun = 0;
    }
    function pickOne(a) { return a[Math.floor(Math.random() * a.length)]; }
    function advance() { if (!R) return; R.i++; R.fb = null; R.locked = false; if (R.i >= R.q.length) finish(); else draw(); }
    function finish() {
      stop();
      var id = R.m.id, ms = Date.now() - R.t0, pct = Math.round(100 * R.first / R.total), prev = st.best[id] || 0;
      var counts = pct >= 80, newBest = counts && (!prev || ms < prev), coins = 0;
      if (!st.done[id]) coins = 25; else if (newBest && prev) coins = 5;
      st.done[id] = (st.done[id] || 0) + 1; if (newBest) st.best[id] = ms;
      save(); pay(coins);
      var h = top(true) + '<main class="dr-main"><h1 class="dr-h1">Fatto! ' + R.first + ' / ' + R.total + '</h1>' +
        '<div class="dr-two"><div><span>Time</span><b>' + clock(ms) + '</b></div><div><span>Your best</span><b>' + (st.best[id] ? clock(st.best[id]) : '–') + '</b>' + (newBest ? '<em class="dr-new">new best!</em>' : '') + '</div></div>' +
        (coins ? '<div class="dr-coins">+' + coins + ' BC</div>' : '') +
        (!counts ? '<p class="dr-note">A best time counts at 80% right on the first try. This time: ' + pct + '%.</p>' : '') +
        (R.missed.length ? '<div class="dr-miss"><b>Practice these again</b><span>' + R.missed.map(esc).join(' · ') + '</span></div>' : '<div class="dr-miss"><b>No misses. Bravissimo!</b></div>') +
        '<button class="dr-btn" data-a="start" data-m="' + esc(id) + '">Play again</button><button class="dr-btn2" data-a="menu">Other drill</button></main>';
      root.innerHTML = h; R = null;
      var b = root.querySelector('.dr-btn'); if (b) b.focus();
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-a]'); if (!b || b.tagName === 'FORM') return;
      var a = b.getAttribute('data-a');
      if (a === 'menu') menu();
      else if (a === 'start') start(b.getAttribute('data-m'));
      else if (a === 'pick') answer(b.getAttribute('data-v'));
      else if (a === 'next') advance();
      else if (a === 'acc') { var i = root.querySelector('#dr-in'); if (i) { i.value += b.getAttribute('data-v'); i.focus(); } }
    });
    root.addEventListener('submit', function (e) { e.preventDefault(); var i = root.querySelector('#dr-in'); if (R && R.fb && !R.fb.ok) { advance(); return; } if (i) answer(i.value); });
    D.addEventListener('keydown', function (e) {
      if (!R) return;
      if (R.fb && !R.fb.ok && (e.key === 'Enter' || e.key === ' ') && D.activeElement && D.activeElement.className !== 'dr-next') { e.preventDefault(); advance(); return; }
      if (R.m.kind === 'sort' && !R.locked && /^[1-9]$/.test(e.key)) { var v = R.m.boxes[+e.key - 1]; if (v) answer(v); }
    });
    menu();
  }
  W.BohDrill = { mount: mount };
})(window);
