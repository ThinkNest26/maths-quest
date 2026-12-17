/* Maths Quest (teachers): easier moving around.
   1. Quest World tabs sorted into three labelled groups.
   2. One Settings button that opens every settings page from one list.
   3. Maths Lab objectives: search box and "Jump to" links for each strand.
   4. The section bar stays in view, and the home page offers "Continue where you left off".
   Nothing here changes any content or saved data. Remove the <script src="teacher-organise.js"> line to switch it all off. */
(function(){
'use strict';
const st=document.createElement('style');
st.textContent=`
.sidesw{position:sticky;top:8px;z-index:40;box-shadow:0 4px 14px rgba(20,60,110,.10)}
.mq-setbtn{margin-left:4px;display:inline-flex;align-items:center;gap:6px}
.mq-setbtn svg{width:17px;height:17px}
.sidesw{max-width:100%;flex-wrap:wrap}
@media (max-width:600px){.sidesw{position:static}}
@media (max-width:900px){.mq-setbtn .mq-st{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.mq-setbtn{padding:8px 12px !important}}
.tabs.mq-grouped{gap:10px 18px;align-items:flex-end}
.mq-grp{display:flex;flex-direction:column;gap:4px}
.mq-gl{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#6b7c93;padding-left:4px}
.mq-gb{display:flex;gap:8px;flex-wrap:wrap}
.mq-ov{position:fixed;inset:0;background:rgba(15,35,60,.45);z-index:200;display:flex;align-items:flex-start;justify-content:center;padding:70px 16px;overflow:auto}
.mq-sheet{background:#fff;border-radius:20px;max-width:560px;width:100%;padding:22px 22px 16px;box-shadow:0 20px 50px rgba(0,0,0,.25)}
.mq-sheet h2{margin:0 0 4px;color:var(--sea)}
.mq-sheet .mq-row{display:flex;width:100%;align-items:center;gap:14px;text-align:left;background:#f7fafd;border:2px solid var(--line);border-radius:14px;padding:12px 14px;margin:10px 0 0;color:var(--ink);box-shadow:none;cursor:pointer;font:inherit}
.mq-sheet .mq-row:hover{border-color:var(--sea)}
.mq-sheet .mq-row b{display:block;font-size:16px;color:var(--sea)}
.mq-sheet .mq-row span{display:block;font-size:13.5px;color:#5b6b80;font-weight:500}
.mq-sheet .mq-row i{margin-left:auto;white-space:nowrap;font-style:normal;font-weight:800;color:var(--sea)}
.mq-close{float:right;background:#fff;border:2px solid var(--line);color:var(--ink);border-radius:999px;padding:4px 12px;box-shadow:none}
.mq-ofind{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;margin:10px 0 6px}
.mq-ofind input{flex:1;min-width:240px;max-width:420px;margin:0}
.mq-ofind .mq-jl{font-size:13px;font-weight:800;color:#6b7c93}
.mq-ofind button{background:#fff;border:2px solid var(--line);color:var(--sea);border-radius:999px;padding:5px 12px;font-size:14px;box-shadow:none}
.mq-ocount{font-size:13px;color:#6b7c93;margin:0 0 6px}
.lab-strand{scroll-margin-top:80px}
.mq-homebar{display:flex;gap:12px;align-items:stretch;max-width:1180px;margin:0 auto 14px}
.mq-cont{flex:1;display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#fff;border:2px solid var(--line);border-radius:16px;padding:10px 16px}
.mq-homeset{margin-left:auto;display:inline-flex;align-items:center;gap:8px;background:#fff;border:2px solid var(--line);color:var(--sea);border-radius:16px;padding:10px 16px;box-shadow:none;font-weight:800}
.mq-homeset svg{width:18px;height:18px}
.lab-sides.mq-compact{grid-template-columns:repeat(4,minmax(0,1fr));max-width:1180px;gap:16px}
.mq-compact #goTrk{min-height:0}
.mq-compact #goTrk > div:first-child{width:200px!important;padding:8px!important}
.mq-compact .lab-side{min-height:0;border-radius:22px}
.mq-compact .lab-side .lpic{flex:none;height:130px;min-height:0}
.mq-compact .lab-side .txt{padding:12px 16px 16px}
.mq-compact .lab-side h2{font-size:24px}
.mq-compact .lab-side p{font-size:14.5px}
.mq-compact .lab-side .go{margin-top:10px;padding:6px 14px;font-size:16px}
@media(max-width:1000px){.lab-sides.mq-compact{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.lab-sides.mq-compact{grid-template-columns:1fr}.mq-homebar{flex-direction:column}}
.mq-cont span{font-weight:700;color:#5b6b80}
.mq-cont button{margin-left:auto}
.mq-top{position:fixed;right:18px;bottom:18px;z-index:60;background:var(--sea);color:#fff;border-radius:999px;padding:10px 16px;box-shadow:0 6px 18px rgba(0,0,0,.18);display:none}
.mq-top.show{display:block}`;
document.head.appendChild(st);

const GEAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
const SIDES={quest:'Quest World',lab:'Maths Lab',lessons:'Lessons',quizzes:'Quizzes',tracker:'Tracker'};
const app=()=>document.getElementById('app');
const isAdmin=()=>{try{return !!(SCHOOL&&SCHOOL.is_admin)}catch(e){return false}};
function goSide(s){if(window.LabTeacher)LabTeacher.setSide(s);else window.SIDE=s;render();window.scrollTo(0,0)}
function goTV(v){goSide('quest');try{TV=v}catch(e){}render();window.scrollTo(0,0)}
/* wait for a button with this text to appear, then click it */
function clickWhen(test,ms){const t0=Date.now();(function look(){const b=[...document.querySelectorAll('#app button')].find(test);if(b){b.click();return}if(Date.now()-t0<(ms||4000))setTimeout(look,120)})()}

/* ---------- 1. Quest World tab groups ---------- */
const GROUPS=[['Children',['classes','list','class']],['Set work',['tasks','checks','tt','gl']],['School',['school','teachers']]];
function groupTabs(){const bar=app()&&app().querySelector('.tabs');if(!bar||bar.classList.contains('mq-grouped')||!bar.querySelector('[data-tv]'))return;
 const btn=v=>bar.querySelector(`[data-tv="${v}"]`);if(GROUPS.some(g=>g[1].some(v=>!btn(v))))return;
 const extras=[...bar.children].filter(e=>!e.dataset||!e.dataset.tv);
 GROUPS.forEach(([name,vs])=>{const g=document.createElement('div');g.className='mq-grp';g.setAttribute('role','group');g.setAttribute('aria-label',name);
  g.innerHTML=`<span class="mq-gl">${name}</span><div class="mq-gb"></div>`;vs.forEach(v=>g.lastChild.appendChild(btn(v)));
  if(name==='School')extras.filter(e=>e.classList.contains('tabadm')).forEach(e=>g.lastChild.appendChild(e));bar.appendChild(g)});
 extras.filter(e=>!e.classList.contains('tabadm')).forEach(e=>bar.appendChild(e));
 bar.classList.add('mq-grouped')}

/* ---------- 2. one Settings button ---------- */
function settingsSheet(){const rows=[
  ['lv','Lesson and quiz settings','DOK and Bloom’s level names, school attainment bands and school logo. Shared by everyone in your school.'],
  ['wt','Tracker weighting','How much each part of Maths Quest counts towards attainment.'],
  ['school','School','Your school’s details in Quest World.'],
  ['teachers','Teachers','Who can sign in as a teacher at your school.']];
 if(isAdmin())rows.push(['admin','Admin','The ThinkNest admin page.']);
 const ov=document.createElement('div');ov.className='mq-ov';ov.innerHTML=`<div class="mq-sheet" role="dialog" aria-modal="true" aria-labelledby="mqst"><button class="mq-close" aria-label="Close">Close</button><h2 id="mqst">Settings</h2><p class="small muted" style="margin:0">All your settings in one place. Each one opens the page where it already lives.</p>${rows.map(([k,h,p])=>`<button class="mq-row" data-mqs="${k}"><div><b>${h}</b><span>${p}</span></div><i>Open ›</i></button>`).join('')}</div>`;
 const close=()=>{ov.remove();document.removeEventListener('keydown',esc)};const esc=e=>{if(e.key==='Escape')close()};
 ov.onclick=e=>{if(e.target===ov||e.target.closest('.mq-close'))close()};document.addEventListener('keydown',esc);
 ov.querySelectorAll('[data-mqs]').forEach(b=>b.onclick=()=>{const k=b.dataset.mqs;close();
  if(k==='lv'){goSide('lessons');clickWhen(x=>x.dataset.lvn)}
  else if(k==='wt'){goSide('tracker');clickWhen(x=>/^\s*Weighting\s*$/.test(x.textContent))}
  else if(k==='admin')location.href='admin.html';
  else goTV(k)});
 document.body.appendChild(ov);ov.querySelector('.mq-row').focus()}
function settingsButton(){const sw=app()&&app().querySelector('.sidesw');if(!sw||sw.querySelector('.mq-setbtn'))return;
 const b=document.createElement('button');b.type='button';b.className='mq-setbtn';b.innerHTML=GEAR+'<span class="mq-st">Settings</span>';b.title='Settings';b.onclick=settingsSheet;sw.appendChild(b)}

/* ---------- 3. Maths Lab objectives: search and jump ---------- */
let OQ='';
window.mqJump=i=>{const h=app().querySelectorAll('.lab .lab-strand')[i];if(h)h.scrollIntoView({behavior:'smooth',block:'start'})};
function filterObjs(){const lab=app().querySelector('.lab');if(!lab)return;const q=OQ.trim().toLowerCase();let shown=0,all=0,cur=null,curN=0;
 const fin=()=>{if(cur)cur.style.display=curN?'':'none'};
 [...lab.children].forEach(el=>{if(el.classList.contains('lab-strand')){fin();cur=el;curN=0;return}if(!el.classList.contains('lab-obj'))return;all++;
  const ok=!q||el.textContent.toLowerCase().includes(q);el.style.display=ok?'':'none';if(ok){shown++;curN++}});fin();
 const c=app().querySelector('.mq-ocount');if(c)c.textContent=q?(shown?`${shown} of ${all} objectives match “${OQ.trim()}”`:`No objectives match “${OQ.trim()}”`):'';}
function objectives(){const lab=app()&&app().querySelector('.lab');if(!lab||app().querySelector('.mq-ofind'))return;
 const hs=[...lab.querySelectorAll(':scope > .lab-strand')];if(!hs.length||!lab.querySelector(':scope > .lab-obj'))return;
 const box=document.createElement('div');box.innerHTML=`<div class="mq-ofind"><input type="search" id="mqoq" placeholder="Search objectives, e.g. fractions or Y3-NPV" aria-label="Search objectives"><span class="mq-jl">Jump to:</span>${hs.map((h,i)=>`<button type="button" onclick="mqJump(${i})">${h.textContent.replace(/[&<>"]/g,'')}</button>`).join('')}</div><div class="mq-ocount" aria-live="polite"></div>`;
 hs[0].before(...box.childNodes);const inp=app().querySelector('#mqoq');inp.value=OQ;inp.oninput=()=>{OQ=inp.value;filterObjs()};if(OQ)filterObjs()}

/* ---------- 4. remember where you were ---------- */
function remember(){const s=window.SIDE;if(!s||!SIDES[s])return;const on=app().querySelector('.tabs button.on');
 const tab=on&&!on.dataset.tvKid&&on.closest('.tabs')&&(on.dataset.tv||on.dataset.lv||on.parentNode.closest('.tabs'))?on.textContent.trim():'';
 if(on&&on.dataset.tv===undefined&&s==='quest')return; /* a single child's page: keep the last tab */
 try{localStorage.setItem('mq-org-last',JSON.stringify({s,tab}))}catch(e){}}
function continueLink(){if(window.SIDE)return;const a=app();if(!a||a.querySelector('.mq-homebar'))return;const sides=a.querySelector('.lab-sides');if(!sides||!a.querySelector('.lab-side'))return;
 sides.classList.add('mq-compact');const wrap=sides.closest('.lab');if(wrap)wrap.style.maxWidth='1180px';
 let L=null;try{L=JSON.parse(localStorage.getItem('mq-org-last')||'null')}catch(e){}if(L&&!SIDES[L.s])L=null;
 const d=document.createElement('div');d.className='mq-homebar';
 if(L){const label=SIDES[L.s]+(L.tab?' › '+L.tab.replace(/^[^\w]+/,''):'');
  d.innerHTML=`<div class="mq-cont"><span>Continue where you left off:</span><b>${label.replace(/[&<>"]/g,'')}</b><button class="b1" type="button">Continue ›</button></div>`;
  d.querySelector('.mq-cont button').onclick=()=>{goSide(L.s);if(L.tab)clickWhen(x=>x.closest('.tabs')&&x.textContent.trim()===L.tab&&!x.classList.contains('on'),1500)}}
 const sb=document.createElement('button');sb.type='button';sb.className='mq-homeset';sb.innerHTML=GEAR+'<span>Settings</span>';sb.onclick=settingsSheet;d.appendChild(sb);
 sides.before(d)}

/* back to top on long pages */
const top=document.createElement('button');top.type='button';top.className='mq-top';top.textContent='↑ Back to top';top.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
document.body.appendChild(top);addEventListener('scroll',()=>top.classList.toggle('show',scrollY>900),{passive:true});

/* run after every change to the page */
let busy=false;
function tidy(){if(busy)return;busy=true;try{[settingsButton,groupTabs,objectives,continueLink,remember].forEach(f=>{try{f()}catch(e){console.warn('mq-organise',e)}})}finally{busy=false}}
let q=0;const mo=new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;tidy()})});
function boot(){const a=app();if(!a){setTimeout(boot,200);return}mo.observe(a,{childList:true,subtree:true});tidy()}
boot();
})();
