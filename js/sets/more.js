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
};
