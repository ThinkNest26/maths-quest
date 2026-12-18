/* Number Forest in 3D for Maths Quest (three.js).
   This file only DRAWS the forest. The game itself stays in forest-game.js: the same map, the four areas
   (Sunny Meadow, Whispering River, Buzzing Woods, Ancient Hill), the gates, the boxes, the river stepping stones,
   the bees and the boar, and the same controls. If the device can't show 3D, forest-game.js keeps drawing in 2D. */
import * as THREE from './lib3d/three.module.min.js';

export function make(A){
 const {M,T,W,H,MW,MH,FINAL,RVX0,RVY,RVX1,hash}=A;
 let renderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){return null}
 const q=Math.min(window.devicePixelRatio||1,1.5);
 renderer.setPixelRatio(1);renderer.setSize(Math.round(W*q),Math.round(H*q),false);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 const el=renderer.domElement;el.className='fg-3d';el.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;border-radius:14px';
 A.cv.parentNode.insertBefore(el,A.cv);A.cv.style.position='relative';

 const scene=new THREE.Scene();
 const SKY=new THREE.Color(0xA6DDF3),SKYD=new THREE.Color(0x2E4A52),FOGL=new THREE.Color(0xBFE3D2),FOGD=new THREE.Color(0x24403A);
 scene.background=SKY.clone();scene.fog=new THREE.Fog(FOGL.clone(),20,44);
 const cam=new THREE.PerspectiveCamera(38,W/H,.3,200);
 const hemi=new THREE.HemisphereLight(0xEAF6FF,0x5E7A3E,1.35);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xFFF0D2,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70});sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;
 scene.add(sun);scene.add(sun.target);

 /* ---- unexplored places stay dark until the explorer reaches them (soft edges) ---- */
 const seenData=new Uint8Array(MW*MH*4),seenTex=new THREE.DataTexture(seenData,MW,MH,THREE.RGBAFormat);
 seenTex.magFilter=seenTex.minFilter=THREE.LinearFilter;seenTex.wrapS=seenTex.wrapT=THREE.ClampToEdgeWrapping;seenTex.needsUpdate=true;
 const U={seenTex:{value:seenTex},fogC:{value:new THREE.Vector3(.07,.19,.12)}};
 function patch(m){m.onBeforeCompile=sh=>{sh.uniforms.seenTex=U.seenTex;sh.uniforms.fogC=U.fogC;
  sh.vertexShader='varying vec2 vFW;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 fwp=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nfwp=instanceMatrix*fwp;\n#endif\nfwp=modelMatrix*fwp;vFW=fwp.xz;');
  sh.fragmentShader='uniform sampler2D seenTex;uniform vec3 fogC;varying vec2 vFW;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\nfloat sn=texture2D(seenTex,vFW/vec2('+MW+'.0,'+MH+'.0)).r;gl_FragColor.rgb=mix(fogC,gl_FragColor.rgb,.12+.88*sn);')};return m}
 const mat=(c,o={})=>patch(new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92,metalness:0,flatShading:true},o)));
 const C=h=>new THREE.Color(h);
 const rn=(x,y,k=0)=>(hash(x*7+k*131+500,y*13+k*71+500)%1000)/1000;
 const zoneOf=x=>x<15?0:x<30?1:x<45?2:3;
 const lerpC=(a,b,t)=>C(a).lerp(C(b),t).getHex();
 const O=new THREE.Object3D();
 function inst(geo,m,list,shadow=true){if(!list.length)return null;const im=new THREE.InstancedMesh(geo,m,list.length);
  list.forEach((p,i)=>{O.position.set(p.x,p.y||0,p.z);O.rotation.set(p.rx||0,p.ry||0,p.rz||0);O.scale.set(p.sx||p.s||1,p.sy||p.s||1,p.sz||p.s||1);O.updateMatrix();im.setMatrixAt(i,O.matrix);if(p.c!==undefined)im.setColorAt(i,C(p.c))});
  im.castShadow=shadow;im.receiveShadow=true;scene.add(im);return im}
 const mesh=(geo,m,x,y,z,par)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(par||scene).add(o);return o};

 /* ---- labels (numbers on the stepping stones, the lock on the stone gate) ---- */
 function label(text,bg,fg,bd,h=.42){const c=document.createElement('canvas'),x=c.getContext('2d');x.font='700 56px Fredoka,"Trebuchet MS",sans-serif';
  const w=Math.ceil(x.measureText(text).width)+44;c.width=w;c.height=84;x.font='700 56px Fredoka,"Trebuchet MS",sans-serif';
  x.fillStyle=bg;x.strokeStyle=bd;x.lineWidth=6;x.beginPath();x.roundRect?x.roundRect(3,3,w-6,78,36):x.rect(3,3,w-6,78);x.fill();x.stroke();
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,45);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,fog:false,depthWrite:false}));s.scale.set(h*w/84,h,1);s.renderOrder=5;return s}
 const dropLabel=s=>{if(!s)return;s.parent&&s.parent.remove(s);s.material.map.dispose();s.material.dispose()};

 /* ---- ground, water and paths ---- */
 const ZG=[[0x8ED36E,0x86CC67],[0x7CCB6C,0x74C365],[0x5AA45E,0x539C57],[0xA2CC69,0x9AC462]];
 const water=v=>v===2||v===4||v===11||v===12||v===13;
 const G0=[],BED=[];
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const v=M[y][x],z=zoneOf(x),r=rn(x,y);
  if(water(v)){BED.push({x:x+.5,y:-1.05,z:y+.5,c:lerpC(0x6FA894,0x5E9886,r)});continue}
  let c=lerpC(ZG[z][0],ZG[z][1],r),top=0;
  if(v===3){c=lerpC(0xE2C189,0xD6B27A,r);top=-.03}else if(v===8){c=lerpC(0x86603E,0x765234,r);top=-.05}else if(v===6)c=lerpC(0x6E9A52,0x5E8A48,r);
  G0.push({x:x+.5,y:top-.5,z:y+.5,c})}
 const box1=new THREE.BoxGeometry(1,1,1);
 inst(box1,mat(0xffffff),G0,false);inst(box1,mat(0xffffff),BED,false);
 {const fm=mat(0x4F8E4C);[[MW/2,-15,MW+60,30],[MW/2,MH+15,MW+60,30],[-15,MH/2,30,MH],[MW+15,MH/2,30,MH]].forEach(([x,z,w,d])=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),fm);f.rotation.x=-Math.PI/2;f.position.set(x,-.02,z);f.receiveShadow=true;scene.add(f)})}
 const wmat=patch(new THREE.MeshStandardMaterial({color:0x3EA7D6,roughness:.18,metalness:.15,transparent:true,opacity:.84}));
 const wat=new THREE.Mesh(new THREE.PlaneGeometry(MW,MH,1,1),wmat);wat.rotation.x=-Math.PI/2;wat.position.set(MW/2,-.2,MH/2);wat.receiveShadow=true;scene.add(wat);

 /* ---- trees: round trees in the meadow, tall pines in Buzzing Woods, autumn colours on Ancient Hill ---- */
 const TR={trunk:[],can:[],can2:[],pine1:[],pine2:[],pine3:[]};
 const CAN=[[0x5DBB4A,0x4FAE45,0x7CCB52],[0x48A85A,0x5AB84E,0x3E9A50],[0x3E7A44,0x356E3E,0x4A8A4C],[0x8DB64A,0xC9A23A,0xD9822B,0x6FA444]];
 const PIN=[[0x3F8A4E,0x4A9A52],[0x2F7A4A,0x3B8A50],[0x2A5E40,0x2F6B4A,0x24543A],[0x3F7A4A,0x4E8A44]];
 const pineShare=[.2,.4,.8,.4];
 function tree(x,z,zn,k){const r=rn(x*3|0,z*3|0,k),s=.85+rn(x*3|0,z*3|0,k+1)*.45,ry=rn(x*3|0,z*3|0,k+2)*6.3;
  if(r<pineShare[zn]){const c=PIN[zn][Math.floor(rn(x*3|0,z*3|0,k+3)*PIN[zn].length)];TR.trunk.push({x,y:.22*s,z,s,ry});
   TR.pine1.push({x,y:.8*s,z,s,ry,c});TR.pine2.push({x,y:1.3*s,z,s,ry,c:lerpC(c,0xFFFFFF,.06)});TR.pine3.push({x,y:1.75*s,z,s,ry,c:lerpC(c,0xFFFFFF,.12)})}
  else{const c=CAN[zn][Math.floor(rn(x*3|0,z*3|0,k+3)*CAN[zn].length)];TR.trunk.push({x,y:.3*s,z,s,ry});
   TR.can.push({x,y:1.0*s,z,s,sy:s*1.08,ry,c});TR.can2.push({x:x+.18*s,y:1.42*s,z:z-.08*s,s:s*.62,ry:ry+1,c:lerpC(c,0xFFFFFF,.1)})}}
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(M[y][x]===1)tree(x+.5+(rn(x,y,4)-.5)*.3,y+.5+(rn(x,y,5)-.5)*.3,zoneOf(x),0);
 for(let y=-5;y<MH+4;y++)for(let x=-5;x<MW+5;x++){if(x>=0&&y>=0&&x<MW&&y<MH)continue;if(rn(x+9,y+9,6)<.78)tree(x+.5+(rn(x,y,4)-.5)*.5,y+.5+(rn(x,y,5)-.5)*.5,zoneOf(Math.max(0,Math.min(MW-1,x))),1)}
 inst(new THREE.CylinderGeometry(.08,.13,.62,6),mat(0x7A5030),TR.trunk);
 inst(new THREE.IcosahedronGeometry(.5,0),mat(0xffffff),TR.can);inst(new THREE.IcosahedronGeometry(.5,0),mat(0xffffff),TR.can2);
 inst(new THREE.ConeGeometry(.52,.85,7),mat(0xffffff),TR.pine1);inst(new THREE.ConeGeometry(.4,.72,7),mat(0xffffff),TR.pine2);inst(new THREE.ConeGeometry(.26,.56,7),mat(0xffffff),TR.pine3);

 /* ---- rocks, thorns, flowers, grass tufts, bridges, secret stones ---- */
 const RK=[],TH=[],THB=[],FL=[],TU=[],PL=[],PLD=[],RL=[],SS=[];
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const v=M[y][x],cx=x+.5,cz=y+.5;
  if(v===5){RK.push({x:cx,y:.16,z:cz,s:.9+rn(x,y,7)*.35,sy:.7+rn(x,y,8)*.3,ry:rn(x,y,9)*6,c:lerpC(0xA3A9AE,0x8C9298,rn(x,y,10))});RK.push({x:cx+.32,y:.05,z:cz+.25,s:.35,ry:1,c:0x9AA0A6})}
  if(v===6){THB.push({x:cx,y:.14,z:cz,s:1,sy:.7,c:0x456B36});for(let k=0;k<6;k++){const a=k/6*6.28+rn(x,y,k);TH.push({x:cx+Math.cos(a)*.24,y:.28,z:cz+Math.sin(a)*.24,rx:Math.sin(a)*.6,rz:-Math.cos(a)*.6,c:k%2?0x8E3A5E:0x5B2E46})}}
  if(v===7)for(let k=0;k<7;k++)FL.push({x:cx+(rn(x,y,k)-.5)*.8,y:.08,z:cz+(rn(x,y,k+9)-.5)*.8,s:.8+rn(x,y,k+3)*.5,c:[0xFF7FA8,0xFFD84A,0xFFFFFF,0xB98CFF,0xFF9A4A][Math.floor(rn(x,y,k+5)*5)]});
  if(v===0&&rn(x,y,11)<.3)for(let k=0;k<3;k++)TU.push({x:cx+(rn(x,y,k+12)-.5)*.8,y:.08,z:cz+(rn(x,y,k+15)-.5)*.8,s:.8+rn(x,y,k+18)*.6,ry:rn(x,y,k)*6,c:lerpC(ZG[zoneOf(x)][1],0x2E6A2E,.35)});
  if(v===4&&!(x===RVX1&&y===RVY)){PL.push({x:cx,y:-.02,z:cz,c:lerpC(0xC4945A,0xB4844C,rn(x,y,3))});for(let k=-1;k<=1;k++)PLD.push({x:cx+k*.33,y:-.02,z:cz});
   RL.push({x:cx,y:.34,z:y+.06});RL.push({x:cx,y:.34,z:y+.94})}
  if(v===11)SS.push({x:cx,y:-.12,z:cz,c:0xB7AE9C})}
 inst(new THREE.DodecahedronGeometry(.36,0),mat(0xffffff),RK);
 inst(new THREE.IcosahedronGeometry(.3,0),mat(0xffffff),THB);inst(new THREE.ConeGeometry(.05,.42,4),mat(0xffffff),TH);
 inst(new THREE.IcosahedronGeometry(.07,0),mat(0xffffff,{emissive:0x221100}),FL,false);
 inst(new THREE.ConeGeometry(.05,.26,3),mat(0xffffff),TU,false);
 inst(new THREE.BoxGeometry(1,.1,1.08),mat(0xffffff),PL);inst(new THREE.BoxGeometry(.03,.115,1.08),mat(0x7A4A22),PLD,false);inst(new THREE.BoxGeometry(1,.07,.07),mat(0x8A5A2B),RL);
 inst(new THREE.CylinderGeometry(.34,.42,.34,9),mat(0xffffff),SS);

 /* ---- Whispering River: the number line of stepping stones and the drawbridge ---- */
 const stoneM=[],stoneLab=[],stoneKey=[];const stG=new THREE.CylinderGeometry(.34,.42,.5,10);
 for(let i=0;i<=10;i++){const m=mesh(stG,mat(0xA9B0B4),RVX0+i+.5,-.2,RVY+.5);stoneM.push(m);stoneLab.push(null);stoneKey.push('')}
 const lineM=mat(0xFFFFFF,{emissive:0x666666});mesh(new THREE.BoxGeometry(10,.03,.06),lineM,RVX0+5.5,-.17,RVY+.95).castShadow=false;
 for(let i=0;i<=10;i++)mesh(new THREE.BoxGeometry(.05,.03,.26),lineM,RVX0+i+.5,-.17,RVY+.95).castShadow=false;
 const okRing=new THREE.Mesh(new THREE.RingGeometry(.42,.62,24),new THREE.MeshBasicMaterial({color:0xFFD64A,transparent:true,opacity:.6,depthWrite:false}));okRing.rotation.x=-Math.PI/2;okRing.visible=false;scene.add(okRing);
 const db=new THREE.Group();db.position.set(RVX1,0,RVY+.5);scene.add(db);
 const postM=mat(0x8A5A2B);mesh(new THREE.BoxGeometry(.14,1.5,.14),postM,.08,.45,-.46,db);mesh(new THREE.BoxGeometry(.14,1.5,.14),postM,.08,.45,.46,db);
 const deck=new THREE.Group();db.add(deck);
 {const dm=mat(0xB98B4A);for(let k=0;k<4;k++)mesh(new THREE.BoxGeometry(.24,.1,1.0),dm,.15+k*.25,-.02,0,deck);mesh(new THREE.BoxGeometry(1,.07,.07),postM,.5,.34,-.47,deck);mesh(new THREE.BoxGeometry(1,.07,.07),postM,.5,.34,.47,deck)}
 const qSign=label('?','#FFF4D6','#8A5A2B','#8A5A2B',.5);qSign.position.set(RVX1+.5,1.5,RVY+.5);scene.add(qSign);
 let dbA=0,dbT=-1; // 0 = raised, 1 = down

 /* ---- gates ---- */
 const gates=A.G.gates.map(g=>{const grp=new THREE.Group();grp.position.set(g.x+.5,0,g.y+.5);scene.add(grp);
  const wm=mat(0x8A5A2B),dk=mat(0x6B4423),gold=mat(0xFFBC04,{metalness:.4,roughness:.4,emissive:0x332200});
  mesh(new THREE.BoxGeometry(.3,2,.3),wm,0,1,-.62,grp);mesh(new THREE.BoxGeometry(.3,2,.3),wm,0,1,.62,grp);mesh(new THREE.BoxGeometry(.4,.26,1.6),dk,0,2.05,0,grp);
  const pan=new THREE.Group();grp.add(pan);for(let k=-2;k<=2;k++)mesh(new THREE.BoxGeometry(.1,1.45,.12),wm,0,.78,k*.21,pan);
  mesh(new THREE.BoxGeometry(.12,.12,1.0),dk,0,.4,0,pan);mesh(new THREE.BoxGeometry(.12,.12,1.0),dk,0,1.2,0,pan);mesh(new THREE.BoxGeometry(.2,.22,.2),gold,0,.8,0,pan);
  return {grp,pan}});

 /* ---- boxes: golden chests and surprise gift boxes ---- */
 const boxes=A.G.boxes.map(b=>{const gold=b.k==='q',grp=new THREE.Group();grp.position.set(b.x+.5,0,b.y+.5);scene.add(grp);
  const body=gold?mat(0x9A5B2A):mat(0x8B5CF6),band=gold?mat(0xFFBC04,{metalness:.5,roughness:.35,emissive:0x2A1A00}):mat(0xFF7FB0);
  mesh(new THREE.BoxGeometry(.72,.42,.52),body,0,.21,0,grp);mesh(new THREE.BoxGeometry(.1,.44,.54),band,-.2,.21,0,grp);mesh(new THREE.BoxGeometry(.1,.44,.54),band,.2,.21,0,grp);
  const lid=new THREE.Group();lid.position.set(0,.42,-.26);grp.add(lid);
  mesh(gold?new THREE.CylinderGeometry(.26,.26,.72,10,1,false,0,Math.PI):new THREE.BoxGeometry(.78,.14,.58),body,0,gold?0:.07,.26,lid);
  if(gold)lid.children[0].rotation.z=Math.PI/2;else mesh(new THREE.BoxGeometry(.12,.16,.6),band,0,.07,.26,lid);
  if(gold)mesh(new THREE.BoxGeometry(.12,.12,.06),band,0,.02,.52,lid);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.55,.75,28),new THREE.MeshBasicMaterial({color:gold?0xFFD650:0xC4A8FF,transparent:true,opacity:.65,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(b.x+.5,.03,b.y+.5);scene.add(ring);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.08,.55,2.6,14,1,true),new THREE.MeshBasicMaterial({color:0xFFE680,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));beam.position.set(b.x+.5,1.5,b.y+.5);scene.add(beam);
  return {grp,lid,ring,beam}});

 /* ---- the Ancient Stone Gate ---- */
 const fin=new THREE.Group();fin.position.set(FINAL.x+.5,0,FINAL.y-2+.5);scene.add(fin);
 {const st=mat(0x9C968A),moss=mat(0x6E9A4A),dk=mat(0x7E786C);
  mesh(new THREE.BoxGeometry(.7,2.9,.7),st,-1.15,1.45,0,fin);mesh(new THREE.BoxGeometry(.7,2.9,.7),st,1.15,1.45,0,fin);mesh(new THREE.BoxGeometry(3.3,.6,.8),dk,0,3.1,0,fin);
  mesh(new THREE.BoxGeometry(.9,.3,.9),dk,-1.15,.15,0,fin);mesh(new THREE.BoxGeometry(.9,.3,.9),dk,1.15,.15,0,fin);
  mesh(new THREE.BoxGeometry(.5,.14,.74),moss,-1.2,2.95,0,fin);mesh(new THREE.BoxGeometry(.9,.12,.84),moss,.5,3.43,0,fin);
  mesh(new THREE.BoxGeometry(.4,.4,.1),mat(0xFFBC04,{metalness:.5,roughness:.3,emissive:0x332200}),0,3.1,.42,fin)}
 const portal=new THREE.Mesh(new THREE.PlaneGeometry(1.62,2.6),new THREE.MeshBasicMaterial({color:0x7FE6FF,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));portal.position.set(0,1.32,0);fin.add(portal);
 let lockLab=null,lockKey='';

 /* ---- the explorer ---- */
 const hero=new THREE.Group();scene.add(hero);const hb=new THREE.Group();hero.add(hb);
 const skin=mat(0xF2C49A),shirt=mat(0x0597E4),shorts=mat(0xC9A46A),boot=mat(0x6B4423),hat=mat(0xD9A050),hatB=mat(0x7A4A20),pack=mat(0xFF910C);
 const legL=new THREE.Group(),legR=new THREE.Group();legL.position.set(-.09,.34,0);legR.position.set(.09,.34,0);hb.add(legL,legR);
 [legL,legR].forEach(l=>{mesh(new THREE.BoxGeometry(.13,.2,.15),shorts,0,-.08,0,l);mesh(new THREE.BoxGeometry(.11,.16,.13),skin,0,-.24,0,l);mesh(new THREE.BoxGeometry(.13,.08,.19),boot,0,-.32,.03,l)});
 mesh(new THREE.BoxGeometry(.38,.36,.26),shirt,0,.52,0,hb);
 const armL=new THREE.Group(),armR=new THREE.Group();armL.position.set(-.25,.66,0);armR.position.set(.25,.66,0);hb.add(armL,armR);
 [armL,armR].forEach(a=>{mesh(new THREE.BoxGeometry(.1,.16,.12),shirt,0,-.06,0,a);mesh(new THREE.BoxGeometry(.09,.16,.1),skin,0,-.2,0,a)});
 mesh(new THREE.BoxGeometry(.28,.32,.14),pack,0,.54,-.2,hb);
 const head=mesh(new THREE.SphereGeometry(.21,14,10),skin,0,.9,0,hb);head.material=patch(new THREE.MeshStandardMaterial({color:0xF2C49A,roughness:.8}));
 const eye=mat(0x1B2445);mesh(new THREE.SphereGeometry(.03,8,6),eye,-.075,.93,.19,hb);mesh(new THREE.SphereGeometry(.03,8,6),eye,.075,.93,.19,hb);
 mesh(new THREE.CylinderGeometry(.33,.33,.04,16),hat,0,1.04,0,hb);mesh(new THREE.CylinderGeometry(.17,.2,.2,14),hat,0,1.14,0,hb);mesh(new THREE.CylinderGeometry(.205,.205,.06,14),hatB,0,1.07,0,hb);
 hero.scale.setScalar(1.25);
 const hShadow=new THREE.Mesh(new THREE.CircleGeometry(.32,20),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));hShadow.rotation.x=-Math.PI/2;scene.add(hShadow);

 /* ---- bees and the wild boar ---- */
 const crit=A.G.critters.map(c=>{const g=new THREE.Group();scene.add(g);
  if(c.k==='boar'){const br=mat(0x6B4A32),dk=mat(0x4A3222);mesh(new THREE.BoxGeometry(.62,.36,.38),br,0,.42,0,g);mesh(new THREE.BoxGeometry(.28,.28,.3),br,.4,.46,0,g);
   mesh(new THREE.BoxGeometry(.1,.12,.16),mat(0xE89A8A),.58,.4,0,g);mesh(new THREE.BoxGeometry(.5,.08,.12),dk,-.02,.64,0,g);
   [[-.2,-.12],[-.2,.12],[.2,-.12],[.2,.12]].forEach(([x,z])=>mesh(new THREE.BoxGeometry(.1,.26,.1),dk,x,.13,z,g));
   [-.1,.1].forEach(z=>{const t=mesh(new THREE.ConeGeometry(.03,.14,4),mat(0xFFFFF0),.56,.38,z,g);t.rotation.z=-1.2});
   mesh(new THREE.SphereGeometry(.03,6,4),mat(0x111111),.5,.55,-.1,g);mesh(new THREE.SphereGeometry(.03,6,4),mat(0x111111),.5,.55,.1,g)}
  else{const bd=mesh(new THREE.SphereGeometry(.15,12,8),mat(0xFFC21A,{flatShading:false}),0,0,0,g);bd.scale.set(1.35,1,1);
   [-.06,.08].forEach(x=>{const s=mesh(new THREE.CylinderGeometry(.152,.152,.04,12),mat(0x1B1B1B),x,0,0,g);s.rotation.z=Math.PI/2});
   const wm=new THREE.MeshBasicMaterial({color:0xFFFFFF,transparent:true,opacity:.75,side:THREE.DoubleSide});
   const w1=new THREE.Mesh(new THREE.CircleGeometry(.12,10),wm),w2=w1.clone();w1.position.set(0,.14,.08);w2.position.set(0,.14,-.08);g.add(w1,w2);g.userData.w=[w1,w2]}
  return {g,px:c.x,py:c.y}});

 /* ---- secret gems and the pet ---- */
 const gemM=mat(0x38BDF8,{emissive:0x0E6FA8,emissiveIntensity:.7,roughness:.25,metalness:.2});
 const gems=A.G.picks.map(p=>mesh(new THREE.OctahedronGeometry(.2,0),gemM,p.x/T,.55,p.y/T));
 let pet=null,petK='';

 /* ---- camera ---- */
 const camT=new THREE.Vector3(A.G.px/T,0,A.G.py/T),OFF=new THREE.Vector3(0,10.5,8.6);
 cam.position.copy(camT).add(OFF);cam.lookAt(camT);
 let heroRy=0,seenN=-1;
 const dirRy={d:0,u:Math.PI,r:Math.PI/2,l:-Math.PI/2};

 function updSeen(G,all){let ch=false;const cx=Math.floor(G.px/T),cy=Math.floor(G.py/T);
  const y0=all?0:Math.max(0,cy-6),y1=all?MH-1:Math.min(MH-1,cy+6),x0=all?0:Math.max(0,cx-7),x1=all?MW-1:Math.min(MW-1,cx+7);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const v=G.seen[y][x]?255:0,i=(y*MW+x)*4;if(seenData[i]!==v){seenData[i]=v;ch=true}}
  if(ch)seenTex.needsUpdate=true}

 function render(){const G=A.G,t=G.t;
  updSeen(G,seenN<0||t%120===0);seenN++;
  const seen=(px,py)=>{const x=Math.floor(px/T),y=Math.floor(py/T);return x>=0&&y>=0&&x<MW&&y<MH&&G.seen[y][x]};
  // mood: Buzzing Woods is darker and misty
  const md=G.mood||0;hemi.intensity=1.35-.6*md;sun.intensity=2.5-1.4*md;scene.background.copy(SKY).lerp(SKYD,md*.7);scene.fog.color.copy(FOGL).lerp(FOGD,md*.8);
  // explorer
  const jz=G.jump?Math.sin(Math.PI*G.jump.t/G.jump.n)*42:0,hx=G.px/T,hz=G.py/T+.12;
  const want=dirRy[G.dir]||0;let d=want-heroRy;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;heroRy+=d*.25;
  hero.rotation.y=heroRy;const sw=G.walk?Math.sin(G.walk/4):0,bob=G.walk&&!jz?Math.abs(Math.sin(G.walk/4))*.06:0;
  hero.position.set(hx,jz/T*1.15+bob,hz);legL.rotation.x=sw*.7;legR.rotation.x=-sw*.7;armL.rotation.x=-sw*.6;armR.rotation.x=sw*.6;
  if(jz){legL.rotation.x=legR.rotation.x=-.5;armL.rotation.z=-.9;armR.rotation.z=.9}else{armL.rotation.z=armR.rotation.z=0}
  const qz=G.squash>0?G.squash/10:0;hb.scale.set(1+.2*qz,1-.18*qz,1+.2*qz);
  hero.visible=!(G.inv>0&&G.t%8<4);hShadow.position.set(hx,.02,hz);hShadow.scale.setScalar(1-jz/120);
  // camera follows
  const tx=Math.max(7,Math.min(MW-7,hx)),tz=Math.max(3,Math.min(MH-4,hz));camT.x+=(tx-camT.x)*.1;camT.z+=(tz-camT.z)*.1;
  cam.position.copy(camT).add(OFF);if(G.shake>0){const k=G.shake/16*.18;cam.position.x+=(Math.random()*2-1)*k;cam.position.y+=(Math.random()*2-1)*k}
  cam.lookAt(camT.x,0,camT.z-.6);
  sun.position.set(camT.x-9,20,camT.z+7);sun.target.position.set(camT.x,0,camT.z-2);
  // water shimmer
  wmat.color.setHSL(.56,.72,.44+Math.sin(t/40)*.015);
  // stepping stones
  const r=A.RV();for(let i=0;i<=10;i++){const m=stoneM[i],w=r.wob[i]||0,ok=r.ok&&i===r.ti;
   m.position.x=RVX0+i+.5+(w?Math.sin(w*1.3)*.06:0);m.position.y=-.2-(w?Math.abs(Math.sin(w*.7))*.08:0);m.material.color.setHex(ok?0x8FD3A0:0xA9B0B4);
   const k=r.show[i]?(ok?'ok':'n')+A.RVLAB(A.rvVal(i)):'';
   if(k!==stoneKey[i]){dropLabel(stoneLab[i]);stoneLab[i]=null;stoneKey[i]=k;if(k){const s=ok?label(A.RVLAB(A.rvVal(i)),'#1E9E5A','#FFFFFF','#17703D'):label(A.RVLAB(A.rvVal(i)),'rgba(255,255,255,.96)','#1B2445','#1B2445');s.position.set(RVX0+i+.5,.62,RVY+.5);scene.add(s);stoneLab[i]=s}}
   if(stoneLab[i])stoneLab[i].visible=G.seen[RVY][RVX0+i]}
  okRing.visible=r.ok;if(r.ok){okRing.position.set(RVX0+r.ti+.5,.07,RVY+.5);okRing.material.opacity=.45+Math.sin(t/8)*.15}
  const down=M[RVY][RVX1]===4;if(down&&dbT<0)dbT=r.ok&&seenN>1?t:t-99;if(!down)dbT=-1;dbA=down?Math.min(1,(t-dbT)/45):0;dbA=dbA*dbA*(3-2*dbA);deck.rotation.z=(1-dbA)*Math.PI/2*.98;qSign.visible=!down&&G.seen[RVY][RVX1];
  // gates
  G.gates.forEach((g,i)=>{const o=gates[i];if(!g.open){o.pan.position.y=0;o.pan.visible=true}else{o.pan.position.y=Math.max(0,g.anim-15)/45*1.9;o.pan.visible=g.anim<60}});
  // boxes
  G.boxes.forEach((b,i)=>{const o=boxes[i];o.grp.position.y=b.open?0:Math.sin(t/12+b.x)*.04;o.lid.rotation.x=b.open?-Math.min(1,b.anim/10)*1.9:0;
   const pop=b.open&&b.anim<12?1+(12-b.anim)/30:1;o.grp.scale.setScalar(pop);
   o.ring.visible=!b.open&&seen(b.x*T+32,b.y*T+32);o.ring.scale.setScalar(1+Math.sin(t/10)*.06);
   o.beam.material.opacity=b.open&&b.anim<40?.55*(1-b.anim/40):0;o.beam.visible=o.beam.material.opacity>0});
  // stone gate
  const ready=G.keys>=3;portal.material.opacity=G.final.open?.6:ready?.25+Math.sin(t/10)*.1:0;portal.visible=portal.material.opacity>0;
  const lk=!ready&&!G.final.open?'🔒 '+G.keys+'/3 keys':'';
  if(lk!==lockKey){dropLabel(lockLab);lockLab=null;lockKey=lk;if(lk){lockLab=label(lk,'rgba(27,36,69,.85)','#FFFFFF','#FFBC04',.5);lockLab.position.set(FINAL.x+.5,4,FINAL.y-2+.5);scene.add(lockLab)}}
  if(lockLab)lockLab.visible=G.seen[FINAL.y-2][FINAL.x];
  // critters
  G.critters.forEach((c,i)=>{const o=crit[i];if(!o)return;const dx=c.x-o.px,dy=c.y-o.py;o.px=c.x;o.py=c.y;
   if(Math.abs(dx)+Math.abs(dy)>.01)o.g.rotation.y=Math.atan2(-dy,dx);
   if(c.k==='boar')o.g.position.set(c.x/T,Math.abs(Math.sin(t/4))*.06,c.y/T+.2);
   else{o.g.position.set(c.x/T,.85+Math.sin(t/6)*.08,c.y/T+.2);const f=Math.sin(t*1.6)*.9;o.g.userData.w[0].rotation.x=-Math.PI/2+f;o.g.userData.w[1].rotation.x=-Math.PI/2-f}
   o.g.visible=seen(c.x,c.y)});
  // gems
  G.picks.forEach((p,i)=>{const m=gems[i];m.visible=!p.got&&seen(p.x,p.y);m.rotation.y=t/30;m.position.y=.55+Math.sin(t/14)*.07});
  // pet
  if(A.PETK&&A.PETK!==petK){dropLabel(pet);petK=A.PETK;pet=label(petK,'rgba(0,0,0,0)','#000','rgba(0,0,0,0)',.7);pet.material.depthWrite=true;scene.add(pet)}
  if(pet){const P=G.pet,b=P.mv?Math.abs(Math.sin(t/4))*.1:0;pet.position.set(P.x/T,.38+b+P.z/T,P.y/T)}
  renderer.render(scene,cam)}

 const V=new THREE.Vector3();
 function proj(px,py,h){V.set(px/T,(h||0)/T*1.15,py/T).project(cam);return [(V.x+1)/2*W,(1-V.y)/2*H]}
 function dispose(){try{renderer.dispose();renderer.forceContextLoss()}catch(e){}el.remove()}
 return {render,proj,dispose,cam,scene}}
