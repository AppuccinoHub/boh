/* BOH Drills with levels (boh-drill-v3): fast recall drills that teach one small step at a time.
   Created by Assunta Scotto, December 7, 2026; v3 and v3.1 December 8, 2026. Original work. (c) 2026 Assunta Scotto. All rights reserved.
   v3 (Dec 8 2026, for Il futuro Drills): page-set wording (cfg.sub, cfg.typeHint), an optional Learn it! step per level
   (lv.teach = [{ line, html, hear, pose }]), the accent rule (a missing accent is not wrong: right + a reminder; e / è stays strict),
   and a drawn lock in place of the lock emoji. Pages without these settings work as before.
   v3.1 (Dec 8 2026): a card may carry its own spoken text (c.say); the shown text (c.full) stays the same.
   say() never speaks symbols: arrows and dashes are removed, a slash or a middle dot becomes a pause.
   v3.2 (Dec 10 2026): La Tabella, a help chart on every drill screen (cfg.help = [{ title, pose, html, line }]).
   It opens over the screen, the round clock pauses while it is open, and it closes back to the same card.
   Also v3.2: small slips are never wrong (extra or missing spaces, a dash, a final period); a card seen again keeps its
   question ("Again · who is it?"); a level's cards(mode) may give Type it! its own cards.
   v3.3 (Dec 11 2026, for Italiano 2 -are Drills): a card may carry c.ask, one plain direction shown under the card
   ("Tap the noi form of parlare." / "Type the noi form of parlare."). Cards without it look as before.
   v3.4 (Dec 11 2026, for the song unit Adesso lo so!): a page may give a song (cfg.song = { src }). A card may carry
   c.clip = [start, end] in seconds: the card shows Play it + Slower, the clip plays once when the card opens, and the clip
   (not the voice) plays again after the answer. A Learn it! card may carry t.clip too; its lines marked data-at / data-to
   light up while they are sung. Cards and pages without a clip work exactly as before (the voice speaks c.say or c.full).
   v3.6 (Dec 11 2026): fit-to-screen for the Promethean board and Chromebooks (see fitter below). Phones unchanged.
   v3.7 (Dec 11 2026, Assunta: the level list "looks zoomed out" and is cut off on her laptop): menus are never shrunk;
   on landscape screens (laptop, Chromebook, board) the level list is two columns (Prof. Lo So + Next button | levels + My work)
   so it fits at full size; a zoomed screen always fills the window and scrolls instead of being cut off.
   v3.5 (Dec 11 2026, Assunta: "auto go" + work to post on Google Classroom, "so they don't cheat"):
   - Auto-advance: Sort it! ends -> 3 s score -> Type it! starts; Type it! ends -> the next level starts
     (Learn it! first when the level has it and it was not seen). Under 80% in Sort it!: Type it!, then Sort it! again.
     "Go now" skips the wait; "All levels" stops it. After the last level: My work opens by itself.
   - My work: the student's real name (typed once, then locked; only teacher preview can change it), the drill, the date,
     the levels passed, and every round played TODAY with its clock time, score, first-try % and time.
     Copy my work (for Google Classroom) and Save picture. The report is written by the game; it cannot be typed into.
   - Anti-cheat (a browser-only game cannot be cheat-proof; this makes cheating hard and visible):
     a check code made from the whole report (BohDrill.code; teacher checker page drills/check/ says Valid or Edited);
     every saved round carries its own seal, a round changed in storage shows "changed"; rounds faster than a person
     can read are flagged "very fast"; teacher-preview rounds say TEACHER PREVIEW and the report says NOT VALID.
   v3.8 (Dec 11 2026, Assunta, approved mockup v5): the BOH finish screen. When every level is passed, the level list becomes the
   finish screen: the student's own Boh in their outfit, locked name, finish date and time, the My work check code, timbro stamps
   (mastery ink), Best and Last times, play dots, Next unit. "Replay a level" opens the old level list.
   v3.9 (Dec 11 2026, for Italiano 1 · Ciao!): optional pace (cfg.pace = n, cards marked hard: true): each hard card is followed by
   n easier ones. The box number gets its own space above the word. Optional auto Tabella (cfg.autoTab, lv.tab = card number):
   opens by itself the first time a level is opened. Pages without these settings work as before.
   v3.11 (Dec 15 2026, Assunta, approved mockup "Adesso lo so whole song"): optional whole song (cfg.whole = { lines, starts, parts: [[name,
   first line]], en: [numbers of the English lines] }, needs cfg.song). The level list gets one button, Play the whole song: the song plays start to finish, one part
   of the lyrics at a time, and each line lights up while it is sung. No score, no BC. Pages without cfg.whole work exactly as before.
   Also v3.11, optional: cfg.spread = true (the choices are mixed again every time a card opens, also when a missed card comes back, and with 3 or
   more choices the right one never sits in the same spot twice in a row); a card may carry c.fresh() (new choices each time it opens) and c.wide
   (long choices, one per row on phones); lv.only = 'sort' (a level with choices only, no Type it!).
   Boh. Created by Assunta Scotto, 2026. (v3.10 is the number used by the Dec 12 "fixes-3branch" job.)
   v3.12 (Dec 16 2026, Assunta, for Adesso lo so!), optional: cfg.rounds = true (each replay is a new round: lv.cards(mode, round) gets the round
   number, 1 + the rounds of that level and game already passed with 80%, read from the sealed log, so nothing new is stored);
   cfg.quiet = true (after a right answer the voice or the song does not play again; after a wrong one it does).
   Pages without these settings work exactly as before. Boh. Created by Assunta Scotto, 2026.
   v3.13 (Dec 17 2026, Assunta, for the two songs), optional:
   cfg.song.voice = 'file.mp3' (the same song with the singing only, no music: a small "Hard to hear? Voice only" button; the file loads only when it is asked for);
   c.after = [start, end] (another line of the song, played once after a right answer: Botta e risposta, the song sings the answer back);
   step cards, c.step = { part, parts, name, lines, n, last } (Line up the song: tap the mixed-up lines in order; lv.keep = true keeps the order of the cards;
   lv.game and lv.hint name the game; a wrong tap never ends the card: first miss = listen again, second miss = the right line turns pink, and 2 easy
   cards come after that part). Pages without these settings work exactly as before. Boh. Created by Assunta Scotto, 2026.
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
  function tidy(s) { return norm(s).replace(/[\s\-\u2010-\u2015.,!?;:]+/g, ''); }   /* v3.2: spaces, dashes and end marks never count */
  function norm(s) { return String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim(); }
  function clock(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function pickOne(a) { return a[Math.floor(Math.random() * a.length)]; }
  var BOOK = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" style="flex:none"><path d="M3 4.5C5.5 3.5 8 3.6 10 5c2-1.4 4.5-1.5 7-.5v11c-2.5-1-5-.9-7 .5-2-1.4-4.5-1.5-7-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 5v11" stroke="currentColor" stroke-width="1.8"/></svg>';
  /* La Tabella look, defined once here for every drill page (v3.2) */
  var TAB_CSS = '.dr-boxes .dr-box{padding:24px 10px 10px}' +   /* v3.9: the box number never sits on top of a long word */
    '.dr-tab-btn{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:6px 14px;border-radius:999px;border:2px solid var(--pop);background:var(--card);color:var(--pop);font:inherit;font-weight:800;font-size:15px;cursor:pointer;white-space:nowrap}' +
    '.dr-tab-btn:hover{background:var(--pop-tint)}' +
    '.dr-tab-wrap{position:fixed;inset:0;z-index:50;max-width:none;margin:0;font-family:inherit;background:rgba(10,18,31,.55);display:flex;align-items:flex-end;justify-content:center;padding:0}' +
    '.dr-tab-wrap[hidden]{display:none}' +
    '.dr-tab{background:var(--bg);color:var(--text);width:100%;max-width:640px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:14px 16px 18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 -8px 30px rgba(0,0,0,.25)}.dr-tab>*{flex:none}' +
    '@media (min-width:700px){.dr-tab-wrap{align-items:center}.dr-tab{border-radius:22px}}' +
    '.dr-tab-top{display:flex;align-items:center;gap:10px}.dr-tab-top b{font-size:22px;flex:1}' +
    '.dr-tab-paused{font-size:13px;font-weight:800;color:var(--mut)}' +
    '.dr-tab-x{min-height:44px;padding:6px 16px;border-radius:999px;border:2px solid var(--line2);background:var(--card);color:var(--text);font:inherit;font-weight:800;cursor:pointer}' +
    '.dr-tab-tabs{display:flex;gap:8px;overflow-x:auto}.dr-tab-tabs button{flex:none;min-height:44px;padding:6px 14px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--text);font:inherit;font-weight:800;font-size:15px;cursor:pointer}' +
    '.dr-tab-tabs button.on{border-color:var(--pop);background:var(--pop);color:var(--pop-text)}' +
    '.dr-tab-pg{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}' +
    '.dr-tab-head{display:flex;align-items:center;gap:10px}.dr-tab-head h2{margin:0;font-size:24px;line-height:1.15}' +
    '.dr-tab-bust{flex:none;width:56px;height:56px;border-radius:50%;background-size:cover;background-position:center top;background-color:var(--pop-tint)}' +
    '.dr-tab-t{width:100%;border-collapse:collapse;font-size:18px}.dr-tab-t th,.dr-tab-t td{padding:5px 8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}' +
    '.dr-tab-t thead th{font-size:14px;color:var(--mut)}.dr-tab-t tbody th{color:var(--mut);font-size:16px;white-space:nowrap}.dr-tab-t b{color:var(--pop)}.dr-tab-t small{color:var(--mut)}' +
    '.dr-tab-line{margin:0;font-size:16px;font-weight:700;line-height:1.45}.dr-tab-line b{color:var(--pop)}' +
    '.dr-ask{margin:0;font-size:18px;font-weight:700;line-height:1.35;text-align:center}.dr-ask b{color:var(--pop);font-weight:800}' +
    '.dr-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '.dr-tab-nav{display:flex;gap:10px}.dr-tab-nav button{flex:1;min-height:52px}' +
    '.dr-clip{display:flex;gap:10px;width:100%;justify-content:center;flex-wrap:wrap}.dr-clip button{min-height:56px;min-width:132px;font-size:18px}' +
    '.dr-slow[aria-pressed=true]{background:var(--pop);color:var(--pop-text);border-color:var(--pop)}' +
    '[data-at]{transition:color .15s,transform .15s;transform-origin:center}[data-at].is-sing{color:var(--pop);transform:scale(1.06)}' +
    '.dr-work-t{margin:0;white-space:pre-wrap;word-break:break-word;font:600 15px/1.5 Manrope,system-ui,sans-serif;user-select:text;-webkit-user-select:text}' +
    '.dr-work-btn{width:100%}.dr-copied:empty{display:none}.dr-auto small{font-weight:700;opacity:.85;margin-left:6px}' +
    '.dr-name{display:flex;flex-direction:column;gap:10px}.dr-name label{font-weight:800}.dr-name-err{margin:0;color:var(--pop);font-weight:800}.dr-name-err:empty{display:none}' +
    'html.dr-fit,html.dr-fit body{overflow-x:hidden}' +
    '.dr-menu,.dr-menu-l,.dr-menu-r{display:flex;flex-direction:column;gap:10px}' +
    '@media (min-width:800px) and (min-aspect-ratio:23/20){.lz.dr-wide{max-width:960px}' +
    '.dr-menu{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:12px 26px;align-items:center}' +
    '.dr-menu-l .lz-stage{flex-direction:column;align-items:center;text-align:center}.dr-menu-l .lz-bust{width:170px;height:186px}' +
    '.dr-menu-l .lz-bub:before{display:none}.dr-menu-r .lz-map{grid-auto-flow:row}}' +
    '.lz-top .dr-tab-btn{margin-left:auto}@media (max-width:420px){.dr-tab-btn{padding:6px 11px;font-size:14px}.dr-tab-la{display:none}}';
  function bust(p) { return 'style="background-image:url(' + GUIDE + 'bust/' + p + '.webp)"'; }

  /* v4 finish screen (Assunta, Dec 11 2026, approved mockup v5): when every level is passed, the level list becomes the BOH finish screen.
     The student's OWN Boh in their outfit + locked name + finish date and time + the same check code as My work (so a borrowed
     screenshot shows someone else's Boh, name and code). Timbro stamps per level: ink = mastery level (FATTO teal, ESPERTO purple,
     MAESTRO navy + star); a Drills level goes up one mastery level each time a replay beats the best time (80% or more).
     Best and Last time, dots = times played (3 dots, then xN). One main button: Next unit. (c) 2026 Assunta Scotto. All rights reserved. */
  var ASSETS = GUIDE.replace(/guide\/$/, '');
  var FIN_CSS =
    '.df{display:flex;flex-direction:column;gap:14px}.df-l,.df-r{display:flex;flex-direction:column;gap:12px}.df-l .lz-btn{width:100%;justify-content:center;text-align:center}' +
    '.df-me{background:var(--card);border:2px solid var(--text);border-radius:18px;padding:14px}' +
    '.df-who{display:flex;align-items:flex-end;justify-content:center;gap:4px}' +
    '.df-boh{width:96px;height:250px;flex:none;display:flex;align-items:flex-end;justify-content:center}' +
    '.df-boh img{max-height:250px;max-width:110px}' +
    '.df-prof{width:86px;height:94px;background-size:contain;background-repeat:no-repeat;background-position:bottom center;flex:none}' +
    '.df-hi{text-align:center;margin-top:8px}.df-hi h2{margin:0;font-size:24px;line-height:1.2}.df-hi p{margin:4px 0 0;font-size:16px;font-weight:700}' +
    '.df-id{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:12px;padding-top:10px;border-top:2px solid var(--line);text-align:center}' +
    '.df-id span{display:block;font-size:12px;font-weight:700;color:var(--mut)}.df-id b{display:block;font-size:15px;font-weight:800;word-break:break-word}' +
    '.df-id .df-code{font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:.5px}' +
    '.df-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;list-style:none;margin:0;padding:0}' +
    '.df-grid li:last-child:nth-child(odd){grid-column:1/-1}' +
    '.df-st{width:100%;min-height:44px;background:var(--card);border:3px solid var(--ink);border-radius:14px;padding:10px 8px;text-align:center;color:var(--text);font:inherit;cursor:pointer;transform:rotate(var(--tilt,0deg))}' +
    '.df-st:hover,.df-st:focus-visible{transform:none}' +
    '.df-st b{display:block;font-size:17px;font-weight:800}' +
    '.df-st .df-t{display:block;font-size:13px;font-weight:700;color:var(--mut);margin-top:2px;line-height:1.35}.df-t span{display:block;white-space:nowrap}' +
    '.df-id b span{display:block;white-space:nowrap}' +
    '@media (max-width:759px){.df-boh{width:76px;height:196px}.df-boh .doll{zoom:.78}.df-boh img{max-height:196px}.df-prof{width:70px;height:76px}}' +
    '.df-dots{display:flex;gap:5px;justify-content:center;align-items:center;margin-top:6px;font-size:12px;font-weight:800;color:var(--ink)}' +
    '.df-dots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.df-dots i.on{background:var(--ink)}' +
    '.df-word{display:block;margin-top:6px;font-size:12px;font-weight:800;letter-spacing:1px;color:var(--ink)}' +
    '.df-m1{--ink:#0F6E56}.df-m2{--ink:#534AB7}.df-m3{--ink:#14213D}' +
    '[data-theme="dark"] .df-m1{--ink:#5DCAA5}[data-theme="dark"] .df-m2{--ink:#AFA9EC}[data-theme="dark"] .df-m3{--ink:#F2C14E}' +
    '.df-replay{background:none;border:0;padding:8px;color:var(--tap);font:inherit;font-weight:700;font-size:15px;text-decoration:underline;cursor:pointer;align-self:center;min-height:44px}' +
    '.df-tip{margin:0;text-align:center;font-size:13px;font-weight:700;color:var(--mut)}' +
    '@media (min-width:760px) and (orientation:landscape){.df{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:16px 26px;align-items:start}' +
    '.df-l .lz-btn{margin-top:2px}}' +
    '@media (prefers-reduced-motion:reduce){.df-st{transform:none}}';
  /* v3.11 whole song look; added to the page only when cfg.whole is set */
  var WHOLE_CSS =
    '.dw .dr-tab-btn{display:none}.dw-play{flex:1;display:flex;flex-direction:column;gap:12px}' +
    '.dw-ly{flex:1;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:12px 10px;display:flex;flex-direction:column;justify-content:center;text-align:center}' +
    '.dw-ly h2{margin:0 0 6px;font-size:17px;font-weight:800;color:var(--mut)}' +
    '.dw-ly p{margin:0;font-size:22px;font-weight:800;line-height:1.2;padding:5px 2px;border-radius:12px}' +
    '.dw-ly p.is-now{background:var(--pop);color:var(--pop-text)}' +
    '.dw-side{display:flex;flex-direction:column;gap:12px}.dw-side .lz-bust{display:none}.dw-row{display:flex;gap:10px}.dw-row button{flex:1;min-height:52px;font-size:18px}' +
    '.dw-pos{margin:0}.dw-end .lz-col{max-width:420px;width:100%;align-self:center}.dw-end{flex:1;justify-content:center}' +
    '@media (max-width:799px){.dr-menu.has-whole .lz-bust{width:128px!important;height:139px!important}.dr-menu.has-whole .lz-bub,.dr-menu.has-whole .lz-bub *{margin-bottom:0;font-size:18px!important}.dr-menu.has-whole,.dr-menu.has-whole>div{gap:8px}}' +
    '@media (max-width:799px) and (max-height:700px){.dr-menu.has-whole .lz-bust{width:76px!important;height:82px!important}.dr-menu.has-whole .lz-bub,.dr-menu.has-whole .lz-bub *{font-size:16px!important;padding:7px 11px}.dw-ly{padding-block:6px}.dw-ly p{font-size:20px;padding-block:3px}}' +
    '@media (min-width:800px) and (min-aspect-ratio:23/20){.dw-play{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.3fr);gap:26px;align-items:stretch}' +
    '.dw-side{order:-1;justify-content:center;align-items:center}.dw-side .lz-bust{display:block;width:190px;height:206px}.dw-row{flex-direction:column;width:100%}.dw-ly p{font-size:28px}}';
  var lookWait = [];
  function withLook(fn) {   /* loads the shared Boh drawing (bohlook.css + bohfit.css + bohlook.js) once, only when the finish screen needs it */
    if (W.BohLook) { fn(); return; }
    lookWait.push(fn); if (lookWait.length > 1) return;
    if (!D.getElementById('dr-look-css')) { var l = D.createElement('link'); l.id = 'dr-look-css'; l.rel = 'stylesheet'; l.href = ASSETS + 'bohlook.css?v=20261114b'; D.head.appendChild(l); }
    if (!D.getElementById('dr-fit-css')) { var f = D.createElement('link'); f.id = 'dr-fit-css'; f.rel = 'stylesheet'; f.href = ASSETS + 'bohfit.css?v=20261114b'; D.head.appendChild(f); }   /* outfit fit: hides the painted-on clothes under an outfit, same file as the hub (fixed Dec 18 2026) */
    var s = D.createElement('script'); s.src = ASSETS + 'bohlook.js?v=20261114b';
    s.onload = s.onerror = function () { var a = lookWait; lookWait = []; a.forEach(function (f) { try { f(); } catch (e) {} }); };
    D.head.appendChild(s);
  }
  function profile() { try { var p = JSON.parse(W.localStorage.getItem('boh_profile_v1') || 'null'); return p && p.bohBase ? p : null; } catch (e) { return null; } }
  function niceWhen(d, t) {   /* '2026-12-11', '14:46' -> 'Dec 11 · 2:46 PM' */
    var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], p = String(d || '').split('-'), q = String(t || '').split(':');
    if (p.length !== 3 || q.length !== 2) return '–';
    var h = +q[0], ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
    return '<span>' + M[(+p[1] || 1) - 1] + ' ' + (+p[2]) + '</span><span>' + h + ':' + q[1] + ' ' + ap + '</span>';
  }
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
  /* v3.5 check code: the same function the teacher checker page uses (BohDrill.code). Spaces and case never count. */
  var SALT = 'boh-drill-check-v1 (c) 2026 Assunta Scotto';
  function hash(s) {
    var h1 = 0xdeadbeef ^ 0x2026, h2 = 0x41c6ce57 ^ 0x1207, i, ch;
    for (i = 0; i < s.length; i++) { ch = s.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }
  function code(body) {
    var n = hash(SALT + '|' + String(body || '').toLowerCase().replace(/[\s\u00a0]+/g, '')), a = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', o = '';
    for (var i = 0; i < 8; i++) { o += a.charAt(n % 31); n = Math.floor(n / 31); }
    return o.slice(0, 4) + '-' + o.slice(4);
  }
  function seal(e) { return code([e.d, e.t, e.lv, e.m, e.ok, e.of, e.ms, e.pv ? 1 : 0, e.k].join('|')).replace('-', ''); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function hm() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  var NAME_KEY = 'boh_drill_name_v1';   /* one real name for every Drills page */
  function getName() { try { return (W.localStorage.getItem(NAME_KEY) || '').trim(); } catch (e) { return ''; } }
  function bare(s) { return norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }   /* the word with its accents taken off */
  function bravo() {
    try { var p = JSON.parse(W.localStorage.getItem('boh_profile_v1') || 'null'); if (p && p.bohBase) return p.bohBase === 'm' ? 'Bravissimo!' : 'Bravissima!'; } catch (e) {}
    return 'Bravissimo!';
  }

  /* v3.6 (Dec 11 2026, Assunta: "on the board I have to zoom out to see everything; it must fill the screen so the kids
     in the back can see it"): fit-to-screen for classroom screens (Promethean board, Chromebook, laptop).
     On a landscape screen at least 800 px wide and 500 px tall, each screen is enlarged until it fills the screen's height (no fixed top
     size, so a 4K board fills too), or shrunk just enough so nothing falls below the bottom (cards down to 0.7x; menus stop at 0.85x and may scroll a little). Phones and upright screens are never changed.
     Inside one screen it only ever shrinks (an answer appearing never makes the page jump bigger). */
  function fitter(root) {
    var z = 1, on = false, raf = 0, grow = true, MINZ = 0.85;   /* never smaller than 0.85x: a long menu may scroll a little */
    function apply() {
      raf = 0;
      var w = W.innerWidth, h = W.innerHeight, tab = D.querySelector('.dr-tab');
      if (!(w >= 800 && h >= 500 && w > h * 1.15)) {   /* phones (also held sideways) and upright screens: unchanged */
        if (on) { root.style.zoom = ''; root.style.height = ''; root.style.minHeight = ''; if (root.firstElementChild) root.firstElementChild.style.minHeight = ''; D.documentElement.classList.remove('dr-fit'); if (tab) tab.style.zoom = ''; on = false; z = 1; }
        grow = false; return;
      }
      var box = root.firstElementChild || root;
      MINZ = root.querySelector('.lz-map') ? 1 : 0.7;   /* v3.7: a menu is never shrunk (it is two columns on these screens and scrolls if it must) */   /* menus: never below 0.85x (may scroll); cards and lessons: down to 0.7x so their buttons show */   /* the page box (.lz) is stretched to the screen: measure its content */
      root.style.zoom = '1'; root.style.height = ''; root.style.minHeight = '0'; box.style.minHeight = '0';
      var ch = box.getBoundingClientRect().top + (W.scrollY || 0) + box.scrollHeight + 8;   /* space above the box counts too */
      if (root.querySelector('.dr-card') && !root.querySelector('.lz-fb')) ch += 130;   /* room for the answer box */
      var nz = Math.min(h * 0.97 / Math.max(ch, 1), w * 0.96 / Math.max(box.getBoundingClientRect().width, 320), 6);
      nz = Math.max(MINZ, Math.round(nz * 100) / 100);
      if (on && !grow && nz > z) nz = z;
      z = nz; on = true; grow = false;
      root.style.zoom = String(z); D.documentElement.classList.add('dr-fit');
      for (var k = 0; k < 3; k++) {   /* parts sized by the screen (like Prof. Lo So) grow twice: check the real bottom and shrink to fit */
        var bot = box.getBoundingClientRect().bottom + (W.scrollY || 0), room = h * 0.98;
        if (root.querySelector('.dr-card') && !root.querySelector('.lz-fb')) room -= 130 * z;
        if (bot <= room || z <= MINZ) break;
        z = Math.max(MINZ, Math.floor(z * room / bot * 100) / 100); root.style.zoom = String(z);
      }
      root.style.height = Math.ceil(h / z) + 'px';   /* v3.7: the zoomed page still fills the window exactly, so it scrolls instead of being cut off */
      if (tab) {   /* La Tabella: as big as the page, but never taller than the screen */
        tab.style.zoom = '1'; var th = Math.min(tab.scrollHeight, h * 0.92);
        tab.style.zoom = th > 0 ? String(Math.max(0.7, Math.min(z, 3, Math.round(h * 0.94 / th * 100) / 100))) : '';
      }
    }
    function soon(newScreen) { if (newScreen) grow = true; if (!raf) raf = W.requestAnimationFrame(apply); }
    try {
      new W.MutationObserver(function (rs) { var ns = false; for (var i = 0; i < rs.length; i++) if (rs[i].target === root) ns = true; soon(ns); })
        .observe(D.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'class'] });
    } catch (e) {}
    D.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG') soon(false); }, true);   /* a picture finished loading: measure again */
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { soon(true); });
    W.addEventListener('resize', function () { soon(true); });
    W.addEventListener('orientationchange', function () { soon(true); });
    soon(true);
  }

  /* v3.13: voice only and Line up the song (added to the page only when a page uses them) */
  var V13_CSS = '.dr-vo{display:block;margin:0 auto;min-height:44px;padding:8px 16px;border-radius:999px;border:2px solid transparent;background:transparent;color:var(--tap);font:inherit;font-weight:800;font-size:17px;text-decoration:underline;text-underline-offset:4px;cursor:pointer}' +
    '.dr-vo[aria-pressed="true"]{background:var(--tag);border-color:var(--prog);color:var(--text);text-decoration:none}' +
    '.dr-steps{display:flex;flex-direction:column;gap:10px}.dr-steps .dr-card{padding:12px}' +
    '.dr-slots{list-style:none;margin:0;padding:0;display:grid;gap:6px}.dr-slots li{display:flex;align-items:center;gap:10px;min-height:44px;border-radius:13px;border:2px dashed var(--line2);padding:5px 12px;font-size:18px;font-weight:800}' +
    '.dr-slots li span{flex:none;width:26px;height:26px;border-radius:50%;background:var(--soft);color:var(--text);display:grid;place-items:center;font-size:16px}' +
    '.dr-slots li.full{border:2px solid var(--ok-line);background:var(--ok-bg);color:var(--ok-text)}.dr-slots li.nx{border:3px solid var(--pop)}.dr-slots li.nx span{background:var(--pop);color:var(--pop-text)}' +
    '.dr-tiles{display:grid;gap:8px}.dr-tiles .lz-opt{min-height:50px;font-size:18px}.dr-tiles .lz-opt.was{border-color:var(--line2);color:var(--mut)}.dr-tiles .lz-opt.help{border:3px solid var(--pop);background:var(--pop-tint);color:var(--pop)}' +
    ':root[data-theme="dark"] .dr-tiles .lz-opt.help{color:var(--text)}' +
    '.dr-steps .lz-fb{min-height:54px;font-size:17px}' +
    '@media (min-width:800px) and (orientation:landscape){.lz:has(.dr-steps){max-width:900px}.dr-steps{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start}}' +
    '@media (min-width:800px) and (orientation:landscape){.lz:has(>.dr-teach){max-width:1000px;display:grid;grid-template-columns:5fr 6fr;column-gap:22px;align-content:start;align-items:center}.lz:has(>.dr-teach)>*{grid-column:1/-1}.lz>.dr-teach{grid-column:2;grid-row:2/span 4;align-self:stretch;justify-content:center}.lz:has(>.dr-teach)>.lz-stage,.lz:has(>.dr-teach)>button{grid-column:1}}' +
    '@media (max-width:799px) and (max-height:700px){.dr-slots{gap:4px}.dr-slots li{min-height:34px;padding:2px 10px}.dr-tiles{gap:6px}.dr-tiles .lz-opt{min-height:44px;padding:6px 10px}.dr-steps{gap:8px}.dr-steps .dr-card{padding:6px 10px 2px}.dr-steps .dr-vo{margin-top:0}.dr-steps .dr-play,.dr-steps .dr-slow{min-height:46px;padding-top:6px;padding-bottom:6px}.dr-steps .lz-fb{min-height:44px;padding-top:4px;padding-bottom:4px}.dr-steps .dr-ask{margin:0}.lz:has(.dr-boxes):has(.dr-next) .dr-vo,.lz:has(.dr-type):has(.dr-next) .dr-vo{display:none}}';
  function mount(root, cfg) {
    fitter(root);
    if (!D.getElementById('dr-tab-css')) { var cs = D.createElement('style'); cs.id = 'dr-tab-css'; cs.textContent = TAB_CSS; D.head.appendChild(cs); }
    if (cfg.whole && !D.getElementById('dr-whole-css')) { var ws = D.createElement('style'); ws.id = 'dr-whole-css'; ws.textContent = WHOLE_CSS; D.head.appendChild(ws); }
    if (((cfg.song && cfg.song.voice) || cfg.levels.some(function (x) { return x.keep; })) && !D.getElementById('dr-v13-css')) { var vs = D.createElement('style'); vs.id = 'dr-v13-css'; vs.textContent = V13_CSS; D.head.appendChild(vs); }
    if (!D.getElementById('dr-fin-css')) { var fs = D.createElement('style'); fs.id = 'dr-fin-css'; fs.textContent = FIN_CSS; D.head.appendChild(fs); }
    var KEY = cfg.key, PROF = /[?&]prof=1\b/.test(W.location.search || '');
    var st = load();
    function load() { var o = null; try { o = JSON.parse(W.localStorage.getItem(KEY) || 'null'); } catch (e) {} return o && typeof o === 'object' ? o : {}; }
    function save() { try { W.localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
    if (!Array.isArray(st.log)) st.log = [];   /* v3.5: every finished round, sealed */
    ['best', 'done', 'pass', 'miss'].forEach(function (k) { if (!st[k] || typeof st[k] !== 'object') st[k] = {}; });
    if (!(st.earned >= 0)) st.earned = 0;
    function pay(n) {
      if (!(n > 0)) return 0;
      try { var c = parseInt(W.localStorage.getItem(cfg.inbox) || '0', 10) || 0; W.localStorage.setItem(cfg.inbox, String(c + n)); } catch (e) { return 0; }
      st.earned += n; return n;
    }
    var L = cfg.levels, R = null, timer = null, sel = null, autoT = null;
    /* v3.4: the song, one audio for the whole page; a clip plays [start, end] of it */
    var SONG = null, songEnd = null, songRate = 1, songT = null, songN = 0;   /* songN: v3.11, the newest play request wins */
    if (cfg.song && cfg.song.src) { try { SONG = new W.Audio(cfg.song.src); SONG.preload = 'auto'; } catch (e) { SONG = null; } }
    function clipOK(x) { return !!(SONG && x && x.length === 2 && x[1] > x[0]); }
    function songTick() {
      if (!SONG) return;
      var t = SONG.currentTime, on = !SONG.paused;
      if (songEnd != null && t >= songEnd) { SONG.pause(); songEnd = null; on = false; }
      var els = root.querySelectorAll('[data-at]');
      for (var k = 0; k < els.length; k++) { var a = +els[k].getAttribute('data-at'), b = +els[k].getAttribute('data-to'); els[k].classList.toggle('is-sing', on && t >= a && t < b); }
      if (!on && songEnd == null && songT) { W.clearInterval(songT); songT = null; }
    }
    function clip(x) {
      if (!clipOK(x)) return false;
      var my = ++songN;
      try {
        if (W.speechSynthesis) W.speechSynthesis.cancel();
        SONG.pause(); SONG.playbackRate = songRate; songEnd = x[1];
        if (SONG.readyState >= 1) SONG.currentTime = x[0];
        else {   /* not loaded yet: start silent (keeps the tap's permission to play), jump to the line, then unmute */
          SONG.muted = true;
          SONG.addEventListener('loadedmetadata', function jump() { SONG.removeEventListener('loadedmetadata', jump); if (my !== songN) return; SONG.currentTime = x[0];
            SONG.addEventListener('seeked', function on() { SONG.removeEventListener('seeked', on); SONG.muted = false; }); });
        }
        var pr = SONG.play(); if (pr && pr.catch) pr.catch(function () { songEnd = null; SONG.muted = false; });
        if (!songT) songT = W.setInterval(songTick, 80);
      } catch (e) { return false; }
      return true;
    }
    function hush() { if (SONG) { try { SONG.pause(); } catch (e) {} songEnd = null; songTick(); } }

    /* v3.13: the singing only. Same element, other file, so a phone keeps its permission to play. */
    var voOn = false;
    function voBtn() { return SONG && cfg.song.voice ? '<button type="button" class="dr-vo" data-a="vo" aria-pressed="' + voOn + '">' + voText() + '</button>' : ''; }
    function voText() { return voOn ? 'Voice only is on' : 'Hard to hear? Voice only'; }
    function voLabel() { var b = root.querySelector('.dr-vo'); if (b) { b.setAttribute('aria-pressed', String(voOn)); b.textContent = voText(); } }
    function voSet(on) {
      var t = SONG.currentTime, rate = SONG.playbackRate;
      songN++; songEnd = null; try { SONG.pause(); } catch (e) {}
      voOn = on; SONG.src = on ? cfg.song.voice : cfg.song.src; SONG.load(); voLabel();
      return { t: t, rate: rate };
    }
    function voTap() {
      var w = whOn(), was = voSet(!voOn), my = songN;
      if (w) {   /* the whole song goes on from the same spot */
        SONG.muted = true;
        SONG.addEventListener('loadedmetadata', function jump() { SONG.removeEventListener('loadedmetadata', jump); if (my !== songN) return; SONG.currentTime = was.t; SONG.playbackRate = was.rate;
          SONG.addEventListener('seeked', function on() { SONG.removeEventListener('seeked', on); SONG.muted = false; }); });
        whPlay(); return;
      }
      var c = R && R.q ? R.q[R.i] : null, k = root.querySelector('[data-a="thear"]'), t = !c && k && sel != null && L[sel].teach ? L[sel].teach[+k.getAttribute('data-k')] : null;
      if (c && !R.locked) clip(c.clip); else if (t) clip(t.clip);
    }
    if (SONG && cfg.song.voice) SONG.addEventListener('error', function () { if (voOn) voSet(false); });   /* no voice file: back to the music */

    /* ------------------------------------------------ v3.11: the whole song, start to finish */
    var WH = cfg.whole && SONG && cfg.whole.starts && cfg.whole.starts.length === cfg.whole.lines.length ? cfg.whole : null, whPart = -1, whLine = -2;
    function whFirst(k) { for (var i = WH.parts[k][1]; i < WH.starts.length; i++) if (WH.starts[i] != null) return WH.starts[i]; return Infinity; }
    function whOn() { return !!root.querySelector('.dw-ly'); }
    function whShow(k) {
      whPart = k; whLine = -2;
      var a = WH.parts[k][1], b = k + 1 < WH.parts.length ? WH.parts[k + 1][1] : WH.lines.length, h = '<h2>' + esc(WH.parts[k][0]) + '</h2>';
      for (var i = a; i < b; i++) h += '<p data-w="' + i + '" lang="' + ((WH.en || []).indexOf(i) !== -1 ? 'en' : 'it') + '">' + esc(WH.lines[i]) + '</p>';
      root.querySelector('.dw-ly').innerHTML = h;
      var ds = root.querySelectorAll('.dw-dots i'); for (var d = 0; d < ds.length; d++) ds[d].className = d < k ? 'on' : d === k ? 'cur' : '';
    }
    function whTick() {
      if (!whOn()) return;
      var t = SONG.currentTime, n = -1, p = 0, i;
      for (i = 0; i < WH.starts.length; i++) if (WH.starts[i] != null && WH.starts[i] - 0.1 <= t) n = i;
      while (p + 1 < WH.parts.length && whFirst(p + 1) - 0.35 <= t) p++;   /* the next part comes up just before its first line */
      if (p !== whPart) whShow(p);
      if (n !== whLine) {
        whLine = n;
        var ps = root.querySelectorAll('.dw-ly p'); for (i = 0; i < ps.length; i++) ps[i].classList.toggle('is-now', +ps[i].getAttribute('data-w') === n);
      }
    }
    function whLoop() { if (!whOn()) return; whTick(); W.requestAnimationFrame(whLoop); }
    function whLabel() { var b = root.querySelector('[data-a="wpause"]'); if (b) b.textContent = SONG.paused ? 'Play' : 'Pause'; }
    function whPlay() {
      var m = root.querySelector('.dw-pos'); if (m) m.textContent = '';
      var pr = SONG.play(); if (pr && pr.catch) pr.catch(function (e) { whLabel(); if (e && e.name === 'AbortError') return; var q = root.querySelector('.dw-pos'); if (q) q.textContent = 'The song did not start. Tap Play.'; });
    }
    function whole() {
      if (!WH) return;
      stop(); sel = null; R = null; songN++; songEnd = null;
      var most = 0; WH.parts.forEach(function (x, k) { most = Math.max(most, (k + 1 < WH.parts.length ? WH.parts[k + 1][1] : WH.lines.length) - x[1]); });
      draw(top('The whole song', true) +
        '<div class="lz-dots dw-dots" aria-hidden="true">' + WH.parts.map(function () { return '<i></i>'; }).join('') + '</div>' +
        '<div class="dw-play"><section class="dw-ly" aria-label="The words of the song"></section>' +
        '<div class="dw-side"><div class="lz-bust" role="img" aria-label="Prof. Lo So singing" ' + bust('mic') + '></div>' +
        '<div class="dw-row"><button type="button" class="lz-btn" data-a="wpause">Pause</button><button type="button" class="lz-ghost" data-a="whole">Start over</button></div>' + voBtn() + '</div></div>' +
        '<p class="lz-note dw-pos" role="status"></p>');
      root.firstElementChild.classList.add('dr-wide', 'dw');
      /* keep the height of the longest part, so the buttons never move */
      for (var k = 0; k < WH.parts.length; k++) if ((k + 1 < WH.parts.length ? WH.parts[k + 1][1] : WH.lines.length) - WH.parts[k][1] === most) { whShow(k); break; }
      var ly = root.querySelector('.dw-ly'); ly.style.flex = 'none'; ly.parentNode.style.alignItems = 'start'; var hh = ly.offsetHeight; ly.style.flex = ''; ly.parentNode.style.alignItems = ''; ly.style.minHeight = hh + 4 + 'px';
      whPart = -1; whLine = -2;
      try { SONG.pause(); SONG.muted = false; SONG.playbackRate = 1; SONG.currentTime = 0; } catch (e) {}
      whTick(); whPlay(); W.requestAnimationFrame(whLoop);
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }
    function whEnd() {
      if (!whOn()) return;
      var all = passed(L.length - 1), nx = nextLevel();
      draw(top('The whole song', true) +
        '<div class="lz-big dw-end"><div class="lz-bust" role="img" aria-label="Prof. Lo So clapping" ' + bust('clap') + '></div>' +
        '<h2 class="dsp" lang="it">' + esc(cfg.title) + '</h2><p>You heard the whole song. Ready to practice?</p>' +
        '<div class="lz-row lz-col"><button type="button" class="lz-btn" data-a="level" data-i="' + nx + '">' + (all ? 'Play level ' + L.length + ' again' : 'Level ' + (nx + 1) + ' · ' + esc(L[nx].name)) + '</button>' +
        '<button type="button" class="lz-ghost" data-a="whole">Play it again</button></div></div>');
      root.firstElementChild.classList.add('dw');
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }
    if (WH) {
      SONG.addEventListener('play', whLabel); SONG.addEventListener('pause', whLabel); SONG.addEventListener('ended', whEnd);
      SONG.addEventListener('error', function () { var q = root.querySelector('.dw-pos'); if (q) q.textContent = 'The song could not load. Reload the page.'; });
    }
    function voice(o, text) { if (o && clip(o.clip)) return; say(text); }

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
        (cfg.help && cfg.help.length ? '<button type="button" class="dr-tab-btn" data-a="help" aria-haspopup="dialog" aria-label="La Tabella">' + BOOK + '<span class="dr-tab-la">La </span>Tabella</button>' : '') +
        (st.earned ? '<span class="lz-wal" title="Boh Cashi earned in Drills. They go to your Boh when you open it.">+' + st.earned + ' BC</span>' : '') + '</div>';
    }
    function stage(pose, line) {
      return '<div class="lz-stage"><div class="lz-bust" role="img" aria-label="Prof. Lo So" ' + bust(pose) + '></div><div class="lz-bub in">' + line + '</div></div>';
    }
    function draw(h) { root.innerHTML = '<div class="lz dr">' + h + '<p class="lz-foot">Created by Assunta Scotto · &copy; 2026</p></div>'; }

    /* ------------------------------------------------ the list of levels */
    function menu(list) {
      stop(); R = null; sel = null;
      if (!getName()) { nameGate(); return; }
      if (list !== true && passed(L.length - 1)) { finView(); return; }
      var nx = nextLevel(), allDone = passed(L.length - 1);
      var h = top(cfg.sub || 'One step at a time', false) + '<div class="dr-menu' + (WH ? ' has-whole' : '') + '"><div class="dr-menu-l">' +
        stage(allDone ? 'jump-joy' : 'wave', allDone ? 'Tutti i livelli! Now beat your best times.' : esc(cfg.hello)) +
        '<button type="button" class="lz-btn" data-a="level" data-i="' + nx + '">' + (allDone ? 'Play level ' + L.length + ' again' : 'Level ' + (nx + 1) + ' · ' + esc(L[nx].name)) + '</button>' +
        (WH ? '<button type="button" class="lz-ghost" data-a="whole">Play the whole song</button>' : '') +
        '</div><div class="dr-menu-r"><ol class="lz-map dr-map" aria-label="All levels">';
      L.forEach(function (lv, i) {
        var ok = passed(i), on = open(i), cur = !allDone && i === nx, b = st.best[gid(i, 'sort')];
        var cls = 'lz-part' + (ok ? ' done' : '') + (cur ? ' cur' : '') + (on ? '' : ' lock');
        var sub = !on ? 'Locked' : ok ? 'Done' + (b ? ' · ' + clock(b) : '') : cur ? 'Next' : 'Open';
        h += '<li><button type="button" class="' + cls + '" data-a="level" data-i="' + i + '"' + (on ? '' : ' aria-disabled="true"') + '>' +
          '<span class="n">' + (ok ? '' : i + 1) + '</span><span class="t"><b>' + esc(lv.name) + '</b><span>' + (on ? '' : LOCK) + esc(sub) + '</span></span></button></li>';
      });
      h += '</ol>' +
        '<button type="button" class="lz-ghost dr-work-btn" data-a="work">My work · for Google Classroom</button>' +
        (PROF ? '<p class="lz-note">Teacher preview: every level is open. Rounds played here say TEACHER PREVIEW. <button type="button" class="lz-ghost" data-a="rename">Change the student name</button></p>' : '') +
        '</div></div>';
      draw(h); if (root.firstElementChild) root.firstElementChild.classList.add('dr-wide');
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }

    /* ------------------------------------------------ v4: the finish screen (every level passed) */
    function sortLog(i) { return st.log.filter(function (e) { return e.lv === i + 1 && e.m === 'sort' && !e.pv && (!e.k || e.k === cfg.key); }); }
    function mastery(i) {   /* 1 when passed; +1 each time a replay beats the best time (80% or more); read from the sealed log; max 3 */
      var m = passed(i) ? 1 : 0, best = 0;
      sortLog(i).forEach(function (e) {
        if (e.h !== seal(e) || !(e.of > 0) || e.ok / e.of < PASS) return;
        if (!best) best = e.ms; else if (e.ms < best) { best = e.ms; m++; }
      });
      return Math.max(passed(i) ? 1 : 0, Math.min(3, m));
    }
    function finView() {
      var r = report(), name = getName(), p = profile(), last = null;
      for (var k = st.log.length - 1; k >= 0; k--) { var e = st.log[k]; if (!e.k || e.k === cfg.key) { last = e; break; } }
      var praise = bravo().replace(/!$/, '') + ', ' + esc(name.split(/\s+/)[0] || name) + '!';
      var WORD = ['', 'FATTO', 'ESPERTO', 'MAESTRO ★'], TILT = ['-1.2deg', '1.2deg', '-0.8deg', '1deg'];
      var tiles = L.map(function (lv, i) {
        var id = gid(i, 'sort'), m = mastery(i) || 1, b = st.best[id], lg = sortLog(i), ls = lg.length ? lg[lg.length - 1].ms : 0;
        var n = st.done[id] || 0, dots = '';
        for (var d = 0; d < 3; d++) dots += '<i' + (d < n ? ' class="on"' : '') + '></i>';
        if (n > 3) dots += '<span>&times;' + n + '</span>';
        var bt = 'Best ' + (b ? clock(b) : '–'), lt = 'Last ' + (ls ? clock(ls) : b ? clock(b) : '–'), t = bt + ' · ' + lt;
        return '<li><button type="button" class="df-st df-m' + m + '" style="--tilt:' + TILT[i % 4] + '" data-a="level" data-i="' + i + '" aria-label="' +
          esc(lv.name) + '. ' + t + '. Played ' + n + ' times. ' + WORD[m].replace(' ★', '') + '. Play it again.">' +
          '<b lang="it">' + esc(lv.name) + '</b><span class="df-t"><span>' + bt + '</span><span>' + lt + '</span></span><span class="df-dots" aria-hidden="true">' + dots + '</span>' +
          '<span class="df-word" lang="it">' + WORD[m] + '</span></button></li>';
      }).join('');
      var nextHref = (cfg.next && cfg.next.href) || cfg.backHref;
      var h = top(cfg.sub || 'One step at a time', false) + '<div class="df"><div class="df-l">' +
        '<section class="df-me" aria-label="Your finish card">' +
          '<div class="df-who"><div class="df-boh" role="img" aria-label="Your Boh"></div>' +
          '<div class="df-prof" role="img" aria-label="Prof. Lo So clapping" ' + bust('clap') + '></div></div>' +
          '<div class="df-hi"><h2 class="dsp" lang="it">' + praise + '</h2><p>Tutti i livelli! Now beat your best times.</p></div>' +
          '<div class="df-id"><div><span>Name</span><b>' + esc(name) + '&nbsp;' + LOCK + '</b></div>' +
          '<div><span>Finished</span><b>' + (last ? niceWhen(last.d, last.t) : '–') + '</b></div>' +
          '<div><span>Check code</span><b class="df-code">' + esc(r.code) + '</b></div></div>' +
          (r.pv ? '<p class="lz-note">NOT VALID · TEACHER PREVIEW</p>' : '') +
        '</section>' +
        '<a class="lz-btn" href="' + esc(nextHref) + '">' + esc((cfg.next && cfg.next.label) || 'Next unit') + ' &rarr;</a>' +
        '<button type="button" class="df-replay" data-a="list">Replay a level</button>' +
        '</div><div class="df-r"><ol class="df-grid" aria-label="Your levels">' + tiles + '</ol>' +
        '<p class="df-tip">Tap a stamp to play that level again. Beat your best time to move up: FATTO &rarr; ESPERTO &rarr; MAESTRO.</p>' +
        '<button type="button" class="lz-ghost dr-work-btn" data-a="work">My work · for Google Classroom</button>' +
        (PROF ? '<p class="lz-note">Teacher preview: every level is open. Rounds played here say TEACHER PREVIEW. <button type="button" class="lz-ghost" data-a="rename">Change the student name</button></p>' : '') +
        '</div></div>';
      draw(h); if (root.firstElementChild) root.firstElementChild.classList.add('dr-wide');
      var spot = root.querySelector('.df-boh');
      function fallback() { if (spot && !spot.firstChild) spot.innerHTML = '<img alt="" src="' + ASSETS + 'boh-' + (p && /^[fmh]$/.test(p.bohBase) ? p.bohBase : 'f') + '.webp">'; }
      if (p) withLook(function () {
        if (!spot || !spot.isConnected) return;
        try { if (W.BohLook && W.BohLook.dollHTML) spot.innerHTML = W.BohLook.dollHTML(p, 'dS'); } catch (e) { spot.innerHTML = ''; }
        fallback();
      }); else fallback();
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
        '<button type="button" class="' + (lv.teach ? 'lz-ghost' : 'lz-btn') + ' dr-game" data-a="start" data-m="sort"><span><b>' + gname(i, 'sort') + '</b><small>' + gameHint(i, 'sort', lv.hint || 'Tap the right box') + '</small></span><em>' + (bs ? 'Best ' + clock(bs) : 'No best yet') + '</em></button>' +
        (lv.only === 'sort' ? '' : '<button type="button" class="' + (to ? 'lz-ghost' : 'lz-ghost is-locked') + ' dr-game" data-a="start" data-m="type"' + (to ? '' : ' aria-disabled="true"') + '><span><b>Type it!</b><small>' + (to ? gameHint(i, 'type', esc(cfg.typeHint || 'Type the answer')) : 'Opens after Sort it!') + '</small></span><em>' + (bt ? 'Best ' + clock(bt) : to ? 'No best yet' : LOCK) + '</em></button>') +
        '</div><p class="lz-note">' + (i + 1 < L.length ? 'Sort it! with 80% right on the first try opens level ' + (i + 2) + '.' : lv.note || 'Last level: everything mixed. Beat your time.') + '</p>';
      draw(h);
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
      /* v3.9 auto Tabella (opt-in, cfg.autoTab; Italiano 1, Assunta Dec 12 2026): the first time a student opens a level, La Tabella opens
         by itself at that level's card (lv.tab); once closed it stays one tap away as the Tabella icon. Replays don't reopen it. */
      if (cfg.autoTab && cfg.help && cfg.help.length) { if (!st.tab || typeof st.tab !== 'object') st.tab = {}; if (!st.tab[lv.id || i]) { st.tab[lv.id || i] = 1; save(); helpOpen(lv.tab || 0); } }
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
        (t.hear || t.clip ? '<button type="button" class="lz-ghost dr-hear" data-a="thear" data-k="' + k + '">' + (clipOK(t.clip) ? 'Play the song' : 'Hear it') + '</button>' : '') + (clipOK(t.clip) ? voBtn() : '') +
        '<button type="button" class="lz-btn" data-a="' + (last ? 'lgo' : 'lnext') + '" data-k="' + (k + 1) + '">' + (last ? gname(i, 'sort') + ' &rsaquo;' : 'Avanti &rsaquo;') + '</button>');
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }

    function gname(i, mode) { return mode === 'type' ? 'Type it!' : L[i].game || 'Sort it!'; }   /* v3.13 */

    /* ------------------------------------------------ a round */
    var R0mode = 'sort';
    function roundOf(i, mode) {   /* v3.12 */
      if (!cfg.rounds) return 1;
      return 1 + st.log.filter(function (e) { return e && e.lv === i + 1 && e.m === mode && (!e.k || e.k === cfg.key) && e.of && e.ok / e.of >= PASS; }).length;
    }
    function gameHint(i, mode, text) { var r = roundOf(i, mode); return r > 1 ? 'Round ' + r + ' · new questions' : text; }
    function deck(i) {
      if (L[i].keep) return L[i].cards(R0mode, roundOf(i, R0mode));   /* v3.13: steps stay in order */
      var cards = shuffle(L[i].cards(R0mode, roundOf(i, R0mode)));
      cards.sort(function (a, b) { return (st.miss[b.key] || 0) - (st.miss[a.key] || 0); });   // missed before = first (random among ties)
      if (!cfg.pace || !cards.some(function (c) { return c.hard; })) return shuffle(cards.slice(0, ROUND));
      /* v3.9 pace (opt-in, cfg.pace = n): every hard card is followed by n easier cards, and the round opens with an easy one.
         All of them count in the score; this only sets the order (Assunta, Dec 11 2026: "for every difficult one add a few simple"). */
      var p = cfg.pace, nh = Math.floor(ROUND / (p + 1));
      var hd = shuffle(cards.filter(function (c) { return c.hard; }).slice(0, nh)), ez = shuffle(cards.filter(function (c) { return !c.hard; }).slice(0, ROUND - Math.min(nh, hd.length))), out = [];
      if (ez.length) out.push(ez.shift());
      while (out.length < ROUND && (hd.length || ez.length)) { if (hd.length) out.push(hd.shift()); for (var k = 0; k < p && ez.length && out.length < ROUND; k++) out.push(ez.shift()); }
      return out;
    }
    function start(mode) {
      if (sel == null) return;
      if (L[sel].only === 'sort') mode = 'sort';   /* v3.11 */
      if (mode === 'type' && !typeOpen(sel)) { var g = root.querySelector('[data-m="type"] small'); if (g) g.textContent = 'Finish Sort it! first.'; return; }
      R0mode = mode; var q = deck(sel);
      R = { li: sel, mode: mode, q: q, i: 0, main: q.length, first: 0, missRun: 0, ladders: 0, missed: [], t0: Date.now(), streak: 0, fb: null, locked: false };
      play();
      timer = W.setInterval(tick, 500);
    }
    function stop() { if (timer) { W.clearInterval(timer); timer = null; } if (autoT) { W.clearInterval(autoT); autoT = null; } hush(); }
    function tick() { if (helpAt) return; var c = root.querySelector('.dr-clock'); if (c && R) c.textContent = clock(Date.now() - R.t0); }

    /* ------------------------------------------------ La Tabella (v3.2): the help chart, open from every screen */
    var helpEl = null, helpAt = 0, helpK = 0, helpFrom = null;
    function helpOpen(k) {
      if (!cfg.help || !cfg.help.length) return;
      if (!helpEl) {
        helpEl = D.createElement('div'); helpEl.className = 'dr-tab-wrap'; D.body.appendChild(helpEl);
        helpEl.addEventListener('click', function (e) {
          var b = e.target.closest && e.target.closest('[data-h]'); if (e.target === helpEl) { helpClose(); return; } if (!b) return;
          var h = b.getAttribute('data-h');
          if (h === 'close') helpClose(); else if (h === 'prev') helpOpen(helpK - 1); else if (h === 'next') helpOpen(helpK + 1); else if (h === 'go') helpOpen(+b.getAttribute('data-k'));
        });
      }
      if (!helpAt) { helpAt = Date.now(); helpFrom = D.activeElement; }
      helpK = Math.max(0, Math.min(cfg.help.length - 1, k || 0));
      var pg = cfg.help[helpK], n = cfg.help.length;
      helpEl.innerHTML = '<div class="dr-tab" role="dialog" aria-modal="true" aria-labelledby="dr-tab-h">' +
        '<div class="dr-tab-top"><b class="dsp">La Tabella</b>' + (R && R.q ? '<span class="dr-tab-paused">Clock paused</span>' : '') +
        '<button type="button" class="dr-tab-x" data-h="close" aria-label="Close La Tabella">Close</button></div>' +
        (n > 1 ? '<div class="dr-tab-tabs" role="tablist">' + cfg.help.map(function (x, i) { return '<button type="button" role="tab" aria-selected="' + (i === helpK) + '" class="' + (i === helpK ? 'on' : '') + '" data-h="go" data-k="' + i + '">' + esc(x.title) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="dr-tab-pg" lang="it"><div class="dr-tab-head"><div class="dr-tab-bust" role="img" aria-label="Prof. Lo So" ' + bust(pg.pose || 'present') + '></div><h2 id="dr-tab-h" class="dsp">' + esc(pg.title) + '</h2></div>' +
        pg.html + (pg.line ? '<p class="dr-tab-line">' + pg.line + '</p>' : '') + '</div>' +
        '<div class="dr-tab-nav"><button type="button" class="lz-ghost" data-h="prev"' + (helpK ? '' : ' disabled') + '>&larr; Back</button>' +
        (helpK < n - 1 ? '<button type="button" class="lz-btn" data-h="next">Next &rarr;</button>' : '<button type="button" class="lz-btn" data-h="close">Back to practice</button>') + '</div></div>';
      helpEl.hidden = false;
      var f = helpEl.querySelector('.dr-tab-x'); if (f) f.focus();
    }
    function helpClose() {
      if (!helpEl || !helpAt) return;
      if (R && R.t0) R.t0 += Date.now() - helpAt;   /* the clock does not count the time spent in La Tabella */
      helpAt = 0; helpEl.hidden = true; helpEl.innerHTML = '';
      tick();
      var b = root.querySelector('#dr-in:not([disabled])') || (helpFrom && D.body.contains(helpFrom) ? helpFrom : root.querySelector('.dr-tab-btn'));
      if (b) b.focus();
    }
    function done() { var n = 0; for (var k = 0; k < R.i; k++) if (!R.q[k].ladder && !R.q[k].again) n++; return n; }
    var lastSpot = -1;   /* v3.11: where the right answer was on the card before */
    function arrange(c) {
      if (!cfg.spread) return;
      var key = c.ladder ? 'two' : 'boxes', a = c.fresh && !c.ladder ? c.fresh() : c[key];
      if (!a) return;
      a = shuffle(a); var at = a.indexOf(c.answer);
      if (a.length > 2) {   /* not the spot of the card before, and a missed card not its own old spot */
        var free = []; for (var k = 0; k < a.length; k++) if (k !== lastSpot && !(c.again && k === c.spot)) free.push(k);
        var to = free[Math.floor(Math.random() * free.length)], x = a[to]; a[to] = a[at]; a[at] = x; at = to;
      }
      c.spot = at;
      lastSpot = at; c[key] = a;
    }
    /* v3.13: Line up the song */
    function playStep(c) {
      var s = c.step, f = R.fb, whole = f && f.ok, n = s.n + (whole ? 1 : 0), dots = '';
      for (var k = 0; k < s.parts; k++) dots += '<i class="' + (k < s.part ? 'on' : k === s.part ? 'cur' : '') + '"></i>';
      draw(top('Level ' + (R.li + 1) + ' · ' + gname(R.li, 'sort'), true) +
        '<div class="lz-dots" aria-hidden="true">' + dots + '</div>' +
        '<div class="dr-hud"><span>' + (s.part + 1) + ' / ' + s.parts + '</span><span class="dr-clock" aria-label="Time">' + clock(Date.now() - R.t0) + '</span><span>' + esc(s.name) + '</span></div>' +
        '<div class="dr-steps"><div style="display:grid;gap:10px"><section class="dr-card"><div class="dr-clip"><button type="button" class="lz-btn dr-play" data-a="clip">Play it</button><button type="button" class="lz-ghost dr-slow" data-a="slow" aria-pressed="' + (songRate < 1) + '">Slower</button></div>' + voBtn() + '</section>' +
        '<ol class="dr-slots" lang="it">' + s.lines.map(function (w, i) { return '<li class="' + (i < n ? 'full' : i === n ? 'nx' : '') + '"><span>' + (i + 1) + '</span>' + (i < n ? esc(w) : '') + '</li>'; }).join('') + '</ol></div>' +
        '<div style="display:grid;gap:10px"><p class="dr-ask">' + (n < s.lines.length ? 'Tap line ' + (n + 1) + '.' : 'You lined it up!') + '</p>' +
        (whole && s.last ? '' : '<div class="dr-tiles" role="group" aria-label="The mixed-up lines">' + c.boxes.filter(function (b) { return !(whole && b === c.answer); }).map(function (b) {
          return '<button type="button" lang="it" class="lz-opt' + (f && !f.ok && f.help && b === c.answer ? ' help' : f && !f.ok && !f.help && b === f.pick ? ' was' : '') + '" data-a="pick" data-v="' + esc(b) + '"' + (R.locked ? ' disabled' : '') + '>' + esc(b) + '</button>';
        }).join('') + '</div>') +
        (f && !f.ok ? '<div class="lz-fb pop" role="status"><span class="m">' + (f.help ? 'Line ' + (s.n + 1) + ' is the pink one. Tap it.' : 'Not that one yet. Listen again.') + '</span></div>' : '') +
        (whole && s.last ? '<div class="lz-fb ok" role="status"><span class="a" lang="it">' + esc(f.head) + '</span></div><button type="button" class="lz-btn dr-next" data-a="next">Next</button>' : '') + '</div></div>');
      var b = root.querySelector('.dr-next') || root.querySelector('.dr-tiles .help') || root.querySelector('.dr-tiles .lz-opt'); if (b && !b.disabled) b.focus({ preventScroll: true });
      if (R.heard !== 'p' + s.part) { R.heard = 'p' + s.part; clip(c.clip); }   /* the part plays once when it opens */
    }
    function answerStep(c, v) {
      var s = c.step, ok = v === c.answer;
      if (ok) {
        if (!c.tried) { R.first++; R.streak++; }
        R.fb = { ok: true, head: pickOne(cfg.cheers), pick: v };
        if (s.last) {
          hush();
          if (R.partHelp) { R.partHelp = false; ladder(); }   /* 2 easy cards after a part that needed the pink line */
          R.locked = true; playStep(c); return;
        }
        R.locked = true; R.i++; R.fb = null; R.locked = false; playStep(R.q[R.i]);   /* the song keeps playing while they tap */
      } else {
        if (!c.tried && R.missed.indexOf(c.full) === -1) R.missed.push(c.full);
        c.tried = (c.tried || 0) + 1; R.streak = 0;
        R.fb = { ok: false, pick: v, help: c.tried > 1 }; if (c.tried > 1) R.partHelp = true;
        if (c.tried === 1) clip(c.clip);
        playStep(c);
      }
    }
    function play() {
      if (R.q[R.i].step) { playStep(R.q[R.i]); return; }
      if (R.mixed !== R.i) { R.mixed = R.i; if (R.mode === 'sort' || R.q[R.i].ladder) arrange(R.q[R.i]); }
      var c = R.q[R.i], lv = L[R.li], n = done(), dots = '';
      for (var k = 0; k < R.main; k++) dots += '<i class="' + (k < n ? 'on' : k === n && !c.ladder && !c.again ? 'cur' : '') + '"></i>';
      var useBoxes = R.mode === 'sort' || c.ladder;
      var h = top('Level ' + (R.li + 1) + ' · ' + gname(R.li, R.mode), true) +
        '<div class="lz-dots" aria-hidden="true">' + dots + '</div>' +
        '<div class="dr-hud"><span>' + Math.min(n + 1, R.main) + ' / ' + R.main + '</span><span class="dr-clock" aria-label="Time">' + clock(Date.now() - R.t0) + '</span><span class="dr-streak">' + R.streak + ' di fila</span></div>' +
        '<section class="dr-card' + (c.ladder ? ' is-easy' : '') + '">' + (c.ladder ? '<small class="dr-kick dr-easy">Easy one · just for fun</small>' : c.again ? '<small class="dr-kick">Again' + (c.kick ? ' · ' + esc(c.kick) : '') + '</small>' : c.kick ? '<small class="dr-kick">' + esc(c.kick) + '</small>' : '') +
        (c.show ? '<div class="dr-word dsp" lang="it">' + esc(c.show) + '</div>' : '') +
        (clipOK(c.clip) ? '<div class="dr-clip"><button type="button" class="lz-btn dr-play" data-a="clip">Play it</button><button type="button" class="lz-ghost dr-slow" data-a="slow" aria-pressed="' + (songRate < 1) + '">Slower</button></div>' + voBtn() : '') + (c.en ? '<div class="dr-en">' + esc(c.en) + '</div>' : '') + '</section>' +
        (c.ask ? '<p class="dr-ask">' + (useBoxes ? 'Tap ' : 'Type ') + c.ask + '</p>' : '');   /* v3.3: page-written direction (may hold <b>) */
      if (useBoxes) {
        var bx = c.ladder ? c.two : c.boxes;
        h += '<div class="dr-boxes n' + bx.length + (c.wide ? ' is-wide' : '') + '" role="group" aria-label="Pick the right one">' + bx.map(function (b, k) {
          var cls = 'lz-opt dr-box';
          if (R.fb) cls += b === c.answer ? ' ok' : (norm(R.fb.pick) === norm(b) ? ' pop' : ' dim');
          return '<button type="button" class="' + cls + '" data-a="pick" data-v="' + esc(b) + '"' + (R.locked ? ' disabled' : '') + ' lang="it"><span class="dr-k" aria-hidden="true">' + (k + 1) + '</span>' + esc(b) + '</button>';
        }).join('') + '</div>';
      } else {
        h += '<form class="dr-type" data-a="type" autocomplete="off"><label for="dr-in"' + (c.ask ? ' class="dr-sr"' : '') + '>' + esc(lv.label || cfg.typeHint || 'Type the answer') + '</label><div class="lz-row dr-row"><input id="dr-in" class="lz-in" lang="it" autocapitalize="off" autocorrect="off" spellcheck="false"' + (R.locked ? ' disabled' : '') + '>' +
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
      if (!R.fb && R.heard !== R.i && clipOK(c.clip)) { R.heard = R.i; clip(c.clip); }   /* v3.4: the clip plays once when the card opens */
    }
    function answer(v) {
      if (!R || R.locked || !norm(v)) return;
      if (R.q[R.i].step) { answerStep(R.q[R.i], v); return; }
      var c = R.q[R.i], ok = c.accept.indexOf(norm(v)) !== -1 || c.accept.some(function (a) { return tidy(a) && tidy(a) === tidy(v); }), acc = false;
      if (!ok && bare(v) !== 'e' && c.accept.some(function (a) { return tidy(bare(a)) === tidy(bare(v)); })) { ok = true; acc = true; }   /* accent rule (Nov 11 2026): a missing accent is not wrong; e / è stays strict */
      var sung = ok && clipOK(c.after) && clip(c.after) ? 250 + (c.after[1] - c.after[0]) * 1000 / songRate : 0;   /* v3.13: the song sings the answer */
      if (sung) ; else if (ok && cfg.quiet) hush(); else voice(c, c.say || c.full);   /* v3.12: quiet = a right answer is not played again */
      if (ok) {
        if (!c.again && !c.ladder) R.first++;
        R.streak++; R.missRun = 0;
        if (!c.ladder && st.miss[c.key]) { st.miss[c.key]--; if (st.miss[c.key] <= 0) delete st.miss[c.key]; }
        R.fb = { ok: true, head: pickOne(cfg.cheers), pick: v, acc: acc };
        R.locked = true; play();
        if (!acc) W.setTimeout(function later() { if (helpAt) { W.setTimeout(later, 300); return; } advance(); }, Math.max(700, sung));   /* waits while La Tabella is open */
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
      var e = { d: today(), t: hm(), lv: li + 1, m: R.mode, ok: R.first, of: R.main, ms: ms, pv: PROF ? 1 : 0, k: cfg.key };
      e.h = seal(e); st.log.push(e); if (st.log.length > 300) st.log = st.log.slice(-300);
      coins = pay(coins); save();
      var perfect = R.first === R.main, nextOpen = li + 1 < L.length && open(li + 1);
      var nx = nextStep(li, R.mode, counts);
      var h = top('Level ' + (li + 1) + ' · ' + gname(li, R.mode), true) +
        '<div class="lz-big"><div class="lz-bust" role="img" aria-label="Prof. Lo So" ' + bust(counts ? pickOne(CHEER) : 'fist-forza') + '></div>' +
        '<h2 class="dsp">' + (perfect ? bravo() : counts ? 'Fatto!' : 'Quasi!') + ' ' + R.first + ' / ' + R.main + '</h2>' +
        '<p>' + (counts ? 'Right on the first try: ' + pct + '%' : pct + '% right on the first try. 80% opens the next level. Ancora una volta!') + '</p>' +
        (coins ? '<span class="lz-pill">+' + coins + ' BC</span>' : '') + '</div>' +
        '<div class="lz-stats"><div><b>' + clock(ms) + '</b><span>Time</span></div><div><b>' + (st.best[id] ? clock(st.best[id]) : '–') + '</b><span>' + (newBest ? 'New best!' : 'Your best') + '</span></div><div><b>' + pct + '%</b><span>First try</span></div></div>' +
        (unlocked ? '<div class="lz-shot"><b>Level ' + (li + 2) + ' is open: ' + esc(L[li + 1].name) + '</b></div>' : '') +
        (R.missed.length ? '<div class="lz-card"><b>Practice these again</b><span class="dr-miss" lang="it">' + R.missed.map(esc).join(' · ') + '</span></div>' : '') +
        '<div class="lz-row lz-col">' +
        '<button type="button" class="lz-btn dr-auto" data-a="autogo">' + esc(nx.label) + ' &rsaquo; <small class="dr-auto-n">in 3</small></button>' +
        '<button type="button" class="lz-ghost" data-a="menu">All levels</button></div>';
      var mode = R.mode; R = { done: true, mode: mode };
      draw(h);
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
      autoGo(nx);
    }
    /* v3.5: what comes after a round (Assunta, Dec 11 2026) */
    function nextStep(li, mode, counts) {
      if (mode === 'sort' && L[li].only !== 'sort') return { label: 'Type it!', go: function () { sel = li; start('type'); } };
      if (!passed(li)) return { label: gname(li, 'sort') + ' again', go: function () { sel = li; start('sort'); } };
      if (li + 1 < L.length) {
        var nl = L[li + 1];
        if (nl.teach && !st.done[gid(li + 1, 'learn')]) return { label: 'Level ' + (li + 2) + ' · Learn it!', go: function () { learn(li + 1, 0); } };
        return { label: 'Level ' + (li + 2) + ' · ' + gname(li + 1, 'sort'), go: function () { sel = li + 1; start('sort'); } };
      }
      return { label: 'My work', go: function () { work(true); } };
    }
    function autoGo(nx) {
      var left = 3;
      autoT = W.setInterval(function () {
        if (helpAt) return;   /* waits while La Tabella is open */
        left--; var n = root.querySelector('.dr-auto-n'); if (n) n.textContent = left > 0 ? 'in ' + left : '';
        if (left <= 0) { W.clearInterval(autoT); autoT = null; nx.go(); }
      }, 1000);
      root._drNext = nx;
    }

    /* ------------------------------------------------ v3.5: the student's real name, typed once */
    function nameGate() {
      draw(top(cfg.sub || 'One step at a time', false) +
        stage('present', '<span>First, your <b>real first and last name</b>.</span>') +
        '<form class="dr-name" data-a="name" autocomplete="off"><label for="dr-name-in">Your real name</label>' +
        '<input id="dr-name-in" class="lz-in" maxlength="40" autocapitalize="words" spellcheck="false" placeholder="First and last name">' +
        '<p class="lz-note">You can\'t change it later. Only your teacher can.</p><p class="dr-name-err" role="alert"></p>' +
        '<button class="lz-btn">This is my name</button></form>');
      var i = root.querySelector('#dr-name-in'); if (i) i.focus();
    }
    function saveName(v) {
      v = String(v || '').replace(/\s+/g, ' ').trim();
      var err = root.querySelector('.dr-name-err');
      if (!/^[A-Za-zÀ-ÿ'’\-]{2,}( [A-Za-zÀ-ÿ'’\-]+)+$/.test(v)) { if (err) err.textContent = 'Type your first and last name (letters only).'; return; }
      try { W.localStorage.setItem(NAME_KEY, v); } catch (e) {}
      menu();
    }

    /* ------------------------------------------------ v3.5: My work (for Google Classroom) */
    function report() {
      var d = today(), name = getName(), rows = st.log.filter(function (e) { return e.d === d && (!e.k || e.k === cfg.key); });
      var passedN = 0; for (var i = 0; i < L.length; i++) if (passed(i)) passedN++;
      var pv = PROF || rows.some(function (e) { return e.pv; });
      var lines = [(pv ? 'NOT VALID · TEACHER PREVIEW · ' : '') + 'BOH ' + cfg.title, 'Name: ' + name, 'Date: ' + d,
        'Levels passed: ' + passedN + ' of ' + L.length, 'Rounds today: ' + rows.length];
      rows.forEach(function (e) {
        var fast = e.ms < e.of * (e.m === 'sort' ? 1000 : 1500)   /* includes the 0.7 s pause after each right answer */, bad = e.h !== seal(e);
        lines.push(e.t + ' · Level ' + e.lv + ' · ' + (L[e.lv - 1] ? gname(e.lv - 1, e.m) : e.m === 'sort' ? 'Sort it!' : 'Type it!') + ' · ' + e.ok + '/' + e.of + ' · ' + Math.round(100 * e.ok / e.of) + '% · ' + clock(e.ms) +
          (fast ? ' · ⚠ very fast' : '') + (bad ? ' · ⚠ changed' : '') + (e.pv ? ' · TEACHER PREVIEW' : ''));
      });
      var body = lines.join('\n');
      return { rows: rows, lines: lines, text: body + '\nCheck code: ' + code(body), code: code(body), pv: pv };
    }
    function work(auto) {
      stop(); R = null;
      var r = report();
      draw(top('My work', true) +
        stage(auto ? pickOne(CHEER) : 'present', auto ? '<span>Tutti i livelli! Post this in <b>Google Classroom</b>.</span>' : '<span>Post this in <b>Google Classroom</b>.</span>') +
        '<section class="lz-card dr-work" aria-label="My work"><pre class="dr-work-t" lang="it">' + esc(r.text) + '</pre></section>' +
        (r.rows.length ? '' : '<p class="lz-note">No rounds yet today. Play a level, then come back.</p>') +
        '<div class="lz-row lz-col"><button type="button" class="lz-btn" data-a="copy">Copy my work</button>' +
        '<button type="button" class="lz-ghost" data-a="pic">Save picture</button>' +
        '<p class="dr-copied lz-note" role="status"></p>' +
        '<button type="button" class="lz-ghost" data-a="menu">All levels</button></div>' +
        '<p class="lz-note">Paste it in Google Classroom. Your teacher checks the code: a changed report fails.</p>');
      var b = root.querySelector('.lz-btn'); if (b) b.focus();
    }
    function copyWork() {
      var txt = report().text, msg = root.querySelector('.dr-copied');
      function ok() { if (msg) msg.textContent = 'Copied! Now paste it in Google Classroom.'; }
      function old() {
        var ta = D.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; D.body.appendChild(ta); ta.select();
        try { D.execCommand('copy'); ok(); } catch (e) { if (msg) msg.textContent = 'Press and hold the text above, then Copy.'; } D.body.removeChild(ta);
      }
      try { if (W.navigator.clipboard && W.isSecureContext) W.navigator.clipboard.writeText(txt).then(ok, old); else old(); } catch (e) { old(); }
    }
    function picture() {
      var r = report(), lines = r.text.split('\n'), cv = D.createElement('canvas'), sc = 2, w = 720, lh = 30, hgt = 60 + lines.length * lh + 40;
      cv.width = w * sc; cv.height = hgt * sc; var x = cv.getContext('2d'); x.scale(sc, sc);
      x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, w, hgt); x.fillStyle = '#1E63D6'; x.fillRect(0, 0, w, 8);
      lines.forEach(function (s, i) { x.fillStyle = i === 0 ? '#0E2A5B' : /⚠|NOT VALID/.test(s) ? '#B00052' : '#17304A'; x.font = (i === 0 || /^Check code/.test(s) ? '800 ' : '600 ') + (i === 0 ? 22 : 18) + 'px Manrope, system-ui, sans-serif'; x.fillText(s, 28, 52 + i * lh); });
      x.fillStyle = '#5A6B7D'; x.font = '600 14px Manrope, system-ui, sans-serif'; x.fillText('Created by Assunta Scotto · (c) 2026 · BOH', 28, hgt - 18);
      var a = D.createElement('a'); a.download = 'my-work-' + (getName().replace(/[^A-Za-z]+/g, '-') || 'boh') + '-' + today() + '.png'; a.href = cv.toDataURL('image/png'); D.body.appendChild(a); a.click(); D.body.removeChild(a);
      var msg = root.querySelector('.dr-copied'); if (msg) msg.textContent = 'Picture saved. The pasted text is what your teacher checks.';
    }

    /* ------------------------------------------------ taps and keys */
    root.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-a]'); if (!b || b.tagName === 'FORM') return;
      var a = b.getAttribute('data-a');
      if (a === 'menu') menu();
      else if (a === 'list') menu(true);
      else if (a === 'autogo') { if (autoT) { W.clearInterval(autoT); autoT = null; } if (root._drNext) root._drNext.go(); }
      else if (a === 'whole') whole();
      else if (a === 'wpause') { if (SONG.paused) whPlay(); else SONG.pause(); }
      else if (a === 'work') work(false);
      else if (a === 'copy') copyWork();
      else if (a === 'pic') picture();
      else if (a === 'rename') { if (PROF) { try { W.localStorage.removeItem(NAME_KEY); } catch (x) {} nameGate(); } }
      else if (a === 'level') level(+b.getAttribute('data-i'));
      else if (a === 'go') { level(+b.getAttribute('data-i')); }
      else if (a === 'start') start(b.getAttribute('data-m'));
      else if (a === 'learn') learn(sel, 0);
      else if (a === 'lnext') learn(sel, +b.getAttribute('data-k'));
      else if (a === 'lgo') start('sort');
      else if (a === 'thear') { var tl = sel != null && L[sel].teach && L[sel].teach[+b.getAttribute('data-k')]; if (tl) voice(tl, tl.hear); }
      else if (a === 'again') start(R && R.mode || 'sort');
      else if (a === 'totype') start('type');
      else if (a === 'pick') answer(b.getAttribute('data-v'));
      else if (a === 'next') advance();
      else if (a === 'help') helpOpen(sel != null && L[sel] && L[sel].tab ? L[sel].tab : 0);   /* v3.9: opens at the current level's card when the page sets lv.tab */
      else if (a === 'hear') { if (R && R.q) voice(R.q[R.i], R.q[R.i].say || R.q[R.i].full); }
      else if (a === 'vo') voTap();
      else if (a === 'clip') { if (R && R.q) clip(R.q[R.i].clip); }
      else if (a === 'slow') { songRate = songRate < 1 ? 1 : 0.75; b.setAttribute('aria-pressed', String(songRate < 1)); if (R && R.q) clip(R.q[R.i].clip); }
      else if (a === 'acc') { var i = root.querySelector('#dr-in'); if (i) { i.value += b.getAttribute('data-v'); i.focus(); } }
    });
    root.addEventListener('submit', function (e) { e.preventDefault(); if (e.target && e.target.getAttribute('data-a') === 'name') { var ni = root.querySelector('#dr-name-in'); saveName(ni && ni.value); return; } if (R && R.fb && !R.fb.ok) { advance(); return; } var i = root.querySelector('#dr-in'); if (i) answer(i.value); });
    D.addEventListener('keydown', function (e) {
      if (helpAt) { if (e.key === 'Escape') { e.preventDefault(); helpClose(); } return; }   /* La Tabella is open: keys belong to it */
      if (!R || !R.q) return;
      if (R.fb && !R.fb.ok && e.key === 'Enter' && D.activeElement && !/dr-next/.test(D.activeElement.className)) { e.preventDefault(); advance(); return; }
      var c = R.q[R.i]; if (!c || R.locked || D.activeElement && D.activeElement.id === 'dr-in') return;
      var bx = c.ladder ? c.two : (R.mode === 'sort' ? c.boxes : null);
      if (bx && /^[1-9]$/.test(e.key)) { var v = bx[+e.key - 1]; if (v) answer(v); }
    });
    menu();
  }
  W.BohDrill = { mount: mount, code: code };
})(window);
