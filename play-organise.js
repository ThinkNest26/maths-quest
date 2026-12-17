/* Maths Quest (children): easier moving around.
   1. Maths Lab: "Tasks from your teacher" and "Carry on" come first, then the nine tiles in three groups.
   2. Quest World: buttons at the top to jump to Today, My quest map, Play and My collection.
   3. A "Back to top" button on long pages.
   Nothing here changes any content or saved data. Remove the <script src="play-organise.js"> line to switch it all off. */
(function(){
'use strict';
const st=document.createElement('style');
st.textContent=`
.po-h{font:800 15px Nunito,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#5B7177;margin:22px 0 10px}
.po-first{margin-bottom:6px}
.po-jump{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px}
.po-jump button{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:2px solid #CFE3F5;border-radius:999px;padding:8px 14px;font:800 15px Nunito,system-ui,sans-serif;color:#1B2445;min-height:44px;display:inline-flex;align-items:center;gap:6px}
.po-jump button:hover,.po-jump button:focus-visible{border-color:#2F9BE0;outline:none}
h2.sech{scroll-margin-top:16px}
.po-top{position:fixed;right:16px;bottom:16px;z-index:60;all:unset;position:fixed;right:16px;bottom:16px;cursor:pointer;background:#2F9BE0;color:#fff;border-radius:999px;padding:12px 18px;font:800 15px Nunito,system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.2);display:none;z-index:60}
.po-top.show{display:block}`;
document.head.appendChild(st);
const app=()=>document.getElementById('app');
const H=(t)=>{const d=document.createElement('div');d.className='po-h';d.textContent=t;return d};

/* ---------- 1. Maths Lab home ---------- */
const GROUPS=[['Practise',['lt1','lt7','lt8','lt9']],['From my teacher',['lt4','lt5','lt6']],['Tools',['lt2','lt3']]];
function labHome(){const a=app();if(!a)return;const tiles=a.querySelector('.lab-tiles');if(!tiles||tiles.dataset.po||!a.querySelector('#lt1'))return;
 tiles.dataset.po='1';
 /* tasks and carry on: move up, above the tiles */
 const first=document.createElement('div');first.className='po-first';
 [...a.querySelectorAll('.lab-sec')].forEach(sec=>{const t=sec.textContent.trim();if(!/Tasks from your teacher|Carry on/.test(t))return;
  const move=[sec];let n=sec.nextElementSibling;while(n&&!n.classList.contains('lab-sec')&&!n.classList.contains('lab-stats')){move.push(n);n=n.nextElementSibling}
  move.forEach(e=>first.appendChild(e))});
 if(first.children.length)tiles.before(first);
 /* tiles in three groups */
 if(GROUPS.some(g=>g[1].some(id=>!a.querySelector('#'+id))))return;
 const box=document.createElement('div');
 GROUPS.forEach(([name,ids])=>{box.appendChild(H(name));const g=document.createElement('div');g.className='lab-tiles';ids.forEach(id=>g.appendChild(a.querySelector('#'+id)));g.dataset.po='1';box.appendChild(g)});
 tiles.replaceWith(box)}

/* ---------- 2. Quest World jump buttons ---------- */
window.poJump=i=>{const h=app().querySelectorAll('h2.sech')[i];if(h)h.scrollIntoView({behavior:'smooth',block:'start'})};
function questWorld(){const a=app();if(!a||a.querySelector('.po-jump'))return;const hs=[...a.querySelectorAll('h2.sech')];if(hs.length<3)return;
 const j=document.createElement('nav');j.className='po-jump';j.setAttribute('aria-label','Jump to');
 j.innerHTML=hs.map((h,i)=>`<button type="button" onclick="poJump(${i})">${h.textContent.replace(/[&<>"]/g,'')}</button>`).join('');
 const before=a.querySelector('#checkBox')||hs[0];before.before(j)}

/* ---------- 3. back to top ---------- */
const top=document.createElement('button');top.type='button';top.className='po-top';top.textContent='↑ Back to top';
top.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});document.body.appendChild(top);
addEventListener('scroll',()=>top.classList.toggle('show',scrollY>900),{passive:true});

let busy=false,q=0;
function tidy(){if(busy)return;busy=true;try{[labHome,questWorld].forEach(f=>{try{f()}catch(e){console.warn('play-organise',e)}})}finally{busy=false}}
const mo=new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;tidy()})});
function boot(){const a=app();if(!a){setTimeout(boot,200);return}mo.observe(a,{childList:true,subtree:true});tidy()}
boot();
})();
