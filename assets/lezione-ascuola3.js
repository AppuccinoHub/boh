/* =====================================================================
   Boh · "A scuola 3: Il mio diario"  (Italiano 2, Unità 5, after A scuola 1 and A scuola 2)
   THIS FILE IS THE WHOLE LESSON: content, ladder, help ladder, check-ins and the graded quiz.
   Page: a-scuola-3/index.html  ·  look: assets/lezione.css + assets/lezione-ascuola3.css
   -ARE verbs, presente only: studiare, parlare, mangiare, ascoltare, comprare (+ essere / avere review).
   Rule: a verb is always ONE whole word (root bold + underlined, ending pink, no gap, no hyphen).
   Boh Cashi go into the shared Boh wallet (boh_profile_v1). Progress: localStorage 'boh_lz_ascuola3_v1'.
   If storage is blocked the lesson keeps working in memory. No logins, nothing is sent anywhere.
   Boh. Created by Assunta Scotto, 2026. All rights reserved. Not for redistribution.
   ===================================================================== */
(function () {
'use strict';
/* ===== data ===== */
const PK=['io','tu','lui','noi','voi','loro'];
const LAB={io:'io',tu:'tu',lui:'lui / lei',noi:'noi',voi:'voi',loro:'loro'};
const ENG={io:'I',tu:'you',lui:'he / she',noi:'we',voi:'you all',loro:'they'};
const ENDLAB=['o','i','a','iamo','ate','ano'];
const V={
 studiare:{root:'studi',iare:true,en:'to study',eng:['I study','you study','he / she studies','we study','you all study','they study']},
 mangiare:{root:'mangi',iare:true,en:'to eat',eng:['I eat','you eat','he / she eats','we eat','you all eat','they eat']},
 parlare:{root:'parl',en:'to speak',eng:['I speak','you speak','he / she speaks','we speak','you all speak','they speak']},
 ascoltare:{root:'ascolt',en:'to listen to',eng:['I listen to','you listen to','he / she listens to','we listen to','you all listen to','they listen to']},
 comprare:{root:'compr',en:'to buy',eng:['I buy','you buy','he / she buys','we buy','you all buy','they buy']},
 essere:{irr:['sono','sei','è','siamo','siete','sono'],en:'to be',eng:['I am','you are','he / she is','we are','you all are','they are']},
 avere:{irr:['ho','hai','ha','abbiamo','avete','hanno'],en:'to have',eng:['I have','you have','he / she has','we have','you all have','they have']}
};
const REGV=['studiare','parlare','mangiare','ascoltare','comprare'];
function endOf(v,p){const d=V[v],i=PK.indexOf(p);let e=ENDLAB[i];if(d.iare){if(i===1)e='';if(i===3)e='amo'}return e}
function formOf(v,p){const d=V[v],i=PK.indexOf(p);return d.irr?d.irr[i]:d.root+endOf(v,p)}
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* the word is ALWAYS one unbroken word: root bold+underlined, ending coloured in place (no gap, no hyphen) */
function vb(v,p,o){o=o||{};const d=V[v],pk=o.plain?'':' pk';
 if(d.irr){let w=formOf(v,p);if(o.cap)w=cap1(w);return '<span class="vb" lang="it"><span class="wh'+pk+'">'+w+'</span></span>'}
 let r=d.root;if(o.cap)r=cap1(r);const e=endOf(v,p);
 return '<span class="vb" lang="it"><b class="rt">'+r+'</b>'+(e?'<span class="en'+pk+'">'+e+'</span>':'')+'</span>'}
function inf(v){const d=V[v];if(d.irr)return '<span class="vb" lang="it"><span class="wh">'+v+'</span></span>';
 return '<span class="vb" lang="it"><b class="rt">'+d.root+'</b><span class="en pk">'+v.slice(d.root.length)+'</span></span>'}
const base=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[.!?,;:]/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FORMS={};(function(){for(const v in V)for(const p of PK){const k=base(formOf(v,p));(FORMS[k]=FORMS[k]||[]).push({v,p})}})();
const PRO={io:['io'],tu:['tu'],lui:['lui','lei'],noi:['noi'],voi:['voi'],loro:['loro']};
/* Italian 2 scoring: accents ignored, EXCEPT è vs e */
function checkTyped(v,p,raw){
 let T=norm(raw);const f=formOf(v,p);
 const m=T.match(/^(io|tu|lui|lei|noi|voi|loro) (.+)$/);if(m&&PRO[p].indexOf(m[1])>-1)T=m[2];
 const r={ok:false,plainE:false,acute:false,T:T};
 if(f.indexOf('è')>-1){r.ok=(T==='è'||T==='é');r.acute=(T==='é');r.plainE=(T==='e')}
 else r.ok=base(T)===base(f);
 return r}
/* ===== explanations (always say WHY) ===== */
function baseWhy(v,p){const d=V[v],i=PK.indexOf(p);
 if(d.irr)return '<b lang="it">'+v+'</b> does not use the <b>-are</b> endings. Learn its forms by heart: '+vb(v,p)+' = '+d.eng[i]+'.';
 let s='For <b>'+LAB[p]+'</b> ('+ENG[p]+') the ending is <b>-'+ENDLAB[i]+'</b>: '+vb(v,p)+' = '+d.eng[i]+'.';
 if(d.iare&&i===1)s+=' The root already ends in i, so <b>tu</b> has just one i: <span lang="it">'+formOf(v,p)+'</span>, not <span lang="it">'+d.root+'i</span>.';
 if(d.iare&&i===3)s+=' The i of <b>-iamo</b> is the i already in the root: one i only, <span lang="it">'+formOf(v,p)+'</span>, not <span lang="it">'+d.root+'iamo</span>.';
 return s}
function typedDiag(v,p,raw,r){const d=V[v],i=PK.indexOf(p);let T=r.T||norm(raw);
 if(!T)return '';
 if(r.plainE)return '<b lang="it">è</b> with the accent means “is”. <b lang="it">e</b> without the accent means “and”. Here you need “is”. ';
 const t=esc(T),b=base(T);let pre='';
 if(b===v)pre='<b lang="it">'+t+'</b> is the “to” form (<span lang="it">'+v+'</span> = '+d.en+'). The ending has to show who. ';
 else if(d.iare&&/ii/.test(b))pre='Only one i: the root already ends in i. ';
 else{const hit=FORMS[b];
  if(hit){const same=hit.filter(h=>h.v===v&&h.p!==p),other=hit.filter(h=>h.v!==v);
   if(same.length)pre='<b lang="it">'+t+'</b> is the form for <b>'+LAB[same[0].p]+'</b>, not for '+LAB[p]+'. ';
   else if(other.length)pre='<b lang="it">'+t+'</b> belongs to <span lang="it">'+other[0].v+'</span> ('+V[other[0].v].en+'), not to <span lang="it">'+v+'</span>. ';}
  else if(!d.irr&&b.indexOf(base(d.root))===0)pre='You have the right root, but the ending is not the one for <b>'+LAB[p]+'</b>. ';
 }
 return pre}
function whyTyped(v,p,raw,r){const T=r.T||norm(raw);return (T?typedDiag(v,p,raw,r):'Type the verb first. ')+baseWhy(v,p)}
function hintTyped(v,p,raw,r){const d=V[v];const pre=typedDiag(v,p,raw,r);
 return pre+(d.irr?'<span lang="it">'+v+'</span> does not use the <b>-are</b> endings. Think about the forms you learned by heart.':'Check the ending: which one shows <b>'+LAB[p]+'</b> ('+ENG[p]+')?')}
function whoRight(v,p){const d=V[v],i=PK.indexOf(p);
 if(d.irr)return '<b lang="it">'+formOf(v,p)+'</b> is the <b>'+LAB[p]+'</b> form of <span lang="it">'+v+'</span> ('+d.eng[i]+'). No pronoun needed.';
 let s='The ending <b>-'+ENDLAB[i]+'</b> goes with <b>'+LAB[p]+'</b> ('+ENG[p]+'). No pronoun needed.';
 if(d.iare&&i===3)s+=' (The i of <b>-iamo</b> is the i already in the root: one i only.)';
 if(d.iare&&i===1)s+=' (The root already ends in i, so <b>tu</b> shows just one i.)';
 return s}
function whoWrong(v,p,q){const d=V[v],i=PK.indexOf(p);
 if(d.irr)return 'For <b>'+LAB[q]+'</b> the form is <b lang="it">'+formOf(v,q)+'</b>. This one is <b lang="it">'+formOf(v,p)+'</b>, which is <b>'+LAB[p]+'</b> ('+d.eng[i]+').';
 const same=formOf(v,q)===formOf(v,p);
 return 'For <b>'+LAB[q]+'</b> the verb would be '+vb(v,q,{plain:true})+'. This one ends in <b>-'+ENDLAB[i]+'</b>, which is <b>'+LAB[p]+'</b>.'+(d.iare&&i===3?' (In '+formOf(v,p)+' the i of -iamo is shared with the root.)':'')+(d.iare&&i===1?' (The root already ends in i, so tu shows one i.)':'')}
function whoHint(v,p,q){const d=V[v];return d.irr?'For <b>'+LAB[q]+'</b> the form is <b lang="it">'+formOf(v,q)+'</b>. This is not that word. Think about the forms you learned.':'For <b>'+LAB[q]+'</b> the verb would be '+vb(v,q,{plain:true})+'. Look at the ending of the word again.'}
/* ===== state (storage can fail: then everything lives in memory) ===== */
const KEY='boh_lz_ascuola3_v1';
let mem={bc:0,done:[0,0,0,0,0,0,0,0],best:[0,0,0,0,0,0,0,0],stuck:{},paid:{},open:false,name:'',nameLocked:false,quiz:{used:0,inProgress:false,prog:null,last:null}};
let canSave=true;
function load(){try{const raw=window.localStorage.getItem(KEY);if(raw){const v=JSON.parse(raw);
  if(v&&typeof v==='object'){if(Array.isArray(v.done)&&v.done.length===8)mem.done=v.done.map(x=>x?1:0);
   if(Array.isArray(v.best)&&v.best.length===8)mem.best=v.best.map(x=>Math.max(0,Math.min(100,+x||0)));
   if(v.stuck&&typeof v.stuck==='object'){for(const k in v.stuck){const o=v.stuck[k];if(/^[0-7]$/.test(k)&&o&&typeof o.n==='number')mem.stuck[k]={n:Math.min(99,Math.max(0,o.n|0)),best:Math.max(0,Math.min(100,+o.best||0))}}}
   if(v.paid&&typeof v.paid==='object'){for(const k in v.paid){if(typeof v.paid[k]==='number')mem.paid[k]=v.paid[k]}}
   mem.open=!!v.open;if(typeof v.name==='string')mem.name=v.name.slice(0,40);mem.nameLocked=!!v.nameLocked&&mem.name.length>=2;
   if(v.quiz&&typeof v.quiz==='object'){mem.quiz.used=Math.min(9,Math.max(0,parseInt(v.quiz.used)||0));mem.quiz.inProgress=!!v.quiz.inProgress;
    if(v.quiz.prog&&Array.isArray(v.quiz.prog.items))mem.quiz.prog=v.quiz.prog;
    if(v.quiz.last&&typeof v.quiz.last==='object'&&typeof v.quiz.last.score==='number')mem.quiz.last=v.quiz.last}}}
  window.localStorage.setItem(KEY+'.t','1');window.localStorage.removeItem(KEY+'.t')}catch(e){canSave=false}}
function save(){try{const o=Object.assign({},mem);delete o.bc;window.localStorage.setItem(KEY,JSON.stringify(o));}catch(e){canSave=false}}
/* the Boh wallet is shared by every lesson (boh_profile_v1); this lesson only adds to it */
function profile(){try{return JSON.parse(window.localStorage.getItem('boh_profile_v1')||'null')}catch(e){return null}}
function wallet(){const p=profile();return Math.max(0,Math.floor((p&&p.cashi)||0))}
/* ===== parts ===== */
const PARTS=[
 {t:'Quick check',s:'essere & avere'},{t:'Chi parla? 1',s:'read the ending'},{t:'Il mio diario · io',s:'say it for io'},{t:'Sono, ho',s:'essere & avere mixed in'},
 {t:'Chi parla? 2',s:'who, then say it'},{t:'Il nostro diario · noi',s:'say it for noi'},{t:'Gli studenti · voi, loro',s:'say it for voi, loro'},{t:'Quiz',s:'graded, 20 items'}];
const L=(o)=>Object.assign({k:'learn'},o), W=(v,p,o)=>Object.assign({k:'who',v,p},o), T=(v,p,o)=>Object.assign({k:'type',v,p},o);
const DIARY_IO=[['studiare','',' la storia.','I study history.'],['parlare','',' italiano con il professore.','I speak Italian with the teacher.'],['ascoltare','',' la professoressa.','I listen to the teacher.'],['mangiare','',' un panino durante la ricreazione.','I eat a sandwich during the break.'],['comprare','',' un quaderno.','I buy a notebook.'],['essere','',' a scuola.','I am at school.'],['avere','',' il quaderno.','I have the notebook.']];
const DIARY_NOI=DIARY_IO.map(l=>l.slice());const DIARY_NOI_EN=['We study history.','We speak Italian with the teacher.','We listen to the teacher.','We eat a sandwich during the break.','We buy a notebook.','We are at school.','We have the notebook.'];
function diaryHTML(title,lines,p,ens){return '<div class="diary"><h3 class="dsp">'+title+'</h3>'+lines.map((l,i)=>'<div class="dl'+(i==0?' open':'')+'" tabindex="0" role="button"><span class="n">'+(i+1)+'</span>'+vb(l[0],p,{cap:true})+'<span lang="it">'+l[2]+'</span><div class="tr">'+ens[i]+'</div></div>').join('')+'</div>'}
function sentPlain(l,p){return vb(l[0],p,{cap:true})+'<span lang="it">'+l[2]+'</span>'}
const PARTSTEPS=[
/* 1 */[
 L({pose:'present',line:'Welcome back! Before the -are verbs, a quick check of essere, avere and the pronouns.',html:()=>'<div class="lz-card"><div class="pgrid">'+PK.map(p=>'<div class="pg"><b lang="it">'+LAB[p]+'</b><small>'+ENG[p]+'</small></div>').join('')+'</div><table class="tbl"><tr><th></th><th>essere · to be</th><th>avere · to have</th></tr>'+PK.map(p=>'<tr><td class="who">'+LAB[p]+'</td><td lang="it">'+formOf('essere',p)+'</td><td lang="it">'+formOf('avere',p)+'</td></tr>').join('')+'</table><p class="lz-note">Accents: a missing accent never loses points. The one exception: è (is) needs its accent; e means and.</p></div>',btn:'Start the check ›'}),
 W('essere','noi',{pre:'',post:' a scuola.',cap:true}),
 W('avere','voi',{pre:'',post:' il quaderno.',cap:true}),
 T('essere','io',{post:'a scuola.',en:'I am at school.'}),
 T('avere','tu',{post:'il quaderno.',en:'You have the notebook.'}),
 T('essere','lui',{pre:'Marco',post:'a scuola.',en:'Marco is at school.'}),
 T('avere','noi',{post:'un panino.',en:'We have a sandwich.'}),
 T('essere','voi',{post:'a scuola.',en:'You all are at school.'}),
 T('avere','loro',{pre:'Gli studenti',post:'il quaderno.',en:'The students have the notebook.'})],
/* 2 */[
 L({pose:'present',line:'Verbs that end in -are work like TO in English. To eat = mangiare.',html:()=>'<div class="lz-card"><h3 class="dsp">The <span class="pk">are</span> acts like the word TO in English</h3><div class="vlist">'+REGV.map(v=>'<div class="vrow">'+inf(v)+'<small>= '+V[v].en+'</small></div>').join('')+'</div><p class="lz-note">In English we say <b>to</b> eat. In Italian the <b>are</b> at the end does that job: mangiare = to eat. The bold underlined part stays the same.</p></div>',btn:'Next ›'}),
 L({pose:'point-you',line:'The ending shows who. So you usually drop the pronoun.',html:()=>'<div class="lz-card"><h3 class="dsp">parlare · the ending shows who</h3><table class="tbl">'+PK.map(p=>'<tr><td class="who">'+LAB[p]+'</td><td style="font-size:22px">'+vb('parlare',p)+'</td><td class="en">'+V.parlare.eng[PK.indexOf(p)]+'</td></tr>').join('')+'</table><p class="lz-note">studiare and mangiare: the root already ends in i, so tu and noi keep just one i: '+vb('studiare','tu',{plain:true})+', '+vb('studiare','noi',{plain:true})+', '+vb('mangiare','tu',{plain:true})+', '+vb('mangiare','noi',{plain:true})+'.</p></div>',btn:'Try it: Chi parla? ›'}),
 W('parlare','io',{post:' italiano con il professore.',cap:true}),
 W('ascoltare','tu',{post:' la professoressa.',cap:true}),
 W('mangiare','lui',{pre:'Marco ',post:' un panino.'}),
 W('comprare','noi',{post:' un quaderno.',cap:true}),
 W('studiare','voi',{post:' la storia.',cap:true}),
 W('parlare','loro',{pre:'Gli studenti ',post:' italiano.'})],
/* 3 */[
 L({pose:'present',line:'The ending shows who. So io, tu and noi can stay home.',html:()=>diaryHTML('Il mio diario',DIARY_IO,'io',DIARY_IO.map(l=>l[3]))+'<p class="lz-note">Tap a line for English. Bold underlined stays the same. The pink ending shows who.</p>',btn:'Write my own lines ›'}),
 {k:'choice',pat:'drop-pronoun',v:'studiare',p:'io',q:'Do you need to say <b lang="it">io</b> in <b lang="it">Studio la storia</b>?',opts:[{t:'No: the ending <b>-o</b> already shows io.',ok:true},{t:'Yes: Italian always needs io.',why:'Not always. The ending changes with the person, so the pronoun is usually dropped. The <b>-o</b> already shows <b>io</b>.'}],okWhy:'Right. The ending <b>-o</b> shows <b>io</b>, so the pronoun is usually dropped (you add it only to stress who).',pose:'point-you',line:'Quick idea check.'},
 ...DIARY_IO.map(l=>T(l[0],'io',{post:l[2].trim(),en:l[3]}))],
/* 4 */[
 L({pose:'finger-up',line:'Essere and avere are not -are verbs. Learn their forms by heart.',html:()=>'<div class="lz-card"><table class="tbl"><tr><th></th><th>essere · to be</th><th>avere · to have</th></tr>'+PK.map(p=>'<tr><td class="who">'+LAB[p]+'</td><td lang="it">'+formOf('essere',p)+'</td><td lang="it">'+formOf('avere',p)+'</td></tr>').join('')+'</table><p class="lz-note"><b lang="it">è</b> (with the accent) = is. <b lang="it">e</b> = and. A missing accent never loses points, except è vs e.</p></div>',btn:'Next ›'}),
 {k:'choice',pat:'e-è',v:'essere',p:'lui',q:'<span lang="it">Marco è a scuola e ha un quaderno.</span> Which word means “and”?',opts:[{t:'è',lang:1,why:'<b lang="it">è</b> with the accent means “is” (<span lang="it">Marco è a scuola</span> = Marco is at school). It is not “and”.'},{t:'e',ok:true,lang:1},{t:'ha',lang:1,why:'<b lang="it">ha</b> means “has” (<span lang="it">Marco ha un quaderno</span>). It is not “and”.'}],okWhy:'<b lang="it">e</b> without the accent means “and”. <b lang="it">è</b> with the accent means “is”: Marco <b lang="it">è</b> at school <b lang="it">e</b> has a notebook.'},
 T('essere','tu',{post:'a scuola.',en:'You are at school.'}),
 T('essere','lui',{pre:'La professoressa',post:'a scuola.',en:'The teacher is at school.'}),
 T('avere','io',{post:'un panino.',en:'I have a sandwich.'}),
 T('avere','lui',{pre:'Marco',post:'un quaderno.',en:'Marco has a notebook.'}),
 T('studiare','tu',{post:'la storia.',en:'You study history.'}),
 T('ascoltare','tu',{post:'la professoressa.',en:'You listen to the teacher.'}),
 T('mangiare','lui',{pre:'Marco',post:'un panino.',en:'Marco eats a sandwich.'}),
 T('essere','io',{post:'a scuola.',en:'I am at school.'})],
/* 5 */[
 W('studiare','noi',{post:' la storia.',cap:true}),T('studiare','lui',{pre:'Marco',post:'la storia.',en:'Marco studies history.'}),
 W('ascoltare','voi',{post:' la professoressa.',cap:true}),T('ascoltare','tu',{post:'la professoressa.',en:'You listen to the teacher.'}),
 W('comprare','lui',{pre:'Marco ',post:' un quaderno.'}),T('comprare','loro',{pre:'Gli studenti',post:'un quaderno.',en:'The students buy a notebook.'}),
 W('mangiare','io',{post:' un panino durante la ricreazione.',cap:true}),T('mangiare','voi',{post:'un panino.',en:'You all eat a sandwich.'}),
 W('avere','loro',{post:' il quaderno.',cap:true}),T('avere','tu',{post:'il quaderno.',en:'You have the notebook.'})],
/* 6 */[
 L({pose:'present',line:'Now it is our diary. Everything we do together ends in the same pink ending.',html:()=>diaryHTML('Il nostro diario',DIARY_NOI,'noi',DIARY_NOI_EN)+'<p class="lz-note">Tap a line for English. Same bold underlined part, new ending for noi.</p>',btn:'Rewrite it for noi ›'}),
 ...DIARY_IO.map((l,i)=>T(l[0],'noi',{post:l[2].trim(),en:DIARY_NOI_EN[i],src:sentPlain(l,'io'),lab:'Rewrite for noi · we'}))],
/* 7 */[
 L({pose:'present',line:'The students (loro) and you all (voi) also have their own endings.',html:()=>'<div class="diary"><h3 class="dsp">Loro · they</h3>'+[['studiare',' la storia.','The students study history.','Gli '],['parlare',' italiano con il professore.','They speak Italian with the teacher.'],['mangiare',' un panino durante la ricreazione.','They eat a sandwich during the break.'],['avere',' il quaderno.','They have the notebook.'],['essere',' a scuola.','They are at school.']].map((l,i)=>'<div class="dl"><span class="n">'+(i+1)+'</span>'+(l[3]?'<span lang="it">Gli studenti </span>'+vb(l[0],'loro'):vb(l[0],'loro',{cap:true}))+'<span lang="it">'+l[1]+'</span><div class="tr">'+l[2]+'</div></div>').join('')+'<h3 class="dsp">Voi · you all</h3>'+[['ascoltare',' la professoressa.','You all listen to the teacher.'],['comprare',' un quaderno.','You all buy a notebook.'],['essere',' a scuola.','You all are at school.']].map((l,i)=>'<div class="dl"><span class="n">'+(i+1)+'</span>'+vb(l[0],'voi',{cap:true})+'<span lang="it">'+l[1]+'</span><div class="tr">'+l[2]+'</div></div>').join('')+'</div><p class="lz-note">loro ends in <b>-ano</b>, voi ends in <b>-ate</b>.</p>',btn:'Your turn ›'}),
 T('studiare','loro',{pre:'Gli studenti',post:'la storia.',en:'The students study history.',src:sentPlain(DIARY_IO[0],'io'),lab:'Gli studenti = loro · they'}),
 T('parlare','loro',{pre:'Gli studenti',post:'italiano.',en:'The students speak Italian.',lab:'Gli studenti = loro · they'}),
 T('ascoltare','voi',{post:'la professoressa.',en:'You all listen to the teacher.',src:sentPlain(DIARY_IO[2],'io'),lab:'Rewrite for voi · you all'}),
 T('mangiare','voi',{post:'un panino durante la ricreazione.',en:'You all eat a sandwich during the break.',src:sentPlain(DIARY_IO[3],'io'),lab:'Rewrite for voi · you all'}),
 T('comprare','loro',{pre:'Gli studenti',post:'un quaderno.',en:'The students buy a notebook.',lab:'Gli studenti = loro · they'}),
 T('essere','voi',{post:'a scuola.',en:'You all are at school.',lab:'Rewrite for voi · you all'}),
 T('avere','loro',{pre:'Gli studenti',post:'il quaderno.',en:'The students have the notebook.',lab:'Gli studenti = loro · they'}),
 T('essere','loro',{pre:'Gli studenti',post:'a scuola.',en:'The students are at school.',lab:'Gli studenti = loro · they',extra:'<b lang="it">sono</b> is both <b>io</b> and <b>loro</b>. The sentence tells you which one.'})]
];
const QZ=[
 {k:'type',v:'studiare',p:'io',post:'la storia.',en:'I study history.'},
 {k:'who',v:'studiare',p:'tu',post:' la storia.',cap:true},
 {k:'type',v:'parlare',p:'tu',post:'italiano con il professore.',en:'You speak Italian with the teacher.'},
 {k:'type',v:'ascoltare',p:'lui',pre:'Marco',post:'la professoressa.',en:'Marco listens to the teacher.'},
 {k:'who',v:'mangiare',p:'noi',post:' un panino.',cap:true},
 {k:'type',v:'mangiare',p:'noi',post:'un panino durante la ricreazione.',en:'We eat a sandwich during the break.'},
 {k:'type',v:'comprare',p:'voi',post:'un quaderno.',en:'You all buy a notebook.'},
 {k:'type',v:'essere',p:'io',post:'a scuola.',en:'I am at school.'},
 {k:'who',v:'ascoltare',p:'voi',post:' la professoressa.',cap:true},
 {k:'type',v:'studiare',p:'loro',pre:'Gli studenti',post:'la storia.',en:'The students study history.'},
 {k:'type',v:'avere',p:'tu',post:'il quaderno.',en:'You have the notebook.'},
 {k:'type',v:'essere',p:'lui',pre:'Il professore',post:'a scuola.',en:'The teacher is at school.'},
 {k:'who',v:'parlare',p:'lui',pre:'Marco ',post:' italiano.'},
 {k:'type',v:'mangiare',p:'tu',post:'un panino a scuola.',en:'You eat a sandwich at school.'},
 {k:'type',v:'essere',p:'noi',post:'a scuola.',en:'We are at school.'},
 {k:'type',v:'avere',p:'voi',post:'un panino.',en:'You all have a sandwich.'},
 {k:'who',v:'avere',p:'loro',post:' un quaderno.',cap:true},
 {k:'type',v:'studiare',p:'noi',post:'la storia.',en:'We study history.'},
 {k:'type',v:'ascoltare',p:'tu',post:'la professoressa.',en:'You listen to the teacher.'},
 {k:'who',v:'comprare',p:'io',post:' un quaderno.',cap:true}
];
/* ===== rendering ===== */
const app=document.getElementById('lz');
const POSE={};['wave','present','point-you','finger-up','thumbs-up-wink'].forEach(p=>{POSE[p]='../assets/guide/bust/'+p+'.webp'});
let run=null,cur=null,qz=null,view='home';
const sub=(i)=>mem.done[i]?'Done ✓ '+(mem.best[i]||0)+'% · replay':(unlocked(i)?(mem.stuck[i]?'Again · best '+mem.stuck[i].best+'%':'Start ›'):'Locked');
function allPassed(){return mem.done.every(x=>x)}
function unlocked(i){return mem.open||i===0||!!mem.done[i-1]}
function curPart(){for(let i=0;i<8;i++)if(!mem.done[i])return i;return -1}
function dots(n){const c=curPart();return '<div class="lz-dots" aria-label="Progress: '+mem.done.reduce((a,b)=>a+b,0)+' of 8 parts done">'+[0,1,2,3,4,5,6,7].map(i=>'<i class="'+(mem.done[i]?'on':(i===(n==null?c:n)?'cur':''))+'"></i>').join('')+'</div>'}
function hdr(back,act,title,subt){return '<header class="lz-top">'+(back?'<button class="lz-back" data-act="'+act+'">&lsaquo; '+back+'</button>':'')+'<div class="lz-tt"><b class="dsp">'+title+'</b><span>'+subt+'</span></div><div class="lz-wal" aria-label="Boh Cashi balance: '+wallet()+'">'+wallet()+' BC</div></header>'}
function stage(pose,line){return '<div class="lz-stage"><div class="lz-bust" id="bust" role="img" aria-label="Prof. Lo So" style="background-image:url('+POSE[pose]+')"></div><div class="lz-bub" id="bub"><span class="bt">'+line+'</span></div></div>'}
function setBub(line,pose){const b=document.getElementById('bub');if(b)b.firstChild.innerHTML=line;if(pose){const s=document.getElementById('bust');if(s)s.style.backgroundImage='url('+POSE[pose]+')'}}
function setPose(pose){const s=document.getElementById('bust');if(s)s.style.backgroundImage='url('+POSE[pose]+')'}
function paint(h,focusSel){autoCancel();app.innerHTML='<div class="lz">'+h+'</div>';app.scrollTop=0;
 const f=focusSel&&app.querySelector(focusSel);if(f&&!/Mobi|Android|iPhone/.test(navigator.userAgent))try{f.focus({preventScroll:true})}catch(e){}}
function accRow(){return '<div class="acc" aria-label="Accent buttons">'+['à','è','é','ì','ò','ù'].map(c=>'<button type="button" data-acc="'+c+'" aria-label="insert '+c+'">'+c+'</button>').join('')+'</div>'}
function whoBtns(){return '<div class="lz-opts" id="opts">'+PK.map(p=>'<button class="lz-opt" data-p="'+p+'">'+LAB[p]+'<small>'+ENG[p]+'</small></button>').join('')+'</div>'}
function say(){return ['Yes!','Great!','Perfect!','Exactly!','Nice work!'][Math.floor(Math.random()*5)]}
/* HOME */
function home(){view='home';run=null;cur=null;qz=null;const c=curPart();
 const warm='Warm-up: who is eating? “Marco <span class="vb" lang="it"><b class="rt">mangi</b><span class="en" id="wend">a</span></span> un panino.”';
 const map=PARTS.map((p,i)=>{const st=mem.done[i]?'done':(!unlocked(i)?'lock':(i===c?'cur':''));
  return '<li><button class="lz-part '+(st==='done'?'':st)+'" '+(unlocked(i)?'data-part="'+i+'"':'disabled aria-disabled="true"')+'><span class="n">'+(i+1)+'</span><span class="t"><b class="dsp">'+p.t+'</b><span>'+sub(i)+'</span></span></button></li>'}).join('');
 paint(hdr('Italiano 2','leave', 'A scuola 3','Il mio diario')+dots()+stage('wave',warm)+whoBtns()+'<div class="lz-fb" id="fb0"></div><div class="lz-card" id="ladcard"><h3 class="dsp">The ladder</h3>'+ladderHTML(null,true)+'<p class="lz-note">Pass each rung with 85% right on the first try to climb. '+(c<0?'You are at the top!':'Next rung: '+(c+1)+'.')+'</p></div><ul class="lz-map" aria-label="Parts">'+map+'</ul><p class="lz-note">Each right card pays 2 BC (1 after a miss). Climbing a rung pays 5 BC once. Replays pay 0.</p>'
 +'<div class="lz-card"><h3 class="dsp">I verbi della scuola</h3><div class="chips">'+REGV.map(v=>'<span class="chip">'+inf(v)+'<small>'+V[v].en+'</small></span>').join('')+'</div></div>'
 +(canSave?'':'<p class="lz-note">Your progress is not being saved on this device. It still works while this page stays open.</p>')
 +'<button class="lz-tch" data-act="teacher">Teacher</button><p class="as3-stamp">Boh. Created by Assunta Scotto, 2026.</p>');
 let warmDone=false;
 app.querySelectorAll('#opts .lz-opt').forEach(b=>b.onclick=()=>{if(warmDone)return;const q=b.dataset.p,fb=document.getElementById('fb0');
  if(q==='lui'){warmDone=true;b.classList.add('ok');document.getElementById('wend').classList.add('pk');fb.className='lz-fb ok';fb.innerHTML='<div class="a">Yes!</div><div class="m"><b>Why:</b> '+whoRight('mangiare','lui')+' Nobody said “he”, but the ending did.</div>';setPose('thumbs-up-wink')}
  else{b.classList.add('no');b.disabled=true;fb.className='lz-fb pop';fb.innerHTML='<div class="a">Not '+LAB[q]+'.</div><div class="m"><b>Why:</b> '+whoWrong('mangiare','lui',q)+'</div>';setPose('finger-up');document.getElementById('wend').classList.add('pk')}})}
/* PART RUNNER */
function startPart(n){run={n,steps:PARTSTEPS[n].map((s,k)=>Object.assign({},s,{sid:k})),i:0,ok:0,tot:0,pat:{},patTot:{},patCtx:{},row:0,ci:null,cis:[],miss:[],helpDone:false};step()}
function stepCount(){return run.steps.length}
function sentenceHTML(s,filled){const pre=s.pre?'<span lang="it">'+s.pre+'</span> ':'';const c=!s.pre;
 return pre+(filled?vb(s.v,s.p,{cap:c}):'<span class="blank" aria-label="blank"></span>')+' <span lang="it">'+s.post+'</span>'}
function stepTop(){const s=run.steps[run.i];return hdr('Parts','parts',PARTS[run.n].t,'Part '+(run.n+1)+' · step '+(run.i+1)+' of '+stepCount())+dots(run.n)}
function step(){
 if(run.i>=run.steps.length)return endPart();
 view='part';
 cur=run.steps[run.i];cur.tries=0;cur.done=false;
 if(cur.k==='learn'){paint(stepTop()+stage(cur.pose,cur.line)+cur.html()+'<div class="grow"></div><button class="lz-btn" data-act="next" id="nx">'+cur.btn+'</button>','#nx');
  app.querySelectorAll('.dl').forEach(d=>{const t=()=>d.classList.toggle('open');d.onclick=t;d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});return}
 if(cur.k==='who'){const s=cur;const retry=s.retry?'<div class="tn" style="text-align:center">Back again: try it from memory.</div>':'';
  paint(stepTop()+stage('point-you',s.retry?'This one came back. Read the ending.':'Nobody says who. Read the ending.')+retry+'<div class="lz-q"><small>Who is talking?</small></div><div class="sent" id="sent">'+(s.pre?'<span lang="it">'+s.pre+'</span>':'')+vb(s.v,s.p,{plain:true,cap:!s.pre})+'<span lang="it">'+s.post+'</span></div>'+whoBtns()+'<div class="lz-fb" id="fb"></div><div id="nxw"></div>');
  app.querySelectorAll('#opts .lz-opt').forEach(b=>b.onclick=()=>whoTap(b));return}
 if(cur.k==='type'){const s=cur;
  const lab=s.lab||(s.pre?s.pre+' = '+(s.p==='lui'?'lui / lei':LAB[s.p]):'Say it for '+LAB[s.p]+' · '+ENG[s.p]);
  paint(stepTop()+stage('point-you',s.retry?'This one came back. Type it from memory.':'Type the whole word.')+(s.retry?'<div class="tn" style="text-align:center">Back again: try it from memory.</div>':'')+'<div class="lz-q"><small>'+lab+'</small></div>'+(s.src?'<div class="src">Your diary: '+s.src+'</div>':'')+'<div class="sent" id="sent">'+sentenceHTML(s,false)+'</div><div class="eng">'+s.en+'</div><div class="eng" style="font-size:17px">'+inf(s.v)+' = '+V[s.v].en+'</div>'
   +'<div class="row-in"><input id="ti" type="text" lang="it" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="type the whole word" aria-label="Type the verb"><button class="go" id="go">Check</button></div>'+accRow()+'<div class="lz-fb" id="fb"></div><div id="nxw"></div>','#ti');
  document.getElementById('go').onclick=submitType;document.getElementById('ti').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitType()}};return}
 if(cur.k==='choice'){const s=cur;
  let opts=s.opts.map((o,i)=>({o,i}));
  paint(stepTop()+stage(s.pose||'point-you',s.line||'Think about the ending.')+'<div class="lz-q txt" style="font-size:20px">'+s.q+'</div><div class="lz-opts two" id="opts">'+opts.map(x=>'<button class="lz-opt wide" data-i="'+x.i+'"'+(x.o.lang?' lang="it"':'')+'>'+x.o.t+'</button>').join('')+'</div><div class="lz-fb" id="fb"></div><div id="nxw"></div>');
  app.querySelectorAll('#opts .lz-opt').forEach(b=>b.onclick=()=>choiceTap(b));return}}
function nextBtn(label,ms){const w=document.getElementById('nxw');w.innerHTML='<div id="abw"></div><button class="lz-next" id="nx" data-act="next">'+(label||'Next ›')+'</button>';const n=document.getElementById('nx');n.scrollIntoView({block:'nearest'});if(!/Mobi|Android|iPhone/.test(navigator.userAgent))n.focus({preventScroll:true});
 if(ms){const mine=cur;autoStart(ms,()=>{if(view==='part'&&cur===mine)advance()})}}
function advance(){autoCancel();if(!run)return;run.i++;if(run.ci){const c=run.ci;run.ci=null;return showCheckin(c)}step()}
function fbMs(){const f=document.getElementById('fb');return readMs(f?f.innerHTML:'')}
function fbShow(cls,a,m){const fb=document.getElementById('fb');fb.className='lz-fb '+cls;fb.innerHTML='<div class="a">'+a+'</div><div class="m">'+m+'</div>';fb.scrollIntoView({block:'nearest'})}
function resolve(first,okAns){ // a step is finished
 if(okAns){pay('p'+run.n+':'+cur.sid,(first&&!cur.retry)?2:1);if(first)run.row=0}
 if(cur.retry)return;run.tot++;if(first)run.ok++;
 if(!first&&(cur.k==='who'||cur.k==='type')){const c=Object.assign({},cur,{retry:true});delete c.tries;delete c.done;run.steps.push(c)}}
function whoTap(b){if(cur.done)return;const q=b.dataset.p,s=cur;
 if(q===s.p){cur.done=true;b.classList.add('ok');document.getElementById('sent').innerHTML=(s.pre?'<span lang="it">'+s.pre+'</span>':'')+vb(s.v,s.p,{cap:!s.pre})+'<span lang="it">'+s.post+'</span>';
  document.querySelectorAll('#opts .lz-opt').forEach(x=>x.disabled=true);
  fbShow('ok','Yes! '+vb(s.v,s.p,{cap:!s.pre}),'<b>Why:</b> '+whoRight(s.v,s.p));setBub(say(),'thumbs-up-wink');resolve(s.tries===0,true);nextBtn(null,AUTO.ok)}
 else{s.tries++;b.classList.add('no');b.disabled=true;document.getElementById('sent').innerHTML=(s.pre?'<span lang="it">'+s.pre+'</span>':'')+vb(s.v,s.p,{cap:!s.pre})+'<span lang="it">'+s.post+'</span>';
  fbShow('pop','Not '+LAB[q]+'.','<b>Why:</b> '+whoWrong(s.v,s.p,q));setBub('Not yet. Look at the pink.','finger-up');if(s.tries===1)noteMiss('pair:'+pairKey(s.p,q),s)}}
function submitType(){if(cur.done)return;const inp=document.getElementById('ti'),s=cur;const val=inp.value;
 if(!val.trim()){fbShow('pop','Type the word first.','Fill in the blank with the whole verb.');return}
 const r=checkTyped(s.v,s.p,val);cur.done=true;inp.disabled=true;document.getElementById('go').disabled=true;
 const filled=document.getElementById('sent');filled.innerHTML=sentenceHTML(s,true);
 if(r.ok){let m='<b>Why:</b> '+baseWhy(s.v,s.p);if(r.acute)m+=' (Italian writes it with the other accent: è.)';if(s.extra)m+=' '+s.extra;
  fbShow('ok','Yes! '+vb(s.v,s.p,{cap:!s.pre}),m);setBub(say(),'thumbs-up-wink');resolve(s.tries===0,true);nextBtn(null,r.acute?fbMs():AUTO.ok);return}
 else{inp.classList.add('bad');fbShow('pop','It’s: '+vb(s.v,s.p,{cap:!s.pre}),'<b>Why:</b> '+whyTyped(s.v,s.p,val,r)+(s.extra?' '+s.extra:''));setBub('Not yet. Look at the pink.','finger-up');s.tries=1;resolve(false,false);noteMiss(patOf(s.v,s.p,val,r),s)}
 nextBtn(null,fbMs())}
function choiceTap(b){if(cur.done)return;const s=cur,o=s.opts[+b.dataset.i];const ok=!!o.ok;
 if(ok){cur.done=true;b.classList.add('ok');document.querySelectorAll('#opts .lz-opt').forEach(x=>x.disabled=true);
  fbShow('ok','Yes!','<b>Why:</b> '+s.okWhy);setBub(say(),'thumbs-up-wink');resolve(s.tries===0,true);nextBtn(null,AUTO.ok)}
 else{s.tries++;b.classList.add('no');b.disabled=true;
  fbShow('pop','Not '+o.t.replace(/<[^>]+>/g,'')+'.','<b>Why:</b> '+o.why);setBub('Not yet. Look at the pink.','finger-up');if(s.tries===1)noteMiss(s.pat||'drop-pronoun',s)}}
/* TEACHER */
function teacher(msg,ok){view='teacher';paint(hdr('Parts','parts','Teacher','tools')+dots()+(ok?'<div class="lz-card"><h3 class="dsp">Teacher tools</h3><p class="lz-note" style="text-align:left">'+(msg||'')+'</p><button class="lz-ghost" data-act="tOpen">Open all 8 parts</button><button class="lz-ghost" data-act="tReset">Reset parts and quiz tries</button></div>':'<div class="lz-card"><h3 class="dsp">Teacher code</h3><div class="row-in"><input id="tc" type="password" inputmode="numeric" autocomplete="off" placeholder="code" aria-label="Teacher code"><button class="go" id="tg">Enter</button></div><div class="lz-fb" id="fb"></div></div>'),'#tc');
 const tg=document.getElementById('tg');if(tg){const go=()=>{if(document.getElementById('tc').value.trim()==='5697')teacher('',true);else{const f=document.getElementById('fb');f.className='lz-fb pop';f.innerHTML='<div class="a">That code is not right.</div>'}};tg.onclick=go;document.getElementById('tc').onkeydown=e=>{if(e.key==='Enter')go()}}}
/* QUIZ */
const QTRIES=2;
function finalizeProg(){const q=mem.quiz;if(q.inProgress&&q.prog){const items=q.prog.items.slice();while(items.length<QZ.length)items.push({c:0,miss:true,prompt:qPrompt(QZ[items.length]),ans:qAnswer(QZ[items.length]),typed:'(not answered)'});
  const score=items.reduce((a,x)=>a+x.c,0);q.last={name:q.prog.name,score,total:QZ.length,date:q.prog.date,attempt:q.prog.attempt,items};q.inProgress=false;q.prog=null;settleQuiz(q.last);save()}else if(q.inProgress){q.inProgress=false;save()}}
function qPrompt(s){return s.k==='who'?'Who is talking: '+(s.pre||'')+plain(s)+'':'Say it for '+LAB[s.p]+': '+(s.pre?s.pre+' ':'')+'____ '+s.post}
function plain(s){const w=formOf(s.v,s.p);return (s.cap&&!s.pre?cap1(w):w)+s.post}
function qAnswer(s){return s.k==='who'?LAB[s.p]:(s.pre?'':'')+formOf(s.v,s.p)}
function quizIntro(){view='qintro';finalizeProg();const q=mem.quiz;
 if(q.used>=QTRIES)return quizLock();
 paint(hdr('Parts','parts','Quiz','Part 8 · graded')+dots(7)+stage('present','Graded quiz. No hints, no chart. Type your name first.')
 +'<div class="lz-card"><h3 class="dsp">20 items · try '+(q.used+1)+' of '+QTRIES+'</h3><p class="lz-note" style="text-align:left">Right on the first try = 1 point. Right on the second try = ½ point. A missing accent never loses points, except è (is) vs e (and). Your name stays on this device. Nothing is sent anywhere.</p>'
 +(mem.nameLocked?'<div class="who-lab">Name: '+esc(mem.name)+'</div>':'<input class="nm" id="nm" type="text" maxlength="30" autocomplete="off" placeholder="Type your name" aria-label="Your name" value="'+esc(mem.name)+'"><div class="lz-fb" id="fb"></div>')+'</div>'
 +'<div class="grow"></div><div class="lz-row">'+(q.last?'<button class="lz-ghost" data-act="qlast">See my last result</button>':'')+'<button class="lz-btn" data-act="qstart" id="qs">Start the quiz ›</button></div>',mem.nameLocked?'#qs':'#nm')}
function quizLock(){view='qlock';paint(hdr('Parts','parts','Quiz','Part 8 · graded')+dots(7)+stage('finger-up','You used both tries on this device.')+'<div class="lz-card"><h3 class="dsp">Both tries are used</h3><p class="lz-note" style="text-align:left">Ask your teacher to unlock the quiz.</p><div class="row-in"><input id="tc" type="password" inputmode="numeric" autocomplete="off" placeholder="teacher code" aria-label="Teacher code"><button class="go" id="tg">Unlock</button></div><div class="lz-fb" id="fb"></div></div><div class="grow"></div>'+(mem.quiz.last?'<button class="lz-ghost" data-act="qlast">See my last result</button>':''));
 const go=()=>{if(document.getElementById('tc').value.trim()==='5697'){mem.quiz.used=0;mem.nameLocked=false;save();quizIntro()}else{const f=document.getElementById('fb');f.className='lz-fb pop';f.innerHTML='<div class="a">That code is not right.</div>'}};
 document.getElementById('tg').onclick=go;document.getElementById('tc').onkeydown=e=>{if(e.key==='Enter')go()}}
function quizStart(){let nm=mem.name;if(!mem.nameLocked){const el=document.getElementById('nm');nm=(el?el.value:'').trim();
  if(nm.replace(/[^A-Za-zÀ-ÿ]/g,'').length<2){const f=document.getElementById('fb');f.className='lz-fb pop';f.innerHTML='<div class="a">Type your name first.</div><div class="m">At least 2 letters. It stays on this device.</div>';el&&el.focus();return}
  mem.name=nm;mem.nameLocked=true}
 mem.quiz.used++;mem.quiz.inProgress=true;const d=new Date();
 mem.quiz.prog={items:[],name:mem.name,date:d.toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'})+', '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}),attempt:mem.quiz.used};save();
 qz={i:0,tries:0,done:false,g:[],key:''};qItem()}
function qTop(){return hdr('Parts','qleave','Quiz','Item '+(qz.i+1)+' of '+QZ.length)+dots(7)}
function qItem(){if(qz.i>=QZ.length)return quizEnd();const s=QZ[qz.i];qz.tries=0;qz.done=false;qz.g=[];qz.key='';view='quiz';
 const nm='<div class="tn" style="text-align:center">'+esc(mem.name)+' · try '+mem.quiz.used+' of '+QTRIES+'</div>';
 if(s.k==='who'){paint(qTop()+stage('point-you','Quiz: who is talking?')+nm+'<div class="lz-q"><small>Who is talking?</small></div><div class="sent" id="sent">'+(s.pre?'<span lang="it">'+s.pre+'</span>':'')+vb(s.v,s.p,{plain:true,cap:!s.pre&&true})+'<span lang="it">'+s.post+'</span></div>'+whoBtns()+'<div class="lz-fb" id="fb"></div><div id="nxw"></div>');
  app.querySelectorAll('#opts .lz-opt').forEach(b=>b.onclick=()=>qWho(b))}
 else{const lab=s.pre?s.pre+' = '+(s.p==='lui'?'lui / lei':LAB[s.p]):'Say it for '+LAB[s.p]+' · '+ENG[s.p];
  paint(qTop()+stage('point-you','Quiz: type the whole word.')+nm+'<div class="lz-q"><small>'+lab+'</small></div><div class="sent" id="sent">'+sentenceHTML(s,false)+'</div><div class="eng">'+s.en+'</div><div class="eng" style="font-size:17px">'+inf(s.v)+' = '+V[s.v].en+'</div><div class="row-in"><input id="ti" type="text" lang="it" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="type the whole word" aria-label="Type the verb"><button class="go" id="go">Check</button></div>'+accRow()+'<div class="lz-fb" id="fb"></div><div id="nxw"></div>','#ti');
  document.getElementById('go').onclick=qType;document.getElementById('ti').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();qType()}}}}
function qRecord(c,typed){const s=QZ[qz.i];mem.quiz.prog.items.push({c,miss:c<1,prompt:qPrompt(s),ans:qAnswer(s),typed:(qz.g.length?qz.g.join(' → '):(typed||'')),key:qz.key||'',v:s.v,p:s.p});save()}
function qNext(){qz.i++;qItem()}
function qWho(b){if(qz.done)return;const s=QZ[qz.i],q=b.dataset.p;
 if(q===s.p){qz.done=true;const c=qz.tries===0?1:.5;b.classList.add('ok');document.querySelectorAll('#opts .lz-opt').forEach(x=>x.disabled=true);
  document.getElementById('sent').innerHTML=(s.pre?'<span lang="it">'+s.pre+'</span>':'')+vb(s.v,s.p,{cap:!s.pre})+'<span lang="it">'+s.post+'</span>';
  qz.g.push(LAB[s.p]);fbShow('ok','Yes! '+(c===1?'1 point.':'½ point.'),'<b>Why:</b> '+whoRight(s.v,s.p));qRecord(c,'');qNextBtn(AUTO.ok)}
 else{qz.tries++;qz.g.push(LAB[q]);if(qz.tries===1)qz.key='pair:'+pairKey(s.p,q);b.classList.add('no');b.disabled=true;
  if(qz.tries>=2){qz.done=true;document.querySelectorAll('#opts .lz-opt').forEach(x=>x.disabled=true);document.querySelector('#opts [data-p="'+s.p+'"]').classList.add('pop');
   document.getElementById('sent').innerHTML=(s.pre?'<span lang="it">'+s.pre+'</span>':'')+vb(s.v,s.p,{cap:!s.pre})+'<span lang="it">'+s.post+'</span>';
   fbShow('pop','It’s: '+LAB[s.p],'<b>Why:</b> '+whoWrong(s.v,s.p,q));qRecord(0,'');qNextBtn(fbMs())}
  else{fbShow('pop','Not '+LAB[q]+'. Try again for ½ point.','<b>Hint:</b> '+whoHint(s.v,s.p,q))}}}
function qNextBtn(ms){const w=document.getElementById('nxw');w.innerHTML='<div id="abw"></div><button class="lz-next" id="nx" data-act="qnext">'+(qz.i===QZ.length-1?'See my result ›':'Next ›')+'</button>';const n=document.getElementById('nx');n.scrollIntoView({block:'nearest'});if(!/Mobi|Android|iPhone/.test(navigator.userAgent))n.focus({preventScroll:true});
 if(ms){const idx=qz.i;autoStart(ms,()=>{if(view==='quiz'&&qz&&qz.i===idx)qNext()})}}
function qType(){if(qz.done)return;const s=QZ[qz.i],inp=document.getElementById('ti'),val=inp.value;
 if(!val.trim()){fbShow('pop','Type the word first.','Fill in the blank with the whole verb.');return}
 const r=checkTyped(s.v,s.p,val);const sentEl=document.getElementById('sent');
 if(r.ok){qz.done=true;const c=qz.tries===0?1:.5;inp.disabled=true;document.getElementById('go').disabled=true;sentEl.innerHTML=sentenceHTML(s,true);
  fbShow('ok','Yes! '+(c===1?'1 point.':'½ point.'),'<b>Why:</b> '+baseWhy(s.v,s.p));qz.g.push(val.trim());qRecord(c,'');qNextBtn(AUTO.ok)}
 else{qz.tries++;qz.g.push(val.trim());if(qz.tries===1)qz.key=patOf(s.v,s.p,val,r);
  if(qz.tries>=2){qz.done=true;inp.disabled=true;inp.classList.add('bad');document.getElementById('go').disabled=true;sentEl.innerHTML=sentenceHTML(s,true);
   fbShow('pop','It’s: '+vb(s.v,s.p,{cap:!s.pre}),'<b>Why:</b> '+whyTyped(s.v,s.p,val,r));qRecord(0,'');qNextBtn(fbMs())}
  else{fbShow('pop','Not yet. Try again for ½ point.','<b>Hint:</b> '+hintTyped(s.v,s.p,val,r));
   inp.value='';inp.focus()}}}
function quizEnd(){const q=mem.quiz;const items=q.prog.items;const score=items.reduce((a,x)=>a+x.c,0);
 q.last={name:q.prog.name,score,total:QZ.length,date:q.prog.date,attempt:q.prog.attempt,items};q.inProgress=false;q.prog=null;
 settleQuiz(q.last);save();quizResult(true)}
function quizResult(paid){view='qres';const l=mem.quiz.last;if(!l)return quizIntro();const pct=Math.round(l.score/l.total*100);const miss=l.items.filter(x=>x.c<1);
 const f=n=>(Math.round(n*2)/2).toString().replace('.5','½').replace(/^0½$/,'½');const sc=(n)=>Number.isInteger(n)?String(n):(Math.floor(n)?Math.floor(n):'')+'½';
 paint(hdr('Parts','parts','Quiz','Part 8 · result')+dots(7)+'<div class="rc" id="card"><h2 class="dsp">Boh · verbs in -are<br>A scuola 3 · Il mio diario · Quiz</h2><div class="nmv">'+esc(l.name)+'</div><div class="score">'+sc(l.score)+' / '+l.total+'</div><div class="score" style="font-size:26px">'+pct+'%</div><div class="row"><span>'+esc(l.date)+'</span><span>Try '+l.attempt+' of '+QTRIES+'</span></div>'
 +(miss.length?'<div class="miss"><b>Missed or second try:</b></div>'+miss.map(x=>'<div class="miss">'+esc(x.prompt)+'<br>You typed: <b>'+esc(x.typed||'—')+'</b> · Correct: <b lang="it">'+esc(x.ans)+'</b> · '+(x.c?'½ point':'0 points')+'</div>').join(''):'<div class="miss"><b>Perfect: nothing missed!</b></div>')+'</div>'
 +'<p class="lz-note">Take a screenshot of this card and turn it in.</p>'+quizLadderHTML(l,paid)+'<div class="lz-row"><button class="lz-btn" data-act="parts" id="bk">Back to parts</button></div>','#bk')}
function leaveQuiz(){autoCancel();const o=document.getElementById('lvw');if(o)o.remove();const w=document.createElement('div');w.id='lvw';w.innerHTML='<div class="lz-card"><h3 class="dsp">Leave the quiz?</h3><p class="lz-note" style="text-align:left">Items you have not answered will count as 0, and this try is used.</p><div class="lz-row"><button class="lz-ghost" data-act="qstay">Stay</button><button class="lz-btn" data-act="qquit">Leave</button></div></div>';app.firstChild.appendChild(w);w.scrollIntoView({block:'nearest'})}
/* ===== AUTO-ADVANCE (Boh rules: right = 1 s, wrong = reading time 4.5–9 s, tap bar to pause, Next always works) ===== */
const AUTO={ok:1000,doneNext:1500,quick:1600,minRead:4500,maxRead:9000};
const AT={id:0,tick:0,ms:0,end:0,held:false,fn:null};
function autoOff(){return window.AF_NO_AUTO===true}
function autoCancel(){clearTimeout(AT.id);clearInterval(AT.tick);AT.id=0;AT.tick=0;AT.fn=null;AT.held=false}
function readMs(html){const n=String(html||'').replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;return Math.max(AUTO.minRead,Math.min(AUTO.maxRead,2000+280*n))}
function autoStart(ms,fn){
 autoCancel();if(autoOff())return;const host=document.getElementById('abw');if(!host)return;
 AT.ms=ms;AT.fn=fn;AT.held=false;AT.end=Date.now()+ms;
 host.innerHTML='<button type="button" class="tip-bar" id="abar" aria-label="Pause the automatic next step"><i style="animation-duration:'+(ms/1000)+'s"></i><em id="alab"></em></button>';
 const quick=ms<=AUTO.quick;const upd=()=>{const el=document.getElementById('alab');if(!el)return;if(AT.held){el.textContent='Paused · tap Next when you’re ready';return}if(quick){el.textContent='Moving on…';return}el.textContent='Next in '+Math.max(0,Math.ceil((AT.end-Date.now())/1000))+' s · tap to pause'};
 upd();AT.tick=setInterval(upd,250);
 AT.id=setTimeout(()=>{const f=AT.fn;autoCancel();if(f)f()},ms);
 document.getElementById('abar').onclick=()=>{if(AT.held)return;AT.held=true;clearTimeout(AT.id);clearInterval(AT.tick);const b=document.getElementById('abar');if(b)b.classList.add('held');upd()}}
/* ===== wallet: each right card pays (Boh lezione.js: full, or half after a miss, at least 1) ===== */
function pay(k,bc){if(!bc||mem.paid[k])return 0;mem.paid[k]=bc;save();
 try{const p=profile();if(p){p.cashi=(p.cashi||0)+bc;p.lifetime=(p.lifetime||0)+bc;p._t=Date.now();window.localStorage.setItem('boh_profile_v1',JSON.stringify(p))}}catch(e){}
 const w=document.querySelector('.lz-wal');
 if(w){w.firstChild.nodeValue=wallet()+' BC';w.setAttribute('aria-label','Boh Cashi balance: '+wallet());const old=w.querySelector('.lz-plus');if(old)old.remove();const sp=document.createElement('span');sp.className='lz-plus';sp.textContent='+'+bc+' BC';w.appendChild(sp);setTimeout(()=>{if(sp.parentNode)sp.remove()},1800)}
 return bc}
/* ===== mistake patterns + check-in ===== */
function pairKey(a,b){return [a,b].sort((x,y)=>PK.indexOf(x)-PK.indexOf(y)).join('|')}
function patOf(v,p,raw,r){const d=V[v];if(r.plainE)return 'e-è';const T=r.T||norm(raw),b=base(T);
 if(!T)return 'end:'+p;if(b===v)return 'inf';if(d.iare&&/ii/.test(b))return 'one-i';
 const hit=FORMS[b];if(hit){const same=hit.filter(h=>h.v===v&&h.p!==p);if(same.length)return 'pair:'+pairKey(p,same[0].p);
  const other=hit.filter(h=>h.v!==v);if(other.length)return 'mix'}
 return d.irr?'irr:'+v:'end:'+p}
function missPA(s){if(s.k==='choice'){const ok=s.opts.find(o=>o.ok);return{p:s.q.replace(/<[^>]+>/g,''),a:ok?ok.t.replace(/<[^>]+>/g,''):''}}return{p:qPrompt(s),a:qAnswer(s)}}
function noteMiss(key,s){if(!run)return;run.patTot[key]=(run.patTot[key]||0)+1;run.pat[key]=(run.pat[key]||0)+1;run.row++;run.patCtx[key]={v:s.v,p:s.p};
 const m=missPA(s);if(!run.miss.some(x=>x.p===m.p))run.miss.push({p:m.p,a:m.a,key});
 if(!run.ci&&(run.pat[key]>=2||run.row>=3)){run.ci={key,v:s.v,p:s.p,why:run.pat[key]>=2?'twice':'row'};run.pat[key]=0;run.row=0}}
function exRow(v,p){const d=V[v],i=PK.indexOf(p);return '<div class="vrow"><small class="who">'+LAB[p]+'</small>'+vb(v,p)+'<small>= '+d.eng[i]+'</small></div>'}
function patExplain(key,v,p){
 const rv=(v&&V[v]&&!V[v].irr)?v:'parlare';
 if(key==='e-è')return{title:'è (is) vs e (and)',html:'<p class="ci-t"><b lang="it">è</b> with the accent means “is”. <b lang="it">e</b> without the accent means “and”. A missing accent never loses points, except this one.</p><div class="vrow" lang="it">Marco è a scuola e ha un quaderno.</div><p class="ci-t">Marco is at school <b>and</b> has a notebook. If you can say “is” in English, write <b lang="it">è</b>.</p>'};
 if(key==='one-i')return{title:'only one i in studiare and mangiare',html:'<p class="ci-t">The root of these two verbs already ends in i. So <b>tu</b> and <b>noi</b> keep just one i: never two.</p>'+exRow('studiare','tu')+exRow('studiare','noi')+exRow('mangiare','tu')+exRow('mangiare','noi')};
 if(key==='inf')return{title:'the “to” form vs the form that shows who',html:'<p class="ci-t">The <b>are</b> at the end acts like the word <b>TO</b> (<span lang="it">mangiare</span> = to eat). To say who does it, keep the bold underlined root and use the ending for that person.</p>'+exRow(rv,'io')+exRow(rv,'noi')};
 if(key==='mix')return{title:'essere (to be) vs avere (to have)',html:'<p class="ci-t">Ask yourself: if English says <b>am / is / are</b>, use <b lang="it">essere</b>. If English says <b>have / has</b>, use <b lang="it">avere</b>. Neither one uses the -are endings.</p>'+exRow('essere',p||'io')+exRow('avere',p||'io')};
 if(key.indexOf('irr:')===0){const iv=key.slice(4);return{title:iv+': learn the forms by heart',html:'<p class="ci-t"><span lang="it">'+iv+'</span> is not an -are verb, so there is no root and ending to build. Learn the six forms.</p>'+PK.map(q=>exRow(iv,q)).join('')}}
 if(key.indexOf('pair:')===0){const [a,b]=key.slice(5).split('|');
  const nv=(v&&V[v]&&V[v].irr)?v:rv;
  let tip='Look at the ending, not at the English. <b>'+LAB[a]+'</b> ends in <b>-'+ENDLAB[PK.indexOf(a)]+'</b>. <b>'+LAB[b]+'</b> ends in <b>-'+ENDLAB[PK.indexOf(b)]+'</b>.';
  if(key==='pair:noi|voi')tip+=' <b>Noi</b> = I am in the group (we). <b>Voi</b> = I am talking to the group (you all).';
  if(key==='pair:lui|loro')tip+=' <b>-a</b> is one person. <b>-ano</b> is more than one.';
  if(V[nv].irr)tip='<span lang="it">'+nv+'</span> does not use the -are endings. Compare these two forms.';
  return{title:LAB[a]+' vs '+LAB[b],html:'<p class="ci-t">'+tip+'</p>'+exRow(nv,a)+exRow(nv,b)}}
 if(key==='drop-pronoun')return{title:'dropping io, tu, noi…',html:'<p class="ci-t">The ending already shows who, so Italian usually drops the pronoun. <span lang="it">Studio la storia</span> already means “I study history”.</p>'+exRow('studiare','io')};
 const pp=p||'noi',vv=(v&&V[v]&&!V[v].irr)?v:'parlare';
 return{title:'the ending for '+LAB[pp],html:'<p class="ci-t">For <b>'+LAB[pp]+'</b> ('+ENG[pp]+') the ending is <b>-'+ENDLAB[PK.indexOf(pp)]+'</b>. Here are all six forms of <span lang="it">'+vv+'</span>.</p>'+PK.map(q=>exRow(vv,q)).join('')}}
function showCheckin(c){view='checkin';const ex=patExplain(c.key,c.v,c.p);run.cis.push(ex.title);
 const last=run.miss.slice(-2);
 paint(hdr('Parts','parts',PARTS[run.n].t,'Part '+(run.n+1)+' · check-in')+dots(run.n)+stage('finger-up',c.why==='twice'?'Let’s check in. You missed this pattern twice.':'Let’s check in. That was three misses in a row.')
 +'<div class="lz-card ci"><h3 class="dsp">Check-in: '+ex.title+'</h3>'+ex.html+(last.length?'<div class="hl-list">'+last.map(x=>'<div><b>'+esc(x.p)+'</b><span lang="it">'+esc(x.a)+'</span></div>').join('')+'</div>':'')+'</div><div class="grow"></div><button class="lz-btn" id="ci" data-act="ciok">Got it, keep going ›</button>','#ci')}
/* ===== the ladder: 8 rungs, pass a rung with 85% (Boh italiano2 pass rule) ===== */
function ladderHTML(hi,compact){const n=mem.done.reduce((a,b)=>a+b,0),c=hi==null?curPart():hi;
 return '<div class="ladder'+(compact?' sm':'')+'" role="img" aria-label="Ladder: '+n+' of 8 rungs climbed">'+[0,1,2,3,4,5,6,7].map(i=>'<div class="rg '+(mem.done[i]?'on':(i===c?'cur':''))+'" style="height:'+((compact?30:36)+i*(compact?8:12))+'px"><b>'+(i+1)+'</b></div>').join('')+'</div>'}
function itemsHTML(items){return '<div class="hl-list">'+items.map(x=>'<div><b>'+esc(x.p)+'</b><span lang="it">'+esc(x.a)+'</span></div>').join('')+'</div>'}
function topKey(keys){let b=null,m=0;for(const k in keys)if(keys[k]>m){m=keys[k];b=k}return b}
function helpHTML(c){const n=c.n;
 if(c.was)return{h:'<div class="hl-card"><b class="hl-h">Not 85% this time</b><p>Your rung stays climbed. You can try again any time.</p></div>',gate:false};
 const items=c.items.slice(0,3);
 if(n<=1)return{h:'<div class="hl-card"><b class="hl-h">'+(c.pct>=70?'So close!':'Not yet.')+'</b><p>You need '+c.need+' more '+c.unit+' to pass.</p><p class="hl-s">Read your missed items, then try again.</p>'+itemsHTML(items)+'</div>',gate:false};
 if(n===2){const ex=patExplain(c.key||('end:'+(c.p||'noi')),c.v,c.p);const gate=!c.noBtn&&!c.helpDone;
  return{h:'<div class="hl-card hl-v"><b class="hl-h">Review with Boh · 1 min</b><p><b>'+ex.title+'</b></p>'+ex.html+itemsHTML(items)+(c.noBtn?'':'<button class="hl-btn" data-act="hl">'+(c.helpDone?'Done ✓ Read it again':'I read it and said each one out loud')+'</button>')+'</div>',gate}}
 if(n===3){const gate=!c.noBtn&&!c.helpDone;
  return{h:'<div class="hl-card hl-n"><b class="hl-h">Write in your notebook</b><p>Copy these <b>by hand</b>.</p>'+itemsHTML(items)+(c.noBtn?'':'<button class="hl-btn" data-act="hl">'+(c.helpDone?'Written ✓ Good!':'I wrote it in my notebook')+'</button>')+'</div>',gate}}
 return{h:'<div class="hl-card hl-p"><b class="hl-h">Ask the Prof</b><p><b>Raise your hand. Show the Prof this screen.</b></p><div class="hl-facts">Round: '+c.label+' · Tries: '+n+' · Best: '+c.best+'%</div>'+itemsHTML(items)+'</div>',gate:false}}
function endPart(){autoCancel();const n=run.n,tot=run.tot,ok=run.ok,frac=tot?ok/tot:1,pct=Math.round(frac*100),need=Math.max(0,Math.ceil(tot*0.85)-ok),pass=frac>=0.85;
 const was=!!mem.done[n];mem.best[n]=Math.max(mem.best[n]||0,pct);let bonus=0;
 if(pass){mem.done[n]=1;delete mem.stuck[n];if(!was)bonus=pay('b'+n,5)}
 else if(!was){const pv=mem.stuck[n]||{n:0,best:0};mem.stuck[n]={n:pv.n+1,best:Math.max(pv.best,pct)}}
 save();run.res={pass,was,pct,need,bonus,ok,tot,n:(mem.stuck[n]||{}).n||0};
 if(pass&&!was&&allPassed())return ladderWin();
 renderEnd()}
function nextTodo(i){for(let j=i+1;j<8;j++)if(!mem.done[j])return j;return -1}
function goNext(j){autoCancel();if(j===7)quizIntro();else startPart(j)}
function renderEnd(){view='partend';const n=run.n,r=run.res,c=run.cis.length?'<p class="lz-note" style="text-align:left">Check-ins today: '+run.cis.map(esc).join(', ')+'.</p>':'';
 const top=hdr('Parts','parts',PARTS[n].t,'Part '+(n+1)+' · '+(r.pass?'rung climbed':'not yet'))+dots(n);
 if(r.pass){const nx=nextTodo(n);
  paint(top+stage('thumbs-up-wink','Rung '+(n+1)+' climbed!')+'<div class="lz-card win"><h3 class="dsp">First try: '+r.ok+' of '+r.tot+' right ('+r.pct+'%)</h3>'+ladderHTML(n)+'<p class="lz-note" style="text-align:left">You needed 85% to climb. '+(r.bonus?'<b>+'+r.bonus+' BC</b> for climbing this rung.':(r.was?'Replay: 0 BC. The rung bonus is paid once.':''))+'</p>'+(r.ok===r.tot?'<p class="lz-note" style="text-align:left">Every card right on the first try. Great work!</p>':'<p class="lz-note" style="text-align:left">The cards you missed came back at the end, so you practiced them twice.</p>')+c+'</div>'
  +(nx>=0?'<p class="lz-note">Next: '+PARTS[nx].t+'. It starts by itself.</p><div id="abw"></div>':'')+'<div class="grow"></div><div class="lz-row"><button class="lz-ghost" data-act="parts">Back to parts</button>'+(nx>=0?'<button class="lz-btn" id="bk" data-act="keep" data-j="'+nx+'">Keep going ›</button>':'')+'</div>',nx>=0?'#bk':null);
  if(nx>=0)autoStart(AUTO.doneNext,()=>{if(view==='partend')goNext(nx)})}
 else{const items=run.miss.map(x=>({p:x.p,a:x.a}));const key=topKey(run.patTot),ctx=key?run.patCtx[key]:{};
  const hp=helpHTML({n:r.n,was:r.was,need:r.need,pct:r.pct,unit:'right',items,key,v:ctx&&ctx.v,p:ctx&&ctx.p,label:PARTS[n].t,best:(mem.stuck[n]||{}).best||r.pct,helpDone:run.helpDone});
  paint(top+stage('finger-up','Not yet. Look at the pink.')+'<div class="lz-card"><h3 class="dsp">First try: '+r.ok+' of '+r.tot+' right ('+r.pct+'%)</h3>'+ladderHTML(n)+'<p class="lz-note" style="text-align:left">You need 85% to climb to the next rung.</p>'+c+'</div>'+hp.h+'<div class="grow"></div>'+(hp.gate?'<p class="lz-note">Do the review first. Then Try again opens.</p>':'')+'<div class="lz-row"><button class="lz-ghost" data-act="parts">Back to parts</button><button class="lz-btn" id="bk" data-act="again"'+(hp.gate?' disabled aria-disabled="true"':'')+'>Try again</button></div>')}}
function ladderWin(){view='win';autoCancel();
 paint(hdr('Parts','parts','The ladder','Top rung reached')+dots(7)+stage('thumbs-up-wink','You did it! You climbed every rung.')+'<div class="lz-card win"><h2 class="dsp">Ladder complete!</h2>'+ladderHTML(7)+'<p class="lz-note" style="text-align:left">All 8 rungs passed with 85% or more: verbs in -are, essere and avere, and the graded quiz.</p><table class="tbl">'+PARTS.map((p,i)=>'<tr><td class="who">'+(i+1)+'</td><td>'+p.t+'</td><td class="en">best '+(mem.best[i]||0)+'%</td></tr>').join('')+'</table></div><div class="grow"></div><button class="lz-btn" id="bk" data-act="parts">Back to parts</button>','#bk')}
function settleQuiz(l){const pct=Math.round(l.score/l.total*100),pass=l.score/l.total>=0.85,was=!!mem.done[7];mem.best[7]=Math.max(mem.best[7]||0,pct);let bonus=0;
 if(pass){mem.done[7]=1;delete mem.stuck[7];if(!was)bonus=pay('b7',5)}
 else if(!was){const pv=mem.stuck[7]||{n:0,best:0};mem.stuck[7]={n:pv.n+1,best:Math.max(pv.best,pct)}}
 l.ladder={pass,was,bonus,pct,n:(mem.stuck[7]||{}).n||0,win:pass&&!was&&allPassed()}}
function quizLadderHTML(l,paid){const g=l.ladder;if(!g)return '';
 if(g.pass)return '<div class="hl-card ok"><b class="hl-h">Rung 8 climbed!</b><p>'+g.pct+'% is 85% or more.'+(paid&&g.bonus?' <b>+'+g.bonus+' BC</b> for climbing this rung.':'')+'</p>'+ladderHTML(7)+(allPassed()?'<button class="lz-btn" data-act="win">See the ladder win ›</button>':'<p class="lz-note">Climb the other rungs to finish the ladder.</p>')+'</div>';
 const miss=l.items.filter(x=>x.c<1),keys={};miss.forEach(x=>{if(x.key)keys[x.key]=(keys[x.key]||0)+1});const key=topKey(keys),first=miss.find(x=>x.key===key)||{};
 const need=Math.ceil((l.total*0.85-l.score)*2)/2,nd=Number.isInteger(need)?String(need):(Math.floor(need)||'')+'½';
 const hp=helpHTML({n:g.n,was:g.was,need:nd,pct:g.pct,unit:'points',items:miss.map(x=>({p:x.prompt,a:x.ans})),key,v:first.v,p:first.p,label:'Quiz',best:(mem.stuck[7]||{}).best||g.pct,noBtn:true});
 return '<div class="lz-card"><h3 class="dsp">Rung 8 needs 85%</h3>'+ladderHTML(7)+'</div>'+hp.h}

/* ===== events ===== */
app.addEventListener('pointerdown',e=>{const a=e.target.closest('[data-acc]');if(a){e.preventDefault();const ti=document.getElementById('ti');if(!ti||ti.disabled)return;const s=ti.selectionStart==null?ti.value.length:ti.selectionStart,en=ti.selectionEnd==null?s:ti.selectionEnd;ti.value=ti.value.slice(0,s)+a.dataset.acc+ti.value.slice(en);ti.focus();ti.setSelectionRange(s+1,s+1)}});
app.addEventListener('click',e=>{
 const a=e.target.closest('[data-acc]');if(a&&e.detail===0){const ti=document.getElementById('ti');if(ti&&!ti.disabled){ti.value+=a.dataset.acc;ti.focus()}return}
 const pb=e.target.closest('[data-part]');if(pb){const i=+pb.dataset.part;if(i===7)quizIntro();else startPart(i);return}
 const b=e.target.closest('[data-act]');if(!b)return;const act=b.dataset.act;
 if(act==='leave'){autoCancel();window.location.href='../italiano2/'}
 else if(act==='parts'){autoCancel();home()}
 else if(act==='next'){advance()}
 else if(act==='ciok'){step()}
 else if(act==='keep'){goNext(+b.dataset.j)}
 else if(act==='hl'){run.helpDone=true;renderEnd()}
 else if(act==='win'){ladderWin()}
 else if(act==='again'){autoCancel();startPart(run.n)}
 else if(act==='teacher')teacher();
 else if(act==='tOpen'){mem.open=true;save();teacher('All parts are open.',true)}
 else if(act==='tReset'){mem.done=[0,0,0,0,0,0,0,0];mem.best=[0,0,0,0,0,0,0,0];mem.stuck={};mem.open=false;mem.nameLocked=false;mem.name='';mem.quiz={used:0,inProgress:false,prog:null,last:null};save();teacher('Everything is reset.',true)}
 else if(act==='qstart')quizStart();
 else if(act==='qnext'){autoCancel();qNext()}
 else if(act==='qlast')quizResult(false);
 else if(act==='qleave')leaveQuiz();
 else if(act==='qstay'){const o=document.getElementById('lvw');if(o)o.remove()}
 else if(act==='qquit'){finalizeProg();quizResult(false)}});
/* ===== boot ===== */
window.BohAscuola3={get mem(){return mem},AT,AUTO,readMs,patOf,patExplain,ladderHTML,PK,V,formOf,checkTyped,QZ,PARTSTEPS,home,cur:()=>cur,run:()=>run,qz:()=>qz};
load();
try{home()}catch(e){document.body.textContent='Something went wrong. Reload the page.';throw e}
})();
