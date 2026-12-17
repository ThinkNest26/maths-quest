/* Maths Quest front page: easier moving around.
   1. On iPads and phones, a Menu button shows the section links (The worlds, How it works, Features, For schools, Plans)
      that are hidden on smaller screens today.
   2. A "Back to top" button on the long page.
   3. The long card grids show their first row, with a "Show all" button that opens the rest in place.
   4. A "For families" button in the hero that jumps to the plans.
   5. In the top bar, a divider and a small "Sign in" label before Parents, Teachers and Explorers.
   Nothing here changes any content. Remove the <script src="landing-organise.js"> line to switch it all off. */
(function(){
'use strict';
const st=document.createElement('style');
st.textContent=`
.po-menu{display:none}
@media(max-width:900px){
 .po-menu{display:inline-flex;align-items:center;gap:6px;background:#fff;border:2px solid #E7DDC4;color:#1B2445;border-radius:999px;padding:8px 14px;font:800 15px inherit;font-family:inherit;cursor:pointer;min-height:44px}
 .po-menu svg{width:18px;height:18px}
}
.po-drop{position:absolute;right:16px;top:100%;margin-top:8px;background:#fff;border:2px solid #E7DDC4;border-radius:18px;box-shadow:0 14px 34px rgba(0,0,0,.15);padding:8px;display:none;flex-direction:column;min-width:220px;z-index:100}
.po-drop.open{display:flex}
.po-drop a{display:block;padding:12px 14px;border-radius:12px;color:#1B2445;font-weight:800;text-decoration:none}
.po-drop a:hover,.po-drop a:focus-visible{background:#F4F9FD;outline:none}
.po-top{position:fixed;right:16px;bottom:16px;z-index:60;background:#2F9BE0;color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:800;font-family:inherit;font-size:15px;box-shadow:0 6px 18px rgba(0,0,0,.2);display:none;cursor:pointer}
.po-top.show{display:block}
.po-fold > .card.po-more{display:none}
.po-fold.po-open > .card.po-more{display:flex}
.po-foldbtn{display:flex;justify-content:center;margin:18px 0 0}
.po-foldbtn button{background:#fff;border:2px solid #C9E2F2;color:#0B6AA2;border-radius:999px;padding:10px 20px;font-weight:800;font-family:inherit;font-size:16px;cursor:pointer;min-height:44px}
.po-foldbtn button:hover,.po-foldbtn button:focus-visible{border-color:#2F9BE0;outline:none}
.po-signlab{display:none}
@media(min-width:901px){.po-signlab{display:inline-flex;align-items:center;gap:0;margin-left:6px;padding-left:16px;border-left:2px solid #E7DDC4;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#7A8796;align-self:center;height:28px}}`;
document.head.appendChild(st);

function menu(){const nav=document.querySelector('header .nav');if(!nav||nav.querySelector('.po-menu'))return;
 const links=[...nav.querySelectorAll('a.hide')];if(!links.length)return;
 const b=document.createElement('button');b.type='button';b.className='po-menu';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','poDrop');
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>Menu';
 const d=document.createElement('div');d.className='po-drop';d.id='poDrop';
 links.forEach(l=>{const a=document.createElement('a');a.href=l.getAttribute('href');a.textContent=l.textContent;a.onclick=()=>close();d.appendChild(a)});
 const close=()=>{d.classList.remove('open');b.setAttribute('aria-expanded','false')};
 b.onclick=e=>{e.stopPropagation();const o=!d.classList.contains('open');d.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));if(o)d.querySelector('a').focus()};
 document.addEventListener('click',e=>{if(!d.contains(e.target)&&e.target!==b)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();b.focus()}});
 const first=nav.querySelector('a.sign')||nav.firstChild;nav.insertBefore(b,first);
 const head=document.querySelector('header .wrap')||nav.parentElement;if(getComputedStyle(head).position==='static')head.style.position='relative';head.appendChild(d)}


function folds(){document.querySelectorAll('.cards.c3,.cards.c4').forEach(g=>{if(g.dataset.po)return;const cs=[...g.children].filter(c=>c.classList.contains('card'));
 const keep=g.classList.contains('c4')?4:3;if(cs.length<=keep+1)return;g.dataset.po='1';
 const disp=getComputedStyle(cs[0]).display;g.classList.add('po-fold');cs.slice(keep).forEach(c=>c.classList.add('po-more'));
 if(disp!=='flex'){const st2=document.createElement('style');st2.textContent='.po-fold.po-open > .card.po-more{display:'+disp+'}';document.head.appendChild(st2)}
 const w=document.createElement('div');w.className='po-foldbtn';const b=document.createElement('button');b.type='button';b.setAttribute('aria-expanded','false');
 const lab=()=>g.classList.contains('po-open')?'Show fewer ▴':`Show all ${cs.length} ▾`;b.textContent=lab();
 b.onclick=()=>{const o=!g.classList.contains('po-open');g.classList.toggle('po-open',o);b.setAttribute('aria-expanded',String(o));b.textContent=lab();if(!o)g.scrollIntoView({behavior:'smooth',block:'nearest'})};
 w.appendChild(b);g.after(w)})}
function families(){const c=document.querySelector('.hero .ctas');if(!c||c.querySelector('.po-fam')||!document.getElementById('plans'))return;
 const a=document.createElement('a');a.className='btn ghost po-fam';a.href='#plans';a.textContent='For families';c.appendChild(a)}
function signLabel(){const nav=document.querySelector('header .nav');if(!nav||nav.querySelector('.po-signlab'))return;const first=nav.querySelector('a.sign');if(!first)return;
 const l=document.createElement('span');l.className='po-signlab';l.textContent='Sign in';l.setAttribute('aria-hidden','true');nav.insertBefore(l,first)}

const top=document.createElement('button');top.type='button';top.className='po-top';top.textContent='↑ Back to top';
top.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
function boot(){menu();[folds,families,signLabel].forEach(f=>{try{f()}catch(e){console.warn('landing-organise',e)}});document.body.appendChild(top);addEventListener('scroll',()=>top.classList.toggle('show',scrollY>900),{passive:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
