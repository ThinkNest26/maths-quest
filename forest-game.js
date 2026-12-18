/* Number Forest Adventure for Maths Quest. Loaded by adventures.js when a child opens Number Forest. */
(function(){
const FGCSS="#fgw #fg-wrap{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}\n#fgw #fg-stage{position:relative;width:min(100vw,calc(100vh*16/9));aspect-ratio:16/9;font-size:min(1.6vw,2.85vh)}\n#fgw canvas{width:100%;height:100%;display:block;border-radius:14px}\n#fgw .fg-hud{position:absolute;top:2%;left:2%;display:flex;gap:.6em;align-items:center;pointer-events:none}\n#fgw .fg-pill{background:rgba(255,255,255,.93);border-radius:999px;padding:.35em .9em;font-weight:700;font-size:1.25em;color:#3B2A00;box-shadow:0 3px 0 rgba(0,0,0,.2)}\n#fgw .fg-goal{position:absolute;top:10.5%;left:50%;transform:translateX(-50%);background:rgba(20,60,35,.88);color:#FFE08A;border-radius:999px;padding:.35em 1.1em;font-weight:600;font-size:1.15em;white-space:nowrap;box-shadow:0 3px 0 rgba(0,0,0,.25)}\n#fgw #fg-mapbtn{position:absolute;top:2%;right:2%;border:0;border-radius:18px;background:#F4E3B5;border:3px solid #B98B4A;color:#5A3D00;font-family:inherit;font-weight:700;font-size:1.2em;padding:.3em .8em;box-shadow:0 4px 0 #8A6230;cursor:pointer}\n#fgw #fg-mini{position:absolute;top:11%;right:2%;width:20%;height:auto!important;border-radius:10px;border:3px solid #B98B4A;background:#F4E3B5;box-shadow:0 4px 10px rgba(0,0,0,.35)}\n#fgw .fg-pad{position:absolute;left:2%;bottom:3%;width:19%;aspect-ratio:1;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);gap:4%}\n#fgw .fg-pad button{border:0;border-radius:22%;background:rgba(255,255,255,.55);font-size:2.2em;color:#1E5B3A;font-weight:700;box-shadow:0 4px 0 rgba(0,0,0,.25);touch-action:none}\n#fgw .fg-pad button.fg-on{background:rgba(255,224,138,.9);transform:translateY(2px)}\n#fgw #fg-act{position:absolute;right:3%;bottom:5%;width:13%;aspect-ratio:1;border-radius:50%;border:0;background:rgba(255,188,4,.9);color:#5A3D00;font-family:inherit;font-weight:700;font-size:1.4em;box-shadow:0 5px 0 #B7791F;display:none;touch-action:none}\n#fgw #fg-mus{position:absolute;top:2%;right:23%;border:0;border-radius:18px;background:rgba(255,255,255,.9);font-family:inherit;font-size:1.2em;padding:.3em .6em;box-shadow:0 4px 0 rgba(0,0,0,.25);cursor:pointer}\n#fgw #fg-mus.off{opacity:.55}\n#fgw .fg-pill.fg-pop{animation:fgpp .25s}\n@keyframes fgpp{50%{transform:scale(1.2)}}\n#fgw #fg-jump{position:absolute;right:17.5%;bottom:5%;width:10%;aspect-ratio:1;border-radius:50%;border:0;background:rgba(255,255,255,.8);color:#1E5B3A;font-family:inherit;font-weight:700;font-size:1.3em;box-shadow:0 5px 0 rgba(0,0,0,.25);touch-action:none;cursor:pointer}\n#fgw #fg-jump:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.25)}\n#fgw .fg-ov{position:absolute;inset:0;border-radius:14px;display:flex;align-items:center;justify-content:center;background:rgba(5,25,14,.72)}\n#fgw .fg-ov[hidden]{display:none}\n#fgw .fg-card{background:#FEF6E1;border:5px solid #FFBC04;border-radius:26px;box-shadow:0 10px 0 #D9A21A,0 20px 40px rgba(0,0,0,.4);padding:1.4em 1.8em;text-align:center;max-width:72%;color:#1B2445;animation:fgpop .45s cubic-bezier(.2,1.6,.4,1)}\n@keyframes fgpop{from{transform:scale(.3);opacity:0}}\n#fgw .fg-card .fg-big{font-size:4em;line-height:1;animation:fgwob 1s infinite alternate}\n#fgw .fg-card .fg-big img{display:block;margin:0 auto;height:1.4em!important}\n#fgw .fg-card .fg-owlrow{display:flex;align-items:center;gap:.8em;text-align:left}\n#fgw .fg-card .fg-owlrow img{flex:none}\n@keyframes fgwob{to{transform:rotate(6deg) scale(1.06)}}\n#fgw .fg-card h2{margin:.2em 0;font-size:1.9em;color:#1E5B3A}\n#fgw .fg-card .fg-q{font-size:2.1em;font-weight:600;margin:.4em 0 .6em;line-height:1.2}\n#fgw .fg-ans{display:grid;grid-template-columns:repeat(2,1fr);gap:.6em}\n#fgw .fg-ans button,#fgw .fg-card .fg-go{font-family:inherit;font-weight:700;font-size:1.7em;border:0;border-radius:18px;padding:.4em .8em;background:#FFBC04;color:#5A3D00;box-shadow:0 5px 0 #D9A21A;cursor:pointer}\n#fgw .fg-ans button.fg-bad{background:#D6D0C4;color:#8B867A;box-shadow:0 5px 0 #A9A396;animation:fgshake .4s}\n#fgw .fg-ans button.fg-good{background:#2DBE6C;color:#fff;box-shadow:0 5px 0 #1E8A4C}\n@keyframes fgshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}\n#fgw .fg-card .fg-say{border:0;background:#E0F4FF;border-radius:99px;font-size:1.2em;padding:.2em .7em;cursor:pointer;font-family:inherit;font-weight:700;color:#0B5C7A}\n#fgw .fg-card .fg-fb{min-height:1.4em;font-weight:600;font-size:1.2em;margin-top:.5em;color:#B54708}\n#fgw .fg-card p{font-size:1.35em;margin:.4em 0}\n#fgw .fg-parch{max-height:96%;display:flex;flex-direction:column;align-items:center;background:var(--paper) center/100% 100% no-repeat;filter:drop-shadow(0 14px 30px rgba(0,0,0,.5));padding:3.5% 9% 6% 6%;text-align:center;color:#5A3D00;max-width:86%;animation:fgunroll .7s ease-out}\n@keyframes fgunroll{from{transform:scaleY(.05);opacity:.3}}\n#fgw .fg-parch h1{margin:0 0 .2em;font-size:2.4em;color:#7A3E1A}\n#fgw .fg-parch p{margin:.2em 0;font-size:1.3em}\n#fgw .fg-parch canvas{width:100%;height:auto;min-height:0;flex:1 1 auto;object-fit:contain;border-radius:10px;border:2px dashed #B98B4A;margin:.4em 0}\n#fgw .fg-parch .fg-row{display:flex;gap:.7em;justify-content:center;align-items:center;flex-wrap:wrap}\n#fgw .fg-parch select,#fgw .fg-parch .fg-go{font-family:inherit;font-size:1.5em;border-radius:999px;border:0;padding:.3em 1.1em;font-weight:700}\n#fgw .fg-parch .fg-go{background:#2DBE6C;color:#fff;box-shadow:0 5px 0 #1E8A4C;cursor:pointer}\n#fgw .fg-toast{position:absolute;left:50%;top:22%;transform:translateX(-50%);background:rgba(0,0,0,.65);color:#fff;font-weight:600;font-size:1.4em;padding:.4em 1.2em;border-radius:999px;pointer-events:none;white-space:nowrap;transition:opacity .4s}\n#fgw{position:fixed;inset:0;z-index:60;background:#0B2216;font-family:Fredoka,'Trebuchet MS',sans-serif;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}\n#fgw *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n#fgw button{transition:none;line-height:1.2}\n#fgw .fg-pad button{padding:0}\n#fgw #fg-exit{position:absolute;top:2%;right:13%;border:0;border-radius:18px;background:rgba(255,255,255,.9);color:#1E5B3A;font-family:inherit;font-weight:700;font-size:1.2em;padding:.3em .8em;box-shadow:0 4px 0 rgba(0,0,0,.25);cursor:pointer}\n#fgw .fg-parch .fg-row .fg-sub{background:#fff;color:#1E5B3A;box-shadow:0 5px 0 #B98B4A}\nbody.fgon{overflow:hidden}\nbody.fgon .party,body.fgon .burst{z-index:80}body.fgon .cheer{z-index:85}\nbody.fgon .advov{z-index:75}\nbody.fgon .advcard .se img{height:96px;display:block;margin:0 auto}\n";
const FGHTML="<div id=\"fg-wrap\"><div id=\"fg-stage\">\n <canvas id=\"fg-c\" width=\"1280\" height=\"720\"></canvas>\n <div class=\"fg-hud\"><span class=\"fg-pill\" id=\"fg-hearts\">\u2764\ufe0f\u2764\ufe0f\u2764\ufe0f</span><span class=\"fg-pill\" id=\"fg-coins\">\ud83e\ude99 0</span><span class=\"fg-pill\" id=\"fg-gems\">\ud83d\udc8e 0</span><span class=\"fg-pill\" id=\"fg-keys\">\ud83d\udddd\ufe0f 0/4</span></div>\n <div class=\"fg-goal\" id=\"fg-goal\"></div>\n <button id=\"fg-mus\" aria-label=\"Music on or off\">\ud83c\udfb5</button><button id=\"fg-exit\">\u2715 Exit</button>\n <button id=\"fg-mapbtn\">\ud83d\uddfa\ufe0f Map</button>\n <canvas id=\"fg-mini\" width=\"240\" height=\"150\"></canvas>\n <div class=\"fg-pad\"><span></span><button data-d=\"u\">\u25b2</button><span></span><button data-d=\"l\">\u25c0</button><span></span><button data-d=\"r\">\u25b6</button><span></span><button data-d=\"d\">\u25bc</button><span></span></div>\n <button id=\"fg-jump\" aria-label=\"Jump\">Jump</button><button id=\"fg-act\">Open</button>\n <div class=\"fg-toast\" id=\"fg-toast\" style=\"opacity:0\"></div>\n <div class=\"fg-ov\" id=\"fg-ov\"></div>\n</div></div>";

/* ======================= NUMBER FOREST ADVENTURE (test version) =======================
   Explore a forest seen from above. A treasure map shows where the golden boxes are.
   Each golden box holds a maths question: answer it to get a key and open the next gate.
   Surprise boxes hold a maths tip, a maths fact, bonus coins, a gem or an extra heart.
   Drawings are placeholders, to be replaced by the designed pictures.                       */
let cv,X;const W=1280,H=720,T=64;
const FGK=["heroD", "mush", "bridge", "mud", "thorns", "flowers", "rock", "tree3", "tree2", "tree1", "heroWin", "heroR", "heroU", "grass", "path", "water", "gate", "gateAjar", "mapPaper", "owl", "boar", "bee", "key", "stone", "surpOpen", "surp", "goldOpen", "gold", "scroll", "heroKey"];const IMGSRC={};FGK.forEach(k=>IMGSRC[k]='img/forest/'+k+'.webp?v=1');
const pic=(k,h,st='')=>`<img src="${IMGSRC[k]}" style="height:${h}em;${st}" alt="">`;
const IMG={};function loadImgs(){if(IMG.grass)return;for(const k in IMGSRC){IMG[k]=new Image();IMG[k].src=IMGSRC[k]}}
let PAT=null;function pats(){if(PAT)return PAT;if(!IMG.grass.complete||!IMG.path.complete||!IMG.water.complete)return null;PAT={};['grass','path','water'].forEach(k=>{const p=X.createPattern(IMG[k],'repeat');p.setTransform(new DOMMatrix().scale(.5));PAT[k]=p});return PAT}
function spr(k,cx,by,h,flip){const im=IMG[k];if(!im||!im.complete||!im.naturalWidth)return false;const w=im.naturalWidth*h/im.naturalHeight;X.save();X.translate(cx,by);if(flip)X.scale(-1,1);X.drawImage(im,-w/2,-h,w,h);X.restore();return true}
const $=id=>document.getElementById(id);
let grade=3;

/* ---------- random with a seed, so the forest is the same every time ---------- */
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- sound ---------- */
let AC=null;function snd(k){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
 const tone=(f,d,w,v,at=0,f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.setValueAtTime(f,t+at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+at+d);g.gain.setValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.001,t+at+d);o.connect(g);g.connect(AC.destination);o.start(t+at);o.stop(t+at+d)};
 ({jump:()=>tone(260,.18,'triangle',.08,0,620),land:()=>tone(140,.08,'sine',.07),tick:()=>tone(1320,.05,'triangle',.03),gem:()=>[880,1175,1568,2093].forEach((f,i)=>tone(f,.25,'sine',.07,i*.07)),open:()=>{tone(300,.12,'square',.05);tone(500,.12,'square',.05,.1);tone(800,.3,'triangle',.08,.2)},
   right:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.12,i*.09)),
   wrong:()=>tone(220,.3,'sawtooth',.06,0,130),
   coin:()=>{tone(988,.08,'square',.05);tone(1319,.15,'square',.05,.07)},
   hurt:()=>tone(300,.3,'square',.07,0,90),
   gate:()=>{tone(120,.6,'sawtooth',.05,0,240);[659,784,988].forEach((f,i)=>tone(f,.25,'triangle',.1,.3+i*.12))},
   step:()=>tone(90+Math.random()*30,.05,'triangle',.03),
   map:()=>tone(440,.4,'sine',.05,0,880),
   win:()=>[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>tone(f,.25,'triangle',.12,i*.12))})[k]()}catch(e){}}
function say0(t){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ').replace(/°C/g,' degrees').replace(/\?/g,''));u.lang='en-GB';u.rate=.9;
 const v=speechSynthesis.getVoices();u.voice=v.find(x=>/kate|serena|samantha|female/i.test(x.name)&&x.lang.startsWith('en'))||v.find(x=>x.lang==='en-GB')||null;speechSynthesis.speak(u)}

/* ---------- maths: number and place value, by grade (test bank) ---------- */
const fmt=n=>n.toLocaleString('en-GB');
function opts(ans,spread,n=4){const s=new Set([ans]);let k=0;while(s.size<n&&k++<80){const v=ans+pick([-1,1])*R(1,3)*spread;if(v>=0||ans<0)s.add(v)}let i=1;while(s.size<n)s.add(ans+spread*(i++)*7);return [...s].sort(()=>Math.random()-.5)}
const QB={
 1:[()=>{const a=R(10,89),k=pick([1,10]);return[`What is ${k} more than ${a}?`,a+k,k]},()=>{const t=R(1,9),o=R(0,9);return[`${t} tens and ${o} ones make…`,t*10+o,10]},()=>{const a=R(11,99);return[`How many tens are in ${a}?`,Math.floor(a/10),1]},()=>{const a=R(5,20)*2;return[`Count in 2s: ${a-4}, ${a-2}, …`,a,2]},()=>{const a=R(20,99),k=pick([1,10]);return[`What is ${k} less than ${a}?`,a-k,k]}],
 2:[()=>{const a=R(100,880),k=pick([10,100]);return[`What is ${k} more than ${a}?`,a+k,k]},()=>{const a=R(120,899);return[`How many hundreds are in ${a}?`,Math.floor(a/100),1]},()=>{const a=R(3,12)*50;return[`Count in 50s: ${a-100}, ${a-50}, …`,a,50]},()=>{const a=R(201,989),k=pick([10,100]);return[`What is ${k} less than ${a}?`,a-k,k]},()=>{const h=R(1,9),t=R(0,9),o=R(0,9);return[`${h} hundreds, ${t} tens and ${o} ones make…`,h*100+t*10+o,10]}],
 3:[()=>{const a=R(1000,8900),k=pick([10,100,1000]);return[`What is ${fmt(k)} more than ${fmt(a)}?`,a+k,k]},()=>{const a=R(101,989);return[`Round ${a} to the nearest 10.`,Math.round(a/10)*10,10]},()=>{const a=R(3,12)*25;return[`Count in 25s: ${a-50}, ${a-25}, …`,a,25]},()=>{const th=R(1,9),h=R(1,9),t=R(1,9),o=R(1,9),d=pick([['thousands',th*1000,1000],['hundreds',h*100,100],['tens',t*10,10]]);return[`In ${fmt(th*1000+h*100+t*10+o)}, what is the value of the ${d[0]} digit?`,d[1],d[2]]},()=>{const a=R(1001,9899);return[`Round ${fmt(a)} to the nearest 100.`,Math.round(a/100)*100,100]}],
 4:[()=>{const a=R(10000,98000),k=pick([100,1000,10000]);return[`What is ${fmt(k)} more than ${fmt(a)}?`,a+k,k]},()=>{const a=R(1001,9899);return[`Round ${fmt(a)} to the nearest 100.`,Math.round(a/100)*100,100]},()=>{const a=R(-9,-1),b=R(3,9);return[`It is ${a}°C. It gets ${b}°C warmer. What is the temperature now?`,a+b,1]},()=>{const a=R(12000,98000);return[`Round ${fmt(a)} to the nearest 1,000.`,Math.round(a/1000)*1000,1000]},()=>{const a=R(2,9)*1000+R(1,9)*100;return[`What is ${fmt(a)} ÷ 100?`,a/100,1]}],
 5:[()=>{const a=R(100000,900000),k=pick([1000,10000,100000]);return[`What is ${fmt(k)} more than ${fmt(a)}?`,a+k,k]},()=>{const a=R(123000,987000);return[`Round ${fmt(a)} to the nearest 10,000.`,Math.round(a/10000)*10000,10000]},()=>{const a=R(-12,-2),b=R(4,15);return[`From ${a}°C to ${a+b}°C. How many degrees warmer?`,b,1]},()=>{const n=R(2,9);return[`What is ${n} squared (${n}²)?`,n*n,n]},()=>{const n=pick([4,6,8,9,10,12,15]);return[`Which number is a factor of ${n*7}?`,7,1]}]};
function makeQ(){const [q,a,s]=pick(QB[grade])();return{q,a,o:opts(a,s)}}
const TIPS={1:['To find 10 more, the tens digit goes up by 1!','Counting in 2s: 2, 4, 6, 8, 10… these are even numbers.','A number line helps you count on and back.'],
 2:['To find 100 more, the hundreds digit goes up by 1.','In 345, the 3 means 3 hundreds: 300!','Counting in 50s: 50, 100, 150, 200… it goes up by half a hundred.'],
 3:['Rounding: look at the digit to the right. 5 or more? Round up!','In 4,582 the 4 is worth 4,000.','Roman numerals: I = 1, V = 5, X = 10, L = 50, C = 100.'],
 4:['Negative numbers are below zero, like a cold winter morning: −5°C.','Rounding to the nearest 1,000? Look at the hundreds digit.','Dividing by 100 moves every digit two places to the right.'],
 5:['A square number is a number times itself: 6 × 6 = 36.','A prime number has exactly two factors: 1 and itself.','One million has six zeros: 1,000,000!']};
const FACTS=['Zero is the only number that is neither positive nor negative.','The word "hundred" comes from an old word meaning 120!','A googol is 1 followed by 100 zeros.','Ancient Egyptians used a picture of a frog for 100,000!','If you count one number every second, it takes 11½ days to reach one million.','Bees build their honeycombs from hexagons. Clever bees!'];

/* ---------- build the forest ---------- */
/* tiles: 0 grass, 1 tree, 2 water, 3 path, 4 bridge, 5 rock, 6 thorns, 7 flowers, 8 mud, 9 gate (closed), 10 stone gate (final) */
const MW=60,MH=34;const M=[];const SOLID=new Set([1,2,5,9,10,13]);
const ZONES=[{x0:1,x1:14,name:'Sunny Meadow'},{x0:16,x1:29,name:'Whispering River'},{x0:31,x1:44,name:'Buzzing Woods'},{x0:46,x1:58,name:'Ancient Hill'}];
const GATES=[{x:15,y:8},{x:30,y:26},{x:45,y:9}];
const BOXES=[ // k: q = golden question box (gives a key), s = surprise box
 {x:5,y:5,k:'q',z:0},{x:22,y:29,k:'q',z:1},{x:41,y:4,k:'q',z:2},
 {x:11,y:29,k:'s',z:0},{x:26,y:4,k:'s',z:1},{x:35,y:30,k:'s',z:2},{x:55,y:28,k:'s',z:3},{x:2,y:18,k:'s',z:0}];
const FINAL={x:56,y:6};
function build(){seed=11;for(let y=0;y<MH;y++){M[y]=[];for(let x=0;x<MW;x++)M[y][x]=0}
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<MW&&y<MH)M[y][x]=v};
 for(let x=0;x<MW;x++){set(x,0,1);set(x,MH-1,1)}for(let y=0;y<MH;y++){set(0,y,1);set(MW-1,y,1)}
 [15,30,45].forEach(wx=>{for(let y=0;y<MH;y++){set(wx,y,1);set(wx+(y%3===0?0:0),y,1)}});
 // path through the forest (start → gates → final)
 const pts=[[3,30],[3,20],[8,12],[14,8],[15,8],[18,9],[20,14],[26,20],[29,26],[30,26],[33,24],[36,18],[40,12],[44,9],[45,9],[49,12],[53,9],[56,7]];
 for(let i=0;i<pts.length-1;i++){let [x,y]=pts[i];const [x2,y2]=pts[i+1];while(x!==x2||y!==y2){set(x,y,3);if(x!==x2)x+=Math.sign(x2-x);else y+=Math.sign(y2-y)}set(x2,y2,3)}
 // river in zone 2, with a bridge where the path crosses
 for(let y=1;y<MH-1;y++){const rx=22+Math.round(Math.sin(y/3)*1.5);for(let k=0;k<2;k++){if(M[y][rx+k]===3)set(rx+k,y,4);else set(rx+k,y,2)}}
 // little pond in zone 1 and zone 4
 for(let y=22;y<26;y++)for(let x=7;x<11;x++)set(x,y,2);
 for(let y=17;y<20;y++)for(let x=50;x<54;x++)set(x,y,2);
 // trees, rocks, flowers, thorns, mud
 for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(M[y][x]!==0)continue;const r=rnd();
  const z=x<15?0:x<30?1:x<45?2:3;const dens=[.16,.18,.26,.2][z];
  if(r<dens)set(x,y,1);else if(r<dens+.03)set(x,y,5);else if(r<dens+.08)set(x,y,7);else if(z===2&&r<dens+.13)set(x,y,6);else if(z===1&&r<dens+.12)set(x,y,8)}
 // clear around boxes, gates, start, final
 const clear=(cx,cy,r)=>{for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(x>0&&y>0&&x<MW-1&&y<MH-1&&![2,4,3].includes(M[y][x])&&![15,30,45].includes(x))set(x,y,0)};
 BOXES.forEach(b=>clear(b.x,b.y,1));clear(3,30,2);clear(FINAL.x,FINAL.y,2);GATES.forEach(g=>{clear(g.x-1,g.y,1);clear(g.x+1,g.y,1)});
 GATES.forEach(g=>set(g.x,g.y,9));set(FINAL.x,FINAL.y-2,10);
 // make sure every box and gate can be reached (cut a path if not)
 [[...BOXES.map(b=>[b.x,b.y])],[[FINAL.x,FINAL.y]]].flat().forEach(([tx,ty])=>{const zx=tx<15?3:tx<30?16:tx<45?31:46;const sy=tx<15?30:tx<30?8:tx<45?26:9;
   let x=zx,y=sy;while(x!==tx||y!==ty){if(M[y][x]===1||M[y][x]===5||M[y][x]===6)set(x,y,0);if(Math.abs(tx-x)>Math.abs(ty-y))x+=Math.sign(tx-x);else y+=Math.sign(ty-y)}});
 // fix any river crossings needed for boxes: a stepping stone bridge
 for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++)if(M[y][x]===0&&M[y][x-1]===2&&M[y][x+1]===2)set(x,y,4);
 // jump secrets: islands in the ponds, a stepping stone in the river, a ring of rocks in Buzzing Woods
 const g0=(x,y)=>{if(x>0&&y>0&&x<MW-1&&y<MH-1&&![15,30,45].includes(x)&&![2,3,4,9,10,11].includes(M[y][x]))set(x,y,0)};
 [[8,23],[9,23],[8,24],[9,24]].forEach(([x,y])=>set(x,y,0));[[6,23],[6,24],[5,23],[5,24]].forEach(([x,y])=>g0(x,y));
 [[51,18],[52,18]].forEach(([x,y])=>set(x,y,0));[[49,18],[48,18],[49,17],[49,19]].forEach(([x,y])=>g0(x,y));
 {const y=16,rx=22+Math.round(Math.sin(y/3)*1.5);if(M[y][rx]===2&&M[y][rx+1]===2){set(rx+1,y,11);g0(rx-1,y);g0(rx-2,y);g0(rx+2,y);g0(rx+3,y)}}
 for(let y=25;y<=29;y++)for(let x=38;x<=42;x++)g0(x,y);
 for(let y=26;y<=28;y++)for(let x=39;x<=41;x++)if(!(x===40&&y===27)&&M[y][x]===0)set(x,y,5);
}
/* ---------- Whispering River: a number line of stepping stones (maths as part of the play) ----------
   The river crossing is a pond with 11 stepping stones laid out as a number line. Only the two ends are labelled.
   The child walks along the stones and hops (Jump / Space) on the number asked for. The right stone lowers the bridge.
   Tiles: 12 = numbered stepping stone, 13 = raised bridge (closed). */
const RVX0=17,RVY=14,RVX1=28;
function riverPond(){for(let y=RVY-2;y<=RVY+2;y++)for(let x=RVX0;x<=RVX1;x++)M[y][x]=2;
 for(let x=RVX0;x<RVX0+11;x++)M[RVY][x]=12;M[RVY][RVX1]=13;
 for(let y=8;y<=RVY;y++)M[y][16]=3;for(let y=RVY;y<=20;y++)M[y][29]=3;for(let x=26;x<=29;x++)M[20][x]=3}
const RVLAB=v=>v<0?'−'+fmt(-v):fmt(v);
function rvCfg(){const kg=live()&&+ME.grade<=0,k1=R(1,8);
 if(kg)return pick([{a:0,s:1,c:'Y1-NPV-4'}]);
 return pick({1:[{a:0,s:10,c:'Y2-NPV-3'},{a:0,s:2,c:'Y2-NPV-3'}],
  2:[{a:0,s:100,c:'Y3-NPV-4'},{a:k1*100,s:10,c:'Y3-NPV-4'}],
  3:[{a:0,s:1000,c:'Y4-NPV-6'},{a:k1*1000,s:100,c:'Y4-NPV-6'},{a:-5,s:1,c:'Y4-NPV-3'}],
  4:[{a:0,s:10000,c:'Y5-NPV-1'},{a:-5,s:1,c:'Y5-NPV-3'},{a:-10,s:2,c:'Y5-NPV-3'}],
  5:[{a:0,s:100000,c:'Y6-NPV-1'},{a:-50,s:10,c:'Y6-NPV-3'},{a:-25,s:5,c:'Y6-NPV-3'}]}[grade]||[{a:0,s:10,c:'Y2-NPV-3'}])}
function RV(){if(!G.river){const o=rvCfg();G.river={ok:false,tries:0,a:o.a,s:o.s,c:o.c,ti:R(1,9),show:{0:1,10:1},wob:{},said:false,fed:false};M[RVY][RVX1]=13}return G.river}
const rvVal=i=>{const r=RV();return r.a+i*r.s};
function rvAsk(){const r=RV();return `Hop onto ${RVLAB(rvVal(r.ti))} on the number line to cross the river!`}
function rvFeed(ok){const r=RV();if(r.fed)return;r.fed=true;try{if(live()&&window.LabStudent&&LabStudent.feed)LabStudent.feed(r.c,ok)}catch(e){}}
function hop(tx){const r=RV();if(r.ok)return;const i=tx-RVX0;if(i<0||i>10)return;const v=rvVal(i),want=rvVal(r.ti),cx=tx*T+32,cy=RVY*T+30;
 K.u=K.d=K.l=K.r=0;G.squash=10;snd('jump');
 if(i===r.ti){r.ok=true;r.show[i]=1;rvFeed(r.tries===0);M[RVY][RVX1]=4;const c=r.tries===0?20:10;G.coins+=c;
  snd('right');setTimeout(()=>snd('gate'),450);
  for(let k=0;k<26;k++)G.parts.push({x:cx+R(-30,30),y:cy+R(-30,10),vx:R(-30,30)/10,vy:R(-50,-15)/10,g:.09,l:44,c:pick(['#FFE08A','#FFFFFF','#FFBC04','#45C1FD']),star:1,r:R(5,10)});
  G.parts.push({x:cx,y:cy-50,vx:0,vy:-.8,l:80,txt:RVLAB(v)+' ✓',c:'#FFE08A'});G.parts.push({x:RVX1*T+32,y:RVY*T,vx:0,vy:-1,l:90,txt:'Bridge down! 🌉',c:'#FFE08A'});
  const m=`${RVLAB(v)}! The stones hold. The bridge is down, cross the river! +${c} coins`;toast(m);say(`${RVLAB(v)}! The stones hold. Cross the river!`);fgSave();hud();goal();return}
 r.tries++;rvFeed(false);r.show[i]=1;r.wob[i]=28;snd('wrong');G.shake=6;
 for(let k=0;k<14;k++)G.parts.push({x:cx+R(-20,20),y:cy+10,vx:R(-25,25)/10,vy:R(-45,-20)/10,g:.18,l:30,c:pick(['#BFE6FF','#FFFFFF','#7DB9D8']),r:R(3,6)});
 if(r.tries===2)r.show[5]=1;if(r.tries>=3)for(let k=0;k<=10;k++)r.show[k]=1;
 const m=v>want?`That's ${RVLAB(v)}. Too far! ${RVLAB(want)} is smaller.`:`That's ${RVLAB(v)}. Not far enough! ${RVLAB(want)} is bigger.`;
 toast(m+(r.tries===2?' Look, the middle stone is showing its number now.':r.tries>=3?' Now every stone shows its number.':''));say(m)}
function drawStone(x,y,sx,sy){const r=RV(),i=x-RVX0,P=pats();X.save();X.translate(-G.cam.x,-G.cam.y);X.fillStyle=P?P.water:'#4FA9E0';X.fillRect(x*T,y*T,T,T);X.restore();
 const ok=r.ok&&i===r.ti,w=r.wob[i]||0;if(w>0)r.wob[i]--;const dx=w?Math.sin(w*1.3)*5:0,dy=w?Math.abs(Math.sin(w*.7))*4:0;
 if(ok){X.fillStyle='rgba(255,214,74,'+(.45+Math.sin(G.t/8)*.15)+')';X.beginPath();X.ellipse(sx+32,sy+36,34,20,0,0,7);X.fill()}
 X.strokeStyle='rgba(255,255,255,'+(.35+Math.sin(G.t/14+i)*.15)+')';X.lineWidth=2;X.beginPath();X.ellipse(sx+32+dx,sy+38+dy,30,15,0,0,7);X.stroke();
 X.fillStyle='#6E7378';X.beginPath();X.ellipse(sx+32+dx,sy+39+dy,25,12,0,0,7);X.fill();X.fillStyle=ok?'#8FD3A0':'#A9B0B4';X.beginPath();X.ellipse(sx+31+dx,sy+35+dy,23,10,0,0,7);X.fill();X.fillStyle='rgba(255,255,255,.4)';X.beginPath();X.ellipse(sx+24+dx,sy+32+dy,9,3,0,0,7);X.fill();
 // the number line under the stones
 X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;X.beginPath();X.moveTo(sx+(i===0?32:0),sy+56);X.lineTo(sx+(i===10?32:T),sy+56);X.stroke();X.beginPath();X.moveTo(sx+32,sy+50);X.lineTo(sx+32,sy+62);X.stroke();
 if(r.show[i]){const t=RVLAB(rvVal(i));X.font='700 19px Fredoka';X.textAlign='center';const tw=X.measureText(t).width+14;rr(sx+32-tw/2,sy+44-32,tw,24,11,ok?'#1E9E5A':'rgba(255,255,255,.95)',ok?'#17703D':'#1B2445');X.fillStyle=ok?'#fff':'#1B2445';X.fillText(t,sx+32,sy+44-14)}}
function drawRaised(sx,sy){const P=pats();X.save();X.translate(-G.cam.x,-G.cam.y);X.fillStyle=P?P.water:'#4FA9E0';X.fillRect(Math.round(sx+G.cam.x),Math.round(sy+G.cam.y),T,T);X.restore();
 X.fillStyle='rgba(0,0,0,.2)';X.fillRect(sx+8,sy+54,48,6);X.fillStyle='#8A5A2B';X.fillRect(sx+10,sy-20,10,76);X.fillRect(sx+44,sy-20,10,76);X.fillStyle='#B98B4A';for(let k=0;k<5;k++)X.fillRect(sx+6,sy-14+k*14,52,9);
 X.fillStyle='#FFF4D6';X.beginPath();X.arc(sx+32,sy-26,14,0,7);X.fill();X.strokeStyle='#8A5A2B';X.lineWidth=3;X.stroke();X.fillStyle='#8A5A2B';X.font='700 20px Fredoka';X.textAlign='center';X.fillText('?',sx+32,sy-19)}

build();riverPond();
const SECRETS=[[9*T,24*T],[52*T,18*T+32],[40*T+32,27*T+32]];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(M[y][x]===11)SECRETS.push([x*T+32,y*T+32]);

/* ---------- game state ---------- */
let G;function reset(){G={px:3*T+32,py:30*T+32,dir:'u',walk:0,hearts:3,coins:0,gems:0,keys:0,inv:0,boxes:BOXES.map(b=>({...b,open:false,anim:0})),
 gates:GATES.map(g=>({...g,open:false,anim:0})),final:{open:false,step:0,anim:0},seen:Array.from({length:MH},()=>Array(MW).fill(false)),
 cam:{x:0,y:0},t:0,parts:[],pause:true,picks:SECRETS.map(([x,y])=>({x,y,got:false,hint:false})),pet:{x:3*T+32,y:30*T+80,z:0},trail:[],amb:[],fly:[],mood:0,shake:0,squash:0,first:0,asked:0,zone:0,
 critters:[{k:'boar',x:20*T,y:20*T,vx:2.2,vy:0,min:17*T,max:29*T},{k:'boar',x:24*T,y:7*T,vx:0,vy:2,min:3*T,max:10*T},
  {k:'bee',x:33*T,y:12*T,a:0,cx:34*T,cy:13*T,r:110},{k:'bee',x:38*T,y:22*T,a:2,cx:38*T,cy:22*T,r:130},{k:'bee',x:42*T,y:16*T,a:4,cx:41*T,cy:16*T,r:100},{k:'bee',x:35*T,y:6*T,a:1,cx:36*T,cy:7*T,r:90}]};
 reveal();hud();goal()}
let HUDK='';function hud(){const hk=[G.hearts,G.coins,G.gems,G.keys].join();if(hk===HUDK)return;HUDK=hk;$('fg-hearts').textContent='❤️'.repeat(G.hearts)+'🤍'.repeat(Math.max(0,3-G.hearts));$('fg-coins').textContent='🪙 '+G.coins;$('fg-gems').textContent='💎 '+G.gems;$('fg-keys').innerHTML=pic('key',1.1,'vertical-align:-.2em')+' '+G.keys+'/4'}
function nextTarget(){const q=G.boxes.find(b=>b.k==='q'&&!b.open);if(q)return{x:q.x,y:q.y,t:'box'};const k=G.gates.find(g=>!g.open);if(k)return{x:k.x,y:k.y,t:'gate'};return{x:FINAL.x,y:FINAL.y-2,t:'final'}}
function goal(){if(G.zone===1&&G.river&&!G.river.ok&&G.river.said){$('fg-goal').textContent='🪨 '+rvAsk();return}const n=G.boxes.filter(b=>b.k==='q'&&b.open).length;const tg=nextTarget();
 $('fg-goal').textContent=tg.t==='final'?'📍 Go to the Ancient Stone Gate! 🏛':`📍 ${ZONES[Math.min(n,3)].name}: find the golden box ✖`}
function toast(t){const e=$('fg-toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.k);toast.k=setTimeout(()=>e.style.opacity=0,2200)}
function reveal(){const cx=Math.floor(G.px/T),cy=Math.floor(G.py/T);for(let y=cy-5;y<=cy+5;y++)for(let x=cx-6;x<=cx+6;x++)if(x>=0&&y>=0&&x<MW&&y<MH&&(x-cx)**2+(y-cy)**2<=30)G.seen[y][x]=true}

/* ---------- input: keys and on-screen pad ---------- */
const K={u:0,d:0,l:0,r:0};
const KM={ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d',ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r'};
addEventListener('keydown',e=>{if(!ON||busy(e))return;music();if(KM[e.key]){K[KM[e.key]]=1;e.preventDefault()}if((e.key===' '||e.key==='Enter')&&near){e.preventDefault();interact()}else if(e.key===' '){e.preventDefault();if(!e.repeat)jump()}if(e.key==='m'||e.key==='M')showMap(false)});
addEventListener('keyup',e=>{if(!ON)return;if(KM[e.key])K[KM[e.key]]=0});
function bindUI(){document.querySelectorAll('#fgw .fg-pad button').forEach(b=>{const d=b.dataset.d;const on=e=>{e.preventDefault();K[d]=1;b.classList.add('fg-on')},off=e=>{e.preventDefault();K[d]=0;b.classList.remove('fg-on')};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)});
$('fg-act').addEventListener('pointerdown',e=>{e.preventDefault();interact()});
$('fg-jump').addEventListener('pointerdown',e=>{e.preventDefault();music();jump()});
WRAP.addEventListener('pointerdown',()=>music());
$('fg-mus').classList.toggle('off',!musOn());$('fg-mus').textContent=musOn()?'🎵':'🔇';
$('fg-mus').onclick=()=>{const on=!musOn();try{localStorage.setItem('mq-music',on?'on':'off')}catch(e){}$('fg-mus').classList.toggle('off',!on);$('fg-mus').textContent=on?'🎵':'🔇';music();setVol()};
$('fg-mapbtn').onclick=()=>showMap(false);$('fg-exit').onclick=()=>stop(true);}

/* ---------- movement ---------- */
const tileAt=(px,py)=>{const x=Math.floor(px/T),y=Math.floor(py/T);return (x<0||y<0||x>=MW||y>=MH)?1:M[y][x]};
const solidAt=(px,py)=>{const v=tileAt(px,py);if(v===9){const g=G.gates.find(g=>g.x===Math.floor(px/T)&&g.y===Math.floor(py/T));return !(g&&g.open)}if(v===10)return !G.final.open;
 if(G.boxes.some(b=>Math.floor(px/T)===b.x&&Math.floor(py/T)===b.y))return true;return SOLID.has(v)};
const hits=(x,y)=>{const r=18;return solidAt(x-r,y-r+10)||solidAt(x+r,y-r+10)||solidAt(x-r,y+r)||solidAt(x+r,y+r)};
/* ---------- jump: hop over rocks, thorns, mud and one square of water (not trees, gates or boxes) ---------- */
const JUMPABLE=new Set([0,2,3,4,5,6,7,8,11,12]);
const airOK=(x,y)=>{const r=18;return [[x-r,y-r+10],[x+r,y-r+10],[x-r,y+r],[x+r,y+r]].every(([px,py])=>JUMPABLE.has(tileAt(px,py))&&!G.boxes.some(b=>Math.floor(px/T)===b.x&&Math.floor(py/T)===b.y))};
function jump(){if(!G||G.pause||G.jump)return;if(tileAt(G.px,G.py)===12&&!RV().ok){hop(Math.floor(G.px/T));return}const v={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[G.dir]||[0,-1];
 let blocked=false,land=0,free=0;
 for(let d=4;d<=2*T;d+=4){const x=G.px+v[0]*d,y=G.py+v[1]*d;if(!airOK(x,y))break;
  if(hits(x,y))blocked=true;else if(blocked){land=d;break}else{free=d;if(d>=.9*T){land=d;break}}}
 if(!land)land=free;
 G.jump={t:0,n:land>T?30:24,x0:G.px,y0:G.py,x1:G.px+v[0]*land,y1:G.py+v[1]*land};snd('jump');dust(6,1.2)}
function dust(n,sp){for(let i=0;i<n;i++){const an=i/n*6.28;G.parts.push({x:G.px+Math.cos(an)*10,y:G.py+20+Math.sin(an)*4,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp*.4,l:22,c:'rgba(196,176,136,.8)',r:4,grow:.3})}}
let near=null;
function update(){G.t++;if(G.pause)return;
 if(G.jump){const J=G.jump;J.t++;const k=Math.min(1,J.t/J.n);G.px=J.x0+(J.x1-J.x0)*k;G.py=J.y0+(J.y1-J.y0)*k;G.walk=0;if(J.t>=J.n){G.jump=null;snd('land');G.squash=10;dust(10,1.7)}}
 else{let dx=(K.r-K.l),dy=(K.d-K.u);if(dx&&dy){dx*=.71;dy*=.71}
 let sp=4.2;if(tileAt(G.px,G.py)===8)sp=2;
 if(dx||dy){G.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');G.walk++;if(G.walk%16===0)snd('step');if(G.walk%10===5)G.parts.push({x:G.px+R(-8,8),y:G.py+20,vx:R(-5,5)/10,vy:-.3,l:24,c:tileAt(G.px,G.py)===8?'rgba(120,90,60,.7)':'rgba(196,176,136,.65)',r:4,grow:.35})}else G.walk=0;
 const nx=G.px+dx*sp,ny=G.py+dy*sp;if(!hits(nx,G.py))G.px=nx;if(!hits(G.px,ny))G.py=ny;
 if(tileAt(G.px,G.py)===6&&G.inv===0){hurt('Ouch, thorns! 🌵')}}
 if(G.squash>0)G.squash--;if(G.shake>0)G.shake--;
 step2()
 G.critters.forEach(c=>{if(c.k==='boar'){c.x+=c.vx;c.y+=c.vy;if(c.vx&&(c.x<c.min||c.x>c.max))c.vx*=-1;if(c.vy&&(c.y<c.min||c.y>c.max))c.vy*=-1}
  else{c.a+=.025;c.x=c.cx+Math.cos(c.a)*c.r;c.y=c.cy+Math.sin(c.a*1.3)*c.r*.6}
  if(G.inv===0&&!G.jump&&Math.hypot(c.x-G.px,c.y-G.py)<40){const ang=Math.atan2(G.py-c.y,G.px-c.x);for(let i=0;i<12;i++){const tx=G.px+Math.cos(ang)*6,ty=G.py+Math.sin(ang)*6;if(!hits(tx,ty)){G.px=tx;G.py=ty}}hurt(c.k==='bee'?'Bzzz! A bee stung you! 🐝':'The wild boar bumped you! 🐗')}});
 if(G.inv>0)G.inv--;
 reveal();
 // zone check
 const z=G.px<15*T?0:G.px<30*T?1:G.px<45*T?2:3;if(z!==G.zone){G.zone=z;toast('📍 '+ZONES[z].name);talk('zone'+z);goal()}
 // near a box / final gate?
 near=null;G.boxes.forEach(b=>{if(!b.open&&Math.hypot(b.x*T+32-G.px,b.y*T+32-G.py)<80)near=b});
 if(!near&&!G.final.open&&G.keys>=3&&Math.hypot(FINAL.x*T+32-G.px,(FINAL.y-2)*T+32-G.py)<110)near='final';
 if(!near&&!G.jump&&tileAt(G.px,G.py)===12&&!RV().ok)near={stone:1,x:Math.floor(G.px/T),y:Math.floor(G.py/T)};
 if(!RV().ok&&!RV().said&&G.zone===1&&Math.hypot(16*T+32-G.px,RVY*T+32-G.py)<4*T){RV().said=true;toast('🪨 '+rvAsk());say(rvAsk());goal()}
 $('fg-act').style.display=near?'block':'none';$('fg-act').textContent=near==='final'?'Gate':near&&near.stone?'Hop':'Open';
 G.parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g||0;p.l--;if(p.grow)p.r+=p.grow});G.parts=G.parts.filter(p=>p.l>0);
 G.boxes.forEach(b=>{if(b.open&&b.anim<40){b.anim++;if(b.anim<26&&b.anim%2)G.parts.push({x:b.x*T+32+R(-26,26),y:b.y*T+20+R(-20,10),vx:R(-20,20)/10,vy:R(-40,-10)/10,g:.08,l:34,c:pick(['#FFE08A','#FFFFFF','#FFBC04']),star:1,r:R(5,9)})}});G.gates.forEach(g=>{if(g.open&&g.anim<60)g.anim++});if(G.final.open&&G.final.anim<80)G.final.anim++;
 const tx=G.px-W/2,ty=G.py-H/2;G.cam.x+=(Math.max(0,Math.min(tx,MW*T-W))-G.cam.x)*.12;G.cam.y+=(Math.max(0,Math.min(ty,MH*T-H))-G.cam.y)*.12;
 hud();}
function hurt(msg){G.hearts--;G.inv=100;G.shake=16;snd('hurt');toast(msg);for(let i=0;i<10;i++)G.parts.push({x:G.px,y:G.py-20,vx:R(-4,4),vy:R(-6,-2),g:.3,l:30,c:'#E05A47'});
 if(G.hearts<=0){G.hearts=3;const zs=[[3,30],[16,8],[31,26],[46,9]][G.zone];G.px=zs[0]*T+32;G.py=zs[1]*T+32;toast('Back to the start of this area. You can do it! 💪')}hud()}

/* ---------- boxes and questions ---------- */
function interact(){if(!near||G.pause)return;if(near==='final'){openFinal();return}if(near.stone){hop(near.x);return}const b=near;
 snd('open');G.pause=true;K.u=K.d=K.l=K.r=0;
 if(b.k==='q')askBox(b);else surprise(b)}
function card(html){$('fg-ov').innerHTML=`<div class="fg-card">${html}</div>`;$('fg-ov').hidden=false}
function close(){$('fg-ov').hidden=true;$('fg-ov').innerHTML='';G.pause=false;goal()}
function askBox(b,first=true){const Q=makeQ();G.asked++;let tries=0;
 card(`<div class="fg-big">${pic("goldOpen",4.5)}</div><h2>A golden box! Answer to open it</h2><div class="fg-q">${Q.q}</div><div class="fg-ans">${Q.o.map(v=>`<button data-v="${v}">${fmt(v)}</button>`).join('')}</div><div class="fg-fb" id="fb"></div><button class="fg-say" id="fg-sayq">🔊 Read it to me</button>`);
 say(Q.q);$('fg-sayq').onclick=()=>say(Q.q);
 document.querySelectorAll('.ans button').forEach(btn=>btn.onclick=()=>{const v=+btn.dataset.v;if(btn.classList.contains('bad'))return;
  if(v===Q.a){btn.classList.add('good');snd('right');if(tries===0)G.first++;b.open=true;G.keys++;G.coins+=tries===0?30:15;
   setTimeout(()=>{const gi=G.keys-1;const gate=G.gates[gi];
    card(`<div class="fg-big">${pic("heroKey",6)}</div><h2>Correct! You found a key!</h2><p>+${tries===0?30:15} 🪙 coins</p><p>${gate?'The gate to <b>'+ZONES[gi+1].name+'</b> is now open. Keep exploring!':'You have all the keys! Go to the <b>Ancient Stone Gate</b> on the hill.'}</p><button class="fg-go" id="fg-ok">Let’s go! ➜</button>`);
    $('fg-ok').onclick=()=>{if(gate){gate.open=true;snd('gate');G.parts.push({x:gate.x*T+32,y:gate.y*T,vx:0,vy:-1,l:90,txt:'Gate open! 🔓',c:'#FFE08A'})}close()}},700)}
  else{tries++;btn.classList.add('bad');snd('wrong');$('fb').textContent=tries===1?'Not quite. Have another go!':'Read the question again slowly. You can do it!'}})}
function surprise(b){b.open=true;const r=b.x%5;let html;
 if(r===0){G.coins+=25;html=`<div class="fg-big">${pic("surpOpen",4.5)}</div><h2>🪙 Bonus coins!</h2><p>+25 coins for exploring!</p>`;snd('coin')}
 else if(r===1){G.gems++;html=`<div class="fg-big">${pic("surpOpen",4.5)}</div><h2>💎 A sparkling gem!</h2><p>+1 gem. Spend gems in Math City!</p>`;snd('right')}
 else if(r===2){const t=pick(TIPS[grade]);html=`<div class="fg-owlrow">${pic("owl",6)}<div><h2>💡 Wise Owl’s maths tip!</h2><p>${t}</p></div></div>`;say(t)}
 else if(r===3){const f=pick(FACTS);html=`<div class="fg-owlrow">${pic("owl",6)}<div><h2>🤓 Wise Owl’s amazing fact!</h2><p>${f}</p></div></div>`;say(f)}
 else{G.hearts=Math.min(G.hearts+1,4);html=`<div class="fg-big">${pic("surpOpen",4.5)}</div><h2>❤️ Extra heart!</h2><p>You found an extra life.</p>`;snd('right')}
 card(html+`<button class="fg-go" id="fg-ok">Keep exploring ➜</button>`);$('fg-ok').onclick=close;hud()}
function openFinal(){G.pause=true;K.u=K.d=K.l=K.r=0;const step=()=>{if(G.final.step>=3){G.final.open=true;snd('gate');G.keys=4;hud();setTimeout(win,1500);close();return}
  const Q=makeQ();G.asked++;let tries=0;
  card(`<div class="fg-big">${pic("stone",5)}</div><h2>The Ancient Stone Gate · Riddle ${G.final.step+1} of 3</h2><div class="fg-q">${Q.q}</div><div class="fg-ans">${Q.o.map(v=>`<button data-v="${v}">${fmt(v)}</button>`).join('')}</div><div class="fg-fb" id="fb"></div><button class="fg-say" id="fg-sayq">🔊 Read it to me</button>`);
  say(Q.q);$('fg-sayq').onclick=()=>say(Q.q);
  document.querySelectorAll('.ans button').forEach(btn=>btn.onclick=()=>{if(btn.classList.contains('bad'))return;if(+btn.dataset.v===Q.a){btn.classList.add('good');snd('right');if(!tries)G.first++;G.final.step++;setTimeout(step,800)}else{tries++;btn.classList.add('bad');snd('wrong');$('fb').textContent='Not quite. Try again!'}})};step()}
function win(){G.pause=true;snd('win');const pct=G.asked?G.first/G.asked:1,st=pct>=.85?3:pct>=.6?2:1;G.coins+=50;G.gems+=2;hud();
 $('fg-ov').innerHTML=`<div class="fg-parch"><div class="fg-row" style="gap:0">${pic("heroKey",6.5)}${pic("goldOpen",4.5,"margin-left:-.3em")}</div><h1>🏆 You explored Number Forest!</h1><div style="font-size:4em">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div><p>🪙 ${G.coins} coins · 💎 ${G.gems} gems · ${G.first} of ${G.asked} right first time</p><p>Badge earned: <b>Forest Explorer</b></p><div class="fg-row"><button class="fg-go" id="fg-again">Play again ↺</button></div></div>`;
 $('fg-ov').hidden=false;$('fg-again').onclick=()=>{intro()}}

/* ---------- drawing ---------- */
function rr(x,y,w,h,r,f,s){X.beginPath();X.roundRect(x,y,w,h,r);if(f){X.fillStyle=f;X.fill()}if(s){X.strokeStyle=s;X.lineWidth=3;X.stroke()}}
const hash=(x,y)=>((x*73856093)^(y*19349663))>>>0;
function drawTile(x,y,v,sx,sy){const h=hash(x,y);
 if(v===3){const P=pats();X.save();X.translate(-G.cam.x,-G.cam.y);X.fillStyle=P?P.path:'#E8C98A';X.fillRect(x*T,y*T,T,T);X.restore()}
 if(v===2||v===4){const P=pats();X.save();X.translate(-G.cam.x,-G.cam.y);X.fillStyle=P?P.water:'#4FA9E0';X.fillRect(x*T,y*T,T,T);X.restore();X.strokeStyle='rgba(255,255,255,.45)';X.lineWidth=3;const o=(G.t/3+h)%T;X.beginPath();X.moveTo(sx+10,sy+o);X.quadraticCurveTo(sx+26,sy+o-5,sx+42,sy+o);X.stroke();
  if((h+((G.t/6)|0))%19===0){const gx=sx+10+h%44,gy=sy+10+(h>>5)%44;X.fillStyle='rgba(255,255,255,.85)';X.fillRect(gx-1,gy-6,2,12);X.fillRect(gx-6,gy-1,12,2)}}
 if(v===11){const P=pats();X.save();X.translate(-G.cam.x,-G.cam.y);X.fillStyle=P?P.water:'#4FA9E0';X.fillRect(x*T,y*T,T,T);X.restore();X.strokeStyle='rgba(255,255,255,'+(.35+Math.sin(G.t/14)*.15)+')';X.lineWidth=2;X.beginPath();X.ellipse(sx+32,sy+38,30+Math.sin(G.t/14)*2,15,0,0,7);X.stroke();X.fillStyle='#6E7378';X.beginPath();X.ellipse(sx+32,sy+39,25,12,0,0,7);X.fill();X.fillStyle='#A9B0B4';X.beginPath();X.ellipse(sx+31,sy+35,23,10,0,0,7);X.fill();X.fillStyle='rgba(255,255,255,.4)';X.beginPath();X.ellipse(sx+24,sy+32,9,3,0,0,7);X.fill()}
 if(v===7){if(h%3===0)spr('mush',sx+32,sy+58,46);else spr('flowers',sx+32,sy+58,48)}
 if(v===8)spr('mud',sx+32,sy+54,40);
 if(v===5){X.fillStyle='rgba(0,0,0,.18)';X.beginPath();X.ellipse(sx+34,sy+56,26,8,0,0,7);X.fill();spr('rock',sx+32,sy+60,56)}
 if(v===6)spr('thorns',sx+32,sy+62,60);
}
function drawTree(sx,sy,h){X.fillStyle='rgba(0,0,0,.2)';X.beginPath();X.ellipse(sx+32,sy+60,28,9,0,0,7);X.fill();const k=['tree1','tree2','tree3','tree1','tree2'][h%5];X.save();X.translate(sx+32,sy+66);X.rotate(Math.sin(G.t/45+h%7)*.022+Math.sin(G.t/17+h%5)*.006);spr(k,0,0,k==='tree2'?118:108);X.restore()}
function drawBox(b,sx,sy){const gold=b.k==='q',bob=b.open?0:Math.sin(G.t/12+b.x)*3;
 if(!b.open){X.fillStyle=gold?'rgba(255,215,80,.4)':'rgba(190,160,255,.4)';X.beginPath();X.arc(sx+32,sy+34,34+Math.sin(G.t/10)*4,0,7);X.fill()}
 X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(sx+32,sy+58,28,8,0,0,7);X.fill();
 const k=gold?(b.open?'goldOpen':'gold'):(b.open?'surpOpen':'surp');const sc=b.open&&b.anim<12?1+(12-b.anim)/30:1;
 X.save();X.translate(sx+32,sy+60+bob);X.scale(sc,sc);X.globalAlpha=b.open?.85:1;spr(k,0,0,62);X.restore();X.globalAlpha=1;
 if(b.open&&b.anim<40){X.fillStyle='rgba(255,230,120,'+(1-b.anim/40)+')';X.beginPath();X.moveTo(sx+12,sy+20);X.lineTo(sx+32,sy-50);X.lineTo(sx+52,sy+20);X.fill()}}
function drawGate(g,sx,sy){if(g.open&&g.anim>=60)return;const a=g.open?Math.max(0,1-(g.anim-15)/45):1,lift=g.open?Math.max(0,g.anim-15)*.8:0;
 X.globalAlpha=Math.min(1,a);X.fillStyle='rgba(0,0,0,.2)';X.beginPath();X.ellipse(sx+32,sy+60,40,9,0,0,7);X.fill();
 spr(g.open?'gateAjar':'gate',sx+32,sy+66-lift,100);X.globalAlpha=1;
 if(g.open&&g.anim<40)for(let i=0;i<2;i++)G.parts.push({x:g.x*T+32+R(-30,30),y:g.y*T+R(-30,40),vx:R(-1,1),vy:R(-2,-.5),l:25,c:'#FFE08A'})}
function drawFinal(sx,sy){const ready=G.keys>=3,cx=sx+32,by=sy+82;
 if(ready||G.final.open){X.fillStyle='rgba(120,230,255,'+(G.final.open?.55:.25+Math.sin(G.t/10)*.12)+')';X.beginPath();X.ellipse(cx,by-90,80,110,0,0,7);X.fill()}
 X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(cx,by-4,70,14,0,0,7);X.fill();
 X.save();if(!ready&&!G.final.open)X.filter='grayscale(.9) brightness(.85)';spr('stone',cx,by,210);X.restore();
 if(!ready&&!G.final.open){X.font='700 22px Fredoka';X.textAlign='center';X.strokeStyle='rgba(0,0,0,.5)';X.lineWidth=4;const t='🔒 '+G.keys+'/3 keys';X.strokeText(t,cx,by-215);X.fillStyle='#fff';X.fillText(t,cx,by-215)}}
function drawHero(){const sx=G.px-G.cam.x,sy=G.py-G.cam.y;if(G.inv>0&&G.t%8<4)return;const z=G.jump?Math.sin(Math.PI*G.jump.t/G.jump.n)*42:0,b=z?0:G.walk?Math.abs(Math.sin(G.walk/5))*5:0,sh=1-z/90;
 X.fillStyle='rgba(0,0,0,'+(.22*sh)+')';X.beginPath();X.ellipse(sx,sy+22,20*sh,7*sh,0,0,7);X.fill();
 const k=G.dir==='u'?'heroU':G.dir==='d'?'heroD':'heroR';X.save();X.translate(sx,sy+24-b-z);if(G.squash>0){const q=G.squash/10;X.scale(1+.22*q,1-.18*q)}if(G.walk)X.rotate(Math.sin(G.walk/5)*.06);
 if(!spr(k,0,0,96,G.dir==='l')){X.fillStyle='#8B5CF6';X.fillRect(-14,-60,28,60)}X.restore()}
function drawCritter(c){const sx=c.x-G.cam.x,sy=c.y-G.cam.y;if(sx<-80||sy<-80||sx>W+80||sy>H+80)return;
 if(c.k==='boar'){X.fillStyle='rgba(0,0,0,.2)';X.beginPath();X.ellipse(sx,sy+22,28,7,0,0,7);X.fill();const left=(c.vx||0)<0||(c.vy||0)<0;
  X.save();X.translate(sx,sy+26+Math.abs(Math.sin(G.t/4))*-4);spr('boar',0,0,62,left);X.restore()}
 else{const left=Math.sin(c.a)>0;X.fillStyle='rgba(0,0,0,.15)';X.beginPath();X.ellipse(sx,sy+26,12,4,0,0,7);X.fill();
  X.save();X.translate(sx,sy+18+Math.sin(G.t/6)*4);X.rotate(Math.sin(G.t/3)*.08);spr('bee',0,0,44,left);X.restore()}}
function draw(){if(F3){draw3();return}const cx=G.cam.x,cy=G.cam.y;X.clearRect(0,0,W,H);X.save();if(G.shake>0){const k=G.shake/16*7;X.translate((Math.random()*2-1)*k,(Math.random()*2-1)*k)}{const P=pats();X.save();X.translate(-cx,-cy);X.fillStyle=P?P.grass:'#7BC96F';X.fillRect(cx,cy,W,H);X.restore()}
 const x0=Math.floor(cx/T),y0=Math.floor(cy/T),x1=Math.min(MW-1,x0+W/T+1),y1=Math.min(MH-1,y0+H/T+1);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const v=M[y][x],sx=x*T-cx,sy=y*T-cy;if(v===12)drawStone(x,y,sx,sy);else if(v===13)drawRaised(sx,sy);else drawTile(x,y,v===1||v===9||v===10?0:v,sx,sy)}
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(M[y][x]===4&&(x===0||M[y][x-1]!==4)){let e=x;while(M[y][e+1]===4)e++;const w=(e-x+1)*T+30;X.drawImage(IMG.bridge,x*T-cx-15,y*T-cy-8,w,T+16)}
 // things sorted by row so trees overlap nicely
 for(let y=y0;y<=y1;y++){for(let x=x0;x<=x1;x++){const v=M[y][x],sx=x*T-cx,sy=y*T-cy;if(v===1)drawTree(sx,sy,hash(x,y))
   if(v===9){const g=G.gates.find(g=>g.x===x&&g.y===y);drawGate(g,sx,sy)}}
  G.boxes.forEach(b=>{if(b.y===y)drawBox(b,b.x*T-cx,b.y*T-cy)});
  if(y===FINAL.y-2)drawFinal(FINAL.x*T-cx,(FINAL.y-2)*T-cy);
  G.picks.forEach(p=>{if(!p.got&&Math.floor(p.y/T)===y)drawGem(p.x-cx,p.y-cy)});
  if(PETK&&Math.floor(G.pet.y/T)===y)drawPet();
  if(Math.floor(G.py/T)===y)drawHero()}
 G.critters.forEach(drawCritter);
 // drifting cloud shadows
 for(let i=0;i<6;i++){const wx=((i*977+G.t*.35)%(MW*T+900))-450,wy=(i*613+200)%(MH*T),sx2=wx-cx,sy2=wy-cy;if(sx2<-500||sx2>W+500||sy2<-400||sy2>H+400)continue;
  const gr=X.createRadialGradient(sx2,sy2,20,sx2,sy2,300);gr.addColorStop(0,'rgba(10,30,20,.15)');gr.addColorStop(1,'rgba(10,30,20,0)');X.fillStyle=gr;X.beginPath();X.ellipse(sx2,sy2,320,190,0,0,7);X.fill()}
 // a darker, misty mood in Buzzing Woods
 if(G.mood>.01){X.fillStyle='rgba(8,22,38,'+(.24*G.mood)+')';X.fillRect(-20,-20,W+40,H+40)}
 // fog over unexplored places
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(!G.seen[y][x]){X.fillStyle='rgba(18,48,30,.82)';X.fillRect(Math.round(x*T-cx),Math.round(y*T-cy),T,T)}
 // particles
 G.parts.forEach(p=>{const sx=p.x-cx,sy=p.y-cy;X.globalAlpha=Math.min(1,p.l/30);if(p.txt){X.font='700 34px Fredoka';X.textAlign='center';X.strokeStyle='rgba(0,0,0,.5)';X.lineWidth=5;X.strokeText(p.txt,sx,sy);X.fillStyle=p.c;X.fillText(p.txt,sx,sy)}else if(p.star){X.fillStyle=p.c;X.save();X.translate(sx,sy);X.rotate(G.t/10);const r=p.r||6;X.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,d=i%2?r*.35:r;X.lineTo(Math.cos(a)*d,Math.sin(a)*d)}X.fill();X.restore()}else{X.fillStyle=p.c;X.beginPath();X.arc(sx,sy,p.r||5,0,7);X.fill()}X.globalAlpha=1});
 drawAmb();drawFly();
 // compass arrow pointing to the next goal
 const tg=nextTarget(),tx=tg.x*T+32-G.px,ty=tg.y*T+32-G.py,d=Math.hypot(tx,ty);
 if(d>260){const a=Math.atan2(ty,tx),ax=G.px-cx+Math.cos(a)*70,ay=G.py-cy-10+Math.sin(a)*70;X.save();X.translate(ax,ay);X.rotate(a);X.fillStyle='#FFBC04';X.strokeStyle='#7A4A10';X.lineWidth=3;X.beginPath();X.moveTo(18,0);X.lineTo(-10,-12);X.lineTo(-4,0);X.lineTo(-10,12);X.closePath();X.fill();X.stroke();X.restore()}
 // near prompt
 if(near&&!G.pause){const nx=(near==='final'?FINAL.x:near.x)*T+32-cx,ny=(near==='final'?FINAL.y-2:near.y)*T-cy-30;rr(nx-70,ny-28,140,36,18,'rgba(255,255,255,.95)','#B7791F');X.fillStyle='#5A3D00';X.font='700 20px Fredoka';X.textAlign='center';X.fillText(near==='final'?'Space: solve riddles':near.stone?'Space: hop here':'Space: open box',nx,ny-4)}
 X.restore();drawMini();}


/* ---------- 3D view (forest3d.js): the forest is drawn in 3D, this canvas only draws sparkles, prompts and the arrow on top ---------- */
let F3=null;
function webglOK(){try{const c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')))}catch(e){return false}}
function f3api(){return {M,T,W,H,MW,MH,FINAL,RVX0,RVY,RVX1,hash,cv,RV,rvVal,RVLAB,get G(){return G},get PETK(){return PETK}}}
function load3d(){if(!webglOK())return;import('./forest3d.js?v=1').then(m=>{if(!ON||F3)return;try{F3=m.make(f3api())}catch(e){F3=null;try{console.warn('Number Forest 3D:',e)}catch(_){}}}).catch(()=>{})}
function draw3(){X.clearRect(0,0,W,H);F3.render();const P=(x,y,h)=>F3.proj(x,y,h);
 G.parts.forEach(p=>{const [sx,sy]=P(p.x,p.y,p.txt?70:40);X.globalAlpha=Math.min(1,p.l/30);if(p.txt){X.font='700 34px Fredoka';X.textAlign='center';X.strokeStyle='rgba(0,0,0,.5)';X.lineWidth=5;X.strokeText(p.txt,sx,sy);X.fillStyle=p.c;X.fillText(p.txt,sx,sy)}else if(p.star){X.fillStyle=p.c;X.save();X.translate(sx,sy);X.rotate(G.t/10);const r=p.r||6;X.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,d=i%2?r*.35:r;X.lineTo(Math.cos(a)*d,Math.sin(a)*d)}X.fill();X.restore()}else{X.fillStyle=p.c;X.beginPath();X.arc(sx,sy,p.r||5,0,7);X.fill()}X.globalAlpha=1});
 drawAmb();drawFly();
 const tg=nextTarget(),d=Math.hypot(tg.x*T+32-G.px,tg.y*T+32-G.py);
 if(d>260){const [hx,hy]=P(G.px,G.py,50),[gx,gy]=P(tg.x*T+32,tg.y*T+32,50),a=Math.atan2(gy-hy,gx-hx),ax=hx+Math.cos(a)*80,ay=hy+Math.sin(a)*80;X.save();X.translate(ax,ay);X.rotate(a);X.fillStyle='#FFBC04';X.strokeStyle='#7A4A10';X.lineWidth=3;X.beginPath();X.moveTo(18,0);X.lineTo(-10,-12);X.lineTo(-4,0);X.lineTo(-10,12);X.closePath();X.fill();X.stroke();X.restore()}
 if(near&&!G.pause){const fin=near==='final',[nx,ny]=P((fin?FINAL.x:near.x)*T+32,(fin?FINAL.y-2:near.y)*T+32,fin?250:near.stone?80:95);rr(nx-70,ny-28,140,36,18,'rgba(255,255,255,.95)','#B7791F');X.fillStyle='#5A3D00';X.font='700 20px Fredoka';X.textAlign='center';X.fillText(fin?'Space: solve riddles':near.stone?'Space: hop here':'Space: open box',nx,ny-4)}
 drawMini()}

/* ---------- living world, polish, secret gems and the pet ---------- */
function step2(){
 // falling leaves and fireflies (screen space)
 const A=G.amb;while(A.length<34)A.push({x:Math.random()*W,y:Math.random()*H,a:Math.random()*7,s:.4+Math.random()*.8,k:A.length<14?'l':'f',c:pick(['#E8A33D','#C8D96F','#D9762B','#9BCB5A'])});
 A.forEach(p=>{if(p.k==='l'){p.y+=p.s;p.x+=Math.sin(G.t/30+p.a)*.6;p.a+=.03}else{p.x+=Math.sin(G.t/50+p.a)*.5;p.y+=Math.cos(G.t/60+p.a*1.7)*.4}
  if(p.y>H+20){p.y=-20;p.x=Math.random()*W}if(p.y<-30)p.y=H+10;if(p.x<-20)p.x=W+10;if(p.x>W+20)p.x=-10});
 G.mood+=((G.zone===2?1:0)-G.mood)*.02;
 // coins and gems fly up to the counters
 if(G.lc===undefined){G.lc=G.coins;G.lg=G.gems}
 if(G.coins>G.lc)flyTo('fg-coins',Math.min(12,Math.ceil((G.coins-G.lc)/4)),'c');if(G.gems>G.lg)flyTo('fg-gems',Math.min(6,G.gems-G.lg),'g');G.lc=G.coins;G.lg=G.gems;
 G.fly.forEach(f=>{f.t++;if(f.t===36){const e=$(f.id);if(e){e.classList.remove('fg-pop');void e.offsetWidth;e.classList.add('fg-pop')}snd('tick')}});G.fly=G.fly.filter(f=>f.t<36);
 // secret gems
 G.picks.forEach(p=>{const d=Math.hypot(p.x-G.px,p.y-G.py);if(p.got)return;
  if(!p.hint&&d<170&&G.seen[Math.floor(p.y/T)][Math.floor(p.x/T)]){p.hint=true;toast('✨ Something sparkles! Press Space or Jump to hop over.')}
  if(!G.jump&&d<40){p.got=true;G.gems++;snd('gem');toast('💎 Secret gem! Great jumping!');if(live()&&typeof advStat==='function')advStat('sgem');for(let k=0;k<16;k++)G.parts.push({x:p.x,y:p.y-10,vx:R(-30,30)/10,vy:R(-50,-10)/10,g:.12,l:36,c:pick(['#7FD8FF','#FFFFFF','#B9F0FF']),star:1,r:R(5,9)});try{fgSave()}catch(e){}}});
 // the pet follows along your footsteps
 const P=G.pet;G.trail.push([G.px,G.py]);if(G.trail.length>40)G.trail.shift();
 const tg=G.trail[Math.max(0,G.trail.length-18)];if(Math.hypot(tg[0]-P.x,tg[1]-P.y)>400){P.x=tg[0];P.y=tg[1]}
 const pdx=tg[0]+(G.dir==='l'?26:-26)-P.x,pdy=tg[1]+14-P.y;P.x+=pdx*.12;P.y+=pdy*.12;P.mv=Math.hypot(pdx,pdy)>6;if(P.mv)P.f=pdx<0;
 P.z=G.jump?Math.max(0,Math.sin(Math.PI*Math.max(0,G.jump.t-6)/G.jump.n)*30):Math.max(0,P.z-3);
 P.sniff=G.picks.some(p=>!p.got&&Math.hypot(p.x-P.x,p.y-P.y)<4*T)}
function drawAmb(){G.amb.forEach(p=>{if(p.k==='l'){X.save();X.translate(p.x,p.y);X.rotate(p.a);X.fillStyle=p.c;X.globalAlpha=.85;X.beginPath();X.ellipse(0,0,7,3.5,0,0,7);X.fill();X.restore();X.globalAlpha=1}
 else if(G.mood>.05){const gl=(.5+Math.sin(G.t/9+p.a*5)*.5)*G.mood;const gr=X.createRadialGradient(p.x,p.y,0,p.x,p.y,16);gr.addColorStop(0,'rgba(255,250,170,'+gl+')');gr.addColorStop(1,'rgba(255,240,120,0)');X.fillStyle=gr;X.beginPath();X.arc(p.x,p.y,16,0,7);X.fill()}})}
function hudXY(id){const e=$(id),c=cv.getBoundingClientRect(),r=e.getBoundingClientRect();if(!c.width)return[300,40];return [(r.left+r.width*.3-c.left)/c.width*W,(r.top+r.height/2-c.top)/c.height*H]}
function flyTo(id,n,k){const [tx,ty]=hudXY(id),[sx,sy]=F3?F3.proj(G.px,G.py,70):[G.px-G.cam.x,G.py-G.cam.y-40];for(let i=0;i<n;i++)G.fly.push({x:sx+R(-24,24),y:sy+R(-24,24),tx,ty,t:-i*4,k,id})}
function drawFly(){G.fly.forEach(f=>{if(f.t<=0)return;const k=f.t/36,e=k*k*(3-2*k),x=f.x+(f.tx-f.x)*e,y=f.y+(f.ty-f.y)*e-Math.sin(Math.PI*k)*90;
 X.save();X.translate(x,y);if(f.k==='c'){X.scale(Math.abs(Math.cos(f.t/4))*.7+.3,1);X.fillStyle='#FFBC04';X.strokeStyle='#B7791F';X.lineWidth=3;X.beginPath();X.arc(0,0,11,0,7);X.fill();X.stroke();X.fillStyle='#FFE9A8';X.beginPath();X.arc(-3,-3,4,0,7);X.fill()}
 else{X.fillStyle='#38BDF8';X.strokeStyle='#0C4A6E';X.lineWidth=2;X.beginPath();X.moveTo(0,-12);X.lineTo(9,-3);X.lineTo(0,12);X.lineTo(-9,-3);X.closePath();X.fill();X.stroke()}X.restore()})}
function drawGem(sx,sy){if(sx<-60||sy<-60||sx>W+60||sy>H+60)return;const b=Math.sin(G.t/14)*4,gy=sy-8+b;X.fillStyle='rgba(0,0,0,.2)';X.beginPath();X.ellipse(sx,sy+14,12,4,0,0,7);X.fill();
 const gr=X.createRadialGradient(sx,gy,0,sx,gy,32);gr.addColorStop(0,'rgba(140,230,255,.6)');gr.addColorStop(1,'rgba(140,230,255,0)');X.fillStyle=gr;X.beginPath();X.arc(sx,gy,32,0,7);X.fill();
 X.save();X.translate(sx,gy);X.fillStyle='#38BDF8';X.strokeStyle='#0C4A6E';X.lineWidth=2.5;X.beginPath();X.moveTo(0,-15);X.lineTo(12,-4);X.lineTo(0,15);X.lineTo(-12,-4);X.closePath();X.fill();X.stroke();
 X.fillStyle='#BAE6FD';X.beginPath();X.moveTo(0,-15);X.lineTo(5,-4);X.lineTo(0,7);X.lineTo(-5,-4);X.closePath();X.fill();
 if(((G.t/7)|0)%6===0){X.fillStyle='#fff';X.fillRect(7,-18,2,9);X.fillRect(3.5,-14.5,9,2)}X.restore()}
let PETK=null;
function petPick(){PETK=null;try{if(window.__pet)PETK=window.__pet;else if(live()&&ADV.pet&&typeof ADVPETS!=='undefined'){const p=ADVPETS.find(x=>x.id===ADV.pet);PETK=p?p.e:null}}catch(e){}}
function drawPet(){const P=G.pet,sx=P.x-G.cam.x,sy=P.y-G.cam.y;if(sx<-60||sy<-60||sx>W+60||sy>H+60)return;const b=P.mv?Math.abs(Math.sin(G.t/4))*6:Math.sin(G.t/20)*1.5;
 X.fillStyle='rgba(0,0,0,'+(.2*(1-P.z/60))+')';X.beginPath();X.ellipse(sx,sy+14,15*(1-P.z/80),5,0,0,7);X.fill();
 X.save();X.translate(sx,sy+16-b-P.z);if(P.f)X.scale(-1,1);X.font='40px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';X.textAlign='center';X.textBaseline='bottom';X.fillText(PETK,0,0);X.restore();
 if(P.sniff){const by=sy-38-b-P.z+Math.sin(G.t/6)*3;rr(sx-13,by-26,26,28,12,'#fff','#B7791F');X.fillStyle='#B7791F';X.font='700 22px Fredoka';X.textAlign='center';X.textBaseline='alphabetic';X.fillText('!',sx,by-5)}}

/* ---------- music: calm generated tunes for each area, plus birds and crickets ---------- */
let MUS=null;const musOn=()=>{try{if(typeof SND!=='undefined'&&SND&&SND.fx===false&&SND.music===false)return false;return localStorage.getItem('mq-music')!=='off'}catch(e){return true}};
const SCALES=[[0,2,4,7,9],[0,2,3,7,9],[0,3,5,7,10],[0,2,4,7,11]],ROOTS=[60,57,55,62],mtof=n=>440*Math.pow(2,(n-69)/12);
function music(){if(!ON||MUS)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return}
 const out=AC.createGain();out.gain.value=0;out.connect(AC.destination);const dl=AC.createDelay();dl.delayTime.value=.33;const fb=AC.createGain();fb.gain.value=.28;dl.connect(fb);fb.connect(dl);dl.connect(out);
 MUS={out,dl,next:AC.currentTime+.3,step:0};MUS.iv=setInterval(musTick,120);setVol()}
function setVol(){if(!MUS)return;const sv=typeof SND!=='undefined'&&SND&&SND.vol!=null?SND.vol:.8;const v=musOn()?(G&&G.pause?.22:.55)*sv:0;MUS.out.gain.setTargetAtTime(v,AC.currentTime,.5)}
function voice(f,t,d,v,type,dest,att){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(att||.01));g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(MUS.out);if(dest)g.connect(dest);o.start(t);o.stop(t+d+.05);return o}
function musTick(){if(!MUS||!ON)return;setVol();const z=G?G.zone:0,sc=SCALES[z],root=ROOTS[z];
 while(MUS.next<AC.currentTime+.5){const s=MUS.step++,t=MUS.next;
  if(s%2===0&&Math.random()<.55)voice(mtof(root+sc[(Math.random()*sc.length)|0]+(Math.random()<.3?12:0)),t,.9,.07,'triangle',MUS.dl);
  if(s%16===0)[0,2,4].forEach(i=>{voice(mtof(root-12+sc[i]),t,3.4,.028,'sine',null,.8);voice(mtof(root-12+sc[i])*1.004,t,3.4,.02,'sine',null,.8)});
  if(s%32===0)voice(mtof(root-24),t,3.6,.05,'sine',null,.3);
  if(z!==2&&Math.random()<.02){const b=voice(2400,t,.12,.03,'sine');b.frequency.setValueAtTime(2200,t);b.frequency.exponentialRampToValueAtTime(3400,t+.1);const b2=voice(2600,t+.15,.1,.025,'sine');b2.frequency.exponentialRampToValueAtTime(3600,t+.24)}
  if(z===2&&s%3===0&&Math.random()<.5)for(let i=0;i<3;i++)voice(4600,t+i*.045,.03,.008,'square');
  MUS.next+=.21}}
function musStop(){if(!MUS)return;clearInterval(MUS.iv);const o=MUS.out;try{o.gain.setTargetAtTime(0,AC.currentTime,.15)}catch(e){}setTimeout(()=>{try{o.disconnect()}catch(e){}},900);MUS=null}

/* ---------- treasure maps ---------- */
function paintMap(ctx,w,h,full){const sx=w/MW,sy=h/MH;ctx.fillStyle='#F4E3B5';ctx.fillRect(0,0,w,h);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const v=M[y][x];if(!full&&!G.seen[y][x])continue;
  ctx.fillStyle=v===1?'#7FA36A':v===2?'#7DB9D8':v===3?'#D7B16D':v===4?'#A0703E':v===9||v===10?'#8B5A2B':v===11||v===12?'#9AA3A8':v===13?'#8B5A2B':null;if(ctx.fillStyle&&v)ctx.fillRect(x*sx,y*sy,sx+.5,sy+.5)}
 // route (dotted)
 ctx.strokeStyle='#B5402A';ctx.setLineDash([sx*.8,sx*.6]);ctx.lineWidth=Math.max(2,sx*.35);ctx.beginPath();const route=[[3,30],...BOXES.filter(b=>b.k==='q').flatMap((b,i)=>[[b.x,b.y],[GATES[i].x,GATES[i].y]]),[FINAL.x,FINAL.y-2]];
 route.forEach(([x,y],i)=>{const px=x*sx+sx/2,py=y*sy+sy/2;i?ctx.lineTo(px,py):ctx.moveTo(px,py)});ctx.stroke();ctx.setLineDash([]);
 // X marks for golden boxes, ★ for surprises already seen
 G.boxes.forEach(b=>{const px=b.x*sx+sx/2,py=b.y*sy+sy/2;if(b.k==='q'){ctx.strokeStyle=b.open?'#2DBE6C':'#C0263A';ctx.lineWidth=Math.max(3,sx*.5);const r=Math.max(5,sx*1.1);
  if(b.open){ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.stroke()}else{ctx.beginPath();ctx.moveTo(px-r,py-r);ctx.lineTo(px+r,py+r);ctx.moveTo(px+r,py-r);ctx.lineTo(px-r,py+r);ctx.stroke()}}
  else if(G.seen[b.y][b.x]&&!b.open){ctx.fillStyle='#7B5BC4';ctx.font=`700 ${Math.max(10,sx*1.6)}px Fredoka`;ctx.textAlign='center';ctx.fillText('★',px,py+sx*.5)}});
 ctx.fillStyle='#7A3E1A';ctx.font=`700 ${Math.max(10,sx*1.7)}px Fredoka`;ctx.textAlign='center';ctx.fillText('🏛',FINAL.x*sx+sx/2,(FINAL.y-2)*sy+sy);
 // hero
 ctx.fillStyle='#8B5CF6';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(G.px/T*sx,G.py/T*sy,Math.max(4,sx*.9),0,7);ctx.fill();ctx.stroke()}
function drawMini(){const m=$('fg-mini').getContext('2d');paintMap(m,240,150,false)}
function showMap(first){G.pause=true;snd('map');K.u=K.d=K.l=K.r=0;
 $('fg-ov').innerHTML=`<div class="fg-parch"><h1>🗺️ ${first?'The Treasure Map of Number Forest':'Your Treasure Map'}</h1>${first?'<p>Follow the red dotted path. Find the <b style="color:#C0263A">✖ golden boxes</b> and answer the question inside to get a key. Each key opens the next gate.<br>Look out for <b>'+pic('bee',1.3,'vertical-align:-.3em')+' bees</b>, the <b>'+pic('boar',1.3,'vertical-align:-.3em')+' wild boar</b> and <b>🌵 thorns</b>! <b style="color:#7B5BC4">★ Surprise boxes</b> hide tips, facts and bonuses.</p>':'<p>The golden arrow next to you always points to your next goal.</p>'}<canvas id="fg-bigmap" width="1200" height="680"></canvas><div class="fg-row"><button class="fg-go" id="fg-mapok">${first?'Start the adventure! 🧭':'Back to the forest ➜'}</button></div></div>`;
 $('fg-ov').hidden=false;paintMap($('fg-bigmap').getContext('2d'),1200,680,first||true);$('fg-mapok').onclick=close}

/* ---------- start ---------- */
function intro(){reset();G.pause=true;$('fg-ov').innerHTML=`<div class="fg-parch">${pic("scroll",4.5,"margin-bottom:.2em")}<h1>🌲 Number Forest Adventure 🌲</h1><p>An old explorer has left you a treasure map. Explore the forest, find the golden boxes and use your maths to unlock the way to the Ancient Stone Gate!</p>
 <div class="fg-row" style="margin:.6em 0"><select id="fg-grade"><option value="1">Grade 1</option><option value="2">Grade 2</option><option value="3" selected>Grade 3</option><option value="4">Grade 4</option><option value="5">Grade 5</option></select><button class="fg-go" id="fg-begin">Open the map 🗺️</button></div>
 <p style="font-size:1em;opacity:.8;padding-right:12%">Computer: arrow keys to walk · Space to jump or open boxes · hop over rocks to find secret gems 💎 · M for the map &nbsp;|&nbsp; iPad: use the buttons</p></div>`;$('fg-ov').hidden=false;
 $('fg-begin').onclick=()=>{grade=+$('fg-grade').value;showMap(true)}}
let last=0,acc=0;function loop(ts){if(!ON)return;acc+=Math.min(60,ts-last);last=ts;while(acc>=16.67){update();acc-=16.67}draw();requestAnimationFrame(loop)}


/* ================= Maths Quest connection =================
   Questions come from the child's own grade (Number and place value), answers are recorded
   like everywhere else on the site, and coins, gems and progress are saved to the adventure. */
let ON=false,Z=null,WRAP=null,DONE=null;
const live=()=>typeof ADV!=='undefined'&&ADV&&typeof ME!=='undefined'&&ME;
function say(t,k){try{if(typeof window.say==='function'&&window.say!==say){window.say(t,k);return}}catch(e){}say0(t)}
const VO={"intro": "An old explorer has left you a treasure map. Explore the forest, find the golden boxes, and use your maths to unlock the way to the Ancient Stone Gate!", "back": "Welcome back, explorer! Let's carry on with your adventure.", "map": "Follow the red dotted path. Find the golden boxes, and answer the question inside to get a key. Each key opens the next gate. Look out for bees, the wild boar, and the prickly thorns!", "key": "Correct! You found a key! The next gate is now open. Keep exploring!", "key3": "Correct! You have all the keys! Now go to the Ancient Stone Gate on the hill.", "coins": "Bonus coins for exploring!", "gem": "A sparkling gem! You can spend gems in Math City.", "heart": "An extra heart! You found an extra life.", "win": "Hooray! You explored Number Forest! You earned the Forest Explorer badge!", "zone0": "Sunny Meadow.", "zone1": "Whispering River.", "zone2": "Buzzing Woods.", "zone3": "Ancient Hill.", "tip-1-0": "Here's a tip from Wise Owl. To find ten more, the tens digit goes up by one!", "tip-1-1": "Here's a tip from Wise Owl. Counting in twos: 2, 4, 6, 8, 10. These are even numbers.", "tip-1-2": "Here's a tip from Wise Owl. A number line helps you count on and back.", "tip-2-0": "Here's a tip from Wise Owl. To find one hundred more, the hundreds digit goes up by one.", "tip-2-1": "Here's a tip from Wise Owl. In 345, the 3 means 3 hundreds. That's 300!", "tip-2-2": "Here's a tip from Wise Owl. Counting in fifties: 50, 100, 150, 200. It goes up by half a hundred.", "tip-3-0": "Here's a tip from Wise Owl. When you round, look at the digit to the right. If it is 5 or more, round up!", "tip-3-1": "Here's a tip from Wise Owl. In 4,582, the 4 is worth 4,000.", "tip-3-2": "Here's a tip from Wise Owl. Roman numerals: I is 1, V is 5, X is 10, L is 50, and C is 100.", "tip-4-0": "Here's a tip from Wise Owl. Negative numbers are below zero, like a cold winter morning of minus 5 degrees.", "tip-4-1": "Here's a tip from Wise Owl. Rounding to the nearest thousand? Look at the hundreds digit.", "tip-4-2": "Here's a tip from Wise Owl. Dividing by one hundred moves every digit two places to the right.", "tip-5-0": "Here's a tip from Wise Owl. A square number is a number times itself. 6 times 6 is 36.", "tip-5-1": "Here's a tip from Wise Owl. A prime number has exactly two factors: one, and itself.", "tip-5-2": "Here's a tip from Wise Owl. One million has six zeros!", "fact-0": "Here's an amazing fact from Wise Owl. Zero is the only number that is neither positive nor negative.", "fact-1": "Here's an amazing fact from Wise Owl. The word hundred comes from an old word that meant one hundred and twenty!", "fact-2": "Here's an amazing fact from Wise Owl. A googol is 1 followed by one hundred zeros.", "fact-3": "Here's an amazing fact from Wise Owl. Ancient Egyptians used a picture of a frog for one hundred thousand!", "fact-4": "Here's an amazing fact from Wise Owl. If you count one number every second, it takes eleven and a half days to reach one million.", "fact-5": "Here's an amazing fact from Wise Owl. Bees build their honeycombs from hexagons. Clever bees!"};
function talk(k){if(VO[k])say(VO[k],'fg-'+k)}
function busy(e){const tg=e.target&&e.target.tagName;return tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT'||!!document.getElementById('advov')}
function fgSave(){if(!live())return;ADV.coins=G.coins;ADV.gems=G.gems;
 ADV.fg={o:G.boxes.map((b,i)=>b.open?i:-1).filter(i=>i>=0),f:G.final.step,p:G.picks.map((p,i)=>p.got?i:-1).filter(i=>i>=0),r:G.river&&G.river.ok?1:0};advSave()}

/* one question card, in the same style as the rest of Maths Quest */
function qAsk(s,want,done){G.pause=true;K.u=K.d=K.l=K.r=0;
 let it=null;try{if(Z&&typeof advPick==='function')it=advPick(Z,want)}catch(e){}
 if(!it){const q=makeQ();it={id:'fg-'+Date.now(),q:q.q,a:String(q.a),t:'choice',c:q.o.map(String),h:'Read it slowly. Which digit or number matters?'}}
 let tries=0;
 let o=document.getElementById('advov');if(!o){o=document.createElement('div');o.id='advov';o.className='advov';document.body.appendChild(o)}
 if(typeof V!=='undefined')V.land=it._land||'NI';
 const sp=typeof splitPic==='function'?splitPic(it.q):[null,it.q],pc=sp[0],text=sp[1];
 const vis=(typeof fpFor==='function'&&fpFor(it.q,it))||(pc&&typeof picBox==='function'?picBox(pc):'');
 o.innerHTML=`<div class="advcard" role="dialog" aria-label="${esc(s.n)}"><button class="x" id="advx" aria-label="Close">✕</button>
 <div class="se"><img src="${IMGSRC[s.img]}" alt=""></div><h2>${esc(s.n)}</h2><div class="story">${esc(s.s)}</div>
 ${vis}<div class="qtext">${esc(text)} <button class="b2" id="hear" aria-label="Hear the question" style="padding:4px 12px;font-size:16px;vertical-align:middle">🔊</button></div>
 ${answerUI(it)}<div class="msg" id="fb"></div><div id="hn"></div></div>`;
 const g=id=>document.getElementById(id);
 g('advx').onclick=()=>{o.remove();G.pause=false;goal()};
 g('hear').onclick=()=>window.say(text,it.k);if(typeof autoRead==='function')autoRead(text,it.k);
 bindAnswer(it,ans=>{const ok=check(it,ans);
  if(tries===0&&!String(it.id).startsWith('fg-')&&live()){if(!it._use)rpc('mq_answer',{p_code:ME.code,p_qid:it.id,p_correct:ok}).then(({data})=>{if(typeof data==='number'){ME.stars=data;header()}});
   ME.facts=ME.facts||{};ME.wrong=ME.wrong||{};if(ok)ME.facts[it.id]=(ME.facts[it.id]||0)+1;else ME.wrong[it.id]=(ME.wrong[it.id]||0)+1}
  if(ok){const first=tries===0;o.remove();const fin=()=>{G.pause=true;done(first)};if(typeof miniParty==='function'){miniParty();setTimeout(fin,500)}else fin();return}
  if(tries===0){tries=1;if(typeof oops==='function')oops();g('fb').innerHTML='<span class="bad">Not quite. Have another go!</span>';
   g('hn').innerHTML=`<div class="hint">💡<div>${esc(it.h||'Read it again slowly and find the important numbers.')}</div></div>`;const i=g('ans');if(i){i.value='';i.focus()}return}
  if(typeof gentleSound==='function')gentleSound();
  g('fb').innerHTML=`<span class="bad">The answer is <b>${esc(it.a)}</b>.</span> ${typeof howBtn==='function'&&!String(it.id).startsWith('fg-')?howBtn(it):''} <div style="margin-top:10px"><button class="b3" id="fgnq">Try a new problem →</button></div>`;
  try{if(typeof bindHow==='function'&&!String(it.id).startsWith('fg-'))bindHow(it)}catch(e){}
  g('fgnq').onclick=()=>{o.remove();qAsk(s,want,f=>done(false))};
  o.querySelectorAll('[data-c],.ans,.b1').forEach(e=>e.disabled=true)})}

function askBox(b){const qi=G.boxes.filter(x=>x.k==='q').indexOf(b);
 const want=(Z&&Z.locks&&Z.locks.ch&&Z.locks.ch[qi])||{d:[Math.min(qi+1,3)]};
 qAsk({img:'gold',n:'Golden treasure box',s:'Answer the question to open it. There is a key inside!'},want,first=>{
  G.asked++;if(first)G.first++;b.open=true;b.anim=0;snd('open');G.keys++;const c=first?30:15;G.coins+=c;
  const gi=G.keys-1,gate=G.gates[gi];fgSave();hud();talk(gate?'key':'key3');
  card(`<div class="fg-big">${pic('heroKey',6)}</div><h2>Correct! You found a key!</h2><p>+${c} 🪙 coins</p><p>${gate?'The gate to <b>'+ZONES[gi+1].name+'</b> is now open. Keep exploring!':'You have all the keys! Go to the <b>Ancient Stone Gate</b> on the hill.'}</p><button class="fg-go" id="fg-ok">Let’s go! ➜</button>`);
  $('fg-ok').onclick=()=>{if(gate){gate.open=true;gate.anim=0;snd('gate');G.parts.push({x:gate.x*T+32,y:gate.y*T,vx:0,vy:-1,l:90,txt:'Gate open! 🔓',c:'#FFE08A'})}close()}})}

function surprise(b){b.open=true;b.anim=0;const r=({11:2,2:0,26:3,35:4,55:1})[b.x]??b.x%5;let html;
 if(r===0){talk('coins');G.coins+=25;html=`<div class="fg-big">${pic('surpOpen',4.5)}</div><h2>🪙 Bonus coins!</h2><p>+25 coins for exploring!</p>`;snd('coin')}
 else if(r===1){talk('gem');G.gems++;html=`<div class="fg-big">${pic('surpOpen',4.5)}</div><h2>💎 A sparkling gem!</h2><p>+1 gem. Spend gems in Math City!</p>`;snd('right')}
 else if(r===2){const KT=window.KG&&KG.on&&KG.tips.length,TL=KT?KG.tips:TIPS[grade],ti=Math.floor(Math.random()*TL.length),t=TL[ti];html=`<div class="fg-owlrow">${pic('owl',6)}<div><h2>💡 Wise Owl’s maths tip!</h2><p>${t}</p></div></div>`;if(KT)window.say(t,KG.tipk[ti]);else talk('tip-'+grade+'-'+ti)}
 else if(r===3){const fi=Math.floor(Math.random()*FACTS.length),f=FACTS[fi];html=`<div class="fg-owlrow">${pic('owl',6)}<div><h2>🤓 Wise Owl’s amazing fact!</h2><p>${f}</p></div></div>`;talk('fact-'+fi)}
 else{talk('heart');G.hearts=Math.min(G.hearts+1,4);html=`<div class="fg-big">${pic('surpOpen',4.5)}</div><h2>❤️ Extra heart!</h2><p>You found an extra life.</p>`;snd('right')}
 fgSave();card(html+`<button class="fg-go" id="fg-ok">Keep exploring ➜</button>`);$('fg-ok').onclick=close;hud()}

function openFinal(){G.pause=true;K.u=K.d=K.l=K.r=0;
 if(typeof advGuardian==='function'&&G.final.step<3){advGuardian({z:Z,g:{e:'🗿',n:'The Stone Guardian',line:'Who dares to pass the Ancient Stone Gate? Answer my 3 riddles!'},start:G.final.step,want:i=>(Z&&Z.locks&&Z.locks.boss&&Z.locks.boss[i])||{d:[3]},
  hit:first=>{G.asked++;if(first)G.first++;G.final.step++;fgSave();snd('right')},done:()=>{G.final.step=3;openFinal()},quit:()=>{G.pause=false;goal()}});return}
 const step=()=>{if(G.final.step>=3){G.final.open=true;snd('gate');G.keys=4;hud();close();G.pause=true;setTimeout(win,1500);return}
  const want=(Z&&Z.locks&&Z.locks.boss&&Z.locks.boss[G.final.step])||{d:[3]};
  qAsk({img:'stone',n:'The Ancient Stone Gate',s:`Riddle ${G.final.step+1} of 3. Solve all three to open the gate!`},want,first=>{
   G.asked++;if(first)G.first++;G.final.step++;fgSave();snd('right');setTimeout(step,300)})};step()}

function win(){G.pause=true;snd('win');setTimeout(()=>talk('win'),900);const pct=G.asked?G.first/G.asked:1,st=pct>=.85?3:pct>=.6?2:1;G.coins+=50;G.gems+=2;hud();
 let badge='';if(live()){if(typeof advStat==='function')advStat('guard');ADV.coins=G.coins;ADV.gems=G.gems;ADV.fg=null;if(!ADV.badges.includes('forest')){ADV.badges.push('forest');badge=' You earned the <b>Forest Explorer</b> badge!'}advSave()}
 const nm=live()&&ME.first_name?', '+esc(ME.first_name):'';
 $('fg-ov').innerHTML=`<div class="fg-parch"><div class="fg-row" style="gap:0">${pic('heroKey',6.5)}${pic('goldOpen',4.5,'margin-left:-.3em')}</div><h1>🏆 You explored Number Forest${nm}!</h1><div style="font-size:4em">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div><p>+50 🪙 · +2 💎 · ${G.first} of ${G.asked} right first time</p><p>${badge||'Badge: <b>Forest Explorer</b>'}</p>
 <div class="fg-row" style="font-size:.8em;padding-right:10%"><button class="fg-go" id="fg-again">Play again ↺</button><button class="fg-go fg-sub" id="fg-city">🏗️ Build Math City</button><button class="fg-go fg-sub" id="fg-back">Adventures</button></div></div>`;
 $('fg-ov').hidden=false;$('fg-again').onclick=()=>{fresh();intro()};$('fg-back').onclick=()=>stop(true);
 $('fg-city').onclick=()=>stop(true,{s:'adv',z:'city',land:'NI'})}

function intro(){G.pause=true;const n=G.boxes.filter(b=>b.k==='q'&&b.open).length,back=n>0||G.final.step>0||G.boxes.some(b=>b.open);
 const nm=live()&&ME.first_name?esc(ME.first_name):'explorer';
 $('fg-ov').innerHTML=`<div class="fg-parch">${pic('scroll',4.5,'margin-bottom:.2em')}<h1>🌲 Number Forest Adventure 🌲</h1>
 <p>${back?`Welcome back, ${nm}! You have ${n} of 3 keys. Carry on from <b>${ZONES[Math.min(n,3)].name}</b>.`:`Hello ${nm}! An old explorer has left you a treasure map. Explore the forest, find the golden boxes and use your maths to unlock the way to the Ancient Stone Gate!`}</p>
 <div class="fg-row" style="margin:.6em 0"><button class="fg-go" id="fg-begin">Open the map 🗺️</button>${back?'<button class="fg-go fg-sub" id="fg-restart">Start again ↺</button>':''}</div>
 <p style="font-size:1em;opacity:.8;padding-right:12%">Computer: arrow keys to walk · Space to jump or open boxes · hop over rocks to find secret gems 💎 · M for the map &nbsp;|&nbsp; iPad: use the buttons</p></div>`;$('fg-ov').hidden=false;
 $('fg-begin').onclick=()=>{showMap(true);talk('map')};setTimeout(()=>talk(back?'back':'intro'),300);const rs=$('fg-restart');if(rs)rs.onclick=()=>{fresh();intro()}}

/* start a new forest (keeps coins and gems) */
function fresh(){if(live()){ADV.fg=null;advSave()}reset();if(live()){G.coins=ADV.coins;G.gems=ADV.gems}hud()}
/* put back what the child already did */
function restore(){reset();if(!live())return;G.coins=ADV.coins;G.gems=ADV.gems;const fg=ADV.fg;
 if(fg&&Array.isArray(fg.p))fg.p.forEach(i=>{if(G.picks[i])G.picks[i].got=true});
 if(fg&&Array.isArray(fg.o)){fg.o.forEach(i=>{const b=G.boxes[i];if(b){b.open=true;b.anim=40}});
  G.keys=G.boxes.filter(b=>b.k==='q'&&b.open).length;G.gates.forEach((g,i)=>{if(i<G.keys){g.open=true;g.anim=60}});G.final.step=+fg.f||0;
  const zi=Math.min(G.keys,3),zs=[[3,30],[16,8],[31,26],[46,9]][zi];G.px=zs[0]*T+32;G.py=zs[1]*T+32;G.zone=zi;
  const x1=[0,15,30,45][zi];for(let y=0;y<MH;y++)for(let x=0;x<x1;x++)G.seen[y][x]=true;reveal()}
 {const r=RV();if((fg&&fg.r)||G.keys>=2){r.ok=true;M[RVY][RVX1]=4}}
 hud();goal()}

function stop(go,view){ON=false;if(F3){try{F3.dispose()}catch(e){}F3=null}musStop();try{speechSynthesis.cancel()}catch(e){}K.u=K.d=K.l=K.r=0;
 const o=document.getElementById('advov');if(o)o.remove();if(WRAP){WRAP.remove();WRAP=null}document.body.classList.remove('fgon');
 if(go){const d=DONE;DONE=null;if(d)d(view)}}

window.FG={start(z,done){if(ON)return;Z=z;DONE=done;
 if(!document.getElementById('fgcss')){const s=document.createElement('style');s.id='fgcss';s.textContent=FGCSS;document.head.appendChild(s)}
 WRAP=document.createElement('div');WRAP.id='fgw';WRAP.innerHTML=FGHTML;document.body.appendChild(WRAP);document.body.classList.add('fgon');
 WRAP.style.setProperty('--paper','url('+IMGSRC.mapPaper+')');
 cv=document.getElementById('fg-c');X=cv.getContext('2d');PAT=null;HUDK='';loadImgs();
 grade=Math.max(1,Math.min(5,live()?(+ME.grade||1):3));
 if(!window.FG._bound){bindUI0();window.FG._bound=true}bindUI();
 ON=true;F3=null;load3d();restore();petPick();intro();music();last=performance.now();acc=0;requestAnimationFrame(loop)},
 stop(){stop(false)},get on(){return ON},_t:{m:()=>M,g:()=>G,go:(x,y)=>{G.px=x*T+32;G.py=y*T+32;reveal()},use:()=>interact()}};
function bindUI0(){}

})();
