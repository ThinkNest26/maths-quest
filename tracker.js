/* Maths Quest tracker: one place that turns everything a child does into attainment and progress.
   Used by the teacher Tracker and by the parent report, so both always show the same picture.
   MQT.child(input) -> result.  Input: {pg, lab, flu, facts, wrong, done, quizzes, nc, bands, weights, questTotal} */
(function(){
'use strict';
const G=()=>window.LabGen,F=()=>window.LabFlu;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DEFBANDS=[{n:'Beginning',f:0},{n:'Meeting',f:30},{n:'Good',f:45},{n:'Consolidation',f:60},{n:'Very good',f:70},{n:'Exceeding',f:80},{n:'Outstanding',f:90}];
const DEFW={assess:40,curric:35,quiz:15,flu:10};
const COMP=[['assess','Termly assessments','Paper 1 arithmetic and Papers 2 and 3 reasoning, from the most recent term.'],['curric','Curriculum objectives','How well the child knows each National Curriculum objective they have worked on: Maths Lab, quizzes, Quest World and the reasoning papers.'],['quiz','Quizzes','Homework and live quizzes from the teacher.'],['flu','Fluency and speed','Beat the Clock medals and, from Grade 3, the multiplication tables check.']];
const TERMS=[[1,'Autumn'],[2,'Spring'],[3,'Summer']];
const PAL=['#C8432B','#E07B39','#E8B32E','#8DBB45','#3E9E5A','#2C8C9E','#2F5FB8','#5B3FA8','#8A2F8F'];
function bandsOf(b){return Array.isArray(b)&&b.length>1?b.map((x,i)=>({n:x.n||('Band '+(i+1)),f:i?+x.f||0:0})).sort((a,c)=>a.f-c.f):DEFBANDS}
function bandIdx(score,bands){if(score==null)return -1;let k=0;bands.forEach((b,i)=>{if(score>=b.f)k=i});return k}
function bandCol(i,n){if(i<0)return '#B9C6CA';if(n<=1)return PAL[4];return PAL[Math.round(i*(Math.min(PAL.length,Math.max(n,7))-1)/(n-1))]}
const OST=[['Not started','#E3EEF1','#5B7177'],['Working towards','#FDE3DF','#A3291B'],['Developing','#FFF1C2','#7A5600'],['Secure','#DDF3E4','#1F6B42'],['Mastered','#D7E6FF','#1D4FA8']];
function ostat(s){return s==null?0:s<50?1:s<75?2:s<90?3:4}
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const rnd=x=>x==null?null:Math.round(x);
const lastOf=a=>Array.isArray(a)&&a.length?a[a.length-1]:null;

function child(o){
 const g=G(),f=F();const pg=o.pg,y=g.gradeYear(pg)||'Y1';const lab=o.lab||{},flu=o.flu||{},facts=o.facts||{},wrong=o.wrong||{},done=o.done||{};
 const bands=bandsOf(o.bands),W=Object.assign({},DEFW,o.weights||{});
 const objs=g.OBJ.filter(x=>x.y===y);const ev={};objs.forEach(x=>ev[x.code]={w:0,s:0,src:{}});
 const add=(code,score,w,src)=>{const e=ev[code];if(!e||!(w>0))return;e.w+=w;e.s+=score*w;e.src[src]=(e.src[src]||0)+1};
 // Maths Lab (quizzes already feed into this)
 for(const c in lab){const r=lab[c];if(r&&r.n>0)add(c,+r.s||0,Math.min(r.n,20),'lab')}
 // Quest World stops linked to objectives
 const nc=o.nc||{};for(const k in nc){const m=/^(-?\d+)-([A-Z]{2})-(\d+)$/.exec(k);if(!m||+m[1]!==pg)continue;const pre=`${m[2]}${pg}-${m[3]}-`;let r=0,x=0;for(const a in facts)if(a.startsWith(pre))r+=+facts[a]||0;for(const a in wrong)if(a.startsWith(pre))x+=+wrong[a]||0;const n=r+x;if(n>=1)(nc[k].nc||[]).forEach(c=>add(c,100*r/n,Math.min(n,20),'qw'))}
 // termly reasoning papers: each question is linked to an objective
 const terms=TERMS.map(([t,name])=>{const P={};let any=false;['ar','re','rb'].forEach(kd=>{const key=f?f.AKEY(kd,y,t):null;const r=key?lastOf(flu[key]):null;if(r){any=true;P[kd]=r;if(kd!=='ar'&&r.r&&f){try{const T=f.assessment(kd,y,t);T.qs.forEach((q,i)=>{if(q.code&&i<r.r.length)add(q.code,r.r[i]==='1'?100:0,4,'test')})}catch(e){}}}});
  const ar=P.ar?100*P.ar.s/P.ar.m:null;let rs=0,rm=0;['re','rb'].forEach(k=>{if(P[k]){rs+=P[k].s;rm+=P[k].m}});const re=rm?100*rs/rm:null;const both=[ar,re].filter(v=>v!=null);
  return {t,name,any,ar:rnd(ar),re:rnd(re),papers:P,score:rnd(mean(both)),reDone:!!(P.re&&P.rb)}});
 const O=objs.map(x=>{const e=ev[x.code];const s=e.w?(e.s+50*Math.max(0,12-e.w))/Math.max(12,e.w):null;return {code:x.code,text:x.text,s:x.s,score:rnd(s),st:ostat(s),src:e.src}});
 const withEv=O.filter(x=>x.score!=null);
 const strands=[...new Set(objs.map(x=>x.s))].map(s=>{const L=O.filter(x=>x.s===s),E2=L.filter(x=>x.score!=null);return {s,name:g.SN[s]||s,n:L.length,done:E2.length,score:rnd(mean(E2.map(x=>x.score))),objs:L}});
 // quizzes
 const Q=(o.quizzes||[]).filter(q=>q.total>0).map(q=>Object.assign({},q,{p:Math.round(100*q.score/q.total)})).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
 // fluency and speed
 const BCL=(f&&f.BC&&f.BC[y])||[];const bc=BCL.map((lv,i)=>({name:lv[0],r:flu[f.BCKEY(y,i)]||null}));const tried=bc.filter(x=>x.r&&x.r.n);
 const medals=[0,0,0,0];tried.forEach(x=>medals[x.r.m||0]++);const level=f&&f.bcUnlocked?f.bcUnlocked(y,flu):1;
 const fv=tried.map(x=>[40,60,80,100][x.r.m||0]);const mtc=flu['fl:mtc'];if(mtc&&mtc.b!=null&&['Y4','Y5','Y6'].includes(y))fv.push(100*mtc.b/25);
 const drills=Object.keys(flu).filter(k=>/^fl:/.test(k)&&!/^fl:(bc-|pq-|mtc)/.test(k)).length;
 // the four parts of attainment
 const lastT=[...terms].reverse().find(t=>t.any);
 const comp={assess:lastT?lastT.score:null,curric:rnd(mean(withEv.map(x=>x.score))),quiz:rnd(mean(Q.map(q=>q.p))),flu:rnd(mean(fv))};
 let sw=0,ss=0;for(const k in comp)if(comp[k]!=null&&W[k]>0){sw+=W[k];ss+=comp[k]*W[k]}
 const overall=sw?Math.round(ss/sw):null,bi=bandIdx(overall,bands);
 // progress across the year (termly assessments)
 const TT=terms.filter(t=>t.score!=null);let prog=null;
 if(TT.length>=2){const t1=TT[0],t2=TT[TT.length-1],cm=['ar','re'].filter(k=>t1[k]!=null&&t2[k]!=null);if(cm.length){const s1=Math.round(mean(cm.map(k=>t1[k]))),s2=Math.round(mean(cm.map(k=>t2[k])));const d=bandIdx(s2,bands)-bandIdx(s1,bands),pts=s2-s1;prog={from:t1.name,to:t2.name,d,pts,label:d>0?'More than expected':d===0?'Expected':'Below expected',col:d>0?'#1F6B42':d===0?'#2C6E8F':'#A3291B'}}}
 const qd=Object.keys(done).filter(k=>k.startsWith(`G${pg}-`)).length;
 return {y,pg,bands,W,comp,overall,band:bi,bandName:bi>=0?bands[bi].n:'Not enough yet',terms,prog,objs:O,strands,covered:withEv.length,total:O.length,
  quizzes:Q,bc,medals,level:Math.min(level,BCL.length||1),levels:BCL.length,mtc:mtc&&mtc.b!=null?mtc.b:null,drills,quests:qd,questTotal:o.questTotal||null,
  strengths:withEv.filter(x=>x.score>=80).sort((a,b)=>b.score-a.score).slice(0,4),next:withEv.filter(x=>x.score<65).sort((a,b)=>a.score-b.score).slice(0,4)}}

/* ---------- pieces of HTML used by both the teacher and the parent pages ---------- */
function chip(R,big){const c=bandCol(R.band,R.bands.length);return `<span style="display:inline-flex;align-items:center;gap:6px;background:${c};color:#fff;border-radius:999px;padding:${big?'6px 16px':'2px 10px'};font:800 ${big?18:13}px Nunito,sans-serif;white-space:nowrap">${E(R.bandName)}${R.overall!=null?` <span style="opacity:.85;font-weight:700">${R.overall}%</span>`:''}</span>`}
function bar(p,col){return `<div style="flex:1;height:12px;border-radius:7px;background:#E9EFF1;overflow:hidden;min-width:60px"><i style="display:block;height:100%;width:${p==null?0:Math.max(2,p)}%;background:${col||'#2C8C9E'}"></i></div>`}
function bandScale(R){return `<div style="display:flex;gap:3px;margin:10px 0 4px">${R.bands.map((b,i)=>`<div style="flex:1;text-align:center"><div style="height:10px;border-radius:5px;background:${bandCol(i,R.bands.length)};opacity:${i===R.band?1:.28}"></div><div style="font:${i===R.band?'800':'600'} 11px Nunito,sans-serif;color:${i===R.band?'#16323A':'#7A8C91'};margin-top:3px">${E(b.n)}</div></div>`).join('')}</div>`}
function summaryHTML(R,o){o=o||{};const parent=o.parent;
 return `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div style="font:800 15px Nunito,sans-serif;color:#5B7177">${parent?'Working at':'Attainment'}</div>${chip(R,1)}</div>${bandScale(R)}
 <div style="display:grid;gap:8px;margin-top:12px">${COMP.map(([k,l,d])=>`<div style="display:flex;align-items:center;gap:10px" title="${E(d)}"><div style="width:190px;font:700 14px Nunito,sans-serif">${l}${parent?'':` <span style="color:#7A8C91;font-weight:600">${R.W[k]}%</span>`}</div>${bar(R.comp[k],R.comp[k]==null?'#ccc':bandCol(bandIdx(R.comp[k],R.bands),R.bands.length))}<b style="width:54px;text-align:right;font:800 14px Nunito,sans-serif">${R.comp[k]==null?'–':R.comp[k]+'%'}</b></div>`).join('')}</div>
 <p style="font:600 13px Nunito,sans-serif;color:#5B7177;margin:10px 0 0">${parent?'This combines everything your child does on Maths Quest: the termly assessments, the National Curriculum objectives they have practised, quizzes and mental maths speed.':`Weighted from everything the child has done. Parts with no results yet are left out. ${R.covered} of ${R.total} objectives have evidence.`}</p>`}
function termsHTML(R,o){o=o||{};const cell=(v)=>v==null?'<td style="color:#9AA9AD">–</td>':`<td><b style="color:${bandCol(bandIdx(v,R.bands),R.bands.length)}">${v}%</b><div style="font:600 11px Nunito,sans-serif;color:#5B7177">${E(R.bands[bandIdx(v,R.bands)].n)}</div></td>`;
 return `<table style="width:100%;border-collapse:collapse;font:700 14px Nunito,sans-serif;text-align:center" class="mqt-t"><thead><tr><th style="text-align:left"></th>${R.terms.map(t=>`<th>${t.name}</th>`).join('')}</tr></thead><tbody>
  <tr><td style="text-align:left">Arithmetic (Paper 1)</td>${R.terms.map(t=>cell(t.ar)).join('')}</tr><tr><td style="text-align:left">Reasoning (Papers 2 and 3)</td>${R.terms.map(t=>cell(t.re)).join('')}</tr><tr style="border-top:2px solid #D5E6EA"><td style="text-align:left"><b>Overall</b></td>${R.terms.map(t=>cell(t.score)).join('')}</tr></tbody></table>
  <p style="font:700 14px Nunito,sans-serif;margin:10px 0 0">${R.prog?`Progress from ${R.prog.from} to ${R.prog.to}: <b style="color:${R.prog.col}">${R.prog.label}</b> (${R.prog.pts>=0?'+':''}${R.prog.pts} points${R.prog.d?`, ${R.prog.d>0?'up':'down'} ${Math.abs(R.prog.d)} band${Math.abs(R.prog.d)>1?'s':''}`:', same band'}).`:`<span style="color:#5B7177">${o.parent?'Progress will show here after the second termly assessment.':'Progress shows after two terms of assessments.'}</span>`}</p>`}
function strandsHTML(R,o){o=o||{};return `<div style="display:grid;gap:7px">${R.strands.map(s=>`<div style="display:flex;align-items:center;gap:10px"><div style="width:220px;font:700 14px Nunito,sans-serif">${E(s.name)}<div style="font:600 12px Nunito,sans-serif;color:#7A8C91">${s.done} of ${s.n} objectives</div></div>${bar(s.score,s.score==null?'#ccc':bandCol(bandIdx(s.score,R.bands),R.bands.length))}<b style="width:48px;text-align:right">${s.score==null?'–':s.score+'%'}</b></div>`).join('')}</div>`}
function objList(L,R){return L.length?`<ul style="margin:6px 0 0;padding-left:20px">${L.map(x=>`<li style="margin:3px 0">${E(x.text)} <span style="color:#7A8C91;font-size:12px">${E(x.code)}</span></li>`).join('')}</ul>`:''}
function fluencyHTML(R,o){o=o||{};const F2=F();const M=F2&&F2.medalSVG;return `<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;font:700 15px Nunito,sans-serif">${R.levels?`<span>Beat the Clock: level <b>${R.level}</b> of ${R.levels}</span>${[3,2,1].map(m=>`<span style="display:inline-flex;align-items:center;gap:3px">${M?M(m,26):''} ${R.medals[m]} ${['','bronze','silver','gold'][m]}</span>`).join('')}`:''}${R.mtc!=null?`<span>Times tables check best: <b>${R.mtc}/25</b></span>`:''}</div>
 ${o.full&&R.bc.some(x=>x.r)?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${R.bc.map((x,i)=>`<span title="${E(x.name)}" style="display:inline-flex;align-items:center;gap:4px;border:1.5px solid #D5E6EA;border-radius:10px;padding:3px 8px;font:700 12px Nunito,sans-serif;background:#fff">${M?M(x.r?x.r.m||0:0,18):''}L${i+1}${x.r&&x.r.bt!=null?` · ${x.r.bs}/${(F2.BC_CFG[R.y]||[20])[0]} in ${F2.fmtT(x.r.bt)}`:''}</span>`).join('')}</div>`:''}`}
function quizHTML(R,o){o=o||{};const L=R.quizzes.slice(0,o.max||8);return L.length?`<div>${L.map(q=>`<div style="display:flex;justify-content:space-between;gap:10px;border-top:1px solid #EEF2F3;padding:6px 0;font:700 14px Nunito,sans-serif"><span>${E(q.title||'Quiz')}<span style="color:#7A8C91;font-weight:600;font-size:12px"> · ${q.at?new Date(q.at).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):''}${q.mode==='live'?' · live':''}</span></span><b style="color:${bandCol(bandIdx(q.p,R.bands),R.bands.length)}">${q.score}/${q.total}</b></div>`).join('')}</div>`:`<p style="color:#7A8C91;font:600 14px Nunito,sans-serif">No quizzes yet.</p>`}
window.MQT={child,DEFBANDS,DEFW,COMP,OST,bandsOf,bandIdx,bandCol,chip,bar,bandScale,summaryHTML,termsHTML,strandsHTML,objList,fluencyHTML,quizHTML,E};
})();
