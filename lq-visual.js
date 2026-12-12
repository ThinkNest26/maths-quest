/* Maths Quest: visual worked examples and slide themes for lessons */
(function(){
const G=window.LabGen;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;height:auto;display:block;margin:0 auto" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-family="Nunito,Arial,sans-serif" font-weight="${o.w||800}" font-size="${o.s||30}" fill="${o.c||'#16323A'}"${o.deco?` text-decoration="${o.deco}"`:''}>${E(s)}</text>`;
const PLACE=[['O','Ones','#2F9E5B'],['T','Tens','#1D5FD1'],['H','Hundreds','#D9472B'],['Th','Thousands','#8A4FD1'],['TTh','Ten thousands','#C9790E'],['HTh','Hundred thousands','#0E8C8C'],['M','Millions','#7A5600']];
const yearOf=code=>{const m=/^Y(\d)/.exec(code);return m?+m[1]:0};
const fmt=n=>n>=10000?n.toLocaleString('en-GB'):String(n);

/* ---------- column addition and subtraction ---------- */
function colAS(a,b,op){const n=Math.max(String(a).length,String(b).length,op==='+'?String(a+b).length:0);const cw=72,x0=70,W=x0+n*cw+30;
 const da=String(a).padStart(n,' ').split(''),db=String(b).padStart(n,' ').split('');
 const st={ans:Array(n).fill(''),carry:Array(n).fill(''),top:da.map(d=>({d,cross:false,new:'',ten:false})),hl:-1};const frames=[];
 const draw=s=>{let h='';for(let i=0;i<n;i++){const p=PLACE[n-1-i]||PLACE[0],x=x0+i*cw;h+=`<rect x="${x+3}" y="8" width="${cw-6}" height="40" rx="10" fill="${p[2]}" opacity=".92"/>`+T(x+cw/2,36,p[0],{c:'#fff',s:22});
   if(s.hl===i)h+=`<rect x="${x+3}" y="54" width="${cw-6}" height="262" rx="12" fill="#FFF1C2"/>`}
  for(let i=0;i<n;i++){const x=x0+i*cw+cw/2,t=s.top[i];
   if(t.d.trim()){h+=T(x,128,t.d,{s:46,c:t.cross?'#9AA9AE':'#16323A'});if(t.cross)h+=`<line x1="${x-18}" y1="122" x2="${x+18}" y2="100" stroke="#D9472B" stroke-width="4" stroke-linecap="round"/>`;
    if(t.new!=='')h+=T(x,82,t.new,{s:24,c:'#D9472B'});if(t.ten)h+=T(x-24,112,'1',{s:22,c:'#D9472B'})}
   if(db[i].trim())h+=T(x,196,db[i],{s:46})}
  h+=T(x0-28,196,op==='+'?'+':'−',{s:46});h+=`<line x1="${x0}" y1="216" x2="${x0+n*cw}" y2="216" stroke="#16323A" stroke-width="4"/><line x1="${x0}" y1="292" x2="${x0+n*cw}" y2="292" stroke="#16323A" stroke-width="4"/>`;
  for(let i=0;i<n;i++){const x=x0+i*cw+cw/2;if(s.ans[i]!=='')h+=T(x,270,s.ans[i],{s:46,c:'#1D5FD1'});if(s.carry[i]!=='')h+=T(x,312,s.carry[i],{s:22,c:'#D9472B'})}
  return svg(W,322,h)};
 const snap=(say)=>frames.push({svg:draw(st),say});
 snap(`Write the numbers in columns. Line up the ${PLACE[0][1].toLowerCase()} under the ones, tens under tens and so on.`);
 let carry=0;
 for(let i=n-1;i>=0;i--){const name=(PLACE[n-1-i]||PLACE[0])[1].toLowerCase();st.hl=i;
  if(op==='+'){const x=(+da[i]||0),y=(+db[i]||0),s=x+y+carry;if(!da[i].trim()&&!db[i].trim()&&!carry)break;
   st.ans[i]=String(s%10);const say=`${name[0].toUpperCase()+name.slice(1)}: ${x} + ${y}${carry?' + '+carry+' (carried)':''} = ${s}.${s>=10?` Write ${s%10} and carry 1 into the next column.`:` Write ${s}.`}`;
   carry=s>=10?1:0;if(carry&&i>0)st.carry[i-1]='1';snap(say)}
  else{const t=st.top[i];let x=t.new!==''?+t.new:(+t.d||0),y=+db[i]||0;if(!t.d.trim())break;let say='';
   if(x<y){const L=st.top[i-1],lv=L.new!==''?+L.new:+L.d;L.cross=true;L.new=String(lv-1);t.ten=true;say=`${name[0].toUpperCase()+name.slice(1)}: ${x} − ${y}? ${x} is smaller than ${y}, so exchange 1 from the next column. Now it is ${x+10} − ${y} = ${x+10-y}.`;x+=10}
   else say=`${name[0].toUpperCase()+name.slice(1)}: ${x} − ${y} = ${x-y}.`;
   const r=x-y;st.ans[i]=(r===0&&i===0)?'':String(r);snap(say)}}
 st.hl=-1;const res=op==='+'?a+b:a-b;snap(`So ${fmt(a)} ${op==='+'?'+':'−'} ${fmt(b)} = ${fmt(res)}. Check: ${op==='+'?`${fmt(res)} − ${fmt(b)} = ${fmt(a)}`:`${fmt(res)} + ${fmt(b)} = ${fmt(a)}`} ✓`);
 return {title:`${fmt(a)} ${op==='+'?'+':'−'} ${fmt(b)}`,frames}}
function asNums(yr,op){const d=yr<=3?3:yr===4?4:5;const lo=10**(d-1);
 if(op==='+'){for(;;){const a=R(lo,10**d-1),b=R(lo,10**d-1);if(a+b<10**(d+1)&&String(a).indexOf('0')<0&&String(b).indexOf('0')<0)return [a,b]}}
 for(;;){const a=R(lo*5,10**d-1),b=R(lo,a-lo);const sa=String(a),sb=String(b).padStart(sa.length,'0');let ex=0;for(let i=0;i<sa.length;i++)if(+sa[i]<+sb[i])ex++;if(sa.indexOf('0')<0&&ex>=1&&ex<=2)return [a,b]}}

/* ---------- place value ---------- */
function pv(n){const s=String(n),k=s.length,cw=96,x0=20,W=x0*2+k*cw;const frames=[];
 const chart=(upto,hl)=>{let h='';for(let i=0;i<k;i++){const p=PLACE[k-1-i],x=x0+i*cw;h+=`<rect x="${x+3}" y="10" width="${cw-6}" height="50" rx="10" fill="${p[2]}"/>`+T(x+cw/2,44,p[0],{c:'#fff',s:24})+`<rect x="${x+3}" y="66" width="${cw-6}" height="90" rx="12" fill="${hl===i?'#FFF1C2':'#F6FAFB'}" stroke="${p[2]}" stroke-width="3"/>`;if(i<upto)h+=T(x+cw/2,128,s[i],{s:52,c:p[2]})}
  return h};
 frames.push({svg:svg(W,170,chart(0,-1)),say:`Here is the number ${fmt(n)}. Let’s put it in a place value chart.`});
 frames.push({svg:svg(W,170,chart(k,-1)),say:`Each digit goes in its own column.`});
 for(let i=0;i<k;i++){if(s[i]==='0')continue;const p=PLACE[k-1-i],val=+s[i]*10**(k-1-i);frames.push({svg:svg(W,170,chart(k,i)),say:`The ${s[i]} is in the ${p[1].toLowerCase()} column, so its value is ${fmt(val)}.`})}
 const parts=s.split('').map((d,i)=>+d*10**(k-1-i)).filter(Boolean);
 let pic='';if(n<1000){const h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10;try{pic=G.V.b10(h,t,o)}catch(e){}}
 frames.push({svg:svg(W,170,chart(k,-1))+(pic?`<div style="margin-top:10px">${pic}</div>`:''),say:`${fmt(n)} = ${parts.map(fmt).join(' + ')}`});
 return {title:`The value of each digit in ${fmt(n)}`,frames}}

/* ---------- number line jumps (mental methods) ---------- */
function jumps(a,b,op){const sgn=op==='+'?1:-1,end=a+sgn*b,lo=Math.min(a,end),hi=Math.max(a,end),pad=Math.max(2,Math.round((hi-lo)*.08)),L=lo-pad,H=hi+pad,W=640,X=v=>30+(v-L)/(H-L)*(W-60);
 const tens=Math.floor(b/10)*10,ones=b%10;const hops=[];let cur=a;if(tens){hops.push([cur,cur+sgn*tens,(op==='+'?'+':'−')+tens]);cur+=sgn*tens}if(ones){hops.push([cur,cur+sgn*ones,(op==='+'?'+':'−')+ones]);cur+=sgn*ones}
 const base=k=>{let h=`<line x1="20" y1="150" x2="${W-20}" y2="150" stroke="#16323A" stroke-width="4"/>`;h+=`<line x1="${X(a)}" y1="138" x2="${X(a)}" y2="162" stroke="#16323A" stroke-width="4"/>`+T(X(a),192,a,{s:24});
  hops.slice(0,k).forEach(([p,q,l],i)=>{const x1=X(p),x2=X(q),mx=(x1+x2)/2,c=['#1D5FD1','#D9472B'][i%2];h+=`<path d="M${x1} 146 Q${mx} ${60-i*6} ${x2} 146" fill="none" stroke="${c}" stroke-width="4" marker-end="url(#ah${i})"/><defs><marker id="ah${i}" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker></defs>`+T(mx,88-i*6,l,{s:24,c})+`<line x1="${x2}" y1="138" x2="${x2}" y2="162" stroke="#16323A" stroke-width="4"/>`+T(x2,192,q,{s:24,c:i===hops.length-1?'#1D5FD1':'#16323A'})});return svg(W,205,h)};
 const fr=[{svg:base(0),say:`Start at ${a} on the number line.`}];hops.forEach((hp,i)=>fr.push({svg:base(i+1),say:`Jump ${hp[2]}: ${hp[0]} ${op==='+'?'+':'−'} ${Math.abs(hp[1]-hp[0])} = ${hp[1]}.`}));
 fr.push({svg:base(hops.length),say:`So ${a} ${op==='+'?'+':'−'} ${b} = ${end}.`});return {title:`${a} ${op==='+'?'+':'−'} ${b} on a number line`,frames:fr}}

/* ---------- multiplication: arrays and the grid method ---------- */
function arrayM(r,c){const cs=40,W=c*cs+140,H=r*cs+30;const dots=(hl)=>{let h='';for(let i=0;i<r;i++){if(hl)h+=`<rect x="8" y="${10+i*cs}" width="${c*cs+4}" height="${cs-4}" rx="14" fill="${i%2?'#E6F0FF':'#FFF1C2'}"/>`;for(let j=0;j<c;j++)h+=`<circle cx="${30+j*cs}" cy="${28+i*cs}" r="14" fill="${['#1D5FD1','#D9472B','#2F9E5B','#8A4FD1'][i%4]}"/>`;if(hl)h+=T(c*cs+30,36+i*cs,hl===2?String(c*(i+1)):String(c),{s:22,a:'start',c:'#5B7177'})}return svg(W,H,h)};
 return {title:`${r} × ${c}`,frames:[{svg:dots(0),say:`Here is an array. Count the rows and the columns.`},{svg:dots(1),say:`There are ${r} rows with ${c} in each row: ${r} groups of ${c}.`},{svg:dots(2),say:`Count on in ${c}s: ${Array.from({length:r},(_,i)=>c*(i+1)).join(', ')}.`},{svg:dots(2),say:`So ${r} × ${c} = ${r*c}, and ${c} × ${r} = ${r*c} too.`}]}}
function gridM(a,b){const t=Math.floor(a/10)*10,o=a%10,W=440,H=200;const g=(k)=>{let h=`<rect x="120" y="10" width="140" height="56" rx="10" fill="#1D5FD1"/><rect x="270" y="10" width="140" height="56" rx="10" fill="#2F9E5B"/>`+T(190,48,t,{c:'#fff',s:30})+T(340,48,o,{c:'#fff',s:30})+`<rect x="10" y="76" width="100" height="80" rx="10" fill="#D9472B"/>`+T(60,126,b,{c:'#fff',s:30})+T(60,48,'×',{s:34});
  h+=`<rect x="120" y="76" width="140" height="80" rx="10" fill="#F6FAFB" stroke="#1D5FD1" stroke-width="3"/><rect x="270" y="76" width="140" height="80" rx="10" fill="#F6FAFB" stroke="#2F9E5B" stroke-width="3"/>`;
  if(k>=1)h+=T(190,128,t*b,{s:32,c:'#1D5FD1'});if(k>=2)h+=T(340,128,o*b,{s:32,c:'#2F9E5B'});if(k>=3)h+=T(265,190,`${t*b} + ${o*b} = ${a*b}`,{s:28});return svg(W,H,h)};
 return {title:`${a} × ${b}`,frames:[{svg:g(0),say:`Partition ${a} into ${t} and ${o}.`},{svg:g(1),say:`${t} × ${b} = ${t*b}`},{svg:g(2),say:`${o} × ${b} = ${o*b}`},{svg:g(3),say:`Add the parts: ${t*b} + ${o*b} = ${a*b}. So ${a} × ${b} = ${a*b}.`}]}}

/* ---------- division: sharing into groups ---------- */
function share(total,g){const each=total/g,W=Math.min(640,g*150+20),rows=Math.ceil(g/4);const pic=(k)=>{let h='';for(let i=0;i<g;i++){const cx=80+(i%4)*150,cy=80+Math.floor(i/4)*150;h+=`<circle cx="${cx}" cy="${cy}" r="62" fill="#F6FAFB" stroke="#16323A" stroke-width="3"/>`;
  for(let j=0;j<Math.min(each,k);j++){const a=j/each*Math.PI*2,r=each>1?34:0;h+=`<circle cx="${cx+Math.cos(a)*r}" cy="${cy+Math.sin(a)*r}" r="11" fill="#D9472B"/>`}}return svg(W,rows*150+10,h)};
 return {title:`${total} ÷ ${g}`,frames:[{svg:pic(0),say:`We have ${total} counters to share equally between ${g} groups.`},{svg:pic(1),say:`Give one to each group. That uses ${g} counters.`},{svg:pic(Math.ceil(each/2)),say:`Keep sharing one at a time…`},{svg:pic(each),say:`Each group has ${each}. So ${total} ÷ ${g} = ${each}. Check: ${g} × ${each} = ${total} ✓`}]}}

/* ---------- fractions: bar model ---------- */
function fracBar(n,d){const W=600,cw=(W-40)/d;const bar=(split,shade,lab)=>{let h='';if(!split)h+=`<rect x="20" y="30" width="${W-40}" height="80" rx="8" fill="#9ED8F5" stroke="#16323A" stroke-width="4"/>`;
  else for(let i=0;i<d;i++)h+=`<rect x="${20+i*cw}" y="30" width="${cw}" height="80" fill="${i<shade?'#1D5FD1':'#fff'}" stroke="#16323A" stroke-width="4"/>`+(lab?T(20+i*cw+cw/2,145,`1/${d}`,{s:20,c:'#5B7177'}):'');return svg(W,160,h)};
 return {title:`${n}/${d} of a whole`,frames:[{svg:bar(0),say:`This bar is one whole.`},{svg:bar(1,0,1),say:`Split it into ${d} equal parts. Each part is one ${d===2?'half':d===3?'third':d===4?'quarter':d+'th'}: 1/${d}.`},{svg:bar(1,n,1),say:`Shade ${n} of the parts.`},{svg:bar(1,n,1),say:`${n} out of ${d} equal parts are shaded: that is ${n}/${d}. The denominator (${d}) tells us how many equal parts; the numerator (${n}) tells us how many we have.`}]}}

/* ---------- time ---------- */
function clockM(h,m){let pic='';try{pic=G.V.clock(h,m)}catch(e){}const mm=m===0?'o’clock':m===30?'half past':m===15?'quarter past':m===45?'quarter to':'';
 const say3=m===0?`It is ${h} o’clock.`:m===30?`It is half past ${h}.`:m===15?`It is quarter past ${h}.`:m===45?`It is quarter to ${h%12+1}.`:m<30?`It is ${m} minutes past ${h}.`:`It is ${60-m} minutes to ${h%12+1}.`;
 return {title:'Reading the time',frames:[{svg:pic,say:'Look at the short hand first. It shows the hour.'},{svg:pic,say:`The short hand is ${m?'just past':'pointing at'} ${h}.`},{svg:pic,say:`Now the long hand shows the minutes. Count in 5s: it shows ${m} minutes.`},{svg:pic,say:say3}]}}

/* ---------- fallback: any objective ---------- */
function generic(code){let q=null;for(let i=0;i<14;i++){const x=G.make(code);if(!q||(x.v&&!q.v))q=x;if(q.v)break}
 const ans=String(q.a)+(q.unit&&!/[a-z%°²³]$/i.test(q.a)?' '+q.unit:'');const fr=[{svg:q.v||'',say:q.q}];
 if(q.h)fr.push({svg:q.v||'',say:'Think: '+q.h});
 fr.push({svg:q.v||'',say:`Answer: ${ans}`});return {title:q.q,frames:fr}}

function model(code){const ob=G.BYCODE[code]||{},t=(ob.text||'').toLowerCase(),yr=yearOf(code);
 try{
  if(/add|subtract/.test(t)&&/column|written|formal|digits/.test(t)&&yr>=3){const op=/subtract/.test(t)&&(!/add/.test(t)||Math.random()<.5)?'-':'+';const [a,b]=asNums(yr,op);return colAS(a,b,op)}
  if(/add|subtract/.test(t)&&yr>=1){const op=/subtract/.test(t)&&(!/add/.test(t)||Math.random()<.5)?'-':'+';const a=yr<=2?R(23,68):R(120,480),b=yr<=2?R(11,29):R(23,68);return jumps(a,b,op)}
  if(ob.s==='NPV'&&/place value|value of|partition|read|write|represent|compare|order|digit/.test(t)){const d=yr<=2?2:yr===3?3:yr===4?4:yr===5?5:6;let n;do{n=R(10**(d-1),10**d-1)}while(String(n).indexOf('0')>=0&&Math.random()<.7);return pv(n)}
  if(/multipl/.test(t)&&/column|formal|written|2-digit|digit/.test(t)&&yr>=3)return gridM(R(13,49),R(3,8));
  if(/multipl|times table|×/.test(t)&&!/divi/.test(t))return arrayM(R(3,5),R(3,6));
  if(/divi|share|sharing|group/.test(t)&&yr<=4){const g=R(2,4),e=R(2,5);return share(g*e,g)}
  if(/divi/.test(t)){const g=R(3,5),e=R(2,5);return share(g*e,g)}
  if(/fraction|half|halves|quarter|third/.test(t)){const d=yr<=2?[2,4][R(0,1)]:R(3,8),n=R(1,d-1);return fracBar(n,d)}
  if(/time|clock|o’clock|o'clock/.test(t)&&ob.s==='M'){const h=R(1,12),m=yr<=2?[0,30,15,45][R(0,yr<=1?1:3)]:R(1,11)*5;return clockM(h,m)}
 }catch(e){console.error(e)}
 return generic(code)}

/* ---------- key words per strand ---------- */
const KW={N:['count','more','less','same','total'],NP:['pattern','double','odd','even'],SSM:['shape','longer','shorter','heavier','before','after'],NPV:['digit','place value','ones','tens','hundreds','thousands','partition'],AS:['add','subtract','total','difference','column','exchange','inverse'],MD:['multiply','divide','groups of','array','product','factor','multiple'],FO:['order of operations','estimate','inverse','multiple','factor'],F:['fraction','numerator','denominator','equal parts','whole','equivalent'],M:['measure','length','mass','capacity','time','units'],G:['shape','side','vertex','angle','face','edge','symmetry'],PD:['position','direction','turn','left','right','coordinate'],S:['data','table','tally','chart','graph','key'],RP:['ratio','proportion','scale','percentage'],A:['formula','expression','equation','unknown','sequence']};
function keywords(code){const ob=G.BYCODE[code]||{};return KW[ob.s]||[]}

/* ---------- slide themes ---------- */
const THEMES={
 'learning intention':['#8A4FD1','#F3ECFF','square','Here is what we are learning today!'],
 'warm-up':['#E07B12','#FFF2E0','circle','Let’s warm up our brains!'],
 'tuning in':['#E07B12','#FFF2E0','circle','What do you notice? What do you wonder?'],
 'teach':['#1D5FD1','#E8F0FF','triangle','Watch carefully, step by step.'],
 'finding out':['#1D5FD1','#E8F0FF','triangle','Let’s find out together.'],
 'let’s learn':['#1D5FD1','#E8F0FF','triangle','Watch carefully, step by step.'],
 'practise together':['#2F9E5B','#E6F6EC','square','Let’s try these together!'],
 'sorting out':['#2F9E5B','#E6F6EC','square','Explain your thinking to a partner.'],
 'independent work':['#0E8C8C','#E2F5F5','circle','Your turn! You can do it.'],
 'going further':['#C2367A','#FCE8F2','triangle','Ready for a challenge?'],
 'making connections':['#B58A00','#FFF7D6','circle','How does this connect?'],
 'taking action':['#0E8C8C','#E2F5F5','square','What will you do next?'],
 'exit ticket':['#C2367A','#FCE8F2','triangle','Show me what you have learnt!']};
function theme(sl,i){const k=String(sl.step||sl.h||'').toLowerCase().trim();const t=THEMES[k]||[['#1D5FD1','#E8F0FF','square',''],['#2F9E5B','#E6F6EC','circle',''],['#E07B12','#FFF2E0','triangle','']][(i||0)%3];return {c:t[0],bg:t[1],friend:t[2],say:sl.say||t[3]}}
/* ---------- automatic pictures for questions that have none ---------- */
const NUM=s=>(String(s).replace(/,/g,'').match(/\d+(?:\.\d+)?/g)||[]).map(Number);
function countLine(nums){const step=nums[1]-nums[0];if(!step||nums.some((v,i)=>i&&Math.abs(v-nums[i-1]-step)>1e-9))return '';const all=nums.concat([nums[nums.length-1]+step]);const lo=Math.min(...all),hi=Math.max(...all),W=600,X=v=>40+(v-lo)/((hi-lo)||1)*(W-80);
 let h=`<line x1="20" y1="120" x2="${W-20}" y2="120" stroke="#16323A" stroke-width="4"/>`;all.forEach((v,i)=>{const last=i===all.length-1;h+=`<line x1="${X(v)}" y1="108" x2="${X(v)}" y2="132" stroke="#16323A" stroke-width="4"/>`+(last?`<rect x="${X(v)-24}" y="142" width="48" height="34" rx="8" fill="#FFF1C2" stroke="#E07B12" stroke-width="3"/>`+T(X(v),168,'?',{s:24,c:'#E07B12'}):T(X(v),168,fmt(v),{s:22}));
  if(i){const a=X(all[i-1]),b=X(v),m=(a+b)/2;h+=`<path d="M${a} 104 Q${m} 50 ${b} 104" fill="none" stroke="${last?'#E07B12':'#1D5FD1'}" stroke-width="3" ${last?'stroke-dasharray="6 5"':''}/>`+T(m,58,(step>0?'+':'−')+fmt(Math.abs(step)),{s:18,c:last?'#E07B12':'#1D5FD1'})}});return svg(W,186,h)}
function pvChart(n){const s=String(n),k=s.length,cw=86,W=k*cw+20;let h='';for(let i=0;i<k;i++){const p=PLACE[k-1-i]||PLACE[0],x=10+i*cw;h+=`<rect x="${x+3}" y="6" width="${cw-6}" height="40" rx="10" fill="${p[2]}"/>`+T(x+cw/2,34,p[0],{c:'#fff',s:20})+`<rect x="${x+3}" y="52" width="${cw-6}" height="70" rx="12" fill="#F6FAFB" stroke="${p[2]}" stroke-width="3"/>`+T(x+cw/2,102,s[i],{s:42,c:p[2]})}return svg(W,130,h)}
function barModel(whole,parts){const W=560,x0=20,w=W-40;let h=`<rect x="${x0}" y="10" width="${w}" height="54" rx="6" fill="#E8F0FF" stroke="#1D5FD1" stroke-width="3"/>`+T(W/2,46,whole,{s:26,c:'#1D5FD1'});const tot=parts.reduce((a,p)=>a+(typeof p==='number'?p:0),0)||1;const unknown=parts.filter(p=>typeof p!=='number').length;const known=parts.filter(p=>typeof p==='number');const kw=known.length?Math.min(.75,known.reduce((a,b)=>a+b,0)/(typeof whole==='number'?whole:tot*1.6)):0;let x=x0;
 parts.forEach((p,i)=>{const pw=typeof p==='number'?(unknown?w*kw*p/known.reduce((a,b)=>a+b,0):w*p/tot):w*(1-kw)/unknown;h+=`<rect x="${x}" y="74" width="${pw}" height="54" rx="6" fill="${typeof p==='number'?['#FFF1C2','#E6F6EC','#F3ECFF'][i%3]:'#fff'}" stroke="#16323A" stroke-width="3" ${typeof p==='number'?'':'stroke-dasharray="7 5"'}/>`+T(x+pw/2,110,typeof p==='number'?fmt(p):'?',{s:24,c:typeof p==='number'?'#16323A':'#E07B12'});x+=pw});return svg(W,138,h)}
function arrayPic(r,c){if(r>10||c>12||r<1||c<1)return '';const cs=32,W=c*cs+20,H=r*cs+16;let h='';for(let i=0;i<r;i++)for(let j=0;j<c;j++)h+=`<circle cx="${18+j*cs}" cy="${18+i*cs}" r="11" fill="${['#1D5FD1','#D9472B','#2F9E5B','#8A4FD1'][i%4]}"/>`;return svg(W,H,h)}
function groupsPic(total,g){if(g>6||total>40)return '';const W=g*120+10;let h='';for(let i=0;i<g;i++)h+=`<circle cx="${65+i*120}" cy="62" r="52" fill="#F6FAFB" stroke="#16323A" stroke-width="3" stroke-dasharray="6 5"/>`;return svg(W,124,h)+`<div style="text-align:center;font:800 16px Nunito;color:#5B7177;margin-top:4px">${total} shared between ${g} groups</div>`}
function fracOf(n,d,amt){if(d>12)return '';const W=560,cw=(W-40)/d;let h='';for(let i=0;i<d;i++)h+=`<rect x="${20+i*cw}" y="40" width="${cw}" height="56" fill="${i<n?'#9ED8F5':'#fff'}" stroke="#16323A" stroke-width="3"/>`+T(20+i*cw+cw/2,76,'?',{s:20,c:'#5B7177'});h+=`<rect x="20" y="6" width="${W-40}" height="26" rx="6" fill="#E8F0FF" stroke="#1D5FD1" stroke-width="2"/>`+T(W/2,26,amt,{s:18,c:'#1D5FD1'});return svg(W,104,h)}
function numLine20(a,b,op){const W=600,X=v=>30+v/20*(W-60);let h=`<line x1="20" y1="70" x2="${W-20}" y2="70" stroke="#16323A" stroke-width="3"/>`;for(let v=0;v<=20;v++)h+=`<line x1="${X(v)}" y1="${v%5?62:56}" x2="${X(v)}" y2="${v%5?78:84}" stroke="#16323A" stroke-width="${v%5?2:3}"/>`+(v%5===0||v===a?T(X(v),106,v,{s:16,c:v===a?'#1D5FD1':'#5B7177'}):'');h+=`<circle cx="${X(a)}" cy="70" r="9" fill="#1D5FD1"/>`+T(X(a),40,'start',{s:14,c:'#1D5FD1'});return svg(W,116,h)}
function auto(q){if(!q||q.v)return '';const s=String(q.q||'');let m;
 try{
  if((m=/(?:continue the count|what comes next)\??:?\s*(.+?),\s*_+/i.exec(s))&&!/\//.test(m[1])){const n=NUM(m[1]);if(n.length>=3)return countLine(n)}
  if((m=/one (more|less) than (\d+)/i.exec(s))){const n=+m[2];if(n<=20)return numLine20(n,1,m[1]==='more'?'+':'-');return pvChart(n)}
  if((m=/(\d[\d,]*) (more|less) than (\d[\d,]*)/i.exec(s)))return pvChart(+m[3].replace(/,/g,''));
  if((m=/value of the digit \d in (\d[\d,]*)|how many (?:tens|hundreds|thousands) are (?:there )?in (\d[\d,]*)|in (\d[\d,]*), which column/i.exec(s)))return pvChart(+(m[1]||m[2]||m[3]).replace(/,/g,''));
  if((m=/(\d+) tens(?: and|\s*\+)\s*(\d+) ones/i.exec(s))){const t=+m[1],o=+m[2];if(t<=9&&o<=9)return G.V.b10(0,t,o)}
  if((m=/(\d+) hundreds, (\d+) tens and (\d+)/i.exec(s)))return G.V.b10(+m[1],+m[2],+m[3]);
  if((m=/(\d+)\/(\d+) of (\d+)/.exec(s)))return fracOf(+m[1],+m[2],+m[3]);
  if((m=/^\s*(?:what is\s*)?(\d[\d,]*)\s*([+−-])\s*(\d[\d,]*)\s*(?:=\s*(?:\?|_+)|\?)?\s*$/i.exec(s))){const a=+m[1].replace(/,/g,''),b=+m[3].replace(/,/g,''),op=m[2]==='+'?'+':'-';if(a<=20&&b<=20&&(op==='+'?a+b<=20:true))return numLine20(a,b,op);if(a>=10&&b>=10&&a<100000&&(op==='+'||a>b))return colAS(a,b,op).frames[0].svg;return ''}
  if((m=/^\s*_+\s*\+\s*(\d+)\s*=\s*(\d+)/.exec(s))||(m=/^\s*(\d+)\s*\+\s*_+\s*=\s*(\d+)/.exec(s)))return barModel(+m[2],[+m[1],'?']);
  if((m=/^\s*(\d+)\s*=\s*(\d+)\s*\+\s*_+/.exec(s)))return barModel(+m[1],[+m[2],'?']);
  if((m=/^\s*(\d+)\s*−\s*_+\s*=\s*(\d+)/.exec(s)))return barModel(+m[1],['?',+m[2]]);
  if((m=/^\s*(?:what is\s*)?(\d+)\s*×\s*(\d+)\s*(?:=\s*\?)?\s*$/i.exec(s)))return arrayPic(Math.min(+m[1],+m[2]),Math.max(+m[1],+m[2]));
  if((m=/^\s*(\d+)\s*÷\s*(\d+)\s*(?:=\s*\?)?\s*$/.exec(s)))return groupsPic(+m[1],+m[2]);
  if((m=/share (\d+) .*? (?:equally )?(?:into|between) (\d+)/i.exec(s)))return groupsPic(+m[1],+m[2]);
  if((m=/(\d+) (?:bags|boxes|packs|rows|teams|plates|tables) (?:with|of) (\d+)/i.exec(s)))return arrayPic(+m[1],+m[2]);
  if(/\b(?:estimate|round|coordinates?|translated|reflect)/i.test(s))return '';
  if(/\b(?:gives away|gave away|eats|ate|loses|lost|spends|spent|takes away|flew away|poured out|left)\b/i.test(s)){const n=NUM(s);if(n.length===2&&n[0]>n[1])return barModel(n[0],[n[1],'?'])}
  if(/\b(?:more|altogether|in total|both)\b|how many .* (?:are there|now)/i.test(s)&&!/how many more|fewer|less/i.test(s)){const n=NUM(s);if(n.length===2)return barModel('?',[n[0],n[1]])}
  if(/how many more|fewer/i.test(s)){const n=NUM(s);if(n.length===2){const a=Math.max(...n),b=Math.min(...n);return barModel(a,[b,'?'])}}
 }catch(e){}
 return ''}
function vq(q){if(!q||q.v)return q;const v=auto(q);return v?Object.assign({},q,{v}):q}
window.LQVis={auto,vq,barModel,pvChart,model,keywords,theme,colAS,pv,jumps,arrayM,gridM,share,fracBar,clockM,generic};
})();
