/* BOH Drills with levels (boh-drill-v3): fast recall drills that teach one small step at a time.
   Created by Assunta Scotto, December 7, 2026; v3 and v3.1 December 8, 2026. Original work. (c) 2026 Assunta Scotto. All rights reserved.
   v3 (Dec 8 2026, for Il futuro Drills): page-set wording (cfg.sub, cfg.typeHint), an optional Learn it! step per level
   (lv.teach = [{ line, html, hear, pose }]), the accent rule (a missing accent is not wrong: right + a reminder; e / è stays strict),
   and a drawn lock in place of the lock emoji. Pages without these settings work as before.
   v3.1 (Dec 8 2026): a card may carry its own spoken text (c.say); the shown text (c.full) stays the same.
   say() never speaks symbols: arrows and dashes are removed, a slash or a middle dot becomes a pause.
   Built once for every level and unit: a page gives the words and the levels, this file runs them.

   How it works (Assunta, Dec 7 2026):
   - A ladder of levels. Each level adds one small step (for Gli articoli: il/la, then l', then lo, then plurals, then gli, then un/una, then all).
   - Two games per level, from the same cards: Sort it! (tap the right box) and Type it! (type the missing word).
     Type it! opens after Sort it! is finished once at that level.
   - The next level opens when Sort it! is finished with at least 80% right on the first try.
   - Count-up clock, "beat your best". No countdown. A best time counts only at 80% or more.
   - A miss shows the right answer and a one-line tip; that card comes back 3 cards later (once).
   - Win Ladder: 2 misses in a row -> the next 2 cards are easy two-choice cards from the easiest step.
     Easy cards are never counted in the score, the time to beat, or the 80%.
   - Words missed before come first next time.
   - Boh Cashi (Italiano 2 coin rule, Nov 11 2026): the first finish of each game at each level pays 25 BC;
     a replay pays 5 BC only when it beats the best time. 0 BC is never shown.
     BC waits in the level's inbox (cfg.inbox); the level page adds it the next time it opens (italiano2/index.html, boh_bc_inbox_2).
   - Voice: the shared Boh voice (assets/bohvoice.js): Sara's recording when one exists, otherwise the best Italian voice on the device.
   - Look: the shared Boh lesson look (assets/lezione.css): same colors, buttons, Prof. Lo So bubble, feedback box, dark theme.
   - Bravissimo / Bravissima follows the student's Boh (boh_profile_v1.bohBase: m = boy, f and h = girl).
   - Teacher preview: add ?prof=1 to the address to open every level (nothing is saved as unlocked).
   Usage: BohDrill.mount(document.getElementById('lz'), cfg)   (see drills/articoli/index.html for cfg). */
(function (W) {
  'use strict';
  if (W.BohDrill) return;
  var D = W.document;
  var GUIDE = '../../assets/guide/';
  var CHEER = ['thumbs-up-wink', 'clap', 'cheer-fist', 'fists-yay', 'hands-heart', 'high-five'];
  var PASS = 0.8, ROUND = 15, BC_FIRST = 25, BC_BEST = 5;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function norm(s) { return String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim(); }
  function clock(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function pickOne(a) { return a[Math.floor(Math.random() * a.length)]; }
  function bust(p) { return 'style="background-image:url(' + GUIDE + 'bust/' + p + '.webp)"'; }
  function speakable(t) {   /* v3.1: nothing with an arrow or a dash is ever spoken (Assunta, Dec 8 2026) */
    return String(t == null ? '' : t).replace(/[\u2190-\u21FF\u2012-\u2015\u2212-]/g, ' ').replace(/\s*[\/\u00B7]\s*/g, ', ').replace(/\s+([,.!?])/g, '$1').replace(/,(\s*,)+/g, ',').replace(/\s+/g, ' ').replace(/^[\s,]+|[\s,]+$/g, '');
  }
  function say(t) {
    t = speakable(t); if (!t) return;
    try {
      if (W.BohVoice && W.BohVoice.speak) { W.BohVoice.speak(t, { rate: 0.9 }); return; }
      var S = W.speechSynthesis; if (!S) return; S.cancel(); var u = new W.SpeechSynthesisUtterance(t); u.lang = 'it-IT'; u.rate = 0.9; S.speak(u);
    } catch (e) {}
  }
  var LOCK = '<svg class="dr-lock" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" style="vertical-align:-2px;margin-right:4px"><rect x="2.5" y="7" width="11" height="8" rx="2" fill="currentColor"/><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  function bare(s) { return norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }   /* the word with its accents taken off */
  function bravo() {
    try { var p = JSON.parse(W.localStorage.getItem('boh_profile_v1') || 'null'); if (p && p.bohBase) return p.bohBase === 'm' ? 'Bravissimo!' : 'Bravissima!'; } catch (e) {}
    return 'Bravissimo!';
  }

  function mount(root, cfg) {
    var KEY = cfg.key, PROF = /[?&]prof=1\b/.test(W.location.search || '');
    var st = load();
    function load() { var o = null; try { o = JSON.parse(W.localStorage.getItem(KEY) || 'null'); } catch (e) {} return o && typeof o === 'object' ? o : {}; }
    function save() { try { W.localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
    ['best', 'done', 'pass', 'miss'].forEach(function (k) { if (!st[k] || typeof st[k] !== 'object') st[k] = {}; });
    if (!(st.earned >= 0)) st.earned = 0;
    function pay(n) {
      if (!(n > 0)) return 0;
      try { var c = parseInt(W.localStorage.getItem(cfg.inbox) || '0', 10) || 0; W.localStorage.setItem(cfg.inbox, String(c + n)); } catch (e) { return 0; }
      st.earned += n; return n;
    }
    var L = cfg.levels, R = null, timer = null, sel = null;

    /* ------------------------------------------------ progress */
    function gid(li, mode) { return L[li].id + ':' + mode; }
    function passed(li) { return !!st.pass[L[li].id]; }
    function open(li) { return PROF || li === 0 || passed(li - 1); }
    function typeOpen(li) { return PROF || !!st.done[gid(li, 'sort')]; }
    function nextLevel() { for (var i = 0; i < L.length; i++) if (!passed(i)) return i; return L.length - 1; }

    /* ------------------------------------------------ pieces */
    function top(sub, back) {
      return '<div class="lz-top">' +
        (back ? '<button class="lz-back" data-a="menu" type="button">&larr; Levels</button>' : '<a class="lz-back" href="' + esc(cfg.backHref) + '">&larr; ' + esc(cfg.backLabel) + '</a>') +
        '<div class="lz-tt"><b class="dsp">' + esc(cfg.title) + '</b><span>' + esc(sub) + '</span></div>' +
        (st.earned ? '<span class="lz-wal" title="Boh Cashi earned in Drills. They go to your Boh when you open it.">+' + st.earned + ' BC</span>' : '') + '</div>';
    }
    function stage(pose, line) {
      return '<div class="lz-stage"><div class="lz-bust" role="img" aria-label="Prof. Lo So" ' + bust(pose) + '></div><div class="lz-bub in">' + line + '</div></div>';
    }
    function draw(h) { root.innerHTML = '<div class="lz dr">' + h + '<p class="lz-foot">Created by Assunta Scotto · &copy; 2026</p></div>'; }

    /* ------------------------------------------------ the list of levels */
    function menu() {
      stop(); R = null; sel = null;
      var nx = nextLevel(), allDone = passed(L.length - 1);
      var h = top(cfg.sub || 'One step at a time', false) +
        stage(allDone ? 'jump-joy' : 'wave', allDone ? 'Tutti i livelli! Now beat your best times.' : esc(cfg.hello)) +
        '<button type="button" class="lz-btn" data-a="level" data-i="' + nx + '">' + (allDone ? 'Play level ' + L.length + ' again' : 'Level ' + (nx + 1) + ' · ' + esc(L[nx].name)) + '</button>' +
        '<ol class="lz-map dr-map" aria-label="All levels">';
      L.forEach(function (lv, i) {
        var ok = passed(i), on = open(i), cur = !allDone && i === nx, b = st.best[gid(i, 'sort')];
        var cls = 'lz-part' + (ok ? ' done' : '') + (cur ? ' cur' : '') + (on ? '' : ' lock');
        var sub = !on ? 'Locked' : ok ? 'Done' + (b ? ' · ' + clock(b) : '') : cur ? 'Next' : 'Open';
        h += '<li><button type="button" class="' + cls + '" data-a="level" data-i="' + i + '"' + (on ? '' : ' aria-disabled="true"') + '>' +
          '<span class="n">' + (ok ? '' : i + 1) + '</span><span class="t"><b>' + esc(lv.name) + '</b><span>' + (on ? '' : LOCK) + esc(sub) + '</span></span></button></li>';
      });
      h += '</ol>' +
        (PROF ? '<p class="lz-note">Teacher preview: every level is open.</p>' : '');
      draw(h);
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }

    /* ------------------------------------------------ one level */
    function level(i) {
      if (!open(i)) { var lk = root.querySelector('.lz-part[data-i="' + i + '"] span.t span'); if (lk) lk.textContent = 'Finish level ' + i + ' first'; return; }
      stop(); sel = i; R = null;
      var lv = L[i], bs = st.best[gid(i, 'sort')], bt = st.best[gid(i, 'type')], to = typeOpen(i);
      var h = top('Level ' + (i + 1) + ' of ' + L.length, true) +
        stage('present', '<span><b>' + esc(lv.name) + '</b><br>' + lv.rule + '</span>') +
        '<div class="dr-games">' +
        (lv.teach ? '<button type="button" class="lz-btn dr-game" data-a="learn"><span><b>Learn it!</b><small>' + lv.teach.length + (lv.teach.length === 1 ? ' quick card' : ' quick cards') + '</small></span><em>' + (st.done[gid(i, 'learn')] ? 'Seen' : 'Start here') + '</em></button>' : '') +
        '<button type="button" class="' + (lv.teach ? 'lz-ghost' : 'lz-btn') + ' dr-game" data-a="start" data-m="sort"><span><b>Sort it!</b><small>Tap the right box</small></span><em>' + (bs ? 'Best ' + clock(bs) : 'No best yet') + '</em></button>' +
        '<button type="button" class="' + (to ? 'lz-ghost' : 'lz-ghost is-locked') + ' dr-game" data-a="start" data-m="type"' + (to ? '' : ' aria-disabled="true"') + '><span><b>Type it!</b><small>' + (to ? esc(cfg.typeHint || 'Type the answer') : 'Opens after Sort it!') + '</small></span><em>' + (bt ? 'Best ' + clock(bt) : to ? 'No best yet' : LOCK) + '</em></button>' +
        '</div><p class="lz-note">' + (i + 1 < L.length ? 'Sort it! with 80% right on the first try opens level ' + (i + 2) + '.' : 'Last level: everything mixed. Beat your time.') + '</p>';
      draw(h);
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }

    /* ------------------------------------------------ Learn it! (v3): a few teach cards before the games */
    function learn(i, k) {
      if (!L[i] || !L[i].teach) return;
      stop(); sel = i; R = null;
      var lv = L[i], t = lv.teach[k], last = k === lv.teach.length - 1;
      if (last) { st.done[gid(i, 'learn')] = 1; save(); }
      draw(top('Level ' + (i + 1) + ' · Learn it! ' + (k + 1) + ' / ' + lv.teach.length, true) +
        stage(t.pose || 'present', esc(t.line)) +
        '<section class="dr-card dr-teach" lang="it">' + t.html + '</section>' +
        (t.hear ? '<button type="button" class="lz-ghost dr-hear" data-a="thear" data-k="' + k + '">Hear it</button>' : '') +
        '<button type="button" class="lz-btn" data-a="' + (last ? 'lgo' : 'lnext') + '" data-k="' + (k + 1) + '">' + (last ? 'Sort it! &rsaquo;' : 'Avanti &rsaquo;') + '</button>');
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }

    /* ------------------------------------------------ a round */
    function deck(i) {
      var cards = shuffle(L[i].cards());
      cards.sort(function (a, b) { return (st.miss[b.key] || 0) - (st.miss[a.key] || 0); });   // missed before = first (random among ties)
      return shuffle(cards.slice(0, ROUND));
    }
    function start(mode) {
      if (sel == null) return;
      if (mode === 'type' && !typeOpen(sel)) { var g = root.querySelector('[data-m="type"] small'); if (g) g.textContent = 'Finish Sort it! first.'; return; }
      var q = deck(sel);
      R = { li: sel, mode: mode, q: q, i: 0, main: q.length, first: 0, missRun: 0, ladders: 0, missed: [], t0: Date.now(), streak: 0, fb: null, locked: false };
      play();
      timer = W.setInterval(tick, 500);
    }
    function stop() { if (timer) { W.clearInterval(timer); timer = null; } }
    function tick() { var c = root.querySelector('.dr-clock'); if (c && R) c.textContent = clock(Date.now() - R.t0); }
    function done() { var n = 0; for (var k = 0; k < R.i; k++) if (!R.q[k].ladder && !R.q[k].again) n++; return n; }
    function play() {
      var c = R.q[R.i], lv = L[R.li], n = done(), dots = '';
      for (var k = 0; k < R.main; k++) dots += '<i class="' + (k < n ? 'on' : k === n && !c.ladder && !c.again ? 'cur' : '') + '"></i>';
      var useBoxes = R.mode === 'sort' || c.ladder;
      var h = top('Level ' + (R.li + 1) + ' · ' + (R.mode === 'sort' ? 'Sort it!' : 'Type it!'), true) +
        '<div class="lz-dots" aria-hidden="true">' + dots + '</div>' +
        '<div class="dr-hud"><span>' + Math.min(n + 1, R.main) + ' / ' + R.main + '</span><span class="dr-clock" aria-label="Time">' + clock(Date.now() - R.t0) + '</span><span class="dr-streak">' + R.streak + ' di fila</span></div>' +
        '<section class="dr-card' + (c.ladder ? ' is-easy' : '') + '">' + (c.ladder ? '<small class="dr-kick dr-easy">Easy one · just for fun</small>' : c.again ? '<small class="dr-kick">Again</small>' : c.kick ? '<small class="dr-kick">' + esc(c.kick) + '</small>' : '') +
        '<div class="dr-word dsp" lang="it">' + esc(c.show) + '</div>' + (c.en ? '<div class="dr-en">' + esc(c.en) + '</div>' : '') + '</section>';
      if (useBoxes) {
        var bx = c.ladder ? c.two : c.boxes;
        h += '<div class="dr-boxes n' + bx.length + '" role="group" aria-label="Pick the right one">' + bx.map(function (b, k) {
          var cls = 'lz-opt dr-box';
          if (R.fb) cls += b === c.answer ? ' ok' : (norm(R.fb.pick) === norm(b) ? ' pop' : ' dim');
          return '<button type="button" class="' + cls + '" data-a="pick" data-v="' + esc(b) + '"' + (R.locked ? ' disabled' : '') + ' lang="it"><span class="dr-k" aria-hidden="true">' + (k + 1) + '</span>' + esc(b) + '</button>';
        }).join('') + '</div>';
      } else {
        h += '<form class="dr-type" data-a="type" autocomplete="off"><label for="dr-in">' + esc(lv.label || cfg.typeHint || 'Type the answer') + '</label><div class="lz-row dr-row"><input id="dr-in" class="lz-in" lang="it" autocapitalize="off" autocorrect="off" spellcheck="false"' + (R.locked ? ' disabled' : '') + '>' +
          '<button class="lz-btn dr-go"' + (R.locked ? ' disabled' : '') + '>Check</button></div><div class="dr-acc">' + ["'", 'à', 'è', 'ì', 'ò', 'ù'].map(function (x) { return '<button type="button" class="lz-ghost dr-ac" data-a="acc" data-v="' + x + '"' + (R.locked ? ' disabled' : '') + ' aria-label="Add ' + (x === "'" ? 'apostrophe' : x) + '">' + x + '</button>'; }).join('') + '</div></form>';
      }
      if (R.fb) {
        h += '<div class="lz-fb ' + (R.fb.ok ? 'ok' : 'pop') + '" role="status"><button type="button" class="a" data-a="hear" lang="it">' + (R.fb.ok ? esc(R.fb.head) + ' · ' : 'It’s: ') + esc(c.full) + '</button>' +
          (R.fb.acc ? '<span class="m">Right! Watch the accent: ' + esc(c.answer) + '</span><button type="button" class="lz-next dr-next" data-a="next">Next &rsaquo;</button>' : '') +
          (R.fb.ok ? '' : '<span class="m">' + esc(c.tip) + '</span><button type="button" class="lz-next dr-next" data-a="next">Next &rsaquo;</button>') + '</div>';
      } else h += '<div class="lz-fb" aria-hidden="true"></div>';
      draw(h);
      var nx = root.querySelector('.dr-next'), inp = root.querySelector('#dr-in');
      if (nx) nx.focus(); else if (inp && !R.locked) inp.focus();
    }
    function answer(v) {
      if (!R || R.locked || !norm(v)) return;
      var c = R.q[R.i], ok = c.accept.indexOf(norm(v)) !== -1, acc = false;
      if (!ok && bare(v) !== 'e' && c.accept.some(function (a) { return bare(a) === bare(v); })) { ok = true; acc = true; }   /* accent rule (Nov 11 2026): a missing accent is not wrong; e / è stays strict */
      say(c.say || c.full);
      if (ok) {
        if (!c.again && !c.ladder) R.first++;
        R.streak++; R.missRun = 0;
        if (!c.ladder && st.miss[c.key]) { st.miss[c.key]--; if (st.miss[c.key] <= 0) delete st.miss[c.key]; }
        R.fb = { ok: true, head: pickOne(cfg.cheers), pick: v, acc: acc };
        R.locked = true; play();
        if (!acc) W.setTimeout(advance, 700);
      } else {
        if (!c.ladder) {   /* an easy card never breaks the streak and is never counted */
          R.streak = 0; R.missRun++;
          st.miss[c.key] = (st.miss[c.key] || 0) + 1;
          if (R.missed.indexOf(c.full) === -1) R.missed.push(c.full);
          if (!c.again) { var cp = {}; for (var k in c) cp[k] = c[k]; cp.again = true; R.q.splice(Math.min(R.i + 4, R.q.length), 0, cp); }
          if (R.missRun >= 2) ladder();
        }
        R.fb = { ok: false, pick: v };
        R.locked = true; play();
      }
    }
    function ladder() {   /* Win Ladder: 2 easy two-choice cards right after a second miss in a row */
      R.missRun = 0; R.ladders++;
      var pool = shuffle(cfg.easy(R.li)).slice(0, 2);
      pool.forEach(function (e, k) { var x = {}; for (var p in e) x[p] = e[p]; x.ladder = true; R.q.splice(R.i + 1 + k, 0, x); });
    }
    function advance() { if (!R) return; R.i++; R.fb = null; R.locked = false; if (R.i >= R.q.length) finish(); else play(); }
    function finish() {
      stop();
      var li = R.li, id = gid(li, R.mode), ms = Date.now() - R.t0, pct = Math.round(100 * R.first / R.main), prev = st.best[id] || 0;
      var counts = pct >= PASS * 100, newBest = counts && (!prev || ms < prev), coins = 0, unlocked = false;
      if (!st.done[id]) coins = BC_FIRST; else if (newBest && prev) coins = BC_BEST;
      st.done[id] = (st.done[id] || 0) + 1; if (newBest) st.best[id] = ms;
      if (R.mode === 'sort' && counts && !st.pass[L[li].id]) { st.pass[L[li].id] = 1; unlocked = li + 1 < L.length; }
      coins = pay(coins); save();
      var perfect = R.first === R.main, nextOpen = li + 1 < L.length && open(li + 1);
      var h = top('Level ' + (li + 1) + ' · ' + (R.mode === 'sort' ? 'Sort it!' : 'Type it!'), true) +
        '<div class="lz-big"><div class="lz-bust" role="img" aria-label="Prof. Lo So" ' + bust(counts ? pickOne(CHEER) : 'fist-forza') + '></div>' +
        '<h2 class="dsp">' + (perfect ? bravo() : counts ? 'Fatto!' : 'Quasi!') + ' ' + R.first + ' / ' + R.main + '</h2>' +
        '<p>' + (counts ? 'Right on the first try: ' + pct + '%' : pct + '% right on the first try. 80% opens the next level. Ancora una volta!') + '</p>' +
        (coins ? '<span class="lz-pill">+' + coins + ' BC</span>' : '') + '</div>' +
        '<div class="lz-stats"><div><b>' + clock(ms) + '</b><span>Time</span></div><div><b>' + (st.best[id] ? clock(st.best[id]) : '–') + '</b><span>' + (newBest ? 'New best!' : 'Your best') + '</span></div><div><b>' + pct + '%</b><span>First try</span></div></div>' +
        (unlocked ? '<div class="lz-shot"><b>Level ' + (li + 2) + ' is open: ' + esc(L[li + 1].name) + '</b></div>' : '') +
        (R.missed.length ? '<div class="lz-card"><b>Practice these again</b><span class="dr-miss" lang="it">' + R.missed.map(esc).join(' · ') + '</span></div>' : '') +
        '<div class="lz-row lz-col">' +
        (counts && nextOpen && R.mode === 'sort' ? '<button type="button" class="lz-btn" data-a="go" data-i="' + (li + 1) + '">Level ' + (li + 2) + ' &rsaquo;</button><button type="button" class="lz-ghost" data-a="again">Play again</button>'
          : '<button type="button" class="lz-btn" data-a="again">Play again</button>' + (R.mode === 'sort' && typeOpen(li) ? '<button type="button" class="lz-ghost" data-a="totype">Type it!</button>' : '')) +
        '<button type="button" class="lz-ghost" data-a="menu">All levels</button></div>';
      var mode = R.mode; R = { done: true, mode: mode };
      draw(h);
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }

    /* ------------------------------------------------ taps and keys */
    root.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-a]'); if (!b || b.tagName === 'FORM') return;
      var a = b.getAttribute('data-a');
      if (a === 'menu') menu();
      else if (a === 'level') level(+b.getAttribute('data-i'));
      else if (a === 'go') { level(+b.getAttribute('data-i')); }
      else if (a === 'start') start(b.getAttribute('data-m'));
      else if (a === 'learn') learn(sel, 0);
      else if (a === 'lnext') learn(sel, +b.getAttribute('data-k'));
      else if (a === 'lgo') start('sort');
      else if (a === 'thear') { var tl = sel != null && L[sel].teach && L[sel].teach[+b.getAttribute('data-k')]; if (tl) say(tl.hear); }
      else if (a === 'again') start(R && R.mode || 'sort');
      else if (a === 'totype') start('type');
      else if (a === 'pick') answer(b.getAttribute('data-v'));
      else if (a === 'next') advance();
      else if (a === 'hear') { if (R && R.q) say(R.q[R.i].say || R.q[R.i].full); }
      else if (a === 'acc') { var i = root.querySelector('#dr-in'); if (i) { i.value += b.getAttribute('data-v'); i.focus(); } }
    });
    root.addEventListener('submit', function (e) { e.preventDefault(); if (R && R.fb && !R.fb.ok) { advance(); return; } var i = root.querySelector('#dr-in'); if (i) answer(i.value); });
    D.addEventListener('keydown', function (e) {
      if (!R || !R.q) return;
      if (R.fb && !R.fb.ok && e.key === 'Enter' && D.activeElement && !/dr-next/.test(D.activeElement.className)) { e.preventDefault(); advance(); return; }
      var c = R.q[R.i]; if (!c || R.locked || D.activeElement && D.activeElement.id === 'dr-in') return;
      var bx = c.ladder ? c.two : (R.mode === 'sort' ? c.boxes : null);
      if (bx && /^[1-9]$/.test(e.key)) { var v = bx[+e.key - 1]; if (v) answer(v); }
    });
    menu();
  }
  W.BohDrill = { mount: mount };
})(window);
