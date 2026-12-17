/* Maths Lab — screens for children (play.html) and shared parts for teachers (teacher.html).
   Needs lab-board.js and lab-gen.js. */
(function(){
'use strict';
const G=window.LabGen;
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const STATUS=s=>s>=100?['Mastered','lmast']:s>=90?['Excellent','lexc']:s>=1?['Practising','lprac']:['Not started','lnone'];
let cssDone=false;
function css(){if(cssDone)return;cssDone=true;const st=document.createElement('style');st.textContent=`
.lab{--lab:#0478BA;--lab2:#0597E4;--labl:#E8F6FF;--labink:#1B2445;--labmut:#5B7177;--labline:#D6EAF5;color:var(--labink)}
.lab h1,.lab h2,.lab h3{font-family:Fredoka,Nunito,sans-serif;font-weight:600;margin:0}
.lab .lbk{all:unset;cursor:pointer;color:var(--lab);font:700 16px Nunito,sans-serif;padding:6px 2px;display:inline-flex;gap:6px;align-items:center}
.lab .lbk:focus-visible{outline:3px solid #45C1FD;border-radius:6px}
.lab .lcard{background:#fff;border:2px solid var(--labline);border-radius:22px;padding:20px}
.lab .lbtn{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;font:600 18px Fredoka,Nunito,sans-serif;padding:11px 20px;border-radius:14px;background:#fff;color:var(--lab);border:2px solid var(--labline);text-align:center}
.lab .lbtn:focus-visible{outline:3px solid #45C1FD;outline-offset:2px}
.lab .lbtn.pri{background:var(--lab);color:#fff;border-color:var(--lab)}
.lab .lbtn.pri:hover{background:#0B4C5A}
.lab .lbtn.sm{font-size:15px;padding:7px 12px;border-radius:10px}
.lab .lbtn svg{width:20px;height:20px}
.lab .lchip{display:inline-block;font:800 12px Nunito,sans-serif;background:var(--labl);color:var(--lab);border-radius:999px;padding:3px 10px;letter-spacing:.2px}
.lab .lmeter{height:10px;background:#E8EFF1;border-radius:99px;overflow:hidden}
.lab .lmeter i{display:block;height:100%;background:linear-gradient(90deg,#2DBE6C,#45C1FD);border-radius:99px;transition:width .4s}
.lab .lst{font:800 12px Nunito,sans-serif;border-radius:999px;padding:3px 10px;white-space:nowrap}
.lab .lmast{background:#FFF1C2;color:#7A5600}.lab .lexc{background:#DDF5E6;color:#1F6B42}.lab .lprac{background:#E8F6FF;color:#0478BA}.lab .lnone{background:#F1F4F5;color:#5B7177}
/* two sides */
.lab-sides{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;max-width:980px;margin:10px auto}
@media(max-width:720px){.lab-sides{grid-template-columns:1fr}}
.lab-side{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:stretch;text-align:left;border-radius:26px;overflow:hidden;background:#fff;border:3px solid var(--labline);transition:transform .15s,box-shadow .15s;min-height:330px}
.lab-side:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(4,120,186,.16)}
.lab-side:focus-visible{outline:4px solid #45C1FD;outline-offset:3px}
.lab-side .lpic{width:100%;flex:1;min-height:190px;background-size:cover;background-position:center;position:relative}
.lab-side .lqw{background:linear-gradient(0deg,#52AF79 0 10px,transparent 10px),linear-gradient(180deg,#45C1FD 0%,#B9E2F4 70%,#D6EFF8 100%);overflow:hidden}
.lab-side .lqwin{position:absolute;right:0;bottom:8px;height:100%;aspect-ratio:2600/1100}
.lab-side .lqwin img{position:absolute;left:0;top:0;width:100%;height:auto;display:block}
.lab-side .lqwin img.fr{height:auto}
.lab-side .txt{padding:16px 20px 20px}
.lab-side h2{font-size:30px}
.lab-side p{margin:4px 0 0;color:var(--labmut);font:700 16px Nunito,sans-serif}
.lab-side.qw{border-color:#FFBC04}.lab-side.qw h2{color:#E07800}
.lab-side.ml{border-color:#9ED8F5}.lab-side.ml h2{color:var(--lab)}
.lab-side .go{margin-top:12px;display:inline-flex;font:600 17px Fredoka,sans-serif;color:#fff;border-radius:12px;padding:8px 16px}
.lab-side.qw .go{background:#FF910C}.lab-side.ml .go{background:var(--lab)}
/* lab home */
.lab-head{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:4px 0 14px}
.lab-head h1{font-size:34px;color:var(--lab)}
.lab-head .sub{color:var(--labmut);font:700 16px Nunito,sans-serif}
.lab-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}
@media(max-width:760px){.lab-tiles{grid-template-columns:1fr}}
.lab-tile{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:2px solid var(--labline);border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:8px;transition:transform .12s,box-shadow .12s}
.lab-tile:hover{transform:translateY(-2px);box-shadow:0 10px 22px rgba(4,120,186,.12)}
.lab-tile:focus-visible{outline:3px solid #45C1FD;outline-offset:2px}
.lab-tile .ic{width:64px;height:64px;border-radius:18px;display:flex;align-items:center;justify-content:center;background:var(--labl)}
.lab-tile .ic svg{width:44px;height:44px}
.lab-tile h3{font-size:22px;color:var(--lab)}
.lab-tile p{margin:0;color:var(--labmut);font:700 15px Nunito,sans-serif}
.lab-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0}
.lab-stat{background:var(--labl);border-radius:16px;padding:12px 16px}
.lab-stat b{display:block;font:600 28px Fredoka,sans-serif;color:var(--lab)}
.lab-stat span{font:700 14px Nunito,sans-serif;color:var(--labmut)}
.lab-sec{font:600 22px Fredoka,sans-serif;color:var(--lab);margin:22px 0 10px}
.lab-tasks .ltask{display:flex;gap:12px;align-items:center;background:#FFFBEF;border:2px solid #FFE2A0;border-radius:16px;padding:12px 14px;margin-bottom:8px}
.lab-tasks .ltask.done{background:#F1FAF4;border-color:#BFE6CD}
/* objectives list */
.lab-years{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 16px}
.lab-years button{all:unset;cursor:pointer;font:700 15px Nunito,sans-serif;padding:7px 14px;border-radius:999px;border:2px solid var(--labline);background:#fff;color:var(--lab)}
.lab-years button.on{background:var(--lab);border-color:var(--lab);color:#fff}
.lab-strand{margin:18px 0 8px;font:600 20px Fredoka,sans-serif;color:var(--lab)}
.lab-obj{display:grid;grid-template-columns:minmax(0,1fr) 150px auto;gap:14px;align-items:center;background:#fff;border:2px solid var(--labline);border-radius:16px;padding:12px 14px;margin-bottom:8px}
.lab-obj .t{font:700 16px Nunito,sans-serif}
.lab-obj .c{font:800 12px Nunito,sans-serif;color:var(--labmut);margin-bottom:2px}
.lab-obj .m{display:flex;flex-direction:column;gap:4px}
.lab-obj .m small{font:800 12px Nunito,sans-serif;color:var(--labmut)}
.lab-obj .acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
@media(max-width:640px){.lab-obj{grid-template-columns:1fr}.lab-obj .acts{justify-content:flex-start}}
/* practice */
.lab-prac{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}
.lab-prac.open{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}
@media(max-width:980px){.lab-prac.open{grid-template-columns:minmax(0,1fr)}}
.lab-q{background:#fff;border:2px solid var(--labline);border-radius:24px;padding:20px 22px}
.lab-q .ltop{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:6px}
.lab-q .obj{font:700 15px Nunito,sans-serif;color:var(--labmut);margin:2px 0 12px}
.lab-q .lscore{display:flex;align-items:center;gap:10px;margin-left:auto;min-width:200px}
.lab-q .lscore .lmeter{flex:1}
.lab-q .lscore b{font:600 18px Fredoka,sans-serif;color:var(--lab);min-width:44px;text-align:right}
.lab-q .lqt{font:600 clamp(22px,3.2vw,30px)/1.3 Fredoka,Nunito,sans-serif;margin:10px 0 14px}
.lab-q .vis{margin:6px 0 16px;overflow-x:auto}
.lab-q .lans{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.lab-q input.la{font:800 26px Nunito,sans-serif;padding:10px 14px;border:3px solid var(--labline);border-radius:16px;width:min(320px,100%);color:var(--labink);text-align:center;background:#FBFDFD}
.lab-q input.la:focus{outline:none;border-color:#45C1FD}
.lab-q .unit{font:700 18px Nunito,sans-serif;color:var(--labmut)}
.lab-q .chs{display:flex;flex-wrap:wrap;gap:10px}
.lab-q .chs button{all:unset;box-sizing:border-box;cursor:pointer;min-width:110px;text-align:center;font:600 20px Fredoka,Nunito,sans-serif;padding:12px 18px;border-radius:14px;border:2px solid var(--labline);background:#fff;color:var(--labink)}
.lab-q .chs button:hover:not(:disabled){border-color:#45C1FD;background:#F3FAFC}
.lab-q .chs button.ok{background:#DDF5E6;border-color:#2DBE6C}
.lab-q .chs button.no{background:#FDE3DD;border-color:#FF910C}
.lab-q .chs button:disabled{cursor:default}
.lab-q .row2{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.lab-q .lfbk{margin-top:14px;border-radius:16px;padding:12px 16px;font:700 17px Nunito,sans-serif}
.lab-q .lfbk.ok{background:#E8F8EE;color:#1F6B42}
.lab-q .lfbk.no{background:#FFF0EB;color:#8C2E15}
.lab-q .lfbk b{font-family:Fredoka,sans-serif;font-size:20px;font-weight:600}
.lab-q .lhnt{margin-top:12px;background:#FFF8E1;border-radius:14px;padding:10px 14px;font:700 16px Nunito,sans-serif;color:#6B5200}
.lab-q .lerr{color:#E07800;font:700 14px Nunito,sans-serif;min-height:20px;margin-top:6px}
.lab-work{background:#fff;border:2px solid var(--labline);border-radius:24px;padding:10px;position:sticky;top:10px}
.lab-work .wh{display:flex;align-items:center;gap:6px;margin:2px 4px 8px}
.lab-work .wh .tg button{all:unset;cursor:pointer;font:700 14px Nunito,sans-serif;padding:6px 12px;border-radius:999px;border:2px solid var(--labline);color:var(--lab)}
.lab-work .wh .tg button.on{background:var(--lab);color:#fff;border-color:var(--lab)}
.lab-work .wb{height:min(70vh,620px)}
.lab-full .wb{height:calc(100vh - 190px);min-height:460px}
.lab table.lgt{border-collapse:collapse;margin:0 auto;font:700 16px Nunito,sans-serif}
.lab table.lgt th,.lab table.lgt td{border:2px solid var(--labline);padding:8px 16px;text-align:center}
.lab table.lgt th{background:var(--labl);color:var(--lab)}
.lab-cel{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(4,120,186,.35);z-index:80}
.lab-cel .cc{background:#fff;border-radius:26px;padding:28px 34px;text-align:center;max-width:420px;box-shadow:0 20px 50px rgba(0,0,0,.25)}
.lab-cel h2{font-size:32px;color:var(--lab)}
`;document.head.appendChild(st)}

/* ---------- pictures ---------- */
const ICON={
 clock:`<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true"><rect x="26" y="3" width="12" height="7" rx="2" fill="#1B2445"/><path d="M46 12l5 5" stroke="#1B2445" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="36" r="24" fill="#fff" stroke="#1B2445" stroke-width="3"/><path d="M32 36 L32 12 A24 24 0 0 1 53 46 Z" fill="#FFD9CF"/><path d="M32 36 L46 24" stroke="#D9472B" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="36" r="3.5" fill="#1B2445"/><path d="M4 26h9M2 34h10M4 42h9" stroke="#1D5FD1" stroke-width="3" stroke-linecap="round"/></svg>`,
 flu:`<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true"><circle cx="32" cy="34" r="24" fill="#FFF1C2" stroke="#1B2445" stroke-width="3"/><rect x="27" y="4" width="10" height="7" rx="2" fill="#1B2445"/><path d="M32 34 L32 18" stroke="#D9472B" stroke-width="4" stroke-linecap="round"/><path d="M32 34 L43 40" stroke="#1B2445" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="34" r="3" fill="#1B2445"/><text x="14" y="60" font-family="Fredoka,Arial" font-weight="700" font-size="12" fill="#1D5FD1">7×8</text></svg>`,
 test:`<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true"><rect x="12" y="6" width="40" height="52" rx="6" fill="#fff" stroke="#1B2445" stroke-width="3"/><rect x="22" y="2" width="20" height="9" rx="3" fill="#1D5FD1"/><path d="M19 24l4 4 7-8" stroke="#2F9E5B" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 24h13M19 38l4 4 7-8" stroke="#1B2445" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M33 38h13" stroke="#1B2445" stroke-width="3" stroke-linecap="round"/><text x="19" y="54" font-family="Fredoka,Arial" font-weight="700" font-size="9" fill="#D9472B">24/30</text></svg>`,
 lab:`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="8" width="44" height="48" rx="4" fill="#fff" stroke="#0478BA" stroke-width="2.5"/><path d="M6 20h44M6 32h44M6 44h44M18 8v48M30 8v48M42 8v48" stroke="#9ED8F5" stroke-width="1.5"/><path d="M14 44 L26 18 L40 40Z" fill="rgba(255,145,12,.25)" stroke="#FF910C" stroke-width="2.5" stroke-linejoin="round"/><rect x="36" y="30" width="24" height="9" rx="2" transform="rotate(-35 48 34)" fill="#FFBC04" stroke="#9A6B00" stroke-width="1.5"/></svg>`,
 obj:`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#fff" stroke="#0478BA" stroke-width="3"/><circle cx="24" cy="24" r="12" fill="#E8F6FF" stroke="#0478BA" stroke-width="3"/><circle cx="24" cy="24" r="5" fill="#FF910C"/><path d="M24 24L40 8M34 8h6v6" stroke="#1B2445" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
 board:`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="7" width="38" height="26" rx="3" fill="#fff" stroke="#0478BA" stroke-width="3"/><path d="M12 25c4-8 7 2 10-4s6 2 9-6" stroke="#FF910C" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M16 33l-4 9M32 33l4 9M24 33v6" stroke="#0478BA" stroke-width="3" stroke-linecap="round"/></svg>`,
 paper:`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="5" width="34" height="38" rx="3" fill="#fff" stroke="#0478BA" stroke-width="3"/><path d="M7 14h34M7 23h34M7 32h34M16 5v38M25 5v38M34 5v38" stroke="#9ED8F5" stroke-width="1.6"/><path d="M12 36L20 16l12 18z" fill="none" stroke="#1D5FD1" stroke-width="2.6" stroke-linejoin="round"/></svg>`,
 work:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1 10-10-3-3L5 16l-1 4z"/><path d="M13 6l3 3"/></svg>`,
 sound:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/></svg>`
};
const LABPIC=`<svg viewBox="0 0 480 220" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><rect width="480" height="220" fill="#EAF5F7"/><g stroke="#C5DFE5" stroke-width="1">${Array.from({length:25},(_,i)=>`<path d="M${i*20} 0V220"/>`).join('')}${Array.from({length:12},(_,i)=>`<path d="M0 ${i*20}H480"/>`).join('')}</g>
<path d="M60 170 L140 50 L220 170Z" fill="rgba(255,145,12,.18)" stroke="#FF910C" stroke-width="4" stroke-linejoin="round"/><circle cx="60" cy="170" r="5" fill="#FF910C"/><circle cx="140" cy="50" r="5" fill="#FF910C"/><circle cx="220" cy="170" r="5" fill="#FF910C"/>
<g transform="translate(250 98)"><path d="M0 70 A90 90 0 0 1 180 70Z" fill="rgba(190,226,250,.85)" stroke="#3B7EA8" stroke-width="2"/>${Array.from({length:19},(_,i)=>{const a=Math.PI*i/18;return `<path d="M${90+Math.cos(a)*90} ${70-Math.sin(a)*90}L${90+Math.cos(a)*76} ${70-Math.sin(a)*76}" stroke="#123" stroke-width="1.5"/>`}).join('')}</g>
<g transform="rotate(-12 330 60)"><rect x="250" y="40" width="200" height="34" rx="4" fill="#FFE27A" stroke="#B89B2A" stroke-width="2"/>${Array.from({length:21},(_,i)=>`<path d="M${258+i*9.2} 40v${i%5?8:14}" stroke="#1B2445" stroke-width="1.4"/>`).join('')}</g>
<text x="340" y="204" text-anchor="middle" font-family="Fredoka,Arial" font-weight="600" font-size="26" fill="#0478BA">7 × 8 = 56</text></svg>`;

/* ---------- the two sides ---------- */
function sidesHTML(o){o=o||{};css();return `<div class="lab"><div class="lab-sides">
 <button class="lab-side qw" id="goQuest" aria-label="Quest World: games and adventures"><div class="lpic lqw"><div class="lqwin"><img src="img/hero-wide.webp" alt=""><img class="fr" src="img/friend-square.svg" alt="" style="left:53.077%;top:69.636%;width:10.577%"><img class="fr" src="img/friend-circle.svg" alt="" style="left:61.538%;top:66.091%;width:10.923%"><img class="fr" src="img/friend-triangle.svg" alt="" style="left:69.231%;top:62.636%;width:12.154%"></div></div><div class="txt"><h2>Quest World</h2><p>${E(o.qwText||'Quests, adventures, times tables and the explorer shop.')}</p><span class="go">Play</span></div></button>
 <button class="lab-side ml" id="goLab" aria-label="Maths Lab: practise, whiteboard and maths paper"><div class="lpic">${LABPIC}</div><div class="txt"><h2>Maths Lab</h2><p>${E(o.mlText||'Practise every objective, work it out on the whiteboard or squared paper.')}</p><span class="go">Open the lab</span></div></button>
 ${o.kids?`<button class="lab-side ml" id="goLes" aria-label="Lessons: look back at your lessons"><div class="lpic" style="position:relative;overflow:hidden"><div style="position:absolute;inset:0">${LESPIC}</div></div><div class="txt"><h2>Lessons</h2><p>Look back at the lessons from class, step by step.</p><span class="go">My lessons</span></div></button>
 <button class="lab-side qw" id="goQuiz" aria-label="Quizzes"><div class="lpic" style="position:relative;overflow:hidden"><div style="position:absolute;inset:0">${QUIZPIC}</div></div><div class="txt"><h2>Quizzes <span id="qzBadge" style="display:none;background:#D9472B;color:#fff;border-radius:999px;font:800 15px Nunito,sans-serif;padding:3px 11px;vertical-align:middle;margin-left:6px"></span></h2><p>Quizzes and homework from your teacher, and live quizzes in class.</p><span class="go">My quizzes</span></div></button>`:''}
</div></div>`}
const LESPIC=`<svg viewBox="0 0 480 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="480" height="200" fill="#EAF3FF"/><rect x="0" y="168" width="480" height="32" fill="#D9C7A8"/><rect x="80" y="22" width="270" height="140" rx="10" fill="#21524A" stroke="#8B5E34" stroke-width="8"/><g font-family="Fredoka,Arial" font-weight="700" fill="#fff"><text x="225" y="56" font-size="17" text-anchor="middle" fill="#FFD23F">Th  H  T  O</text><text x="250" y="84" font-size="24" text-anchor="end" letter-spacing="9">4 3 2 7</text><text x="250" y="112" font-size="24" text-anchor="end" letter-spacing="9">1 5 6 4</text><text x="90" y="112" font-size="24">+</text><text x="250" y="148" font-size="24" text-anchor="end" letter-spacing="9" fill="#9FE3B4">5 8 9 1</text></g><line x1="130" y1="120" x2="262" y2="120" stroke="#fff" stroke-width="3"/><text x="226" y="132" font-family="Fredoka,Arial" font-weight="700" font-size="13" fill="#FF8A73">1</text><rect x="196" y="160" width="60" height="8" rx="3" fill="#8B5E34"/><image href="img/friend-triangle.svg" x="358" y="70" width="100" height="100"/><path d="M362 92 L340 70" stroke="#1B2445" stroke-width="4" stroke-linecap="round"/><image href="img/friend-circle.svg" x="10" y="100" width="70" height="70"/></svg>`;
const QUIZPIC=`<svg viewBox="0 0 480 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="480" height="200" fill="#FFF6DB"/><circle cx="420" cy="40" r="60" fill="#FFE9A8"/><rect x="60" y="24" width="250" height="150" rx="16" fill="#fff" stroke="#1B2445" stroke-width="4"/><text x="80" y="60" font-family="Fredoka,Arial" font-weight="700" font-size="20" fill="#1B2445">What is 6 × 7?</text><g font-family="Fredoka,Arial" font-weight="700" font-size="18"><rect x="80" y="76" width="100" height="36" rx="10" fill="#E8F0FF" stroke="#1D5FD1" stroke-width="3"/><text x="130" y="100" text-anchor="middle" fill="#1D5FD1">A  36</text><rect x="192" y="76" width="100" height="36" rx="10" fill="#2F9E5B"/><text x="242" y="100" text-anchor="middle" fill="#fff">B  42 ✓</text><rect x="80" y="122" width="100" height="36" rx="10" fill="#FDE3DF" stroke="#D9472B" stroke-width="3"/><text x="130" y="146" text-anchor="middle" fill="#D9472B">C  48</text><rect x="192" y="122" width="100" height="36" rx="10" fill="#F3ECFF" stroke="#8A4FD1" stroke-width="3"/><text x="242" y="146" text-anchor="middle" fill="#8A4FD1">D  13</text></g><g transform="translate(340 70)"><circle cx="34" cy="34" r="30" fill="#fff" stroke="#1B2445" stroke-width="4"/><path d="M34 34 L34 14 M34 34 L48 42" stroke="#D9472B" stroke-width="4" stroke-linecap="round"/><rect x="28" y="-2" width="12" height="7" rx="2" fill="#1B2445"/></g><g transform="translate(400 100)"><path d="M10 0h40v18a20 20 0 0 1-40 0z" fill="#FFD23F" stroke="#B58A00" stroke-width="3"/><path d="M10 6H0a10 10 0 0 0 12 14M50 6h10a10 10 0 0 1-12 14" fill="none" stroke="#B58A00" stroke-width="3"/><rect x="24" y="38" width="12" height="12" fill="#B58A00"/><rect x="14" y="50" width="32" height="8" rx="2" fill="#8B5E34"/></g><image href="img/friend-square.svg" x="330" y="128" width="70" height="70"/></svg>`;

/* ---------- objective list ---------- */
function yearsBar(cur,yrs){return `<div class="lab-years" role="tablist">${(yrs||G.YEARS).map(([y,l])=>`<button data-yr="${y}" class="${y===cur?'on':''}" role="tab" aria-selected="${y===cur}">${l}</button>`).join('')}</div>`}
function objList(year,rec,o){o=o||{};const list=G.OBJ.filter(x=>x.y===year);let h='',last='';
 for(const x of list){if(x.s!==last){last=x.s;h+=`<h3 class="lab-strand">${E(G.SN[x.s])}</h3>`}const R=(rec||{})[x.code]||{},s=R.s||0,[sl,sc]=STATUS(s);
  h+=`<div class="lab-obj"><div><div class="c">${x.code}</div><div class="t">${E(x.text)}</div>${o.extra?o.extra(x):''}</div>
  <div class="m">${o.noScore?'':`<div class="lmeter" aria-label="Lab score ${s} out of 100"><i style="width:${s}%"></i></div><small><span class="lst ${sc}">${sl}</span>${R.n?` · ${R.n} answered`:''}</small>`}</div>
  <div class="acts">${o.buttons?o.buttons(x):`<button class="lbtn sm pri" data-prac="${x.code}">${s?'Carry on':'Practise'}</button>`}</div></div>`}
 return h}
function yearStats(year,rec){const list=G.OBJ.filter(x=>x.y===year);let m=0,w=0,n=0;for(const x of list){const R=(rec||{})[x.code];if(!R)continue;n+=R.n||0;if((R.s||0)>=100)m++;else if(R.s>0)w++}return {total:list.length,mastered:m,working:w,answered:n}}

/* ---------- practice ---------- */
/* LabUI.practice(el,{code,rec,onAnswer(ok,q,newScore),onBack,say,praise,readAloud}) */
function practice(el,o){css();const obj=G.BYCODE[o.code];let rec=Object.assign({s:0,n:0,c:0},o.rec||{});let q=null,done=false,board=null,mode=null,work={},open=false,hintOn=false;const y=obj.y;
 const yIdx=G.YEARS.findIndex(a=>a[0]===y);
 function next(){q=G.make(o.code);done=false;work={};hintOn=false;draw();if(o.readAloud&&o.say)setTimeout(()=>o.say(plain(q.q)),300)}
 function plain(t){return String(t).replace(/__/g,' blank ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ')}
 function draw(){el.innerHTML=`<div class="lab"><div class="lab-prac${open?' open':''}"><div class="lab-q" aria-live="polite">
  <div class="ltop"><button class="lbk" id="lqb">← ${E(o.backLabel||'Objectives')}</button><span class="lchip">${obj.code}</span>
   <div class="lscore" title="Lab score: answer correctly to fill it up to 100"><span class="lchip" style="background:#fff">Lab score</span><div class="lmeter"><i style="width:${rec.s}%"></i></div><b>${rec.s}</b></div></div>
  <div class="obj">${E(obj.text)}</div>
  <div class="lqt">${E(q.q)}</div>${q.v?`<div class="vis">${q.v}</div>`:''}
  ${q.t==='choice'?`<div class="chs">${q.c.map((c,i)=>`<button data-ch="${i}">${E(c)}</button>`).join('')}</div>`:`<form class="lans" id="laf" autocomplete="off"><input class="la" id="la" inputmode="${q.t==='number'?'decimal':'text'}" aria-label="Your answer" placeholder="Answer">${q.unit?`<span class="unit">${E(q.unit)}</span>`:''}<button class="lbtn pri" type="submit">Check</button></form><div class="lerr" id="lae"></div>`}
  <div id="lafb"></div>
  <div class="row2">${o.noWork?'':`<button class="lbtn" id="lwk">${ICON.work}${open?'Hide working':'Work it out'}</button>`}${q.h?`<button class="lbtn sm" id="lhint">Hint</button>`:''}${window.LabVideo&&window.LQVis&&!o.noVideo?`<button class="lbtn sm lvbtn" id="lvid" aria-label="Watch a worked example">▶ Watch how</button>`:''}${o.say?`<button class="lbtn sm" id="lsay" aria-label="Read the question to me">${ICON.sound}Read to me</button>`:''}</div>
  <div id="lhb">${hintOn&&q.h?`<div class="lhnt">${E(q.h)}</div>`:''}</div>
  </div>${open?`<div class="lab-work"><div class="wh"><div class="tg"><button data-wm="board" class="${mode==='board'?'on':''}">Whiteboard</button> <button data-wm="paper" class="${mode==='paper'?'on':''}">Squared paper</button></div><span style="flex:1"></span><button class="lbtn sm" id="lwx" aria-label="Close the working">✕</button></div><div class="wb" id="lwb"></div></div>`:''}</div></div>`;
  el.querySelector('#lqb').onclick=()=>{keepWork();o.onBack&&o.onBack()};
  const f=el.querySelector('#laf');if(f){f.onsubmit=e=>{e.preventDefault();if(done){next();return}const v=el.querySelector('#la').value;if(!v.trim()){el.querySelector('#lae').textContent='Type your answer first.';return}answer(v)};const i=el.querySelector('#la');i.oninput=()=>{el.querySelector('#lae').textContent=''};if(!open&&matchMedia('(pointer:fine)').matches)setTimeout(()=>i.focus(),50)}
  el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{if(done)return;answer(q.c[+b.dataset.ch],b)});
  const wk=el.querySelector('#lwk');if(wk)wk.onclick=()=>{keepWork();open=!open;if(open&&!mode)mode=q.paper||obj.paper?'paper':'board';draw()};
  const hb=el.querySelector('#lhint');if(hb)hb.onclick=()=>{hintOn=!hintOn;el.querySelector('#lhb').innerHTML=hintOn?`<div class="lhnt">${E(q.h)}</div>`:''};
  const sb=el.querySelector('#lsay');if(sb)sb.onclick=()=>o.say(plain(q.q));
  const vb=el.querySelector('#lvid');if(vb)vb.onclick=()=>{keepWork();window.LabVideo.open(obj.code,{say:o.say,q})};
  if(open){el.querySelector('#lwx').onclick=()=>{keepWork();open=false;draw()};el.querySelectorAll('[data-wm]').forEach(b=>b.onclick=()=>{keepWork();mode=b.dataset.wm;draw()});
   board=LabBoard.mount(el.querySelector('#lwb'),{mode,grid:yIdx>=5?'small':'big',compact:true,state:work[mode],onChange:st=>{if(!done&&q.t!=='choice')LabBoard.autoFill(el.querySelector('#la'),st)}})}else board=null;
  if(done)showFb(done)}
 function keepWork(){if(board&&mode)work[mode]=board.getState()}
 let last=null;
 function answer(v,btn){const ok=G.check(q,v);done={ok,v};const before=rec.s;rec.s=G.score(rec.s,ok);rec.n=(rec.n||0)+1;rec.c=(rec.c||0)+(ok?1:0);rec.t=Math.floor(Date.now()/1000);rec.b=Math.max(rec.b||0,rec.s);
  if(btn){el.querySelectorAll('[data-ch]').forEach(b=>{b.disabled=true;if(q.c[+b.dataset.ch]===q.a)b.classList.add('ok')});if(!ok)btn.classList.add('no')}
  const inp=el.querySelector('#la');if(inp){inp.readOnly=true;inp.style.borderColor=ok?'#2DBE6C':'#FF910C'}
  const m=el.querySelector('.lscore');if(m){m.querySelector('i').style.width=rec.s+'%';m.querySelector('b').textContent=rec.s}
  showFb(done);if(o.onAnswer)o.onAnswer(ok,q,Object.assign({},rec),before);
  if(before<100&&rec.s>=100)celebrate()}
 function showFb(d){const fb=el.querySelector('#lafb');if(!fb)return;fb.innerHTML=d.ok?`<div class="lfbk ok"><b>Correct!</b> ${E(pk(['Well done.','Great thinking.','Spot on.','Brilliant.','Nice work.']))}</div>`:`<div class="lfbk no"><b>Not quite.</b> The answer is <b>${E(q.a)}</b>${q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+E(q.unit):''}.${q.h?`<div style="margin-top:4px;font-weight:700">${E(q.h)}</div>`:''}</div>`;
  fb.innerHTML+=`<div class="row2"><button class="lbtn pri" id="lnx">Next question →</button></div>`;fb.querySelector('#lnx').onclick=next;
  if(!d.ok&&q.t==='choice')el.querySelectorAll('[data-ch]').forEach(b=>{b.disabled=true;if(q.c[+b.dataset.ch]===q.a)b.classList.add('ok');if(q.c[+b.dataset.ch]===d.v)b.classList.add('no')});
  if(q.t==='choice')el.querySelectorAll('[data-ch]').forEach(b=>{b.disabled=true;if(q.c[+b.dataset.ch]===q.a)b.classList.add('ok')});
  setTimeout(()=>{const n=fb.querySelector('#lnx');if(n&&!open)n.focus({preventScroll:true})},60)}
 function pk(a){return a[Math.floor(Math.random()*a.length)]}
 function celebrate(){const d=document.createElement('div');d.className='lab-cel';d.innerHTML=`<div class="cc lab"><div style="font-size:60px;line-height:1">🏅</div><h2>Mastered!</h2><p style="font:700 17px Nunito,sans-serif;color:#5B7177">You reached a Lab score of 100 for ${E(obj.code)}. Keep practising or choose a new objective.</p><button class="lbtn pri" id="lcok">Great!</button></div>`;document.body.appendChild(d);const c=()=>d.remove();d.querySelector('#lcok').onclick=c;d.onclick=e=>{if(e.target===d)c()}}
 next();
 return {destroy(){el.innerHTML=''},rec:()=>rec}}

/* ---------- full page whiteboard / paper ---------- */
function fullBoard(el,o){css();let mode=o.mode,grid=o.grid||'big',b=null;const keep={};
 function draw(){el.innerHTML=`<div class="lab lab-full"><div class="lab-head"><button class="lbk" id="lfb">← ${E(o.backLabel||'Maths Lab')}</button><h1>${mode==='paper'?'Maths paper':'Whiteboard'}</h1><span style="flex:1"></span><div class="lab-years" style="margin:0"><button data-m="board" class="${mode==='board'?'on':''}">Whiteboard</button><button data-m="paper:big" class="${mode==='paper'&&grid==='big'?'on':''}">Big squares</button><button data-m="paper:small" class="${mode==='paper'&&grid==='small'?'on':''}">Small squares</button></div></div><div class="wb" id="lfwb"></div></div>`;
  el.querySelector('#lfb').onclick=()=>{save();o.onBack&&o.onBack()};
  el.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{save();const [m,g]=x.dataset.m.split(':');mode=m;if(g)grid=g;draw()});
  const st=keep[mode]||(o.load?o.load(mode):null);if(st&&mode==='paper')st.grid=grid;
  b=LabBoard.mount(el.querySelector('#lfwb'),{mode,grid,state:st,onChange:()=>{}})}
 function save(){if(!b)return;keep[mode]=b.getState();if(o.store)o.store(mode,keep[mode])}
 draw();window.addEventListener('beforeunload',save,{once:true});return {save}}

const QWPIC='<div class="lpic lqw"><div class="lqwin"><img src="img/hero-wide.webp" alt=""><img class="fr" src="img/friend-square.svg" alt="" style="left:53.077%;top:69.636%;width:10.577%"><img class="fr" src="img/friend-circle.svg" alt="" style="left:61.538%;top:66.091%;width:10.923%"><img class="fr" src="img/friend-triangle.svg" alt="" style="left:69.231%;top:62.636%;width:12.154%"></div></div>';
ICON.lesson=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="8" width="40" height="27" rx="3" fill="#fff" stroke="#0478BA" stroke-width="3"/><path d="M11 16h18M11 22h26M11 28h14" stroke="#9ED8F5" stroke-width="3" stroke-linecap="round"/><path d="M24 35v6M16 42h16" stroke="#0478BA" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="17" r="4" fill="#FF910C"/></svg>`;
ICON.quiz=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="5" width="32" height="38" rx="4" fill="#fff" stroke="#0478BA" stroke-width="3"/><path d="M14 15l3 3 5-6M14 27l3 3 5-6" stroke="#2DBE6C" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 15h7M27 27h7M14 37h20" stroke="#9ED8F5" stroke-width="3" stroke-linecap="round"/></svg>`;
ICON.live=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="7" fill="#FF910C"/><path d="M13 13a15 15 0 000 22M35 13a15 15 0 010 22M7 7a24 24 0 000 34M41 7a24 24 0 010 34" stroke="#0478BA" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
window.LabUI={QWPIC,LABPIC,css,sidesHTML,objList,yearsBar,yearStats,practice,fullBoard,STATUS,ICON,E};

/* =====================================================================
   Children's Maths Lab (play.html). Uses the page's ME, rpc, say, render.
   ===================================================================== */
const LS={rec:null,loaded:false,year:null,code:null};
function lsKey(){return 'mq-lab-'+(typeof ME!=='undefined'&&ME?ME.code:'x')}
function loadLocal(){try{return JSON.parse(localStorage.getItem(lsKey())||'{}')}catch(e){return {}}}
function saveLocal(){try{localStorage.setItem(lsKey(),JSON.stringify(LS.rec||{}))}catch(e){}}
async function loadRec(){if(LS.loaded&&LS.for===ME.code)return;LS.for=ME.code;LS.rec=loadLocal();LS.loaded=true;
 try{const {data,error}=await rpc('mq_lab_get',{p_code:ME.code});if(!error&&data&&typeof data==='object'){for(const k in data){const a=data[k],b=LS.rec[k];if(!b||(a.t||0)>=(b.t||0))LS.rec[k]=a}saveLocal()}}catch(e){}}
function pushRec(code,r){LS.rec[code]=r;saveLocal();try{rpc('mq_lab_save',{p_code:ME.code,p_obj:code,p_rec:{s:r.s,n:r.n,c:r.c,t:r.t,b:r.b}})}catch(e){}}
function myYear(){return G.gradeYear(ME.grade)||'Y1'}
function shell(inner){return `<div class="lab">${inner}</div>`}
function homeView(){css();$('#app').innerHTML=`<div class="lab" style="max-width:980px;margin:0 auto"><div class="lab-head"><h1 style="color:#1B2445">Hi ${E(ME.first_name)}! Where to today?</h1></div></div>`+sidesHTML({kids:1});
 $('#goQuest').onclick=()=>{V={s:'map'};render()};$('#goLab').onclick=()=>{V={s:'lab'};render()};$('#goLes').onclick=()=>{V={s:'lablessons'};render()};$('#goQuiz').onclick=()=>{V={s:'labquizzes'};render()};
 (async()=>{try{const r=await rpc('mq_lq_quizzes',{p_code:ME.code});const n=(Array.isArray(r&&r.data)?r.data:[]).filter(z=>!z.result).length;const b=document.getElementById('qzBadge');if(b&&n){b.textContent=n+' to do';b.style.display='inline-block'}}catch(e){}})()}
function labTasks(){return ((typeof MYTASKS!=='undefined'&&MYTASKS)||[]).filter(t=>t.land==='LAB')}
function labTaskDone(t){const tg=t.stop||80;return (t.kinds||[]).every(c=>((LS.rec||{})[c]||{}).s>=tg)}
async function labHome(){const y=myYear(),st=yearStats(y,LS.rec),T=labTasks();
 const recent=Object.entries(LS.rec||{}).filter(([c])=>G.BYCODE[c]).sort((a,b)=>(b[1].t||0)-(a[1].t||0)).slice(0,4);
 $('#app').innerHTML=shell(`<div class="lab-head"><button class="lbk" id="lh0">← Home</button></div>
 <div class="lab-head" style="margin-top:-6px"><div style="width:58px;height:58px">${ICON.lab}</div><div><h1>Maths Lab</h1><div class="sub">${E(G.YEARS.find(a=>a[0]===y)[1])} · ${st.total} objectives</div></div></div>
 <div class="lab-tiles">
  <button class="lab-tile" id="lt1"><div class="ic">${ICON.obj}</div><h3>Practise objectives</h3><p>Every maths objective for your grade, with new questions every time.</p></button>
  <button class="lab-tile" id="lt2"><div class="ic">${ICON.board}</div><h3>Whiteboard</h3><p>Pens, rubber and maths tools: ruler, protractor, place value, fractions and more.</p></button>
  <button class="lab-tile" id="lt3"><div class="ic">${ICON.paper}</div><h3>Maths paper</h3><p>Big or small squares for geometry, shapes, lines and graphs.</p></button>
  <button class="lab-tile" id="lt4"><div class="ic">${ICON.lesson}</div><h3>Lessons</h3><p>Look back over lessons from your teacher.</p></button>
  <button class="lab-tile" id="lt5"><div class="ic">${ICON.quiz}</div><h3>Quizzes</h3><p>Quizzes from your teacher, and live quizzes in class.</p></button>
  <button class="lab-tile" id="lt6"><div class="ic">${ICON.live}</div><h3>Join a live quiz</h3><p>Type the code on your teacher’s screen.</p></button>
  <button class="lab-tile" id="lt7"><div class="ic">${ICON.flu}</div><h3>Mental maths</h3><p>Number bonds, times tables and quick facts to practise.</p></button>
  <button class="lab-tile" id="lt8"><div class="ic">${ICON.test}</div><h3>Tests and practice</h3><p>Arithmetic and reasoning: assessments, practice tests and lots of practice questions.</p></button>
  <button class="lab-tile" id="lt9"><div class="ic">${ICON.clock}</div><h3>Beat the Clock</h3><p>Speedy mental maths. Race the timer, win medals and climb the levels.</p></button>
 </div>
 <div class="lab-stats"><div class="lab-stat"><b>${st.mastered}</b><span>mastered</span></div><div class="lab-stat"><b>${st.working}</b><span>practising</span></div><div class="lab-stat"><b>${st.answered}</b><span>questions answered</span></div></div>
 ${T.length?`<div class="lab-sec">Tasks from your teacher</div><div class="lab-tasks">${T.map(t=>{const d=labTaskDone(t);return `<div class="ltask${d?' done':''}"><div style="flex:1;min-width:0">${(t.kinds||[]).map(c=>{const o=G.BYCODE[c];const s=((LS.rec||{})[c]||{}).s||0;return o?`<div style="margin:2px 0"><span class="lchip">${c}</span> <b style="font:700 15px Nunito">${E(o.text)}</b> <small style="color:#5B7177;font-weight:800">${s}/${t.stop||80}</small></div>`:''}).join('')}${t.note?`<div style="font:700 14px Nunito;color:#5B7177;margin-top:4px">${E(t.note)}</div>`:''}${t.due?`<div style="font:800 13px Nunito;color:#8C2E15">By ${E(new Date(t.due+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}))}</div>`:''}</div>${d?'<span class="lst lexc">Done</span>':`<button class="lbtn sm pri" data-tk="${E(t.id)}">Start</button>`}</div>`}).join('')}</div>`:''}
 ${recent.length?`<div class="lab-sec">Carry on</div>${recent.map(([c,R])=>{const o=G.BYCODE[c],[sl,sc]=STATUS(R.s||0);return `<div class="lab-obj"><div><div class="c">${c}</div><div class="t">${E(o.text)}</div></div><div class="m"><div class="lmeter"><i style="width:${R.s||0}%"></i></div><small><span class="lst ${sc}">${sl}</span></small></div><div class="acts"><button class="lbtn sm pri" data-prac="${c}">Practise</button></div></div>`}).join('')}`:''}`);
 $('#lh0').onclick=()=>{V={s:'home'};render()};$('#lt1').onclick=()=>{V={s:'labobj'};render()};$('#lt2').onclick=()=>{V={s:'labboard'};render()};$('#lt3').onclick=()=>{V={s:'labpaper'};render()};$('#lt4').onclick=()=>{V={s:'lablessons'};render()};$('#lt5').onclick=()=>{V={s:'labquizzes'};render()};$('#lt6').onclick=()=>{V={s:'lablive'};render()};$('#lt7').onclick=()=>{V={s:'labflu'};render()};$('#lt8').onclick=()=>{V={s:'labtests'};render()};$('#lt9').onclick=()=>{V={s:'labclock'};render()};
 bindPrac();document.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{const t=labTasks().find(x=>String(x.id)===b.dataset.tk);const c=(t.kinds||[]).find(c=>(((LS.rec||{})[c]||{}).s||0)<(t.stop||80))||(t.kinds||[])[0];if(c){V={s:'labq',code:c,from:'lab'};render()}});
 if((typeof MYTASKS==='undefined'||!MYTASKS)&&typeof loadTasks==='function'){try{await loadTasks();if(V.s==='lab'&&labTasks().length)labHome()}catch(e){}}}
function bindPrac(){document.querySelectorAll('[data-prac]').forEach(b=>b.onclick=()=>{V={s:'labq',code:b.dataset.prac,from:V.s};render()})}
function labObj(){const y=LS.year||myYear();$('#app').innerHTML=shell(`<div class="lab-head"><button class="lbk" id="lo0">← Maths Lab</button></div><div class="lab-head" style="margin-top:-6px"><h1>Practise objectives</h1></div>${yearsBar(y)}<div id="lol">${objList(y,LS.rec)}</div>`);
 $('#lo0').onclick=()=>{V={s:'lab'};render()};document.querySelectorAll('[data-yr]').forEach(b=>b.onclick=()=>{LS.year=b.dataset.yr;labObj()});bindPrac()}
function labQ(){const el=$('#app');practice(el,{code:V.code,rec:(LS.rec||{})[V.code],backLabel:V.from==='lab'?'Maths Lab':'Objectives',readAloud:false,
 say:typeof say==='function'?(t=>say(t)):null,onBack:()=>{V={s:V.from==='lab'?'lab':'labobj'};render()},
 onAnswer:(ok,q,r)=>{pushRec(V.code,r);try{if(typeof praise==='function')praise(ok)}catch(e){}}})}
function labBoard(mode){fullBoard($('#app'),{mode,grid:'big',onBack:()=>{V={s:'lab'};render()},load:m=>{try{return JSON.parse(localStorage.getItem('mq-lab-wb-'+m+'-'+ME.code)||'null')}catch(e){return null}},store:(m,s)=>{try{localStorage.setItem('mq-lab-wb-'+m+'-'+ME.code,JSON.stringify(s))}catch(e){}}})}
async function render2(){css();if(V.s==='home'){homeView();return}
 if(!LS.loaded||LS.for!==ME.code){$('#app').innerHTML='<p class="center muted">Opening the Maths Lab…</p>';await loadRec()}
 if(window.LQKid&&LQKid.owns(V.s))return LQKid.render();
 if(window.LabFlu&&LabFlu.owns(V.s))return LabFlu.render();
 if(V.s==='lab')return labHome();if(V.s==='labobj')return labObj();if(V.s==='labq')return labQ();if(V.s==='labboard')return labBoard('board');if(V.s==='labpaper')return labBoard('paper');labHome()}
function feed(code,ok){if(!G.BYCODE[code])return;const r=Object.assign({s:0,n:0,c:0},(LS.rec||{})[code]);r.s=G.score(r.s,ok);r.n++;r.c+=ok?1:0;r.t=Math.floor(Date.now()/1000);r.b=Math.max(r.b||0,r.s);pushRec(code,r)}
window.LabStudent={feed,recOf:c=>(LS.rec||{})[c],render:render2,isLab:s=>s==='home'||/^lab/.test(s||'')};
})();
