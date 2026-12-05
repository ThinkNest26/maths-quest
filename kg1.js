/* =====================================================================
   Maths Quest · KG1 Maths Basics
   Pictures and the step-by-step "Learn it" for KG1 (Reception / EYFS).
   Every KG1 question carries a picture code in "v" (and picture
   answers in "cp"); this file turns those codes into drawings.
   ===================================================================== */
(function(){
const INK='#1D4E89',SW='stroke="#1D4E89" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const COL={r:'#F2483A',b:'#2F9BE0',y:'#FFD23F',g:'#2DBE6C',p:'#8E5BD6',o:'#FF8A3D',k:'#F28DBB'};
const CNAME={r:'red',b:'blue',y:'yellow',g:'green',p:'purple',o:'orange',k:'pink'};
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wrapSvg=(w,h,inner,label)=>`<svg class="fpic kgpic" viewBox="0 0 ${w} ${h}" role="img" aria-label="${e(label||'Picture')}">${inner}</svg>`;
const txt=(x,y,t,sz,col)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,Arial" font-weight="700" font-size="${sz||40}" fill="${col||INK}">${e(t)}</text>`;
function rnd(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
function hash(t){let h=7;for(const c of String(t))h=(h*31+c.charCodeAt(0))%1000003;return h}

/* ---------- objects, drawn in a 100 × 100 box centred on 0,0 ---------- */
const I={
 apple:`<path d="M0 -20 C-30 -40 -48 -8 -40 16 C-32 40 -12 46 0 38 C12 46 32 40 40 16 C48 -8 30 -40 0 -20Z" fill="#F2483A" ${SW}/><path d="M0 -20 Q2 -34 8 -42" fill="none" stroke="#6B4E2A" stroke-width="5" stroke-linecap="round"/><path d="M6 -34 Q22 -48 32 -36 Q18 -26 6 -34Z" fill="#2DBE6C" ${SW}/>`,
 star:`<polygon points="0,-44 12,-14 43,-14 18,6 27,38 0,19 -27,38 -18,6 -43,-14 -12,-14" fill="#FFD23F" ${SW}/>`,
 ball:`<circle r="40" fill="#2F9BE0" ${SW}/><path d="M-38 -10 Q0 18 38 -10" fill="none" stroke="#fff" stroke-width="7"/><path d="M-14 -38 Q4 0 -10 38" fill="none" stroke="#FFD23F" stroke-width="7"/>`,
 fish:`<path d="M24 0 L46 -20 L46 20Z" fill="#FF8A3D" ${SW}/><ellipse cx="-6" cy="0" rx="34" ry="24" fill="#FF8A3D" ${SW}/><circle cx="-22" cy="-6" r="5" fill="${INK}"/><path d="M-2 -14 Q6 0 -2 14" fill="none" stroke="${INK}" stroke-width="3"/>`,
 duck:`<ellipse cx="8" cy="16" rx="36" ry="22" fill="#FFD23F" ${SW}/><circle cx="-18" cy="-16" r="19" fill="#FFD23F" ${SW}/><path d="M-36 -14 L-50 -8 L-36 -4Z" fill="#FF8A3D" ${SW}/><circle cx="-22" cy="-20" r="4" fill="${INK}"/><path d="M6 12 Q20 2 30 14" fill="none" stroke="${INK}" stroke-width="3"/>`,
 car:`<path d="M-44 14 V-4 Q-44 -10 -36 -12 L-22 -14 L-12 -32 H18 L30 -14 L40 -12 Q46 -10 46 -2 V14Z" fill="#F2483A" ${SW}/><path d="M-8 -26 H14 L22 -14 H-14Z" fill="#CFE8FF" stroke="${INK}" stroke-width="3"/><circle cx="-24" cy="16" r="12" fill="#3B3B4F" ${SW}/><circle cx="26" cy="16" r="12" fill="#3B3B4F" ${SW}/>`,
 flower:`<path d="M0 10 V46" stroke="#2DBE6C" stroke-width="6"/>${[0,72,144,216,288].map(a=>`<circle cx="${(Math.sin(a*Math.PI/180)*20).toFixed(1)}" cy="${(-6-Math.cos(a*Math.PI/180)*20).toFixed(1)}" r="15" fill="#F28DBB" ${SW}/>`).join('')}<circle cx="0" cy="-6" r="11" fill="#FFD23F" ${SW}/>`,
 cookie:`<circle r="40" fill="#D9A25F" ${SW}/><circle cx="-14" cy="-12" r="6" fill="#6B4E2A"/><circle cx="14" cy="-18" r="5" fill="#6B4E2A"/><circle cx="16" cy="12" r="6" fill="#6B4E2A"/><circle cx="-10" cy="18" r="5" fill="#6B4E2A"/><circle cx="2" cy="0" r="4" fill="#6B4E2A"/>`,
 balloon:`<path d="M0 30 Q-8 40 4 48" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="-8" rx="30" ry="38" fill="#8E5BD6" ${SW}/><path d="M-6 30 L6 30 L0 24Z" fill="#8E5BD6" ${SW}/><ellipse cx="-12" cy="-22" rx="7" ry="11" fill="#fff" opacity=".5"/>`,
 banana:`<path d="M-40 -30 Q-46 30 20 36 Q40 36 44 28 Q10 26 -2 8 Q-20 -14 -26 -36Z" fill="#FFD23F" ${SW}/><path d="M-40 -30 L-30 -40" ${SW}/>`,
 teddy:`<circle cx="-24" cy="-30" r="12" fill="#B97A4E" ${SW}/><circle cx="24" cy="-30" r="12" fill="#B97A4E" ${SW}/><ellipse cx="0" cy="26" rx="28" ry="22" fill="#B97A4E" ${SW}/><circle cx="0" cy="-12" r="26" fill="#B97A4E" ${SW}/><ellipse cx="0" cy="-4" rx="11" ry="8" fill="#E9C9A3"/><circle cx="-9" cy="-18" r="3.5" fill="${INK}"/><circle cx="9" cy="-18" r="3.5" fill="${INK}"/><circle cx="0" cy="-7" r="3.5" fill="${INK}"/>`,
 grape:`${[[-14,-20],[4,-22],[-22,-2],[-4,-4],[14,-6],[-12,14],[6,14],[-2,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#8E5BD6" ${SW}/>`).join('')}<path d="M-4 -34 Q0 -44 8 -46" fill="none" stroke="#6B4E2A" stroke-width="5"/>`,
 watermelon:`<path d="M-46 -6 A46 46 0 0 0 46 -6Z" fill="#2DBE6C" ${SW}/><path d="M-38 -6 A38 38 0 0 0 38 -6Z" fill="#F2483A"/>${[[-18,6],[0,14],[18,6],[-6,24],[10,26]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="5" fill="${INK}"/>`).join('')}`,
 pumpkin:`<path d="M0 -28 Q4 -40 12 -42" fill="none" stroke="#2E8556" stroke-width="6"/><ellipse cx="-16" cy="6" rx="24" ry="34" fill="#FF8A3D" ${SW}/><ellipse cx="16" cy="6" rx="24" ry="34" fill="#FF8A3D" ${SW}/><ellipse cx="0" cy="6" rx="18" ry="34" fill="#FF9C55" ${SW}/>`,
 leaf:`<path d="M-36 30 Q-40 -30 34 -36 Q40 26 -36 30Z" fill="#2DBE6C" ${SW}/><path d="M-30 24 Q0 0 26 -28" fill="none" stroke="#1E8A4C" stroke-width="3"/>`,
 rock:`<path d="M-44 26 Q-48 -6 -26 -24 Q-4 -40 22 -30 Q46 -18 44 10 Q44 30 20 32 H-30 Q-44 32 -44 26Z" fill="#9AA1AC" ${SW}/><path d="M-20 -8 Q-8 -16 6 -10" fill="none" stroke="#6E7580" stroke-width="3"/>`,
 feather:`<path d="M-36 40 Q-20 -10 34 -42 Q30 10 -36 40Z" fill="#E9F3FF" ${SW}/><path d="M-36 40 Q0 0 30 -36" fill="none" stroke="${INK}" stroke-width="3"/>`,
 book:`<rect x="-36" y="-40" width="72" height="80" rx="4" fill="#2F9BE0" ${SW}/><rect x="-26" y="-40" width="8" height="80" fill="#1F6FB0"/><rect x="-8" y="-24" width="34" height="12" rx="2" fill="#fff"/>`,
 pencil:`<path d="M-44 -10 H26 L44 0 L26 10 H-44Z" fill="#FFD23F" ${SW}/><path d="M26 -10 L44 0 L26 10Z" fill="#F5D5A8" ${SW}/><path d="M38 -3 L44 0 L38 3Z" fill="${INK}"/>`,
 brick:`<rect x="-44" y="-22" width="88" height="44" rx="3" fill="#C9553E" ${SW}/><path d="M-44 0 H44 M-14 -22 V0 M14 0 V22" stroke="#8E3626" stroke-width="3"/>`,
 cat:`<path d="M-30 -14 L-26 -44 L-6 -26 M30 -14 L26 -44 L6 -26" fill="#FFB45C" ${SW}/><ellipse cx="0" cy="24" rx="30" ry="22" fill="#FFB45C" ${SW}/><circle cx="0" cy="-12" r="26" fill="#FFB45C" ${SW}/><circle cx="-9" cy="-16" r="3.5" fill="${INK}"/><circle cx="9" cy="-16" r="3.5" fill="${INK}"/><path d="M-4 -6 L4 -6 L0 -2Z" fill="#F48FA8"/>`,
 butterfly:`<ellipse cx="-20" cy="-14" rx="20" ry="18" fill="#F28DBB" ${SW}/><ellipse cx="20" cy="-14" rx="20" ry="18" fill="#F28DBB" ${SW}/><ellipse cx="-16" cy="16" rx="14" ry="13" fill="#8E5BD6" ${SW}/><ellipse cx="16" cy="16" rx="14" ry="13" fill="#8E5BD6" ${SW}/><rect x="-5" y="-30" width="10" height="58" rx="5" fill="${INK}"/>`,
 carrot:`<path d="M-16 -26 L16 -26 L0 44Z" fill="#FF8A3D" ${SW}/><path d="M0 -26 L-12 -44 M0 -26 L0 -46 M0 -26 L12 -44" stroke="#2DBE6C" stroke-width="6" stroke-linecap="round"/>`,
 plate:`<ellipse rx="46" ry="16" fill="#fff" ${SW}/><ellipse rx="30" ry="9" fill="none" stroke="#C9D6E3" stroke-width="3"/>`};
const NAME1={apple:'apple',star:'star',ball:'ball',fish:'fish',duck:'duck',car:'car',flower:'flower',cookie:'cookie',balloon:'balloon',banana:'banana',teddy:'teddy',grape:'bunch of grapes',watermelon:'watermelon',pumpkin:'pumpkin',leaf:'leaf',rock:'rock',feather:'feather',book:'book',pencil:'pencil',brick:'brick',cat:'cat',butterfly:'butterfly',carrot:'carrot'};
const ico=(n,x,y,s,extra)=>`<g transform="translate(${x} ${y}) scale(${(s/100).toFixed(3)})"${extra||''}>${I[n]||I.star}</g>`;
const cross=(x,y,r)=>`<path d="M${x-r} ${y-r} L${x+r} ${y+r} M${x+r} ${y-r} L${x-r} ${y+r}" stroke="#F2483A" stroke-width="9" stroke-linecap="round"/>`;

/* rows of objects (up to 5 a row) */
function rows(obj,n,opt){opt=opt||{};const per=opt.per||5,s=opt.s||90,cols=Math.max(1,Math.min(per,n)),R=Math.max(1,Math.ceil(n/per));
 const W=cols*s+20,H=R*s+20;let o='';
 for(let i=0;i<n;i++){const x=10+s/2+(i%per)*s,y=10+s/2+Math.floor(i/per)*s;const off=opt.cross&&i>=n-opt.cross;
  o+=ico(obj,x,y,s*.84,off?' opacity=".45"':'');if(off)o+=cross(x,y,s*.3)}
 return {W,H,o}}
function scatter(obj,n){const R=rnd(hash(obj)*31+n*977),cells=[];for(let i=0;i<18;i++)cells.push(i);
 for(let i=cells.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]]}
 const s=88;let o='';cells.slice(0,n).forEach(c=>{const x=50+(c%6)*s+(R()-.5)*18,y=50+Math.floor(c/6)*s+(R()-.5)*14;o+=ico(obj,x,y,72)});
 return {W:6*s+12,H:3*s+12,o}}
function frame(inner,W,H,col){return `<rect x="4" y="4" width="${W-8}" height="${H-8}" rx="18" fill="${col||'#fff'}" stroke="#E3D5B5" stroke-width="4"/>`+inner}

/* dice & dominoes */
const PIPS={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
function dieAt(x,y,n,sz,col){let o=`<rect x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}" rx="${sz*.16}" fill="#fff" ${SW}/>`;(PIPS[n]||[]).forEach(([a,b])=>o+=`<circle cx="${x+a*sz*.27}" cy="${y+b*sz*.27}" r="${sz*.1}" fill="${col||INK}"/>`);return o}
function domino(a,b){const W=380,H=200;return wrapSvg(W,H,`<rect x="10" y="10" width="360" height="180" rx="26" fill="#fff" ${SW}/><path d="M190 22 V178" stroke="${INK}" stroke-width="4"/>`+dieAt(100,100,a,150,COL.r).replace(/<rect[^>]*>/,'')+dieAt(280,100,b,150,COL.b).replace(/<rect[^>]*>/,''),`Domino: ${a} and ${b}`)}

/* five frame */
function fiveFrame(a,b){const s=80;let o='';for(let i=0;i<5;i++){const x=10+i*s;o+=`<rect x="${x}" y="10" width="${s}" height="${s}" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
 if(i<a)o+=`<circle cx="${x+s/2}" cy="${10+s/2}" r="${s*.34}" fill="${COL.o}"/>`;else if(i<a+b)o+=`<circle cx="${x+s/2}" cy="${10+s/2}" r="${s*.34}" fill="${COL.b}"/>`}
 return wrapSvg(5*s+20,s+20,o,'Five frame')}

/* number track */
function track(a,b,gap){const n=b-a+1,s=Math.min(78,Math.floor(760/n));let o='';
 for(let i=0;i<n;i++){const v=a+i,x=10+i*s,hid=v===gap;o+=`<rect x="${x}" y="10" width="${s-6}" height="${s-6}" rx="10" fill="${hid?'#FFF3C4':['#E6F2FF','#E3F7EA','#FDE8EE','#F0E8FD'][i%4]}" stroke="${hid?'#F7B538':INK}" stroke-width="${hid?5:3}"/>`+txt(x+(s-6)/2,10+(s-6)/2+s*.17,hid?'?':v,s*.46,hid?'#E08A00':INK)}
 return wrapSvg(n*s+14,s+14,o,'Number track')}

/* comparing length, height and weight: same frame size so pictures compare fairly */
function snake(L){const len=40+L*30,W=360,H=100,y=50;let d=`M20 ${y}`;const seg=len/4;for(let i=1;i<=4;i++)d+=` Q${20+seg*(i-.5)} ${y+(i%2?-18:18)} ${20+seg*i} ${y}`;
 return wrapSvg(W,H,`<path d="${d}" fill="none" stroke="#2DBE6C" stroke-width="26" stroke-linecap="round"/><circle cx="${20+len}" cy="${y}" r="20" fill="#2DBE6C" ${SW}/><circle cx="${24+len}" cy="${y-5}" r="3.5" fill="${INK}"/><path d="M${36+len} ${y} l10 -4 m-10 4 l10 4" stroke="#F2483A" stroke-width="3"/>`,`A snake`)}
function pencilL(L){const len=60+L*28,W=360,H=90;return wrapSvg(W,H,`<path d="M14 20 H${14+len-40} L${14+len} 45 L${14+len-40} 70 H14Z" fill="#FFD23F" ${SW}/><path d="M${14+len-40} 20 L${14+len} 45 L${14+len-40} 70Z" fill="#F5D5A8" ${SW}/><path d="M${14+len-12} 38 L${14+len} 45 L${14+len-12} 52Z" fill="${INK}"/><rect x="14" y="20" width="22" height="50" fill="#F28DBB" ${SW}/>`,'A pencil')}
function ribbon(L,col){const len=60+L*28;return wrapSvg(360,90,`<rect x="14" y="20" width="${len}" height="50" rx="12" fill="${col||COL.k}" ${SW}/>`,'A ribbon')}
function tree(Hh){const W=160,H=300,top=280-(60+Hh*20);return wrapSvg(W,H,`<path d="M0 286 H160" stroke="#A3C79A" stroke-width="8"/><rect x="70" y="${top+40}" width="20" height="${280-top-40}" fill="#8A5A2B" ${SW}/><ellipse cx="80" cy="${top+30}" rx="${46}" ry="${Math.max(30,(280-top)*.28)}" fill="#2DBE6C" ${SW}/>`,'A tree')}
function tower(n,col){const s=28,W=100,H=10*s+30;let o=`<path d="M0 ${H-8} H100" stroke="#C9D6E3" stroke-width="6"/>`;for(let i=0;i<n;i++)o+=`<rect x="${50-s/2}" y="${H-12-(i+1)*s}" width="${s}" height="${s}" fill="${col||[COL.r,COL.b,COL.y,COL.g][i%4]}" ${SW}/>`;return wrapSvg(W,H,o,'A tower of cubes')}
function glass(level){const lv={full:1,half:.5,empty:0,little:.2,most:.8}[level];const f=lv===undefined?+level:lv,top=30,bot=180,h=(bot-top-8)*f;
 return wrapSvg(140,200,`${f>0?`<path d="M${30+4} ${bot-4-h} H${110-4} L${100} ${bot-4} H${40}Z" fill="#FF9C38" opacity=".9"/>`:''}<path d="M26 ${top} L40 ${bot} H100 L114 ${top}" fill="${f>0?'none':'#F4FAFF'}" ${SW}/><path d="M26 ${top} H114" stroke="${INK}" stroke-width="3" opacity=".4"/>`,'A glass')}
function balance(hv,lt,side){const down=side==='r'?1:-1,a=12*down;/* heavy side goes down */
 const lx=100,rx=340,ly=120+(side==='r'?-36:36),ry=120+(side==='r'?36:-36);
 const L=side==='r'?lt:hv,R=side==='r'?hv:lt;
 return wrapSvg(440,250,`<path d="M220 230 L190 250 H250Z" fill="#8A97A8"/><rect x="214" y="110" width="12" height="122" fill="#8A97A8" ${SW}/><path d="M${lx} ${ly} L${rx} ${ry}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="220" cy="120" r="10" fill="#FFD23F" ${SW}/>
  <path d="M${lx-60} ${ly+6} H${lx+60}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${rx-60} ${ry+6} H${rx+60}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  ${ico(L,lx,ly-44,84)}${ico(R,rx,ry-44,84)}`,'A balance')}
/* first, next, last */
function seqPic(x){let o='';const g=`<path d="M10 170 H190" stroke="#8A5A2B" stroke-width="10" stroke-linecap="round"/>`;
 if(x==='seed')o=g+`<ellipse cx="100" cy="155" rx="16" ry="10" fill="#B7834F" ${SW}/>`;
 else if(x==='sprout')o=g+`<path d="M100 170 V110" stroke="#2DBE6C" stroke-width="8"/><path d="M100 120 Q70 96 66 120 Q84 132 100 120Z M100 112 Q130 88 134 112 Q116 124 100 112Z" fill="#2DBE6C" ${SW}/>`;
 else if(x==='flower')o=g+`<path d="M100 170 V70" stroke="#2DBE6C" stroke-width="8"/><path d="M100 130 Q70 106 66 130 Q84 142 100 130Z" fill="#2DBE6C" ${SW}/>`+ico('flower',100,64,96).replace('<path d="M0 10 V46" stroke="#2DBE6C" stroke-width="6"/>','');
 else if(/^candle/.test(x)){const h={'candle-tall':120,'candle-mid':70,'candle-short':28}[x]||70;o=`<rect x="40" y="168" width="120" height="14" rx="7" fill="#C9D6E3" ${SW}/><rect x="80" y="${168-h}" width="40" height="${h}" fill="#F7F1E3" ${SW}/><path d="M100 ${168-h} V${158-h}" stroke="${INK}" stroke-width="3"/><path d="M100 ${126-h} Q86 ${146-h} 100 ${158-h} Q114 ${146-h} 100 ${126-h}Z" fill="#FFB020" ${SW}/>`}
 else if(/^ice/.test(x)){const n={'ice-full':3,'ice-half':1,'ice-gone':0}[x];o=`<path d="M70 96 L100 186 L130 96Z" fill="#E0A458" ${SW}/>`+[[100,80,'#F28DBB'],[82,62,'#FFF3C4'],[118,62,'#8E5BD6']].slice(0,n).map(([cx,cy,c])=>`<circle cx="${cx}" cy="${cy}" r="${n===1?30:26}" fill="${c}" ${SW}/>`).join('')}
 else if(/^(egg|chick)/.test(x)){if(x==='egg')o=`<ellipse cx="100" cy="110" rx="46" ry="60" fill="#FFF6E3" ${SW}/>`;else if(x==='egg-crack')o=`<ellipse cx="100" cy="110" rx="46" ry="60" fill="#FFF6E3" ${SW}/><path d="M60 100 L76 86 L90 104 L104 84 L118 104 L132 88 L142 100" fill="none" ${SW}/><circle cx="100" cy="72" r="18" fill="#FFD23F" ${SW}/><circle cx="94" cy="68" r="3" fill="${INK}"/>`;else o=`<ellipse cx="100" cy="130" rx="40" ry="34" fill="#FFD23F" ${SW}/><circle cx="100" cy="80" r="28" fill="#FFD23F" ${SW}/><path d="M84 80 L72 86 L84 90Z" fill="#FF8A3D" ${SW}/><circle cx="94" cy="74" r="4" fill="${INK}"/>`}
 return wrapSvg(200,200,o,x.replace(/-/g,' '))}

/* flat shapes, in friendly colours */
function flat(n){let o='';const s=SW;
 if(n==='circle')o=`<circle cx="100" cy="100" r="80" fill="${COL.r}" ${s}/>`;
 else if(n==='triangle')o=`<polygon points="100,18 186,176 14,176" fill="${COL.g}" ${s}/>`;
 else if(n==='square')o=`<rect x="25" y="25" width="150" height="150" fill="${COL.b}" ${s}/>`;
 else if(n==='rectangle')o=`<rect x="8" y="50" width="184" height="100" fill="${COL.o}" ${s}/>`;
 else if(n==='oval')o=`<ellipse cx="100" cy="100" rx="88" ry="58" fill="${COL.p}" ${s}/>`;
 else if(n==='star')o=`<polygon points="100,12 124,72 188,74 138,114 156,178 100,142 44,178 62,114 12,74 76,72" fill="${COL.y}" ${s}/>`;
 else if(n==='hexagon')o=`<polygon points="55,22 145,22 190,100 145,178 55,178 10,100" fill="${COL.k}" ${s}/>`;
 return wrapSvg(200,200,o,'A '+n)}
function flatAt(n,x,y,sz,col){const k=sz/200;let inner=flat(n).replace(/^<svg[^>]*>|<\/svg>$/g,'');if(col)inner=inner.replace(/fill="#[0-9A-F]{6}"/i,`fill="${col}"`);return `<g transform="translate(${x-sz/2} ${y-sz/2}) scale(${k})">${inner}</g>`}

/* position words */
function position(p,thing){thing=thing||'teddy';let o='';const T=(x,y,s)=>ico(thing,x,y,s||110);
 const table=`<rect x="70" y="120" width="260" height="18" rx="6" fill="#B97A4E" ${SW}/><rect x="90" y="138" width="16" height="92" fill="#B97A4E" ${SW}/><rect x="294" y="138" width="16" height="92" fill="#B97A4E" ${SW}/>`;
 const box=`<path d="M120 120 H280 V226 H120Z" fill="#E0A458" ${SW}/><path d="M120 120 L96 92 M280 120 L304 92" ${SW}/><path d="M120 150 H280" stroke="#B97A4E" stroke-width="3"/>`;
 const floor=`<path d="M10 232 H390" stroke="#C9D6E3" stroke-width="6"/>`;
 if(p==='on')o=floor+table+T(200,62);
 else if(p==='under')o=floor+table+T(200,182,96);
 else if(p==='next')o=floor+table+T(362,180,90);
 else if(p==='in')o=floor+T(200,100)+box;
 else if(p==='box-next')o=floor+box+T(352,186,74);
 else if(p==='behind')o=floor+T(200,96,110)+box;
 else if(p==='front')o=floor+box+T(200,180,104);
 else if(p==='between')o=floor+ico('ball',78,196,72)+T(200,176,100)+ico('ball',322,196,72);
 return wrapSvg(400,240,o,'Where is the '+thing+'?')}

/* repeating patterns */
function patItem(x,cx,cy,sz){if(x==='?')return `<rect x="${cx-sz/2}" y="${cy-sz/2}" width="${sz}" height="${sz}" rx="14" fill="#FFF3C4" stroke="#F7B538" stroke-width="5" stroke-dasharray="10 7"/>`+txt(cx,cy+sz*.18,'?',sz*.55,'#E08A00');
 if(COL[x])return `<circle cx="${cx}" cy="${cy}" r="${sz*.42}" fill="${COL[x]}" ${SW}/>`;
 if(/^(circle|triangle|square|star|oval|rectangle|hexagon)$/.test(x))return flatAt(x,cx,cy,sz*.92);
 const m=x.match(/^(circle|triangle|square|star)-([a-z])$/);if(m)return flatAt(m[1],cx,cy,sz*.92,COL[m[2]]);
 return ico(x,cx,cy,sz)}
function pattern(list){const s=96,n=list.length;let o='';list.forEach((x,i)=>o+=patItem(x,10+s/2+i*s,10+s/2,s*.82));return wrapSvg(n*s+20,s+20,o,'A pattern')}

/* pictogram: rows of things */
function pictogram(rowsL){const s=70,maxn=Math.max(...rowsL.map(r=>r[1])),W=maxn*s+40,H=rowsL.length*(s+14)+16;let o='';
 rowsL.forEach(([ob,n],r)=>{const y=14+r*(s+14);o+=`<rect x="6" y="${y-4}" width="${W-12}" height="${s+8}" rx="14" fill="${r%2?'#FFF7E8':'#EEF7FF'}"/>`;for(let i=0;i<n;i++)o+=ico(ob,30+s/2+i*s-10,y+s/2,s*.82)});
 return wrapSvg(W,H,o,'Rows of things')}

/* the picture for a code */
function pic(spec){const P=String(spec).split(':'),k=P[0],n=x=>+x;let r;
 switch(k){
  case 'n':r=rows(P[1],n(P[2]));return wrapSvg(r.W,r.H,r.o,`${P[2]} ${P[1]}`);
  case 'sc':r=scatter(P[1],n(P[2]));return wrapSvg(r.W,r.H,frame(r.o,r.W,r.H,'#FFFDF6'),'Count them');
  case 'o':return wrapSvg(120,120,ico(P[1],60,60,104),NAME1[P[1]]||P[1]);
  case 'row':{const L=P[1].split(','),s=110;return wrapSvg(L.length*s+10,s+10,L.map((x,i)=>ico(x,5+s/2+i*s,5+s/2,s*.86)).join(''),'A row of things')}
  case 'two':{const a=P[1],b=P[2];return wrapSvg(340,150,ico(a,85,75,120)+ico(b,255,75,120),'Two things')}
  case 'dice':return wrapSvg(200,200,dieAt(100,100,n(P[1]),180),`Dice showing ${P[1]}`);
  case 'dom':return domino(n(P[1]),n(P[1]));
  case 'dom2':return domino(n(P[1]),n(P[2]));
  case 'tf5':return fiveFrame(n(P[1]),0);
  case 'tf5x':return fiveFrame(n(P[1]),5-n(P[1]));
  case 'tf':return typeof tenFrames==='function'?tenFrames([[n(P[1]),'#FF8A3D']]):'';
  case 'tfx':return typeof tenFrames==='function'?tenFrames([[n(P[1]),'#FF8A3D'],[10-n(P[1]),'#2F9BE0']]):'';
  case 'track':return track(n(P[1]),n(P[2]),P[3]?n(P[3]):null);
  case 'num':return wrapSvg(200,200,`<circle cx="100" cy="100" r="88" fill="#FFF3C4" ${SW}/>`+txt(100,138,P[1],110),'The number '+P[1]);
  case 'more':{const N=n(P[2]);r=rows(P[1],N,{s:84});const W=r.W+170;return wrapSvg(W,Math.max(r.H,150),r.o+txt(r.W+30,r.H/2+18,'+',64,COL.g)+`<circle cx="${r.W+110}" cy="${r.H/2}" r="56" fill="#E3F7EA" stroke="${COL.g}" stroke-width="5" stroke-dasharray="10 6"/>`+ico(P[1],r.W+110,r.H/2,84),'One more')}
  case 'less':r=rows(P[1],n(P[2]),{cross:1});return wrapSvg(r.W,r.H,r.o,'One goes away');
  case 'add':{const a=rows(P[1],n(P[2]),{s:72,per:5}),b=rows(P[1],n(P[3]),{s:72,per:5}),H=Math.max(a.H,b.H),W=a.W+b.W+70;
   return wrapSvg(W,H+10,frame(a.o,a.W,H+6,'#EEF7FF')+txt(a.W+35,H/2+22,'+',60,COL.g)+`<g transform="translate(${a.W+70} 0)">${frame(b.o,b.W,H+6,'#FFF3E8')}</g>`,'Two groups')}
  case 'take':r=rows(P[1],n(P[2]),{cross:n(P[3])});return wrapSvg(r.W,r.H,r.o,'Some go away');
  case 'cmp':{const a=rows(P[1],n(P[2]),{s:64}),b=rows(P[1],n(P[3]),{s:64}),H=Math.max(a.H,b.H);return wrapSvg(a.W+b.W+40,H+8,frame(a.o,a.W,H+4,'#EEF7FF')+`<g transform="translate(${a.W+40} 0)">${frame(b.o,b.W,H+4,'#FFF3E8')}</g>`,'Two groups')}
  case 'share':{const T=n(P[2]),Pp=n(P[3]),top=rows(P[1],T,{s:64,per:Math.min(T,10)}),W=Math.max(top.W,Pp*150+20);let o=`<g transform="translate(${(W-top.W)/2} 0)">${top.o}</g>`;
   for(let i=0;i<Pp;i++)o+=ico('plate',W/2+(i-(Pp-1)/2)*150,top.H+50,130);return wrapSvg(W,top.H+90,o,'Things to share')}
  case 'shared':case 'shared2':{const per=k==='shared'?[n(P[2]),n(P[2])].concat(P[3]&&n(P[3])>2?[n(P[2])]:[]):[n(P[2]),n(P[3])];const Pp=k==='shared'?n(P[3]):2;const W=Pp*190+20;let o='';
   for(let i=0;i<Pp;i++){const cx=10+95+i*190,cnt=per[i];o+=ico('plate',cx,150,170);for(let j=0;j<cnt;j++){const row=Math.floor(j/3),col=j%3,inRow=Math.min(3,cnt-row*3);o+=ico(P[1],cx+(col-(inRow-1)/2)*50,130-row*44,52)}}
   return wrapSvg(W,190,o,'Plates')}
  case 'pairs':{const N=n(P[1]),c=Math.ceil(N/2),s=70;let o='';for(let i=0;i<N;i++){const x=20+s/2+Math.floor(i/2)*s,y=20+s/2+(i%2)*s;o+=`<circle cx="${x}" cy="${y}" r="24" fill="${i%2?COL.b:COL.o}" ${SW}/>`}
   if(N%2){const x=20+s/2+(c-1)*s;o+=`<circle cx="${x}" cy="${20+s/2}" r="32" fill="none" stroke="${COL.r}" stroke-width="4" stroke-dasharray="7 6"/>`}
   for(let i=0;i<Math.floor(N/2);i++){const x=20+s/2+i*s;o=`<rect x="${x-32}" y="${20+s/2-32}" width="64" height="${s+64}" rx="30" fill="#EEF7FF"/>`+o}
   return wrapSvg(c*s+40,2*s+40,o,`${N} dots in pairs`)}
  case 'snake':return snake(n(P[1]));
  case 'pencil':return pencilL(n(P[1]));
  case 'ribbon':return ribbon(n(P[1]),COL[P[2]]);
  case 'tree':return tree(n(P[1]));
  case 'tower':return tower(n(P[1]),COL[P[2]]);
  case 'glass':return glass(P[1]);
  case 'bal':return balance(P[1],P[2],P[3]||'l');
  case 'seq':return seqPic(P[1]);
  case 'seqrow':{const L=P[1].split(','),s=200;let o='';L.forEach((x,i)=>{o+=x==='?'?`<g transform="translate(${i*s} 0)">${patItem('?',100,100,140)}</g>`:`<g transform="translate(${i*s} 0)">${seqPic(x).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;if(i<L.length-1)o+=`<path d="M${i*s+184} 100 l24 0 m-10 -10 l10 10 l-10 10" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`});return wrapSvg(L.length*s,200,o,'What happens next?')}
  case 'sh':return flat(P[1]);
  case 'shs':{const L=P[1].split(',');return wrapSvg(L.length*210,210,L.map((x,i)=>flatAt(x,105+i*210,105,190)).join(''),'Shapes')}
  case 's3':return typeof shape3D==='function'?shape3D(P[1]):'';
  case 'pos':return position(P[1],P[2]);
  case 'pat':return pattern(P[1].split(','));
  case 'pat1':return wrapSvg(120,120,patItem(P[1],60,60,104),P[1]);
  case 'dot':return wrapSvg(120,120,`<circle cx="60" cy="60" r="48" fill="${COL[P[1]]||P[1]}" ${SW}/>`,CNAME[P[1]]||P[1]);
  case 'pg':return pictogram(P[1].split(',').map(x=>{const [a,b]=x.split('=');return [a,+b]}));
 }
 return ''}

/* ---------- the KG1 "Learn it": one big picture at a time, read aloud ---------- */
let LS=null;
function learn(st){if(!LS||LS.stop!==st.n||LS.land!==V.land)LS={land:V.land,stop:st.n,i:0};
 const i=LS.i,L=st.learn,last=i===L.length-1,v=(st.lv||[])[i];
 document.getElementById('app').innerHTML=qhead('📖 Learn it')+`<div class="card center kgl">
  <div class="kgdots">${L.map((_,j)=>`<i class="${j<i?'c':j===i?'n':''}"></i>`).join('')}</div>
  ${v?`<div class="fpwrap kgbig">${pic(v)}</div>`:`<div style="width:120px;margin:0 auto">${friendSvg()}</div>`}
  <div class="qtext kgsay">${e(L[i])} <button class="b2" id="kgh" aria-label="Hear it again" style="padding:4px 12px;font-size:18px;vertical-align:middle">🔊</button></div>
  <div class="row" style="justify-content:center;gap:12px;margin-top:6px">${i>0?'<button class="b2 kgbtn" id="kgp">⬅ Back</button>':''}<button class="b1 kgbtn" id="kgn">${last?'I’ve got it! ⭐':'Next ➜'}</button></div></div>`;
 bindBack();const hear=()=>say(L[i],(st.lk||[])[i]);document.getElementById('kgh').onclick=hear;setTimeout(hear,350);
 const p=document.getElementById('kgp');if(p)p.onclick=()=>{LS.i--;learn(st)};
 document.getElementById('kgn').onclick=async()=>{if(!last){LS.i++;learn(st);return}document.getElementById('kgn').disabled=true;LS=null;await complete('learn');V={s:'practise',land:V.land,stop:V.stop};Q=null;render()}}

function dk(n){try{const L=C.lands.find(l=>l.code==='TT'),st=L&&L.stops.find(s=>s.n===5),it=st&&st.practise.find(x=>x.v==='dom:'+n);return it?it.k:''}catch(e){return ''}}
window.KG={on:false,dk,get tips(){return (typeof C!=='undefined'&&C&&C.tips)||[]},get tipk(){return (typeof C!=='undefined'&&C&&C.tipk)||[]},pic,wrap:s=>{const p=pic(s);return p?`<div class="fpwrap">${p}</div>`:''},learn,choice:s=>`<span class="kgc">${pic(s)}</span>`};
})();
