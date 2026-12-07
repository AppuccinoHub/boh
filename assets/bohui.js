/* Boh · shared behavior, defined once, used by every level that loads this file.
   1. BohUI.en(unit): is the English line on? (reads assets/english.js). Sets <html data-en="1|0"> so one stylesheet does the rest.
   2. BohUI.startVals(game, state, result): fills the Start card on the home (Today's lesson if set in assets/today.js, else the next stop).
   3. Warm-up: before the stop, one flashcard deck a day (3 new words + up to 3 missed review cards, never more than 6 cards).
      A unit opts in with BT_UNITS[unit].warm = ['io','tu'] (ids of its core decks, in order).
      assets/today.js: for a day with a Today lesson, warmup: true puts the warm-up first; otherwise Start goes straight to the lesson.
   Created by Assunta Scotto, 2026. */
(function (W) {
  if (W.BohUI) return;
  var CH = 0;   // new words per warm-up deck: 3 (AP: 6, the teacher chose)
  var LV = (/\/(italiano[1-4]|ap)\//.exec(location.pathname) || [])[1] || '';
  CH = LV === 'ap' ? 6 : 3;
  function ymd() { var d = new Date(), m = d.getMonth() + 1, x = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (x < 10 ? '0' : '') + x; }
  function rd(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---- 1. English line ---- */
  function en(unit) {
    var c = (W.BohEnglishUnits || {})[LV];
    if (c === true) return true;
    if (c && c.length) return c.indexOf(unit) !== -1;
    return false;
  }
  function syncEn() {
    try { document.documentElement.setAttribute('data-en', en(W.BT_UNIT) ? '1' : '0'); } catch (e) {}
  }
  syncEn(); setInterval(syncEn, 400);
  document.addEventListener('DOMContentLoaded', syncEn);

  /* ---- 3. Warm-up ---- */
  function known(id) { var g = rd('boh_fc_' + id); return (g && g.known) || []; }
  function deckById(U, id) { var d = (U.wfc || U.fc || []).filter(function (x) { return x.id === id; })[0]; return d || null; }
  function unknownOf(unit, U, ids, max) {   // cards from the core decks the student has not marked "Lo so"
    var out = [];
    ids.forEach(function (id) {
      var d = deckById(U, id); if (!d) return;
      var k = known(unit + ':' + id);
      d.cards.forEach(function (c) { if (k.indexOf(c[0]) === -1 && out.length < max) out.push({ c: c, home: unit + ':' + id }); });
    });
    return out;
  }
  function derive(unit, U) {   // a unit with no warm-up decks of its own: cut its vocabulary into decks of 3 words (the originals stay as they are)
    try {
      if (!U || U.warm) return;
      var words = [], voc = (U.fc || []).filter(function (d) { return d.id === 'voc'; })[0];
      if (voc) words = voc.cards.slice();
      else if (!(U.fc && U.fc.length)) {
        var L = (W.BT_LESSONS || {})[unit];
        ((L && L.stops) || []).forEach(function (st) { (st.items || []).forEach(function (it) { if (it && it.groups) it.groups.forEach(function (g) { g[1].forEach(function (w) { words.push([w[0], w[1]]); }); }); }); });
      }
      if (!words.length) return;
      var wfc = [], ids = [];
      for (var i = 0; i < words.length; i += CH) { var id = 'w' + (i / CH + 1); ids.push(id); wfc.push({ id: id, title: 'Parole ' + (i / CH + 1) + ' \u00b7 ' + words.slice(i, i + CH).map(function (x) { return x[0]; }).join(' \u00b7 '), cards: words.slice(i, i + CH) }); }
      U.wfc = wfc; U.warm = ids;
    } catch (e) {}
  }
  function warmFrom(unit, ids) {   // warm-up decks of 3 words cut from the unit's existing decks (the originals stay as they are)
    try {
      var U = (W.BT_UNITS || {})[unit]; if (!U || U.warm) return;
      var words = [];
      ids.forEach(function (id) { var d = (U.fc || []).filter(function (x) { return x.id === id; })[0]; if (d) d.cards.forEach(function (c) { words.push(c); }); });
      if (!words.length) return;
      var wfc = [], out = [];
      for (var i = 0; i < words.length; i += CH) { var id2 = 'w' + (i / CH + 1); out.push(id2); wfc.push({ id: id2, title: 'Parole ' + (i / CH + 1) + ' \u00b7 ' + words.slice(i, i + CH).map(function (x) { return x[0]; }).join(' \u00b7 '), cards: words.slice(i, i + CH) }); }
      U.wfc = wfc; U.warm = out;
    } catch (e) {}
  }
  function warm(g, then) {
    var unit = W.BT_UNIT, U = (W.BT_UNITS || {})[unit];
    derive(unit, U);
    if (!U || !U.warm || !U.warm.length || !W.BohCards) { then(); return; }
    var core = U.warm, all = rd('boh_fc_wu') || {}, rec = all[unit] || { n: 0, day: '' };
    if (rec.day === ymd()) { then(); return; }           // today's warm-up is done
    var deck, review = [], isNew = rec.n < core.length;
    if (isNew) {
      var nd = deckById(U, core[rec.n]); if (!nd) { then(); return; }
      review = unknownOf(unit, U, core.slice(0, rec.n), 3);
      deck = { id: unit + ':' + nd.id, title: nd.title, cards: nd.cards.concat(review.map(function (r) { return r.c; })) };
    } else {
      review = unknownOf(unit, U, core, 6);
      if (!review.length) { rec.day = ymd(); all[unit] = rec; wr('boh_fc_wu', all); then(); return; }
      deck = { id: unit + ':rev:' + ymd(), title: 'Ripasso · Quick review', cards: review.map(function (r) { return r.c; }) };
    }
    var own = deck.cards.slice(0, deck.cards.length - (isNew ? review.length : 0)).map(function (c) { return c[0]; });
    W.BohCards.open({
      decks: [deck], start: deck.id,
      pay: function (bc) { var t = g.state; g.setState({ cashi: (t.cashi || 0) + bc, lifetime: (t.lifetime || 0) + bc }); },
      onClose: function () {
        // a review word marked "Lo so" counts in its own deck; the day's deck keeps only its own words
        try {
          var k = known(deck.id);
          if (isNew) {
            review.forEach(function (r) {
              if (k.indexOf(r.c[0]) !== -1) { var h = rd('boh_fc_' + r.home) || { known: [], passed: false, seen: [] }; if (h.known.indexOf(r.c[0]) === -1) h.known.push(r.c[0]); wr('boh_fc_' + r.home, h); }
            });
            var me = rd('boh_fc_' + deck.id); if (me) { me.known = (me.known || []).filter(function (w) { return own.indexOf(w) !== -1; }); wr('boh_fc_' + deck.id, me); }
          } else {
            review.forEach(function (r) {
              if (k.indexOf(r.c[0]) !== -1) { var h = rd('boh_fc_' + r.home) || { known: [], passed: false, seen: [] }; if (h.known.indexOf(r.c[0]) === -1) h.known.push(r.c[0]); wr('boh_fc_' + r.home, h); }
            });
          }
        } catch (e) {}
        var ok = W.BohCards.passed(deck.id);
        try { g.setState({}); } catch (e) {}
        if (!ok) return;                                  // closed early: stay on the home
        rec.day = ymd(); if (isNew) rec.n += 1; all[unit] = rec; wr('boh_fc_wu', all);
        then();
      }
    });
  }

  /* ---- 2. Start card ---- */
  function isPause(T) { return !!T && !T.id && !T.total && !T.unit && !T.url; }   // "Class is on": a Today entry with only date / until (and optional note)
  function liveToday() {
    var T = (W.BohToday || {})[LV];
    return T && !(T.until && ymd() > T.until) ? T : null;
  }
  function todayEntry() { var T = liveToday(); return isPause(T) ? null : T; }   // a lesson entry (has id/total, unit or url)
  function pauseEntry() { var T = liveToday(); return isPause(T) ? T : null; }
  function reviewList() { return (W.BohReview || {})[LV] || []; }   // H-03: review units are named in assets/today.js, never guessed from a label

  /* ---- Unit plan: which unit the Next stop card points at ----
     Rule (Assunta, 2026-10-12): a student mid-unit stays in that unit; once it is finished (Prova passed at 85%+) the card moves to the
     next unfinished unit in order, else the earliest unfinished one; none left = "Tutto fatto". Review units are never the target. */
  function unitPlan(s) {
    var order = W.BT_UNIT_ORDER || [], cur = W.BT_UNIT, units = {};
    for (var k in (s.units || {})) units[k] = s.units[k];
    units[cur] = { passed: s.passed || [], provaBest: s.provaBest };
    var hid = W.BT_UNIT_HIDDEN || [], rev = reviewList(), play = order.filter(function (u) { return rev.indexOf(u) === -1 && hid.indexOf(u) === -1; });   /* boh-hide-units-v1: hidden units are never the target */
    if (!play.length) play = order.slice();
    function done(u) { return ((units[u] || {}).passed || []).indexOf('prova') !== -1; }
    var best = 0; play.forEach(function (u) { var b = +((units[u] || {}).provaBest) || 0; if (b > best) best = b; });
    if ((play.indexOf(cur) !== -1 || hid.indexOf(cur) !== -1) && !done(cur)) return { target: cur, mode: 'stay', best: best };   /* a student already inside a hidden unit is not moved */
    var i = order.indexOf(cur);
    var after = order.slice(i + 1).filter(function (u) { return play.indexOf(u) !== -1 && !done(u); });
    var first = play.filter(function (u) { return !done(u); });
    var t = after[0] || first[0] || null;
    return t ? { target: t, mode: 'next', best: best } : { target: cur, mode: 'all', best: best };
  }

  function applyPause(r) {   // H-04: the teacher's "Class is on" card. The student's path is kept.
    var P = pauseEntry(); if (!P) return false;
    r.startK = 'In classe'; r.startKen = 'Class is on';
    r.startT = 'Il tuo percorso è salvato.';
    r.startW = ''; r.hasStartW = false;
    r.startN = P.note || 'Your path is saved.'; r.hasStartN = true;
    return true;
  }

  function startVals(g, s, r) {
    derive(W.BT_UNIT, (W.BT_UNITS || {})[W.BT_UNIT]);
    var T = todayEntry(), name = (r.bohName || '').trim(), qep = false;
    try { qep = typeof W.__bohQepCur === 'function' && !!W.__bohQepCur(s); } catch (e) {}
    var plan = (!T && !qep) ? unitPlan(s) : { target: W.BT_UNIT, mode: 'stay', best: 0 };
    W.BohUI.game = g;   // the home kit (assets/bohhomekit.js) uses the running game to hand over a Pacco
    r.startGo = 'Continua'; r.startGoEn = 'Continue';   // H-05: one label, every level, every state
    r.startHi = 'Ciao' + (name ? ', ' + name : '') + '!';
    r.startHiEn = 'Hi' + (name ? ', ' + name : '') + '!';
    r.startK = T ? 'Oggi' : 'Prossima tappa';   // no date on the card unless the teacher asks for it
    r.startKen = T ? 'Today' : 'Next stop';
    var UT = (W.BT_UNITS || {})[plan.target] || {};
    r.startT = T ? T.title : (qep && r.unitTitle ? r.unitTitle : plan.mode === 'next' ? (UT.tab || plan.target) : plan.mode === 'all' ? 'Tutto fatto' : String(r.continuaLabel || '').replace(/^(Comincia|Continua):\s*/, ''));
    r.startW = T && T.words ? T.words : '';
    r.startN = T && T.note ? T.note : plan.mode === 'next' ? 'Unità da fare' : plan.mode === 'all' ? (plan.best && plan.best < 90 ? 'Miglior Prova: ' + Math.round(plan.best) + '%. Il 90% sblocca ASSURDO.' : 'Scegli un\u2019unit\u00e0 da ripassare') : '';
    if (T && T.id && T.total) {   // an In classe lesson: show how many parts are done
      var d = 0; try { var z = JSON.parse(localStorage.getItem('boh_lz_' + T.id + '_v1') || 'null'); if (z && z.done) for (var k in z.done) if (z.done[k]) d++; } catch (e) {}
      r.startN = d >= T.total ? 'All ' + T.total + ' parts done' : d ? d + ' of ' + T.total + ' parts done. Keep going.' : 'Start here.';
    }
    var fin = null;   /* boh-prova-step-v1: path finished but La Prova not passed yet: the card leads to La Prova, not back to stop 1 */
    if (!T && !qep && plan.mode === 'stay' && (s.passed || []).indexOf('prova') === -1) {
      try {
        var finL = typeof g.lsState === 'function' && typeof g.lsData === 'function' ? g.lsState() : null, finD = finL ? g.lsData() : null;
        if (finD && finD.stops && finL.finished && finL.done.length >= finD.stops.length) {
          var finT = (s.provaTimes || []).filter(function (t0) { return Date.now() - t0 < 3600000; }), finLeft = 3 - finT.length;
          var finW = new Date((finT.length ? Math.min.apply(null, finT) : Date.now()) + 3600000);
          fin = { left: finLeft };
          r.startT = finLeft > 0 ? 'La Prova' : 'Ripassa un\u2019unit\u00e0';
          r.startN = finLeft > 0 ? 'Graded \u00b7 ' + finLeft + ' of 3 tries left this hour' : 'La Prova riapre alle ' + finW.getHours() + ':' + ('0' + finW.getMinutes()).slice(-2);
        }
      } catch (e) { fin = null; }
    }
    r.hasStartW = !!r.startW; r.hasStartN = !!r.startN;
    r.startH = function () {
      try { g.sfx && g.sfx('tap'); } catch (e) {}
      if (fin) {   /* boh-prova-step-v1 */
        if (fin.left > 0 && typeof g.startMode === 'function') { g.startMode('prova'); return; }
        if (W.BohHomeKit && W.BohHomeKit.openUnits) { W.BohHomeKit.openUnits(); return; }
      }
      if (plan.mode === 'all' && W.BohHomeKit && W.BohHomeKit.openUnits) { W.BohHomeKit.openUnits(); return; }   /* boh-allunits-v1: all done = pick a unit to review */
      var proceed = function () {
        if (T && T.unit && T.unit !== W.BT_UNIT && typeof g.btSwitchUnit === 'function') { try { g.setState({ qepOff: true }); g.btSwitchUnit(T.unit); } catch (e) { location.href = T.url; } }
        else if (T && !T.unit && T.url) { location.href = T.url; }
        else if (typeof r.continuaH === 'function') { r.continuaH(); }
      };
      if (plan.mode === 'next' && plan.target !== W.BT_UNIT && typeof g.btSwitchUnit === 'function') {   // finished unit: go to the next one, then press this button again
        try { g.btSwitchUnit(plan.target); } catch (e) { return; }
        var t0 = Date.now(), again = setInterval(function () {
          if (W.BT_UNIT === plan.target) { clearInterval(again); var b = document.querySelector('.start-go'); if (b) b.click(); }
          else if (Date.now() - t0 > 2500) clearInterval(again);   // slow device: the unit switched, the student taps once more
        }, 120);
        return;
      }
      if (qep || (T && T.warmup !== true)) { proceed(); return; }   // a Today lesson skips the warm-up unless the day says warmup: true
      warm(g, proceed);
    };
    applyPause(r);
  }

  /* Chat direction: one line telling students to read the chat first, questions come after.
     Wording lives here once; every level's chat screen shows it in the same box (.boh-chatdir). */
  var CHAT_DIR = {
    italiano1: ['Read the chat.', 'Questions come after.'],
    italiano2: ['Leggi la chat. Poi le domande.', 'Read the chat. Questions come after.'],
    italiano3: ['Leggi la chat. Poi le domande.', '(Questions come after.)'],
    italiano4: ['Leggi la chat. Poi rispondi alle domande.', ''],
    ap: ['Leggi la chat. Poi rispondi alle domande.', '']
  };
  function chatDir() {
    var m = (W.location && W.location.pathname || '').match(/\/(italiano[1-4]|ap)(\/|$)/);
    return CHAT_DIR[m ? m[1] : 'italiano2'];
  }

  W.BohUI = { chatDir: chatDir, en: en, startVals: startVals, applyPause: applyPause, unitPlan: unitPlan, warm: warm, warmFrom: warmFrom };
})(window);
