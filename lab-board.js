/* Maths Lab — whiteboard and squared maths paper
   LabBoard.mount(element, {mode:'board'|'paper', grid:'big'|'small', compact:bool, state, onChange})
   returns {getState, setState, clear, destroy} */
(function(){
'use strict';
const CM=40; /* 1 cm on screen: one big square, two small squares */
const COLS=['#1B2B34','#1D5FD1','#D7263D','#1F9D55','#E07B00','#7B3FC4'];
const FILLS=['rgba(255,201,60,.55)','rgba(20,169,214,.35)','rgba(255,107,74,.35)','rgba(45,190,108,.35)','rgba(123,63,196,.30)'];
const PV={Th:1000,H:100,T:10,O:1,t:0.1,h:0.01};
const PVC={Th:'#7B3FC4',H:'#D7263D',T:'#1D5FD1',O:'#1F9D55',t:'#E07B00',h:'#8A5A2B'};
const PVSETS=[['T','O'],['H','T','O'],['Th','H','T','O'],['O','t','h'],['T','O','t','h']];
let uid=0;const nid=()=>'o'+Date.now().toString(36)+(uid++);
const SVGI={
 pencil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 10-10-3-3L5 16l-1 4z"/><path d="M13 6l3 3"/></svg>',
 marker:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 15l-4 5h5l2-2"/><path d="M9 15l7-11 4 3-7 11z"/></svg>',
 hl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16" stroke-width="4" opacity=".45"/><path d="M8 16l2-6 8-6 2 2-6 8z"/></svg>',
 eraser:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20h12"/><path d="M4 15l9-9 6 6-7 7H8z"/><path d="M9 10l6 6"/></svg>',
 text:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
 line:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 19L19 5"/><circle cx="5" cy="19" r="2" fill="currentColor"/><circle cx="19" cy="5" r="2" fill="currentColor"/></svg>',
 poly:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 18L9 5l11 4-3 10z"/></svg>',
 circle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
 shade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/><rect x="9" y="9" width="6" height="6" fill="currentColor"/></svg>',
 mirror:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v18" stroke-dasharray="3 3"/><path d="M9 7L4 12l5 5zM15 7l5 5-5 5z"/></svg>',
 move:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg>',
 undo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/></svg>',
 redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 000 10h3"/></svg>',
 trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
 tools:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 14v3M11 14v3M15 14v3M4 10a8 8 0 0116 0z"/></svg>',
 full:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
 reflect:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3v18" stroke-dasharray="3 3"/><path d="M4 8l5 2v6l-5 1z"/><path d="M20 8l-5 2v6l5 1z" opacity=".5"/></svg>',
 axes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 3v16h16"/><path d="M9 19v-2M13 19v-2M17 19v-2M5 15h2M5 11h2M5 7h2"/></svg>',
 save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'
};
let cssDone=false;
function css(){if(cssDone)return;cssDone=true;const s=document.createElement('style');s.textContent=`
.mlbw{display:flex;flex-direction:column;background:#fff;border:2px solid #D3DEE2;border-radius:18px;overflow:hidden;height:100%;min-height:380px;font-family:Nunito,system-ui,sans-serif;position:relative;color:#16323A}
.mlbw:fullscreen{border-radius:0;border:0}
.mlbbar{display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:7px 8px;background:#F3F7F9;border-bottom:1px solid #D3DEE2}
.mlbbar .mlbsep{width:1px;height:28px;background:#D3DEE2;margin:0 3px}
.mlbb{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;height:38px;min-width:38px;padding:0 9px;border-radius:10px;background:#fff;border:1px solid #D3DEE2;color:#16323A;font:700 14px Nunito,system-ui,sans-serif;cursor:pointer;justify-content:center;white-space:nowrap}
.mlbb svg{width:20px;height:20px;flex:0 0 20px}
.mlbb.on{background:#16323A;color:#fff;border-color:#16323A}
.mlbb:focus-visible{outline:3px solid #14A9D6;outline-offset:1px}
.mlbb.mlbacc{background:#0A86B0;color:#fff;border-color:#0A86B0}
.mlbw.mlbcmp .mlbb .mlblt,.mlbb.mlbico .mlblt{display:none}
.mlbc{all:unset;box-sizing:border-box;width:26px;height:26px;border-radius:50%;cursor:pointer;border:3px solid #fff;box-shadow:0 0 0 1px #C3D1D6}
.mlbc.on{box-shadow:0 0 0 3px #16323A}
.mlbsz{all:unset;box-sizing:border-box;width:30px;height:30px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.mlbsz i{display:block;border-radius:50%;background:#16323A}
.mlbsz.on{background:#DDE8EC}
.mlbstage{position:relative;flex:1;overflow:hidden;touch-action:none;background:#fff;min-height:240px}
.mlbstage canvas{position:absolute;left:0;top:0;touch-action:none}
.mlbobjs{position:absolute;inset:0;pointer-events:none}
.mlbo{position:absolute;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
.mlbo>svg,.mlbo>.mlbin{display:block}
.mlbh{position:absolute;width:30px;height:30px;border-radius:50%;background:#fff;border:1px solid #9FB3BA;display:flex;align-items:center;justify-content:center;font:800 15px Nunito,sans-serif;color:#16323A;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.12);z-index:2}
.mlbh svg{width:16px;height:16px}
.mlbo .mlbh{opacity:0;transition:opacity .15s}
.mlbo.sel .mlbh,.mlbo:hover .mlbh{opacity:1}
.mlbmenu{position:absolute;z-index:30;background:#fff;border:1px solid #D3DEE2;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.18);padding:10px;width:min(440px,calc(100% - 16px))}
.mlbmenu h4{text-align:left;margin:4px 4px 6px;font:800 13px Nunito,sans-serif;color:#5B7177;text-transform:none}
.mlbmenu .mlbg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:8px}
.mlbmenu button{all:unset;box-sizing:border-box;padding:8px;border-radius:10px;border:1px solid #E1E9EC;font:700 14px Nunito,sans-serif;cursor:pointer;text-align:center;color:#16323A;background:#fff}
.mlbmenu button:hover{background:#F0F6F8}
.mlbbadge{position:absolute;left:10px;bottom:10px;background:#16323A;color:#fff;border-radius:10px;padding:4px 10px;font:800 14px Nunito,sans-serif;pointer-events:none;z-index:4}
.mlbtxt{position:absolute;z-index:6;font:700 22px Nunito,sans-serif;border:2px solid #14A9D6;border-radius:6px;padding:2px 6px;min-width:90px;background:#fff;outline:none}
.mlbtxt.mlbgt{border:0;border-radius:0;padding:0;min-width:0;box-sizing:border-box;background:rgba(20,169,214,.10);outline:2px dashed #14A9D6;outline-offset:0}
.mlbform{position:absolute;z-index:31;background:#fff;border:1px solid #D3DEE2;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.18);padding:12px;font:700 14px Nunito,sans-serif}
.mlbform label{display:block;margin:4px 0 2px;color:#5B7177}
.mlbform input,.mlbform select{font:700 16px Nunito,sans-serif;width:120px;padding:5px 8px;border:1px solid #C3D1D6;border-radius:8px}
.mlbform .mlbrow{display:flex;gap:8px;margin-top:10px;justify-content:flex-end}
.mlbhint{position:absolute;right:10px;bottom:10px;background:rgba(255,255,255,.92);border:1px solid #D3DEE2;border-radius:10px;padding:4px 10px;font:700 13px Nunito,sans-serif;color:#5B7177;pointer-events:none;z-index:4;max-width:60%}
`;document.head.appendChild(s)}

function esc(s){return String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function fmt(n){return (Math.round(n*1000)/1000).toString()}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function segD(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}

/* ---------- maths tool drawings (SVG) ---------- */
const R={
 ruler(o){const L=o.len||15,w=L*CM+40,h=72;let t='';for(let i=0;i<=L*10;i++){const x=20+i*CM/10,hh=i%10===0?26:i%5===0?18:10;t+=`<line x1="${x}" y1="0" x2="${x}" y2="${hh}" stroke="#1B2B34" stroke-width="${i%10===0?1.4:1}"/>`;if(i%10===0)t+=`<text x="${x}" y="44" font-size="14" font-weight="700" text-anchor="middle" fill="#1B2B34" font-family="Nunito,Arial">${i/10}</text>`}
  return {w,h,svg:`<svg width="${w}" height="${h}"><rect x=".5" y=".5" width="${w-1}" height="${h-1}" rx="6" fill="rgba(255,236,150,.88)" stroke="#B89B2A"/>${t}<text x="${w-12}" y="64" font-size="11" text-anchor="end" fill="#6B5A12" font-family="Nunito,Arial">cm</text></svg>`}},
 protractor(o){const r=170,w=2*r+20,h=r+34,cx=r+10,cy=r+12;let t='';
  for(let d=0;d<=180;d++){const a=Math.PI*d/180,c=Math.cos(a),s=Math.sin(a),l=d%10===0?24:d%5===0?15:8;t+=`<line x1="${cx+c*(r-l)}" y1="${cy-s*(r-l)}" x2="${cx+c*r}" y2="${cy-s*r}" stroke="#123" stroke-width="${d%10===0?1.3:.8}"/>`;
   if(d%10===0){t+=`<text x="${cx+c*(r-36)}" y="${cy-s*(r-36)+4}" font-size="11" font-weight="700" text-anchor="middle" fill="#123" font-family="Nunito,Arial">${d}</text><text x="${cx+c*(r-58)}" y="${cy-s*(r-58)+4}" font-size="10" text-anchor="middle" fill="#C0392B" font-family="Nunito,Arial">${180-d}</text>`}}
  return {w,h,svg:`<svg width="${w}" height="${h}"><path d="M${cx-r} ${cy} A${r} ${r} 0 0 1 ${cx+r} ${cy} L${cx+r} ${cy+12} L${cx-r} ${cy+12} Z" fill="rgba(190,226,250,.6)" stroke="#3B7EA8"/>${t}<path d="M${cx-r} ${cy}H${cx+r}" stroke="#123"/><circle cx="${cx}" cy="${cy}" r="3" fill="#C0392B"/><path d="M${cx} ${cy-14}V${cy}" stroke="#C0392B"/></svg>`}},
 setsq(o){const L=o.len||7,s=L*CM,w=s+30,h=s+30;let t='';for(let i=0;i<=L*10;i++){const y=15+s-i*CM/10,l=i%10===0?14:i%5===0?9:5;t+=`<line x1="15" y1="${y}" x2="${15+l}" y2="${y}" stroke="#123" stroke-width=".9"/>`;const x=15+i*CM/10;t+=`<line x1="${x}" y1="${15+s}" x2="${x}" y2="${15+s-l}" stroke="#123" stroke-width=".9"/>`;if(i%10===0&&i)t+=`<text x="${x}" y="${15+s-18}" font-size="10" text-anchor="middle" font-family="Nunito,Arial" fill="#123">${i/10}</text>`}
  return {w,h,svg:`<svg width="${w}" height="${h}"><path d="M15 15 L15 ${15+s} L${15+s} ${15+s}Z" fill="rgba(200,240,210,.6)" stroke="#2E7D4F" stroke-width="1.5"/><path d="M42 ${s-28} L42 ${s-90} L${104} ${s-28}Z" fill="#fff" stroke="#2E7D4F" opacity=".9"/><path d="M15 ${s-5}h10v10" fill="none" stroke="#2E7D4F"/>${t}</svg>`}},
 nline(o){const a=+o.a,b=+o.b,st=+o.s||1;let n=Math.round((b-a)/st);if(!(n>0)||n>40)n=10;const sp=Math.max(26,Math.min(64,720/n)),w=n*sp+70,h=78;let t='';
  for(let i=0;i<=n;i++){const x=35+i*sp,v=a+i*st;t+=`<line x1="${x}" y1="26" x2="${x}" y2="44" stroke="#16323A" stroke-width="2"/><text x="${x}" y="64" font-size="${n>20?11:14}" font-weight="700" text-anchor="middle" fill="#16323A" font-family="Nunito,Arial">${fmt(v)}</text>`}
  return {w,h,svg:`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="10" fill="rgba(255,255,255,.85)"/><path d="M10 35H${w-10}" stroke="#16323A" stroke-width="2.5"/><path d="M18 29L10 35l8 6M${w-18} 29l8 6-8 6" fill="none" stroke="#16323A" stroke-width="2.5"/>${t}</svg>`,gear:1}},
 hsq(o){const c=o.cs||34,w=c*10+2,h=w;const on=o.on||{};let t='';const F=['#FFE07A','#9ED8F5','#FFB3A3','#A8E6B9'];
  for(let i=0;i<100;i++){const x=1+(i%10)*c,y=1+Math.floor(i/10)*c,k=on[i+1];t+=`<g data-act="hsq" data-n="${i+1}"><rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${k?F[k-1]:'#fff'}" stroke="#9FB3BA"/><text x="${x+c/2}" y="${y+c/2+5}" font-size="${c>30?14:12}" font-weight="700" text-anchor="middle" fill="#16323A" font-family="Nunito,Arial" pointer-events="none">${i+1}</text></g>`}
  return {w,h,svg:`<svg width="${w}" height="${h}">${t}</svg>`}},
 pv(o){const cols=o.cols||['H','T','O'],n=o.n||{},cw=96,hh=40,bh=230,w=cols.length*cw+2,h=hh+bh+40;let t='';
  cols.forEach((k,i)=>{const x=1+i*cw,c=PVC[k],v=PV[k],m=n[k]||0;t+=`<rect x="${x}" y="1" width="${cw}" height="${hh}" fill="${c}"/><text x="${x+cw/2}" y="27" font-size="17" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,Arial">${k}</text>`;
   t+=`<rect data-act="pvadd" data-k="${k}" x="${x}" y="${hh+1}" width="${cw}" height="${bh}" fill="#fff" stroke="#C3D1D6"/>`;
   for(let j=0;j<m;j++){const cx=x+20+(j%3)*28,cy=hh+22+Math.floor(j/3)*28;t+=`<g data-act="pvrm" data-k="${k}"><circle cx="${cx}" cy="${cy}" r="12.5" fill="${c}"/><text x="${cx}" y="${cy+4}" font-size="${String(v).length>3?8:10}" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,Arial" pointer-events="none">${v<1?String(v).replace('0.','.'):v}</text></g>`}
   t+=`<rect x="${x}" y="${hh+bh+1}" width="${cw}" height="38" fill="#F3F7F9" stroke="#C3D1D6"/><text x="${x+cw/2}" y="${hh+bh+28}" font-size="22" font-weight="800" text-anchor="middle" fill="#16323A" font-family="Nunito,Arial">${m}</text>`;
   if(k==='O'&&cols[i+1]==='t')t+=`<circle cx="${x+cw}" cy="${hh+bh+20}" r="4" fill="#16323A"/>`});
  return {w,h,svg:`<svg width="${w}" height="${h}">${t}</svg>`,gear:1}},
 b10(o){const c=14,k=o.k;let w,h,t='';
  if(k==='h'){w=h=c*10;for(let i=0;i<10;i++)for(let j=0;j<10;j++)t+=`<rect x="${i*c}" y="${j*c}" width="${c}" height="${c}" fill="#6FB7E8" stroke="#1D5F8F" stroke-width=".8"/>`}
  else if(k==='t'){w=c;h=c*10;for(let j=0;j<10;j++)t+=`<rect x="0" y="${j*c}" width="${c}" height="${c}" fill="#8CD48C" stroke="#2F7A35" stroke-width=".8"/>`}
  else if(k==='th'){w=h=c*10+16;for(let i=0;i<10;i++)for(let j=0;j<10;j++)t+=`<rect x="${i*c+16}" y="${j*c}" width="${c}" height="${c}" fill="#C7A5EC" stroke="#6B3FA0" stroke-width=".8"/>`;t+=`<path d="M0 16L16 0h${c*10}v${c*10}l-16 16z" fill="none" stroke="#6B3FA0" stroke-width="1.5"/><path d="M0 16v${c*10}h${c*10}" fill="none" stroke="#6B3FA0" stroke-width="1.5"/>`}
  else{w=h=c;t=`<rect x="0" y="0" width="${c}" height="${c}" fill="#FFC93C" stroke="#9A6B00" stroke-width=".8"/>`}
  return {w:w+12,h:h+12,svg:`<svg width="${w+12}" height="${h+12}"><g transform="translate(6 6)">${t}</g></svg>`}},
 fbar(o){const d=Math.max(1,Math.min(16,+o.d||4)),w=o.w||480,h=56,sw=w/d,on=o.on||{};let t='';
  for(let i=0;i<d;i++)t+=`<g data-act="fseg" data-i="${i}"><rect x="${1+i*sw}" y="1" width="${sw}" height="${h-2}" fill="${on[i]?'#FFB347':'#fff'}" stroke="#16323A" stroke-width="1.5"/>${o.lab!==0?`<text x="${1+i*sw+sw/2}" y="${h/2+6}" font-size="${d>10?12:16}" font-weight="800" text-anchor="middle" fill="#16323A" font-family="Nunito,Arial" pointer-events="none">${d===1?'1':'1/'+d}</text>`:''}</g>`;
  const k=Object.keys(on).filter(i=>on[i]).length;
  return {w:w+2,h:h+26,svg:`<svg width="${w+2}" height="${h+26}">${t}<text x="2" y="${h+20}" font-size="14" font-weight="800" fill="#5B7177" font-family="Nunito,Arial">${k?`Shaded: ${k}/${d}`:''}</text></svg>`,gear:1}},
 clock(o){const s=230,c=s/2,m=((+o.m||0)%720+720)%720,mm=m%60,hh=Math.floor(m/60)||12;let t='';
  for(let i=0;i<60;i++){const a=i*Math.PI/30,l=i%5?6:13;t+=`<line x1="${c+Math.sin(a)*(c-6)}" y1="${c-Math.cos(a)*(c-6)}" x2="${c+Math.sin(a)*(c-6-l)}" y2="${c-Math.cos(a)*(c-6-l)}" stroke="#16323A" stroke-width="${i%5?1.2:3}"/>`}
  for(let i=1;i<=12;i++){const a=i*Math.PI/6;t+=`<text x="${c+Math.sin(a)*(c-36)}" y="${c-Math.cos(a)*(c-36)+7}" font-size="20" font-weight="800" text-anchor="middle" fill="#16323A" font-family="Nunito,Arial">${i}</text>`}
  const ha=(m/720)*360,ma=mm*6;
  t+=`<g data-act="hhand"><line x1="${c}" y1="${c}" x2="${c}" y2="${c-58}" stroke="#D7263D" stroke-width="9" stroke-linecap="round" transform="rotate(${ha} ${c} ${c})"/><line x1="${c}" y1="${c}" x2="${c}" y2="${c-58}" stroke="transparent" stroke-width="30" transform="rotate(${ha} ${c} ${c})"/></g>`;
  t+=`<g data-act="mhand"><line x1="${c}" y1="${c}" x2="${c}" y2="${c-88}" stroke="#1D5FD1" stroke-width="6" stroke-linecap="round" transform="rotate(${ma} ${c} ${c})"/><line x1="${c}" y1="${c}" x2="${c}" y2="${c-88}" stroke="transparent" stroke-width="30" transform="rotate(${ma} ${c} ${c})"/></g><circle cx="${c}" cy="${c}" r="7" fill="#16323A"/>`;
  const dig=`${hh}:${String(mm).padStart(2,'0')}`;
  return {w:s,h:s+(o.dig?44:0),svg:`<svg width="${s}" height="${s+(o.dig?44:0)}"><circle cx="${c}" cy="${c}" r="${c-2}" fill="#fff" stroke="#16323A" stroke-width="4"/>${t}${o.dig?`<rect x="${c-50}" y="${s+4}" width="100" height="36" rx="8" fill="#16323A"/><text x="${c}" y="${s+30}" font-size="22" font-weight="800" text-anchor="middle" fill="#7CF5B0" font-family="Nunito,Arial">${dig}</text>`:''}</svg>`,gear:1}},
 shape(o){const S=o.s||120,f=FILLS[o.f||0];let p='',w=S,h=S;const poly=pts=>`<polygon points="${pts.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="#16323A" stroke-width="2.5" stroke-linejoin="round"/>`;
  const reg=(n,rot)=>{const a=[];for(let i=0;i<n;i++){const t=rot+i*2*Math.PI/n;a.push([S/2+Math.cos(t)*S/2*0.96,S/2+Math.sin(t)*S/2*0.96])}return a};
  switch(o.sh){case 'square':p=poly([[2,2],[S-2,2],[S-2,S-2],[2,S-2]]);break;
   case 'rect':w=S*1.6;p=poly([[2,2],[w-2,2],[w-2,S-2],[2,S-2]]);break;
   case 'circle':p=`<circle cx="${S/2}" cy="${S/2}" r="${S/2-2}" fill="${f}" stroke="#16323A" stroke-width="2.5"/>`;break;
   case 'semi':h=S/2+4;p=`<path d="M2 ${S/2} A${S/2-2} ${S/2-2} 0 0 1 ${S-2} ${S/2}Z" fill="${f}" stroke="#16323A" stroke-width="2.5"/>`;break;
   case 'tri':h=S*0.87+4;p=poly([[S/2,2],[S-2,h-2],[2,h-2]]);break;
   case 'rtri':p=poly([[2,2],[2,S-2],[S-2,S-2]]);break;
   case 'isos':w=S*0.8;p=poly([[w/2,2],[w-2,S-2],[2,S-2]]);break;
   case 'scal':w=S*1.3;p=poly([[S*0.35,2],[w-2,S-2],[2,S-2]]);break;
   case 'rhom':w=S*0.8;p=poly([[w/2,2],[w-2,S/2],[w/2,S-2],[2,S/2]]);break;
   case 'para':w=S*1.5;h=S*0.7;p=poly([[S*0.4,2],[w-2,2],[w-S*0.4,h-2],[2,h-2]]);break;
   case 'trap':w=S*1.5;h=S*0.7;p=poly([[S*0.4,2],[w-S*0.4,2],[w-2,h-2],[2,h-2]]);break;
   case 'kite':w=S*0.8;p=poly([[w/2,2],[w-2,S*0.35],[w/2,S-2],[2,S*0.35]]);break;
   case 'pent':p=poly(reg(5,-Math.PI/2));break;
   case 'hex':p=poly(reg(6,0));break;
   case 'oct':p=poly(reg(8,Math.PI/8));break;
   default:p=poly([[2,2],[S-2,2],[S-2,S-2],[2,S-2]])}
  return {w,h,svg:`<svg width="${w}" height="${h}" style="overflow:visible">${p}</svg>`,scale:1,gear:1}},
 cgrid(o){const n=o.n||10,c=34,pad=30,w=n*c+pad+16,h=n*c+pad+16,pts=o.pts||{};let t='';
  for(let i=0;i<=n;i++){t+=`<line x1="${pad+i*c}" y1="10" x2="${pad+i*c}" y2="${10+n*c}" stroke="#BFD3DA"/><line x1="${pad}" y1="${10+i*c}" x2="${pad+n*c}" y2="${10+i*c}" stroke="#BFD3DA"/>`;
   t+=`<text x="${pad+i*c}" y="${10+n*c+18}" font-size="12" font-weight="700" text-anchor="middle" fill="#16323A" font-family="Nunito,Arial">${i}</text><text x="${pad-8}" y="${10+n*c-i*c+4}" font-size="12" font-weight="700" text-anchor="end" fill="#16323A" font-family="Nunito,Arial">${i?i:''}</text>`}
  t+=`<path d="M${pad} 6V${10+n*c}H${pad+n*c+6}" stroke="#16323A" stroke-width="2" fill="none"/>`;
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const on=pts[i+','+j];t+=`<circle data-act="cpt" data-p="${i},${j}" cx="${pad+i*c}" cy="${10+n*c-j*c}" r="${on?6:12}" fill="${on?'#D7263D':'transparent'}"/>`;if(on)t+=`<text x="${pad+i*c+8}" y="${10+n*c-j*c-8}" font-size="12" font-weight="800" fill="#D7263D" font-family="Nunito,Arial" pointer-events="none">(${i}, ${j})</text>`}
  return {w,h,svg:`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="8" fill="rgba(255,255,255,.92)"/>${t}</svg>`}},
 dice(o){const v=o.v||1,s=74,P={1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[3,1],[1,3],[3,3]],5:[[1,1],[3,1],[2,2],[1,3],[3,3]],6:[[1,1],[3,1],[1,2],[3,2],[1,3],[3,3]]}[v];
  return {w:s,h:s,svg:`<svg width="${s}" height="${s}" data-act="roll"><rect x="2" y="2" width="${s-4}" height="${s-4}" rx="14" fill="#fff" stroke="#16323A" stroke-width="3"/>${P.map(([x,y])=>`<circle cx="${x*s/4}" cy="${y*s/4}" r="7" fill="#16323A"/>`).join('')}</svg>`}},
 counter(o){return {w:44,h:44,svg:`<svg width="44" height="44" data-act="flip"><circle cx="22" cy="22" r="19" fill="${o.c?'#FFC93C':'#E8463A'}" stroke="${o.c?'#A77B00':'#8E1F17'}" stroke-width="2.5"/></svg>`}}
};
const SHAPES=[['square','Square'],['rect','Rectangle'],['circle','Circle'],['semi','Semicircle'],['tri','Equilateral triangle'],['isos','Isosceles triangle'],['rtri','Right-angled triangle'],['scal','Scalene triangle'],['rhom','Rhombus'],['para','Parallelogram'],['trap','Trapezium'],['kite','Kite'],['pent','Pentagon'],['hex','Hexagon'],['oct','Octagon']];
const ROT={ruler:1,protractor:1,setsq:1,shape:1,nline:1,fbar:1};

function mount(host,opts){css();opts=opts||{};const mode=opts.mode==='paper'?'paper':'board';
 const st={items:[],shade:{},objs:[],grid:opts.grid==='small'?'small':'big',axes:0};
 if(opts.state){try{Object.assign(st,JSON.parse(JSON.stringify(opts.state)))}catch(e){}}
 let tool=mode==='paper'?'line':'pencil',col=COLS[0],size=mode==='paper'?3:4,hist=[],fut=[],sel=null,building=null,drawing=null,menu=null;
 const W=document.createElement('div');W.className='mlbw'+(opts.compact?' mlbcmp':'');host.innerHTML='';host.appendChild(W);
 const bar=document.createElement('div');bar.className='mlbbar';W.appendChild(bar);
 const stage=document.createElement('div');stage.className='mlbstage';W.appendChild(stage);
 const bg=document.createElement('canvas'),ink=document.createElement('canvas'),objs=document.createElement('div');objs.className='mlbobjs';
 stage.appendChild(bg);stage.appendChild(ink);stage.appendChild(objs);
 const badge=document.createElement('div');badge.className='mlbbadge';badge.style.display='none';stage.appendChild(badge);
 const hint=document.createElement('div');hint.className='mlbhint';hint.style.display='none';stage.appendChild(hint);
 const bx=bg.getContext('2d'),ix=ink.getContext('2d');let SW=0,SH=0,DPR=1;
 const cell=()=>mode==='paper'?(st.grid==='small'?CM/2:CM):CM;
 function snap(p){if(mode!=='paper')return p;const c=cell();return [Math.round(p[0]/c)*c,Math.round(p[1]/c)*c]}
 function origin(){const c=cell();if(st.axes===2)return [Math.round(SW/2/c)*c,Math.round(SH/2/c)*c];return [2*c,Math.floor(SH/c-2)*c]}
 const snapState=()=>JSON.stringify({items:st.items,shade:st.shade,objs:st.objs,grid:st.grid,axes:st.axes});
 function push(){hist.push(snapState());if(hist.length>80)hist.shift();fut=[]}
 function changed(){redraw();renderObjs();updBadge();if(opts.onChange)try{opts.onChange(getState())}catch(e){}}
 function restore(s){const o=JSON.parse(s);st.items=o.items;st.shade=o.shade;st.objs=o.objs;st.grid=o.grid;st.axes=o.axes;sel=null;drawBg();changed();buildBar()}
 function resize(){const r=stage.getBoundingClientRect();SW=Math.max(1,Math.round(r.width));SH=Math.max(1,Math.round(r.height));DPR=Math.min(2,window.devicePixelRatio||1);
  for(const c of [bg,ink]){c.width=SW*DPR;c.height=SH*DPR;c.style.width=SW+'px';c.style.height=SH+'px'}
  bx.setTransform(DPR,0,0,DPR,0,0);ix.setTransform(DPR,0,0,DPR,0,0);drawBg();redraw()}
 function drawBg(){bx.clearRect(0,0,SW,SH);bx.fillStyle='#fff';bx.fillRect(0,0,SW,SH);if(mode!=='paper')return;const c=cell();
  bx.lineWidth=1;bx.strokeStyle=st.grid==='small'?'#CFE3EE':'#B9D7E6';bx.beginPath();for(let x=0;x<=SW;x+=c){bx.moveTo(x+.5,0);bx.lineTo(x+.5,SH)}for(let y=0;y<=SH;y+=c){bx.moveTo(0,y+.5);bx.lineTo(SW,y+.5)}bx.stroke();
  if(st.grid==='small'){bx.strokeStyle='#9FC6DA';bx.beginPath();for(let x=0;x<=SW;x+=CM){bx.moveTo(x+.5,0);bx.lineTo(x+.5,SH)}for(let y=0;y<=SH;y+=CM){bx.moveTo(0,y+.5);bx.lineTo(SW,y+.5)}bx.stroke()}
  if(st.axes){const [ox,oy]=origin();bx.strokeStyle='#16323A';bx.lineWidth=2;bx.beginPath();bx.moveTo(st.axes===2?0:ox,oy);bx.lineTo(SW,oy);bx.moveTo(ox,st.axes===2?SH:oy);bx.lineTo(ox,0);bx.stroke();
   bx.fillStyle='#16323A';bx.font='700 12px Nunito,Arial';const stp=st.grid==='small'?2:1;
   for(let i=-60;i<=60;i++){if(i%stp)continue;const x=ox+i*c,y=oy-i*c;if(st.axes===1&&i<0)continue;if(i===0){bx.textAlign='right';bx.fillText('0',ox-4,oy+14);continue}
    if(x>0&&x<SW){bx.textAlign='center';bx.fillText(i,x,oy+15);bx.beginPath();bx.moveTo(x,oy-4);bx.lineTo(x,oy+4);bx.stroke()}
    if(y>0&&y<SH){bx.textAlign='right';bx.fillText(i,ox-6,y+4);bx.beginPath();bx.moveTo(ox-4,y);bx.lineTo(ox+4,y);bx.stroke()}}
   bx.textAlign='left';bx.font='800 14px Nunito,Arial';bx.fillText('x',SW-14,oy-8);bx.fillText('y',ox+8,14)}}
 function coordOf(p){const [ox,oy]=origin(),c=cell();return [Math.round((p[0]-ox)/c),Math.round((oy-p[1])/c)]}
 function strokePath(ctx,it){const p=it.p;if(!p.length)return;ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);if(p.length===1){ctx.lineTo(p[0][0]+.1,p[0][1]+.1)}else{for(let i=1;i<p.length-1;i++){const mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;ctx.quadraticCurveTo(p[i][0],p[i][1],mx,my)}ctx.lineTo(p[p.length-1][0],p[p.length-1][1])}ctx.stroke()}
 function drawItem(ctx,it,ghost){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=ghost?.6:1;
  if(it.k==='s'){if(it.t==='eraser'){ctx.globalCompositeOperation='destination-out';ctx.strokeStyle='#000';ctx.lineWidth=it.w}else if(it.t==='hl'){ctx.globalAlpha=.35;ctx.strokeStyle=it.c;ctx.lineWidth=it.w*4;ctx.lineCap='butt'}else{ctx.strokeStyle=it.c;ctx.lineWidth=it.t==='marker'?it.w*2:it.w}strokePath(ctx,it)}
  else if(it.k==='l'||it.k==='m'){ctx.strokeStyle=it.k==='m'?'#D7263D':it.c;ctx.lineWidth=it.k==='m'?3:it.w;if(it.k==='m')ctx.setLineDash([10,7]);ctx.beginPath();ctx.moveTo(it.a[0],it.a[1]);ctx.lineTo(it.b[0],it.b[1]);ctx.stroke();ctx.setLineDash([]);
   if(it.k==='l'&&!ghost&&mode==='paper'){ctx.fillStyle=it.c;for(const q of [it.a,it.b]){ctx.beginPath();ctx.arc(q[0],q[1],3,0,7);ctx.fill()}}}
  else if(it.k==='p'){ctx.strokeStyle=it.c;ctx.lineWidth=it.w;ctx.beginPath();it.pts.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));if(it.closed){ctx.closePath();ctx.fillStyle=it.fill||'rgba(20,169,214,.12)';ctx.fill()}ctx.stroke();ctx.fillStyle=it.c;for(const q of it.pts){ctx.beginPath();ctx.arc(q[0],q[1],3.5,0,7);ctx.fill()}
   if(st.axes&&it.closed){ctx.font='800 12px Nunito,Arial';ctx.fillStyle=it.c;for(const q of it.pts){const [x,y]=coordOf(q);ctx.fillText(`(${x}, ${y})`,q[0]+6,q[1]-6)}}}
  else if(it.k==='c'){ctx.strokeStyle=it.c;ctx.lineWidth=it.w;ctx.beginPath();ctx.arc(it.o[0],it.o[1],it.r,0,Math.PI*2);ctx.stroke();ctx.fillStyle=it.c;ctx.beginPath();ctx.arc(it.o[0],it.o[1],3,0,7);ctx.fill()}
  else if(it.k==='t'&&it.g){ctx.fillStyle=it.c;ctx.font=`700 ${Math.round(it.cs*.66)}px Nunito,Arial`;ctx.textAlign='center';ctx.textBaseline='middle';[...it.s].forEach((ch,k)=>{if(ch!==' ')ctx.fillText(ch,it.x+k*it.cs+it.cs/2,it.y+it.cs/2+1)})}
  else if(it.k==='t'){ctx.fillStyle=it.c;ctx.font=`700 ${it.z||24}px Nunito,Arial`;ctx.textBaseline='middle';ctx.fillText(it.s,it.x,it.y)}
  ctx.restore()}
 function redraw(){ix.clearRect(0,0,SW,SH);if(mode==='paper'){const c=cell();for(const k in st.shade){const [i,j]=k.split(',').map(Number);ix.fillStyle=FILLS[st.shade[k]||0];ix.fillRect(i*c+1,j*c+1,c-1,c-1)}}
  for(const it of st.items)drawItem(ix,it);
  if(drawing&&drawing.preview)drawItem(ix,drawing.preview,true);
  if(building&&building.pts.length){const it={k:'p',pts:building.pts.concat(building.hover?[building.hover]:[]),c:col,w:size,closed:false};drawItem(ix,it,true);ix.save();ix.strokeStyle='#14A9D6';ix.lineWidth=2;ix.beginPath();ix.arc(building.pts[0][0],building.pts[0][1],9,0,7);ix.stroke();ix.restore()}}
 function updBadge(){if(mode!=='paper'){badge.style.display='none';return}const n=Object.keys(st.shade).length;badge.style.display=n?'':'none';badge.textContent=`Shaded: ${n} square${n===1?'':'s'}`}
 function showHint(t){if(!t){hint.style.display='none';return}hint.textContent=t;hint.style.display=''}
 /* ---------- toolbar ---------- */
 function btn(id,icon,label,on,extra){return `<button class="mlbb${on?' on':''}${extra?' '+extra:''}${['undo','redo','clear','full','png'].includes(id)?' mlbico':''}" data-b="${id}" title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${on?'true':'false'}">${SVGI[icon]||''}<span class="mlblt">${esc(label)}</span></button>`}
 function buildBar(){let h='';const T=(id,ic,l)=>btn(id,ic,l,tool===id);
  if(mode==='paper'){h+=T('line','line','Line')+T('poly','poly','Shape')+T('circle','circle','Circle')+T('shade','shade','Shade')+T('mirror','mirror','Mirror line')+T('pencil','pencil','Pencil')+T('text','text','Write')+T('eraser','eraser','Rubber')}
  else h+=T('pencil','pencil','Pencil')+T('marker','marker','Marker')+T('hl','hl','Highlighter')+T('eraser','eraser','Rubber')+T('text','text','Write');
  h+='<span class="mlbsep"></span>'+COLS.map(c=>`<button class="mlbc${c===col?' on':''}" data-c="${c}" style="background:${c}" aria-label="Colour"></button>`).join('');
  h+='<span class="mlbsep"></span>'+[2,4,7].map(s=>`<button class="mlbsz${size===s?' on':''}" data-s="${s}" aria-label="Thickness ${s}"><i style="width:${s+3}px;height:${s+3}px"></i></button>`).join('');
  h+='<span class="mlbsep"></span>'+btn('tools','tools','Maths tools',false,'acc');
  if(mode==='paper'){h+=`<button class="mlbb" data-b="grid" title="Change squares">${st.grid==='big'?'Big squares':'Small squares'}</button>`+btn('axes','axes',st.axes===0?'Axes':st.axes===1?'Axes: 1 quadrant':'Axes: 4 quadrants',st.axes>0)+btn('reflect','reflect','Reflect',false)}
  h+='<span class="mlbsep"></span>'+btn('undo','undo','Undo')+btn('redo','redo','Redo')+btn('clear','trash','Clear');
  if(!opts.compact&&(W.requestFullscreen||W.webkitRequestFullscreen))h+=btn('full','full','Full screen');
  if(!opts.compact)h+=btn('png','save','Save picture');
  bar.innerHTML=h;
  bar.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;if(tool==='eraser')tool=mode==='paper'?'line':'pencil';buildBar()});
  bar.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{size=+b.dataset.s;buildBar()});
  bar.querySelectorAll('[data-b]').forEach(b=>b.onclick=e=>act(b.dataset.b,b,e))}
 function act(id,b){if(['pencil','marker','hl','eraser','text','line','poly','circle','shade','mirror'].includes(id)){finishPoly();tool=id;buildBar();
   showHint({poly:'Tap the dots to make the corners. Tap the first dot again to close the shape.',line:'Drag from one dot to another.',circle:'Drag from the centre outwards.',shade:'Tap squares to shade them. Tap again to unshade.',mirror:'Drag to draw the mirror line, then draw a shape and tap Reflect.',eraser:mode==='paper'?'Tap or drag over a line to rub it out.':''}[id]||'');if(hint.style.display!=='none')setTimeout(()=>{if(tool===id)showHint('')},5000);return}
  if(id==='undo'){finishPoly();if(!hist.length)return;fut.push(snapState());restore(hist.pop());return}
  if(id==='redo'){if(!fut.length)return;hist.push(snapState());restore(fut.pop());return}
  if(id==='clear'){if(!st.items.length&&!st.objs.length&&!Object.keys(st.shade).length)return;if(!confirm('Clear everything on this page?'))return;push();st.items=[];st.objs=[];st.shade={};building=null;changed();return}
  if(id==='grid'){push();const ns={};for(const k in st.shade){const [i,j]=k.split(',').map(Number);if(st.grid==='big'){for(const a of [0,1])for(const b of [0,1])ns[(2*i+a)+','+(2*j+b)]=st.shade[k]}else ns[Math.floor(i/2)+','+Math.floor(j/2)]=st.shade[k]}st.shade=ns;st.grid=st.grid==='big'?'small':'big';drawBg();changed();buildBar();return}
  if(id==='axes'){push();st.axes=(st.axes+1)%3;drawBg();changed();buildBar();return}
  if(id==='reflect'){reflect();return}
  if(id==='tools'){toggleMenu(b);return}
  if(id==='full'){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{(W.requestFullscreen||W.webkitRequestFullscreen).call(W)}return}
  if(id==='png'){savePng();return}}
 function savePng(){const c=document.createElement('canvas');c.width=bg.width;c.height=bg.height;const x=c.getContext('2d');x.drawImage(bg,0,0);x.drawImage(ink,0,0);
  const sv=[...objs.querySelectorAll('.mlbo')];let left=sv.length;const done=()=>{const a=document.createElement('a');a.download=(mode==='paper'?'maths-paper':'whiteboard')+'.png';a.href=c.toDataURL('image/png');a.click()};
  if(!left){done();return}
  sv.forEach(el=>{const o=st.objs.find(q=>q.id===el.dataset.id),svg=el.querySelector('svg');if(!o||!svg){if(--left===0)done();return}const img=new Image();const s=new XMLSerializer().serializeToString(svg);img.onload=()=>{x.save();x.scale(DPR,DPR);const w=svg.width.baseVal.value,h=svg.height.baseVal.value;x.translate(o.x+w/2,o.y+h/2);x.rotate((o.r||0)*Math.PI/180);x.scale(o.sc||1,o.sc||1);x.drawImage(img,-w/2,-h/2);x.restore();if(--left===0)done()};img.onerror=()=>{if(--left===0)done()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.includes('xmlns')?s:s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'))})}
 function toggleMenu(b){if(menu){menu.remove();menu=null;return}menu=document.createElement('div');menu.className='mlbmenu';
  const B=(t,l)=>`<button data-add="${t}">${esc(l)}</button>`;
  let h=`<h4>Measure</h4><div class="mlbg">${B('ruler','Ruler')}${B('protractor','Protractor')}${B('setsq','Set square')}</div>`;
  if(mode==='board')h+=`<h4>Number</h4><div class="mlbg">${B('nline','Number line')}${B('hsq','Hundred square')}${B('pv','Place value chart')}${B('b10:o','Base 10: one')}${B('b10:t','Base 10: ten')}${B('b10:h','Base 10: hundred')}${B('b10:th','Base 10: thousand')}${B('counter','Counters')}${B('dice','Dice')}</div><h4>Fractions, time and graphs</h4><div class="mlbg">${B('fbar','Fraction bar')}${B('fwall','Fraction wall')}${B('clock','Clock')}${B('cgrid','Coordinate grid')}</div>`;
  else h+=`<h4>Number</h4><div class="mlbg">${B('nline','Number line')}</div>`;
  h+=`<h4>2D shapes</h4><div class="mlbg">${SHAPES.map(s=>B('shape:'+s[0],s[1])).join('')}</div>`;
  menu.innerHTML=h;stage.appendChild(menu);menu.style.left='8px';menu.style.top='8px';menu.style.maxHeight=(SH-16)+'px';menu.style.overflow='auto';
  menu.querySelectorAll('[data-add]').forEach(x=>x.onclick=()=>{addObj(x.dataset.add);menu.remove();menu=null})}
 function addObj(t){push();const cx=SW/2,cy=SH/2;let o={id:nid(),type:t,x:0,y:0,r:0};
  if(t.startsWith('b10:')){o.type='b10';o.k=t.split(':')[1]}else if(t.startsWith('shape:')){o.type='shape';o.sh=t.split(':')[1];o.s=mode==='paper'?cell()*3:120;o.f=Math.floor(Math.random()*FILLS.length)}
  if(t==='nline'){o.a=0;o.b=10;o.s=1}if(t==='pv'){o.cols=['H','T','O'];o.n={}}if(t==='fbar'){o.d=4;o.on={};o.w=opts.compact?300:480}if(t==='clock'){o.m=180}if(t==='ruler'){o.len=opts.compact||SW<720?10:15}if(t==='dice'){o.v=1+Math.floor(Math.random()*6)}if(t==='hsq'&&opts.compact)o.cs=26;
  if(t==='fwall'){const ds=[1,2,3,4,5,6,8,10,12],w=opts.compact?300:480;ds.forEach((d,i)=>{st.objs.push({id:nid(),type:'fbar',d,on:{},w,x:20,y:16+i*60,r:0})});changed();return}
  if(t==='counter'){for(let i=0;i<5;i++)st.objs.push({id:nid(),type:'counter',c:0,x:cx-130+i*52,y:cy-22,r:0});changed();return}
  const d=R[o.type](o);o.x=Math.max(4,Math.round(cx-d.w/2));o.y=Math.max(4,Math.round(cy-d.h/2));if(t==='b10:o'||t==='b10:t'){o.x+=Math.round(Math.random()*60-30);o.y+=Math.round(Math.random()*40-20)}
  st.objs.push(o);sel=o.id;changed()}
 /* ---------- maths tools on the page ---------- */
 function renderObjs(){const have=new Map([...objs.children].map(e=>[e.dataset.id,e]));
  for(const o of st.objs){let el=have.get(o.id);have.delete(o.id);const d=R[o.type]?R[o.type](o):null;if(!d)continue;
   const key=JSON.stringify(o)+(sel===o.id);if(el&&el.dataset.k===key)continue;
   if(!el){el=document.createElement('div');el.className='mlbo';el.dataset.id=o.id;objs.appendChild(el);bindObj(el)}
   el.dataset.k=key;el.classList.toggle('sel',sel===o.id);el.style.left=o.x+'px';el.style.top=o.y+'px';el.style.width=d.w+'px';el.style.height=d.h+'px';
   el.style.transform=`rotate(${o.r||0}deg) scale(${o.sc||1})`;el.style.transformOrigin='50% 50%';
   el.innerHTML=d.svg+`<button class="mlbh" data-h="x" style="right:-12px;top:-12px" aria-label="Remove">✕</button>`+(ROT[o.type]?`<button class="mlbh" data-h="rot" style="left:-12px;top:-12px" aria-label="Turn">⟳</button>`:'')+(d.gear?`<button class="mlbh" data-h="gear" style="right:-12px;bottom:-12px" aria-label="Change">⚙</button>`:'')+(d.scale?`<button class="mlbh" data-h="scale" style="left:-12px;bottom:-12px" aria-label="Resize">⤡</button>`:'')}
  for(const el of have.values())el.remove()}
 function objOf(el){return st.objs.find(o=>o.id===el.dataset.id)}
 function bindObj(el){el.addEventListener('pointerdown',e=>{const o=objOf(el);if(!o)return;e.stopPropagation();
   if(menu){menu.remove();menu=null}
   const h=e.target.closest('[data-h]'),a=e.target.closest('[data-act]');const sr=stage.getBoundingClientRect();
   if(sel!==o.id){sel=o.id;el.classList.add('sel');objs.querySelectorAll('.mlbo.sel').forEach(x=>{if(x!==el)x.classList.remove('sel')})}
   if(h&&h.dataset.h==='x'){push();st.objs=st.objs.filter(q=>q!==o);sel=null;changed();return}
   if(h&&h.dataset.h==='gear'){gear(o);return}
   const dd=R[o.type](o),ccx=o.x+dd.w/2,ccy=o.y+dd.h/2;
   if(h&&h.dataset.h==='rot'){push();const a0=Math.atan2(e.clientY-sr.top-ccy,e.clientX-sr.left-ccx)*180/Math.PI,r0=o.r||0;drag(e,ev=>{const a1=Math.atan2(ev.clientY-sr.top-ccy,ev.clientX-sr.left-ccx)*180/Math.PI;let r=r0+a1-a0;if(!ev.shiftKey){const s=Math.round(r/15)*15;if(Math.abs(s-r)<4)r=s}o.r=Math.round(r*10)/10;renderObjs()},()=>changed());return}
   if(h&&h.dataset.h==='scale'){push();const d0=Math.hypot(e.clientX-sr.left-ccx,e.clientY-sr.top-ccy),s0=o.sc||1;drag(e,ev=>{const d1=Math.hypot(ev.clientX-sr.left-ccx,ev.clientY-sr.top-ccy);o.sc=Math.max(.3,Math.min(4,Math.round(s0*d1/d0*100)/100));renderObjs()},()=>changed());return}
   if(a){const k=a.dataset.act;
    if(k==='mhand'||k==='hhand'){push();drag(e,ev=>{let ang=Math.atan2(ev.clientX-sr.left-ccx,-(ev.clientY-sr.top-ccy))*180/Math.PI;ang=(ang-(o.r||0)+720)%360;
      if(k==='mhand'){const nm=Math.round(ang/6)%60,old=o.m%60;let hrs=Math.floor(o.m/60);if(old>45&&nm<15)hrs++;if(old<15&&nm>45)hrs--;o.m=((hrs*60+nm)%720+720)%720}else{const hm=Math.round(ang/0.5);o.m=Math.round(hm/5)*5%720}renderObjs()},()=>changed());return}
    let moved=false;const x0=e.clientX,y0=e.clientY;drag(e,ev=>{if(Math.abs(ev.clientX-x0)+Math.abs(ev.clientY-y0)>8)moved=true},()=>{if(moved)return;push();
     if(k==='hsq'){o.on=o.on||{};const n=a.dataset.n;o.on[n]=((o.on[n]||0)+1)%5;if(!o.on[n])delete o.on[n]}
     else if(k==='pvadd'){o.n=o.n||{};o.n[a.dataset.k]=Math.min(18,(o.n[a.dataset.k]||0)+1)}
     else if(k==='pvrm'){o.n[a.dataset.k]=Math.max(0,(o.n[a.dataset.k]||0)-1)}
     else if(k==='fseg'){o.on=o.on||{};o.on[a.dataset.i]=!o.on[a.dataset.i]}
     else if(k==='cpt'){o.pts=o.pts||{};const p=a.dataset.p;if(o.pts[p])delete o.pts[p];else o.pts[p]=1}
     else if(k==='roll'){o.v=1+Math.floor(Math.random()*6)}
     else if(k==='flip'){o.c=o.c?0:1}
     changed()});return}
   push();const ox=o.x,oy=o.y,x0=e.clientX,y0=e.clientY;let moved=false;el.style.cursor='grabbing';
   drag(e,ev=>{moved=true;o.x=Math.round(ox+ev.clientX-x0);o.y=Math.round(oy+ev.clientY-y0);el.style.left=o.x+'px';el.style.top=o.y+'px'},()=>{el.style.cursor='';if(!moved)hist.pop();changed()})})}
 function drag(e,mv,up){const id=e.pointerId;const m=ev=>{if(ev.pointerId!==id)return;ev.preventDefault();mv(ev)},u=ev=>{if(ev.pointerId!==id)return;window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',u);window.removeEventListener('pointercancel',u);up(ev)};window.addEventListener('pointermove',m,{passive:false});window.addEventListener('pointerup',u);window.addEventListener('pointercancel',u)}
 function gear(o){const f=document.createElement('div');f.className='mlbform';let h='';
  if(o.type==='nline')h=`<label>Start</label><input type="number" step="any" id="lf1" value="${o.a}"><label>End</label><input type="number" step="any" id="lf2" value="${o.b}"><label>Count in steps of</label><input type="number" step="any" id="lf3" value="${o.s}">`;
  else if(o.type==='pv')h=`<label>Columns</label><select id="lf1">${PVSETS.map((s,i)=>`<option value="${i}" ${s.join()===o.cols.join()?'selected':''}>${s.join(' ').replace('O t','O . t')}</option>`).join('')}</select>`;
  else if(o.type==='fbar')h=`<label>Equal parts</label><input type="number" min="1" max="16" id="lf1" value="${o.d}"><label><input type="checkbox" id="lf2" ${o.lab!==0?'checked':''} style="width:auto"> Show labels</label>`;
  else if(o.type==='clock')h=`<label><input type="checkbox" id="lf1" ${o.dig?'checked':''} style="width:auto"> Show digital time</label>`;
  else if(o.type==='shape')h=`<label>Colour</label><select id="lf1">${['Yellow','Blue','Red','Green','Purple'].map((c,i)=>`<option value="${i}" ${(o.f||0)===i?'selected':''}>${c}</option>`).join('')}</select>`;
  f.innerHTML=h+`<div class="mlbrow"><button class="mlbb" id="lfc">Cancel</button><button class="mlbb on" id="lfo">OK</button></div>`;stage.appendChild(f);
  f.style.left=Math.max(8,Math.min(SW-240,o.x))+'px';f.style.top=Math.max(8,Math.min(SH-230,o.y))+'px';
  f.querySelector('#lfc').onclick=()=>f.remove();
  f.querySelector('#lfo').onclick=()=>{push();const v=i=>f.querySelector('#lf'+i);
   if(o.type==='nline'){const a=parseFloat(v(1).value),b=parseFloat(v(2).value),s=parseFloat(v(3).value);if(isFinite(a)&&isFinite(b)&&s>0&&b>a&&(b-a)/s<=40){o.a=a;o.b=b;o.s=s}else{alert('Check the numbers: the end must be bigger than the start, with no more than 40 steps.');hist.pop();return}}
   if(o.type==='pv'){o.cols=PVSETS[+v(1).value]}
   if(o.type==='fbar'){const d=parseInt(v(1).value);if(d>=1&&d<=16){o.d=d;o.on={}}o.lab=v(2).checked?1:0}
   if(o.type==='clock'){o.dig=v(1).checked?1:0}
   if(o.type==='shape'){o.f=+v(1).value}
   f.remove();changed()}}
 /* ---------- drawing on the page ---------- */
 function pt(e){const r=stage.getBoundingClientRect();return [Math.round((e.clientX-r.left)*10)/10,Math.round((e.clientY-r.top)*10)/10]}
 function finishPoly(){if(building){if(building.pts.length>=2){st.items.push({k:'p',pts:building.pts,c:col,w:size,closed:false})}building=null;redraw();if(opts.onChange)opts.onChange(getState())}}
 function hitItem(p){for(let i=st.items.length-1;i>=0;i--){const it=st.items[i];let d=1e9;
   if(it.k==='s')for(let j=0;j<it.p.length;j++)d=Math.min(d,j?segD(p,it.p[j-1],it.p[j]):dist(p,it.p[0]));
   else if(it.k==='l'||it.k==='m')d=segD(p,it.a,it.b);
   else if(it.k==='p'){const q=it.closed?it.pts.concat([it.pts[0]]):it.pts;for(let j=1;j<q.length;j++)d=Math.min(d,segD(p,q[j-1],q[j]))}
   else if(it.k==='c')d=Math.abs(dist(p,it.o)-it.r);
   else if(it.k==='t'&&it.g)d=(p[0]>=it.x&&p[0]<=it.x+[...it.s].length*it.cs&&p[1]>=it.y&&p[1]<=it.y+it.cs)?0:1e9;
   else if(it.k==='t')d=(p[0]>it.x-6&&p[0]<it.x+it.s.length*14+6&&Math.abs(p[1]-it.y)<16)?0:1e9;
   if(d<12)return i}return -1}
 ink.addEventListener('pointerdown',e=>{if(menu){menu.remove();menu=null}if(sel){sel=null;renderObjs()}stage.querySelectorAll('.mlbform').forEach(f=>f.remove());
  e.preventDefault();const p=pt(e);
  if(tool==='text'){textAt(p);return}
  if(mode==='paper'&&tool==='eraser'){push();let any=false;const er=q=>{const i=hitItem(q);if(i>=0){st.items.splice(i,1);any=true;redraw()}};er(p);drag(e,ev=>er(pt(ev)),()=>{if(!any)hist.pop();changed()});return}
  if(mode==='paper'&&tool==='shade'){push();const c=cell(),k=Math.floor(p[0]/c)+','+Math.floor(p[1]/c),on=!(k in st.shade),fi=Math.max(0,COLS.indexOf(col))%FILLS.length;const sh=q=>{const kk=Math.floor(q[0]/c)+','+Math.floor(q[1]/c);if(on)st.shade[kk]=fi;else delete st.shade[kk];redraw();updBadge()};sh(p);drag(e,ev=>sh(pt(ev)),()=>changed());return}
  if(mode==='paper'&&tool==='poly'){const q=snap(p);if(!building){building={pts:[q]};redraw();return}
   if(building.pts.length>=3&&dist(q,building.pts[0])<1){push();st.items.push({k:'p',pts:building.pts,c:col,w:size,closed:true});building=null;changed();return}
   const last=building.pts[building.pts.length-1];if(dist(q,last)<1){if(building.pts.length>=2){push();st.items.push({k:'p',pts:building.pts,c:col,w:size,closed:false});building=null;changed()}return}
   building.pts.push(q);redraw();return}
  if(mode==='paper'&&(tool==='line'||tool==='mirror')){const a=snap(p);drawing={preview:{k:tool==='mirror'?'m':'l',a,b:a,c:col,w:size}};redraw();
   drag(e,ev=>{drawing.preview.b=snap(pt(ev));redraw()},()=>{const it=drawing.preview;drawing=null;if(dist(it.a,it.b)>1){push();if(it.k==='m')st.items=st.items.filter(x=>x.k!=='m');st.items.push(it)}changed()});return}
  if(mode==='paper'&&tool==='circle'){const o=snap(p),c=cell()/2;drawing={preview:{k:'c',o,r:0,c:col,w:size}};drag(e,ev=>{drawing.preview.r=Math.round(dist(o,pt(ev))/c)*c;redraw()},()=>{const it=drawing.preview;drawing=null;if(it.r>0){push();st.items.push(it)}changed()});return}
  /* freehand */
  push();const it={k:'s',t:tool==='eraser'?'eraser':tool,c:col,w:tool==='eraser'?size*6+10:size,p:[p]};st.items.push(it);redraw();
  drag(e,ev=>{const evs=ev.getCoalescedEvents?ev.getCoalescedEvents():[ev];for(const q of evs){const np=pt(q),lp=it.p[it.p.length-1];if(dist(np,lp)>=1.2)it.p.push(np)}redraw()},()=>changed())});
 ink.addEventListener('pointermove',e=>{if(building&&e.pointerType==='mouse'){building.hover=snap(pt(e));redraw()}});
 function textAt(p){if(mode==='paper'){gridText(p);return}const i=document.createElement('input');i.className='mlbtxt';i.style.left=p[0]+'px';i.style.top=(p[1]-20)+'px';i.style.color=col;i.setAttribute('aria-label','Type here');stage.appendChild(i);setTimeout(()=>i.focus(),20);
  let done=false;const fin=()=>{if(done)return;done=true;const s=i.value.trim();i.remove();if(s){push();st.items.push({k:'t',x:p[0]+8,y:p[1],s,c:col,z:24});changed()}};i.onkeydown=e=>{if(e.key==='Enter')fin();if(e.key==='Escape'){i.value='';fin()}};i.onblur=fin}
 function gridText(p){const c=cell(),x=Math.floor(p[0]/c)*c,y=Math.floor(p[1]/c)*c,fs=Math.round(c*.66),ff=`700 ${fs}px "Courier New",Courier,monospace`;
  const m=document.createElement('canvas').getContext('2d');m.font=ff;const cw=m.measureText('0').width,gap=Math.max(0,c-cw),n=Math.max(1,Math.floor((SW-x)/c));
  const i=document.createElement('input');i.className='mlbtxt mlbgt';i.maxLength=n;i.setAttribute('aria-label','Type here. Each number or letter goes in its own square.');
  Object.assign(i.style,{left:x+'px',top:y+'px',height:c+'px',width:Math.min(n*c,Math.max(c*6,c))+'px',font:ff,letterSpacing:gap+'px',paddingLeft:(gap/2)+'px',color:col,lineHeight:c+'px'});
  stage.appendChild(i);i.focus();setTimeout(()=>{if(document.activeElement!==i)i.focus()},30);i.oninput=()=>{i.style.width=Math.min(n*c,Math.max(c*6,(i.value.length+2)*c))+'px'};
  let done=false;const fin=()=>{if(done)return;done=true;const s=i.value.replace(/\s+$/,'');i.remove();if(s.trim()){push();st.items.push({k:'t',g:1,x,y,s,c:col,cs:c});changed()}};
  i.onkeydown=e=>{if(e.key==='Enter')fin();if(e.key==='Escape'){i.value='';fin()}};i.onblur=fin}
 function reflect(){const m=st.items.find(x=>x.k==='m');if(!m){alert('First draw a mirror line with the Mirror line tool.');return}
  const [a,b]=[m.a,m.b],dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;const rf=q=>{const t=((q[0]-a[0])*dx+(q[1]-a[1])*dy)/L,px=a[0]+t*dx,py=a[1]+t*dy;return [Math.round((2*px-q[0])*10)/10,Math.round((2*py-q[1])*10)/10]};
  const src=st.items.filter(x=>x.k!=='m'&&x.k!=='t'&&!x.ref&&!(x.k==='s'&&x.t==='eraser'));if(!src.length){alert('Draw a shape or line first, then tap Reflect.');return}
  push();st.items=st.items.filter(x=>!x.ref);for(const it of src){const c=JSON.parse(JSON.stringify(it));c.ref=1;c.c='#7B3FC4';if(c.k==='s')c.p=c.p.map(rf);if(c.k==='l'){c.a=rf(c.a);c.b=rf(c.b)}if(c.k==='p'){c.pts=c.pts.map(rf);c.fill='rgba(123,63,196,.12)'}if(c.k==='c')c.o=rf(c.o);st.items.push(c)}changed()}
 function getState(){return JSON.parse(snapState())}
 function setState(s){Object.assign(st,{items:[],shade:{},objs:[]},JSON.parse(JSON.stringify(s||{})));hist=[];fut=[];drawBg();changed();buildBar()}
 const ro=window.ResizeObserver?new ResizeObserver(()=>resize()):null;if(ro)ro.observe(stage);window.addEventListener('resize',resize);
 const kd=e=>{if(!document.body.contains(W)){window.removeEventListener('keydown',kd);return}if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();act(e.shiftKey?'redo':'undo')}if((e.key==='Delete'||e.key==='Backspace')&&sel){push();st.objs=st.objs.filter(o=>o.id!==sel);sel=null;changed()}if(e.key==='Escape')finishPoly()};window.addEventListener('keydown',kd);
 buildBar();if(opts.view){bar.style.display='none';stage.style.pointerEvents='none';W.classList.add('mlbview')}requestAnimationFrame(()=>{resize();renderObjs();updBadge()});
 return {el:W,getState,setState,clear(){push();st.items=[];st.objs=[];st.shade={};changed()},destroy(){if(ro)ro.disconnect();window.removeEventListener('resize',resize);window.removeEventListener('keydown',kd);host.innerHTML=''},isEmpty(){return !st.items.length&&!st.objs.length&&!Object.keys(st.shade).length}}}
/* ---------- reading the answer from the child's working ---------- */
/* typed text (Write tool): bottom line of text */
function readText(state){const it=((state||{}).items||[]).filter(x=>x&&x.k==='t'&&x.s);if(!it.length)return null;const E=[];
 it.forEach(t=>{if(t.g){const c=t.cs||40;[...t.s].forEach((ch,j)=>E.push({x:t.x+j*c,y:t.y+c/2,ch,tol:c/2}))}else E.push({x:t.x,y:t.y-8,ch:t.s,tol:16})});
 const my=Math.max(...E.map(e=>e.y));const row=E.filter(e=>my-e.y<e.tol).sort((a,b)=>a.x-b.x);
 let v=row.map(e=>e.ch).join('').replace(/\s+/g,'').replace(/^=+/,'').replace(/^ans(wer)?:?/i,'');
 if(!v||v.length>24)return null;return {v,y:my}}
function readAnswer(state){const r=readText(state);return r?r.v:null}
/* handwriting (pencil or marker): split the bottom line into digits and read each one */
let NET=null,NETP=null;
function loadNet(){if(NET)return Promise.resolve(NET);if(NETP)return NETP;NETP=new Promise((res,rej)=>{const go=()=>{try{NET=window.LabDigitsNet.map(L=>{const b=atob(L.w),w=new Float32Array(b.length);for(let i=0;i<b.length;i++){let v=b.charCodeAt(i);if(v>127)v-=256;w[i]=v*L.s}return {r:L.r,c:L.c,w,b:L.b}});res(NET)}catch(e){NETP=null;rej(e)}};
 if(window.LabDigitsNet)return go();const sc=document.createElement('script');sc.src='lab-digits-net.js?v=2';sc.onload=go;sc.onerror=()=>{NETP=null;rej(new Error('net'))};document.head.appendChild(sc)});return NETP}
function predict(x){let a=x;NET.forEach((L,k)=>{const o=new Float32Array(L.c);for(let j=0;j<L.c;j++)o[j]=L.b[j];for(let i=0;i<L.r;i++){const v=a[i];if(!v)continue;const off=i*L.c;for(let j=0;j<L.c;j++)o[j]+=v*L.w[off+j]}if(k<NET.length-1)for(let j=0;j<L.c;j++)if(o[j]<0)o[j]=0;a=o});let m=0;for(let j=1;j<a.length;j++)if(a[j]>a[m])m=j;return m}
function strokeInfo(st){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9,len=0;st.p.forEach(([x,y],k)=>{if(x<x1)x1=x;if(x>x2)x2=x;if(y<y1)y1=y;if(y>y2)y2=y;if(k){const [a,b]=st.p[k-1];len+=Math.hypot(x-a,y-b)}});
 const [a,b]=st.p[0],[c,d]=st.p[st.p.length-1],ch=Math.hypot(c-a,d-b);return {st,x1,y1,x2,y2,w:x2-x1,h:y2-y1,len,ch,str:len>0?ch/len:1,ang:Math.abs(Math.atan2(d-b,c-a)*180/Math.PI)%180}}
const flat=s=>Math.min(s.ang,180-s.ang),steep=s=>flat(s)>50;
function inkChars(state){const all=((state||{}).items||[]).filter(x=>x&&x.k==='s'&&x.p&&x.p.length);const ink=all.filter(x=>x.t!=='eraser'&&x.t!=='hl');if(!ink.length)return null;
 const S=ink.map(strokeInfo);const hs=S.filter(s=>!(s.str>.85&&flat(s)<35&&s.ch>60)).map(s=>Math.max(s.h,s.w*.8)).filter(h=>h>8).sort((a,b)=>a-b),mh=hs.length?hs[hs.length>>1]:40;
 /* lines drawn under a sum (long and fairly straight) are not part of any number */
 const T=S.filter(s=>!(s.str>.85&&flat(s)<38&&s.ch>1.6*mh));if(!T.length)return null;
 const P=T.map((_,i)=>i),f=i=>P[i]===i?i:(P[i]=f(P[i])),U=(a,b)=>{P[f(a)]=f(b)};
 for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const A=T[i],B=T[j];const ox=Math.min(A.x2,B.x2)-Math.max(A.x1,B.x1),oy=Math.min(A.y2,B.y2)-Math.max(A.y1,B.y1);const mw=Math.max(4,Math.min(A.w,B.w));
  if(ox>=-3&&ox>=0.35*mw-3&&oy>-0.35*mh)U(i,j)}
 const G={};T.forEach((s,i)=>{const r=f(i);(G[r]=G[r]||[]).push(s)});
 const chars=Object.values(G).map(g=>{const c={g,x1:Math.min(...g.map(s=>s.x1)),y1:Math.min(...g.map(s=>s.y1)),x2:Math.max(...g.map(s=>s.x2)),y2:Math.max(...g.map(s=>s.y2))};const w=c.x2-c.x1,h=c.y2-c.y1,sz=Math.max(w,h);
  if(g.length===2&&g.every(s=>s.str>.8)&&g.some(s=>flat(s)<35)&&g.some(steep)&&sz<0.9*mh)c.kind='+';
  else if(g.length===1&&g[0].str>.85&&flat(g[0])<30&&sz>0.2*mh)c.kind='-';
  else if(g.length===1&&g[0].str>.85&&steep(g[0])&&h>0.45*mh)c.kind='1';
  else if(sz<0.22*mh)c.kind='.';
  else if(w<0.28*h)c.kind='1';
  else c.kind='d';return c});
 return {mh,all,chars}}
function charPixels(c,all){const w=Math.max(c.x2-c.x1,1),h=Math.max(c.y2-c.y1,1),sc=20/Math.max(w,h);
 const draw=(dx,dy)=>{const cv=document.createElement('canvas');cv.width=cv.height=28;const x=cv.getContext('2d');x.lineCap=x.lineJoin='round';x.setTransform(sc,0,0,sc,14-sc*(c.x1+w/2)+dx,14-sc*(c.y1+h/2)+dy);
  all.forEach(st=>{if(st.t==='hl')return;const own=c.g.some(s=>s.st===st);if(st.t!=='eraser'&&!own)return;x.globalCompositeOperation=st.t==='eraser'?'destination-out':'source-over';x.strokeStyle='#000';x.lineWidth=st.t==='eraser'?st.w:2.4/sc;x.beginPath();st.p.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));if(st.p.length===1)x.lineTo(st.p[0][0]+.1,st.p[0][1]);x.stroke()});
  const d=x.getImageData(0,0,28,28).data,o=new Float32Array(784);for(let i=0;i<784;i++)o[i]=d[i*4+3]/255;return o};
 let o=draw(0,0),m=0,sx=0,sy=0;for(let i=0;i<784;i++){m+=o[i];sx+=o[i]*(i%28);sy+=o[i]*Math.floor(i/28)}if(!m)return null;const dx=Math.round(14-sx/m),dy=Math.round(14-sy/m);if(dx||dy)o=draw(dx,dy);return o}
async function readInk(state){const R=inkChars(state);if(!R)return null;const {chars,mh,all}=R;
 const main=chars.filter(c=>c.kind!=='.');if(!main.length)return null;
 const low=main.reduce((a,b)=>((b.y1+b.y2)/2>(a.y1+a.y2)/2?b:a));const cy=(low.y1+low.y2)/2,lh=Math.max(low.y2-low.y1,mh*.6);
 const row=chars.filter(c=>c.kind==='.'?(c.y2<=cy+0.7*lh&&c.y1>=cy-0.1*lh):Math.abs((c.y1+c.y2)/2-cy)<0.6*lh).sort((a,b)=>a.x1-b.x1);
 if(!row.length||row.length>12)return null;if(row.some(c=>c.kind==='d'))await loadNet();let v='';
 for(const c of row){if(c.kind==='d'){const px=charPixels(c,all);if(px)v+=String(predict(px))}else v+=c.kind}
 v=v.replace(/^\.+|\.+$/g,'');if(!/[\d+\-]/.test(v))return null;return {v,y:low.y2}}
function autoFill(inp,state){if(!inp||!document.body.contains(inp))return;const tok=(inp._afTok||0)+1;inp._afTok=tok;clearTimeout(inp._afT);
 inp._afT=setTimeout(async()=>{let r=readText(state),k=null;try{k=await readInk(state)}catch(e){}if(inp._afTok!==tok||!document.body.contains(inp))return;
  if(k&&(!r||k.y>r.y))r=k;const v=r?r.v:null;const cur=inp.value.trim(),own=cur&&cur!==(inp.dataset.auto||'');if(own)return;
  if(v==null){if(cur&&cur===inp.dataset.auto){inp.value='';inp.dataset.auto=''}return}
  if(v===cur)return;inp.value=v;inp.dataset.auto=v;inp.style.transition='background .6s';inp.style.background='#FFF4C2';setTimeout(()=>{inp.style.background=''},700);inp.dispatchEvent(new Event('input',{bubbles:true}))},350)}
window.LabBoard={mount,SHAPES,readAnswer,autoFill,readInk};
})();
