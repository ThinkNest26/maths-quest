/* Maths Lab for teachers (teacher.html). Uses the page's KIDS, PROG, CLASSES, LABTASKS, USER, sb, $, esc, toast, GL, PG, render. */
(function(){
'use strict';
const G=window.LabGen,U=window.LabUI;
let LV='obj',LYEAR=null,LGRADE=null,LCLS='all',LSTRAND=null,TRY=null;
const kidYear=k=>G.gradeYear(typeof PG==='function'?PG(k):k.grade);
const labOf=k=>((PROG[k.id]||{}).lab)||{};
const yName=y=>(G.YEARS.find(a=>a[0]===y)||[])[1]||y;
function sideSwitch(){css();return `<div class="sidesw" role="tablist" aria-label="Choose a section">${[['quest','Quest World'],['lab','Maths Lab'],['lessons','Lessons'],['quizzes','Quizzes']].map(([k,l])=>`<button data-side="${k}" class="${window.SIDE===k?'on':''}" role="tab">${l}</button>`).join('')}</div>`}
function bindSide(){document.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>{setSide(b.dataset.side);render()})}
function setSide(s){window.SIDE=s;try{sessionStorage.setItem('mq-t-side',s)}catch(e){}}
function css(){if(document.getElementById('labtcss'))return;const st=document.createElement('style');st.id='labtcss';st.textContent=`
.sidesw{display:inline-flex;background:#fff;border:2px solid var(--line);border-radius:999px;padding:4px;margin:0 0 14px;gap:4px}
.sidesw button{background:transparent;color:var(--sea);border-radius:999px;padding:8px 18px;font-size:16px;box-shadow:none}
.sidesw button.on{background:var(--sea);color:#fff}
.lgrid{overflow:auto;border:2px solid var(--line);border-radius:14px;background:#fff;max-height:70vh}
.lgrid table{border-collapse:separate;border-spacing:0;font:700 14px Nunito,sans-serif;min-width:100%}
.lgrid th,.lgrid td{border-bottom:1px solid #E6EEF0;border-right:1px solid #E6EEF0;padding:6px 8px;text-align:center;white-space:nowrap}
.lgrid thead th{position:sticky;top:0;background:#F3F8F9;z-index:1;font-size:12px}
.lgrid td:first-child,.lgrid th:first-child{position:sticky;left:0;background:#fff;text-align:left;z-index:2}
.lgrid thead th:first-child{z-index:3;background:#F3F8F9}
.lsc0{color:#9AAAB0}.lsc1{background:#FDE3DD;color:#8C2E15}.lsc2{background:#FFF4CF;color:#6B5200}.lsc3{background:#DDF5E6;color:#1F6B42}.lsc4{background:#FFE58A;color:#5A3D00}
.lleg{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;font:700 13px Nunito,sans-serif}.lleg span{border-radius:8px;padding:3px 9px}
.lsum{font:700 13px Nunito,sans-serif;color:var(--muted);margin-top:4px}
.lpickobj{max-height:300px;overflow:auto;border:2px solid var(--line);border-radius:12px;padding:8px}
.lpickobj label{display:flex;gap:8px;align-items:flex-start;font-weight:700;font-size:14px;margin:4px 0}.lpickobj label input{width:auto;margin-top:3px}
.lpickobj h4{margin:8px 0 2px;color:var(--sea);font-family:Fredoka,sans-serif}
`;document.head.appendChild(st)}
const sc=s=>s==null?'lsc0':s>=100?'lsc4':s>=90?'lsc3':s>=50?'lsc2':'lsc1';
function grades(){return [...new Set(KIDS.map(k=>typeof PG==='function'?PG(k):k.grade))].sort((a,b)=>a-b)}
function defYear(){if(LYEAR)return LYEAR;const gs=grades();LYEAR=gs.length?G.gradeYear(gs[0]):'Y1';return LYEAR}
function tabs(){return sideSwitch()+`<div class="tabs">${[['obj','Objectives'],['class','Class progress'],['flu','Fluency and tests'],['tasks','Tasks'],['board','Whiteboard'],['paper','Maths paper']].map(([k,l])=>`<button class="${LV===k||(LV==='try'&&k==='obj')?'on':''}" data-lv="${k}">${l}</button>`).join('')}</div>`}
function bindTabs(){bindSide();document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{LV=b.dataset.lv;TRY=null;renderLab()})}
function renderSides(){css();U.css();const card=(id,cls,pic,h,p,go)=>`<button class="lab-side ${cls}" id="${id}"><div class="lpic">${pic}</div><div class="txt"><h2>${h}</h2><p>${p}</p><span class="go">${go}</span></div></button>`;
 const pic=(ic,bg)=>`<div style="position:absolute;inset:0;background:${bg};display:flex;align-items:center;justify-content:center"><div style="width:120px;height:120px">${ic}</div></div>`;
 $('#app').innerHTML=`<div class="lab" style="max-width:1000px;margin:0 auto"><div class="lab-head"><h1 style="color:var(--sea)">Welcome to Maths Quest</h1></div><p style="font:700 17px Nunito;color:var(--muted);margin:-6px 0 14px">Choose where you want to work. You can switch at any time from the top of the page.</p>
 <div class="lab-sides">${U.QWPIC?`<button class="lab-side qw" id="goQuest">${U.QWPIC}<div class="txt"><h2>Quest World</h2><p>Classes, explorers, quest tasks, checks, times tables and GL practice.</p><span class="go">Open</span></div></button>`:''}
 ${card('goLab','ml',U.LABPIC||'','Maths Lab','Every National Curriculum objective, class progress, Maths Lab tasks, whiteboard and maths paper.','Open')}
 ${card('goLes','ml',pic(U.ICON.lesson,'linear-gradient(135deg,#E6F4F7,#F3EEFC)'),'Lessons','Build a lesson from any objective, teach it in class, and share it with children for revision.','Open')}
 ${card('goQuiz','qw',pic(U.ICON.quiz,'linear-gradient(135deg,#FFF6DB,#E8F8EE)'),'Quizzes','Make quizzes from objectives or your own questions. Run them live in class or set them as homework.','Open')}</div></div>`;
 $('#goQuest').onclick=()=>{setSide('quest');render()};$('#goLab').onclick=()=>{setSide('lab');render()};$('#goLes').onclick=()=>{setSide('lessons');render()};$('#goQuiz').onclick=()=>{setSide('quizzes');render()}}
function renderLab(){css();U.css();const a=$('#app');
 if(LV==='board'||LV==='paper'){a.innerHTML=tabs()+'<div id="lfull"></div>';bindTabs();U.fullBoard($('#lfull'),{mode:LV==='paper'?'paper':'board',grid:'big',backLabel:'Objectives',onBack:()=>{LV='obj';renderLab()},
  load:m=>{try{return JSON.parse(localStorage.getItem('mq-tlab-wb-'+m)||'null')}catch(e){return null}},store:(m,s)=>{try{localStorage.setItem('mq-tlab-wb-'+m,JSON.stringify(s))}catch(e){}}});return}
 if(LV==='try'&&TRY){a.innerHTML=tabs()+`<div class="small muted" style="margin:-4px 0 10px">Preview: this is what children see. Answers you give here are not saved.</div><div id="ltry"></div>`;bindTabs();U.practice($('#ltry'),{code:TRY,backLabel:'Objectives',onBack:()=>{LV='obj';TRY=null;renderLab()}});return}
 if(LV==='class')return renderClassGrid();
 if(LV==='tasks')return renderTasks();
 if(LV==='flu')return renderFlu();
 renderObjs()}
function renderObjs(){const y=defYear(),kids=KIDS.filter(k=>kidYear(k)===y);
 $('#app').innerHTML=tabs()+`<div class="card"><div class="row"><h2 style="color:var(--sea);font-size:22px">National Curriculum objectives</h2><div class="spacer"></div><button class="b1" id="lnt">+ New Maths Lab task</button></div>
 <p class="muted small" style="margin:6px 0 4px">Every objective has its own question maker, so children get new questions each time. Try any objective yourself, or set it as a task.</p>
 <div class="lab">${U.yearsBar(y)}${U.objList(y,null,{noScore:true,extra:x=>{if(!kids.length)return '';let st=0,ms=0,sum=0;kids.forEach(k=>{const R=labOf(k)[x.code];if(R){st++;sum+=R.s||0;if((R.s||0)>=100)ms++}});return `<div class="lsum">${st?`${st} of ${kids.length} started · ${ms} mastered · class average ${Math.round(sum/kids.length)}`:`Not started yet by ${yName(y)}`}</div>`},
  buttons:x=>`<button class="lbtn sm" data-try="${x.code}">Try it</button><button class="lbtn sm pri" data-set="${x.code}">Set task</button>`})}</div></div>`;
 bindTabs();document.querySelectorAll('[data-yr]').forEach(b=>b.onclick=()=>{LYEAR=b.dataset.yr;renderObjs()});
 document.querySelectorAll('[data-try]').forEach(b=>b.onclick=()=>{TRY=b.dataset.try;LV='try';renderLab();scrollTo(0,0)});
 document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>taskModal({codes:[b.dataset.set],year:y}));$('#lnt').onclick=()=>taskModal({year:y})}
function renderClassGrid(){const gs=grades();if(LGRADE==null||!gs.includes(LGRADE))LGRADE=gs[0];
 if(LGRADE==null){$('#app').innerHTML=tabs()+'<div class="card"><p class="muted">Add children in Quest World first. Then their Maths Lab progress shows here.</p></div>';bindTabs();return}
 const y=G.gradeYear(LGRADE),objs=G.OBJ.filter(o=>o.y===y),strands=[...new Set(objs.map(o=>o.s))];if(!LSTRAND||!strands.includes(LSTRAND))LSTRAND=strands[0];
 const cls=[...new Set(KIDS.filter(k=>(typeof PG==='function'?PG(k):k.grade)===LGRADE).map(k=>k.class_name||''))].sort();
 const kids=KIDS.filter(k=>(typeof PG==='function'?PG(k):k.grade)===LGRADE&&(LCLS==='all'||(k.class_name||'')===LCLS)).sort((a,b)=>(a.class_name+a.first_name).localeCompare(b.class_name+b.first_name));
 const cols=objs.filter(o=>o.s===LSTRAND);
 const row=k=>{const L=labOf(k);let m=0;const cells=cols.map(o=>{const R=L[o.code];if(R&&R.s>=100)m++;return `<td class="${sc(R?R.s:null)}" title="${esc(o.code)}: ${R?`score ${R.s}, ${R.n} answered, ${R.c} correct`:'not started'}">${R?R.s:'–'}</td>`}).join('');const all=objs.filter(o=>(L[o.code]||{}).s>=100).length;return `<tr><td>${esc(k.first_name)} <span class="muted small">${esc(k.class_name||'')}</span></td>${cells}<td>${all}/${objs.length}</td></tr>`};
 const avg=o=>{const v=kids.map(k=>(labOf(k)[o.code]||{}).s||0);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):0};
 $('#app').innerHTML=tabs()+`<div class="card"><div class="row" style="gap:10px;flex-wrap:wrap"><h2 style="color:var(--sea);font-size:22px">Class progress</h2><div class="spacer"></div>
  <select id="lg" aria-label="Grade" style="width:auto">${gs.map(g=>`<option value="${g}" ${g===LGRADE?'selected':''}>${GL(g)}</option>`).join('')}</select>
  <select id="lc" aria-label="Class" style="width:auto"><option value="all">All classes</option>${cls.map(c=>`<option value="${esc(c)}" ${c===LCLS?'selected':''}>${c?'Class '+esc(c):'No class'}</option>`).join('')}</select>
  <select id="ls" aria-label="Strand" style="width:auto">${strands.map(s=>`<option value="${s}" ${s===LSTRAND?'selected':''}>${esc(G.SN[s])}</option>`).join('')}</select></div>
  <div class="lleg"><span class="lsc1">1–49 starting</span><span class="lsc2">50–89 practising</span><span class="lsc3">90–99 excellent</span><span class="lsc4">100 mastered</span><span class="lsc0" style="border:1px solid var(--line)">– not started</span></div>
  ${kids.length?`<div class="lgrid"><table><thead><tr><th>Child</th>${cols.map(o=>`<th title="${esc(o.text)}">${o.code.replace(/^(Y\d|EY)-/,'')}</th>`).join('')}<th>Mastered (all)</th></tr></thead><tbody>${kids.map(row).join('')}<tr><td><b>Class average</b></td>${cols.map(o=>{const v=avg(o);return `<td class="${sc(v||null)}">${v}</td>`}).join('')}<td></td></tr></tbody></table></div>
  <div class="small muted" style="margin-top:10px">${cols.map(o=>`<div><b>${o.code}</b> ${esc(o.text)}</div>`).join('')}</div>`:'<p class="muted">No children in this class yet.</p>'}</div>`;
 bindTabs();$('#lg').onchange=e=>{LGRADE=+e.target.value;LCLS='all';LSTRAND=null;renderClassGrid()};$('#lc').onchange=e=>{LCLS=e.target.value;renderClassGrid()};$('#ls').onchange=e=>{LSTRAND=e.target.value;renderClassGrid()}}
const fluOf=k=>((PROG[k.id]||{}).fluency)||{};
let FPY=null;
function renderFlu(){const F=window.LabFlu;if(!F){$('#app').innerHTML=tabs()+'<div class="card"><p class="muted">Refresh the page to load this section.</p></div>';bindTabs();return}F.css();
 const gs=grades();if(LGRADE==null||!gs.includes(LGRADE))LGRADE=gs[0];const y=LGRADE!=null?G.gradeYear(LGRADE):'Y4';
 const cls=[...new Set(KIDS.filter(k=>(typeof PG==='function'?PG(k):k.grade)===LGRADE).map(k=>k.class_name||''))].sort();
 const kids=KIDS.filter(k=>(typeof PG==='function'?PG(k):k.grade)===LGRADE&&(LCLS==='all'||(k.class_name||'')===LCLS)).sort((a,b)=>(a.class_name+a.first_name).localeCompare(b.class_name+b.first_name));
 const last=(f,k)=>{const a=f[k];return Array.isArray(a)&&a.length?a[a.length-1]:null};const best=(f,k)=>{const a=f[k];return Array.isArray(a)&&a.length?a.reduce((m,x)=>!m||x.s/x.m>m.s/m.m?x:m,null):null};
 const pc=r=>r?Math.round(100*r.s/r.m):null;const cell=r=>r?`<td class="${sc(pc(r))}" title="${r.s}/${r.m}">${r.s}/${r.m}</td>`:'<td class="lsc0">–</td>';
 const drills=F.drillsFor(y);const py=FPY&&F.AR_CFG[FPY]?FPY:(F.AR_CFG[y]?y:'Y2');
 const row=k=>{const f=fluOf(k);const la=last(f,'ar:'+y),lr=last(f,'re:'+y),ba=best(f,'ar:'+y),br=best(f,'re:'+y);const mt=f['fl:mtc'];const nd=drills.filter(d=>f['fl:'+d.id]).length;
  return `<tr data-fk="${esc(k.id)}" style="cursor:pointer"><td>${esc(k.first_name)} <span class="muted small">${esc(k.class_name||'')}</span></td>${cell(la)}${cell(ba)}${cell(lr)}${cell(br)}<td>${mt&&mt.b!=null?`${mt.b}/25`:'–'}</td><td>${nd}/${drills.length}</td></tr>`};
 $('#app').innerHTML=tabs()+`<div class="card"><div class="row" style="gap:10px;flex-wrap:wrap"><h2 style="color:var(--sea);font-size:22px">Fluency and tests</h2><div class="spacer"></div>
  ${gs.length?`<select id="lg" aria-label="Grade" style="width:auto">${gs.map(g=>`<option value="${g}" ${g===LGRADE?'selected':''}>${GL(g)}</option>`).join('')}</select><select id="lc" aria-label="Class" style="width:auto"><option value="all">All classes</option>${cls.map(c=>`<option value="${esc(c)}" ${c===LCLS?'selected':''}>${c?'Class '+esc(c):'No class'}</option>`).join('')}</select>`:''}</div>
  <p class="muted small" style="margin:6px 0 10px">Children find <b>Mental maths</b> and <b>Arithmetic and reasoning tests</b> in their Maths Lab. Every test is new each time. Tap a child to see all their results.</p>
  ${kids.length?`<div class="lgrid"><table><thead><tr><th>Child</th><th>Arithmetic: last</th><th>Arithmetic: best</th><th>Reasoning: last</th><th>Reasoning: best</th><th>Tables check best</th><th>Fluency drills tried</th></tr></thead><tbody>${kids.map(row).join('')}</tbody></table></div>`:'<p class="muted">No children in this grade yet.</p>'}
  <h3 style="color:var(--sea);font-family:Fredoka;margin-top:18px">Print a test paper</h3><p class="muted small">A new paper is made each time, with the answers on the last page.</p>
  <div class="row" style="gap:8px;flex-wrap:wrap"><select id="fpy" style="width:auto">${Object.keys(F.AR_CFG).map(v=>`<option value="${v}" ${v===py?'selected':''}>${esc(G.YEARS.find(a=>a[0]===v)[1])} (${v})</option>`).join('')}</select><button class="b2" id="fpa">Print arithmetic test</button><button class="b2" id="fpr">Print reasoning test</button></div>
  <h3 style="color:var(--sea);font-family:Fredoka;margin-top:18px">Fluency drills for ${esc(GL(LGRADE))}</h3><div class="small muted">${drills.map(d=>`<div><b>${esc(d.name)}</b>: ${esc(d.d)}</div>`).join('')}</div></div>`;
 bindTabs();const lg=$('#lg');if(lg)lg.onchange=e=>{LGRADE=+e.target.value;LCLS='all';renderFlu()};const lc=$('#lc');if(lc)lc.onchange=e=>{LCLS=e.target.value;renderFlu()};
 $('#fpy').onchange=e=>{FPY=e.target.value};
 const pr=async kind=>{const yy=$('#fpy').value;let logo=null;try{const r=await sb.from('mq_lq_settings').select('levels').limit(1);const lv=r.data&&r.data[0]&&r.data[0].levels;if(lv&&typeof lv._logo==='string')logo=lv._logo}catch(e){}F.printTest(kind==='ar'?F.arithTest(yy):F.reasonTest(yy),{logo,school:(typeof SCHOOL!=='undefined'&&SCHOOL&&SCHOOL.name)||''})};
 $('#fpa').onclick=()=>pr('ar');$('#fpr').onclick=()=>pr('re');
 document.querySelectorAll('[data-fk]').forEach(tr=>tr.onclick=()=>{const k=KIDS.find(x=>String(x.id)===tr.dataset.fk);if(!k)return;const f=fluOf(k);const dt=t=>t?new Date(t*1000).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'';
  const hist=key=>{const a=Array.isArray(f[key])?f[key]:[];return a.length?a.slice().reverse().map(r=>`<span class="lchip" title="${dt(r.t)}">${r.s}/${r.m} <small>${dt(r.t)}</small></span>`).join(' '):'<span class="muted small">Not tried yet</span>'};
  const fl=Object.entries(f).filter(([key])=>/^fl:/.test(key)).map(([key,r])=>{const id=key.slice(3).split('-')[0],tb=key.split('-')[1],d=F.DBY[id];if(!d)return '';return `<tr><td>${esc(d.name)}${tb?` (${tb} times table)`:''}</td><td>${r.cb!=null?r.cb:'–'}</td><td>${r.cl!=null?r.cl:'–'}</td><td>${r.b!=null?r.b+'/25':'–'}</td><td>${r.pa!=null?r.pa+'%':'–'}</td><td>${r.n||0}</td><td>${dt(r.t)}</td></tr>`}).join('');
  $('#modal').innerHTML=`<div class="modal"><div class="card" style="max-width:820px;width:96vw;max-height:92vh;overflow:auto"><div class="row"><h2 style="color:var(--sea)">${esc(k.first_name)}: fluency and tests</h2><div class="spacer"></div><button class="b2" id="fmx">Close</button></div>
   ${Object.keys(F.AR_CFG).filter(v=>(f['ar:'+v]||[]).length||(f['re:'+v]||[]).length||v===y).map(v=>`<h3 style="font-family:Fredoka;color:var(--sea);margin:12px 0 4px">${esc(G.YEARS.find(a=>a[0]===v)[1])} tests</h3><div style="margin:4px 0"><b>Arithmetic:</b> ${hist('ar:'+v)}</div><div style="margin:4px 0"><b>Reasoning:</b> ${hist('re:'+v)}</div>`).join('')}
   <h3 style="font-family:Fredoka;color:var(--sea);margin:14px 0 4px">Mental maths</h3>${fl?`<div class="lgrid"><table><thead><tr><th>Drill</th><th>Best in 60 s</th><th>Last in 60 s</th><th>Tables check</th><th>Practice score</th><th>Times</th><th>Last</th></tr></thead><tbody>${fl}</tbody></table></div>`:'<p class="muted">No mental maths yet.</p>'}</div></div>`;
  $('#fmx').onclick=()=>$('#modal').innerHTML=''})}
function tkKids(t){return t.student_ids&&t.student_ids.length?KIDS.filter(k=>t.student_ids.includes(k.id)):KIDS.filter(k=>k.grade===t.grade&&k.class_name===t.class_name)}
function tkDone(t,k){const L=labOf(k);return (t.kinds||[]).every(c=>((L[c]||{}).s||0)>=(t.stop||80))}
function renderTasks(){const T=window.LABTASKS||[];
 $('#app').innerHTML=tabs()+`<div class="card"><div class="row"><h2 style="color:var(--sea);font-size:22px">Maths Lab tasks</h2><div class="spacer"></div><button class="b1" id="lnt">+ New Maths Lab task</button></div>
 <p class="muted small" style="margin:6px 0 12px">Choose objectives and a target Lab score. Children see the task in their Maths Lab, and it is done when they reach the target on every objective.</p>
 ${T.length?T.map(t=>{const ks=tkKids(t),dn=ks.filter(k=>tkDone(t,k)),left=ks.filter(k=>!tkDone(t,k)),pc=ks.length?Math.round(100*dn.length/ks.length):0;
  return `<div class="tk"><div class="row"><div style="flex:1;min-width:220px">${(t.kinds||[]).map(c=>{const o=G.BYCODE[c];return `<div><b>${esc(c)}</b> ${o?esc(o.text):''}</div>`}).join('')}<div class="small muted">${GL(t.grade)} · target score ${t.stop||80}${t.due?` · due ${new Date(t.due+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}`:''}</div>${t.note?`<div class="small muted">“${esc(t.note)}”</div>`:''}</div>
  <div style="min-width:170px"><div class="small"><b>${dn.length}/${ks.length}</b> done · ${t.student_ids&&t.student_ids.length?`${ks.length} child${ks.length>1?'ren':''}`:`class ${esc(t.class_name)}`}</div><div class="bar" style="width:160px"><i style="width:${pc}%"></i></div></div><button class="sm b2" data-ltdel="${t.id}">Delete</button></div>
  ${left.length?`<div class="small muted" style="margin-top:4px">Still to do: ${left.map(k=>esc(k.first_name)).join(', ')}</div>`:''}</div>`}).join(''):'<p class="muted">No Maths Lab tasks yet.</p>'}</div>`;
 bindTabs();$('#lnt').onclick=()=>taskModal({year:defYear()});
 document.querySelectorAll('[data-ltdel]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this task?'))return;const {error}=await sb.from('mq_tasks').delete().eq('id',b.dataset.ltdel);if(error){toast('Could not delete');return}window.LABTASKS=(window.LABTASKS||[]).filter(t=>String(t.id)!==b.dataset.ltdel);renderTasks()})}
function taskModal(pre){const gs=grades();if(!gs.length){toast('Add children first');return}let g=pre.grade!=null?pre.grade:(gs.find(x=>G.gradeYear(x)===pre.year)??gs[0]);pre.codes=pre.codes||[];
 const draw=()=>{const y=G.gradeYear(g),cls=CLASSES.filter(c=>c.grade===g),kids=KIDS.filter(k=>k.grade===g).sort((a,b)=>(a.class_name+a.first_name).localeCompare(b.class_name+b.first_name)),who=pre.ids?'pick':(pre.class_name!=null?pre.class_name:(cls[0]?cls[0].name:'pick'));let last='';
  $('#modal').innerHTML=`<div class="modal"><div class="card" style="max-width:700px"><h2 style="color:var(--sea)">New Maths Lab task</h2>
  <div class="tgrid"><div><label>Grade</label><select id="ltg">${gs.map(x=>`<option value="${x}" ${x===g?'selected':''}>${GL(x)}</option>`).join('')}</select></div>
  <div><label>For</label><select id="ltw">${cls.map(c=>`<option value="${esc(c.name)}" ${who===c.name?'selected':''}>Class ${esc(c.name)}</option>`).join('')}<option value="pick" ${who==='pick'?'selected':''}>Choose children…</option></select></div></div>
  <div id="ltwp" style="${who==='pick'?'':'display:none'}"><label>Children</label><div class="picklist">${kids.map(k=>`<label><input type="checkbox" value="${k.id}" ${(pre.ids||[]).includes(k.id)?'checked':''}> ${esc(k.first_name)} <span class="muted small">${esc(k.class_name||'')}</span></label>`).join('')}</div></div>
  <label>Objectives (${esc(yName(y))})</label><div class="lpickobj">${G.OBJ.filter(o=>o.y===y).map(o=>{let h='';if(o.s!==last){last=o.s;h+=`<h4>${esc(G.SN[o.s])}</h4>`}return h+`<label><input type="checkbox" value="${o.code}" ${pre.codes.includes(o.code)?'checked':''}> <span><b>${o.code}</b> ${esc(o.text)}</span></label>`}).join('')}</div>
  <div class="tgrid"><div><label>Target Lab score</label><select id="ltt">${[[50,'50: getting started'],[70,'70: secure'],[80,'80: confident'],[90,'90: excellent'],[100,'100: mastered']].map(([v,l])=>`<option value="${v}" ${(pre.target||80)===v?'selected':''}>${l}</option>`).join('')}</select></div><div><label>Due date (optional)</label><input type="date" id="ltd" value="${pre.due||''}"></div></div>
  <label>Note for children (optional)</label><input id="ltn" maxlength="300" value="${esc(pre.note||'')}" placeholder="Use the squared paper to show your working.">
  <div class="msg bad" id="ltm"></div><div class="row" style="margin-top:12px"><div class="spacer"></div><button class="b2" id="ltc">Cancel</button><button class="b1" id="lto">Set task</button></div></div></div>`;
  const keep=()=>{pre.codes=[...document.querySelectorAll('.lpickobj input:checked')].map(i=>i.value);pre.target=+$('#ltt').value;pre.due=$('#ltd').value;pre.note=$('#ltn').value;pre.ids=$('#ltw').value==='pick'?[...document.querySelectorAll('#ltwp input:checked')].map(i=>i.value):null;pre.class_name=$('#ltw').value==='pick'?null:$('#ltw').value};
  $('#ltg').onchange=e=>{keep();g=+e.target.value;pre.codes=[];pre.ids=null;pre.class_name=null;draw()};$('#ltw').onchange=e=>{$('#ltwp').style.display=e.target.value==='pick'?'':'none'};$('#ltc').onclick=()=>$('#modal').innerHTML='';
  $('#lto').onclick=async()=>{keep();const m=$('#ltm');m.classList.remove('show');if(!pre.codes.length){m.textContent='Tick at least one objective.';m.classList.add('show');return}if(pre.ids&&!pre.ids.length){m.textContent='Choose at least one child.';m.classList.add('show');return}
   const row={grade:g,class_name:pre.ids?'':pre.class_name,student_ids:pre.ids||[],land:'LAB',stop:pre.target,kinds:pre.codes,note:pre.note.trim(),due:pre.due||null,created_by:USER?USER.email:''};
   const {data,error}=await sb.from('mq_tasks').insert(row).select();if(error){m.textContent='Could not save the task.';m.classList.add('show');return}window.LABTASKS=[data[0]].concat(window.LABTASKS||[]);$('#modal').innerHTML='';LV='tasks';renderLab();toast('Task set ✓')}};
 draw()}
window.LabTeacher={css,renderLab,renderSides,sideSwitch,bindSide,setSide,taskModal};
})();
