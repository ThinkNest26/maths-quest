/* Maths Quest: Mental maths and fluency, Arithmetic and Reasoning tests */
(function(){
const G=window.LabGen;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hashS=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return h>>>0};
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
function withSeed(seed,fn){const o=Math.random;Math.random=mulb(hashS(seed));try{return fn()}finally{Math.random=o}}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):`${n}/${d}`};
const mixed=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);const w=Math.floor(n/d);return w?`${w} ${n%d}/${d}`:`${n}/${d}`};
const dec=(x,dp)=>String(+x.toFixed(dp==null?3:dp));
const yn=y=>y==='EY'?0:+String(y).replace('Y','');
const fmtN=n=>Math.abs(n)>=10000?n.toLocaleString('en-GB'):String(n);

/* ---------- checking answers ---------- */
function toNum(s){s=String(s==null?'':s).trim().replace(/,/g,'').replace(/\s+/g,' ').replace(/−/g,'-').replace(/%$/,'');if(!s)return NaN;
 let m=/^(-?\d+)\s+(\d+)\/(\d+)$/.exec(s);if(m)return (+m[1])+(m[1][0]==='-'?-1:1)*(+m[2])/(+m[3]);
 m=/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s);if(m)return (+m[1])/(+m[2]);
 if(/^-?\d*\.?\d+$/.test(s))return +s;return NaN}
function same(given,ans){const a=toNum(given),b=toNum(ans);if(!isNaN(a)&&!isNaN(b))return Math.abs(a-b)<1e-9;return String(given).trim().toLowerCase()===String(ans).trim().toLowerCase()}

/* ---------- fluency drills ---------- */
const TT=(t)=>{const a=t||R(2,12),b=R(2,12);return {q:`${a} × ${b}`,a:String(a*b)}};
const DIV=(t)=>{const a=t||R(2,12),b=R(2,12);return {q:`${a*b} ÷ ${a}`,a:String(b)}};
const DR=[
 {id:'b10',ys:['EY','Y1'],name:'Number bonds to 10',d:'Pairs that make 10.',g:()=>{const a=R(0,10);return Math.random()<.5?{q:`${a} + ☐ = 10`,a:String(10-a)}:{q:`10 − ${a}`,a:String(10-a)}}},
 {id:'a10',ys:['EY','Y1'],name:'Adding within 10',d:'Add two small numbers.',g:()=>{const a=R(0,9),b=R(0,10-a);return {q:`${a} + ${b}`,a:String(a+b)}}},
 {id:'s10',ys:['EY','Y1'],name:'Taking away within 10',d:'Subtract from numbers up to 10.',g:()=>{const a=R(1,10),b=R(0,a);return {q:`${a} − ${b}`,a:String(a-b)}}},
 {id:'m1',ys:['EY'],name:'One more, one less',d:'Find one more or one less.',g:()=>{const a=R(1,19);return Math.random()<.5?{q:`One more than ${a}`,a:String(a+1)}:{q:`One less than ${a}`,a:String(a-1)}}},
 {id:'d10',ys:['EY','Y1'],name:'Doubles',d:'Double numbers to 10.',g:()=>{const a=R(1,10);return {q:`Double ${a}`,a:String(2*a)}}},
 {id:'b20',ys:['Y1','Y2'],name:'Number bonds to 20',d:'Pairs that make 20.',g:()=>{const a=R(0,20);return {q:`${a} + ☐ = 20`,a:String(20-a)}}},
 {id:'as20',ys:['Y1','Y2'],name:'Add and subtract within 20',d:'Quick facts up to 20.',g:()=>{const a=R(1,19),b=R(1,20-a);return Math.random()<.5?{q:`${a} + ${b}`,a:String(a+b)}:{q:`${a+b} − ${b}`,a:String(a)}}},
 {id:'t100',ys:['Y2'],name:'Tens that make 100',d:'30 + ☐ = 100',g:()=>{const a=R(1,9)*10;return {q:`${a} + ☐ = 100`,a:String(100-a)}}},
 {id:'t2510',ys:['Y1','Y2','Y3'],name:'2, 5 and 10 times tables',d:'Multiply and divide.',g:()=>{const t=pk([2,5,10]);return Math.random()<.6?TT(t):DIV(t)}},
 {id:'dh',ys:['Y2','Y3','Y4'],name:'Doubles and halves',d:'Double and halve quickly.',g:()=>{const y=Math.random();const a=R(6,49);return y<.5?{q:`Double ${a}`,a:String(2*a)}:{q:`Half of ${2*a}`,a:String(a)}}},
 {id:'pm10',ys:['Y2','Y3','Y4'],name:'Add and subtract 10, 100 and 1000',d:'Change one digit.',g:()=>{const s=pk([10,100,1000]),a=R(1200,8800);return Math.random()<.5?{q:`${a} + ${s}`,a:String(a+s)}:{q:`${a} − ${s}`,a:String(a-s)}}},
 {id:'b100',ys:['Y3','Y4'],name:'Number bonds to 100',d:'37 + ☐ = 100',g:()=>{const a=R(11,89);return {q:`${a} + ☐ = 100`,a:String(100-a)}}},
 {id:'t348',ys:['Y3'],name:'3, 4 and 8 times tables',d:'Multiply and divide.',g:()=>{const t=pk([3,4,8]);return Math.random()<.6?TT(t):DIV(t)}},
 {id:'tt',ys:['Y3','Y4','Y5','Y6'],name:'Times tables',d:'Pick a table, or mix them all.',tables:1,g:t=>TT(t)},
 {id:'dv',ys:['Y3','Y4','Y5','Y6'],name:'Division facts',d:'Use your tables to divide.',tables:1,g:t=>DIV(t)},
 {id:'mtc',ys:['Y4','Y5','Y6'],name:'Multiplication tables check',d:'25 questions, 6 seconds each, like the real check.',mtc:1,g:()=>{const a=pk([2,3,4,5,6,6,7,7,8,8,9,9,11,12,12]),b=R(2,12);return Math.random()<.5?{q:`${a} × ${b}`,a:String(a*b)}:{q:`${b} × ${a}`,a:String(a*b)}}},
 {id:'add2',ys:['Y3','Y4','Y5','Y6'],name:'Mental adding and subtracting',d:'2-digit numbers in your head.',g:()=>{const a=R(21,89),b=R(11,a>60?39:59);return Math.random()<.5?{q:`${a} + ${b}`,a:String(a+b)}:{q:`${a} − ${Math.min(b,a-1)}`,a:String(a-Math.min(b,a-1))}}},
 {id:'x10',ys:['Y4','Y5','Y6'],name:'× and ÷ by 10, 100 and 1000',d:'Move the digits.',g:()=>{const p=pk([10,100,1000]);const a=Math.random()<.5?R(2,99):+(R(11,999)/10).toFixed(1);if(Math.random()<.5)return {q:`${a} × ${p}`,a:dec(a*p,3)};const b=R(3,9999);return {q:`${b} ÷ ${p}`,a:dec(b/p,4)}}},
 {id:'db1',ys:['Y5','Y6'],name:'Decimal bonds to 1 and 10',d:'0.37 + ☐ = 1',g:()=>{if(Math.random()<.5){const a=R(1,99)/100;return {q:`${dec(a,2)} + ☐ = 1`,a:dec(1-a,2)}}const a=R(1,99)/10;return {q:`${dec(a,1)} + ☐ = 10`,a:dec(10-a,1)}}},
 {id:'sq',ys:['Y5','Y6'],name:'Square and cube numbers',d:'7², 3³ and more.',g:()=>{if(Math.random()<.7){const a=R(2,12);return {q:`${a}²`,a:String(a*a)}}const a=R(2,5);return {q:`${a}³`,a:String(a**3)}}},
 {id:'fa',ys:['Y3','Y4','Y5','Y6'],name:'Fractions of amounts',d:'¾ of 20',g:()=>{const d=pk([2,3,4,5,6,8,10]),n=R(1,d-1),k=R(2,12);return {q:`${n}/${d} of ${d*k}`,a:String(n*k)}}},
 {id:'pc',ys:['Y5','Y6'],name:'Percentages of amounts',d:'10%, 25%, 50% and more.',g:()=>{const p=pk([10,20,25,50,75,5,1]),b=pk([20,40,60,80,120,200,300,400,500,1000]);return {q:`${p}% of ${b}`,a:dec(p*b/100,2)}}},
 {id:'fdp',ys:['Y5','Y6'],name:'Fractions, decimals, percentages',d:'Change between them.',g:()=>{const L=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[1,100]];const [n,d]=pk(L);const t=R(0,2);if(t===0)return {q:`${n}/${d} as a decimal`,a:dec(n/d,2)};if(t===1)return {q:`${n}/${d} as a percentage`,a:dec(100*n/d,1)};return {q:`${dec(n/d,2)} as a percentage`,a:dec(100*n/d,1)}}},
 {id:'ord',ys:['Y6'],name:'Order of operations',d:'Brackets, then × and ÷, then + and −.',g:()=>{const a=R(2,9),b=R(2,9),c=R(2,9);const t=R(0,2);if(t===0)return {q:`${a} + ${b} × ${c}`,a:String(a+b*c)};if(t===1)return {q:`(${a} + ${b}) × ${c}`,a:String((a+b)*c)};return {q:`${a*b} ÷ ${a} + ${c}`,a:String(b+c)}}}];
const DBY=Object.fromEntries(DR.map(d=>[d.id,d]));
function drillsFor(y){return DR.filter(d=>d.ys.includes(y))}

/* ---------- arithmetic test questions ---------- */
const AQ=[
 [1,2,()=>{const a=R(2,9),b=R(2,9);return {q:`${a} + ${b} =`,a:String(a+b)}}],
 [1,2,()=>{const a=R(6,19),b=R(2,a-1);return {q:`${a} − ${b} =`,a:String(a-b)}}],
 [1,3,()=>{const a=R(3,15),c=a+R(3,12);return {q:`${a} + ☐ = ${c}`,a:String(c-a)}}],
 [1,2,()=>{const a=R(1,10)*2;return {q:`double ${a/2} =`,a:String(a)}}],
 [2,3,()=>{const a=R(21,79),b=R(2,9);return {q:`${a} + ${b} =`,a:String(a+b)}}],
 [2,3,()=>{const a=R(21,69),b=R(1,3)*10;return {q:`${a} + ${b} =`,a:String(a+b)}}],
 [2,3,()=>{const a=R(23,58),b=R(12,39);return {q:`${a} + ${b} =`,a:String(a+b)}}],
 [2,4,()=>{const a=R(45,98),b=R(12,a-10);return {q:`${a} − ${b} =`,a:String(a-b)}}],
 [2,3,()=>{const t=pk([2,5,10]),b=R(2,12);return {q:`${t} × ${b} =`,a:String(t*b)}}],
 [2,3,()=>{const t=pk([2,5,10]),b=R(2,12);return {q:`${t*b} ÷ ${t} =`,a:String(b)}}],
 [2,3,()=>{const d=pk([2,4]),k=R(2,10);return {q:`1/${d} of ${d*k} =`,a:String(k)}}],
 [3,4,()=>{const a=R(120,580),b=R(110,399);return {q:`${a} + ${b} =`,a:String(a+b)}}],
 [3,4,()=>{const a=R(400,980),b=R(110,a-50);return {q:`${a} − ${b} =`,a:String(a-b)}}],
 [3,4,()=>{const s=pk([1,10,100])*R(1,9),a=R(Math.max(200,s+50),999);return Math.random()<.5?{q:`${a} + ${s} =`,a:String(a+s)}:{q:`${a} − ${s} =`,a:String(a-s)}}],
 [3,4,()=>{const t=pk([3,4,8]),b=R(2,12);return Math.random()<.5?{q:`${t} × ${b} =`,a:String(t*b)}:{q:`${t*b} ÷ ${t} =`,a:String(b)}}],
 [3,4,()=>{const a=R(12,49),b=pk([2,3,4,5,8]);return {q:`${a} × ${b} =`,a:String(a*b)}}],
 [3,4,()=>{const d=R(5,12),a=R(1,d-2),b=R(1,d-1-a);return {q:`${a}/${d} + ${b}/${d} =`,a:fr(a+b,d)}}],
 [3,4,()=>{const d=pk([3,4,5,6,8,10]),k=R(2,9);return {q:`1/${d} of ${d*k} =`,a:String(k)}}],
 [4,5,()=>{const a=R(1200,5800),b=R(1100,3999);return {q:`${a} + ${b} =`,a:String(a+b)}}],
 [4,5,()=>{const a=R(4000,9800),b=R(1100,a-500);return {q:`${a} − ${b} =`,a:String(a-b)}}],
 [4,6,()=>{const a=R(6,12),b=R(6,12);return {q:`${a} × ${b} =`,a:String(a*b)}}],
 [4,6,()=>{const a=R(6,12),b=R(6,12);return {q:`${a*b} ÷ ${a} =`,a:String(b)}}],
 [4,5,()=>{const a=R(112,489),b=R(3,9);return {q:`${a} × ${b} =`,a:String(a*b)}}],
 [4,6,()=>{const a=R(14,999),p=pk([10,100]);return {q:`${a} × ${p} =`,a:String(a*p)}}],
 [4,5,()=>{const a=R(2,99)*100,p=pk([10,100]);return {q:`${a} ÷ ${p} =`,a:String(a/p)}}],
 [4,5,()=>{const d=R(5,12),a=R(3,d-1),b=R(1,a-1);return {q:`${a}/${d} − ${b}/${d} =`,a:fr(a-b,d)}}],
 [4,5,()=>{const d=pk([3,4,5,8,10]),n=R(2,d-1),k=R(3,12);return {q:`${n}/${d} of ${d*k} =`,a:String(n*k)}}],
 [4,5,()=>{const a=R(11,89)/10,b=R(11,89)/10;return Math.random()<.5?{q:`${dec(a,1)} + ${dec(b,1)} =`,a:dec(a+b,1)}:{q:`${dec(Math.max(a,b),1)} − ${dec(Math.min(a,b),1)} =`,a:dec(Math.abs(a-b),1)}}],
 [5,6,()=>{const a=R(12000,58000),b=R(11000,39999);return {q:`${fmtN(a)} + ${fmtN(b)} =`,a:String(a+b)}}],
 [5,6,()=>{const a=R(40000,98000),b=R(11000,a-5000);return {q:`${fmtN(a)} − ${fmtN(b)} =`,a:String(a-b)}}],
 [5,6,()=>{const a=R(1100,4999),b=R(3,9);return {q:`${a} × ${b} =`,a:String(a*b)}}],
 [5,6,()=>{const a=R(112,999),b=R(12,39);return {q:`${a} × ${b} =`,a:String(a*b)}}],
 [5,6,()=>{const b=R(3,9),q=R(112,999);return {q:`${b*q} ÷ ${b} =`,a:String(q)}}],
 [5,6,()=>{const a=+(R(11,999)/10).toFixed(1),p=pk([10,100,1000]);return {q:`${a} × ${p} =`,a:dec(a*p,3)}}],
 [5,6,()=>{const n=R(2,999),p=pk([10,100,1000]);return {q:`${n} ÷ ${p} =`,a:dec(n/p,4)}}],
 [5,6,()=>{const d=pk([3,4,5]),m=pk([2,3]),D=d*m,a=R(1,d-1),b=R(1,D-1-a*m>0?D-1-a*m:1);return {q:`${a}/${d} + ${b}/${D} =`,a:mixed(a*m+b,D)}}],
 [5,6,()=>{const d=pk([3,4,5,6,8]),n=R(1,d-1),w=R(2,6);return {q:`${n}/${d} × ${w} =`,a:mixed(n*w,d)}}],
 [5,6,()=>{const a=R(101,999)/100,b=R(101,999)/100;return Math.random()<.5?{q:`${dec(a,2)} + ${dec(b,2)} =`,a:dec(a+b,2)}:{q:`${dec(Math.max(a,b),2)} − ${dec(Math.min(a,b),2)} =`,a:dec(Math.abs(a-b),2)}}],
 [5,6,()=>{const p=pk([10,25,50,20,5]),b=pk([40,60,80,120,240,360,400,500]);return {q:`${p}% of ${b} =`,a:dec(p*b/100,2)}}],
 [5,6,()=>{if(Math.random()<.6){const a=R(2,12);return {q:`${a}² =`,a:String(a*a)}}const a=R(2,5);return {q:`${a}³ =`,a:String(a**3)}}],
 [6,6,()=>{const d=R(12,35),q=R(21,99);return {q:`${d*q} ÷ ${d} =`,a:String(q)}}],
 [6,6,()=>{const a=R(1,4),b=pk([3,4,5,6]),c=R(1,4),e=pk([2,3,5,7]);return {q:`${a}/${b} × ${c}/${e} =`,a:fr(a*c,b*e)}}],
 [6,6,()=>{const a=R(1,4),b=pk([3,5,7,9]),w=R(2,5);return {q:`${a}/${b} ÷ ${w} =`,a:fr(a,b*w)}}],
 [6,6,()=>{const a=R(2,9),b=R(2,9),c=R(2,9),d=a*b+R(3,30);const t=R(0,2);if(t===0)return {q:`${d} + ${a} × ${b} =`,a:String(d+a*b)};if(t===1)return {q:`${d} − ${a} × ${b} =`,a:String(d-a*b)};return {q:`(${a} + ${b}) × ${c} =`,a:String((a+b)*c)}}],
 [6,6,()=>{const a=R(11,99)/10,b=R(3,9);return {q:`${dec(a,1)} × ${b} =`,a:dec(a*b,1)}}],
 [6,6,()=>{const p=pk([15,35,45,12,60,80]),b=pk([200,300,400,500,600,800]);return {q:`${p}% of ${b} =`,a:dec(p*b/100,2)}}],
 [6,6,()=>{const a=R(112,499),b=R(21,49);return {q:`${a} × ${b} =`,a:String(a*b)}}],
 [6,6,()=>{const b=pk([3,4,5,6]),d=pk([2,3,4,5,6]);if(b===d)return {q:`3/4 − 1/3 =`,a:'5/12'};const a=R(1,b-1),c=R(1,d-1);const v=a*d-c*b;return v>0?{q:`${a}/${b} − ${c}/${d} =`,a:fr(v,b*d)}:{q:`${a}/${b} + ${c}/${d} =`,a:mixed(a*d+c*b,b*d)}}]];
const AR_CFG={EY:[20,20],Y1:[25,20],Y2:[30,25],Y3:[36,30],Y4:[36,30],Y5:[36,30],Y6:[36,30]};
const RE_CFG={EY:[15,20],Y1:[18,25],Y2:[20,30],Y3:[22,35],Y4:[22,40],Y5:[22,40],Y6:[22,40]};
function arithTest(y){const n=Math.max(1,yn(y)),[cnt,min]=AR_CFG[y]||[25,25];let pool=AQ.filter(x=>x[0]<=n&&n<=x[1]+1&&x[0]>=Math.max(1,n-2));if(yn(y)===0)pool=AQ.filter(x=>x[0]===1);if(!pool.length)pool=AQ.filter(x=>x[0]===1);
 const lst=[];let sh=shuffle(pool.slice());let guard=0;while(lst.length<cnt&&guard++<2000){if(!sh.length)sh=shuffle(pool.slice());const it=sh.pop();const q=it[2]();if(q.a===''||lst.some(o=>o.q===q.q))continue;q.lvl=it[0];lst.push(q)}
 lst.sort((a,b)=>a.lvl-b.lvl);return {kind:'ar',y,mins:min,qs:lst.map(q=>({q:q.q,a:q.a,t:'number',ar:1}))}}
function reasonTest(y,many){let [cnt,min]=RE_CFG[y]||[20,35];if(many)cnt*=many;const objs=G.OBJ.filter(o=>o.y===y);const by={};objs.forEach(o=>{(by[o.s]=by[o.s]||[]).push(o)});Object.values(by).forEach(a=>shuffle(a));
 const strands=Object.keys(by);const out=[];let i=0,guard=0;while(out.length<cnt&&guard++<500){const s=strands[i++%strands.length],o=by[s].shift();if(!o)continue;by[s].push(o);
  let q=null;for(let k=0;k<6;k++){const x=G.make(o.code);if(x.t==='open')continue;if(!q||(x.v&&!q.v)||(/how|explain|which|there|has|buys|costs/i.test(x.q)&&!/how|which/i.test(q.q)))q=x;if(q.v&&k>1)break}
  if(q&&!out.some(z=>z.q===q.q))out.push(Object.assign({},q,{code:o.code}))}
 return {kind:'re',y,mins:min,qs:out}}

/* ---------- show fractions nicely ---------- */
function pretty(s){return E(s).replace(/(\d+)\/(\d+)/g,'<span class="frc"><i>$1</i><i>$2</i></span>').replace(/☐/g,'<span class="box">&nbsp;</span>')}

/* ---------- styles ---------- */
let cssDone=false;function css(){if(cssDone)return;cssDone=true;const st=document.createElement('style');st.textContent=`
.flu-wrap{max-width:1000px;margin:0 auto}
.flu-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:10px}
.flu-it{text-align:left;background:#fff;border:2px solid var(--labline,#D5E6EA);border-radius:20px;padding:14px 16px;cursor:pointer;font-family:Nunito,sans-serif;display:flex;flex-direction:column;gap:4px;color:var(--labink,#16323A)}
.flu-it:hover{border-color:#1D5FD1;transform:translateY(-1px)}
.flu-it h3{font:600 20px Fredoka,Nunito,sans-serif;margin:0}
.bc-n{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#1D5FD1;color:#fff;font:700 17px Fredoka,Nunito,sans-serif;flex:none}
.bc-bar{height:10px;border-radius:6px;background:#E3EEF1;overflow:hidden;margin:4px 0 12px}.bc-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2F9E5B,#1D5FD1);transition:width .2s}
.flu-it p{margin:0;font-weight:700;color:#5B7177;font-size:14px}
.flu-it .bst{margin-top:6px;font:800 13px Nunito;color:#1F6B42;background:#E8F8EE;border-radius:999px;padding:3px 10px;align-self:flex-start}
.flu-yrs{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 4px}
.flu-yrs button{border:2px solid var(--labline,#D5E6EA);background:#fff;border-radius:999px;padding:5px 14px;font:800 14px Nunito;cursor:pointer;color:var(--labink,#16323A)}
.flu-yrs button.on{background:#16323A;color:#fff;border-color:#16323A}
.flu-play{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;align-items:start}
@media(max-width:780px){.flu-play{grid-template-columns:1fr}}
.flu-card{background:#fff;border-radius:28px;padding:26px;text-align:center;box-shadow:0 6px 22px rgba(22,50,58,.08);border:3px solid #E8F0FF;transition:background .2s}
.flu-card.ok{background:#E8F8EE;border-color:#2F9E5B}.flu-card.no{background:#FDECEA;border-color:#D9472B}
.flu-q{font:600 clamp(40px,7vw,72px)/1.15 Fredoka,Nunito,sans-serif;color:#16323A;margin:6px 0 14px}
.flu-a{display:inline-block;min-width:200px;font:700 clamp(34px,5vw,56px) Fredoka,Nunito,sans-serif;border-bottom:5px solid #1D5FD1;padding:0 12px;color:#1D5FD1;min-height:1.2em}
.flu-fb{font:800 20px Nunito;min-height:30px;margin-top:12px}
.flu-top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.flu-pill{background:#fff;border:2px solid var(--labline,#D5E6EA);border-radius:999px;padding:6px 14px;font:800 16px Nunito}
.flu-pill.t{background:#16323A;color:#fff;border-color:#16323A;font-size:20px;min-width:80px;text-align:center}
.flu-pill.t.low{background:#D9472B;border-color:#D9472B}
.flu-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.flu-pad button{font:700 28px Fredoka,Nunito,sans-serif;padding:14px 0;border-radius:16px;border:2px solid var(--labline,#D5E6EA);background:#fff;cursor:pointer;color:#16323A;touch-action:manipulation}
.flu-pad button:active{transform:scale(.96)}
.flu-pad .go{background:#2F9E5B;color:#fff;border-color:#2F9E5B;grid-column:span 2}
.flu-pad .del{background:#FFF1C2}
.flu-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:14px 0}
.flu-mode{background:#fff;border:3px solid #E8F0FF;border-radius:22px;padding:18px;text-align:left;cursor:pointer;font-family:Nunito;color:#16323A}
.flu-mode:hover{border-color:#1D5FD1}.flu-mode h3{font:600 22px Fredoka,Nunito;margin:0 0 4px}.flu-mode p{margin:0;font-weight:700;color:#5B7177}
.flu-tbl{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}
.flu-tbl button{width:52px;height:46px;border-radius:14px;border:2px solid var(--labline,#D5E6EA);background:#fff;font:700 20px Fredoka;cursor:pointer;color:#16323A}
.flu-tbl button.on{background:#1D5FD1;color:#fff;border-color:#1D5FD1}
.flu-tbl button.mix{width:auto;padding:0 14px}
.flu-res{background:#fff;border-radius:26px;padding:24px;text-align:center;box-shadow:0 6px 22px rgba(22,50,58,.08)}
.flu-res .big{font:600 64px Fredoka,Nunito;color:#1D5FD1;line-height:1}
.flu-res .new{display:inline-block;background:#FFD23F;color:#5A3B00;border-radius:999px;padding:4px 14px;font:800 16px Nunito;margin:8px 0}
.flu-miss{text-align:left;margin-top:14px;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.flu-miss div{background:#FDECEA;border-radius:14px;padding:8px 12px;font:800 16px Nunito}.flu-miss div b{color:#1F6B42}
.frc{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1;margin:0 3px;font-size:.8em}.frc i{font-style:normal;display:block;padding:0 3px}.frc i:first-child{border-bottom:3px solid currentColor;padding-bottom:2px}.frc i:last-child{padding-top:2px}
.box{display:inline-block;width:1.3em;height:1.2em;border:3px solid currentColor;border-radius:6px;vertical-align:middle}
.tst{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.tst.noW{grid-template-columns:minmax(0,1fr)}
@media(max-width:900px){.tst{grid-template-columns:1fr}}
.tst-q{background:#fff;border-radius:24px;padding:22px;box-shadow:0 6px 22px rgba(22,50,58,.08)}
.tst-q .n{font:800 14px Nunito;color:#5B7177}
.tst-q .qq{font:600 clamp(24px,3vw,34px)/1.3 Fredoka,Nunito,sans-serif;margin:6px 0 14px}
.tst-q.ar .qq{font-size:clamp(34px,4.5vw,50px)}
.tst-q .vv{margin:6px 0 12px}.tst-q .vv svg{max-height:300px}
.tst-q input.ans{font:700 26px Nunito;padding:10px 14px;border:3px solid var(--labline,#D5E6EA);border-radius:16px;width:100%;max-width:320px}
.tst-q .chs{display:flex;flex-wrap:wrap;gap:8px}.tst-q .chs button{font:800 20px Nunito;padding:10px 18px;border-radius:14px;border:3px solid var(--labline,#D5E6EA);background:#fff;cursor:pointer}
.tst-q .chs button.on{border-color:#1D5FD1;background:#E8F0FF}
.tst-pal{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.tst-pal button{width:38px;height:38px;border-radius:10px;border:2px solid var(--labline,#D5E6EA);background:#fff;font:800 14px Nunito;cursor:pointer;position:relative}
.tst-pal button.dn{background:#DDEBFF;border-color:#1D5FD1}.tst-pal button.cur{outline:3px solid #16323A}.tst-pal button.fl::after{content:'';position:absolute;top:-4px;right:-4px;width:10px;height:10px;border-radius:50%;background:#E07B12}
.tst-rev{display:grid;gap:8px;margin-top:14px;text-align:left}
.tst-rev div{display:flex;gap:10px;align-items:center;background:#fff;border-radius:14px;padding:10px 14px;border:2px solid #E8F8EE;font:700 16px Nunito}
.tst-rev div.x{border-color:#FDE3DF}.tst-rev div .k{font:800 18px Nunito;width:28px}.tst-rev div.x .k{color:#D9472B}.tst-rev div .k.ok{color:#2F9E5B}
`;document.head.appendChild(st)}

/* ---------- children's screens ---------- */
let FL=null,FLFOR=null,CLEAN=[];const cleanup=()=>{CLEAN.forEach(f=>{try{f()}catch(e){}});CLEAN=[]};
const lkey=()=>'mq-flu-'+ME.code;
function loadLocal(){try{return JSON.parse(localStorage.getItem(lkey())||'{}')}catch(e){return {}}}
function saveLocal(){try{localStorage.setItem(lkey(),JSON.stringify(FL||{}))}catch(e){}}
async function loadFL(){if(FL&&FLFOR===ME.code)return;FLFOR=ME.code;FL=loadLocal();try{const r=await rpc('mq_flu_get',{p_code:ME.code});if(r&&r.data&&typeof r.data==='object'){for(const [k,v] of Object.entries(r.data)){if(Array.isArray(v)){const loc=Array.isArray(FL[k])?FL[k]:[];FL[k]=v.length>=loc.length?v:loc}else if(!FL[k]||(v.t||0)>=(FL[k].t||0))FL[k]=v}saveLocal()}}catch(e){}}
function store(key,rec){if(/^fl:/.test(key))FL[key]=Object.assign({},rec,{t:Math.floor(Date.now()/1000)});else{FL[key]=(Array.isArray(FL[key])?FL[key]:[]).concat([Object.assign({},rec,{t:Math.floor(Date.now()/1000)})]).slice(-12)}saveLocal();try{rpc('mq_flu_save',{p_code:ME.code,p_key:key,p_rec:rec})}catch(e){}}
const myYear=()=>G.gradeYear(ME.grade)||'Y1';
const wrap=h=>`<div class="lab"><div class="flu-wrap">${h}</div></div>`;
const head=(back,title,sub)=>`<div class="lab-head"><button class="lbk" id="fbk">← ${E(back)}</button></div><div class="lab-head" style="margin-top:-6px"><div><h1>${E(title)}</h1>${sub?`<div class="sub">${E(sub)}</div>`:''}</div></div>`;
let FY=null;
function fluHome(){const y=FY||myYear();const ys=G.YEARS.map(a=>a[0]);const L=drillsFor(y);
 $('#app').innerHTML=wrap(head('Maths Lab','Mental maths and fluency','Quick facts every day make maths easier.')+`<div class="flu-yrs">${ys.map(v=>`<button data-fy="${v}" class="${v===y?'on':''}">${E(G.YEARS.find(a=>a[0]===v)[1])}</button>`).join('')}</div>
 <div class="flu-list">${L.map(d=>{const r=FL['fl:'+d.id]||{};const b=d.mtc?(r.b!=null?`Best: ${r.b}/25`:''):(r.cb!=null?`Best: ${r.cb} in a minute`:'');return `<button class="flu-it" data-dr="${d.id}"><h3>${E(d.name)}</h3><p>${E(d.d)}</p>${b?`<span class="bst">${b}</span>`:''}</button>`}).join('')}</div>`);
 $('#fbk').onclick=()=>{V={s:'lab'};render()};document.querySelectorAll('[data-fy]').forEach(b=>b.onclick=()=>{FY=b.dataset.fy;fluHome()});
 document.querySelectorAll('[data-dr]').forEach(b=>b.onclick=()=>{V={s:'labflud',id:b.dataset.dr};render()})}
function drillMenu(){const d=DBY[V.id];if(!d){V={s:'labflu'};return render()}const r=FL['fl:'+d.id]||{};let tb=V.tb||0;
 const draw=()=>{$('#app').innerHTML=wrap(head('Mental maths',d.name,d.d)+(d.tables?`<div class="lab-sec" style="margin-top:4px">Which table?</div><div class="flu-tbl">${[2,3,4,5,6,7,8,9,10,11,12].map(t=>`<button data-tb="${t}" class="${tb===t?'on':''}">${t}</button>`).join('')}<button data-tb="0" class="mix ${tb?'':'on'}">Mixed</button></div>`:'')+
  (d.mtc?`<div class="flu-modes"><button class="flu-mode" data-md="mtc"><h3>Start the check</h3><p>25 questions. You have 6 seconds for each one. Type your answer and press Enter.</p></button></div>${r.b!=null?`<p class="small" style="font-weight:800">Your best: ${r.b}/25 · Last time: ${r.l}/25</p>`:''}`:
  `<div class="flu-modes"><button class="flu-mode" data-md="clock"><h3>60-second challenge</h3><p>How many can you get right in 60 seconds?${r.cb!=null?` Your best is ${r.cb}.`:''}</p></button><button class="flu-mode" data-md="prac"><h3>Practice</h3><p>20 questions, no timer. Take your time and learn from mistakes.</p></button></div>`));
  $('#fbk').onclick=()=>{V={s:'labflu'};render()};document.querySelectorAll('[data-tb]').forEach(b=>b.onclick=()=>{tb=+b.dataset.tb;V.tb=tb;draw()});
  document.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>play(d,b.dataset.md,tb))};draw()}
function play(d,mode,tb){cleanup();const total=mode==='prac'?20:mode==='mtc'?25:Infinity;let n=0,ok=0,cur='',q=null,busy=false,left=60,qleft=6,miss=[],done=false;
 const gen=()=>{let x;for(let k=0;k<8;k++){x=d.g(tb||undefined);if(!q||x.q!==q.q)break}return x};
 $('#app').innerHTML=wrap(`<div class="lab-head"><button class="lbk" id="fbk">← Stop</button></div><div class="flu-top"><span class="flu-pill">${E(d.name)}</span><span class="flu-pill" id="fsc"></span><span style="flex:1"></span>${mode==='clock'||mode==='mtc'?'<span class="flu-pill t" id="ftm"></span>':''}</div>
  <div class="flu-play"><div class="flu-card" id="fcd"><div class="flu-q" id="fq"></div><div class="flu-a" id="fa"></div><div class="flu-fb" id="ffb"></div></div>
  <div class="flu-pad">${['7','8','9','4','5','6','1','2','3','0','.','−'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}<button class="del" data-k="del" aria-label="Delete">⌫</button><button class="go" data-k="go">Enter ✓</button></div></div>`);
 const fq=$('#fq'),fa=$('#fa'),ffb=$('#ffb'),fcd=$('#fcd'),fsc=$('#fsc'),ftm=$('#ftm');
 const score=()=>{fsc.textContent=mode==='clock'?`Correct: ${ok}`:`${Math.min(n+1,total)} of ${total} · ${ok} right`};
 const next=()=>{if(done)return;if(n>=total)return finish();q=gen();cur='';qleft=6;fq.innerHTML=pretty(q.q)+(/☐|=$/.test(q.q)?'':' =');fa.textContent='';ffb.textContent='';fcd.className='flu-card';busy=false;score()};
 const submit=()=>{if(busy||done||!q)return;if(!cur&&mode!=='mtc')return;busy=true;const right=same(cur,q.a);n++;if(right)ok++;else miss.push({q:q.q,a:q.a,g:cur});
  if(mode==='mtc'){score();setTimeout(next,150);return}
  fcd.className='flu-card '+(right?'ok':'no');ffb.innerHTML=right?'Correct!':`The answer is <b>${E(q.a)}</b>`;score();setTimeout(next,right?(mode==='clock'?250:600):(mode==='clock'?900:1500))};
 const key=k=>{if(done)return;if(busy)return;if(k==='go')return submit();if(k==='del'){cur=cur.slice(0,-1)}else{if(cur.length>=10)return;if(k==='−'||k==='-'){if(!cur)cur='-';return show()}if(k==='.'&&cur.includes('.'))return;cur+=k}show()};
 const show=()=>{fa.textContent=cur.replace('-','−')};
 document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k));
 const kd=e=>{if(e.target&&/input|textarea/i.test(e.target.tagName))return;if(/^[0-9]$/.test(e.key)){key(e.key);e.preventDefault()}else if(e.key==='.'||e.key==='-')key(e.key);else if(e.key==='Backspace'){key('del');e.preventDefault()}else if(e.key==='Enter'){key('go');e.preventDefault()}};
 document.addEventListener('keydown',kd);CLEAN.push(()=>document.removeEventListener('keydown',kd));
 let iv=null;if(mode==='clock'){ftm.textContent='60';iv=setInterval(()=>{left--;ftm.textContent=String(left);ftm.classList.toggle('low',left<=10);if(left<=0)finish()},1000)}
 if(mode==='mtc'){ftm.textContent='6';iv=setInterval(()=>{if(busy||done)return;qleft--;ftm.textContent=String(qleft);ftm.classList.toggle('low',qleft<=2);if(qleft<=0)submit()},1000)}
 CLEAN.push(()=>clearInterval(iv));
 $('#fbk').onclick=()=>{cleanup();V={s:'labflud',id:d.id,tb};render()};
 function finish(){if(done)return;done=true;cleanup();const key='fl:'+d.id+(d.tables&&tb?'-'+tb:'');const r=Object.assign({},FL[key]||{});let isBest=false;
  if(mode==='clock'){isBest=r.cb==null||ok>r.cb;r.cb=Math.max(r.cb||0,ok);r.cl=ok}else if(mode==='mtc'){isBest=r.b==null||ok>r.b;r.b=Math.max(r.b||0,ok);r.l=ok}else{r.pa=Math.round(100*ok/Math.max(1,n))}
  r.n=(r.n||0)+1;delete r.t;store(key,r);if(key!=='fl:'+d.id&&mode==='clock'){const m=Object.assign({},FL['fl:'+d.id]||{});m.n=(m.n||0)+1;store('fl:'+d.id,m)}
  const big=mode==='clock'?`${ok}`:`${ok}/${n}`,sub=mode==='clock'?'correct in 60 seconds':'correct';
  $('#app').innerHTML=wrap(`<div class="lab-head"><button class="lbk" id="fbk">← ${E(d.name)}</button></div><div class="flu-res"><div class="big">${big}</div><div style="font:800 18px Nunito;color:#5B7177">${sub}</div>${isBest&&ok>0?'<div class="new">New personal best!</div>':''}
   ${mode==='clock'&&r.cb!=null?`<p style="font-weight:800">Your best: ${r.cb}</p>`:''}${miss.length?`<div class="lab-sec" style="text-align:left">Look again at these</div><div class="flu-miss">${miss.slice(0,12).map(m=>`<div>${pretty(m.q)} = <b>${E(m.a)}</b>${m.g?` <small style="color:#A3291B">(you put ${E(m.g)})</small>`:''}</div>`).join('')}</div>`:'<p style="font:800 18px Nunito;color:#2F9E5B">No mistakes. Brilliant!</p>'}
   <div class="row" style="justify-content:center;gap:10px;margin-top:16px;display:flex;flex-wrap:wrap"><button class="lbtn pri" id="fag">Go again</button><button class="lbtn" id="fbk2">Choose another</button></div></div>`);
  $('#fbk').onclick=()=>{V={s:'labflud',id:d.id,tb};render()};$('#fag').onclick=()=>play(d,mode,tb);$('#fbk2').onclick=()=>{V={s:'labflu'};render()};
  try{if(typeof praise==='function'&&ok>0)praise(true)}catch(e){}}
 next()}

/* ---------- termly assessments: the same paper for everyone ---------- */
const TERMS=[[1,'Autumn'],[2,'Spring'],[3,'Summer']];
/* SATs style: Paper 1 arithmetic, Papers 2 and 3 reasoning */
const PAPERS=[['ar','Paper 1','Arithmetic'],['re','Paper 2','Reasoning'],['rb','Paper 3','Reasoning']];
const AKEY=(kind,y,t)=>kind==='rb'?`re:${y}-T${t}b`:`${kind}:${y}-T${t}`;
function assessment(kind,y,t){let T;if(kind==='ar')T=withSeed(`mq-assess:ar:${y}:T${t}:v2`,()=>arithTest(y));
 else{const both=withSeed(`mq-assess:re:${y}:T${t}:v2`,()=>reasonTest(y,2)),h=Math.ceil(both.qs.length/2);T=Object.assign({},both,{qs:kind==='re'?both.qs.slice(0,h):both.qs.slice(h)})}
 const P=PAPERS.find(p=>p[0]===kind);T.term=t;T.key=AKEY(kind,y,t);T.paper=P[1];T.title=`${TERMS[t-1][1]} ${P[1]}: ${P[2].toLowerCase()}`;return T}

/* ---------- practice questions (untimed, as many as you like) ---------- */
const ATOP=[['add','Addition'],['sub','Subtraction'],['mul','Multiplication'],['div','Division'],['fr','Fractions'],['dc','Decimals'],['pc','Percentages'],['pw','Squares and cubes'],['ord','Order of operations']];
function topicOf(q){const s=q.q;if(/%/.test(s))return 'pc';if(/[²³]/.test(s))return 'pw';if(/\(|[+−].*[×÷]|[×÷].*[+−]/.test(s))return 'ord';if(/\d\/\d/.test(s))return 'fr';if(/\d\.\d/.test(s))return 'dc';if(/×|double/i.test(s))return 'mul';if(/÷/.test(s))return 'div';if(/−/.test(s))return 'sub';return 'add'}
function arithPool(y){const n=Math.max(1,yn(y));return yn(y)===0?AQ.filter(x=>x[0]===1):AQ.filter(x=>x[0]<=n&&n<=x[1]+1)}
function arithQ(y,topic){const P=arithPool(y);for(let k=0;k<80;k++){const it=pk(P),q=it[2]();if(q.a==='')continue;if(!topic||topicOf(q)===topic)return {q:q.q,a:q.a,t:'number',ar:1}}return null}
function arithTopics(y){const seen=new Set();for(let k=0;k<400;k++){const q=arithQ(y);if(q)seen.add(topicOf(q))}return ATOP.filter(t=>seen.has(t[0]))}
function reasonQ(y,strand){const objs=G.OBJ.filter(o=>o.y===y&&(!strand||o.s===strand));for(let k=0;k<20;k++){const o=pk(objs);const q=G.make(o.code);if(q.t==='open')continue;return Object.assign({},q,{code:o.code})}return null}
function reasonTopics(y){return [...new Set(G.OBJ.filter(o=>o.y===y).map(o=>o.s))].map(s=>[s,G.SN[s]])}
function practice(kind,y,topic,tname){cleanup();let q=null,n=0,ok=0,streak=0,state='ask',given='',openW=kind==='ar',mode=kind==='ar'?'paper':'board',board=null,hint=false;
 const fresh=()=>{q=kind==='ar'?arithQ(y,topic):reasonQ(y,topic);state='ask';given='';hint=false;if(board)board=null;draw()};
 const draw=()=>{const done=state!=='ask',right=state==='right';$('#app').innerHTML=wrap(`<div class="flu-top"><button class="lbk" id="fbk">← Practice</button><span class="flu-pill">${kind==='ar'?'Arithmetic':'Reasoning'} practice · ${E(tname||'Mixed')}</span><span style="flex:1"></span><span class="flu-pill">${ok} right of ${n}</span>${streak>=3?`<span class="flu-pill" style="background:#FFF1C2">🔥 ${streak} in a row</span>`:''}</div>
  <div class="tst${openW?'':' noW'}"><div class="tst-q${kind==='ar'?' ar':''}" style="${done?(right?'border:3px solid #2F9E5B;background:#F2FBF5':'border:3px solid #D9472B;background:#FFF5F3'):''}"><div class="qq">${pretty(q.q)}</div>${q.v?`<div class="vv">${q.v}</div>`:''}
   ${q.t==='choice'&&q.c?`<div class="chs">${q.c.map(c=>`<button data-ch="${E(c)}" class="${given===String(c)?'on':''}" ${done?'disabled':''}>${E(c)}</button>`).join('')}</div>`:`<input class="ans" id="tin" value="${E(given)}" placeholder="Your answer" autocomplete="off" ${done?'disabled':''} inputmode="${kind==='ar'?'decimal':'text'}">${q.unit?` <b style="font:800 20px Nunito">${E(q.unit)}</b>`:''}`}
   ${done?`<div style="font:800 20px Nunito;margin-top:12px;color:${right?'#1F6B42':'#A3291B'}">${right?'Correct! Well done.':`Not quite. The answer is <b>${E(q.a)}${q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+E(q.unit):''}</b>`}</div>`:''}
   ${hint&&q.h?`<div style="margin-top:10px;background:#FFF8E1;border-radius:14px;padding:10px 14px;font:800 16px Nunito;color:#6B5200">Hint: ${E(q.h)}</div>`:''}
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">${done?'<button class="lbtn pri" id="fnx">Next question →</button>':'<button class="lbtn pri" id="fck">Check</button>'}${!done&&q.h&&!hint?'<button class="lbtn" id="fht">Hint</button>':''}<button class="lbtn" id="fwk">${openW?'Hide working':'Work it out'}</button></div></div>
   ${openW?`<div class="lab-work"><div class="wh"><div class="tg"><button data-wm="paper" class="${mode==='paper'?'on':''}">Squared paper</button> <button data-wm="board" class="${mode==='board'?'on':''}">Whiteboard</button></div></div><div id="twb" style="height:440px"></div></div>`:''}</div>`);
  const tin=$('#tin');if(tin){tin.oninput=()=>{given=tin.value.trim()};tin.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();state==='ask'?check():fresh()}};if(!openW&&state==='ask')setTimeout(()=>tin.focus(),30)}
  document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{given=b.dataset.ch;draw()});
  const ck=$('#fck');if(ck)ck.onclick=check;const nx=$('#fnx');if(nx){nx.onclick=fresh;setTimeout(()=>nx.focus(),30)}const ht=$('#fht');if(ht)ht.onclick=()=>{hint=true;draw()};
  $('#fwk').onclick=()=>{openW=!openW;draw()};document.querySelectorAll('[data-wm]').forEach(b=>b.onclick=()=>{mode=b.dataset.wm;draw()});
  $('#fbk').onclick=()=>{cleanup();savePr();V={s:'labtests'};render()};
  if(openW&&window.LabBoard){board=LabBoard.mount($('#twb'),{mode,grid:'big',compact:true,onChange:st=>{if(state==='ask'&&q.t!=='choice'&&tin)LabBoard.autoFill(tin,st)}})}};
 const check=()=>{const tin=$('#tin');if(tin)given=tin.value.trim();if(given==='')return;let r;if(q.ar)r=same(given,q.a);else{try{r=!!G.check(q,given)}catch(e){r=same(given,q.a)}}n++;if(r){ok++;streak++}else streak=0;state=r?'right':'wrong';draw();if(n%10===0)savePr()};
 const savePr=()=>{if(!n)return;const key='fl:pq-'+kind;const r=Object.assign({},FL[key]||{});r.n=(r.n||0)+n;r.c=(r.c||0)+ok;delete r.t;store(key,r);n=0;ok=0};
 CLEAN.push(savePr);fresh()}
function practiceMenu(kind,y){const T=kind==='ar'?arithTopics(y):reasonTopics(y);
 $('#app').innerHTML=wrap(head('Tests and practice',`${kind==='ar'?'Arithmetic':'Reasoning'} practice`,`${(G.YEARS.find(a=>a[0]===y)||[])[1]||y}. Choose a topic, or mix them all. New questions every time.`)+`<div class="flu-list"><button class="flu-it" data-pt=""><h3>Mixed</h3><p>A bit of everything.</p></button>${T.map(([k,l])=>`<button class="flu-it" data-pt="${k}"><h3>${E(l)}</h3><p>${kind==='ar'?'Calculations':'Problems'} on ${E(l.toLowerCase())}.</p></button>`).join('')}</div>`);
 $('#fbk').onclick=()=>{V={s:'labtests'};render()};document.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{const t=b.dataset.pt;practice(kind,y,t||null,t?(T.find(x=>x[0]===t)||[])[1]:'Mixed')})}
let ATASKS=null;
/* families have no teacher: each term's papers open by date (Autumn 1 Dec, Spring 1 Mar, Summer 1 Jun) and stay open until the end of August */
function familyTerm(d){d=d||new Date();const m=d.getMonth()+1;return m===12||m<=2?1:m<=5?2:m<=8?3:0}
function familyOpen(key){const m=/-T(\d)b?$/.exec(key);if(!m)return false;const t=+m[1],cur=familyTerm();return cur>0&&t<=cur}
async function loadAssess(){try{const r=await rpc('mq_my_tasks',{p_code:ME.code});ATASKS=(Array.isArray(r&&r.data)?r.data:[]).filter(t=>t.land==='ASSESS')}catch(e){ATASKS=[]}}

/* ---------- tests ---------- */
let TY=null;
function testsHome(){const my=AR_CFG[myYear()]?myYear():'Y1';const y=TY&&AR_CFG[TY]?TY:my;const ys=Object.keys(AR_CFG);
 const last=k=>{const a=FL[k];return Array.isArray(a)&&a.length?a[a.length-1]:null};const la=last('ar:'+y),lr=last('re:'+y);
 const open=key=>(ATASKS||[]).some(t=>(t.kinds||[]).includes(key))||(ME&&ME.family&&familyOpen(key));
 const acard=(kind,t)=>{const key=AKEY(kind,my,t),d=last(key),o=open(key);return `<button class="flu-it" ${d||!o?'disabled style="cursor:default;opacity:'+(d?1:.6)+'"':''} data-as="${kind}:${t}"><h3>${TERMS[t-1][1]}${kind==='ar'?'':` · ${kind==='re'?'Paper 2':'Paper 3'}`}</h3>${d?`<span class="bst">Done · ${d.s}/${d.m}</span>`:o?'<p style="color:#1D5FD1">Ready to start</p>':'<p>Your teacher will open this.</p>'}</button>`};
 $('#app').innerHTML=wrap(head('Maths Lab','Tests and practice','Assessments from your teacher, practice tests and lots of practice questions.')+`
 <div class="lab-sec" style="margin-top:6px">My assessments · ${E((G.YEARS.find(a=>a[0]===my)||[])[1]||'')}</div>
 <p class="small" style="font-weight:700;color:#5B7177;margin:2px 0 6px">Three times a year, to show how much you have grown.</p>
 <div style="font:800 16px Nunito;margin:8px 0 4px">Paper 1: Arithmetic</div><div class="flu-list" style="margin-top:0">${[1,2,3].map(t=>acard('ar',t)).join('')}</div>
 <div style="font:800 16px Nunito;margin:12px 0 4px">Papers 2 and 3: Reasoning</div><div class="flu-list" style="margin-top:0">${[1,2,3].map(t=>acard('re',t)+acard('rb',t)).join('')}</div>
 <div class="lab-sec" style="margin-top:22px">Practice</div><div class="flu-yrs">${ys.map(v=>`<button data-ty="${v}" class="${v===y?'on':''}">${E(G.YEARS.find(a=>a[0]===v)[1])}</button>`).join('')}</div>
 <div class="flu-modes"><button class="flu-mode" data-pq="ar"><h3>Arithmetic practice</h3><p>As many calculations as you like, with instant feedback. Choose a topic.</p></button>
 <button class="flu-mode" data-pq="re"><h3>Reasoning practice</h3><p>Word problems and pictures from every topic, with hints.</p></button>
 <button class="flu-mode" data-tk="ar"><h3>Practice arithmetic test</h3><p>${AR_CFG[y][0]} calculations · ${AR_CFG[y][1]} minutes.</p>${la?`<p style="margin-top:6px;color:#1F6B42">Last time: ${la.s}/${la.m}</p>`:''}</button>
 <button class="flu-mode" data-tk="re"><h3>Practice reasoning test</h3><p>${RE_CFG[y][0]} problems · ${RE_CFG[y][1]} minutes.</p>${lr?`<p style="margin-top:6px;color:#1F6B42">Last time: ${lr.s}/${lr.m}</p>`:''}</button></div>`);
 $('#fbk').onclick=()=>{V={s:'lab'};render()};document.querySelectorAll('[data-ty]').forEach(b=>b.onclick=()=>{TY=b.dataset.ty;testsHome()});
 document.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{const T=b.dataset.tk==='ar'?arithTest(y):reasonTest(y);runTest(T)});
 document.querySelectorAll('[data-pq]').forEach(b=>b.onclick=()=>practiceMenu(b.dataset.pq,y));
 document.querySelectorAll('[data-as]').forEach(b=>{if(b.disabled)return;b.onclick=()=>{const [k,t]=b.dataset.as.split(':');const T=assessment(k,my,+t);if(confirm(`Start the ${T.title}? You have ${T.mins} minutes and you can only do it once.`))runTest(T,{assess:1})}})}
function runTest(T,o){o=o||{};cleanup();const N=T.qs.length,ans=Array(N).fill(''),flag=Array(N).fill(false),work={};let i=0,left=T.mins*60,openW=T.kind==='ar',mode=T.kind==='ar'?'paper':'board',board=null,done=false;const t0=Date.now();
 const saveW=()=>{if(board&&mode)work[i+mode]=board.getState()};
 const draw=()=>{const q=T.qs[i];$('#app').innerHTML=wrap(`<div class="flu-top"><button class="lbk" id="fbk">← Leave test</button><span class="flu-pill">${T.title?E(T.title):(T.kind==='ar'?'Arithmetic':'Reasoning')+' · '+E((G.YEARS.find(a=>a[0]===T.y)||[])[1]||'')}</span><span style="flex:1"></span><span class="flu-pill t" id="ftm"></span><button class="lbtn pri" id="ffin">Finish test</button></div>
  <div class="tst-pal">${T.qs.map((_,k)=>`<button data-go="${k}" class="${ans[k]!==''?'dn':''}${k===i?' cur':''}${flag[k]?' fl':''}" aria-label="Question ${k+1}">${k+1}</button>`).join('')}</div>
  <div class="tst${openW?'':' noW'}"><div class="tst-q${T.kind==='ar'?' ar':''}"><div class="n">Question ${i+1} of ${N}${q.code?'':''}</div><div class="qq">${pretty(q.q)}</div>${q.v?`<div class="vv">${q.v}</div>`:''}
   ${q.t==='choice'&&q.c?`<div class="chs">${q.c.map(c=>`<button data-ch="${E(c)}" class="${ans[i]===String(c)?'on':''}">${E(c)}</button>`).join('')}</div>`:`<input class="ans" id="tin" value="${E(ans[i])}" placeholder="Your answer" autocomplete="off" inputmode="${T.kind==='ar'?'decimal':'text'}">${q.unit?` <b style="font:800 20px Nunito">${E(q.unit)}</b>`:''}${T.kind==='ar'&&/\//.test(q.a)?'<div class="small" style="font-weight:700;color:#5B7177;margin-top:6px">For fractions, type like 3/4 or 1 2/5.</div>':''}`}
   <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button class="lbtn" id="fpv" ${i?'':'disabled'}>← Back</button><button class="lbtn pri" id="fnx">${i<N-1?'Next →':'Check my answers'}</button><button class="lbtn" id="ffl">${flag[i]?'Remove flag':'Flag to come back'}</button><button class="lbtn" id="fwk">${openW?'Hide working':'Work it out'}</button></div></div>
   ${openW?`<div class="lab-work"><div class="wh"><div class="tg"><button data-wm="paper" class="${mode==='paper'?'on':''}">Squared paper</button> <button data-wm="board" class="${mode==='board'?'on':''}">Whiteboard</button></div></div><div id="twb" style="height:460px"></div></div>`:''}</div>`);
  const tin=$('#tin');if(tin){tin.oninput=()=>{ans[i]=tin.value.trim();const b=document.querySelector(`[data-go="${i}"]`);if(b)b.classList.toggle('dn',!!ans[i])};tin.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go(i+1)}};if(!openW)setTimeout(()=>tin.focus(),30)}
  document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{ans[i]=b.dataset.ch;draw()});
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
  $('#fpv').onclick=()=>go(i-1);$('#fnx').onclick=()=>i<N-1?go(i+1):finishAsk();$('#ffl').onclick=()=>{flag[i]=!flag[i];saveW();draw()};$('#fwk').onclick=()=>{saveW();openW=!openW;draw()};
  document.querySelectorAll('[data-wm]').forEach(b=>b.onclick=()=>{saveW();mode=b.dataset.wm;draw()});
  $('#ffin').onclick=finishAsk;$('#fbk').onclick=()=>{if(confirm('Leave the test? Your answers will not be saved.')){cleanup();V={s:'labtests'};render()}};
  if(openW&&window.LabBoard){board=LabBoard.mount($('#twb'),{mode,grid:'big',compact:true,state:work[i+mode],onChange:st=>{if(q.t!=='choice'&&tin)LabBoard.autoFill(tin,st)}})}else board=null;
  tick()};
 const go=k=>{if(k<0||k>=N)return;saveW();i=k;draw()};
 const tick=()=>{const el=$('#ftm');if(!el)return;const m=Math.floor(Math.max(0,left)/60),s=Math.max(0,left)%60;el.textContent=`${m}:${String(s).padStart(2,'0')}`;el.classList.toggle('low',left<=120)};
 const iv=setInterval(()=>{if(done)return;left--;tick();if(left<=0){finish(true)}},1000);CLEAN.push(()=>clearInterval(iv));
 function finishAsk(){const blank=ans.filter(a=>a==='').length;if(confirm(blank?`You have ${blank} question${blank>1?'s':''} without an answer. Finish the test anyway?`:'Finish the test and see your score?'))finish(false)}
 function finish(timeUp){if(done)return;done=true;saveW();cleanup();const res=T.qs.map((q,k)=>{if(ans[k]==='')return false;if(q.ar)return same(ans[k],q.a);try{return !!G.check(q,ans[k])}catch(e){return same(ans[k],q.a)}});const s=res.filter(Boolean).length,d=Math.round((Date.now()-t0)/1000);
  if(!o.preview)store(T.key||((T.kind==='ar'?'ar:':'re:')+T.y),{s,m:N,d,r:res.map(x=>x?1:0).join('')});
  if(o.assess){$('#app').innerHTML=wrap(`<div class="lab-head"><button class="lbk" id="fbk">← Tests</button></div><div class="flu-res">${timeUp?'<p style="font:800 18px Nunito;color:#A3291B">Time is up!</p>':''}<div style="font:600 26px Fredoka,Nunito">${E(T.title)}</div><div class="big" style="margin-top:10px">${s}/${N}</div><p style="font:800 18px Nunito">Well done for finishing! Your teacher will go through the paper with you.</p><button class="lbtn pri" id="fbk2">Back to tests</button></div>`);$('#fbk').onclick=$('#fbk2').onclick=()=>{V={s:'labtests'};render()};return}
  if(o.onDone)return o.onDone(s,N);
  const pct=Math.round(100*s/N);
  $('#app').innerHTML=wrap(`<div class="lab-head"><button class="lbk" id="fbk">← Tests</button></div><div class="flu-res">${timeUp?'<p style="font:800 18px Nunito;color:#A3291B">Time is up!</p>':''}<div class="big">${s}/${N}</div><div style="font:800 18px Nunito;color:#5B7177">${pct}% · ${Math.floor(d/60)} min ${d%60} s</div>
   <p style="font:800 18px Nunito">${pct>=80?'Excellent work!':pct>=60?'Good work. Look at the ones you missed.':'Keep practising. Look carefully at the ones you missed.'}</p>
   <div class="tst-rev">${T.qs.map((q,k)=>`<div class="${res[k]?'':'x'}"><span class="k ${res[k]?'ok':''}">${res[k]?'✓':'✗'}</span><span style="flex:1">${k+1}. ${pretty(q.q)}</span><span>${res[k]?E(ans[k]):`${ans[k]?`<s style="color:#A3291B">${E(ans[k])}</s> `:''}<b style="color:#1F6B42">${E(q.a)}${q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+E(q.unit):''}</b>`}</span></div>`).join('')}</div>
   <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap"><button class="lbtn pri" id="fag">Try a new test</button><button class="lbtn" id="fbk2">Back to tests</button></div></div>`);
  $('#fbk').onclick=$('#fbk2').onclick=()=>{V={s:'labtests'};render()};$('#fag').onclick=()=>runTest(T.kind==='ar'?arithTest(T.y):reasonTest(T.y),o)}
 draw()}


/* ---------- Beat the Clock: timed mental maths ladders (National Curriculum) ---------- */
const fmtC=n=>n>=1000?n.toLocaleString('en-GB'):String(n);
const mx=(...g)=>()=>pk(g)();
const q_=(q,a)=>({q,a:String(a)});
const bAdd=(lo,hi)=>()=>{const s=R(lo,hi),a=R(0,s);return q_(`${a} + ${s-a}`,s)};
const bSub=(hi)=>()=>{const a=R(1,hi),b=R(0,a);return q_(`${a} − ${b}`,a-b)};
const bond=t=>()=>{const a=R(0,t);return Math.random()<.6?q_(`${a} + ☐ = ${t}`,t-a):q_(`${t} − ${a}`,t-a)};
const tt=t=>()=>{const b=R(1,12);return Math.random()<.6?(Math.random()<.5?q_(`${t} × ${b}`,t*b):q_(`${b} × ${t}`,t*b)):q_(`${t*b} ÷ ${t}`,b)};
const ttm=(...ts)=>()=>tt(pk(ts))();
const ofAmt=(ds,kmax,unit)=>()=>{const d=pk(ds),n=unit?1:R(1,d-1),k=R(2,kmax);return q_(`${n}/${d} of ${d*k}`,n*k)};
const BC_CFG={EY:[10,60],Y1:[15,90],Y2:[20,100],Y3:[20,100],Y4:[20,80],Y5:[20,100],Y6:[20,100]};
const BC={
 EY:[
  ['One more, one less to 10','One more or one less than a number.',()=>{const a=R(1,9);return Math.random()<.5?q_(`One more than ${a}`,a+1):q_(`One less than ${a}`,a-1)}],
  ['Number bonds to 5','Pairs that make 5.',bond(5)],
  ['Adding within 5','Add two small numbers.',bAdd(1,5)],
  ['Taking away within 5','Take away from 5 or less.',bSub(5)],
  ['Number bonds to 10','Pairs that make 10.',bond(10)],
  ['Doubles to 5','Double numbers up to 5.',()=>{const a=R(1,5);return Math.random()<.5?q_(`Double ${a}`,2*a):q_(`${a} + ${a}`,2*a)}],
  ['Adding within 10','Add numbers up to 10.',bAdd(3,10)],
  ['Taking away within 10','Take away from 10 or less.',bSub(10)],
  ['One more, one less to 20','Numbers up to 20.',()=>{const a=R(10,19);return Math.random()<.5?q_(`One more than ${a}`,a+1):q_(`One less than ${a}`,a-1)}]],
 Y1:[
  ['Number bonds to 10','Pairs that make 10, both ways.',bond(10)],
  ['Add and subtract within 10','Quick facts to 10.',mx(bAdd(2,10),bSub(10))],
  ['Adding to a teen number','13 + 4 = ?',()=>{const a=R(11,15),b=R(1,19-a);return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${b} + ${a}`,a+b)}],
  ['Taking away from a teen number','17 − 5 = ?',()=>{const a=R(12,19),b=R(1,a-10);return q_(`${a} − ${b}`,a-b)}],
  ['Number bonds to 20','Pairs that make 20.',bond(20)],
  ['Doubles to 10 and halves to 20','Double 7, half of 16.',()=>{const a=R(1,10);return Math.random()<.5?q_(`Double ${a}`,2*a):q_(`Half of ${2*a}`,a)}],
  ['Crossing 10','8 + 5 and 13 − 6.',()=>{const a=R(3,9),b=R(11-a,9);return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a+b} − ${b}`,a)}],
  ['Ten more, ten less','Numbers to 100.',()=>{const a=R(10,89);return Math.random()<.5?q_(`Ten more than ${a}`,a+10):q_(`Ten less than ${a}`,a-10)}],
  ['Counting in 2s, 5s and 10s','What comes next?',()=>{const s=pk([2,5,10]),k=R(1,s===10?8:s===5?9:9);return q_(`${s*k}, ${s*(k+1)}, ${s*(k+2)}, ☐`,s*(k+3))}],
  ['Missing numbers','☐ + 4 = 11',()=>{const a=R(2,9),b=R(2,9);return Math.random()<.5?q_(`☐ + ${b} = ${a+b}`,a):q_(`${a+b} − ☐ = ${a}`,b)}]],
 Y2:[
  ['Facts to 20','Add and subtract within 20 quickly.',()=>{const a=R(2,12),b=R(2,20-a);return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a+b} − ${a}`,b)}],
  ['Adding and subtracting tens','30 + 40, 90 − 50',()=>{const a=R(1,8)*10,b=R(1,9-a/10)*10;return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a+b} − ${b}`,a)}],
  ['Tens bonds to 100','70 + ☐ = 100',()=>{const a=R(1,9)*10;return Math.random()<.6?q_(`${a} + ☐ = 100`,100-a):q_(`100 − ${a}`,100-a)}],
  ['2-digit number and ones','34 + 5, 38 + 5, 42 − 7',()=>{const a=R(21,89),b=R(2,9);return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a} − ${b}`,a-b)}],
  ['2-digit number and tens','45 + 30, 78 − 40',()=>{const a=R(12,59),b=R(1,4)*10;return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a+b} − ${b}`,a)}],
  ['Adding two 2-digit numbers','23 + 45, 27 + 36',()=>{const a=R(11,59),b=R(11,99-a);return q_(`${a} + ${b}`,a+b)}],
  ['Adding three numbers','4 + 7 + 6',()=>{const a=R(1,9),b=R(1,9),c=R(1,9);return q_(`${a} + ${b} + ${c}`,a+b+c)}],
  ['2 times table','Multiply and divide by 2.',tt(2)],
  ['5 and 10 times tables','Multiply and divide by 5 and 10.',ttm(5,10)],
  ['Doubles and halves','Double 15, half of 30.',()=>{const a=pk([R(6,20),R(1,10)*5]);return Math.random()<.5?q_(`Double ${a}`,2*a):q_(`Half of ${2*a}`,a)}],
  ['Fractions of amounts','½ of 12, ¼ of 20, ⅓ of 9, ¾ of 8',()=>{const t=R(0,3);if(t===3){const k=R(1,5);return q_(`3/4 of ${4*k}`,3*k)}const d=[2,4,3][t],k=R(1,10);return q_(`1/${d} of ${d*k}`,k)}]],
 Y3:[
  ['3-digit number and ones','345 + 4, 562 − 7',()=>{const a=R(110,989),b=R(2,9);return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a} − ${b}`,a-b)}],
  ['3-digit number and tens','340 + 50, 482 − 30',()=>{const a=R(110,899),b=R(1,9)*10;return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a+b} − ${b}`,a)}],
  ['3-digit number and hundreds','245 + 300, 786 − 400',()=>{const a=R(101,599),b=R(1,4)*100;return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a+b} − ${b}`,a)}],
  ['10 and 100 more or less','Change one digit.',()=>{const a=R(110,889),s=pk([10,100]);return Math.random()<.5?q_(`${s} more than ${a}`,a+s):q_(`${s} less than ${a}`,a-s)}],
  ['Number bonds to 100','37 + ☐ = 100',()=>{const a=R(11,89);return Math.random()<.6?q_(`${a} + ☐ = 100`,100-a):q_(`100 − ${a}`,100-a)}],
  ['3 times table','Multiply and divide by 3.',tt(3)],
  ['4 times table','Multiply and divide by 4.',tt(4)],
  ['8 times table','Multiply and divide by 8.',tt(8)],
  ['Using facts with tens','3 × 40, 80 ÷ 4',()=>{const t=pk([2,3,4,5,8,10]),b=R(2,9);return Math.random()<.6?q_(`${t} × ${b*10}`,t*b*10):q_(`${t*b*10} ÷ ${t}`,b*10)}],
  ['Adding and subtracting 2-digit numbers','47 + 38, 83 − 29',()=>{const a=R(21,79),b=R(13,49);return Math.random()<.5?q_(`${a} + ${b}`,a+b):q_(`${a+b} − ${b}`,a)}],
  ['Fractions of amounts','⅕ of 30, ⅔ of 12',ofAmt([2,3,4,5,8,10],10)]],
 Y4:[
  ['6 times table','Multiply and divide by 6.',tt(6)],
  ['7 times table','Multiply and divide by 7.',tt(7)],
  ['9 times table','Multiply and divide by 9.',tt(9)],
  ['11 and 12 times tables','Multiply and divide by 11 and 12.',ttm(11,12)],
  ['All tables to 12 × 12','Any multiplication fact.',()=>{const a=R(2,12),b=R(2,12);return q_(`${a} × ${b}`,a*b)}],
  ['Division facts','Use your tables to divide.',()=>{const a=R(2,12),b=R(2,12);return q_(`${a*b} ÷ ${a}`,b)}],
  ['× and ÷ by 10 and 100','Move the digits.',()=>{const p=pk([10,100]),t=R(0,2);if(t===0){const a=R(2,99);return q_(`${a} × ${p}`,a*p)}if(t===1){const a=R(2,99)*p;return q_(`${a} ÷ ${p}`,a/p)}const a=R(1,99);return q_(`${a} ÷ 10`,dec(a/10,1))}],
  ['Multiplying three numbers, × 0 and × 1','2 × 3 × 5, 9 × 0',()=>{if(Math.random()<.25){const a=R(2,99),z=pk([0,1]);return q_(`${a} × ${z}`,a*z)}const a=R(2,5),b=R(2,5),c=R(2,5);return q_(`${a} × ${b} × ${c}`,a*b*c)}],
  ['1000 more or less','And adding hundreds.',()=>{const t=R(0,2);if(t===0){const a=R(1100,8900);return Math.random()<.5?q_(`1000 more than ${fmtC(a)}`,a+1000):q_(`1000 less than ${fmtC(a)}`,a-1000)}const a=R(11,79)*100,b=R(2,19)*100;return t===1?q_(`${fmtC(a)} + ${fmtC(b)}`,a+b):q_(`${fmtC(a+b)} − ${fmtC(b)}`,a)}],
  ['Tenths','0.3 + ☐ = 1, 7 ÷ 10',()=>{const t=R(0,2);if(t===0){const a=R(1,9);return q_(`0.${a} + ☐ = 1`,dec(1-a/10,1))}if(t===1){const a=R(1,9);return q_(`${a} ÷ 10`,dec(a/10,1))}const a=R(1,8),b=R(1,9-a);return q_(`0.${a} + 0.${b}`,dec((a+b)/10,1))}],
  ['Doubles and halves','Double 68, half of 340.',()=>{const t=R(0,1);if(t===0){const a=pk([R(15,99),R(11,49)*10]);return q_(`Double ${a}`,2*a)}const a=pk([R(11,99),R(11,49)*10]);return q_(`Half of ${2*a}`,a)}]],
 Y5:[
  ['× and ÷ by 10, 100 and 1000','Including decimals.',()=>{const p=pk([10,100,1000]);if(Math.random()<.5){const a=pk([R(2,99),+(R(11,999)/10).toFixed(1),+(R(101,999)/100).toFixed(2)]);return q_(`${a} × ${p}`,dec(a*p,3))}const b=R(3,9999);return q_(`${fmtC(b)} ÷ ${p}`,dec(b/p,4))}],
  ['Using tables with tens and hundreds','7 × 30, 800 ÷ 4',()=>{const a=R(2,12),b=R(2,9),s=pk([10,100]);return Math.random()<.6?q_(`${a} × ${b*s}`,a*b*s):q_(`${fmtC(a*b*s)} ÷ ${a}`,b*s)}],
  ['Adding and subtracting large numbers','12,462 + 3,000',()=>{const a=R(10,89)*1000+R(0,999),b=pk([R(1,9)*1000,R(1,9)*100,R(11,99)*100]);return Math.random()<.5?q_(`${fmtC(a)} + ${fmtC(b)}`,a+b):q_(`${fmtC(a+b)} − ${fmtC(b)}`,a)}],
  ['Decimal bonds to 1 and 10','0.37 + ☐ = 1',()=>{if(Math.random()<.6){const a=R(1,99)/100;return q_(`${dec(a,2)} + ☐ = 1`,dec(1-a,2))}const a=R(1,99)/10;return q_(`${dec(a,1)} + ☐ = 10`,dec(10-a,1))}],
  ['Adding and subtracting decimals','3.4 + 2.5, 6.2 − 1.7',()=>{const a=R(11,89)/10,b=R(11,49)/10;return Math.random()<.5?q_(`${dec(a,1)} + ${dec(b,1)}`,dec(a+b,1)):q_(`${dec(a+b,1)} − ${dec(b,1)}`,dec(a,1))}],
  ['Square and cube numbers','7², 3³',()=>{if(Math.random()<.7){const a=R(2,12);return q_(`${a}²`,a*a)}const a=R(1,5);return q_(`${a}³`,a**3)}],
  ['Missing factors','☐ × 6 = 54',()=>{const a=R(2,12),b=R(2,12);return Math.random()<.5?q_(`☐ × ${b} = ${a*b}`,a):q_(`${a} × ☐ = ${a*b}`,b)}],
  ['Fractions of amounts','⅗ of 40',ofAmt([3,4,5,6,8,10,12],12)],
  ['Fractions, decimals and percentages','½ as a decimal, 0.25 as a percentage',()=>{const L=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[9,10],[1,100]];const [n,d]=pk(L),t=R(0,2);if(t===0)return q_(`${n}/${d} as a decimal`,dec(n/d,2));if(t===1)return q_(`${n}/${d} as a percentage`,dec(100*n/d,1));return q_(`${dec(n/d,2)} as a percentage`,dec(100*n/d,1))}],
  ['Doubles and halves','Double 3.6, half of 5.4, double 450',()=>{const t=R(0,3);if(t===0){const a=R(11,49)/10;return q_(`Double ${dec(a,1)}`,dec(2*a,1))}if(t===1){const a=R(11,49)/10;return q_(`Half of ${dec(2*a,1)}`,dec(a,1))}if(t===2){const a=R(11,99)*10+pk([0,5]);return q_(`Double ${a}`,2*a)}const a=R(11,99)*10;return q_(`Half of ${fmtC(2*a)}`,a)}]],
 Y6:[
  ['Order of operations','Brackets first, then × and ÷.',()=>{const a=R(2,9),b=R(2,9),c=R(2,9),t=R(0,3);if(t===0)return q_(`${a} + ${b} × ${c}`,a+b*c);if(t===1)return q_(`(${a} + ${b}) × ${c}`,(a+b)*c);if(t===2)return q_(`${a*b} ÷ ${a} + ${c}`,b+c);return q_(`${b*c} − ${a} × ${c}`,b*c-a*c)}],
  ['Multiplying decimals','0.6 × 7, 1.2 × 3',()=>{const a=pk([R(1,9)/10,R(11,25)/10]),b=R(2,9);return Math.random()<.5?q_(`${dec(a,1)} × ${b}`,dec(a*b,1)):q_(`${b} × ${dec(a,1)}`,dec(a*b,1))}],
  ['Dividing to get decimals','7 ÷ 2, 9 ÷ 4',()=>{const d=pk([2,4,5,10]),a=R(d+1,d*10);if(a%d===0)return q_(`${a+1} ÷ ${d}`,dec((a+1)/d,2));return q_(`${a} ÷ ${d}`,dec(a/d,2))}],
  ['Using tables with large numbers','600 × 7, 4,800 ÷ 6, 0.8 × 5',()=>{const a=R(2,12),b=R(2,9),t=R(0,2);if(t===0){const s=pk([100,1000]);return q_(`${fmtC(b*s)} × ${a}`,a*b*s)}if(t===1){const s=pk([100,1000]);return q_(`${fmtC(a*b*s)} ÷ ${a}`,b*s)}return q_(`0.${b} × ${a}`,dec(a*b/10,1))}],
  ['Adding and subtracting decimals','4.5 − 1.25, 3.7 + 0.45',()=>{const a=R(11,99)/10,b=R(11,199)/100;return Math.random()<.5?q_(`${dec(a,1)} + ${dec(b,2)}`,dec(a+b,2)):q_(`${dec(a+b,2)} − ${dec(b,2)}`,dec(a,1))}],
  ['Percentages of amounts','15% of 60, 25% of 360',()=>{const p=pk([1,5,10,15,20,25,30,40,50,60,75]),b=pk([20,40,60,80,120,160,200,240,360,400,500,800]);return q_(`${p}% of ${b}`,dec(p*b/100,2))}],
  ['Fractions of amounts','⅝ of 48',ofAmt([3,4,5,6,7,8,9,10,12],12)],
  ['Squares, cubes and square roots','8², 4³, √81',()=>{const t=R(0,2);if(t===0){const a=R(2,15);return q_(`${a}²`,a*a)}if(t===1){const a=R(2,6);return q_(`${a}³`,a**3)}const a=R(2,12);return q_(`√${a*a}`,a)}],
  ['Negative numbers','−3 + 7, 2 − 9',()=>{const t=R(0,2);if(t===0){const a=R(1,9),b=R(1,15);return q_(`−${a} + ${b}`,b-a)}if(t===1){const a=R(1,9),b=R(a+1,15);return q_(`${a} − ${b}`,a-b)}const a=R(1,9),b=R(1,9);return q_(`−${a} − ${b}`,-a-b)}],
  ['× and ÷ by 10, 100 and 1000 with decimals','0.07 × 100, 3.4 ÷ 100',()=>{const p=pk([10,100,1000]);if(Math.random()<.5){const a=pk([R(1,9)/100,R(11,99)/100,R(1,9)/10]);return q_(`${dec(a,2)} × ${p}`,dec(a*p,3))}const a=pk([R(11,99)/10,R(1,9),R(11,99)]);return q_(`${dec(a,1)} ÷ ${p}`,dec(a/p,5))}]]};
Object.keys(BC).forEach(y=>{const L=BC[y];const gs=L.map(x=>x[2]);L.push(['Mixed challenge','A bit of everything from this grade.',()=>pk(gs)()])});
const BCKEY=(y,i)=>`fl:bc-${y}-${i+1}`;
const bcTarget=y=>BC_CFG[y]||[20,100];
function bcMedal(y,s,n,secs){const tg=bcTarget(y)[1];if(s>=n-1&&secs<=tg)return 3;if(s>=Math.ceil(.8*n)&&secs<=tg*1.5)return 2;if(s>=Math.ceil(.6*n))return 1;return 0}
const MEDAL=['','Bronze','Silver','Gold'],MCOL=['#ccc','#C77B3A','#8D9BA3','#E2A900'];
const fmtT=s=>s>=60?`${Math.floor(s/60)} min ${s%60} s`:`${s} s`;
function bcUnlocked(y,F){const L=BC[y];let u=1;for(let i=0;i<L.length;i++){const r=F[BCKEY(y,i)];if(r&&r.m>=2)u=i+2;else break}return Math.min(u,L.length)}
function medalSVG(m,sz){sz=sz||30;return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-label="${MEDAL[m]||'No medal'}"><path d="M10 2h5l3 9h-5zM22 2h-5l-3 9h5z" fill="${m?'#1D5FD1':'#ddd'}"/><circle cx="16" cy="20" r="10" fill="${MCOL[m]}" stroke="#16323A" stroke-width="2"/>${m?`<path d="M16 14l1.8 3.7 4 .5-3 2.8.8 4L16 23l-3.6 2 .8-4-3-2.8 4-.5z" fill="#fff"/>`:''}</svg>`}
let BY=null;
function clockHome(){const my=BC[myYear()]?myYear():'Y1';const y=BY&&BC[BY]?BY:my;const L=BC[y],un=bcUnlocked(y,FL),[n,tg]=bcTarget(y);
 const golds=L.filter((_,i)=>(FL[BCKEY(y,i)]||{}).m===3).length;
 $('#app').innerHTML=wrap(head('Maths Lab','Beat the Clock',`Fast mental maths. Answer ${n} questions as quickly as you can. Beat ${fmtT(tg)} with no more than one mistake for gold. Silver or gold opens the next level.`)+`
 <div class="flu-yrs">${Object.keys(BC).map(v=>`<button data-by="${v}" class="${v===y?'on':''}">${E((G.YEARS.find(a=>a[0]===v)||[])[1]||v)}</button>`).join('')}</div>
 <p style="font:800 16px Nunito;margin:4px 0 10px">${golds} of ${L.length} gold medals</p>
 <div class="flu-list">${L.map((lv,i)=>{const r=FL[BCKEY(y,i)]||{},lock=i>=un;return `<button class="flu-it bc-it" data-bl="${i}" ${lock?'disabled style="opacity:.55;cursor:default"':''}><div style="display:flex;align-items:center;gap:10px"><span class="bc-n">${i+1}</span><h3 style="flex:1">${E(lv[0])}</h3>${lock?'<span aria-label="Locked" style="font-size:20px">🔒</span>':medalSVG(r.m||0)}</div><p>${E(lv[1])}</p>${r.bt!=null?`<span class="bst">Best: ${r.bs}/${n} in ${fmtT(r.bt)}</span>`:''}</button>`}).join('')}</div>`);
 $('#fbk').onclick=()=>{V={s:'lab'};render()};document.querySelectorAll('[data-by]').forEach(b=>b.onclick=()=>{BY=b.dataset.by;clockHome()});
 document.querySelectorAll('[data-bl]').forEach(b=>{if(b.disabled)return;b.onclick=()=>bcCountdown(y,+b.dataset.bl)})}
function bcCountdown(y,i){cleanup();let c=3;const lv=BC[y][i];
 const show=()=>{$('#app').innerHTML=wrap(`<div class="lab-head"><button class="lbk" id="fbk">← Back</button></div><div class="flu-res"><div style="font:600 24px Fredoka,Nunito">Level ${i+1}: ${E(lv[0])}</div><p style="font:800 17px Nunito;color:#5B7177">${bcTarget(y)[0]} questions. Type your answer and press Enter.</p><div class="big" style="font-size:96px">${c||'Go!'}</div></div>`);$('#fbk').onclick=()=>{cleanup();clockHome()}};
 show();const iv=setInterval(()=>{c--;if(c<0){clearInterval(iv);bcPlay(y,i);return}show()},800);CLEAN.push(()=>clearInterval(iv))}
function bcPlay(y,i){cleanup();const lv=BC[y][i],[total,tg]=bcTarget(y);let n=0,ok=0,cur='',q=null,busy=false,done=false,miss=[],seen=new Set();const t0=Date.now();
 const gen=()=>{let x;for(let k=0;k<12;k++){x=lv[2]();if(!seen.has(x.q))break}seen.add(x.q);return x};
 $('#app').innerHTML=wrap(`<div class="lab-head"><button class="lbk" id="fbk">← Stop</button></div><div class="flu-top"><span class="flu-pill">Level ${i+1}: ${E(lv[0])}</span><span class="flu-pill" id="fsc"></span><span style="flex:1"></span><span class="flu-pill t" id="ftm">0:00</span></div>
  <div class="bc-bar"><i id="fbar"></i></div>
  <div class="flu-play"><div class="flu-card" id="fcd"><div class="flu-q" id="fq"></div><div class="flu-a" id="fa"></div><div class="flu-fb" id="ffb"></div></div>
  <div class="flu-pad">${['7','8','9','4','5','6','1','2','3','0','.','−'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}<button class="del" data-k="del" aria-label="Delete">⌫</button><button class="go" data-k="go">Enter ✓</button></div></div>`);
 const fq=$('#fq'),fa=$('#fa'),ffb=$('#ffb'),fcd=$('#fcd'),fsc=$('#fsc'),ftm=$('#ftm'),fbar=$('#fbar');
 const secs=()=>Math.floor((Date.now()-t0)/1000);
 const next=()=>{if(done)return;if(n>=total)return finish();q=gen();cur='';fq.innerHTML=pretty(q.q)+(/☐|=$|than|of |as a/.test(q.q)?'':' =');fa.textContent='';ffb.textContent='';fcd.className='flu-card';busy=false;fsc.textContent=`${n+1} of ${total}`;fbar.style.width=(100*n/total)+'%'};
 const submit=()=>{if(busy||done||!q||!cur||cur==='-')return;busy=true;const right=same(cur,q.a);n++;if(right)ok++;else miss.push({q:q.q,a:q.a,g:cur});
  fcd.className='flu-card '+(right?'ok':'no');ffb.innerHTML=right?'':`The answer is <b>${E(q.a)}</b>`;setTimeout(next,right?120:1000)};
 const key=k=>{if(done||busy)return;if(k==='go')return submit();if(k==='del')cur=cur.slice(0,-1);else{if(cur.length>=10)return;if(k==='−'||k==='-'){if(!cur)cur='-';fa.textContent=cur.replace('-','−');return}if(k==='.'&&cur.includes('.'))return;cur+=k}fa.textContent=cur.replace('-','−')};
 document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k));
 const kd=e=>{if(e.target&&/input|textarea/i.test(e.target.tagName))return;if(/^[0-9]$/.test(e.key)){key(e.key);e.preventDefault()}else if(e.key==='.'||e.key==='-')key(e.key);else if(e.key==='Backspace'){key('del');e.preventDefault()}else if(e.key==='Enter'){key('go');e.preventDefault()}};
 document.addEventListener('keydown',kd);CLEAN.push(()=>document.removeEventListener('keydown',kd));
 const iv=setInterval(()=>{const s=secs();ftm.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;ftm.classList.toggle('low',s>tg);if(s>=600)finish()},250);CLEAN.push(()=>clearInterval(iv));
 $('#fbk').onclick=()=>{cleanup();clockHome()};
 function finish(){if(done)return;done=true;cleanup();const t=secs(),m=bcMedal(y,ok,total,t),key=BCKEY(y,i);const r=Object.assign({},FL[key]||{});const prevM=r.m||0;
  const better=r.bs==null||ok>r.bs||(ok===r.bs&&t<r.bt);if(better){r.bs=ok;r.bt=t}r.m=Math.max(prevM,m);r.ls=ok;r.lt=t;r.n=(r.n||0)+1;delete r.t;store(key,r);
  const opened=m>=2&&prevM<2&&i<BC[y].length-1;
  $('#app').innerHTML=wrap(`<div class="lab-head"><button class="lbk" id="fbk">← Beat the Clock</button></div><div class="flu-res"><div style="font:600 22px Fredoka,Nunito">Level ${i+1}: ${E(lv[0])}</div>
   <div style="margin:10px auto">${medalSVG(m,84)}</div><div style="font:600 26px Fredoka,Nunito">${m?MEDAL[m]+'!':'Keep going!'}</div>
   <div class="big">${ok}/${total}</div><div style="font:800 18px Nunito;color:#5B7177">in ${fmtT(t)} · gold is ${total-1}+ in ${fmtT(tg)}</div>
   ${better&&r.n>1?'<div class="new">New personal best!</div>':''}${opened?'<div class="new" style="background:#E5F6EC;color:#1F6B42">Level '+(i+2)+' is open!</div>':''}
   ${m<2?`<p style="font:800 16px Nunito">${ok<Math.ceil(.8*total)?'Get more right to win silver.':'Try to be a little faster to win silver.'}</p>`:''}
   ${miss.length?`<div class="lab-sec" style="text-align:left">Look again at these</div><div class="flu-miss">${miss.map(x=>`<div>${pretty(x.q)} = <b>${E(x.a)}</b> <small style="color:#A3291B">(you put ${E(x.g)})</small></div>`).join('')}</div>`:'<p style="font:800 18px Nunito;color:#2F9E5B">No mistakes. Brilliant!</p>'}
   <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap"><button class="lbtn pri" id="fag">Go again</button>${opened||(m>=2&&i<BC[y].length-1)?`<button class="lbtn pri" id="fnl">Next level →</button>`:''}<button class="lbtn" id="fbk2">All levels</button></div></div>`);
  $('#fbk').onclick=$('#fbk2').onclick=()=>clockHome();$('#fag').onclick=()=>bcCountdown(y,i);const nl=$('#fnl');if(nl)nl.onclick=()=>bcCountdown(y,i+1);
  try{if(typeof praise==='function'&&m>=2)praise(true)}catch(e){}}
 next()}

async function render(){css();cleanup();await loadFL();if(V.s==='labtests')await loadAssess();if(V.s==='labflu')return fluHome();if(V.s==='labflud')return drillMenu();if(V.s==='labtests')return testsHome();if(V.s==='labclock')return clockHome();return fluHome()}
const owns=s=>['labflu','labflud','labtests','labclock'].includes(s);

/* ---------- printable test (teachers) ---------- */
function printTest(T,o){o=o||{};const w=window.open('','_blank');if(!w){alert('Allow pop-ups to print');return}const title=`${T.title||(T.kind==='ar'?'Arithmetic test':'Reasoning test')} · ${(G.YEARS.find(a=>a[0]===T.y)||[])[1]||T.y}`;
 const head=`${o.logo?`<div style="text-align:center"><img src="${o.logo}" alt="" style="max-height:64px;max-width:240px"></div>`:''}${o.school?`<div style="text-align:center;font-weight:800;color:#0E5E6F">${E(o.school)}</div>`:''}`;
 w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${E(title)}</title><style>body{font-family:Nunito,Arial,sans-serif;margin:24px;color:#16323A}h1{text-align:center;margin:6px 0}.top{display:flex;gap:24px;flex-wrap:wrap;margin:10px 0 16px;font-weight:700}.q{break-inside:avoid;border:1px solid #ccc;border-radius:8px;padding:10px 12px;margin:0 0 10px;display:flex;gap:10px}.q .n{font-weight:800;width:26px}.q .b{flex:1}.q .t{font-size:20px;font-weight:700}.q svg{max-width:320px!important;max-height:200px}.ab{margin-top:8px;border:1px solid #999;width:140px;height:30px;margin-left:auto}.wk{height:${T.kind==='ar'?'70':'40'}px}.pg+.pg{page-break-before:always}.frc{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1;margin:0 3px}.frc i{font-style:normal}.frc i:first-child{border-bottom:2px solid #000}.box{display:inline-block;width:1.2em;height:1.1em;border:2px solid #000;vertical-align:middle}</style></head><body>
 <div class="pg">${head}<h1>${E(title)}</h1><div class="top"><span>Name: ______________________</span><span>Class: ________</span><span>Date: ____________</span><span>Time: ${T.mins} minutes</span><span>Score: ____ / ${T.qs.length}</span></div>
 ${T.qs.map((q,k)=>`<div class="q"><div class="n">${k+1}</div><div class="b"><div class="t">${pretty(q.q)}</div>${q.v?`<div>${q.v}</div>`:''}${q.t==='choice'&&q.c?`<div>${q.c.map(c=>'☐ '+E(c)).join('&nbsp;&nbsp;&nbsp;')}</div>`:''}<div class="wk"></div></div><div class="ab"></div></div>`).join('')}</div>
 <div class="pg"><h1>Answers: ${E(title)}</h1><ol>${T.qs.map(q=>`<li>${E(q.a)}${q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+E(q.unit):''}${q.code?` <small style="color:#888">${E(q.code)}</small>`:''}</li>`).join('')}</ol></div>
 <script>setTimeout(()=>print(),500)<\/script></body></html>`);w.document.close()}

window.LabFlu={familyTerm,familyOpen,BC,BCKEY,BC_CFG,bcUnlocked,medalSVG,MEDAL,fmtT,TERMS,PAPERS,AKEY,assessment,arithQ,reasonQ,topicOf,DR,DBY,drillsFor,arithTest,reasonTest,same,toNum,pretty,css,render,owns,printTest,runTest,AR_CFG,RE_CFG};
})();
