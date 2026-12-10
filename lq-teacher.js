/* Lessons and Quizzes for teachers (teacher.html). Uses the page's KIDS, CLASSES, USER, sb, $, esc, toast, GL, PG, render. */
(function(){
'use strict';
const G=window.LabGen,U=window.LabUI,L=window.LQ,E=U.E;
let LESSONS=null,QUIZZES=null,LV='list',EDIT=null,SEL=0,QV='list',QEDIT=null,LIVE=null,LTIMER=null;
const yName=y=>(G.YEARS.find(a=>a[0]===y)||[])[1]||y;
const allGrades=()=>[-1,0,1,2,3,4,5];
function css(){LabTeacher.css();if(document.getElementById('lqtcss'))return;const st=document.createElement('style');st.id='lqtcss';st.textContent=`
.lqe{display:grid;grid-template-columns:260px minmax(0,1fr);gap:16px;align-items:start}
@media(max-width:860px){.lqe{grid-template-columns:1fr}}
.lqe .sl{display:flex;flex-direction:column;gap:6px}
.lqe .sl button{text-align:left;background:#fff;border:2px solid var(--line);border-radius:12px;padding:8px 10px;color:var(--ink);font-size:14px;box-shadow:none;font-family:Nunito,sans-serif;font-weight:700}
.lqe .sl button.on{border-color:var(--sea);background:#E3F1F3}
.lqe .sl small{display:block;color:var(--muted);font-weight:800;font-size:11px}
.lqe label{display:block;font-weight:800;font-size:13px;color:var(--muted);margin:10px 0 4px}
.lqe textarea{width:100%;min-height:110px;font:700 15px Nunito,sans-serif;border:2px solid var(--line);border-radius:12px;padding:8px 10px}
.lqq{border:2px solid var(--line);border-radius:12px;padding:8px 10px;margin:6px 0;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#fff}
.lqq .qq{flex:1;min-width:200px;font-weight:700}.lqq .qq small{display:block;color:var(--muted);font-weight:800}
.lqpick{max-height:340px;overflow:auto;border:2px solid var(--line);border-radius:12px;padding:6px 10px}
.lqpick .r{display:flex;gap:8px;align-items:center;padding:4px 0;font-weight:700;font-size:14px}.lqpick .r select{width:64px;padding:4px}
.lqpick h4{margin:8px 0 2px;color:var(--sea);font-family:Fredoka,sans-serif}
.lqlive{background:#fff;border:2px solid var(--line);border-radius:22px;padding:24px;text-align:center}
`;document.head.appendChild(st)}
function tabs(items,cur,attr){return LabTeacher.sideSwitch()+`<div class="tabs">${items.map(([k,l])=>`<button class="${cur===k?'on':''}" data-${attr}="${k}">${l}</button>`).join('')}</div>`}
function objOptions(g,sel){const y=G.gradeYear(g);let h='',last='';G.OBJ.filter(o=>o.y===y).forEach(o=>{if(o.s!==last){if(last)h+='</optgroup>';h+=`<optgroup label="${E(G.SN[o.s])}">`;last=o.s}h+=`<option value="${o.code}" ${o.code===sel?'selected':''}>${o.code} ${E(o.text)}</option>`});return h+'</optgroup>'}
function defGrade(){const g=[...new Set(KIDS.map(k=>typeof PG==='function'?PG(k):k.grade))].sort((a,b)=>a-b);return g.length?g[0]:3}
const nowIso=()=>new Date().toISOString();

/* =================== LESSONS =================== */
async function loadLessons(){const {data,error}=await sb.from('mq_lessons').select('*').order('updated_at',{ascending:false});LESSONS=error?null:(data||[]);return error}
async function renderLessons(){css();L.css();U.css();if(LV==='edit'&&EDIT)return editor();if(LV==='present'&&EDIT)return presentT();
 if(!LESSONS){$('#app').innerHTML=tabs([['list','My lessons']],'list','lv')+'<div class="card"><p class="muted">Loading…</p></div>';LabTeacher.bindSide();const err=await loadLessons();if(err){$('#app').innerHTML=tabs([['list','My lessons']],'list','lv')+`<div class="card"><p class="muted">Lessons need a one-time setup in Supabase first (lq.sql). If you have run it, refresh the page.</p></div>`;LabTeacher.bindSide();return}}
 $('#app').innerHTML=tabs([['list','My lessons']],'list','lv')+`<div class="card"><div class="row"><h2 style="color:var(--sea);font-size:22px">Lessons</h2><div class="spacer"></div><button class="b1" id="lqn">+ New lesson</button></div>
 <p class="muted small" style="margin:6px 0 12px">Build a lesson from any objective. Choose a maths lesson or the inquiry cycle. Teach it on the class screen, then share it so children can look back over it at home.</p>
 ${LESSONS.length?`<div class="lab"><div class="lq-list">${LESSONS.map(l=>`<div class="item"><div style="flex:1;min-width:220px"><div class="t">${E(l.title)}</div><div class="s">${GL(l.grade)}${l.class_name?' · Class '+E(l.class_name):''} · ${E((L.STRUCT[l.structure]||{}).name||'')} · ${E((l.objectives||[]).join(', '))}${l.created_by?` · ${E(l.created_by)}`:''}</div></div>
  <label class="small" style="display:flex;gap:6px;align-items:center;font-weight:800"><input type="checkbox" data-pub="${l.id}" ${l.published?'checked':''} style="width:auto"> Shared with children</label>
  <button class="lbtn sm pri" data-lp="${l.id}">Present</button><button class="lbtn sm" data-le="${l.id}">Edit</button><button class="lbtn sm" data-lc="${l.id}">Copy</button><button class="lbtn sm" data-ld="${l.id}" aria-label="Delete">✕</button></div>`).join('')}</div></div>`:'<p class="muted">No lessons yet. Make your first one.</p>'}</div>`;
 LabTeacher.bindSide();$('#lqn').onclick=newLesson;
 const find=id=>LESSONS.find(x=>String(x.id)===String(id));
 document.querySelectorAll('[data-lp]').forEach(b=>b.onclick=()=>{EDIT=JSON.parse(JSON.stringify(find(b.dataset.lp)));LV='present';renderLessons()});
 document.querySelectorAll('[data-le]').forEach(b=>b.onclick=()=>{EDIT=JSON.parse(JSON.stringify(find(b.dataset.le)));SEL=0;LV='edit';renderLessons()});
 document.querySelectorAll('[data-lc]').forEach(b=>b.onclick=()=>{const c=JSON.parse(JSON.stringify(find(b.dataset.lc)));delete c.id;c.title+=' (copy)';c.published=false;EDIT=c;SEL=0;LV='edit';renderLessons()});
 document.querySelectorAll('[data-ld]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this lesson?'))return;const {error}=await sb.from('mq_lessons').delete().eq('id',b.dataset.ld);if(error){toast('Could not delete');return}LESSONS=LESSONS.filter(x=>String(x.id)!==b.dataset.ld);renderLessons()});
 document.querySelectorAll('[data-pub]').forEach(c=>c.onchange=async()=>{const {error}=await sb.from('mq_lessons').update({published:c.checked}).eq('id',c.dataset.pub);if(error){toast('Could not save');c.checked=!c.checked;return}find(c.dataset.pub).published=c.checked;toast(c.checked?'Shared with children ✓':'No longer shared')})}
function newLesson(){let g=defGrade(),code=null,str='maths';const draw=()=>{const y=G.gradeYear(g);if(!code||G.BYCODE[code].y!==y)code=(G.OBJ.find(o=>o.y===y)||{}).code;const cls=CLASSES.filter(c=>c.grade===g);
 $('#modal').innerHTML=`<div class="modal"><div class="card" style="max-width:640px"><h2 style="color:var(--sea)">New lesson</h2>
 <div class="tgrid"><div><label>Grade</label><select id="nlg">${allGrades().map(x=>`<option value="${x}" ${x===g?'selected':''}>${GL(x)}</option>`).join('')}</select></div><div><label>Class (optional)</label><select id="nlc"><option value="">All classes in this grade</option>${cls.map(c=>`<option value="${esc(c.name)}">Class ${esc(c.name)}</option>`).join('')}</select></div></div>
 <label>Objective</label><select id="nlo">${objOptions(g,code)}</select>
 <label>Lesson structure</label><div class="row" style="gap:16px">${Object.entries(L.STRUCT).map(([k,v])=>`<label style="display:flex;gap:6px;align-items:center;font-weight:800"><input type="radio" name="nls" value="${k}" ${k===str?'checked':''} style="width:auto"> ${v.name}</label>`).join('')}</div>
 <div class="small muted" id="nlsd" style="margin-top:6px">${L.STRUCT[str].steps.join(' → ')}</div>
 <label>Title (optional)</label><input id="nlt" maxlength="120" placeholder="${E(G.BYCODE[code].text)}">
 <div class="row" style="margin-top:14px"><div class="spacer"></div><button class="b2" id="nlx">Cancel</button><button class="b1" id="nlok">Make the lesson</button></div></div></div>`;
 $('#nlg').onchange=e=>{g=+e.target.value;code=null;draw()};$('#nlo').onchange=e=>{code=e.target.value;$('#nlt').placeholder=G.BYCODE[code].text};
 document.querySelectorAll('[name=nls]').forEach(r=>r.onchange=()=>{str=r.value;$('#nlsd').textContent=L.STRUCT[str].steps.join(' → ')});
 $('#nlx').onclick=()=>$('#modal').innerHTML='';
 $('#nlok').onclick=()=>{const les=L.makeLesson({grade:g,code,structure:str,title:$('#nlt').value.trim()||null});les.class_name=$('#nlc').value||null;les.published=false;EDIT=les;SEL=0;LV='edit';$('#modal').innerHTML='';renderLessons()}};draw()}
function editor(){const l=EDIT;if(SEL>=l.slides.length)SEL=l.slides.length-1;const s=l.slides[SEL];
 $('#app').innerHTML=tabs([['list','My lessons']],'','lv')+`<div class="card"><div class="row" style="gap:10px;flex-wrap:wrap"><button class="b2 sm" id="leb">← Lessons</button><input id="let" value="${esc(l.title)}" maxlength="120" style="flex:1;min-width:220px;font-weight:800" aria-label="Lesson title">
 <label class="small" style="display:flex;gap:6px;align-items:center;font-weight:800"><input type="checkbox" id="lepub" ${l.published?'checked':''} style="width:auto"> Share with children</label><button class="b2" id="lepr">Present</button><button class="b1" id="lesv">Save</button></div>
 <div class="small muted" style="margin:6px 0 12px">${GL(l.grade)} · ${E((L.STRUCT[l.structure]||{}).name||'')} · ${E((l.objectives||[]).join(', '))}</div>
 <div class="lqe"><div><div class="sl">${l.slides.map((x,i)=>`<button data-sl="${i}" class="${i===SEL?'on':''}"><small>${i+1}. ${E(x.step||({text:'Text',qs:'Questions',board:'Whiteboard',task:'Task'}[x.t]))}</small>${E(x.h||'')}</button>`).join('')}</div>
  <div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap"><button class="sm b2" data-add="text">+ Text</button><button class="sm b2" data-add="qs">+ Questions</button><button class="sm b2" data-add="board">+ Whiteboard</button></div></div>
 <div><div class="row" style="gap:6px;flex-wrap:wrap"><button class="sm b2" id="leu" ${SEL?'':'disabled'}>Move up</button><button class="sm b2" id="led" ${SEL<l.slides.length-1?'':'disabled'}>Move down</button><button class="sm b2" id="lex">Delete slide</button></div>
  <label>Step name</label><input id="les" value="${esc(s.step||'')}" maxlength="40">
  <label>Heading</label><input id="leh" value="${esc(s.h||'')}" maxlength="140">
  <label>Text (start a line with "- " for a bullet point)</label><textarea id="lebd">${esc(s.b||'')}</textarea>
  <label>Teacher notes (only you see these)</label><textarea id="len" style="min-height:60px">${esc(s.notes||'')}</textarea>
  ${s.t==='qs'||s.t==='task'?`<label>Questions</label><div id="leq">${(s.qs||[]).map((q,i)=>`<div class="lqq"><div class="qq">${E(q.q)}<small>Answer: ${E(q.a)}${q.code?' · '+E(q.code):' · your question'}</small></div>${q.code?`<button class="sm b2" data-qn="${i}">New</button>`:''}<button class="sm b2" data-qd="${i}" aria-label="Delete question">✕</button></div>`).join('')}</div>
   <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px"><select id="leqo" style="flex:1;min-width:220px">${objOptions(l.grade,(l.objectives||[])[0])}</select><button class="sm b2" id="leqa">+ Add question</button><button class="sm b2" id="leqm">+ My own question</button></div>`:''}
  <div style="margin-top:16px"><div class="small muted" style="margin-bottom:6px">Preview</div><div class="lab lq" style="transform:scale(.8);transform-origin:0 0;width:125%">${L.slideHTML(s,{showAll:1,notes:1})}</div></div></div></div></div>`;
 LabTeacher.bindSide();
 const keep=()=>{l.title=$('#let').value.trim()||l.title;l.published=$('#lepub').checked;s.step=$('#les').value;s.h=$('#leh').value;s.b=$('#lebd').value;s.notes=$('#len').value};
 ['les','leh','lebd','len','let'].forEach(id=>{const x=$('#'+id);x.onchange=()=>{keep();editor()}});
 $('#leb').onclick=()=>{if(confirm('Leave the editor? Unsaved changes will be lost.')){LV='list';EDIT=null;renderLessons()}};
 document.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{keep();SEL=+b.dataset.sl;editor()});
 document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{keep();const t=b.dataset.add,c=(l.objectives||[])[0];const n=t==='text'?{t:'text',step:'',h:'New slide',b:''}:t==='qs'?{t:'qs',step:'',h:'Questions',b:'',qs:L.qs(c,3)}:{t:'board',step:'',h:'Let’s work it out',b:'',paper:!!(G.BYCODE[c]||{}).paper};l.slides.splice(SEL+1,0,n);SEL++;editor()});
 $('#leu').onclick=()=>{keep();if(SEL){[l.slides[SEL-1],l.slides[SEL]]=[l.slides[SEL],l.slides[SEL-1]];SEL--;editor()}};
 $('#led').onclick=()=>{keep();if(SEL<l.slides.length-1){[l.slides[SEL+1],l.slides[SEL]]=[l.slides[SEL],l.slides[SEL+1]];SEL++;editor()}};
 $('#lex').onclick=()=>{if(l.slides.length<2){toast('A lesson needs at least one slide');return}if(!confirm('Delete this slide?'))return;l.slides.splice(SEL,1);SEL=Math.max(0,SEL-1);editor()};
 document.querySelectorAll('[data-qn]').forEach(b=>b.onclick=()=>{keep();const q=s.qs[+b.dataset.qn];s.qs[+b.dataset.qn]=L.slim(G.make(q.code));editor()});
 document.querySelectorAll('[data-qd]').forEach(b=>b.onclick=()=>{keep();s.qs.splice(+b.dataset.qd,1);editor()});
 const qa=$('#leqa');if(qa)qa.onclick=()=>{keep();s.qs=s.qs||[];s.qs.push(L.slim(G.make($('#leqo').value)));editor()};
 const qm=$('#leqm');if(qm)qm.onclick=()=>{keep();ownQ(q=>{s.qs=s.qs||[];s.qs.push(q);editor()})};
 $('#lepr').onclick=()=>{keep();LV='present';renderLessons()};
 $('#lesv').onclick=async()=>{keep();const row={title:l.title,grade:l.grade,class_name:l.class_name||null,structure:l.structure,objectives:l.objectives,slides:l.slides,published:!!l.published,updated_at:nowIso()};
  let r;if(l.id)r=await sb.from('mq_lessons').update(row).eq('id',l.id).select();else{row.created_by=USER?USER.email:'';r=await sb.from('mq_lessons').insert(row).select()}
  if(r.error){toast('Could not save the lesson. Has lq.sql been run in Supabase?');return}const saved=r.data[0];l.id=saved.id;LESSONS=LESSONS||[];const i=LESSONS.findIndex(x=>x.id===saved.id);if(i>=0)LESSONS[i]=saved;else LESSONS.unshift(saved);toast('Lesson saved ✓')}}
function ownQ(done){$('#modal').innerHTML=`<div class="modal"><div class="card" style="max-width:560px"><h2 style="color:var(--sea)">My own question</h2>
 <label>Question</label><input id="oq" maxlength="300" placeholder="What is 3 × 4?"><label>Type of answer</label><select id="ot"><option value="number">Number</option><option value="text">Words</option><option value="choice">Multiple choice</option></select>
 <div id="oc" style="display:none"><label>Choices (separate with commas)</label><input id="ocv" placeholder="12, 7, 34"></div><label>Correct answer</label><input id="oa" maxlength="80" placeholder="12">
 <div class="msg bad" id="om"></div><div class="row" style="margin-top:12px"><div class="spacer"></div><button class="b2" id="ox">Cancel</button><button class="b1" id="ook">Add</button></div></div></div>`;
 $('#ot').onchange=e=>{$('#oc').style.display=e.target.value==='choice'?'':'none'};$('#ox').onclick=()=>$('#modal').innerHTML='';
 $('#ook').onclick=()=>{const q=$('#oq').value.trim(),a=$('#oa').value.trim(),t=$('#ot').value,m=$('#om');m.classList.remove('show');if(!q||!a){m.textContent='Type the question and the answer.';m.classList.add('show');return}
  const o={q,a,t};if(t==='choice'){const c=$('#ocv').value.split(',').map(x=>x.trim()).filter(Boolean);if(!c.includes(a))c.push(a);if(c.length<2){m.textContent='Add at least two choices.';m.classList.add('show');return}o.c=c}$('#modal').innerHTML='';done(o)}}
function presentT(){$('#app').innerHTML='<div id="lqpt"></div>';L.present($('#lqpt'),{lesson:EDIT,teacher:true,backLabel:'Lessons',onClose:()=>{LV=EDIT&&EDIT.id?'list':'edit';if(LV==='list')EDIT=null;renderLessons()},
 taskBtn:sl=>sl.code?`<button class="lbtn pri" data-tk="${E(sl.code)}">Set ${E(sl.code)} as a Maths Lab task</button>`:'',bindTask:el=>el.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>LabTeacher.taskModal({codes:[b.dataset.tk],grade:EDIT.grade}))})}

/* =================== QUIZZES =================== */
async function loadQuizzes(){const {data,error}=await sb.from('mq_quizzes').select('*').order('created_at',{ascending:false});QUIZZES=error?null:(data||[]);return error}
async function renderQuizzes(){css();L.css();U.css();clearTimeout(LTIMER);if(QV==='edit'&&QEDIT)return qEditor();if(QV==='live'&&LIVE)return liveT();if(QV==='results'&&QEDIT)return results();
 if(!QUIZZES){$('#app').innerHTML=tabs([['list','My quizzes']],'list','qv')+'<div class="card"><p class="muted">Loading…</p></div>';LabTeacher.bindSide();const err=await loadQuizzes();if(err){$('#app').innerHTML=tabs([['list','My quizzes']],'list','qv')+`<div class="card"><p class="muted">Quizzes need a one-time setup in Supabase first (lq.sql). If you have run it, refresh the page.</p></div>`;LabTeacher.bindSide();return}}
 $('#app').innerHTML=tabs([['list','My quizzes']],'list','qv')+`<div class="card"><div class="row"><h2 style="color:var(--sea);font-size:22px">Quizzes</h2><div class="spacer"></div><button class="b1" id="qzn">+ New quiz</button></div>
 <p class="muted small" style="margin:6px 0 12px">Make a quiz from objectives, your own questions, or both. Run it live in class (children join with a code) or set it as homework. Quizzes mark themselves, and results count towards each child’s Maths Lab scores.</p>
 ${QUIZZES.length?`<div class="lab"><div class="lq-list">${QUIZZES.map(z=>`<div class="item"><div style="flex:1;min-width:220px"><div class="t">${E(z.title)}</div><div class="s">${GL(z.grade)} · ${(z.questions||[]).length} questions${z.homework&&z.open?` · <b style="color:#1F6B42">homework set${z.class_name?' for class '+E(z.class_name):(z.student_ids||[]).length?' for '+z.student_ids.length+' children':''}${z.due?', due '+E(z.due):''}</b>`:''}</div></div>
  <button class="lbtn sm pri" data-zl="${z.id}">Start live</button><button class="lbtn sm" data-zh="${z.id}">${z.homework&&z.open?'Homework settings':'Set as homework'}</button><button class="lbtn sm" data-zr="${z.id}">Results</button><button class="lbtn sm" data-ze="${z.id}">Edit</button><button class="lbtn sm" data-zp="${z.id}">Print</button><button class="lbtn sm" data-zd="${z.id}" aria-label="Delete">✕</button></div>`).join('')}</div></div>`:'<p class="muted">No quizzes yet. Make your first one.</p>'}</div>`;
 LabTeacher.bindSide();$('#qzn').onclick=()=>{QEDIT={title:'',grade:defGrade(),questions:[]};QV='edit';renderQuizzes()};
 const find=id=>QUIZZES.find(x=>String(x.id)===String(id));
 document.querySelectorAll('[data-ze]').forEach(b=>b.onclick=()=>{QEDIT=JSON.parse(JSON.stringify(find(b.dataset.ze)));QV='edit';renderQuizzes()});
 document.querySelectorAll('[data-zd]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this quiz and its results?'))return;const {error}=await sb.from('mq_quizzes').delete().eq('id',b.dataset.zd);if(error){toast('Could not delete');return}QUIZZES=QUIZZES.filter(x=>String(x.id)!==b.dataset.zd);renderQuizzes()});
 document.querySelectorAll('[data-zh]').forEach(b=>b.onclick=()=>homeworkModal(find(b.dataset.zh)));
 document.querySelectorAll('[data-zr]').forEach(b=>b.onclick=()=>{QEDIT=find(b.dataset.zr);QV='results';renderQuizzes()});
 document.querySelectorAll('[data-zp]').forEach(b=>b.onclick=()=>printQuiz(find(b.dataset.zp)));
 document.querySelectorAll('[data-zl]').forEach(b=>b.onclick=()=>startLive(find(b.dataset.zl)))}
function qEditor(){const z=QEDIT,y=G.gradeYear(z.grade);let last='';
 $('#app').innerHTML=tabs([['list','My quizzes']],'','qv')+`<div class="card"><div class="row" style="gap:10px;flex-wrap:wrap"><button class="b2 sm" id="qeb">← Quizzes</button><input id="qet" value="${esc(z.title)}" maxlength="120" placeholder="Quiz title" style="flex:1;min-width:220px;font-weight:800" aria-label="Quiz title">
 <select id="qeg" style="width:auto" aria-label="Grade">${allGrades().map(x=>`<option value="${x}" ${x===z.grade?'selected':''}>${GL(x)}</option>`).join('')}</select><button class="b1" id="qesv">Save</button></div>
 <div class="lqe" style="margin-top:14px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><div><h3 style="color:var(--sea);font-family:Fredoka">1. Choose objectives</h3><p class="small muted">Tick objectives and choose how many questions from each.</p>
 <div class="lqpick">${G.OBJ.filter(o=>o.y===y).map(o=>{let h='';if(o.s!==last){last=o.s;h+=`<h4>${E(G.SN[o.s])}</h4>`}return h+`<div class="r"><input type="checkbox" value="${o.code}" style="width:auto"><select data-n="${o.code}" aria-label="How many">${[1,2,3,4,5].map(n=>`<option ${n===2?'selected':''}>${n}</option>`).join('')}</select><span><b>${o.code}</b> ${E(o.text)}</span></div>`}).join('')}</div>
 <div class="row" style="gap:8px;margin-top:8px"><button class="b2" id="qegen">Add these questions</button><button class="b2" id="qeown">+ My own question</button></div></div>
 <div><h3 style="color:var(--sea);font-family:Fredoka">2. Questions (${z.questions.length})</h3>${z.questions.length?z.questions.map((q,i)=>`<div class="lqq"><div class="qq">${i+1}. ${E(q.q)}<small>Answer: ${E(q.a)}${q.code?' · '+E(q.code):' · your question'}</small></div>${q.code?`<button class="sm b2" data-qn="${i}">New</button>`:''}<button class="sm b2" data-qu="${i}" ${i?'':'disabled'} aria-label="Move up">↑</button><button class="sm b2" data-qd="${i}" aria-label="Delete question">✕</button></div>`).join(''):'<p class="muted">No questions yet. Tick some objectives, then tap "Add these questions".</p>'}</div></div></div>`;
 LabTeacher.bindSide();const keep=()=>{z.title=$('#qet').value.trim()};
 $('#qeb').onclick=()=>{if(confirm('Leave the quiz editor? Unsaved changes will be lost.')){QV='list';QEDIT=null;renderQuizzes()}};
 $('#qeg').onchange=e=>{keep();if(z.questions.length&&!confirm('Change the grade? The objectives list will change. Your questions stay.')){e.target.value=z.grade;return}z.grade=+e.target.value;qEditor()};
 $('#qegen').onclick=()=>{keep();const ch=[...document.querySelectorAll('.lqpick input:checked')].map(i=>i.value);if(!ch.length){toast('Tick at least one objective');return}ch.forEach(c=>{const n=+document.querySelector(`[data-n="${c}"]`).value;for(let i=0;i<n;i++)z.questions.push(L.slim(G.make(c)))});qEditor()};
 $('#qeown').onclick=()=>{keep();ownQ(q=>{z.questions.push(q);qEditor()})};
 document.querySelectorAll('[data-qn]').forEach(b=>b.onclick=()=>{keep();const i=+b.dataset.qn;z.questions[i]=L.slim(G.make(z.questions[i].code));qEditor()});
 document.querySelectorAll('[data-qd]').forEach(b=>b.onclick=()=>{keep();z.questions.splice(+b.dataset.qd,1);qEditor()});
 document.querySelectorAll('[data-qu]').forEach(b=>b.onclick=()=>{keep();const i=+b.dataset.qu;if(i){[z.questions[i-1],z.questions[i]]=[z.questions[i],z.questions[i-1]];qEditor()}});
 $('#qesv').onclick=async()=>{keep();if(!z.title){toast('Give the quiz a title');$('#qet').focus();return}if(!z.questions.length){toast('Add some questions first');return}
  const row={title:z.title,grade:z.grade,questions:z.questions};let r;if(z.id)r=await sb.from('mq_quizzes').update(row).eq('id',z.id).select();else{row.created_by=USER?USER.email:'';r=await sb.from('mq_quizzes').insert(row).select()}
  if(r.error){toast('Could not save the quiz. Has lq.sql been run in Supabase?');return}const s=r.data[0];z.id=s.id;QUIZZES=QUIZZES||[];const i=QUIZZES.findIndex(x=>x.id===s.id);if(i>=0)QUIZZES[i]=s;else QUIZZES.unshift(s);toast('Quiz saved ✓');QV='list';QEDIT=null;renderQuizzes()}}
function homeworkModal(z){const g=z.grade,cls=CLASSES.filter(c=>c.grade===g),kids=KIDS.filter(k=>k.grade===g).sort((a,b)=>(a.class_name+a.first_name).localeCompare(b.class_name+b.first_name)),pick=(z.student_ids||[]).length>0,who=pick?'pick':(z.class_name||(cls[0]?cls[0].name:'pick'));
 $('#modal').innerHTML=`<div class="modal"><div class="card" style="max-width:600px"><h2 style="color:var(--sea)">Set as homework</h2><p class="small muted">${E(z.title)} · ${GL(g)}</p>
 <label>For</label><select id="hw">${cls.map(c=>`<option value="${esc(c.name)}" ${who===c.name?'selected':''}>Class ${esc(c.name)}</option>`).join('')}<option value="pick" ${who==='pick'?'selected':''}>Choose children…</option></select>
 <div id="hwp" style="${who==='pick'?'':'display:none'}"><label>Children</label><div class="picklist">${kids.map(k=>`<label><input type="checkbox" value="${k.id}" ${(z.student_ids||[]).includes(k.id)?'checked':''}> ${esc(k.first_name)} <span class="muted small">${esc(k.class_name||'')}</span></label>`).join('')}</div></div>
 <label>Due date (optional)</label><input type="date" id="hd" value="${z.due||''}"><div class="msg bad" id="hm"></div>
 <div class="row" style="margin-top:12px">${z.homework&&z.open?'<button class="b2" id="hstop">Stop homework</button>':''}<div class="spacer"></div><button class="b2" id="hx">Cancel</button><button class="b1" id="hok">Set homework</button></div></div></div>`;
 $('#hw').onchange=e=>{$('#hwp').style.display=e.target.value==='pick'?'':'none'};$('#hx').onclick=()=>$('#modal').innerHTML='';
 const up=async row=>{const {data,error}=await sb.from('mq_quizzes').update(row).eq('id',z.id).select();if(error){toast('Could not save');return false}Object.assign(z,data[0]);$('#modal').innerHTML='';renderQuizzes();return true};
 const st=$('#hstop');if(st)st.onclick=async()=>{if(await up({open:false}))toast('Homework stopped')};
 $('#hok').onclick=async()=>{const p=$('#hw').value==='pick',ids=p?[...document.querySelectorAll('#hwp input:checked')].map(i=>i.value):[];if(p&&!ids.length){$('#hm').textContent='Choose at least one child.';$('#hm').classList.add('show');return}
  if(await up({homework:true,open:true,class_name:p?null:$('#hw').value,student_ids:ids,due:$('#hd').value||null}))toast('Homework set ✓')}}
async function results(){const z=QEDIT;$('#app').innerHTML=tabs([['list','My quizzes']],'','qv')+'<div class="card"><p class="muted">Loading results…</p></div>';LabTeacher.bindSide();
 const {data,error}=await sb.from('mq_quiz_results').select('*').eq('quiz_id',z.id).order('created_at',{ascending:false});const R=error?[]:(data||[]);const Q=z.questions||[];const nm=id=>{const k=KIDS.find(x=>x.id===id);return k?k.first_name+(k.class_name?' ('+k.class_name+')':''):'—'};
 const pc=i=>{const r=R.filter(x=>x.answers&&x.answers[i]);return r.length?Math.round(100*r.filter(x=>x.answers[i].ok).length/r.length):0};
 const byObj={};Q.forEach((q,i)=>{if(!q.code)return;(byObj[q.code]=byObj[q.code]||[]).push(pc(i))});
 $('#app').innerHTML=tabs([['list','My quizzes']],'','qv')+`<div class="card"><div class="row"><button class="b2 sm" id="rqb">← Quizzes</button><h2 style="color:var(--sea);font-size:22px;margin-left:8px">${E(z.title)}: results</h2></div>
 ${R.length?`<p class="small muted">${R.length} result${R.length>1?'s':''} · class average ${Math.round(R.reduce((a,b)=>a+(b.total?b.score/b.total:0),0)/R.length*100)}%</p>
 ${Object.keys(byObj).length?`<div class="lleg">${Object.entries(byObj).map(([c,v])=>{const a=Math.round(v.reduce((x,y)=>x+y,0)/v.length);return `<span class="${a>=90?'lsc3':a>=50?'lsc2':'lsc1'}" title="${E((G.BYCODE[c]||{}).text||'')}">${c}: ${a}% correct</span>`}).join('')}</div>`:''}
 <div class="lgrid"><table><thead><tr><th>Child</th><th>Mode</th>${Q.map((_,i)=>`<th>Q${i+1}</th>`).join('')}<th>Score</th></tr></thead><tbody>${R.map(r=>`<tr><td>${esc(nm(r.student_id))}</td><td>${esc(r.mode||'')}</td>${Q.map((_,i)=>{const a=(r.answers||[])[i];return `<td class="${a?a.ok?'lsc3':'lsc1':'lsc0'}" title="${a?esc(a.a):''}">${a?a.ok?'✓':'✗':'–'}</td>`}).join('')}<td><b>${r.score}/${r.total}</b></td></tr>`).join('')}
 <tr><td><b>% correct</b></td><td></td>${Q.map((_,i)=>`<td>${pc(i)}%</td>`).join('')}<td></td></tr></tbody></table></div>`:'<p class="muted">No results yet.</p>'}</div>`;
 LabTeacher.bindSide();$('#rqb').onclick=()=>{QV='list';QEDIT=null;renderQuizzes()}}
function printQuiz(z){const w=window.open('','_blank');if(!w){toast('Allow pop-ups to print');return}const Q=z.questions||[];
 w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${E(z.title)}</title><style>body{font-family:Nunito,Arial,sans-serif;margin:24px;color:#16323A}h1{font-family:Fredoka,Arial;margin:0}.top{display:flex;gap:30px;margin:10px 0 20px;font-weight:700}.q{break-inside:avoid;border-bottom:1px solid #ddd;padding:12px 0}.q b{font-size:17px}.q svg{max-width:340px!important;max-height:220px}.ans{margin-top:10px;border-bottom:1px dashed #999;width:220px;height:26px}.key{page-break-before:always}table.lgt{border-collapse:collapse}table.lgt td,table.lgt th{border:1px solid #999;padding:4px 10px}</style></head><body>
 <h1>${E(z.title)}</h1><div class="top"><span>Name: ______________________</span><span>Date: ____________</span><span>Score: ____ / ${Q.length}</span></div>
 ${Q.map((q,i)=>`<div class="q"><b>${i+1}. ${E(q.q)}</b>${q.v?`<div>${q.v}</div>`:''}${q.t==='choice'?`<div>${q.c.map(c=>`☐ ${E(c)}`).join('&nbsp;&nbsp;&nbsp; ')}</div>`:'<div class="ans"></div>'}</div>`).join('')}
 <div class="key"><h1>Answers</h1><ol>${Q.map(q=>`<li>${E(q.a)}${q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+E(q.unit):''}</li>`).join('')}</ol></div><script>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close()}
/* ---------- live quiz: teacher ---------- */
async function startLive(z){const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789';for(let t=0;t<5;t++){const code=Array.from({length:5},()=>A[Math.floor(Math.random()*A.length)]).join('');
  const {data,error}=await sb.from('mq_live').insert({quiz_id:z.id,code,state:{phase:'wait',i:-1},created_by:USER?USER.email:''}).select();if(!error){LIVE={row:data[0],quiz:z,players:[]};QV='live';return renderQuizzes()}if(!/duplicate|unique/i.test(error.message||'')){toast('Could not start the live quiz. Has lq.sql been run in Supabase?');return}}toast('Could not start. Try again.')}
async function setState(s){LIVE.row.state=s;await sb.from('mq_live').update({state:s}).eq('id',LIVE.row.id);liveT()}
async function liveT(){clearTimeout(LTIMER);const Lr=LIVE.row,z=LIVE.quiz,Q=z.questions||[],s=Lr.state;const {data}=await sb.from('mq_live_players').select('*').eq('live_id',Lr.id);LIVE.players=data||LIVE.players;const P=LIVE.players;
 if(QV!=='live')return;const ans=i=>P.filter(p=>p.answers&&p.answers[i]);let body='';
 if(s.phase==='wait')body=`<p style="font:700 20px Nunito;color:var(--muted)">Children: open Maths Quest, go to <b>Maths Lab › Join a live quiz</b> and type this code</p><div class="lq-code">${E(Lr.code)}</div><p style="font:800 18px Nunito;color:var(--sea)">${P.length} joined</p><div class="lq-names">${P.map(p=>`<span>${esc(p.name||'')}</span>`).join('')}</div><div style="margin-top:20px"><button class="b1" id="lvgo" ${Q.length?'':'disabled'}>Start the quiz</button></div>`;
 else if(s.phase==='q'||s.phase==='reveal'){const q=Q[s.i],a=ans(s.i),ok=a.filter(p=>p.answers[s.i].ok).length;
  body=`<div class="small muted" style="font-weight:800">Question ${s.i+1} of ${Q.length} · code ${E(Lr.code)}</div><div class="lab"><div class="lqt" style="font:600 clamp(26px,3.4vw,40px) Fredoka;margin:10px 0">${E(q.q)}</div>${q.v?`<div style="max-width:560px;margin:0 auto">${q.v}</div>`:''}${q.t==='choice'?`<div style="font:700 22px Nunito;margin:10px 0">${q.c.map(E).join(' · ')}</div>`:''}</div>
  <p style="font:800 20px Nunito;color:var(--sea)">${a.length} of ${P.length} answered</p>
  ${s.phase==='reveal'?`<div class="lq"><div style="font:600 30px Fredoka;color:#1F6B42">Answer: ${E(q.a)}</div><p style="font:800 18px Nunito">${a.length?Math.round(100*ok/a.length):0}% correct</p>${q.t==='choice'?`<div class="lq-bars">${q.c.map(c=>{const n=a.filter(p=>p.answers[s.i].a===c).length;return `<div><span>${n}</span><b class="${c===q.a?'ok':''}" style="height:${a.length?Math.max(4,110*n/a.length):4}px"></b><span>${E(c)}</span></div>`}).join('')}</div>`:''}</div>
   <button class="b1" id="lvnext">${s.i<Q.length-1?'Next question':'Finish'}</button>`:`<button class="b1" id="lvrev">Show answer</button>`}`}
 else{const sorted=P.slice().sort((a,b)=>(b.score||0)-(a.score||0));body=`<h2 style="font-size:32px;color:var(--sea)">Quiz finished</h2><p style="font:800 18px Nunito;color:var(--muted)">Class average: ${P.length?Math.round(100*P.reduce((x,p)=>x+(p.score||0),0)/(P.length*Q.length)):0}%</p><div class="lq-names" style="flex-direction:column;align-items:center">${sorted.slice(0,5).map((p,i)=>`<span style="font-size:20px">${['🥇','🥈','🥉','4.','5.'][i]} ${esc(p.name)}: ${p.score||0}/${Q.length}</span>`).join('')}</div><div style="margin-top:16px"><button class="b2" id="lvres">See full results</button></div>`}
 $('#app').innerHTML=tabs([['list','My quizzes']],'','qv')+`<div class="lqlive"><div class="row"><button class="b2 sm" id="lvx">← ${s.phase==='end'?'Quizzes':'Stop'}</button><h2 style="color:var(--sea);margin-left:8px">${E(z.title)}</h2></div>${body}</div>`;
 LabTeacher.bindSide();
 $('#lvx').onclick=async()=>{if(s.phase!=='end'&&!confirm('Stop the live quiz?'))return;if(s.phase!=='end')await sb.from('mq_live').update({state:{phase:'end',i:s.i}}).eq('id',Lr.id);clearTimeout(LTIMER);LIVE=null;QV='list';renderQuizzes()};
 const b=(id,f)=>{const x=$('#'+id);if(x)x.onclick=f};
 b('lvgo',()=>setState({phase:'q',i:0}));b('lvrev',()=>setState({phase:'reveal',i:s.i}));b('lvnext',()=>setState(s.i<Q.length-1?{phase:'q',i:s.i+1}:{phase:'end',i:s.i}));
 b('lvres',()=>{clearTimeout(LTIMER);QEDIT=z;LIVE=null;QV='results';renderQuizzes()});
 if(s.phase!=='end')LTIMER=setTimeout(()=>{if(QV==='live'&&LIVE&&window.SIDE==='quizzes')liveT()},2000)}
window.LQTeacher={renderLessons,renderQuizzes};
})();
