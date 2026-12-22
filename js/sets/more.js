const PI=Math.PI,amber={glow:.5,glowColor:'#ff9226'};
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
 },
 shots:[{at:[0,4.4,-1],w:21.5,h:10.6,pw:9.8,ph:14,pat:[4.0,5.0,-1],yaw:-5,pitch:4},{at:[6.95,2.0,3.0],w:2.1,h:1.8,yaw:14,pitch:3},{at:[-6.68,1.40,2.3],w:1.02,h:.74,yaw:10,pitch:27},{at:[0,4.0,-2.6],w:3.7,h:2.9,yaw:0,pitch:0}]},
};
