/* Maths Quest: teacher Tracker. Attainment and progress for every child, from everything they do. */
(function(){
'use strict';
const M=()=>window.MQT,LT=()=>window.LabTeacher;
let SET=null,SETROW=null,QR=null,NC=null,TG=null,TC='all',TV='over',KID=null,LOADING=false;
const e=s=>M().E(s);
async function load(force){if(LOADING)return;LOADING=true;try{
 const jobs=[];
 if(force||!SET)jobs.push(sb.from('mq_lq_settings').select('*').limit(1).then(r=>{SETROW=r.data&&r.data[0]||null;const lv=(SETROW&&SETROW.levels)||{};SET={bands:lv._bands,weights:lv._tw}}).catch(()=>{SET={}}));
 if(force||!QR)jobs.push(Promise.all([sb.from('mq_quiz_results').select('quiz_id,student_id,mode,score,total,created_at'),sb.from('mq_quizzes').select('id,title')]).then(([a,b])=>{const T={};(b.data||[]).forEach(q=>T[q.id]=q.title);QR={};(a.data||[]).forEach(r=>{(QR[r.student_id]=QR[r.student_id]||[]).push({title:T[r.quiz_id]||'Quiz',score:r.score,total:r.total,at:r.created_at,mode:r.mode})})}).catch(()=>{QR={}}));
 if(!NC)jobs.push(fetch('content/nc.json').then(r=>r.json()).then(j=>{NC=j}).catch(()=>{NC={}}));
 await Promise.all(jobs)}finally{LOADING=false}}
const pgOf=k=>typeof PG==='function'?PG(k):k.grade;
function resOf(k){const p=PROG[k.id]||{};return M().child({pg:pgOf(k),lab:p.lab,flu:p.fluency,facts:p.facts,wrong:p.wrong,done:p.done,quizzes:(QR||{})[String(k.id)]||[],nc:NC||{},bands:SET&&SET.bands,weights:SET&&SET.weights})}
function lastSeen(k){const p=PROG[k.id]||{};let t=p.last_seen?Date.parse(p.last_seen):0;const f=p.fluency||{},l=p.lab||{};for(const x in f){const v=f[x];const r=Array.isArray(v)?v[v.length-1]:v;if(r&&r.t)t=Math.max(t,r.t*1000)}for(const x in l)if(l[x]&&l[x].t)t=Math.max(t,l[x].t*1000);return t}
const ago=t=>{if(!t)return 'never';const d=Math.floor((Date.now()-t)/864e5);return d<=0?'today':d===1?'yesterday':d+' days ago'};
function css(){if(document.getElementById('mqt-css'))return;const s=document.createElement('style');s.id='mqt-css';s.textContent=`
.mqt-tbl{width:100%;border-collapse:collapse;font:700 14px Nunito,sans-serif}.mqt-tbl th{font:800 12px Nunito,sans-serif;color:#5B7177;text-transform:uppercase;letter-spacing:.03em;text-align:left;padding:8px;border-bottom:2px solid var(--line);background:#F7FAFB;position:sticky;top:0}
.mqt-tbl td{padding:8px;border-bottom:1px solid #EEF2F3;vertical-align:middle}.mqt-tbl tr.ck{cursor:pointer}.mqt-tbl tr.ck:hover td{background:#F3F9FA}
.mqt-wrap{overflow:auto;border:2px solid var(--line);border-radius:16px;max-height:70vh}
.mqt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(420px,1fr));gap:16px}.mqt-grid .card{margin:0}
.mqt-h{color:var(--sea);font:700 19px Fredoka,Nunito,sans-serif;margin:0 0 10px}
.mqt-t th,.mqt-t td{padding:6px 4px;border-bottom:1px solid #EEF2F3}
.mqt-tile{background:#F7FAFB;border:2px solid var(--line);border-radius:16px;padding:10px 14px;min-width:150px}.mqt-tile b{display:block;font:700 24px Fredoka,Nunito,sans-serif;color:var(--sea)}
.mqt-st{display:inline-block;border-radius:999px;padding:2px 9px;font:800 12px Nunito,sans-serif;white-space:nowrap}
@media(max-width:700px){.mqt-grid{grid-template-columns:1fr}}
@media print{.sidesw,.noprint,header,footer{display:none!important}.mqt-wrap{max-height:none;overflow:visible}}`;document.head.appendChild(s)}
function nav(){return LT().sideSwitch()}
async function render(){css();const a=$('#app');if(!SET||!QR||!NC){a.innerHTML=nav()+'<div class="card"><p class="muted">Loading the tracker…</p></div>';LT().bindSide();await load();}
 if(KID){const k=KIDS.find(x=>String(x.id)===String(KID));if(k)return renderChild(k);KID=null}
 const gs=[...new Set(KIDS.map(pgOf))].sort((x,y)=>x-y);if(TG==null||!gs.includes(TG))TG=gs[0];
 const cls=[...new Set(KIDS.filter(k=>pgOf(k)===TG).map(k=>k.class_name||''))].sort();if(TC!=='all'&&!cls.includes(TC))TC='all';
 const kids=KIDS.filter(k=>pgOf(k)===TG&&(TC==='all'||(k.class_name||'')===TC)).sort((x,y)=>((x.class_name||'')+x.first_name).localeCompare((y.class_name||'')+y.first_name));
 const rows=kids.map(k=>({k,R:resOf(k),seen:lastSeen(k)}));const B=M().bandsOf(SET&&SET.bands),BC=M().bandCol;
 const dist=B.map((b,i)=>rows.filter(r=>r.R.band===i).length),none=rows.filter(r=>r.R.band<0).length;
 const withO=rows.filter(r=>r.R.overall!=null),avg=withO.length?Math.round(withO.reduce((s,r)=>s+r.R.overall,0)/withO.length):null;
 const pc={more:rows.filter(r=>r.R.prog&&r.R.prog.d>0).length,exp:rows.filter(r=>r.R.prog&&r.R.prog.d===0).length,below:rows.filter(r=>r.R.prog&&r.R.prog.d<0).length};
 const strandsAll=rows.length?rows[0].R.strands.map(s=>s.name):[];
 const pctCell=(v,small)=>v==null?'<td style="color:#9AA9AD">–</td>':`<td><b style="color:${BC(M().bandIdx(v,B),B.length)}">${v}%</b>${small?`<div class="small muted">${small}</div>`:''}</td>`;
 const over=r=>{const R=r.R;return `<tr class="ck" data-kid="${e(r.k.id)}"><td><b>${e(r.k.first_name)}</b> <span class="muted small">${e(r.k.class_name||'')}</span></td><td>${M().chip(R)}</td>
  ${R.terms.map(t=>pctCell(t.score)).join('')}<td>${R.prog?`<b style="color:${R.prog.col}">${R.prog.label}</b><div class="small muted">${R.prog.pts>=0?'+':''}${R.prog.pts} pts</div>`:'<span class="muted small">After 2 terms</span>'}</td>
  ${pctCell(R.comp.curric,`${R.covered}/${R.total} objectives`)}${pctCell(R.comp.quiz,R.quizzes.length?`${R.quizzes.length} quiz${R.quizzes.length>1?'zes':''}`:'')}${pctCell(R.comp.flu,R.levels?`BtC level ${R.level}`:'')}<td>${R.quests}</td><td class="small muted">${ago(r.seen)}</td></tr>`};
 const strandRow=r=>`<tr class="ck" data-kid="${e(r.k.id)}"><td><b>${e(r.k.first_name)}</b> <span class="muted small">${e(r.k.class_name||'')}</span></td><td>${M().chip(r.R)}</td>${r.R.strands.map(s=>s.score==null?'<td style="color:#9AA9AD">–</td>':`<td style="background:${BC(M().bandIdx(s.score,B),B.length)}22"><b style="color:${BC(M().bandIdx(s.score,B),B.length)}">${s.score}%</b><div class="small muted">${s.done}/${s.n}</div></td>`).join('')}</tr>`;
 a.innerHTML=nav()+`<div class="card"><div class="row" style="gap:8px;flex-wrap:wrap"><h2 style="color:var(--sea);font-size:24px">Tracker</h2><div class="spacer"></div>
  <select id="tg" aria-label="Grade" style="width:auto">${gs.map(g=>`<option value="${g}" ${g===TG?'selected':''}>${e(GL(g))}</option>`).join('')}</select>
  <select id="tc" aria-label="Class" style="width:auto"><option value="all">All classes</option>${cls.map(c=>`<option value="${e(c)}" ${c===TC?'selected':''}>${c?'Class '+e(c):'No class'}</option>`).join('')}</select>
  <button class="b2" id="tw">Weighting</button><button class="b2" id="tx">Export CSV</button><button class="b2" id="tr" title="Load the newest results">Refresh</button></div>
  <p class="muted small" style="margin:6px 0 12px">Everything a child does on Maths Quest feeds this tracker: termly assessments, Maths Lab objectives, quizzes, Quest World, Beat the Clock and mental maths. Attainment uses your school’s bands (change them in Lessons › Settings). Progress compares the first and latest termly assessments. Parents see the same results in their report. Click a child for the full picture.</p>
  ${rows.length?`<div class="row" style="gap:12px;flex-wrap:wrap;align-items:stretch;margin-bottom:14px"><div class="mqt-tile"><span class="small muted">Average attainment</span><b>${avg==null?'–':avg+'%'}</b><span class="small">${avg==null?'':e(B[M().bandIdx(avg,B)].n)}</span></div>
   <div class="mqt-tile"><span class="small muted">Progress this year</span><div style="font:800 14px Nunito,sans-serif;margin-top:4px"><span style="color:#1F6B42">${pc.more} more than expected</span><br><span style="color:#2C6E8F">${pc.exp} expected</span><br><span style="color:#A3291B">${pc.below} below expected</span></div></div>
   <div class="mqt-tile" style="flex:1;min-width:300px"><span class="small muted">Children in each band</span><div style="display:flex;height:22px;border-radius:8px;overflow:hidden;margin:8px 0 6px;background:#E9EFF1">${dist.map((n,i)=>n?`<div title="${e(B[i].n)}: ${n}" style="width:${100*n/rows.length}%;background:${BC(i,B.length)}"></div>`:'').join('')}</div><div style="display:flex;gap:10px;flex-wrap:wrap;font:700 12px Nunito,sans-serif">${B.map((b,i)=>`<span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${BC(i,B.length)}"></i> ${e(b.n)} ${dist[i]}</span>`).join('')}${none?`<span class="muted">Not enough yet ${none}</span>`:''}</div></div></div>
  <div class="tabs" style="margin:0 0 10px"><button class="${TV==='over'?'on':''}" data-tv2="over">Overview</button><button class="${TV==='str'?'on':''}" data-tv2="str">Strands</button></div>
  <div class="mqt-wrap"><table class="mqt-tbl">${TV==='over'?`<thead><tr><th>Child</th><th>Attainment</th><th>Autumn</th><th>Spring</th><th>Summer</th><th>Progress</th><th>Objectives</th><th>Quizzes</th><th>Fluency</th><th>Quests</th><th>Last active</th></tr></thead><tbody>${rows.map(over).join('')}</tbody>`
   :`<thead><tr><th>Child</th><th>Attainment</th>${strandsAll.map(s=>`<th>${e(s)}</th>`).join('')}</tr></thead><tbody>${rows.map(strandRow).join('')}</tbody>`}</table></div>`:'<p class="muted">No children in this grade yet.</p>'}</div>`;
 LT().bindSide();$('#tg').onchange=ev=>{TG=+ev.target.value;TC='all';render()};$('#tc').onchange=ev=>{TC=ev.target.value;render()};
 document.querySelectorAll('[data-tv2]').forEach(b=>b.onclick=()=>{TV=b.dataset.tv2;render()});
 document.querySelectorAll('[data-kid]').forEach(tr=>tr.onclick=()=>{KID=tr.dataset.kid;render();window.scrollTo(0,0)});
 $('#tr').onclick=async()=>{$('#tr').disabled=true;try{if(typeof window.load==='function')await window.load()}catch(err){}await load(true);render()};
 $('#tw').onclick=weights;
 $('#tx').onclick=()=>{const head=['Child','Class','Grade','Attainment band','Attainment %','Autumn %','Spring %','Summer %','Progress','Assessments %','Objectives %','Objectives with evidence','Quizzes %','Fluency %','Beat the Clock level','Quests done','Last active'].concat(strandsAll);
  const q=v=>{v=v==null?'':String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const lines=[head].concat(rows.map(r=>{const R=r.R;return [r.k.first_name,r.k.class_name||'',GL(TG),R.bandName,R.overall,R.terms[0].score,R.terms[1].score,R.terms[2].score,R.prog?R.prog.label:'',R.comp.assess,R.comp.curric,`${R.covered}/${R.total}`,R.comp.quiz,R.comp.flu,R.levels?R.level:'',R.quests,r.seen?new Date(r.seen).toISOString().slice(0,10):''].concat(R.strands.map(s=>s.score))}));
  const blob=new Blob(['﻿'+lines.map(l=>l.map(q).join(',')).join('\n')],{type:'text/csv'});const u=URL.createObjectURL(blob);const x=document.createElement('a');x.href=u;x.download=`Maths Quest tracker ${GL(TG)}${TC!=='all'?' '+TC:''}.csv`;document.body.appendChild(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}}
function weights(){const W=Object.assign({},M().DEFW,SET&&SET.weights||{});
 $('#modal').innerHTML=`<div class="modal"><div class="card" style="max-width:560px"><div class="row"><h2 style="color:var(--sea)">How attainment is worked out</h2><div class="spacer"></div><button class="b2" id="wx" aria-label="Close">✕</button></div>
  <p class="muted small">Choose how much each part counts. They are turned into percentages, so they do not have to add up to 100. Use 0 to leave a part out.</p>
  ${M().COMP.map(([k,l,d])=>`<div class="row" style="gap:10px;margin:10px 0;align-items:center"><div style="flex:1"><b>${l}</b><div class="small muted">${d}</div></div><input type="number" min="0" max="100" step="5" data-w="${k}" value="${W[k]}" style="width:80px"></div>`).join('')}
  <div class="row" style="gap:8px;margin-top:14px"><button class="b2" id="wd">Reset</button><div class="spacer"></div><button class="b1" id="ws">Save for the school</button></div><div id="wm" class="small" style="margin-top:6px"></div></div></div>`;
 const close=()=>$('#modal').innerHTML='';$('#wx').onclick=close;
 $('#wd').onclick=()=>document.querySelectorAll('[data-w]').forEach(i=>i.value=M().DEFW[i.dataset.w]);
 $('#ws').onclick=async()=>{const nw={};document.querySelectorAll('[data-w]').forEach(i=>nw[i.dataset.w]=Math.max(0,Math.min(100,+i.value||0)));if(!Object.values(nw).some(v=>v>0)){$('#wm').textContent='At least one part must count.';return}
  const lv=Object.assign({},(SETROW&&SETROW.levels)||{},{_tw:nw});const r=SETROW?await sb.from('mq_lq_settings').update({levels:lv,updated_at:new Date().toISOString()}).eq('id',SETROW.id).select():await sb.from('mq_lq_settings').insert({levels:lv}).select();
  if(r.error||!r.data||!r.data[0]){$('#wm').textContent='Could not save. Please try again.';return}SETROW=r.data[0];SET.weights=nw;close();toast('Weighting saved ✓');render()}}
function renderChild(k){const R=resOf(k),B=R.bands;const a=$('#app');
 const srcB=x=>Object.keys(x.src).map(s=>`<span class="mqt-st" style="background:#EEF4F6;color:#40606A;margin-left:3px">${{lab:'Maths Lab',qw:'Quest World',test:'Assessment'}[s]||s}</span>`).join('');
 a.innerHTML=nav()+`<div class="noprint" style="margin-bottom:10px"><button class="b2" id="kb">← All children</button></div>
 <div class="card"><div class="row" style="gap:14px;flex-wrap:wrap;align-items:center"><div><h2 style="color:var(--sea);font-size:26px">${e(k.first_name)} ${e(k.last_name||'')}</h2><div class="muted">${e(GL(pgOf(k)))}${k.class_name?' · Class '+e(k.class_name):''} · last active ${ago(lastSeen(k))}</div></div><div class="spacer"></div>
  <div class="noprint row" style="gap:8px"><button class="b2" id="kp">Print</button><button class="b1" id="kr">Open parent report</button></div></div></div>
 <div class="mqt-grid" style="margin-top:16px"><div class="card"><h3 class="mqt-h">Attainment</h3>${M().summaryHTML(R)}</div>
  <div class="card"><h3 class="mqt-h">Progress across the year</h3>${M().termsHTML(R)}</div>
  <div class="card"><h3 class="mqt-h">Strands</h3>${M().strandsHTML(R)}</div>
  <div class="card"><h3 class="mqt-h">Strengths and next steps</h3><b style="color:#1F6B42">Going well</b>${R.strengths.length?M().objList(R.strengths):'<p class="muted small">Shows once objectives are secure.</p>'}<div style="margin-top:10px"><b style="color:#A3291B">Next steps</b></div>${R.next.length?M().objList(R.next):'<p class="muted small">Nothing flagged yet.</p>'}</div>
  <div class="card"><h3 class="mqt-h">Fluency and speed</h3>${M().fluencyHTML(R,{full:1})}<p class="small muted" style="margin:10px 0 0">${R.drills} mental maths drill${R.drills===1?'':'s'} tried · ${R.quests} Quest World quests done</p></div>
  <div class="card"><h3 class="mqt-h">Quizzes</h3>${M().quizHTML(R,{max:30})}</div></div>
 <div class="card" style="margin-top:16px"><h3 class="mqt-h">Every objective for ${e(GL(pgOf(k)))}</h3><p class="small muted" style="margin:-4px 0 10px">${M().OST.slice(1).map((s,i)=>`<span class="mqt-st" style="background:${s[1]};color:${s[2]}">${s[0]}</span>`).join(' ')} · the tags show where the evidence comes from.</p>
  ${R.strands.map(s=>`<h4 style="margin:14px 0 6px;font:800 15px Nunito,sans-serif">${e(s.name)} <span class="muted small">${s.score==null?'':s.score+'%'}</span></h4><table class="mqt-tbl"><tbody>${s.objs.map(x=>{const S=M().OST[x.st];return `<tr><td style="width:90px" class="small muted">${e(x.code)}</td><td>${e(x.text)}</td><td style="width:240px;text-align:right"><span class="mqt-st" style="background:${S[1]};color:${S[2]}">${S[0]}${x.score!=null?' · '+x.score+'%':''}</span>${srcB(x)}</td></tr>`}).join('')}</tbody></table>`).join('')}</div>`;
 LT().bindSide();$('#kb').onclick=()=>{KID=null;render()};$('#kp').onclick=()=>window.print();$('#kr').onclick=()=>window.open('parent.html?code='+encodeURIComponent(k.code||''),'_blank','noopener')}
window.MQTT={render,reset:()=>{KID=null}};
})();
