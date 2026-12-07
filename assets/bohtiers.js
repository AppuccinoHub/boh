/* boh-tiers-v1 (Dec 6 2026): Can-Do Tiers. The four tier names, can-do lines, colors and unlock rules live here once.
   © Assunta Scotto, December 6, 2026, original creator. Not for redistribution.
   Tiers (Assunta's names): BOH! → UN PO'! → CI SONO! → ORA LO SO!
   Rule (Assunta, Dec 6 2026), Italiano 1:
   1. BOH!       the game gives it when the student passes their first La Prova (any unit).
   2. UN PO'!    the game gives it when La Prova is passed in Unità 2 (La scuola) AND Unità 3 (La famiglia),
                 best score 70% or more in each (a La Prova the Prof marked passed counts too).
   3. CI SONO!   after UN PO'!, La Prova passed in Unità 4 (A tavola) makes it READY. The Prof confirms it
                 in the Prof panel, on the student's own Chromebook, after hearing the student speak.
   4. ORA LO SO! after CI SONO!, La Prova passed in every unit that has one makes it READY. The Prof confirms it.
   Tiers come in order. Each new tier pays: a pin and a colored frame on the Boh card, +1 Pacco Boh Mini,
   and Boh Cashi (100 / 150 / 200 / 300). Each tier pays once. A tier is never taken away by the game.
   Not yet: the four tier-only accessories (art comes later, from Assunta's sketches).
   Switch: the level page sets window.BOH_TIERS_ON = true before loading this file. False = no tiers anywhere.
   The level page calls BohTiers.view(result, state, page) at the end of renderVals. That is the only hook. */
(function (W) {
  'use strict';
  if (W.BohTiers || W.BOH_TIERS_ON !== true) return;

  var TIERS = [
    { id: 'boh',    name: 'BOH!',       can: 'I can recognize familiar Italian words.',                                         color: '#C2410C', bc: 100, prof: false, colorName: 'Orange frame' },
    { id: 'unpo',   name: 'UN PO’!', can: 'I can answer simple questions about myself.',                                   color: '#15803D', bc: 150, prof: false, colorName: 'Green frame' },
    { id: 'cisono', name: 'CI SONO!',   can: 'I can ask a classmate questions and respond appropriately.',                      color: '#1D4ED8', bc: 200, prof: true,  colorName: 'Blue frame' },
    { id: 'oralso', name: 'ORA LO SO!', can: 'I can have a short, simple chat about familiar topics, using phrases I’ve practiced.', color: '#A16207', bc: 300, prof: true,  colorName: 'Gold frame' }
  ];
  /* Which units each tier needs, per level. Only Italiano 1 has tiers (Assunta, Dec 6 2026). */
  var RULES = {
    italiano1: { unpo: ['scuola', 'famiglia'], unpoMin: 70, cisono: ['cibo'] }
  };
  var LEVEL = (/\/(italiano[1-4]|ap)\//.exec(W.location.pathname) || [])[1] || '';
  var R = RULES[LEVEL];
  if (!R) return;

  var CSS =
    '.home-boh.tier-c-boh{border:3px solid #C2410C!important}.home-boh.tier-c-unpo{border:3px solid #15803D!important}' +
    '.home-boh.tier-c-cisono{border:3px solid #1D4ED8!important}.home-boh.tier-c-oralso{border:3px solid #A16207!important}' +
    '.tier-pin{align-self:flex-start;background:#fff;border:3px solid currentColor;border-radius:16px;padding:3px 10px;font-weight:800;font-size:16px;line-height:1.2}' +
    '.tier-can,.tier-next{font-size:15px;line-height:1.35;color:var(--text)}.tier-next{font-weight:700}' +
    '.btier{position:fixed;inset:0;z-index:2147483000;background:rgba(10,18,40,.55);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.btier-card{width:100%;max-width:420px;max-height:100%;overflow:auto;box-sizing:border-box;background:#fff;color:#14234B;border-radius:24px;padding:22px 20px 18px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.25)}' +
    '.btier-top{display:flex;align-items:center;gap:10px}.btier-prof{width:64px;height:64px;object-fit:contain}' +
    '.btier-h{margin:0;font-size:30px;font-weight:800;line-height:1.1}' +
    '.btier-ring{min-width:120px;height:184px;box-sizing:border-box;border-radius:24px;border:7px solid;background:#F4F6FB;display:flex;align-items:center;justify-content:center;padding:0 16px;margin-top:4px}' +
    '.btier-doll{position:relative;flex:none}.btier-doll .doll{display:block!important;animation:none!important}' +
    '.btier-pin{margin-top:-18px;position:relative;background:#fff;border:3px solid;border-radius:16px;padding:4px 12px;font-weight:800;font-size:18px}' +
    '.btier-lbl{font-size:16px;font-weight:700;margin-top:4px}.btier-name{font-size:40px;font-weight:800;line-height:1}' +
    '.btier-can{font-size:18px;line-height:1.4;max-width:330px}' +
    '.btier-rw{width:100%;box-sizing:border-box;background:#FEE5EE;border:3px solid #BC1E72;border-radius:20px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;text-align:left;margin-top:4px}' +
    '.btier-rw b{color:#BC1E72;font-size:18px}.btier-row{display:flex;justify-content:space-between;gap:10px;font-size:16px;font-weight:700}' +
    '.btier-go{all:unset;box-sizing:border-box;width:100%;text-align:center;cursor:pointer;margin-top:6px;padding:16px;border-radius:16px;background:var(--primary-bg,#2563EB);color:var(--primary-text,#fff);font-weight:800;font-size:20px}' +
    '.btier-go:focus-visible{outline:3px solid #14234B;outline-offset:3px}' +
    '.btier-by{font-size:12px;color:#4B5675;margin-top:2px}' +
    '@media (prefers-reduced-motion:no-preference){.btier-card{animation:btierPop .45s cubic-bezier(.2,1.4,.4,1)}}' +
    '@keyframes btierPop{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}';
  try { var st = document.createElement('style'); st.id = 'btier-css'; st.textContent = CSS; document.head.appendChild(st); } catch (e) {}

  function byId(id) { for (var i = 0; i < TIERS.length; i++) if (TIERS[i].id === id) return TIERS[i]; return null; }
  function data(s) { var t = s && s.tiers; return (t && typeof t === 'object') ? { got: t.got || {}, ready: t.ready || {} } : { got: {}, ready: {} }; }
  function units(s) { try { return W.btAllUnits(s) || {}; } catch (e) { return {}; } }
  function provaUnits() {
    var out = [];
    try { (W.BT_UNIT_ORDER || []).forEach(function (k) { var U = W.BT_UNITS && W.BT_UNITS[k]; if (U && (U.order || []).indexOf('prova') !== -1) out.push(k); }); } catch (e) {}
    return out;
  }
  function passed(a, k) { return ((a[k] || {}).passed || []).indexOf('prova') !== -1; }
  function strong(a, k, min) {   // passed with 70%+; a La Prova the Prof marked passed has no score, so it counts
    if (!passed(a, k)) return false;
    var b = (a[k] || {}).provaBest;
    return b === null || b === undefined || b === 0 || b >= min;
  }
  /* What the student has earned by the rules right now (ignores what was already given). */
  function earned(s) {
    var a = units(s), all = provaUnits(), e = {};
    e.boh = all.some(function (k) { return passed(a, k); });
    e.unpo = e.boh && R.unpo.every(function (k) { return strong(a, k, R.unpoMin); });
    e.cisono = e.unpo && R.cisono.every(function (k) { return passed(a, k); });
    e.oralso = e.cisono && all.length > 0 && all.every(function (k) { return passed(a, k); });
    return e;
  }
  function current(d) { var c = null; TIERS.forEach(function (t) { if (d.got[t.id]) c = t; }); return c; }
  function nextTier(d) { for (var i = 0; i < TIERS.length; i++) if (!d.got[TIERS[i].id]) return TIERS[i]; return null; }
  function today() { var n = new Date(); return n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2); }

  var busy = false, queue = [];

  /* Give one tier: pin + frame (saved in tiers.got), +1 Pacco Boh Mini, the tier's BC. Pays once. */
  function grant(page, id) {
    var s = page.state, d = data(s), t = byId(id);
    if (!t || d.got[id]) return false;
    var got = {}; for (var k in d.got) got[k] = d.got[k]; got[id] = today();
    var ready = {}; for (var r in d.ready) if (r !== id) ready[r] = d.ready[r];
    page.setState({
      tiers: { got: got, ready: ready },
      cashi: (s.cashi || 0) + t.bc,
      lifetime: (s.lifetime || 0) + t.bc,
      paccoMini: (s.paccoMini || 0) + 1
    });
    queue.push(id);
    setTimeout(showNext, 60);
    return true;
  }
  function markReady(page, id) {
    var d = data(page.state); if (d.ready[id] || d.got[id]) return;
    var ready = {}; for (var r in d.ready) ready[r] = d.ready[r]; ready[id] = today();
    page.setState({ tiers: { got: d.got, ready: ready } });
  }

  /* The tier-up card: its own full-screen layer, like the lesson celebration. */
  var layer = null, lastFocus = null;
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function close() {
    if (!layer) return;
    try { layer.remove(); } catch (e) {}
    layer = null; document.removeEventListener('keydown', onKey, true);
    try { if (lastFocus) lastFocus.focus(); } catch (e) {}
    busy = false; setTimeout(showNext, 200);
  }
  function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); close(); } }
  function showNext() {
    if (busy || layer || !queue.length) return;
    var t = byId(queue.shift()); if (!t) return;
    busy = true; lastFocus = document.activeElement;
    var base = '../assets/';
    layer = document.createElement('div');
    layer.className = 'btier';
    layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-modal', 'true'); layer.setAttribute('aria-labelledby', 'btier-h');
    layer.innerHTML =
      '<div class="btier-card">' +
        '<div class="btier-top"><img class="btier-prof" src="' + base + 'guide/bust/clap.webp" alt=""><h2 id="btier-h" class="btier-h display">Ce l’hai fatta!</h2></div>' +
        '<div class="btier-ring" style="border-color:' + t.color + '"><div class="btier-doll" aria-hidden="true"></div></div>' +
        '<div class="btier-pin" style="border-color:' + t.color + ';color:' + t.color + '">' + esc(t.name) + '</div>' +
        '<div class="btier-lbl">New tier</div>' +
        '<div class="btier-name display" style="color:' + t.color + '">' + esc(t.name) + '</div>' +
        '<div class="btier-can">' + esc(t.can) + '</div>' +
        '<div class="btier-rw"><b>Your rewards</b>' +
          '<div class="btier-row"><span>' + esc(t.name) + ' pin on Boh</span><span>New</span></div>' +
          '<div class="btier-row"><span>' + esc(t.colorName) + '</span><span>New</span></div>' +
          '<div class="btier-row"><span>Pacco Boh Mini</span><span>+1</span></div>' +
          '<div class="btier-row"><span>Boh Cashi</span><span>+' + t.bc + ' BC</span></div>' +
        '</div>' +
        '<button class="btier-go" type="button">Avanti</button>' +
        '<div class="btier-by">Boh · © 2026 Assunta Scotto</div>' +
      '</div>';
    document.body.appendChild(layer);
    /* the student's own Boh, copied the same way the lesson celebration copies it (assets/bohcelebrate.js) */
    try {
      var src = document.querySelector('.home-boh .doll') || document.querySelector('.doll');
      var slot = layer.querySelector('.btier-doll');
      if (src && slot) {
        var w = src.offsetWidth || 110, h = src.offsetHeight || 286, TH = W.innerHeight <= 600 ? 120 : 160;
        var c = src.cloneNode(true); c.classList.remove('idle');
        c.style.cssText = 'width:' + w + 'px;height:' + h + 'px;display:block;transform-origin:top left;transform:scale(' + (TH / h) + ')';
        for (var li = 0; li < c.children.length && li < src.children.length; li++) {
          var cs = getComputedStyle(src.children[li]), z = c.children[li].style;
          ['backgroundImage', 'backgroundSize', 'backgroundPosition', 'backgroundRepeat', 'backgroundBlendMode', 'webkitMaskImage', 'maskImage', 'webkitMaskSize', 'maskSize', 'webkitMaskPosition', 'maskPosition', 'filter'].forEach(function (k) { try { z[k] = cs[k]; } catch (e) {} });
        }
        slot.style.width = Math.round(w * TH / h) + 'px'; slot.style.height = TH + 'px'; slot.style.overflow = 'hidden'; slot.appendChild(c);
        layer.querySelector('.btier-ring').style.height = (TH + 24) + 'px';
      }
    } catch (e) {}
    layer.querySelector('.btier-go').addEventListener('click', close);
    document.addEventListener('keydown', onKey, true);
    try { layer.querySelector('.btier-go').focus(); } catch (e) {}
    try { if (W.__game && W.__game.sfx) W.__game.sfx('good'); } catch (e) {}
  }

  var pending = false;
  /* Called at the end of renderVals. Adds the fields for the Boh card and the Prof buttons.
     It never changes state while drawing: new tiers are given just after, on the home screen only. */
  function view(r, s, page) {
    var d = data(s), cur = current(d), nx = nextTier(d), e = earned(s);
    r.tierHas = !!cur;
    r.tierName = cur ? cur.name : '';
    r.tierCan = cur ? cur.can : '';
    r.tierPinStyle = cur ? 'color:' + cur.color : '';
    r.tierCardCls = cur ? 'tier-c-' + cur.id : '';
    r.tierNextHas = !!nx;
    r.tierNext = '';
    if (nx) {
      if (d.ready[nx.id] || (nx.prof && e[nx.id])) r.tierNext = 'Ready for ' + nx.name + ' · speak with Prof. Lo So';
      else if (nx.id === 'boh') r.tierNext = 'Next tier: BOH! · pass your first La Prova';
      else if (nx.id === 'unpo') r.tierNext = 'Next tier: UN PO’! · La Prova in Unità 2 and 3, 70% or more';
      else if (nx.id === 'cisono') r.tierNext = 'Next tier: CI SONO! · La Prova in Unità 4, then speak with Prof. Lo So';
      else r.tierNext = 'Next tier: ORA LO SO! · La Prova in every unit, then speak with Prof. Lo So';
    }

    /* Prof panel: one Confirm button for a tier that is ready. Two taps, so a slip does nothing. */
    if (r.profOpen && nx && nx.prof && (d.ready[nx.id] || e[nx.id]) && Array.isArray(r.profActions)) {
      r.profActions = r.profActions.concat([{
        t: 'Confirm ' + nx.name, sub: 'After you hear them speak. Pays the tier rewards.', cls: 'prof-act', dis: null,   /* the page leaves enabled buttons as null: false would still print disabled="false" */
        go: function () {
          if (!page.state.tierArm) { page.setState({ tierArm: true, profMsg: 'Tap again to confirm ' + nx.name + '.' }); return; }
          page.setState({ tierArm: false, profMsg: nx.name + ' confirmed.' });
          grant(page, nx.id);
        }
      }]);
    }

    /* Give game tiers and mark Prof tiers ready, once, after this draw. Home screen only. */
    if (r.isHome && !pending) {
      var todo = null;
      for (var i = 0; i < TIERS.length; i++) {
        var t = TIERS[i];
        if (d.got[t.id]) continue;
        if (!e[t.id]) break;
        todo = t; break;
      }
      if (todo && (!todo.prof || !d.ready[todo.id])) {
        pending = true;
        setTimeout(function () {
          pending = false;
          if (todo.prof) markReady(page, todo.id); else grant(page, todo.id);
        }, 0);
      }
    }
    return r;
  }

  W.BohTiers = { TIERS: TIERS, view: view, earned: earned, version: 'boh-tiers-v1' };
})(window);
