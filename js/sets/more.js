const PI=Math.PI,amber={glow:.5,glowColor:'#ff9226'};
// Parts that look alike share one material, whatever their size or tilt, so each set is drawn in far fewer goes.
// Parts too small, too low or too high to throw a shadow anyone can see throw none.
function tidy(k,low=-1e3){const T=k.T,root=k.group(0,0,0,()=>{}).parent,looks=new Map(),big=new Set(),b=new T.Box3(),v=new T.Vector3(),all=[];root.updateMatrixWorld(true);
 root.traverse(e=>{if(!e.isMesh)return;const m=e.material;all.push(e);
  if(!m.map&&!m.transparent&&!m.userData.own){const q=[m.color.getHex(),m.roughness,m.metalness,m.flatShading,m.emissive.getHex(),m.emissiveIntensity,m.side,m.customProgramCacheKey()].join();if(!looks.has(q))looks.set(q,m);e.material=looks.get(q)}
  b.setFromObject(e).getSize(v);if(b.max.y>low&&Math.max(v.x,v.y,v.z)>.3)big.add(e.material)});
 for(const e of all)if(!big.has(e.material))e.castShadow=false}

export default {
/* The whole courtyard, as seen by a man who can't leave his chair. */
'rear-window':{sky:['#27386e','#f59a68'],horizon:.62,fog:['#a8697a',44,130],hemi:['#c3b4dc','#5a4650',.62],key:['#ff9c62',1.25,[-15,11,14]],rim:['#8fa8f0',.5,[12,9,8]],span:17,env:.2,
 build(k){const T=k.T,br='#a4553f',tr='#e0d2ba',iron='#23272b';
  // a wall with real holes in it, and furnished rooms behind them
  const wall=(x,z,w,h,c,holes,o={})=>k.group(x,0,z,()=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath();
    for(const[a,b,p,q]of holes){const g=new T.Path();g.moveTo(a-p/2,b);g.lineTo(a-p/2,b+q);g.lineTo(a+p/2,b+q);g.lineTo(a+p/2,b);g.closePath();s.holes.push(g)}
    k.slab(s,.3,c,0,0,-.3,{tex:o.tex===undefined?'brick':o.tex});
    for(const[a,b,p,q,m]of holes){k.box(p+.34,.14,.26,tr,a,b-.14,.04);k.box(p+.3,.2,.14,tr,a,b+q,.03);for(const e of[-1,1])k.box(.09,q,.2,tr,a+e*(p/2-.03),b,-.06,{r:0});if(m)for(let i=1;i<m;i++)k.box(.06,q,.06,tr,a-p/2+i*p/m,b,-.05,{r:0});if(m)k.box(p,.06,.06,tr,a,b+q*.5,-.05,{r:0})}
    k.box(w+.3,.4,.6,tr,0,h,-.12);k.box(w,.3,o.d||4.6,'#6a5a56',0,h-.1,-.1-(o.d||4.6)/2);for(const e of[-1,1])k.box(.25,h,(o.d||4.6),c,e*(w/2-.125),0,-.3-(o.d||4.6)/2,{r:0,tex:'brick'});o.more?.()});
  const room=(x,y,z,w,h,c,fl,f,on=1,d=2.8)=>k.group(x,y,z-.3,()=>{const g=on?{glow:.42,glowColor:c}:{};k.box(w,h,.1,c,0,0,-d,{r:0,cast:false,...g});for(const e of[-1,1])k.box(.1,h,d,c,e*w/2,0,-d/2,{r:0,cast:false,...g});k.box(w,.08,d,fl,0,0,-d/2,{r:0,tex:'wood'});k.box(w,.1,d,'#efe4cc',0,h-.1,-d/2,{r:0,...g});f?.(-d)}).traverse(e=>{e.castShadow=false});
  k.box(60,.2,40,'#8f7f70',0,-.2,-4,{r:0,tex:'stone'});

  // the middle house: a lonely supper, the salesman, and a bed on the fire escape
  const Z=-5.5;wall(0,Z,9.6,12.4,br,[[-3.1,1.3,2.0,2.1,2],[.1,1.3,2.5,2.1,3],[-3.1,4.9,1.9,2.1,2],[0,4.9,1.5,2.1],[3,4.9,2.1,2.1,2],[-3.1,8.6,1.5,2,2],[0,8.35,1.7,2.3],[3.1,8.6,1.5,2,2]],{more(){k.box(1.2,2.5,.12,'#3f6a5a',3.2,.5,.02);k.box(1.5,.2,.3,tr,3.2,3.05,.08);k.box(1.8,.5,.9,'#9a8a78',3.2,0,.45);
    for(const[a,b]of[[-3,1.5],[2.2,1.1],[3.6,1.9]]){k.box(.9,b,.9,br,a,12.4,-2.4,{tex:'brick'});k.cyl(.17,.2,.5,'#c27a54',a,12.4+b,-2.4)}}});
  room(-1.4,.9,Z,6.6,2.8,'#7fa58c','#7a4a2c',()=>{ // two glasses, one guest
   k.cyl(.62,.62,.06,'#fff6e6',1.4,.8,-.95);k.cyl(.05,.05,.8,'#4a2f22',1.4,0,-.95);k.lathe([[.6,.04],[.68,-.3],[.6,-.32]],'#fff6e6',1.4,.8,-.95);for(const q of[-.3,.3]){k.cyl(.02,.02,.26,'#fff',1.4+q*.5,.86,-.95);k.ball(.03,'#ffd27a',1.4+q*.5,1.16,-.95,{glow:3,n:8});k.cyl(.05,.02,.14,'#dff0f2',1.4+q*1.3,.9,-.8,{alpha:.6})}
   k.fig(2.15,-1.0,{y:.45,sit:1,h:1.64,ry:-PI/2,top:'#3f8f6a',dress:1,flare:.12,hair:'#7a2f24',bob:1,a1:[.9,.1,1.0],a2:[1.2,.1,1.3]});k.box(.45,.45,.45,'#6b4530',2.2,0,-1);k.box(.45,.45,.45,'#6b4530',.62,0,-1);k.box(.45,.9,.07,'#6b4530',.42,.4,-1,{ry:PI/2});
   k.box(1.6,.7,.7,'#c98a7a',-1.7,.1,-2.2,{r:.1});k.box(1.6,.6,.2,'#c98a7a',-1.7,.6,-2.5,{r:.1});k.cyl(.17,.25,.3,'#ffe2a0',-2.7,1.5,-2.2,{glow:1.3});k.cyl(.02,.02,1.5,'#4a2f22',-2.7,0,-2.2);k.box(.7,.9,.04,'#e8c27a',0,1.2,-2.73)},1.1);
  room(-3.1,4.5,Z,2.7,3,'#d8b98a','#6b4530',()=>{k.box(1.1,.5,.6,'#7a4a2c',.35,.45,-1.3,{r:.03});k.box(1.14,.05,.64,'#4a2f22',.35,.7,-1.3);for(const q of[-.3,.3])k.box(.09,.52,.64,'#c9a24a',.35+q,.44,-1.3,{metal:.6});k.box(1.3,.45,.8,'#e6dccb',.35,0,-1.3);
   k.fig(-.35,-1.25,{h:1.86,ry:.75,top:'#f4f1e6',leg:'#5a5048',hair:'#d8cdbb',a1:[.9,.1,.9],a2:[.8,.1,1.1],shirt:'#f4f1e6',tie:'#7a2f24',look:.2});k.cyl(.16,.28,.24,'#ffe2a0',0,2.4,-1.5,{glow:1.3})},1.3);
  room(0,4.5,Z,3,3,'#1d2230','#1b1714',()=>{},0);
  room(3,4.5,Z,2.8,3,'#a8b4a8','#6b4530',()=>{k.box(1.9,.5,1.2,'#e6dccb',.1,.15,-1.7,{r:.08});k.box(2,1.0,.1,'#4a2f22',.1,.2,-2.4);k.box(.7,.18,.4,'#fff',-.3,.64,-2.05,{r:.07});k.box(1.9,.2,.7,'#c2623f',.1,.55,-1.4,{r:.06});k.cyl(.14,.22,.24,'#ffe2a0',1.1,1.3,-2.2,{glow:1.3});k.box(.4,.9,.4,'#4a2f22',1.1,.2,-2.2)},.9);
  const cg=k.group(.12,6.05,Z-.95,()=>{k.ball(.06,'#ff5a14',0,0,0,{glow:2.6,n:10});k.cyl(.022,.026,.2,'#6b4530',0,0,-.12,{rx:PI/2})},{live:1});k.fig(.02,Z-1.35,{y:4.55,h:1.86,top:'#2a2f3c',leg:'#20242e',skin:'#4a4048',hair:'#2a2f3c',a1:[1.0,-.1,1.6]});k.anim(t=>cg.scale.setScalar(.75+.35*Math.max(0,Math.sin(t*1.1))));
  room(-3.1,8.1,Z,2.7,3,'#c9b7d8','#6b4530',()=>{k.box(1,1.1,.5,'#8a6030',0,0,-2.2);k.cyl(.15,.24,.25,'#ffe2a0',0,1.4,-2.2,{glow:1.3})},.5);room(0,8.1,Z,3,3,'#e0c28a','#6b4530',()=>{k.box(1,1.6,.1,'#7a9ac0',.2,.9,-2.7)},.8);room(3.1,8.1,Z,2.7,3,'#2b3140','#1b1714',()=>{},0);
  // fire escape, mattress, two sleepers, and the basket that lowers the dog
  k.group(0,0,Z,()=>{for(const y of[8.05,4.45]){k.box(4.3,.08,1.5,iron,0,y,.85);for(let i=0;i<=11;i++)k.box(.03,.9,.03,iron,-2.15+i*4.3/11,y,1.58,{r:0});for(const q of[-1,1])for(const u of[.45,.9]){k.box(.04,.04,1.5,iron,q*2.15,y+u,.85)}k.box(4.3,.05,.05,iron,0,y+.92,1.58);k.box(4.3,.04,.04,iron,0,y+.46,1.58);for(const q of[-1.9,1.9])k.box(.06,1.5,.06,iron,q,y-1.02,.62,{rx:.85})}
   k.box(1.7,.22,1.2,'#e6dccb',-.75,8.13,.85,{r:.08});for(let i=0;i<5;i++)k.box(.06,.225,1.21,'#7a9ac0',-1.4+i*.33,8.131,.85,{r:.02});for(const q of[-.28,.28]){k.box(.36,.12,.34,'#fff',-1.38,8.34,.85+q,{r:.05});k.ball(.13,q<0?'#e8b894':'#f0c7a3',-1.28,8.5,.85+q,{s:[1.05,.9,.95]});k.ball(.14,q<0?'#3a2618':'#7a4a2c',-1.33,8.52,.85+q,{s:[.9,.95,1]});k.ball(.22,q<0?'#7a9ac0':'#f2c9b8',-.72,8.42,.85+q,{s:[2.5,.7,.9]})}
   for(const e of[.3,.62])k.box(.05,4.1,.05,iron,1.35,8.1-3.7,e+.3,{rz:.42});for(let i=0;i<11;i++)k.box(.05,.04,.34,iron,1.35+(5-i)*.155,4.7+i*.33,.76,{r:0});
   const dog=k.group(2.55,6.2,1.5,()=>{k.cyl(.3,.24,.3,'#c9a24a',0,0,0,{n:14});k.ring(.3,.025,'#8a6030',0,.3,0,{rx:PI/2});k.ball(.16,'#f4efe4',0,.38,0,{s:[1.1,1,1]});k.ball(.12,'#f4efe4',.12,.52,.06);k.ball(.025,'#17181c',.22,.53,.1,{n:7});for(const q of[-1,1])k.ball(.05,'#8a6a4a',.08,.57,.06+q*.09,{s:[.6,1.3,.6],n:8});for(const q of[-.28,.28])k.cyl(.008,.008,2.6,'#e6dccb',q*.5,.5,0,{n:4,rz:q*-.05})},{live:1});k.anim(t=>dog.position.y=6.0+Math.sin(t*.5)*.5)});

  // the dancer, in her open pink room on the left
  const L=-8.6,LZ=-3.4;wall(L,LZ,6.2,8.6,'#c9856a',[[-.5,4.5,3.7,2.6],[2.25,4.9,.9,1.8,2],[-1.6,1.2,1.5,1.9,2],[1.2,1.2,1.5,1.9,2]],{d:4,more(){k.box(4.3,.12,1.0,tr,-.5,4.3,.5);for(let i=0;i<=14;i++)k.box(.035,.7,.035,iron,-2.6+i*.3,4.4,.98,{r:0});k.box(4.3,.05,.05,iron,-.5,5.1,.98);for(const q of[-2.3,1.2]){k.cyl(.14,.1,.25,'#c2623f',q,4.42,.75);k.ball(.2,'#5f8f4a',q,4.8,.75,{n:8,flat:1});k.ball(.07,'#e8453a',q+.1,4.95,.85,{n:7})}}});
  room(L-.4,4.1,LZ,4.6,3.1,'#f0b0a0','#8a6030',()=>{k.fig(.1,-.9,{h:1.68,ry:.25,top:'#f7a8b4',leg:'#f0c7a3',dress:'#f7a8b4',flare:.26,vest:0,bare:1,hair:'#e0b862',bun:1,shoe:'#f7a8b4',a1:[2.7,.35,.5],a2:[1.3,.9,.3],l1:[0,.04],l2:[-.85,.3],knee:[0,.7]});k.box(.9,1.9,.08,'#dff0f2',-1.3,.4,-2.7,{rough:.05});k.box(1.02,2.02,.06,'#fff6e6',-1.3,.34,-2.73);k.box(1.3,.45,.9,'#fff6e6',1.4,0,-2.1,{r:.1});k.cyl(.2,.3,.3,'#ffe2a0',1.8,1.5,-2.3,{glow:1.3});k.cyl(.02,.02,1.5,'#c9a24a',1.8,0,-2.3)},1.5);
  room(L-1.5,.9,LZ,2.8,2.6,'#8a9ab8','#6b4530',()=>{},.2);room(L+1.3,.9,LZ,2.6,2.6,'#e8c88a','#6b4530',()=>{k.box(1.2,.8,.5,'#7a4a2c',0,0,-2)},.9);

  // the songwriter's studio, all glass, with the piano by the window
  const S=8.6,SZ=-3.2;wall(S,SZ,6.4,10.6,'#b8876a',[[-.2,5.5,5.0,3.3],[-1.7,1.2,1.5,2,2],[1.3,1.2,1.5,2,2]],{d:4.6,more(){for(let i=1;i<5;i++)if(i!=2&&i!=3)k.box(.06,3.3,.08,tr,-2.7+i,5.5,-.1,{r:0});k.box(5,.06,.08,tr,-.2,8.0,-.1,{r:0});k.box(1.2,1.6,1.2,'#b8876a',2,10.6,-3,{tex:'brick'})}});
  room(S-.2,5.1,SZ,5.6,4.2,'#f0cf8e','#7a4a2c',()=>{
   // the grand
   k.group(-1.05,0,-1.35,()=>{const s=new T.Shape();s.moveTo(-.75,-.7);s.lineTo(-.75,.7);s.lineTo(.1,.7);s.bezierCurveTo(1.0,.7,.6,.05,1.25,-.1);s.bezierCurveTo(1.6,-.3,1.4,-.7,1.1,-.7);s.closePath();k.slab(s,.3,'#17181c',0,1.0,0,{rx:PI/2,rough:.18,bevel:.02});k.slab(s,.03,'#17181c',0,1.05,-.66,{rx:-.42+PI,rough:.18,s:[1,-1,1]});k.box(.25,.05,1.3,'#fff',-.86,.86,0,{r:.01});for(let i=0;i<10;i++)k.box(.15,.03,.05,'#17181c',-.82,.9,-.55+i*.12,{r:0});for(const[a,b]of[[-.6,.5],[-.6,-.5],[1.0,-.4]])k.cyl(.06,.04,.75,'#17181c',a,0,b,{rough:.2})});
   k.box(.4,.5,.75,'#17181c',-2.3,0,-1.35);k.fig(-2.2,-1.35,{y:.5,sit:1,h:1.74,ry:PI/2,top:'#7a8f6a',leg:'#4a4238',hair:'#1f1612',a1:[1.0,.1,.7],a2:[1.0,.1,.7]});
   // and a stout visitor at the mantel, winding the clock
   k.box(1.9,1.35,.45,'#e6dccb',1.5,0,-2.5);k.box(1.0,.9,.1,'#4a2f22',1.5,.05,-2.26);k.box(2.1,.1,.6,'#e6dccb',1.5,1.35,-2.45);k.box(.34,.42,.2,'#7a4a2c',1.55,1.45,-2.4,{r:.06});k.cyl(.12,.12,.03,'#fff6e6',1.55,1.68,-2.29,{rx:PI/2});k.box(.015,.09,.01,'#17181c',1.55,1.68,-2.265,{r:0});k.box(.07,.015,.01,'#17181c',1.57,1.675,-2.265,{r:0});
   k.group(.85,0,-1.85,()=>{k.fig(0,0,{h:1.68,ry:PI/2+.55,top:'#24304a',leg:'#24304a',shirt:'#fff',tie:'#17181c',skin:0,hair:0,a1:[1.25,-.05,.5],a2:[.2,.12,.5],more(){k.ball(.21,'#24304a',0,.18,.05,{s:[1.1,1.05,.95]})}})});
   k.cyl(.24,.36,.34,'#ffe2a0',.3,2.6,-1.9,{glow:1.3});k.cyl(.015,.015,1.2,'#4a2f22',.3,2.95,-1.9);k.box(.8,.6,.04,'#c2623f',-1.3,2.0,-2.72);k.box(.6,.8,.04,'#7a9ac0',-2.2,1.9,-2.72)},1.6,3);
  room(S-1.7,.9,SZ,2.7,2.7,'#38445a','#2a211c',()=>{},0);room(S+1.3,.9,SZ,2.7,2.7,'#e8b890','#6b4530',()=>{k.box(.9,1.2,.5,'#5f7f8a',.2,0,-2)},.9);
  // glimpses of the street and the city beyond
  k.box(2.6,8,.5,'#6a5a56',-5.1,0,-13,{tex:'brick'});k.car(-5.2,-10.5,{c:'#c9a22a',on:1});k.box(2,7,.5,'#6a5a56',5.2,0,-12,{tex:'brick'});k.skyline(-26,{h:23,lit:.22,seed:19,c:['#6a5a7e','#5d5076','#785f80']});k.front(-17,-6,9,4,{c:'#94523f',seed:6,lit:.35});k.front(17,-6,9,5,{c:'#87513f',seed:9,lit:.35});
  k.group(1.4,12.6,-9.6,()=>{for(const a of[-.8,.8])for(const b of[-.8,.8])k.box(.12,1.6,.12,'#4a2f22',a,0,b);k.cyl(1.15,1.15,2.1,'#8a5f44',0,1.5,0,{tex:'wood'});k.cyl(.05,1.35,.9,'#4a2f22',0,3.6,0)});

  // the garden: brick paths and the flower bed somebody has been digging in
  k.box(9.5,.14,3.6,'#77543c',-.8,0,-1.6,{r:.05});k.box(9.8,.2,.18,'#b06a50',-.8,0,.25,{tex:'brick'});for(const e of[-5.7,4.1])k.box(.18,.2,3.7,'#b06a50',e,0,-1.6,{tex:'brick'});const R=k.rnd(8);
  for(let i=0;i<72;i++){const x=-5.3+(i%18)*.52+R()*.14,z=-3.0+(i/18|0)*.86+R()*.2;if(x>1.5&&x<3.2&&z>-1.6)continue;const h=.4+R()*.4,c=['#e8453a','#f7b916','#f58aa0','#fff1d8','#e8752a'][R()*5|0];k.cyl(.012,.016,h,'#4f8a45',x,.12,z,{n:4});k.ball(.09,c,x,.12+h,z,{n:8,s:[1,.65,1]});k.ball(.09,'#4f8a45',x,.2,z,{n:6,flat:1})}
  k.group(2.3,.14,-.75,()=>{k.ball(.3,'#4a2f22',-.4,0,0,{half:1,n:9,flat:1});k.ball(.22,'#4a2f22',.05,0,.3,{half:1,n:9,flat:1});k.box(.05,1.1,.05,'#c9a24a',.5,.2,-.1,{rz:-.2});k.box(.24,.32,.05,'#8d959b',.42,-.06,-.1,{rz:-.2,metal:.6})});
  k.tree(-6.3,-.2,4.6,'#6a8f4c',{mix:'#86a354',n:10});for(const[x,z]of[[5.6,-1.6],[6.6,-1.3],[-7.6,-1.6]]){k.cyl(.3,.22,.5,'#c2623f',x,0,z);k.ball(.4,'#5f8f4a',x,.8,z,{n:8,flat:1})}
  k.box(1.4,.08,.45,'#e6dccb',5.6,.45,.1);for(const q of[-.55,.55])k.box(.08,.45,.4,iron,5.6+q,0,.1);

  // our side of the court: his ledge, his chair, his plaster leg, his lens
  k.group(4.3,0,5.0,()=>{k.box(5.0,2.3,3.4,'#6a5a56',0,0,.7,{r:.03});k.box(5.2,.16,3.7,'#7a4a2c',0,2.3,.7,{tex:'wood'});k.box(5.2,.55,.34,'#e8dcc4',0,2.42,-.95);k.box(5.4,.1,.6,'#e8dcc4',0,2.95,-.95);k.box(3.0,.02,2.0,'#7a2f24',-.1,2.47,.7,{r:0});
   k.group(.1,2.46,.75,()=>{const m={metal:.75,rough:.3};
    for(const s of[-1,1]){k.ring(.46,.028,'#c9ced2',s*.36,.47,.1,{ry:PI/2,...m});k.ring(.4,.012,'#8d959b',s*.4,.47,.1,{ry:PI/2,...m});for(let i=0;i<6;i++)k.cyl(.008,.008,.9,'#c9ced2',s*.36,.47,.1,{rx:i*PI/6,n:4,...m});k.ring(.13,.02,'#1b1d20',s*.3,.15,-.62,{ry:PI/2});k.box(.06,.05,.62,'#6b4530',s*.33,.84,-.05);k.box(.04,.5,.04,'#c9ced2',s*.33,.4,.24,m);k.tube([[s*.3,.8,.32],[s*.3,1.18,.38],[s*.3,1.2,.52]],.022,'#c9ced2',m)}
    k.box(.64,.08,.62,'#4a2f22',0,.48,0);k.box(.64,.66,.07,'#4a2f22',0,.55,.34,{rx:-.08});
    // seen from behind: blue pyjamas, one white leg on the ledge
    k.fig(0,.02,{y:.6,h:1.86,ry:PI,sit:1,top:'#7fa4cf',leg:'#7fa4cf',skin:0,hair:'#8a7a6a',knee:[1.5,.0],a1:[1.35,-.12,1.15],a2:[1.35,-.12,1.15],nod:.04});
    k.cyl(.13,.105,1.0,'#fff6e6',-.1,.62,-.62,{rx:-PI/2,n:16});k.box(.17,.3,.15,'#fff6e6',-.1,.56,-1.16,{r:.05});k.ball(.055,'#f0c7a3',-.1,.82,-1.24,{n:8});
    // the camera and its great long lens
    k.group(0,1.36,-.42,()=>{k.box(.3,.2,.15,'#1b1d20',0,-.1,0,{r:.03});k.box(.14,.09,.13,'#c9ced2',0,.09,0,{r:.02,...m});k.cyl(.075,.085,.24,'#1b1d20',0,0,-.18,{rx:PI/2});k.cyl(.095,.095,.05,'#c9ced2',0,0,-.3,{rx:PI/2,...m});k.cyl(.12,.095,.5,'#1b1d20',0,0,-.56,{rx:PI/2});k.cyl(.15,.15,.16,'#1b1d20',0,0,-.88,{rx:PI/2});k.ring(.15,.012,'#c9ced2',0,0,-.96,{...m});k.cyl(.13,.13,.02,'#5a7fc0',0,0,-.955,{rx:PI/2,rough:.05,metal:.5});k.ring(.105,.01,'#e8b02a',0,0,-.45,{...m});for(const s of[-1,1])k.cyl(.03,.03,.04,'#c9ced2',s*.1,.11,0,{n:10,...m})})});
   // on the table: more glass, flash bulbs, a sandwich from Stella
   k.cyl(.45,.45,.05,'#7a4a2c',1.7,3.05,.6);k.cyl(.05,.05,.6,'#4a2f22',1.7,2.46,.6);k.cyl(.08,.08,.34,'#1b1d20',1.55,3.1,.5);k.cyl(.1,.1,.03,'#5a7fc0',1.55,3.44,.5,{rough:.1});k.box(.3,.1,.2,'#e8b02a',1.86,3.1,.42,{ry:.4});for(let i=0;i<3;i++)k.ball(.045,'#dff0ff',1.75+i*.11,3.15,.78,{n:9,rough:.1});k.box(.5,1.1,.05,'#e8dcc4',-2.1,2.46,-.6,{r:.02});
  });
  tidy(k);
 },
 shots:[{at:[0,6,-3],w:21.5,h:13.4,pw:11.4,ph:14.4,pat:[1.9,7.9,-3],yaw:-3,pitch:7},{at:[4.35,3.75,5.2],w:3.5,h:2.6,yaw:47,pitch:9},{at:[8.3,6.9,-4.6],w:5.6,h:3.9,yaw:-3,pitch:2},{at:[-.1,6.0,-6],w:8.4,h:4,yaw:2,pitch:2}]},

/* Two houses in Queens with a driveway between them. */
'spider-man':{sky:['#2f8fdc','#d8eefa'],horizon:.78,fog:['#cfe6f2',48,130],hemi:['#e4f1fa','#7a8a5a',1.15],key:['#fff0d0',3.0,[-11,17,15]],span:17,env:.42,
 build(k){const T=k.T,wh='#f4efe2',red='#d3212c',blue='#2350a8';
  k.street(80,26,{z:16.2,c:'#5a5f68'});k.box(80,.18,2.4,'#c9c2b4',0,0,1.6);k.box(80,.16,.5,'#6f9f4c',0,0,3.0,{r:.02});k.box(80,.14,24,'#79a852',0,0,-11.4,{r:0});
  // one narrow brick and shingle house; flip mirrors it
  const house=(x,f,c,rf,sh,door,o={})=>k.group(x,0,-3,()=>{const w=6.6;
   k.box(w,3.5,8,c,0,.1,-4,{r:.03,tex:'brick'});k.box(w+.02,2.8,8,sh,0,3.6,-4,{r:.03,tex:'tile'});k.box(w+.1,.2,8.1,wh,0,3.5,-4);
   // the gable faces the street
   k.slab([[-w/2,0],[w/2,0],[0,2.7]],7.6,sh,0,6.4,-7.8,{tex:'tile'});for(const s of[-1,1]){k.box(4.55,.2,8.7,rf,s*1.72,7.62,-3.95,{rz:-s*.686,r:.02,tex:'tile'});k.box(4.5,.26,.16,wh,s*1.72,7.56,.42,{rz:-s*.686})}
   k.box(1.15,1.05,.1,wh,0,6.85,-.15);k.box(.9,.8,.06,'#33424e',0,6.97,-.08,{rough:.15});k.box(.9,.05,.05,wh,0,7.35,-.04,{r:0});
   k.box(.9,2.4,.9,c,-f*2.2,8,-5,{tex:'brick'});
   // upstairs windows
   for(const q of[-1.65,1.65]){const open=o.open==q*f;k.box(1.75,1.9,.14,wh,q,4.2,.02);k.box(1.45,1.6,.06,open?'#ffe0a0':'#33424e',q,4.35,.08,open?{glow:.4,glowColor:'#ffb04a'}:{rough:.15});k.box(1.45,.06,.05,wh,q,5.12,.13,{r:0});k.box(.06,1.6,.05,wh,q,4.35,.13,{r:0});for(const s of[-1,1]){k.box(.42,1.8,.08,o.sc,q+s*1.1,4.25,.05);for(let i=0;i<8;i++)k.box(.32,.04,.03,wh,q+s*1.1,4.4+i*.2,.1,{r:0,s:[1,.4,1]})}if(!open)k.box(1.4,.6,.03,'#fff6e6',q,5.3,.115,{r:0})}
   // porch, door, steps
   k.box(3.1,.75,1.9,'#b5aa98',f*1.5,.1,.95);k.box(3.4,.18,2.2,wh,f*1.5,3.25,1.05);k.slab([[0,0],[2.35,0],[0,.8]],3.5,rf,f*1.5-1.75,3.43,0,{ry:0,s:[.0001,1,1]});k.box(3.5,.14,2.5,rf,f*1.5,3.72,1.0,{rx:.3,tex:'tile'});for(const s of[-1.4,1.4]){k.cyl(.11,.13,2.4,wh,f*1.5+s,.85,1.75,{n:14});k.box(.34,.14,.34,wh,f*1.5+s,.82,1.75)}
   for(const s of s2(f))k.box(.05,.72,.05,wh,f*1.5+s,.85,1.75,{r:0});k.box(1.0,.08,.09,wh,f*1.5-f*.9,1.55,1.75);
   for(let i=0;i<4;i++)k.box(1.5,.19*(4-i),.3,'#b5aa98',f*1.5+f*.45,.1,2.02+i*.28,{r:.02});
   k.box(1.35,2.45,.12,wh,f*1.5+f*.45,.85,.04);k.box(1.05,2.25,.08,door,f*1.5+f*.45,.85,.1);k.box(.6,.75,.04,'#cfe3ea',f*1.5+f*.45,2.05,.15,{rough:.1});k.ball(.045,'#c9a24a',f*1.5+f*.08,1.85,.17,{metal:.8,n:9});
   k.box(2.5,1.85,.16,wh,-f*1.55,1.25,.02);k.box(2.2,1.55,.07,'#33424e',-f*1.55,1.4,.09,{rough:.15});for(const s of[-.37,.37])k.box(.06,1.55,.05,wh,-f*1.55+s,1.4,.14,{r:0});k.box(2.2,.45,.03,'#fff6e6',-f*1.55,2.5,.13,{r:0});
   k.box(2.8,.5,.6,'#4f8a45',-f*1.55,.1,.55,{r:.18});for(let i=0;i<9;i++)k.ball(.1,o.fl,-f*1.55-1.2+i*.3,.66,.62+(i%3)*.09,{n:8});
   for(const s of[-1,1])k.box(.1,3,.1,wh,s*(w/2-.02),3.5,.02);o.more?.()});
  const s2=f=>[-1.4,-1.12,-.84,-.56,-.28].map(q=>f>0?q+.0:-q);
  house(-5.0,-1,'#a9573f','#5d6a70','#e9dcc0','#2f6a4a',{sc:'#2f6a4a',open:1.65,fl:'#f7b916'});house(5.0,1,'#b5674a','#7a4a40','#bcd0d8','#24476b',{sc:'#8f2f2a',fl:'#f58aa0'});
  // the driveway, a garage at the back, and the washing
  k.box(3.2,.16,15,'#bdb6a8',0,0,-5.4,{r:.01});k.box(3.4,2.7,3,'#e9dcc0',0,.1,-12,{tex:'tile'});k.box(2.7,2.1,.1,wh,0,.1,-10.46);for(let i=0;i<4;i++)k.box(2.6,.03,.03,'#c9c2b4',0,.6+i*.45,-10.4,{r:0});k.slab([[-2,0],[2,0],[0,1.2]],3.3,'#5d6a70',0,2.8,-13.6,{tex:'tile'});
  const sag=u=>5.05-Math.sin(u*PI)*.42,ln=[];for(let i=0;i<=16;i++)ln.push([-1.72+i*3.44/16,sag(i/16),-2.55]);k.tube(ln,.014,'#fff',{n:5});for(const s of[-1,1]){k.cyl(.12,.12,.05,'#8d959b',s*1.66,5.05,-2.55,{rz:PI/2,metal:.7});}
  // the suit, all one piece, pegged out to dry
  const suit=k.group(.02,4.62,-2.5,()=>{const web=(w,h,x,y)=>{for(let i=1;i<Math.round(w/.09);i++)k.box(.009,h,.006,'#5a0c14',x-w/2+i*w/Math.round(w/.09),y,.052,{r:0});for(let i=1;i<Math.round(h/.09);i++)k.box(w,.009,.006,'#5a0c14',x,y+i*h/Math.round(h/.09),.052,{r:0})};
    // hung by the shoulders
    k.slab([[-.29,0],[.29,0],[.2,-.42],[.19,-.72],[-.19,-.72],[-.2,-.42]],.1,red,0,0,-.05,{bevel:.012});for(const s of[-1,1]){k.slab([[s*.2,-.1],[s*.3,0],[s*.235,-.7],[s*.195,-.72]],.09,blue,0,0,-.045,{bevel:.012});
     k.slab([[s*.27,.0],[s*.4,-.03],[s*.52,-.62],[s*.41,-.64],[s*.3,-.2]],.09,red,0,0,-.045,{bevel:.012});k.slab([[s*.41,-.63],[s*.52,-.61],[s*.53,-.84],[s*.44,-.86]],.09,red,0,0,-.045,{bevel:.012});
     k.slab([[0,-.72],[s*.19,-.72],[s*.2,-1.16],[s*.06,-1.16]],.09,blue,0,0,-.045,{bevel:.012});k.slab([[s*.06,-1.15],[s*.2,-1.15],[s*.19,-1.6],[s*.08,-1.6]],.09,red,0,0,-.045,{bevel:.012});k.slab([[s*.08,-1.58],[s*.19,-1.58],[s*.27,-1.72],[s*.08,-1.72]],.1,red,0,0,-.05,{bevel:.012});k.box(.04,.13,.05,'#d8b070',s*.24,-.05,.06)}
    web(.36,.66,0,-.68);k.box(.4,.07,.02,red,0,-.74,.055);for(const s of[-1,1]){web(.1,.38,s*.135,-1.55)}
    // a plain spider, eight legs
    k.ball(.035,'#17181c',0,-.21,.07,{s:[1,1.5,.5],n:10});k.ball(.024,'#17181c',0,-.15,.07,{n:8});for(const s of[-1,1])for(const[a,b]of[[.12,-.06],[.14,-.16],[.14,-.27],[.11,-.37]])k.tube([[0,-.19,.07],[s*a*.62,(b-.19)/2+(b>-.2?.03:-.02),.075],[s*a,b,.068]],.008,'#17181c',{n:5,seg:8});
    // the mask flops forward over the chest line
    k.group(0,.17,0,()=>{k.ball(.17,red,0,0,0,{s:[.82,1.12,.5]});for(const s of[-1,1]){k.ball(.068,'#17181c',s*.062,.015,.062,{s:[.88,1.2,.42],rz:-s*.5,n:14});k.ball(.052,'#eef6fb',s*.062,.018,.076,{s:[.88,1.2,.4],rz:-s*.5,n:14,rough:.2})}for(let i=-2;i<3;i++)k.tube([[i*.045,.17,.02],[i*.055,.05,.086],[i*.04,-.15,.05]],.004,'#5a0c14',{n:4});for(const y of[-.1,-.03,.07,.12])k.tube([[-.12,y,.035],[0,y-.012,.09],[.12,y,.035]],.004,'#5a0c14',{n:4})})},{live:1});k.anim(t=>{suit.rotation.x=Math.sin(t*1.3)*.07;suit.rotation.z=Math.sin(t*.9)*.03});
  for(const[x,w,h,c]of[[-1.12,.72,1.0,'#fff'],[1.12,.6,.85,'#f7d98a']]){const g=k.group(x,sag((x+1.72)/3.44),-2.55,()=>{k.box(w,h,.03,c,0,-h,0,{r:.012});k.box(w,.07,.034,c=='#fff'?'#9ac0dc':'#e8752a',0,-h+.08,0,{r:.01});for(const s of[-1,1])k.box(.035,.12,.05,'#d8b070',s*w*.38,-.07,0)},{live:1});k.anim(t=>g.rotation.x=Math.sin(t*1.3+x)*.09)}

  // the kiss, under the telephone wire
  k.cyl(.13,.17,9.4,'#7a5a42',9.0,0,3.0);k.box(2.4,.16,.16,'#7a5a42',9.0,8.6,3);for(const q of[-1,-.5,.5,1])k.cyl(.05,.06,.16,'#bfe0d0',9+q,8.76,3,{rough:.2});
  for(const q of[0,.5]){const w=[];for(let i=0;i<=20;i++){const u=i/20;w.push([-34+u*43,8.75-Math.sin(u*PI)*1.6,3+q*.3])}k.tube(w,.022,'#2a2f33',{n:5,seg:60})}k.tube([[9,8.7,3],[24,7.6,3],[40,8.7,3]],.022,'#2a2f33',{n:5});k.box(2.1,.16,.16,'#7a5a42',7.9,6.4,3.0);k.box(1.6,.07,.07,'#7a5a42',8.3,5.9,3,{rz:.6});
  const KX=7.05,KZ=3.0;  const sway=k.group(KX,5.02,KZ,()=>{k.cyl(.015,.015,3.7,'#fff',0,-2.3,0,{n:6,rough:.4});
    // built the right way up, then turned over: knees out, soles together on the line
    k.group(0,-2.05,0,()=>{const M='#a81722';
      k.lathe([[0,-.3],[.13,-.3],[.15,-.2],[.13,-.02],[.17,.17],[.16,.27],[.06,.34],[0,.35]],red,0,-.72,0,{s:[1.12,1,.74],n:20,rx:PI});for(const s of[-1,1]){k.ball(.1,blue,s*.115,-.7,0,{s:[.55,2.3,.72],n:12});
       // thigh out, shin back in
       k.tube([[s*.08,-.42,0],[s*.32,-.25,.1],[s*.42,-.12,.1]],.082,blue,{n:12,seg:10});k.tube([[s*.42,-.12,.1],[s*.22,.08,.04],[s*.05,.2,0]],.064,red,{n:12,seg:10});k.ball(.083,blue,s*.42,-.12,.1,{n:12});k.ball(.07,red,s*.05,.22,0,{s:[.8,1.5,1.1],n:12});
       // hands on the web above him
       k.tube([[s*.2,-.94,0],[s*.33,-.72,.1],[s*.27,-.5,.16]],.055,red,{n:12,seg:10});k.tube([[s*.27,-.5,.16],[s*.15,-.38,.12],[s*.03,-.3,.05]],.048,red,{n:12,seg:10});k.ball(.055,red,s*.03,-.28,.04,{n:10});k.ball(.075,red,s*.2,-.94,0,{n:12})}
      k.box(.3,.06,.24,red,0,-.44,0,{r:.02});k.cyl(.05,.055,.1,red,0,-1.12,0,{n:12});
      // the mask is up to the nose, so his chin shows, at the top of the turned-over head
      k.group(0,-1.25,0,()=>{k.ball(.135,red,0,0,0,{s:[.92,1.12,1],n:24});k.ball(.125,'#f0c7a3',-.018,.062,0,{s:[.9,.8,.98],n:20});k.ring(.121,.012,M,0,.035,0,{rx:PI/2});for(const s of[-1,1]){k.ball(.06,'#17181c',-.082,-.045,s*.062,{s:[.6,1.05,.85],n:14,rx:s*.4});k.ball(.047,'#eef6fb',-.096,-.045,s*.064,{s:[.55,1.05,.85],n:14,rx:s*.4,rough:.2})}for(let i=0;i<7;i++){const a=PI*.5+i*PI/6;k.tube([[Math.cos(a)*.128,.02,Math.sin(a)*.136],[Math.cos(a)*.112,-.08,Math.sin(a)*.12],[Math.cos(a)*.04,-.15,Math.sin(a)*.045]],.0035,'#5a0c14',{n:4})}})})},{live:1});
  k.anim(t=>{sway.rotation.z=Math.sin(t*.8)*.006});
  k.fig(KX-.36,KZ+.0,{y:.16,h:1.66,ry:PI/2,top:'#e88aa0',leg:'#3a4a6a',hair:'#b8341c',long2:1,skin:0,shoe:'#3a2a2a',a1:[1.5,-.18,.5],a2:[1.5,-.18,.5],look:0,nod:-.12,coat:'#7a2f3a'});

  // lunch, caught: nothing spilled
  k.group(-7.0,.18,1.75,()=>{k.fig(0,0,{h:1.74,ry:.35,top:'#3f6a9a',leg:'#6a6250',hair:'#4a2f1c',skin:0,shoe:'#e8e4d8',a1:[.5,.5,.5],a2:[1.25,.12,.32],l1:[-.25,.12],l2:[.4,.08],knee:[.2,.15],lean:.05,look:-.12,more(){k.box(.34,.44,.18,'#8f2f2a',0,.06,-.22,{r:.06})}})},{});
  const tray=k.group(-6.62,1.36,2.36,()=>{k.box(.62,.03,.44,'#d8742a',0,0,0,{r:.012});for(const z of[-.21,.21])k.box(.62,.05,.025,'#c2621c',0,.01,z);for(const x of[-.3,.3])k.box(.025,.05,.44,'#c2621c',x,.01,0);
   k.cyl(.12,.09,.02,'#fff',-.14,.03,.05);for(const[y,c,s]of[[.05,'#e6c284',.17],[.075,'#7fb53a',.18],[.09,'#e8918a',.165],[.108,'#e6c284',.17]])k.slab([[-s/2,-s/2],[s/2,-s/2],[-s/2,s/2]],.018,c,-.13,y+.018,.06,{rx:-PI/2});
   k.ball(.06,'#c9202f',.09,.1,.08,{s:[1,.93,1],n:16,rough:.3});k.cyl(.005,.006,.05,'#4a2f22',.09,.145,.08,{n:5});k.slab([[0,0],[.03,.014],[.05,0],[.03,-.012]],.004,'#4f8a45',.09,.17,.08);
   k.box(.1,.15,.1,'#fff',.21,.03,-.09,{r:.006});k.box(.102,.06,.102,blue,.21,.06,-.09,{r:0});k.slab([[-.05,0],[.05,0],[0,.045]],.1,'#fff',.21,.18,-.14);k.box(.1,.03,.012,'#fff',.21,.222,-.09,{r:0});
   k.cyl(.055,.045,.06,'#eef6fb',-.02,.03,-.12,{alpha:.45,n:16});k.cyl(.045,.04,.055,'#3fae5a',-.02,.037,-.12,{rough:.12,n:12});k.cyl(.04,.03,.02,'#e8752a',-.21,.03,-.13);for(let i=0;i<6;i++)k.box(.012,.08,.012,'#f2a03a',-.21+(i%3-1)*.018,.045,-.13+(i%2)*.02,{r:0,rz:(i%3-1)*.2})},{ry:.35});

  // the neighbourhood
  k.group(-13.2,0,5.9,()=>{const y='#f7b01a';k.box(9,2.2,2.5,y,0,.7,0,{r:.16,rough:.4});k.box(8.4,.35,2.2,y,-.2,2.75,0,{r:.14,rough:.4});k.box(1.7,1.0,2.2,y,5,.7,0,{r:.16,rough:.4});for(const s of[-1,1]){k.box(8.9,.09,.03,'#17181c',0,1.35,s*1.26,{r:0});k.box(8.9,.05,.03,'#17181c',0,1.05,s*1.26,{r:0});for(let i=0;i<7;i++)k.box(.95,.75,.05,'#33424e',-3.7+i*1.15,1.8,s*1.25,{rough:.15,r:.03})}k.box(.05,.95,2.0,'#33424e',4.5,1.65,0,{rough:.15});for(const x of[-2.9,3.4])for(const s of[-1,1]){k.cyl(.5,.5,.3,'#15171a',x,.5,s*1.1,{rx:PI/2});k.cyl(.24,.24,.04,'#c9ced2',x,.5,s*1.27,{rx:PI/2})}k.sign('SCHOOL BUS',3.2,.42,{fg:'#17181c',x:0,y:2.82,z:1.12})});
  house(-15.4,-1,'#94604a','#6a5a50','#d8cbb0','#24476b',{sc:'#24476b',fl:'#fff'});house(15.4,1,'#a9573f','#5d6a70','#e6dcc8','#2f6a4a',{sc:'#5d6a70',fl:'#e8453a'});for(const s of[-1,1])k.box(3.2,.16,15,'#bdb6a8',s*10.2,0,-5.4,{r:.01});
  k.tree(-9.9,2.7,4.4,'#6f9f4c',{mix:'#8ab65c',n:9});k.tree(13.2,2.7,4.6,'#6f9f4c',{mix:'#8ab65c',n:9});for(const[x,z,h]of[[-10,-12,8],[10,-12,8.5],[0,-19,9],[-19,-14,9],[19,-14,9]])k.tree(x,z,h,'#5f8f4a',{mix:'#79a852',n:9});
  k.car(15,5.4,{c:'#8fa3b0'});k.car(3.4,10.6,{c:'#24476b'});k.hydrant(3.3,2.2);k.bin(-1.95,.2);k.skyline(-52,{h:14,w:120,seed:23,c:['#a9c6dc','#b6d0e2','#9dbcd4']});
  k.group(-9,0,-50,()=>{k.box(4.4,24,3,'#93b4ce',0,0,0,{cast:false});k.box(3,5,2.2,'#93b4ce',0,24,0,{cast:false});k.cyl(.1,.35,6,'#93b4ce',0,29,0,{cast:false})});
  for(const[x,y,z,s]of[[-16,21,-46,1.3],[13,24,-46,1.7],[27,18,-46,1]])for(const[a,b,r]of[[0,0,1.5],[1.8,-.2,1.2],[-1.8,-.3,1.1],[.8,.7,1.1]])k.ball(r*s,'#fff',x+a*s,y+b*s,z,{s:[1.35,.62,.6],glow:.35,n:12,cast:false});
  tidy(k);
 },
 shots:[{at:[0,4.4,-1],w:21.5,h:10.6,pw:9.8,ph:14,pat:[4.0,5.0,-1],yaw:-5,pitch:4},{at:[6.95,2.0,3.0],w:2.1,h:1.8,yaw:14,pitch:3},{at:[-6.68,1.40,2.3],w:1.02,h:.74,yaw:10,pitch:27},{at:[0,4.0,-2.6],w:3.7,h:2.9,yaw:0,pitch:0}]},

/* No windows, no daylight, two locked doors. */
'uncut-gems':{sky:['#0d1118','#1c2430'],fog:['#121820',40,90],hemi:['#a8dfe8','#4a3a5a',.62],key:['#e6fbff',1.35,[5,15,12]],rim:['#ff5fb4',.9,[-12,7,6]],span:15,env:.3,
 build(k){const T=k.T,st={metal:.85,rough:.25},gd={metal:.8,rough:.28},wl='#3f9c9c',dk='#1b2027',tl='#2f8f94';
  // the room: pale teal walls, a grey carpet, a grid of bright ceiling panels hanging over the back
  k.box(22,.3,10.8,'#3d4450',1,-.3,-1.6,{r:.02});k.box(21.8,.02,10.6,'#465063',1,0,-1.6,{r:0});for(let i=0;i<8;i++)k.box(21.8,.006,.05,'#394254',1,.021,-6.4+i*1.35,{r:0,cast:false});
  k.box(22,5.2,.3,wl,1,0,-6.9,{r:0});k.box(.3,5.2,10.7,wl,12,0,-1.6,{r:0});k.box(22,.35,.2,dk,1,0,-6.7,{r:0});k.box(22,.16,.2,'#ff5fae',1,3.95,-6.68,{r:0,glow:.8});k.box(22,.95,.1,'#1b2027',1,4.12,-6.72,{r:0});
  for(let i=0;i<9;i++)for(let j=0;j<2;j++)k.box(2.1,.08,1.35,(i*3+j)%4==1?'#c9d2d6':'#f7ffff',-8.7+i*2.4,5.1,-6-j*-1.5,{r:0,cast:false,...((i*3+j)%4==1?{}:{glow:1.25})});for(let i=0;i<=9;i++)k.box(.1,.12,3.1,'#c9d2d6',-9.9+i*2.4,5.06,-5.2,{r:0,cast:false});for(const z of[-6.75,-5.25,-3.72])k.box(21.6,.12,.1,'#c9d2d6',.9,5.06,z,{r:0,cast:false});

  // glass counters full of sparkle
  const gem=(x,y,z,s,c,g=.35)=>k.group(x,y,z,()=>{k.cyl(s*.55,s,s*.4,c,0,0,0,{n:8,flat:1,rough:.05,glow:g});k.cyl(s,.001,s*.85,c,0,-s*.85,0,{n:8,flat:1,rough:.05,glow:g})});
  const R=k.rnd(12),GC=['#ffffff','#bfefff','#ffd54a','#ff7ab8','#5fe0b8'];
  const counter=(x,z,w,ry=0)=>k.group(x,0,z,()=>{k.box(w,.62,.95,dk,0,0,0,{r:.02});k.box(w,.05,1,'#e8eef0',0,.62,0,{r:.01});k.box(w-.1,.02,.86,'#17181c',0,.67,0,{r:0});k.box(w,.42,.98,'#cfeef4',0,.68,0,{alpha:.16,rough:.03,r:.01});k.box(w+.04,.05,1.02,'#e8eef0',0,1.1,-.0,{r:.01,alpha:.35,rough:.05});for(const e of[-1,1])for(const f of[-1,1])k.box(.04,.44,.04,'#d8dee2',e*(w/2-.02),.67,f*.48,st);for(const f of[-1,1])k.box(w,.04,.04,'#d8dee2',0,1.09,f*.49,st);k.box(w-.1,.03,.05,'#fff',0,1.05,.4,{r:0,glow:1.6});
    for(let i=0;i<w/.42-1;i++){const gx=-w/2+.36+i*.42,m=(i*7+Math.round(x*3))%4;k.box(.32,.05,.62,['#f4f7f8','#24476b','#f4f7f8','#7a2f5a'][m],gx,.69,.03,{r:.015});
     if(m==0||m==2)for(let q=0;q<6;q++){k.ring(.035,.009,q%2?'#f2c230':'#d8dee2',gx-.08+(q%2)*.16,.77,-.17+(q/2|0)*.2,{...(q%2?gd:st)});k.ball(.02,GC[(q+i)%5],gx-.08+(q%2)*.16,.812,-.17+(q/2|0)*.2,{n:6,flat:1,glow:.7,rough:.05})}
     else for(let q=0;q<3;q++){const p=[];for(let a=0;a<=8;a++)p.push([gx-.12+a*.03,.76,-.2+q*.19+Math.sin(a/8*PI)*.09]);k.tube(p,.012,m==1?'#f2c230':'#d8dee2',{n:5,seg:14,...(m==1?gd:st)})}}},{ry});
  counter(-.6,1.35,5.2);counter(3.0,-.9,4.2,PI/2);counter(-3.4,-5.9,4.6);counter(1.6,-5.9,4.4);
  // the back wall: shelves of watches, gold chains, a few diplomas
  for(let s=0;s<3;s++)for(const x of[-3.4,1.6]){k.box(4.4,.05,.45,'#dff4f6',x,1.55+s*.72,-6.5,{r:.01,rough:.1});k.box(4.4,.03,.04,'#fff',x,1.53+s*.72,-6.3,{r:0,glow:1.6});for(let i=0;i<9;i++){const gx=x-1.95+i*.49,t=(i+s*2)%3;if(t==0){k.cyl(.1,.13,.34,'#17181c',gx,1.6+s*.72,-6.5,{n:12});k.ring(.115,.016,'#f2c230',gx,1.84+s*.72,-6.44,{rx:1.1,...gd})}else if(t==1){k.box(.18,.12,.16,'#7a2f5a',gx,1.6+s*.72,-6.48);k.cyl(.075,.075,.035,'#f2c230',gx,1.82+s*.72,-6.44,{rx:PI/2,...gd});k.cyl(.058,.058,.04,'#17181c',gx,1.82+s*.72,-6.44,{rx:PI/2})}else{k.box(.24,.3,.03,'#f4f7f8',gx,1.6+s*.72,-6.5,{rx:-.12});k.ring(.08,.013,'#d8dee2',gx,1.78+s*.72,-6.46,{...st});k.ball(.028,GC[i%5],gx,1.69+s*.72,-6.44,{n:6,flat:1,glow:.7,rough:.05})}}}
  k.sign('DIAMONDS',3.4,.8,{fg:'#ff3f9f',x:-3.4,y:4.6,z:-6.63,lit:.9});k.sign('WE BUY GOLD',3.9,.8,{fg:'#ffb81a',x:1.6,y:4.6,z:-6.63,lit:.8});
  // the office through the glass, and the game on television
  k.box(.12,4.9,4.6,'#357f82',5.2,0,-4.4,{r:0});k.box(6.6,1.0,.12,'#357f82',8.5,0,-2.1,{r:0});k.box(6.6,2.4,.05,'#cfeef4',8.5,1.0,-2.1,{alpha:.14,rough:.03,r:0});for(const x of[5.26,7.4,9.6,11.8])k.box(.12,3.5,.16,'#d8dee2',x,0,-2.1,st);k.box(6.7,.14,.16,'#d8dee2',8.5,3.4,-2.1,st);
  k.box(2.9,.1,1.3,'#4a2f22',8.8,.95,-4.2);for(const x of[7.6,10])k.box(.5,.95,1.1,'#4a2f22',x,0,-4.2);k.box(.7,.5,.06,'#17181c',9.4,1.1,-4.4,{ry:-.2});k.box(.5,.05,.4,'#f4f7f8',8.4,1.05,-4.0);k.cyl(.1,.08,.12,'#c9202f',7.9,1.05,-4.1);k.box(.8,1.2,.7,'#17181c',8.7,.35,-5.3,{r:.12});
  k.box(2.7,1.6,.12,'#17181c',8.6,2.55,-6.62);k.group(8.6,2.63,-6.54,()=>{const s=(w,h,c,x,y,o={})=>k.box(w,h,.02,c,x,y,o.z||0,{r:0,glow:.55,cast:false,...o});s(2.5,1.42,'#c98a4e',0,0);s(2.5,.42,'#24476b',0,1.0,{z:.012});s(.72,.5,'#1f7a4a',-.89,.08,{z:.014});k.ring(.24,.015,'#fff',.1,.34,.03,{glow:.55});s(.02,1.0,'#fff',.1,0,{z:.018});for(const[x,y,c]of[[-.7,.3,'#fff'],[-.35,.5,'#1f7a4a'],[.3,.2,'#c9202f'],[.6,.45,'#fff'],[.85,.22,'#1f7a4a']]){s(.09,.2,c,x,y,{z:.03});s(.06,.06,'#6e432c',x+.015,y+.2,{z:.03})}k.ball(.05,'#ff9a3a',-.2,.95,.05,{glow:1,n:10})});
  for(let i=0;i<3;i++)k.box(.5,.62,.04,'#f4e6c4',11.0,1.6+i*.0,-6.7);k.box(.62,.74,.03,'#4a2f22',11.0,1.54,-6.72);

  // upstairs, more floors like this one; downstairs, 47th Street
  k.group(1,5.2,-3.5,()=>{k.box(22,.5,.6,'#8d8478',0,0,0);k.box(22,9,3,'#5b4a48',0,.5,-1.7,{tex:'brick'});for(let f=0;f<2;f++)for(let i=0;i<9;i++){const x=-9.6+i*2.4,on=(i*5+f*3)%4<2;k.box(1.6,2.3,.1,'#8d8478',x,1.2+f*3.6,-.2);k.box(1.35,2.0,.06,on?'#ffd98a':'#22303a',x,1.35+f*3.6,-.13,on?{glow:.45,glowColor:'#ff9226',r:0}:{rough:.2,r:0});k.box(1.35,.06,.06,'#8d8478',x,2.35+f*3.6,-.08,{r:0});if(on)k.sign(['GOLD','WATCHES','GIA','RINGS'][(i+f)%4],1.2,.42,{fg:'#c9202f',x,y:1.75+f*3.6,z:-.07,res:180})}});
  k.group(1,-4.7,3.2,()=>{k.box(22,4.4,1,'#30343e',0,0,-.6,{r:0});k.box(22,.5,.7,'#8d8478',0,4.1,.05);k.box(60,.1,14,'#30343e',0,-.1,9,{r:0});k.box(60,.16,3,'#7c7a7c',0,0,1.4,{r:0});
   [['GOLD','#ffb81a','#7a1f2a'],['DIAMOND EXCHANGE','#7fe0ff','#14263e'],['CASH FOR GOLD','#ffb81a','#0f3a34'],['WATCHES','#ff3f9f','#24183a']].forEach(([t,fg,bg],i)=>{const x=-8.1+i*5.4;k.box(5.0,.85,.3,bg,x,3.05,0);k.sign(t,4.5,.7,{fg,x,y:3.48,z:.17,lit:.85,res:150});for(const q of[-1.45,1.45]){k.box(1.9,2.1,.08,'#ffe9b8',x+q,.75,-.02,{glow:.5,glowColor:'#ffb04a',r:0});for(let r=0;r<3;r++){k.box(1.8,.04,.12,'#8d8478',x+q,1.1+r*.55,.06,{r:0});for(let j=0;j<5;j++){const g=(j+r)%3;k.ball(.07,['#f2c230','#d8dee2','#ff5fae'][g],x+q-.7+j*.35,1.22+r*.55,.08,{n:7,...[gd,st,{glow:.8}][g]})}}}k.box(.9,2.6,.08,'#17181c',x,.15,.0);k.box(.7,2.2,.06,'#bfeef4',x,.35,.05,{glow:.25,r:0})});
   k.crowd([[-7.2,1.5,.3],[-5.6,2.1,1.4],[-3.1,1.3,-.5],[-1.6,1.9,1.5],[-.8,1.8,-1.5],[1.9,1.4,.4],[3.4,2.2,1.5],[6.5,1.6,-1.2],[8.2,1.4,.3]],{y:.16,seed:47,c:['#17181c','#2a2f3a','#23262c','#4a2f22','#24476b'],coats:.7,hats:.4});
   // the street lamps here are shaped like cut diamonds
   for(const x of[-6.9,.9,8.6])k.group(x,.16,3.0,()=>{k.cyl(.09,.14,3.0,'#23262c',0,0,0);k.cyl(.34,.5,.24,'#dff4ff',0,3.62,0,{n:8,flat:1,glow:1.1});k.cyl(.5,.02,.62,'#dff4ff',0,3.0,0,{n:8,flat:1,glow:1.1});k.ring(.5,.02,'#23262c',0,3.62,0,{rx:PI/2})});k.cab(-1.5,5.4,{on:1});k.car(7,5.2,{c:'#17181c',on:1})});

  // the way in: one door buzzes, then the other, and never both
  k.group(-7.6,0,-1.4,()=>{const fr=(x,z,w,ry)=>k.group(x,0,z,()=>{for(const s of[-1,1])k.box(.16,3.3,.2,'#d8dee2',s*(w/2),0,0,st);k.box(w+.16,.2,.22,'#d8dee2',0,3.2,0,st);k.box(w+.16,.14,.2,'#d8dee2',0,0,0,st);k.box(w-.14,3.05,.05,'#bfeef4',0,.14,0,{alpha:.17,rough:.03,r:0})},{ry});
    const door=(z,lit)=>{fr(0,z,2.0,0);k.box(.09,1.0,.09,'#e8eef0',.62,1.0,z+.12,st);k.box(.09,1.0,.09,'#e8eef0',.62,1.0,z-.12,st);k.box(.34,.24,.2,'#17181c',.7,2.7,z+.1);k.box(1.6,.06,.06,'#d8dee2',0,1.05,z+.05,st);k.ball(.075,lit?'#ff3a2a':'#4a2020',-.0,3.52,z+.1,{glow:lit?2.6:.1,n:12});k.cyl(.1,.12,.08,'#17181c',0,3.4,z+.1,{n:14})};
    door(2.6,1);door(-1.3,1);for(const x of[-1.45,1.45])for(const z of[-.35,1.65])fr(x,z,1.95,PI/2);k.box(3.1,.2,4.2,'#c9d2d6',0,3.4,.65,{r:.02});k.box(2.5,.06,3.5,'#f7ffff',0,3.36,.65,{glow:1.25,r:0,cast:false});k.box(2.7,.03,3.7,'#30343e',0,.02,.65,{r:0});for(const s of[-1,1])for(const z of[2.6,-1.3])k.box(.42,3.3,.12,'#357f82',s*1.25,0,z,{r:0});
    k.box(.26,.4,.12,'#e8eef0',1.25,1.35,2.72,{r:.02});k.cyl(.06,.06,.05,'#3fe07a',1.25,1.47,2.8,{rx:PI/2,glow:1.8});for(let i=0;i<3;i++)k.box(.14,.015,.02,'#17181c',1.25,1.6+i*.035,2.785,{r:0});
    k.group(-1.2,3.05,2.95,()=>{k.box(.16,.14,.34,'#f4f7f8',0,0,0,{r:.03});k.cyl(.05,.05,.04,'#17181c',0,.07,.18,{rx:PI/2})},{ry:.5,rx:.35});
    // three angry men in a glass box
    k.fig(-.55,.2,{h:1.84,ry:.5,top:'#23262c',leg:'#23262c',coat:'#23262c',skin:0,hair:'#9a958c',shirt:'#7c7a7c',a1:[1.9,.2,.9],a2:[.4,.2,.6],lean:.05});k.fig(.55,.75,{h:1.92,ry:.1,top:'#4a2f22',leg:'#2a2f3a',coat:'#4a2f22',skin:1,hair:'#17181c',a1:[1.5,.15,.35],a2:[1.5,.15,.35],lean:.08});k.fig(-.25,1.55,{h:1.78,ry:-.25,top:'#33415a',leg:'#17181c',skin:0,hair:'#2a1c14',a1:[1.6,.1,.3],a2:[.2,.15,.5]})});

  // Howard, the customer, and the rock
  k.fig(-.75,.35,{h:1.8,ry:.42,top:'#17181c',leg:'#2a2f3a',coat:0,skin:0,hair:'#17181c',shirt:'#d84a8a',shoe:'#17181c',a1:[.7,.3,.9],a2:[1.0,-.1,.95],lean:.12,look:.1,head(){k.box(.105,.05,.02,'#dff4f6',-.055,.012,.122,{r:.012,rough:.1});k.box(.105,.05,.02,'#dff4f6',.055,.012,.122,{r:.012,rough:.1});for(const s of[-1,1]){k.ring(.042,.007,'#d8dee2',s*.052,.036,.13,{...st});k.cyl(.012,.012,.02,'#eaf6ff',s*.12,-.03,.02,{glow:1.4,n:8})}k.ball(.095,'#17181c',0,-.075,.055,{s:[1,.62,.75],n:14})},more(){k.tube([[-.1,.5,.1],[-.05,.36,.16],[0,.3,.17],[.05,.36,.16],[.1,.5,.1]],.012,'#f2c230',gd);k.box(.05,.07,.02,'#f2c230',0,.24,.17,gd)}});
  k.fig(.95,2.25,{h:2.11,ry:PI-.42,top:'#f4f7f8',leg:'#33415a',skin:3,hair:0,shoe:'#f4f7f8',a1:[.95,-.05,.85],a2:[.95,-.05,.85],lean:.3,nod:.35,more(){k.box(.34,.05,.27,'#3f8f5a',0,.3,0,{r:.02})}});
  k.fig(2.3,2.7,{h:1.8,ry:PI+.5,top:'#c9a24a',leg:'#17181c',skin:2,hair:'#17181c',hat:'cap',hatc:'#f4f7f8',a1:[.3,.2,1.5],a2:[.2,.15,.3]});
  k.fig(-2.55,.3,{h:1.68,ry:.35,top:'#d84a8a',dress:1,flare:.05,skin:0,hair:'#2a1c14',long2:1,shoe:'#17181c',a1:[.8,.2,1.0],a2:[.3,.5,1.7]});
  // the opal: dull rock on the outside, a whole sky inside
  k.group(.22,1.16,1.38,()=>{k.box(.62,.03,.44,'#17181c',0,-.0,0,{r:.012});const r=k.rnd(31),rock=(x,y,z,s,ry,sq)=>k.ball(s,'#2e2826',x,y,z,{n:7,flat:1,s:sq,ry});rock(0,.13,-.03,.15,.4,[1.5,.85,.8]);rock(-.17,.1,-.02,.1,1.4,[1.1,.9,.9]);rock(.17,.11,-.03,.11,2.2,[1.1,.95,.8]);rock(.02,.2,-.05,.09,.9,[1.4,.8,.8]);
    // the open face
    const face=[];k.group(0,.13,.055,()=>{k.ball(.115,'#0a1a3a',0,0,0,{s:[1.55,.8,.42],n:14,rough:.05,glow:.5});for(let i=0;i<150;i++){const a=i*2.39996,q=Math.sqrt((i+.5)/150),x=Math.cos(a)*q*.165,y=Math.sin(a)*q*.084,z=.049*Math.sqrt(Math.max(0,1-q*q))+.001;k.ball(.009+r()*.012,['#00c8a8','#0f4fff','#ff1f7a','#2fdc3a','#ff8a00','#5a1fff'][(i*5+(r()*3|0))%6],x,y,z,{n:5,flat:1,s:[.6+r()*1.1,.6+r()*.7,.22],rz:r()*3,ry:x*5,glow:.42,rough:.05,cast:false})}});
    });k.light(.22,1.9,2.1,'#7fd8ff',1.0,2.2);
  const halo=k.group(.22,1.32,1.44,()=>{for(let i=0;i<9;i++){const a=i/9*PI*2;k.ball(.004,'#9fe8ff',Math.cos(a)*(.32+(i%3)*.06),Math.sin(a)*(.2+(i%2)*.05)+.05,.05,{glow:3,n:6})}},{live:1});k.anim(t=>{halo.rotation.z=t*.12;halo.scale.setScalar(1+Math.sin(t*2)*.05)});
  k.cyl(.035,.03,.05,'#17181c',-.32,1.17,1.62,{rz:PI/2,n:14});k.ring(.04,.006,'#f2c230',-.29,1.18,1.62,{ry:PI/2,...gd});k.box(.2,.02,.28,'#f4f7f8',.78,1.15,1.3,{ry:.3});k.box(.09,.012,.17,'#17181c',-1.25,1.16,1.55,{ry:-.4});

  // the Furbies: gold, jewelled, and a little alarmed
  k.group(-2.15,1.145,1.42,()=>{const F=(x,z,s,ry,c,g2)=>k.group(x,0,z,()=>{
     k.ball(.11,'#f2c230',0,.115,0,{s:[1,1.12,.92],n:20,...gd});k.ball(.075,'#fff6e0',0,.085,.052,{s:[.9,1.05,.72],n:16,rough:.3});for(const q of[-1,1]){k.slab([[-.03,0],[.03,0],[.036,.075],[0,.135],[-.03,.075]],.018,'#f2c230',q*.07,.195,-.01,{rz:-q*.5,...gd});k.slab([[-.017,.01],[.017,.01],[.02,.07],[0,.105],[-.017,.07]],.006,c,q*.071,.197,.008,{rz:-q*.5,glow:.5,rough:.08});
       k.ball(.033,'#fff',q*.036,.158,.083,{n:16,s:[1,1.05,.6]});k.ball(.022,c,q*.036,.157,.098,{n:14,s:[1,1,.5],rough:.05,glow:.35});k.ball(.012,'#17181c',q*.036,.157,.107,{n:10,s:[1,1,.5]});k.box(.05,.012,.02,'#f2c230',q*.036,.187,.094,{rz:q*.12,r:.004,...gd});k.ball(.03,'#fff6e0',q*.045,.012,.055,{s:[1,.6,1.5],n:12})}
     k.slab([[-.021,0],[.021,0],[0,-.028]],.024,'#f29a2a',0,.135,.098,{bevel:.004});
     for(let i=0;i<34;i++){const a=i*2.39996,v=-.25+1.15*(i/34),q=Math.sqrt(Math.max(0,1-v*v)),X=Math.cos(a)*q,Z=Math.sin(a)*q;if(Z>.45&&Math.abs(X)<.72)continue;k.ball(.0085,i%3?'#f7ffff':c,X*.111,.115+v*.124,Z*.103,{n:6,flat:1,glow:.7,rough:.05,cast:false})}
     k.ring(.012,.004,'#f2c230',0,.262,0,gd)},{s,ry});
    k.box(1.05,.03,.4,'#17181c',0,0,0,{r:.01});k.group(0,.03,0,()=>{F(-.33,.02,1,.28,'#2f7bff');F(0,-.02,1.2,0,'#ff4fa0');F(.34,.02,1,-.28,'#21c89a')});
    const p=[];for(let i=0;i<=24;i++){const a=i/24*PI;p.push([Math.cos(a)*.11,.12-Math.sin(a)*.065,.095+Math.sin(a)*.055])}k.tube(p,.007,'#f2c230',{n:6,seg:40,...gd})});
  k.group(5.4,0,2.6,()=>{k.box(.75,.12,.75,dk,0,0,0);k.cyl(.05,.05,1.3,'#d8dee2',0,.1,0,st);k.lathe([[.16,.0],[.22,.16],[.15,.3],[.09,.36],[.09,.5]],'#17181c',0,1.35,0);const p=[];for(let i=0;i<=20;i++){const a=i/20*PI;p.push([Math.cos(a)*.14,1.72-Math.sin(a)*.2,.05+Math.sin(a)*.17])}k.tube(p,.022,'#f2c230',{n:8,seg:40,...gd});gem(0,1.5,.24,.06,'#bfefff',.7)});
  k.group(8.6,0,.6,()=>{for(const x of[-1.1,0,1.1]){k.box(.85,.12,.8,'#24476b',x,.45,0,{r:.05});k.box(.85,.7,.1,'#24476b',x,.55,-.38,{r:.05,rx:-.1});for(const s of[-.38,.38])k.box(.05,.45,.6,'#d8dee2',x+s,0,0,st)}k.box(1.2,.4,.7,'#d8dee2',0,0,1.5,{alpha:.4});for(let i=0;i<3;i++)k.box(.32,.02,.42,['#c9202f','#24476b','#fff'][i],-.3+i*.3,.42,1.5,{ry:i*.5})});
  k.group(-10.0,0,-5.4,()=>{k.cyl(.3,.24,.5,'#f4f7f8',0,0,0);for(let i=0;i<7;i++)k.slab([[0,0],[.13,.5],[0,1.25],[-.13,.5]],.02,'#3f8f5a',0,.45,0,{ry:i*.9,rx:.42})});
  tidy(k,.05);
 },
 shots:[{at:[-1.4,1.35,-1],w:16,h:8.7,pw:7.2,ph:11.5,pat:[-.5,.9,0],yaw:-6,pitch:10},{at:[.22,1.31,1.4],w:.92,h:.62,yaw:4,pitch:10},{at:[-2.15,1.31,1.44],w:1.2,h:.72,yaw:8,pitch:9},{at:[-7.6,1.9,.6],w:4.6,h:4,yaw:-14,pitch:5}]},

/* Two places cut together: a condemned street on the West Side, and a playground across town. */
'west-side-story':{sky:['#5fa9d6','#ffe6b4'],fog:['#f3dcb2',40,120],hemi:['#eaf2f4','#a5704a',1.15],key:['#ffe4a8',2.9,[-10,17,13]],span:16,env:.36,
 build(k){const T=k.T,R=k.rnd(61),jean='#5d7ea6',chino='#c9b28a';
  // cracked asphalt, painted for games
  k.floor(60,40,'#a79d90',0,0,4,{rough:.95,tex:'road'});for(const[x,z,w,d]of[[-2.4,-1.6,9.6,.09],[-7.2,1.6,.09,6.5],[2.4,1.6,.09,6.5],[-2.4,1.2,3.6,.09],[-4.2,-.2,.09,2.8],[-.6,-.2,.09,2.8]])k.box(w,.006,d,'#f1e3b4',x,.004,z,{r:0,cast:false});k.ring(1.8,.045,'#f1e3b4',-2.4,.0,1.2,{rx:PI/2,s:[1,1,.12],cast:false,arc:PI});
  // the tenements that are left
  k.front(-9.4,-9,6.6,5,{c:'#a5503a',bays:3,escape:2.4,seed:4,trim:'#dcc7a4'});k.front(-2.9,-10,6.2,5,{c:'#c08a5e',bays:3,seed:8,trim:'#efe0c0'});k.box(5.6,2.2,.35,'#8f4636',3.1,0,-9.6,{tex:'brick',r:0});for(let i=0;i<9;i++)k.box(.6,.2+R()*.9,.35,'#8f4636',.6+i*.62,2.2,-9.6,{tex:'brick',r:0});k.tree(3.4,-11.5,6.2,'#7f9a52');k.front(9.6,-11,7,5,{c:'#b5694a',bays:3,seed:15,trim:'#e3cfa8'});k.front(16.4,-10,6.4,4,{c:'#9c5a44',bays:3,seed:18});k.front(-16,-10,6.4,4,{c:'#bd8a66',bays:3,seed:21});k.skyline(-32,{seed:9,h:19,c:['#c9b9a6','#bcae9f','#d3c3ab'],w:90});
  for(const[x,z,y]of[[-1.2,-12,17.6],[-11,-11,17.6]]){k.cyl(1.15,1.2,2.2,'#7a4a34',x,y+1.4,z,{tex:'wood'});k.cyl(.04,1.35,.9,'#4a3a34',x,y+3.6,z);for(const a of[-.8,.8])for(const b of[-.8,.8])k.box(.13,1.5,.13,'#3c3430',x+a,y,z+b)}
  // washing between the buildings
  k.tube([[-6.5,8.6,-8.7],[-3,8.1,-8.2],[.6,8.7,-8.9]],.018,'#4a4238',{seg:20,n:5});[['#f7efe0',.8,.95],['#d8483a',.6,.75],['#f7efe0',.55,1.1],['#4f8fb8',.7,.8],['#f0b43a',.55,.7],['#f7efe0',.85,.9]].forEach(([c,w,h],i)=>{const g=k.group(-5.4+i*1.0,8.27-Math.sin((i+1)/7*PI)*.06,-8.42,()=>k.box(w,h,.03,c,0,-h,0,{r:.01}),{live:1});k.anim(t=>g.rotation.x=Math.sin(t*1.2+i*.8)*.1)});

  // chain link, all the way across
  const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d');g.strokeStyle='#8d979c';g.lineWidth=5;g.lineCap='round';for(const o of[-64,0,64]){g.beginPath();g.moveTo(o,0);g.lineTo(o+64,64);g.moveTo(o+64,0);g.lineTo(o,64);g.stroke()}
  const link=(w,h)=>{const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/.2,h/.2);t.anisotropy=8;return new T.MeshStandardMaterial({map:t,alphaTest:.35,side:T.DoubleSide,metalness:.4,roughness:.5})};
  const fence=(x,z,w,h,ry=0)=>k.group(x,0,z,()=>{k.plane(w,h,link(w,h),0,h/2+.05,0);for(let i=0;i<=Math.round(w/2.4);i++)k.cyl(.045,.045,h+.1,'#8d979c',-w/2+i*w/Math.round(w/2.4),0,0,{n:10});for(const y of[.06,h*.5,h+.06])k.cyl(.03,.03,w,'#8d979c',0,y,0,{rz:PI/2,n:8})},{ry});
  fence(-2.6,-4.6,9.6,4.6);
  // the hoop
  k.group(-2.4,0,-3.6,()=>{k.cyl(.08,.1,3.3,'#6f7a80',0,0,-.5);k.cyl(.05,.05,.8,'#6f7a80',0,3.2,-.2,{rx:PI/2});k.box(1.8,1.15,.08,'#f4ead2',0,2.95,.12,{r:.02});k.box(.62,.05,.02,'#c9402f',0,3.62,.165,{r:0});k.box(.62,.05,.02,'#c9402f',0,3.2,.165,{r:0});for(const s of[-.3,.3])k.box(.05,.46,.02,'#c9402f',s,3.2,.165,{r:0});k.ring(.24,.022,'#d9662f',0,3.05,.43,{rx:PI/2})});
  // two Sharks who own the far end of the court
  k.fig(-5.7,-3.9,{h:1.76,ry:.35,top:'#5b2f6e',leg:'#23222a',skin:1,hair:'#1b1612',a1:[.1,.5,1.7],a2:[-.3,.4,.3],l1:[.35,.1],lean:-.1,knee:[.5,0]});k.fig(-4.6,-3.7,{h:1.82,ry:.1,top:'#8e2230',leg:'#23222a',skin:1,hair:'#1b1612',a1:[.6,-.3,1.5],a2:[.6,-.3,1.5],l1:[0,.12],l2:[0,.12]});

  // the leap: three of them, off the ground and staying there
  const jump=(x,y,z,o)=>k.group(x,y,z,()=>k.fig(0,0,{h:1.8,short:1,shoe:'#f4efe2',...o}));
  jump(-2.75,1.0,2.9,{ry:.12,top:'#f0b43a',leg:chino,skin:0,hair:'#8a5a2a',a1:[.1,2.15,.12],a2:[.1,1.75,.1],l1:[.1,.2],l2:[.1,1.5],knee:[1.15,0],twist:.1,look:.2,nod:-.25});
  jump(-.35,1.5,2.6,{ry:.05,top:'#d9542f',leg:jean,skin:0,hair:'#2a1c14',a1:[.1,2.15,.12],a2:[.1,1.75,.1],l1:[.1,.2],l2:[.1,1.55],knee:[1.2,0],twist:.08,look:.2,nod:-.25});
  jump(2.0,1.0,2.9,{ry:-.02,top:'#3f8fc4',leg:'#8a8468',skin:0,hair:'#4a2f1c',a1:[.1,2.15,.12],a2:[.1,1.75,.1],l1:[.1,.2],l2:[.1,1.45],knee:[1.15,0],twist:.06,look:.2,nod:-.25});
  // the hole, and the camera looking up out of it
  k.group(.1,0,5.2,()=>{k.box(1.9,.02,1.5,'#4a3426',0,.004,0,{r:0,cast:false});for(let i=0;i<30;i++){const a=i/30*PI*2;k.ball(.1+R()*.1,i%3?'#7a5a40':'#94714f',Math.cos(a)*1.05,.02,Math.sin(a)*.86,{n:6,flat:1,s:[1.2,.6,1]})}
    k.group(-.25,.3,-.15,()=>{k.box(.3,.34,.46,'#22262a',0,0,0,{r:.03});k.cyl(.085,.07,.24,'#30353a',0,.17,-.33,{rx:PI/2});k.cyl(.07,.07,.02,'#8fc4e8',0,.17,-.455,{rx:PI/2,rough:.05,glow:.3});for(const q of[-.12,.14])k.cyl(.15,.15,.09,'#30353a',0,.5,q,{rz:PI/2,n:22});k.box(.08,.1,.2,'#22262a',.0,.32,.28)},{rx:.42,ry:-.05});
    k.fig(.05,.5,{y:-.98,h:1.72,ry:PI-.1,top:'#e9e2d2',leg:'#4a4238',skin:0,hair:'#6a4a30',hat:'cap',hatc:'#5c6b4f',a1:[1.0,-.1,.9],a2:[1.0,.1,.7],lean:.2,nod:-.35})});
  k.group(1.95,0,5.4,()=>{k.cyl(.02,.02,1.0,'#8a6236',0,.1,0,{rz:.35});k.box(.24,.32,.04,'#8d979c',.18,-.05,0,{rz:.35})});

  // the platform with the paint
  k.group(-8.4,0,-1.2,()=>{const wd='#a47a4c';for(const x of[-1.7,1.7])for(const z of[-.6,.6])k.box(.14,4.7,.14,wd,x,0,z,{tex:'wood'});k.box(3.9,.12,1.6,wd,0,3.6,0,{tex:'wood'});for(const y of[4.6])k.box(3.6,.1,.08,wd,0,y,-.62);k.box(.08,4.2,.1,wd,-1.7,1.75,0,{rx:.3});k.box(4.2,.1,.08,wd,0,1.8,-.62,{rz:.0});for(const s of[-1,1])k.box(.08,4.6,.08,wd,s*.0,-.1,-.62,{rz:s*.82});
    const pot=c=>{k.cyl(.17,.14,.32,'#b9c0c2',0,-.6,.05,{n:18});k.cyl(.15,.15,.03,c,0,-.29,.05,{n:18});k.ring(.17,.012,'#8d979c',0,-.28,.05,{rx:PI/2})};
    k.fig(-.75,.1,{y:3.72,h:1.74,ry:.15,top:'#7a2348',leg:'#23222a',skin:1,hair:'#1b1612',a1:[1.35,.05,.3],a2:[1.35,.05,.3],lean:.25});k.fig(.85,.1,{y:3.72,h:1.78,ry:-.15,top:'#2b2a34',leg:'#5a4a3a',skin:1,hair:'#1b1612',a1:[1.35,.05,.3],a2:[1.35,.05,.3],lean:.25});
    // two buckets tipped, two long pours
    for(const[x,c]of[[-.72,'#ffe04a'],[.8,'#f4f0e4']]){k.group(x,4.72,.98,()=>{k.cyl(.2,.16,.36,'#b9c0c2',0,0,0,{rx:2.05,n:20});k.cyl(.17,.17,.02,c,0,-.09,.16,{rx:2.05,n:20,cast:false})});
     k.tube([[x,4.6,1.12],[x+.02,4.35,1.3],[x,3.6,1.42],[x-.02,2.6,1.46],[x,1.95,1.46]],.085,c,{n:9,seg:26,rough:.18});for(let i=0;i<9;i++)k.ball(.03+R()*.045,c,x+(R()-.5)*.8,1.7+R()*1.5,1.45+(R()-.5)*.6,{n:8,rough:.18})}
    // the two Jets who were told to stand there
    const hit=(x,c,o)=>k.fig(x,1.45,{h:1.76,short:1,shoe:'#f4efe2',...o,head(){k.ball(.15,c,0,.045,0,{s:[1,.9,1.02],half:1,rough:.18});for(let i=0;i<7;i++){const a=i*.9;k.cyl(.02,.028,.08+(i%3)*.05,c,Math.cos(a)*.13,-.05-(i%3)*.05,Math.sin(a)*.13,{n:8,rough:.18})}},more(){for(let i=0;i<13;i++){const a=i*.485,L=[.1,.26,.05,.34,.16][i%5];k.cyl(.03,.036,L,c,Math.cos(a)*.17,.36-L,Math.sin(a)*.115,{n:8,rough:.18})}k.ball(.2,c,0,.45,0,{s:[1.14,.62,.76],rough:.18});for(const s of[-1,1])k.ball(.085,c,s*.2,.47,0,{n:12,rough:.18})}});
    hit(-.72,'#ffe04a',{ry:.3,top:'#4f8a5c',leg:jean,skin:0,hair:'#4a2f1c',a1:[.3,.95,.9],a2:[.2,.9,1.0],l1:[.2,.12]});hit(.8,'#f4f0e4',{ry:-.2,top:'#c9662f',leg:chino,skin:0,hair:'#8a5a2a',a1:[.2,.8,1.1],a2:[.5,1.0,.7],l2:[.25,.12]});
    for(const[x,z,r,c]of[[-.8,1.6,.75,'#ffe04a'],[.85,1.6,.7,'#f4f0e4'],[-.2,2.2,.3,'#ffe04a'],[1.6,2.0,.22,'#f4f0e4'],[-1.6,2.0,.2,'#ffe04a']])k.cyl(r,r,.012,c,x,.006,z,{s:[1.2,1,.7],n:26,rough:.15,cast:false})});

  // a building half pulled down, with the wallpaper still up
  k.group(7.4,0,-3.4,()=>{const br='#a5503a',W=[['#e8a7a0','#d98a86'],['#9cc4b4','#7fae9c'],['#f0d48a','#e2bf68'],['#a9bfdc','#8ea8cc'],['#d9b6d4','#c79cc2'],['#c9d3a0','#b2bf84']];
    const cell=(cx,f,i,o)=>k.group(cx,f*3.0,0,()=>{const[a,b]=W[i];k.box(3.3,2.8,.12,a,0,.2,-2.4,{r:0});for(let q=0;q<9;q++)k.box(.13,2.8,.02,b,-1.45+q*.363,.2,-2.33,{r:0,cast:false});k.box(3.3,.16,.05,'#f4ead2',0,.2,-2.32,{r:0});k.box(3.3,.1,.05,'#f4ead2',0,2.75,-2.32,{r:0});k.box(3.4,.2,2.5,'#8a6a4c',0,0,-1.2,{r:0,tex:'wood'});for(let q=0;q<7;q++)k.box(.12,.14,.3+R()*.5,'#6e5238',-1.5+q*.5,.03,.1+R()*.15,{r:0});o?.()});
    const door=x=>{k.box(1.0,2.1,.08,'#f4ead2',x,.2,-2.3,{r:0});k.box(.82,1.98,.08,'#7a5a3e',x,.2,-2.27,{r:0});k.ball(.045,'#e0b040',x+.3,1.15,-2.2,{n:10})},fire=x=>{k.box(1.2,1.05,.24,'#f4ead2',x,.2,-2.24);k.box(.7,.7,.06,'#2a2420',x,.2,-2.1,{r:0});k.box(1.4,.1,.36,'#f4ead2',x,1.25,-2.2)},pic=(x,c)=>{k.box(.6,.75,.05,'#8a6236',x,1.5,-2.3);k.box(.46,.6,.03,c,x,1.57,-2.26,{r:0})};
    cell(-1.7,0,1,()=>{door(-.8);pic(.6,'#e2cf9a')});cell(1.7,0,2,()=>{fire(.2)});cell(-1.7,1,0,()=>{fire(.4);pic(-.95,'#7fa8b8')});cell(1.7,1,3,()=>{door(.7);k.box(.7,.5,1.4,'#f7f4ec',-.7,.2,-1.3,{r:.16});k.cyl(.02,.02,.5,'#b9c0c2',-.7,.6,-2.05,{n:8})});cell(1.7,2,4,()=>{pic(-.6,'#e0a070');door(.7)});cell(1.7,3,5,()=>{});
    // the party wall and its broken edge, stepping down
    for(const[x,h]of[[3.5,12.4],[0,9.1],[-3.5,6.1]]){k.box(.34,h,2.6,br,x,0,-1.25,{r:0,tex:'brick'});for(let i=0;i<5;i++)k.box(.34,.2+R()*.55,.5,br,x,h,-2.3+i*.5,{r:0,tex:'brick'})}
    k.box(7.3,6.1,.3,br,0,0,-2.65,{r:0,tex:'brick'});k.box(3.8,6.2,.3,br,1.75,6.1,-2.65,{r:0,tex:'brick'});for(let i=0;i<7;i++)k.box(.55,.2+R()*1.0,.3,br,-3.2+i*.5,6.1,-2.65,{r:0,tex:'brick'});for(let i=0;i<7;i++)k.box(.52,.15+R()*.7,.3,br,.1+i*.55,12.3,-2.65,{r:0,tex:'brick'});
    // rubble
    for(let i=0;i<130;i++){const a=R()*PI*2,q=Math.sqrt(R()),x=-.2+Math.cos(a)*q*3.7,z=1.1+Math.sin(a)*q*1.25,y=Math.max(0,(1-q)*.95+R()*.1-.05);k.box(.22+R()*.3,.12+R()*.14,.2+R()*.2,[br,'#b9674c','#d8c8ae','#8f4636'][i%4],x,y,z,{ry:R()*3,rx:R()*.7-.35,rz:R()*.7-.35,r:0})}k.ball(1.0,'#b89c80',-.2,-.15,1.1,{s:[3.3,.85,1.05],flat:1,n:12});for(const[x,z,a,b]of[[-1.6,1.3,.5,.4],[1.3,1.2,-.5,1.2],[2.6,1.5,.35,-.5]])k.box(2.4,.12,.2,'#8a6a4c',x,.75,z,{rz:a,ry:b,tex:'wood'})});
  // a fence made of the doors from inside
  ['#4f8a7c','#c9b28a','#a5402f','#e6dcc4','#3f6a8f','#8a5a3a'].forEach((c,i)=>k.group(10.6+i*.96,0,-.4-i*.02,()=>{k.box(.9,2.2+((i*7)%3)*.12,.08,c,0,0,0,{r:.01});for(const y of[.25,1.2])k.box(.6,.72,.03,c,0,y,.045,{r:.01});k.ball(.045,'#e0b040',.32,1.05,.08,{n:10})}));

  // the wardrobe table: new clothes made to look ten years old
  k.group(5.75,0,2.9,()=>{k.box(2.3,.07,.9,'#b98f5e',0,.78,0,{tex:'wood'});for(const x of[-1,1])for(const z of[-.34,.34])k.box(.07,.78,.07,'#8a6236',x,0,z);
    // sneakers, in pairs, at three stages of wear
    const shoe=(x,z,ry,c,sole,lace)=>k.group(x,.85,z,()=>{k.slab([[-.17,0],[.17,0],[.185,.03],[.15,.06],[.08,.075],[.03,.112],[-.06,.112],[-.1,.1],[-.165,.125],[-.18,.06]],.07,c,0,.03,-.035,{bevel:.012});k.box(.39,.036,.115,sole,.002,0,0,{r:.016});k.box(.385,.008,.118,'#b8392f',.002,.02,0,{r:.003});k.ball(.052,sole,.145,.032,0,{s:[1,.72,1.02],half:1,n:18});k.ball(.05,'#2a2420',-.075,.142,0,{s:[1.3,.22,.72],n:16});for(let i=0;i<4;i++)k.box(.013,.012,.078,lace,.035+i*.024,.143-i*.0145,0,{rz:-.6,r:.004});for(const q of[-1,1])k.tube([[.02,.15,0],[.0,.175,q*.03],[.03,.165,q*.055],[.025,.15,q*.01]],.005,lace,{n:5,seg:14})},{ry,s:1.18});
    [['#f7f2e4','#ffffff','#ffffff'],['#3b5f94','#efe6cf','#f7f2e4'],['#a9977c','#c9b896','#8a7a62']].forEach(([a,b,c],i)=>{const x=-.82+i*.62;shoe(x,.24,.12,a,b,c);shoe(x+.1,-.03,.2,a,b,c)});
    // dye, a brush, and a pair of jeans being aged
    for(const[x,z,c]of[[.86,-.22,'#6a4a30'],[.98,.05,'#4a5f7a']]){k.cyl(.075,.07,.13,'#d8dee0',x,.85,z,{n:18});k.cyl(.066,.066,.01,c,x,.975,z,{n:18})}k.box(.2,.02,.035,'#a47a4c',.72,.86,.3,{ry:.5});k.box(.06,.03,.05,'#4a3426',.61,.855,.36,{ry:.5});
    k.box(2.6,.06,.06,'#8a6236',0,2.1,-.5);for(const x of[-1.25,1.25])k.box(.07,2.1,.07,'#8a6236',x,0,-.5);
    [['#5d7ea6','#86a3c4'],['#4a6890','#7f9cbc'],['#c9b28a','#ded0ae']].forEach(([c,f],i)=>k.group(-.78+i*.78,2.08,-.5,()=>{k.box(.44,.24,.09,c,0,-.26,0,{r:.03});for(const s of[-1,1]){k.box(.2,.78,.09,c,s*.115,-1.0,0,{r:.035,rz:s*.03});k.box(.12,.2,.01,f,s*.12,-.72,.048,{r:.004,cast:false});k.box(.21,.07,.1,f,s*.125,-1.0,0,{r:.02})}k.box(.45,.05,.1,f,0,-.06,0,{r:.012});for(const s of[-1,1])k.box(.035,.08,.03,'#e6c98a',s*.16,-.03,.03)},{ry:(i-1)*.12}))});
  k.fig(7.35,2.5,{h:1.68,ry:-.75,top:'#e7dcc6',dress:'#5c7a6e',skin:0,hair:'#8a5a2a',bun:1,a1:[.9,.0,.7],a2:[1.0,.1,.6],lean:.12});
  // the neighbours, watching from behind the line
  k.crowd([[-13,-4.5,.6],[-12,-5.2,.5],[4.6,-6.4,0],[11.8,-5.6,-.3],[-12.4,-3.4,.8]],{seed:19});k.hydrant(3.4,-2.2);
  tidy(k);
 },
 shots:[{at:[-.6,4.5,-.6],w:20.5,h:10.4,pw:9.4,ph:13.6,pat:[.3,3.9,-.6],yaw:-3,pitch:4},{at:[-.3,1.95,3.2],w:6.6,h:4.1,pw:6.9,ph:5,pat:[-.3,1.75,3.2],yaw:3,pitch:-2},{at:[-8.4,2.9,.2],w:4.6,h:5.6,yaw:10,pitch:1},{at:[5.65,1.3,2.8],w:2.15,h:1.8,yaw:-5,pitch:12}]},
};
