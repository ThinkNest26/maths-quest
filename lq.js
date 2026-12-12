/* Lessons and Quizzes — shared parts (teachers and children) and the children's screens.
   Needs lab-gen.js, lab-board.js and lab.js. */
(function(){
'use strict';
const G=window.LabGen,U=window.LabUI,E=U.E;
let cssDone=false;
function css(){U.css();if(cssDone)return;cssDone=true;const st=document.createElement('style');st.textContent=`
.lq{--lq:#4B3A8C;--lql:#EEEAFB}
.lq-pres{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;align-items:start}
.lq-pres.open{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
@media(max-width:980px){.lq-pres.open{grid-template-columns:minmax(0,1fr)}}
.lq-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.lq-bar .ttl{font:600 20px Fredoka,sans-serif;color:var(--lab)}
.lq-bar .cnt{font:800 14px Nunito,sans-serif;color:var(--labmut)}
.lq-slide{background:#fff;border:2px solid var(--labline);border-radius:24px;padding:26px 30px;min-height:420px;position:relative}
.lq-full .lq-slide{min-height:calc(100vh - 140px)}
.lq-slide .step{display:inline-block;font:800 13px Nunito,sans-serif;background:var(--labl);color:var(--lab);border-radius:999px;padding:4px 12px;margin-bottom:10px}
.lq-slide h2{font:600 clamp(26px,3.4vw,40px)/1.15 Fredoka,Nunito,sans-serif;color:var(--labink);margin:0 0 14px}
.lq-slide .body{font:700 clamp(18px,2vw,24px)/1.5 Nunito,sans-serif;color:var(--labink)}
.lq-slide .body p{margin:0 0 10px}.lq-slide .body ul{margin:0 0 10px 0;padding-left:28px}
.lq-qs{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin-top:10px}
.lq-qc{border:2px solid var(--labline);border-radius:18px;padding:14px 16px;background:#FBFDFD}
.lq-qc .n{font:800 13px Nunito,sans-serif;color:var(--labmut)}
.lq-qc .q{font:600 clamp(18px,2vw,23px)/1.3 Fredoka,Nunito,sans-serif;margin:4px 0 8px}
.lq-qc .v{margin:6px 0;max-height:260px;overflow:hidden}
.lq-qc .v svg{max-height:240px}
.lq-qc .a{font:800 18px Nunito,sans-serif;color:#1F6B42;background:#E8F8EE;border-radius:12px;padding:6px 12px;display:inline-block}
.lq-qc .chs{font:700 15px Nunito,sans-serif;color:var(--labmut)}
.lq-we{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
.lq-notes{margin-top:14px;background:#FFF8E1;border-radius:14px;padding:10px 14px;font:700 15px Nunito,sans-serif;color:#6B5200}
.lq-slide.th{border:0;padding:0;overflow:hidden;box-shadow:0 6px 22px rgba(22,50,58,.10);background:#fff}
.lq-slide.th .thb{background:var(--tb);border-bottom:5px solid var(--tc);padding:18px 26px 14px 26px;display:flex;gap:16px;align-items:flex-end;position:relative}
.lq-slide.th .thb .tx{flex:1;min-width:0}
.lq-slide.th .step{background:var(--tc);color:#fff}
.lq-slide.th h2{color:var(--labink);margin:0}
.lq-slide.th .pal{display:flex;align-items:flex-end;gap:8px;flex:0 0 auto}
.lq-slide.th .pal img{width:84px;height:84px;object-fit:contain;margin-bottom:-14px}
.lq-slide.th .pal .bub{background:#fff;border:3px solid var(--tc);border-radius:18px 18px 18px 4px;padding:8px 12px;font:800 15px/1.3 Nunito,sans-serif;color:var(--labink);max-width:220px;margin-bottom:46px}
.lq-slide.th .inn{padding:20px 26px 24px}
.lq-slide.th .lq-qc{border-color:var(--tb);border-width:3px;background:#fff;box-shadow:0 3px 0 var(--tb)}
.lq-slide.th .lq-qc .n{color:var(--tc)}
.lq-crit{display:grid;gap:10px;margin:8px 0 6px}
.lq-crit div{display:flex;gap:12px;align-items:center;background:var(--tb);border-radius:16px;padding:12px 16px;font:800 clamp(17px,1.9vw,22px) Nunito,sans-serif}
.lq-crit div b{flex:0 0 34px;height:34px;border-radius:50%;background:var(--tc);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px}
.lq-wal{font:600 clamp(22px,2.6vw,30px)/1.3 Fredoka,Nunito,sans-serif;background:#fff;border:3px dashed var(--tc);border-radius:18px;padding:14px 18px;margin-bottom:12px}
.lq-wal small{display:block;font:800 14px Nunito,sans-serif;color:var(--tc);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}
.lq-kw{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center}
.lq-kw span{background:#fff;border:2px solid var(--tc);color:var(--tc);border-radius:999px;padding:5px 14px;font:800 15px Nunito,sans-serif}
.lq-kw em{font:800 14px Nunito,sans-serif;color:var(--labmut);font-style:normal;margin-right:4px}
.lq-mod{background:#FBFDFD;border:3px solid var(--tb);border-radius:20px;padding:16px}
.lq-mod .mt{font:600 clamp(20px,2.2vw,26px) Fredoka,Nunito,sans-serif;text-align:center;margin-bottom:8px;color:var(--tc)}
.lq-mod .fr{display:none}.lq-mod .fr.on{display:block}
.lq-mod .fr svg{max-height:380px}
.lq-mod .say{margin-top:12px;background:var(--tb);border-radius:16px;padding:12px 16px;font:800 clamp(17px,1.9vw,22px)/1.4 Nunito,sans-serif;display:flex;gap:10px;align-items:flex-start}
.lq-mod .say b{flex:0 0 auto;background:var(--tc);color:#fff;border-radius:10px;padding:2px 10px;font-size:15px;margin-top:2px}
.lq-mod .ctl{display:flex;gap:8px;align-items:center;justify-content:center;margin-top:12px;flex-wrap:wrap}
.lq-mod .dots{display:flex;gap:6px}.lq-mod .dots i{width:10px;height:10px;border-radius:50%;background:#D5E1E4}.lq-mod .dots i.on{background:var(--tc)}
.lq-diff{margin-top:8px}.lq-diff .dtabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.lq-diff .dtabs button{border:3px solid var(--bc);background:#fff;color:var(--bc);border-radius:14px;padding:6px 12px;font:800 15px Nunito,sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;line-height:1.2}.lq-diff .dtabs button small{font-size:12px;opacity:.85}.lq-diff .dtabs button em{font-style:normal;font-size:11px;background:#FFD23F;color:#5A3B00;border-radius:99px;padding:1px 7px;margin-top:2px}.lq-diff .dtabs button.on{background:var(--bc);color:#fff}.lq-diff .dpanel{display:none;border-left:6px solid var(--bc);padding-left:12px}.lq-diff .dpanel.on{display:block}.lq-diff .dhd{font:600 20px Fredoka,Nunito,sans-serif;color:var(--bc);margin-bottom:6px}
.lq-pyp{margin:0 0 14px}.lq-pyp small{display:block;font:800 12px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.06em;opacity:.8;margin-bottom:3px}.lq-pyp .iq{background:linear-gradient(135deg,#FFF6DB,#FDEBD3);border:3px solid #F0B43C;border-radius:18px;padding:12px 16px;font:600 clamp(20px,2.4vw,28px)/1.3 Fredoka,Nunito,sans-serif;color:#5A3B00;margin-bottom:10px}.lq-pyp .iq small{color:#9A6400}.lq-pyp .row2{display:flex;gap:10px;flex-wrap:wrap}.lq-pyp .cc{background:#EDE6FB;border-radius:16px;padding:10px 14px;min-width:160px}.lq-pyp .cc small{color:#6A3FB5}.lq-pyp .cc b{font:600 22px Fredoka,Nunito,sans-serif;color:#4B2A8C;display:block}.lq-pyp .cc span{font:700 14px Nunito,sans-serif;color:#4B2A8C}.lq-pyp .at{background:#E3F4F1;border-radius:16px;padding:10px 14px;flex:1;min-width:220px}.lq-pyp .at small{color:#1C6B5E}.lq-pyp .at span{display:inline-block;background:#fff;border:2px solid #9BD3C8;border-radius:999px;padding:3px 12px;margin:3px 6px 3px 0;font:700 14px Nunito,sans-serif;color:#1C4F47}
.lq-img{margin:12px 0;text-align:center}.lq-img img{max-width:100%;max-height:420px;border-radius:16px}
@media (max-width:700px){.lq-slide.th .pal .bub{display:none}.lq-slide.th .pal img{width:60px;height:60px}}
.lq-list .item{display:flex;gap:12px;align-items:center;background:#fff;border:2px solid var(--labline);border-radius:16px;padding:12px 14px;margin-bottom:8px;flex-wrap:wrap}
.lq-list .item .t{font:600 19px Fredoka,sans-serif;color:var(--lab)}
.lq-list .item .s{font:700 14px Nunito,sans-serif;color:var(--labmut)}
.lq-quiz .prog{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 12px}.lq-quiz .prog i{width:14px;height:14px;border-radius:50%;background:#E3EBEE;display:block}.lq-quiz .prog i.d{background:#14A9D6}.lq-quiz .prog i.c{background:#16323A;transform:scale(1.2)}
.lq-code{font:600 clamp(48px,9vw,96px) Fredoka,sans-serif;letter-spacing:8px;color:var(--lab);text-align:center}
.lq-names{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}.lq-names span{background:var(--labl);color:var(--lab);border-radius:999px;padding:6px 14px;font:800 16px Nunito,sans-serif}
.lq-res{width:100%;border-collapse:collapse;font:700 14px Nunito,sans-serif}.lq-res th,.lq-res td{border-bottom:1px solid #E6EEF0;padding:6px 8px;text-align:center}.lq-res td:first-child,.lq-res th:first-child{text-align:left}
.lq-lv{display:inline-block;margin-left:6px;font:800 11px Nunito,sans-serif;background:#EEEAFB;color:#4B3A8C;border-radius:999px;padding:2px 8px}
.lq-ok{color:#1F6B42}.lq-no{color:#B4381B}
.lq-bars{display:flex;gap:10px;align-items:flex-end;height:160px;margin:12px 0}.lq-bars div{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;font:800 14px Nunito,sans-serif}.lq-bars b{display:block;width:100%;border-radius:10px 10px 0 0;background:#9FCBD3}.lq-bars b.ok{background:#2DBE6C}
`;document.head.appendChild(st)}

/* ---------- thinking levels ---------- */
const TIERS=['support','core','challenge'],TIERN={support:'Support',core:'Core',challenge:'Challenge'};
const lvl=(q,fw)=>fw==='bloom'?q.bl:q.dok;
function lvName(fw,n,names){if(!n)return '';const L=(names&&names[fw])||G.LEVELS[fw];const nm=L[n-1]||G.LEVELS[fw][n-1]||'';return fw==='bloom'?nm:`DOK ${n} · ${nm}`}
function defTiers(q){const d=q.dok||1;return d<=1?['support','core']:d===2?['support','core','challenge']:d===3?['core','challenge']:['challenge']}
/* ---------- PYP: specified concepts, ATL skills, inquiry questions ---------- */
const CONCEPTS=[['Form','What is it like?'],['Function','How does it work?'],['Causation','Why is it like it is?'],['Change','How is it transforming?'],['Connection','How is it linked to other things?'],['Perspective','What are the points of view?'],['Responsibility','What is our responsibility?']];
const ATL=[['Thinking skills',['Critical thinking','Creative thinking','Transfer','Reflection']],['Research skills',['Information literacy','Media literacy','Ethical use of information']],['Communication skills',['Exchanging information','Literacy','ICT']],['Social skills',['Developing positive relationships','Social-emotional intelligence']],['Self-management skills',['Organisation','States of mind']]];
const SCON={N:'Form',NP:'Change',SSM:'Form',NPV:'Form',AS:'Connection',MD:'Connection',FO:'Causation',F:'Form',M:'Function',G:'Form',PD:'Change',S:'Perspective',RP:'Causation',A:'Change'};
const IQT={Form:['What does it look like when we {o}?','How can we show what it means to {o} in different ways?','What do we notice when we {o}?'],
 Function:['How does it work when we {o}?','How do we use this when we {o} in everyday life?','Which tools help us {o}?'],
 Causation:['Why does our method work when we {o}?','What happens if we make a mistake when we {o}?','Why is it useful to be able to {o}?'],
 Change:['What patterns do we notice when we {o}?','How do numbers change when we {o}?','What stays the same and what changes when we {o}?'],
 Connection:['How is learning to {o} connected to what we already know?','How are different methods connected when we {o}?','Where else do we need to {o}?'],
 Perspective:['Is there more than one way to {o}?','How might other people {o}?','Which way is best to {o}, and why?'],
 Responsibility:['How can we check our answer when we {o}?','Why is it important to be accurate when we {o}?','How can we help others learn to {o}?']};
function suggestIQ(code,concept,k){const ob=G.BYCODE[code]||{};const o=String(ob.text||'work this out').replace(/^[A-Z]/,c=>c.toLowerCase()).replace(/\s*\(.*?\)\s*/g,' ').replace(/[.;].*$/,'').trim();const T=IQT[concept]||IQT.Form;return T[((k||0)%T.length+T.length)%T.length].replace('{o}',o)}
function suggestPYP(code){const ob=G.BYCODE[code]||{};const c=SCON[ob.s]||'Form';return {concept:c,atl:[['Thinking skills','Critical thinking'],['Communication skills','Exchanging information']],iq:suggestIQ(code,c,0),k:0}}
function pypHTML(p){if(!p)return '';const cq=(CONCEPTS.find(x=>x[0]===p.concept)||[])[1];return `<div class="lq-pyp">${p.iq?`<div class="iq"><small>Our inquiry question</small>${E(p.iq)}</div>`:''}<div class="row2">${p.concept?`<div class="cc"><small>Concept</small><b>${E(p.concept)}</b>${cq?`<span>${E(cq)}</span>`:''}</div>`:''}${(p.atl||[]).length?`<div class="at"><small>ATL skills</small>${p.atl.map(a=>`<span><b>${E(a[0])}</b>${a[1]?' · '+E(a[1]):''}</span>`).join('')}</div>`:''}</div></div>`}
const DEFBANDS=[{n:'Beginning',f:0},{n:'Meeting',f:30},{n:'Good',f:45},{n:'Consolidation',f:60},{n:'Very good',f:70},{n:'Exceeding',f:80},{n:'Outstanding',f:90}];
function bandRanges(B){const b=(B&&B.length?B:DEFBANDS).slice().sort((x,y)=>x.f-y.f);return b.map((x,i)=>({n:x.n,f:i?x.f:0,t:i<b.length-1?b[i+1].f-1:100}))}
function bandLevels(i,n,fw){const L=fw==='bloom'?6:4,d=1+(n>1?i/(n-1):.5)*(L-1);return [-1,-.35,.35,1].map(o=>Math.max(1,Math.min(L,Math.round(d+o))))}
function qsUnique(code,fw,levels){const out=[];levels.forEach(l=>{let q=null;for(let k=0;k<8;k++){const lv=k<5?l:Math.max(1,l-1);const x=qsAt(code,fw,[lv])[0];if(!out.some(o=>o.q===x.q)){q=x;break}}if(q)out.push(q)});return out}
const bandColor=(i,n)=>`hsl(${Math.round(n>1?i*130/(n-1):130)},62%,${i===n-1?36:42}%)`;
function diffSlide(code,fw,bands,step,h){const R=bandRanges(bands);return {t:'diff',step,h,b:'Find your group. Answer your questions and show your working.',groups:R.map((r,i)=>({n:r.n,f:r.f,t:r.t,qs:qsUnique(code,fw,bandLevels(i,R.length,fw))}))}}
function bandIndex(groups,score){if(score==null)return Math.floor((groups.length-1)/2);const k=groups.findIndex(g=>score>=g.f&&score<=g.t);return k<0?0:k}
const LEVELSET={dok:{prac:[1,2,2,3],exit:[1,2,3],further:[3,4]},bloom:{prac:[2,3,3,4],exit:[3,4,5],further:[5,6]}};
function qsAt(code,fw,levels){return levels.map(l=>{let q=G.makeAt(code,fw,l);for(let k=0;k<3&&!q.v&&q.t!=='open';k++){const x=G.makeAt(code,fw,l);if(x.v){q=x;break}}return slim(q)})}
/* ---------- lesson structures ---------- */
const STRUCT={
 maths:{name:'Maths lesson',steps:['Learning intention','Warm-up','Teach','Practise together','Independent work','Exit ticket']},
 inquiry:{name:'Inquiry cycle',steps:['Learning intention','Tuning in','Finding out','Sorting out','Going further','Making connections','Taking action']}};
function qs(code,n){const a=[];for(let i=0;i<n;i++)a.push(slim(G.make(code)));return a}
function slim(q){if(window.LQVis&&LQVis.vq)q=LQVis.vq(q);const o={};['q','a','t','c','v','h','fmt','form','tol','unit','code','paper','dok','bl','kind','tiers'].forEach(k=>{if(q[k]!=null&&q[k]!=='')o[k]=q[k]});return o}
function nextCode(code){const o=G.BYCODE[code];const same=G.OBJ.filter(x=>x.y===o.y&&x.s===o.s);const i=same.indexOf(o);return (same[i+1]||same[i]||o).code}
function warmCodes(code){const o=G.BYCODE[code];const pool=G.OBJ.filter(x=>x.y===o.y&&/^(N|NP|NPV|AS|MD|FO)$/.test(x.s)&&x.code!==code);return pool.length?pool:[o]}
const pk=a=>a[Math.floor(Math.random()*a.length)];
function makeLesson(o){const fw=o.fw==='bloom'?'bloom':'dok',LS2=LEVELSET[fw];const code=o.code,ob=G.BYCODE[code],paper=!!ob.paper,yr=(G.YEARS.find(a=>a[0]===ob.y)||[])[1];const strand=G.SN[ob.s].toLowerCase();
 const li={t:'text',step:'Learning intention',h:o.title||ob.text,b:`We are learning to: ${lc(ob.text)}.\n\nSuccess criteria:\n- I can ${lc(ob.text)}\n- I can explain my method\n- I can check my answer`,notes:`${ob.code} · ${yr}`};
 const teach=()=>{if(window.LQVis){const m=window.LQVis.model(code);return {t:'board',step:'',h:'Let’s learn',b:'',m,paper,notes:'Go through the worked example one step at a time with “Next step”. Ask children to predict each step before you show it, then model another example on the board.'}}const q=slim(G.make(code));return {t:'board',step:'',h:'Let’s learn',b:`Worked example:\n${q.q}\nAnswer: ${q.a}${q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+q.unit:''}${q.h?'\nHow: '+q.h:''}`,v:q.v||'',paper,notes:'Model the method on the board. Think aloud and ask children to explain each step.'}};
 if(window.LQVis)li.kw=window.LQVis.keywords(code);
 if(o.pyp)li.pyp=suggestPYP(code);
 let s;
 if(o.structure==='inquiry'){const wq=slim(G.make(code));s=[li,
  {t:'qs',step:'Tuning in',h:'What do you notice? What do you wonder?',b:`What do we already know about ${strand}?\nLook at this problem. Talk to your partner.`,qs:[wq],noAns:1},
  Object.assign(teach(),{step:'Finding out',h:'Finding out'}),
  {t:'qs',step:'Sorting out',h:'Sorting out',b:'Work with a partner. Explain your method.',qs:qsAt(code,fw,LS2.prac)},
  o.bands?diffSlide(code,fw,o.bands,'Going further','Going further: in your group'):{t:'qs',step:'Going further',h:'Going further: challenge',b:'Try these challenge questions.',qs:qsAt(nextCode(code),fw,LS2.further)},
  {t:'text',step:'Making connections',h:'Making connections',b:`- Where do we use ${strand} in real life?\n- How does this connect to what we learnt before?\n- How does it connect to our unit of inquiry?`},
  {t:'task',step:'Taking action',h:'Taking action',b:`Practise ${ob.code} in the Maths Lab. Aim for a Lab score of 80.\n\nReflect: What can I do now? What will I practise next?`,code,qs:qsAt(code,fw,LS2.exit)}]}
 else{s=[li,
  {t:'qs',step:'Warm-up',h:'Warm-up',b:'Quick questions: write your answers.',qs:[0,1,2,3].map(()=>slim(G.make(pk(warmCodes(code)).code)))},
  Object.assign(teach(),{step:'Teach'}),
  {t:'qs',step:'Practise together',h:'Practise together',b:'Try these together. Show your working.',qs:qsAt(code,fw,LS2.prac)},
  o.bands?Object.assign(diffSlide(code,fw,o.bands,'Independent work','Independent work: in your group'),{code}):{t:'task',step:'Independent work',h:'Independent work',b:`Open the Maths Lab and practise ${ob.code}. Aim for a Lab score of 80.`,code},
  {t:'qs',step:'Exit ticket',h:'Exit ticket',b:'Answer these on your own.',qs:qsAt(code,fw,LS2.exit)}]}
 s.forEach(x=>{if(!x.step&&x.t!=='text')x.step=''});
 return {title:o.title||ob.text,grade:o.grade,structure:o.structure,objectives:[code],slides:s,opts:{fw,names:o.names||null,diff:!!o.bands}}}
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
function bodyHTML(b){const L=String(b||'').split('\n');let h='',ul=false;for(const l of L){if(/^- /.test(l)){if(!ul){h+='<ul>';ul=true}h+=`<li>${E(l.slice(2))}</li>`}else{if(ul){h+='</ul>';ul=false}if(l.trim())h+=`<p>${E(l)}</p>`}}if(ul)h+='</ul>';return h}
function qCard(q,i,o){o=o||{};if(window.LQVis&&LQVis.vq)q=LQVis.vq(q);const lv=o.fw?lvl(q,o.fw):0;return `<div class="lq-qc"><div class="n">Question ${i+1}${q.code?` · ${E(q.code)}`:''}${lv?` <span class="lq-lv">${E(lvName(o.fw,lv,o.names))}</span>`:''}</div><div class="q">${E(q.q)}</div>${q.v?`<div class="v">${q.v}</div>`:''}${q.t==='choice'&&q.c?`<div class="chs">${q.c.map(E).join(' · ')}</div>`:''}
 ${o.noAns?'':`<div style="margin-top:8px" data-ans="${i}">${o.showAll?`<span class="a">${q.t==='open'?'Example: ':''}${E(q.a)}${q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+E(q.unit):''}</span>`:`<button class="lbtn sm" data-rev="${i}">Show answer</button>`}</div>`}</div>`}
function modelHTML(m){const F=m.frames||[];return `<div class="lq-mod" data-mod="1">${m.title?`<div class="mt">${E(m.title)}</div>`:''}${F.map((f,k)=>`<div class="fr${k?'':' on'}" data-fr="${k}">${f.svg||''}<div class="say"><b>Step ${k+1}</b><span>${E(f.say||'')}</span></div></div>`).join('')}
 ${F.length>1?`<div class="ctl"><button class="lbtn sm" data-mstep="-1">← Back</button><div class="dots">${F.map((_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</div><button class="lbtn sm pri" data-mstep="1">Next step →</button><button class="lbtn sm" data-mstep="all">Show all</button></div>`:''}</div>`}
function critHTML(b){const L=String(b||'').split('\n');let wal='',crit=[],rest=[];L.forEach(l=>{const m=/^we are learning to:?\s*(.*)$/i.exec(l.trim());if(m)wal=m[1];else if(/^- /.test(l))crit.push(l.slice(2));else if(l.trim()&&!/^success criteria:?$/i.test(l.trim()))rest.push(l)});
 return `${wal?`<div class="lq-wal"><small>We are learning to</small>${E(wal)}</div>`:''}${rest.length?`<div class="body">${bodyHTML(rest.join('\n'))}</div>`:''}${crit.length?`<div class="small" style="font:800 14px Nunito;color:var(--tc);text-transform:uppercase;letter-spacing:.06em;margin-top:6px">Success criteria</div><div class="lq-crit">${crit.map((c,i)=>`<div><b>${i+1}</b>${E(c)}</div>`).join('')}</div>`:''}`}
function slideHTML(sl,o){o=o||{};const fw=o.fw,names=o.names;const th=window.LQVis?window.LQVis.theme(sl,o.idx):{c:'#1D5FD1',bg:'#E8F0FF',friend:'square',say:''};
 let h=`<div class="lq-slide th" style="--tc:${th.c};--tb:${th.bg}"><div class="thb"><div class="tx">${sl.step?`<span class="step">${E(sl.step)}</span>`:''}<h2>${E(sl.h||'')}</h2></div><div class="pal" aria-hidden="true">${th.say?`<div class="bub">${E(th.say)}</div>`:''}<img src="img/friend-${th.friend}.svg" alt=""></div></div><div class="inn">`;
 const isLI=/learning intention/i.test(sl.step||'');
 if(sl.t==='diff'){const G2=sl.groups||[],n=G2.length,me=typeof o.bandFor==='function'?o.bandFor(sl):-1,on=me>=0?me:0;
  h+=`${sl.b?`<div class="body">${bodyHTML(sl.b)}</div>`:''}<div class="lq-diff" data-diff="1"><div class="dtabs" role="tablist">${G2.map((g,k)=>`<button data-dband="${k}" class="${k===on?'on':''}" style="--bc:${bandColor(k,n)}" role="tab">${E(g.n)}<small>${g.f}–${g.t}%</small>${k===me?'<em>Your group</em>':''}</button>`).join('')}</div>${G2.map((g,k)=>`<div class="dpanel${k===on?' on':''}" data-dp="${k}" style="--bc:${bandColor(k,n)}"><div class="dhd">${E(g.n)} group</div><div class="lq-qs">${(g.qs||[]).map((q,j)=>qCard(q,j,{noAns:o.noAns,showAll:o.showAll,fw,names})).join('')}</div></div>`).join('')}</div>`;
  if(sl.code&&o.taskBtn)h+=`<div style="margin-top:12px"><button class="lbtn pri" data-task="${E(sl.code)}">Practise this in the Maths Lab</button></div>`}
 if(sl.pyp)h+=pypHTML(sl.pyp);
 if(sl.t==='text')h+=isLI?critHTML(sl.b)+(sl.kw&&sl.kw.length?`<div class="lq-kw"><em>Key words:</em>${sl.kw.map(k=>`<span>${E(k)}</span>`).join('')}</div>`:''):`<div class="body">${bodyHTML(sl.b)}</div>`;
 if(sl.img)h+=`<div class="lq-img"><img src="${E(sl.img)}" alt=""></div>`;
 if(sl.t==='board')h+=sl.m&&sl.m.frames?`${sl.b?`<div class="body">${bodyHTML(sl.b)}</div>`:''}${modelHTML(sl.m)}<p style="font:800 15px Nunito;color:#5B7177;margin-top:10px">Then open the ${sl.paper?'squared paper':'whiteboard'} and try one together.</p>`:`<div class="body">${bodyHTML(sl.b)}</div>${sl.v?`<div style="margin:10px 0">${sl.v}</div>`:''}<p style="font:800 15px Nunito;color:#5B7177">Open the ${sl.paper?'squared paper':'whiteboard'} to model it.</p>`;
 if(sl.t==='qs')h+=`<div class="body">${bodyHTML(sl.b)}</div><div class="lq-qs">${(sl.qs||[]).map((q,i)=>qCard(q,i,{noAns:sl.noAns,showAll:o.showAll,fw,names})).join('')}</div>`;
 if(sl.t==='task')h+=`<div class="body">${bodyHTML(sl.b)}</div>${o.taskBtn?o.taskBtn(sl):''}${sl.qs&&sl.qs.length?`<div class="lq-qs">${sl.qs.map((q,i)=>qCard(q,i,{showAll:o.showAll,fw,names})).join('')}</div>`:''}`;
 if(o.notes&&sl.notes)h+=`<div class="lq-notes">Teacher notes: ${E(sl.notes)}</div>`;
 return h+'</div></div>'}
/* step through a worked example */
if(!window.__lqBand){window.__lqBand=1;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dband]');if(!b)return;const d=b.closest('[data-diff]');if(!d)return;const k=b.dataset.dband;d.querySelectorAll('[data-dband]').forEach(x=>x.classList.toggle('on',x===b));d.querySelectorAll('[data-dp]').forEach(p=>p.classList.toggle('on',p.dataset.dp===k))})}
if(!window.__lqStep){window.__lqStep=1;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mstep]');if(!b)return;const m=b.closest('[data-mod]');if(!m)return;const F=[...m.querySelectorAll('[data-fr]')],D=[...m.querySelectorAll('.dots i')];let k=F.findIndex(f=>f.classList.contains('on'));const v=b.dataset.mstep;
 if(v==='all'){F.forEach(f=>f.classList.add('on'));D.forEach(d=>d.classList.add('on'));return}F.forEach(f=>f.classList.remove('on'));k=Math.max(0,Math.min(F.length-1,(k<0?0:k)+(+v)));F[k].classList.add('on');D.forEach((d,j)=>d.classList.toggle('on',j<=k))})}

/* ---------- show a lesson (teacher in class, or child at home) ---------- */
function present(el,o){css();const L=o.lesson;let i=0,open=false,mode=null,board=null;const keep={};
 function draw(){const sl=L.slides[i];el.innerHTML=`<div class="lab lq${o.full?' lq-full':''}" id="lqp"><div class="lq-bar"><button class="lbk" id="lqx">← ${E(o.backLabel||'Back')}</button><span class="ttl">${E(L.title)}</span><span class="cnt">${i+1} / ${L.slides.length}</span><span style="flex:1"></span>
  <button class="lbtn sm" id="lqw">${open?'Hide board':'Whiteboard'}</button>${o.teacher?`<button class="lbtn sm" id="lqf">Full screen</button>`:''}<button class="lbtn sm" id="lqprev" ${i?'':'disabled'} aria-label="Previous slide">←</button><button class="lbtn sm pri" id="lqnext" ${i<L.slides.length-1?'':'disabled'} aria-label="Next slide">→</button></div>
  <div class="lq-pres${open?' open':''}"><div>${slideHTML(sl,{idx:i,bandFor:o.bandFor,notes:o.teacher,taskBtn:o.taskBtn,fw:(L.opts||{}).fw,names:(L.opts||{}).names})}</div>${open?`<div class="lab-work"><div class="wh"><div class="tg"><button data-wm="board" class="${mode==='board'?'on':''}">Whiteboard</button> <button data-wm="paper" class="${mode==='paper'?'on':''}">Squared paper</button></div><span style="flex:1"></span><button class="lbtn sm" id="lqwx" aria-label="Close the board">✕</button></div><div class="wb" id="lqwb"></div></div>`:''}</div></div>`;
  el.querySelector('#lqx').onclick=()=>{save();o.onClose&&o.onClose()};
  el.querySelector('#lqprev').onclick=()=>{if(i>0){save();i--;draw()}};el.querySelector('#lqnext').onclick=()=>{if(i<L.slides.length-1){save();i++;draw()}};
  el.querySelector('#lqw').onclick=()=>{save();open=!open;if(open&&!mode)mode=sl.paper?'paper':'board';draw()};
  const f=el.querySelector('#lqf');if(f)f.onclick=()=>{const n=el.querySelector('#lqp');const d=document;if(d.fullscreenElement){d.exitFullscreen()}else if(n.requestFullscreen){n.requestFullscreen();n.style.background='#FFF9E6';n.style.padding='16px';n.style.overflow='auto'}};
  el.querySelectorAll('[data-rev]').forEach(b=>b.onclick=()=>{const dp=b.closest('[data-dp]');const q=dp?((sl.groups||[])[+dp.dataset.dp]||{qs:[]}).qs[+b.dataset.rev]:(sl.qs||[])[+b.dataset.rev];if(!q)return;b.parentNode.innerHTML=`<span class="a">${q.t==='open'?'Example: ':''}${E(q.a)}${q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+E(q.unit):''}</span>`});
  if(o.bindTask)o.bindTask(el,sl);
  if(open){el.querySelector('#lqwx').onclick=()=>{save();open=false;draw()};el.querySelectorAll('[data-wm]').forEach(b=>b.onclick=()=>{save();mode=b.dataset.wm;draw()});board=LabBoard.mount(el.querySelector('#lqwb'),{mode,grid:'big',compact:true,state:keep[i+mode]})}else board=null}
 function save(){if(board&&mode)keep[i+mode]=board.getState()}
 const kd=e=>{if(!document.body.contains(el)||!el.querySelector('#lqp')){window.removeEventListener('keydown',kd);return}if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;if(e.key==='ArrowRight'&&i<L.slides.length-1){save();i++;draw()}if(e.key==='ArrowLeft'&&i>0){save();i--;draw()}};window.addEventListener('keydown',kd);
 draw()}

function slimWork(x){return JSON.parse(JSON.stringify(x,(k,v)=>typeof v==='number'?Math.round(v*10)/10:v))}
/* ---------- take a quiz (one question at a time) ---------- */
function takeQuiz(el,o){css();const ALL=(o.quiz.questions||[]).map((window.LQVis&&LQVis.vq?LQVis.vq:(x=>x)));const tier=o.tier||null;
 const IDX=ALL.map((q,k)=>k).filter(k=>!tier||!o.quiz.tiered||(ALL[k].tiers||defTiers(ALL[k])).includes(tier));
 let p=0;const ans=ALL.map(()=>null);let open=window.innerWidth>=900,mode=null,board=null;const keep={};
 function draw(){if(p>=IDX.length)return finish();const i=IDX[p],q=ALL[i];if(open&&!mode)mode=q.paper?'paper':'board';el.innerHTML=`<div class="lab lq lq-quiz"><div class="lq-bar"><button class="lbk" id="lzx">← ${E(o.backLabel||'Quizzes')}</button><span class="ttl">${E(o.quiz.title)}</span><span class="cnt">Question ${p+1} of ${IDX.length}</span></div>
  <div class="prog">${IDX.map((_,k)=>`<i class="${k<p?'d':k===p?'c':''}"></i>`).join('')}</div>
  <div class="lab-prac${open?' open':''}"><div class="lab-q"><div class="lqt">${E(q.q)}</div>${q.v?`<div class="vis">${q.v}</div>`:''}
  ${q.t==='choice'?`<div class="chs">${q.c.map((c,k)=>`<button data-ch="${k}">${E(c)}</button>`).join('')}</div>`:q.t==='open'?`<form id="lzf" autocomplete="off"><textarea id="lza" rows="4" style="width:100%;font:700 18px Nunito,sans-serif;border:3px solid var(--labline);border-radius:16px;padding:10px 14px" aria-label="Your answer" placeholder="Write your answer. You can also use Work it out."></textarea><div class="lerr" id="lze"></div><button class="lbtn pri" type="submit" style="margin-top:8px">${p<IDX.length-1?'Next':'Finish'}</button></form>`:`<form class="lans" id="lzf" autocomplete="off"><input class="la" id="lza" inputmode="${q.t==='number'?'decimal':'text'}" aria-label="Your answer" placeholder="Answer">${q.unit?`<span class="unit">${E(q.unit)}</span>`:''}<button class="lbtn pri" type="submit">${p<IDX.length-1?'Next':'Finish'}</button></form><div class="lerr" id="lze"></div>`}
  <div class="row2">${o.say?`<button class="lbtn sm" id="lzs">${U.ICON.sound}Read to me</button>`:''}<button class="lbtn sm" id="lzw">${U.ICON.work}${open?'Hide working':'Work it out'}</button></div></div>
  ${open?`<div class="lab-work"><div class="wh"><div class="tg"><button data-wm="board" class="${mode==='board'?'on':''}">Whiteboard</button> <button data-wm="paper" class="${mode==='paper'?'on':''}">Squared paper</button></div><span style="flex:1"></span><button class="lbtn sm" id="lzwx">✕</button></div><div class="wb" id="lzwb"></div></div>`:''}</div></div>`;
  el.querySelector('#lzx').onclick=()=>{if(p===0||confirm('Leave this quiz? Your answers so far will not be saved.'))o.onBack&&o.onBack()};
  const go=v=>{save();const w=workOf(i);if(w&&o.onWork)try{o.onWork(i,w)}catch(e){}ans[i]=q.t==='open'?{a:String(v).slice(0,600),ok:null,open:1}:{a:String(v),ok:G.check(q,v)};if(w)ans[i].w=1;p++;draw()};
  el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>go(q.c[+b.dataset.ch]));
  const f=el.querySelector('#lzf');if(f){f.onsubmit=e=>{e.preventDefault();const v=el.querySelector('#lza').value;if(!v.trim()){el.querySelector('#lze').textContent='Write your answer first.';return}go(v)};el.querySelector('#lza').oninput=()=>{el.querySelector('#lze').textContent=''}}
  const s=el.querySelector('#lzs');if(s)s.onclick=()=>o.say(String(q.q).replace(/__/g,' blank ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus '));
  el.querySelector('#lzw').onclick=()=>{save();open=!open;if(open&&!mode)mode=q.paper?'paper':'board';draw()};
  if(open){el.querySelector('#lzwx').onclick=()=>{save();open=false;draw()};el.querySelectorAll('[data-wm]').forEach(b=>b.onclick=()=>{save();mode=b.dataset.wm;draw()});board=LabBoard.mount(el.querySelector('#lzwb'),{mode,grid:'big',compact:true,state:keep[i+mode],onChange:st=>{if(q.t!=='choice'&&q.t!=='open')LabBoard.autoFill(el.querySelector('#lza'),st)}})}else board=null}
 function save(){if(board&&mode)keep[IDX[p]+mode]=board.getState()}
 function workOf(i){const has=x=>x&&((x.items||[]).length||(x.objs||[]).length||Object.keys(x.shade||{}).length);const w={};['board','paper'].forEach(m=>{const x=keep[i+m];if(has(x))w[m]=slimWork(x)});return Object.keys(w).length?w:null}
 function finish(){const sc=ans.filter(a=>a&&a.ok===true).length;if(o.onDone)o.onDone(ans,sc,IDX.length);review(el,{quiz:o.quiz,answers:ans,score:sc,total:IDX.length,onBack:o.onBack,backLabel:o.backLabel})}
 draw()}
function review(el,o){css();const Q=(o.quiz.questions||[]).map((window.LQVis&&LQVis.vq?LQVis.vq:(x=>x))),A=o.answers||[];const shown=Q.map((q,k)=>k).filter(k=>A[k]!=null);const tot=o.total||shown.length||Q.length,pend=shown.filter(k=>A[k]&&A[k].ok==null).length;
 el.innerHTML=`<div class="lab lq"><div class="lq-bar"><button class="lbk" id="lrx">← ${E(o.backLabel||'Quizzes')}</button><span class="ttl">${E(o.quiz.title)}</span></div>
 <div class="lcard" style="text-align:center;margin-bottom:14px"><div style="font:600 44px Fredoka;color:var(--lab)">${o.score} / ${tot}</div><div style="font:700 17px Nunito;color:var(--labmut)">${pend?`Your teacher will mark ${pend} answer${pend>1?'s':''}. `:''}${o.score===tot?'Perfect score. Brilliant!':o.score>=tot*.7?'Great work!':'Good try. Look at the answers below, then practise in the Maths Lab.'}</div></div>
 <div class="lq-qs">${shown.map((k,n)=>{const q=Q[k],a=A[k]||{};const st=a.ok==null?'<span style="color:#8A6100">✎ your teacher will mark this</span>':a.ok?'<span class="lq-ok">✓ correct</span>':'<span class="lq-no">✗ not quite</span>';return `<div class="lq-qc"><div class="n">Question ${n+1} · ${st}</div><div class="q">${E(q.q)}</div>${q.v?`<div class="v">${q.v}</div>`:''}${a.ok===true?'':`<div style="font:700 15px Nunito;color:#5B7177">Your answer: ${E(a.a||'—')}</div>`}${a.ok==null?'':`<span class="a">${E(q.a)}</span>`}</div>`}).join('')}</div></div>`;
 el.querySelector('#lrx').onclick=()=>o.onBack&&o.onBack()}

/* ---------- live quiz: child ---------- */
function liveKid(el,o){css();let st=null,J=null,timer=null,myI=-1,last={},score=0,wOpen=window.innerWidth>=900,wMode='board';const A=[];
 async function join(code){const {data,error}=await o.api('mq_lq_live_join',{p_code:o.kid,p_join:code});if(error||!data||data.error){return data&&data.error==='ended'?'This quiz has finished.':'We could not find that quiz code. Check it with your teacher.'}J=Object.assign({code},data);poll();return null}
 function askCode(msg){el.innerHTML=`<div class="lab lq"><div class="lq-bar"><button class="lbk" id="llx">← Maths Lab</button></div><div class="lcard" style="max-width:520px;margin:20px auto;text-align:center"><h2 style="font-size:30px;color:var(--lab)">Join a live quiz</h2><p style="font:700 16px Nunito;color:var(--labmut)">Type the code on your teacher’s screen.</p><form id="ljf"><input class="la" id="ljc" style="text-transform:uppercase;letter-spacing:4px" maxlength="6" autocomplete="off" aria-label="Quiz code" placeholder="CODE"><div class="lerr" id="lje">${E(msg||'')}</div><button class="lbtn pri" style="margin-top:10px">Join</button></form></div></div>`;
  el.querySelector('#llx').onclick=()=>{stop();o.onBack&&o.onBack()};el.querySelector('#ljf').onsubmit=async e=>{e.preventDefault();const c=el.querySelector('#ljc').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<4){el.querySelector('#lje').textContent='Type the code first.';return}const m=await join(c);if(m)el.querySelector('#lje').textContent=m};setTimeout(()=>el.querySelector('#ljc').focus(),50)}
 function stop(){clearTimeout(timer);timer=null}
 async function poll(){stop();if(!document.body.contains(el)||(o.active&&!o.active()))return;const {data}=await o.api('mq_lq_live_state',{p_join:J.code});if(data&&data.state)st=data.state;show();timer=setTimeout(poll,1500)}
 function show(){if(!st)return;const Q=(J.questions||[]).map((window.LQVis&&LQVis.vq?LQVis.vq:(x=>x))),key=st.phase+':'+st.i;if(last.key===key&&st.phase!=='end')return;last.key=key;
  const head=`<div class="lq-bar"><button class="lbk" id="llx">← Leave</button><span class="ttl">${E(J.title||'Live quiz')}</span>${st.i>=0?`<span class="cnt">Question ${st.i+1} of ${Q.length}</span>`:''}</div>`;
  if(st.phase==='wait'){el.innerHTML=`<div class="lab lq">${head}<div class="lcard" style="text-align:center;padding:40px"><h2 style="font-size:30px;color:var(--lab)">You’re in!</h2><p style="font:700 18px Nunito;color:var(--labmut)">Waiting for your teacher to start…</p></div></div>`}
  else if(st.phase==='q'){const q=Q[st.i];if(!q)return;if(A[st.i]){el.innerHTML=`<div class="lab lq">${head}<div class="lcard" style="text-align:center;padding:40px"><h2 style="font-size:28px;color:var(--lab)">Answer sent</h2><p style="font:700 18px Nunito;color:var(--labmut)">Wait for the next question.</p></div></div>`}
   else{el.innerHTML=`<div class="lab lq">${head}<div class="lab-prac${wOpen?' open':''}"><div class="lab-q"><div class="lqt">${E(q.q)}</div>${q.v?`<div class="vis">${q.v}</div>`:''}${q.t==='choice'?`<div class="chs">${q.c.map((c,k)=>`<button data-ch="${k}">${E(c)}</button>`).join('')}</div>`:q.t==='open'?`<form id="llf" autocomplete="off"><textarea id="lla" rows="3" style="width:100%;font:700 18px Nunito;border:3px solid var(--labline);border-radius:16px;padding:10px" aria-label="Your answer"></textarea><button class="lbtn pri" style="margin-top:8px">Send</button></form><div class="lerr" id="lle"></div>`:`<form class="lans" id="llf" autocomplete="off"><input class="la" id="lla" inputmode="${q.t==='number'?'decimal':'text'}" aria-label="Your answer" placeholder="Answer"><button class="lbtn pri">Send</button></form><div class="lerr" id="lle"></div>`}<div class="row2"><button class="lbtn sm" id="llw">${U.ICON.work}${wOpen?'Hide working':'Work it out'}</button></div></div>${wOpen?`<div class="lab-work"><div class="wh"><div class="tg"><button data-lwm="board" class="${wMode==='board'?'on':''}">Whiteboard</button> <button data-lwm="paper" class="${wMode==='paper'?'on':''}">Squared paper</button></div></div><div class="wb" id="llwb"></div></div>`:''}</div></div>`;
    const lw=el.querySelector('#llw');if(lw)lw.onclick=()=>{wOpen=!wOpen;last.key='';show()};el.querySelectorAll('[data-lwm]').forEach(b=>b.onclick=()=>{wMode=b.dataset.lwm;last.key='';show()});
    if(wOpen&&window.LabBoard){const wb=el.querySelector('#llwb');if(wb)LabBoard.mount(wb,{mode:wMode,grid:'big',compact:true,onChange:stt=>{if(q.t!=='choice'&&q.t!=='open'){const i2=el.querySelector('#lla');if(i2)LabBoard.autoFill(i2,stt)}}})}
    const send=async v=>{const ok=q.t==='open'?null:G.check(q,v);A[st.i]={a:String(v),ok,open:q.t==='open'?1:undefined};if(ok)score++;last.key='';show();await o.api('mq_lq_live_answer',{p_code:o.kid,p_join:J.code,p_i:st.i,p_ans:String(v).slice(0,60),p_ok:!!ok})};
    el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>send(q.c[+b.dataset.ch]));const f=el.querySelector('#llf');if(f){f.onsubmit=e=>{e.preventDefault();const v=el.querySelector('#lla').value;if(!v.trim()){el.querySelector('#lle').textContent='Type your answer first.';return}send(v)};setTimeout(()=>{const i=el.querySelector('#lla');if(i)i.focus()},50)}}}
  else if(st.phase==='reveal'){const q=Q[st.i],a=A[st.i];el.innerHTML=`<div class="lab lq">${head}<div class="lcard" style="text-align:center;padding:30px">${q.t==='open'?`<h2 style="font-size:30px;color:var(--lab)">Your teacher will look at the answers</h2>`:`<h2 style="font-size:34px;color:${a&&a.ok?'#1F6B42':'#B4381B'}">${a?a.ok?'Correct!':'Not quite':'Time’s up'}</h2><p style="font:700 18px Nunito;color:var(--labmut)">The answer is <b>${E(q.a)}</b>.</p>`}<p style="font:800 16px Nunito;color:var(--lab)">Your score: ${score}</p></div></div>`}
  else if(st.phase==='end'){stop();const tot=Q.length;el.innerHTML=`<div class="lab lq">${head}<div class="lcard" style="text-align:center;padding:30px"><h2 style="font-size:34px;color:var(--lab)">Quiz finished</h2><div style="font:600 46px Fredoka;color:var(--lab)">${score} / ${tot}</div></div></div>`;
   if(!J.sent){J.sent=1;o.onEnd&&o.onEnd(J,A.map(x=>x||{a:'',ok:false}),score,tot)}}
  const lx=el.querySelector('#llx');if(lx)lx.onclick=()=>{stop();o.onBack&&o.onBack()}}
 askCode()}

window.LQ={CONCEPTS,ATL,suggestIQ,suggestPYP,qsUnique,DEFBANDS,bandRanges,bandLevels,bandColor,diffSlide,bandIndex,TIERS,TIERN,lvl,lvName,defTiers,LEVELSET,qsAt,css,STRUCT,makeLesson,slideHTML,present,takeQuiz,review,liveKid,qs,slim,nextCode};

/* =====================================================================
   Children (play.html): Lessons, Quizzes and live quizzes in the Maths Lab
   ===================================================================== */
const K={lessons:null,quizzes:null};
const kidSay=()=>typeof say==='function'?(t=>say(t)):null;
async function loadLessons(){const {data,error}=await rpc('mq_lq_lessons',{p_code:ME.code});K.lessons=(!error&&Array.isArray(data))?data:[];K.err=!!error}
async function loadQuizzes(){const {data,error}=await rpc('mq_lq_quizzes',{p_code:ME.code});K.quizzes=(!error&&Array.isArray(data))?data:[];K.err=!!error}
function head(t,back){return `<div class="lab-head"><button class="lbk" id="kb">← ${E(back||'Maths Lab')}</button></div><div class="lab-head" style="margin-top:-6px"><h1>${E(t)}</h1></div>`}
async function lessonsView(){css();$('#app').innerHTML=`<div class="lab lq">${head('Lessons')}<p class="muted">Loading…</p></div>`;$('#kb').onclick=()=>{V={s:'lab'};render()};await loadLessons();if(V.s!=='lablessons')return;
 $('#app').innerHTML=`<div class="lab lq">${head('Lessons')}<p style="font:700 16px Nunito;color:var(--labmut);margin-top:-6px">Lessons from your teacher. Open one to look back over it.</p><div class="lq-list">${K.lessons.length?K.lessons.map(l=>`<div class="item"><div style="flex:1;min-width:200px"><div class="t">${E(l.title)}</div><div class="s">${E((l.objectives||[]).join(', '))} · ${(l.slides||[]).length} slides</div></div><button class="lbtn sm pri" data-ol="${E(l.id)}">Open</button></div>`).join(''):'<p class="muted">No lessons yet. Your teacher will share lessons here.</p>'}</div></div>`;
 $('#kb').onclick=()=>{V={s:'lab'};render()};document.querySelectorAll('[data-ol]').forEach(b=>b.onclick=()=>{V={s:'lablesson',id:b.dataset.ol};render()})}
async function lessonView(){if(!K.lessons)await loadLessons();const l=(K.lessons||[]).find(x=>String(x.id)===String(V.id));if(!l){V={s:'lablessons'};return render()}present($('#app'),{lesson:l,backLabel:'Lessons',bandFor:sl=>{const c=sl.code||(l.objectives||[])[0];const r=window.LabStudent&&LabStudent.recOf?LabStudent.recOf(c):null;return bandIndex(sl.groups||[],r&&r.s!=null?r.s:null)},onClose:()=>{V={s:'lablessons'};render()},
 taskBtn:sl=>sl.code?`<button class="lbtn pri" data-kp="${E(sl.code)}">Practise ${E(sl.code)} in the Maths Lab</button>`:'',bindTask:(el)=>el.querySelectorAll('[data-kp]').forEach(b=>b.onclick=()=>{V={s:'labq',code:b.dataset.kp,from:'lab'};render()})})}
async function quizzesView(){css();$('#app').innerHTML=`<div class="lab lq">${head('Quizzes')}<p class="muted">Loading…</p></div>`;$('#kb').onclick=()=>{V={s:'lab'};render()};await loadQuizzes();if(V.s!=='labquizzes')return;
 $('#app').innerHTML=`<div class="lab lq">${head('Quizzes')}<div style="margin:-4px 0 14px"><button class="lbtn pri" id="kjl">Join a live quiz</button></div><div class="lq-list">${K.quizzes.length?K.quizzes.map(z=>{const r=z.result;return `<div class="item"><div style="flex:1;min-width:200px"><div class="t">${E(z.title)}</div><div class="s">${(z.questions||[]).length} questions${z.due?` · by ${E(new Date(z.due+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}))}`:''}</div></div>${r?`<span class="lst lexc">Done: ${r.score}/${r.total}</span><button class="lbtn sm" data-zr="${E(z.id)}">See answers</button>`:`<button class="lbtn sm pri" data-zt="${E(z.id)}">Start</button>`}</div>`}).join(''):(K.err?'<p class="muted">Quizzes could not load. Please try again in a moment.</p>':'<p class="muted">No quizzes to do right now.</p>')}</div></div>`;
 $('#kb').onclick=()=>{V={s:'lab'};render()};$('#kjl').onclick=()=>{V={s:'lablive'};render()};
 document.querySelectorAll('[data-zt]').forEach(b=>b.onclick=()=>{V={s:'labquiz',id:b.dataset.zt};render()});
 document.querySelectorAll('[data-zr]').forEach(b=>b.onclick=()=>{const z=K.quizzes.find(x=>String(x.id)===b.dataset.zr);review($('#app'),{quiz:z,answers:z.result.answers||[],score:z.result.score,total:z.result.total,onBack:()=>{V={s:'labquizzes'};render()}})})}
async function quizView(){if(!K.quizzes)await loadQuizzes();const z=(K.quizzes||[]).find(x=>String(x.id)===String(V.id));if(!z){V={s:'labquizzes'};return render()}
 takeQuiz($('#app'),{quiz:z,tier:kidTier(z),say:kidSay(),onWork:(qi,w)=>{rpc('mq_lq_save_work',{p_code:ME.code,p_quiz:z.id,p_q:qi,p_work:w})},onBack:()=>{V={s:'labquizzes'};render()},onDone:async(ans,sc,tot)=>{z.result={score:sc,total:tot,answers:ans};await rpc('mq_lq_submit',{p_code:ME.code,p_quiz:z.id,p_answers:ans,p_score:sc,p_total:tot,p_mode:'homework'});labFeed(z.questions,ans)}})}
function kidTier(z){if(!z.tiered)return null;if(z.tier&&TIERS.includes(z.tier))return z.tier;const codes=[...new Set((z.questions||[]).map(q=>q.code).filter(Boolean))];if(!codes.length||!window.LabStudent||!LabStudent.recOf)return 'core';const avg=codes.reduce((t,c)=>t+((LabStudent.recOf(c)||{}).s||0),0)/codes.length;return avg>=90?'challenge':avg>=50?'core':'support'}
function liveView(){liveKid($('#app'),{kid:ME.code,active:()=>V.s==='lablive',api:(f,a)=>rpc(f,a),onBack:()=>{V={s:'lab'};render()},onEnd:async(J,ans,sc,tot)=>{await rpc('mq_lq_submit',{p_code:ME.code,p_quiz:J.quiz_id,p_answers:ans,p_score:sc,p_total:tot,p_mode:'live'});labFeed(J.questions,ans)}})}
/* quiz answers also count towards the child's Maths Lab scores */
function labFeed(Q,A){try{if(!window.LabStudent||!LabStudent.feed)return;(Q||[]).forEach((q,i)=>{if(q.code&&A[i]&&A[i].ok!=null)LabStudent.feed(q.code,!!A[i].ok)})}catch(e){}}
window.LQKid={render(){if(V.s==='lablessons')return lessonsView();if(V.s==='lablesson')return lessonView();if(V.s==='labquizzes')return quizzesView();if(V.s==='labquiz')return quizView();if(V.s==='lablive')return liveView()},owns:s=>/^lab(lessons|lesson|quizzes|quiz|live)$/.test(s||'')};
})();
