/* Maths Quest (parents): easier to read.
   1. "On this page" buttons under the child's name.
   2. "Practise at home this week" and "This week" come straight after the attainment summary.
   3. A "Back to top" button.
   Nothing here changes any content. Print still prints the whole report.
   Remove the <script src="parent-organise.js"> line to switch it all off. */
(function(){
'use strict';
const st=document.createElement('style');
st.textContent=`
.po-onpage{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 16px}
.po-onpage span{font-weight:800;color:#5B7177;font-size:14px}
.po-onpage button{background:#fff;border:2px solid #E7DDC4;color:#1B2445;border-radius:999px;padding:7px 14px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer;min-height:40px;box-shadow:none}
.po-onpage button:hover,.po-onpage button:focus-visible{border-color:#2F9BE0;outline:none}
#app .card{scroll-margin-top:14px}
.po-top{position:fixed;right:16px;bottom:16px;z-index:60;background:#2F9BE0;color:#fff;border:0;border-radius:999px;padding:12px 18px;font:800 15px Nunito,system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.2);display:none;cursor:pointer}
.po-top.show{display:block}
@media print{.po-onpage,.po-top{display:none!important}}`;
document.head.appendChild(st);
const app=()=>document.getElementById('app');
const card=t=>[...app().querySelectorAll('.card')].find(c=>{const h=c.querySelector(':scope > h2');return h&&h.textContent.trim().replace(/^\W+/,'').startsWith(t)});
const block=c=>c&&c.parentElement&&c.parentElement.classList.contains('grid2')?c.parentElement:c;

function tidy(){const a=app();if(!a||a.querySelector('.po-onpage'))return;
 const hero=a.querySelector('.card'),att=card('Attainment and progress')||hero,home=card('Practise at home this week'),week=card('This week');if(!hero||!home||!hero.querySelector('h1'))return;
 /* move the two "act now" parts up */
 const weekBlock=block(week);
 if(weekBlock&&weekBlock!==att)att.after(weekBlock);
 att.after(home);
 /* on this page */
 const L=[['Progress','Attainment and progress'],['Practise at home','Practise at home this week'],['This week','This week'],['Areas of maths','Areas of maths'],['Next steps','Next steps'],['Lands','Progress through the lands'],['Tests and checks','Termly assessments']].filter(([,t])=>card(t));
 const nav=document.createElement('nav');nav.className='po-onpage';nav.setAttribute('aria-label','On this page');
 nav.innerHTML='<span>On this page:</span>'+L.map(([l,t],i)=>`<button type="button" data-po="${i}">${l}</button>`).join('');
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{const c=card(L[+b.dataset.po][1]);if(c)c.scrollIntoView({behavior:'smooth',block:'start'})});
 hero.after(nav)}

const top=document.createElement('button');top.type='button';top.className='po-top';top.textContent='↑ Back to top';
top.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});document.body.appendChild(top);
addEventListener('scroll',()=>top.classList.toggle('show',scrollY>900),{passive:true});

let q=0;const mo=new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{tidy()}catch(e){console.warn('parent-organise',e)}})});
function boot(){const a=app();if(!a){setTimeout(boot,200);return}mo.observe(a,{childList:true,subtree:true});tidy()}
boot();
})();
