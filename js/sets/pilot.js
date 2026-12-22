const PI=Math.PI;
export default {
/* The step street, Highbridge. Wet, grey, one burst of colour. */
'joker':{sky:['#7f97ab','#dfd3bd'],fog:['#c9c8bd',34,95],hemi:['#c8d8e6','#6a5a4a',1.15],key:['#ffe0b0',2.6,[14,22,16]],span:18,env:.4,
 build(k){const st='#a9a49a',edge='#8d887e',wall='#7d776d';
  k.street(60,14,{wet:1,c:'#4a4e55',z:9.2});k.box(60,.18,3,'#a5a29a',0,0,1.3);
  const W=6.4;let y=.18,z=0;
  for(let f=0;f<4;f++){for(let s=0;s<11;s++){k.box(W,.18,1,st,0,y,z-.5,{r:.02});k.box(W,.03,.06,edge,0,y+.16,z-.02,{r:0});y+=.18;z-=.36}
   k.box(W,.2,2.2,st,0,y-.18,z-1.0,{r:.02});z-=1.9}
  const rise=y/-z;
  for(const s of[-1,1]){k.slab([[0,0],[0,1.1],[-z,1.1+y],[-z,0]],.5,wall,s*(W/2+.25)+.25,0,.1,{ry:PI/2,s:[1,1,1]});
   // handrails
   for(const x of[s*(W/2-.25),s*.75]){k.tube([[x,1.15,0],[x,1.05+y,z]],.045,'#2b4b42',{straight:1});k.tube([[x,.7,0],[x,.6+y,z]],.03,'#2b4b42',{straight:1});for(let i=0;i<=16;i++)k.cyl(.032,.032,1.0,'#2b4b42',x,.1+y*i/16,z*i/16,{n:8})}
   k.lamp(s*3.6,-7.2,{h:7.2,c:'#2f3a36'})}
  k.front(-9.4,-1,11,5,{c:'#8a4535',base:1.2,seed:4,trim:'#cbbda6',d:22,escape:3.4,lit:.08});
  k.front(9.6,-1,11.4,5,{c:'#b08d64',base:1.4,seed:9,trim:'#e2d5bd',d:22,lit:.1,escape:3.2});
  k.front(-8,-26,12,6,{c:'#6f4a3f',seed:2,d:6,base:8});k.front(7,-27,14,5,{c:'#94705a',seed:12,d:6,base:9});k.front(0,-40,22,7,{c:'#7a6b66',seed:3,d:5,base:8});
  // the man in the red suit, mid-kick
  const fy=.18*12+.2,fz=-.36*11-.9;
  k.group(.1,fy,fz,g=>{k.fig(0,0,{h:1.8,top:'#a3231d',leg:'#a3231d',coat:'#a3231d',shirt:'#e3a92c',tie:'#1f6b5c',hair:'#2f8a4a',long2:1,skin:'#f1efe8',a1:[1.0,1.25,.9],a2:[-.5,1.5,1.2],l1:[.95,.12],l2:[-.12,.02],knee:[.55,.05],lean:-.16,twist:.35,shoe:'#5a3a22',head(){k.ball(.03,'#c5291f',0,-.01,.128,{n:10});k.box(.085,.022,.03,'#c5291f',0,-.075,.105,{r:.008});for(const s of[-1,1])k.slab([[0,.045],[.022,0],[0,-.045],[-.022,0]],.012,'#2f63a8',s*.05,.032,.108,{ry:s*.35})}});k.anim(t=>{g.rotation.y=Math.sin(t*1.7)*.22;g.position.y=fy+Math.abs(Math.sin(t*1.7))*.06})},{live:1});
  k.sack(-2.6,.9);k.sack(-2.1,1.25,.85);k.bin(2.7,1.3);k.hydrant(4.4,1.6,'#3a3f43');k.box(.5,.01,.35,'#e9e3d2',-.9,.19,1.5,{ry:.4});k.box(.4,.01,.3,'#d8cfb8',1.6,.19,2,{ry:-.7});
  k.car(-9.5,5.2,{c:'#5c6b63'});k.car(8.8,5.1,{c:'#a58b5a',ry:PI});
  k.sign('W 167 ST',1.3,.32,{bg:'#0f6b46',x:4.9,y:3.3,z:2.0});k.cyl(.05,.05,3.5,'#555b5e',4.9,.1,1.9);
 },
 shots:[{at:[0,3.1,-4],w:11.5,h:8.4,pw:7,ph:9.6,pat:[0,3.6,-4],yaw:-9,pitch:0},{at:[.1,3.45,-4.7],w:2.4,h:1.9,yaw:14,pitch:3},{at:[.12,2.62,-4.5],w:1,h:.75,yaw:16,pitch:6},{at:[0,4.2,-9],w:9,h:9,yaw:-30,pitch:16}]},

/* Hook & Ladder 8, North Moore St, dusk. */
'ghostbusters':{sky:['#142a55','#e08d6b'],fog:['#b87d78',40,120],hemi:['#7d98d6','#5a4038',1.0],key:['#ffb27c',2.0,[-16,13,15]],rim:['#7fb0ff',.9,[12,14,-12]],span:17,env:.35,
 build(k){const br='#a2432f',tr='#d9c9ac';
  k.street(70,15,{z:9.4,c:'#41454f'});k.box(70,.16,3.4,'#b0aca4',0,0,.2+.0);k.box(5.4,.02,3.5,'#8c8982',0,.155,.25,{r:0});
  // the firehouse
  const w=8.4,h=13.4;k.group(0,0,-1.4,()=>{
   k.box(w,h,9,br,0,0,-4.5,{r:.02,tex:'brick'});for(const s of[-1,1]){for(let i=0;i<13;i++)k.box(.95,.62,.22,i%2?br:tr,s*(w/2-.45),.2+i*1.0,.05,{r:.03});}
   k.box(w+.1,.5,.4,tr,0,4.55,.1);k.box(w+.3,.18,.6,tr,0,5.05,.12);
   k.box(4.6,4.2,.3,tr,0,.1,.02);k.box(4.0,3.85,.2,'#2a1512',0,.1,.12,{r:0});
   for(const s of[-1,1])k.group(s*1.98,.1,.24,()=>{for(let c=0;c<2;c++){k.box(.93,3.75,.09,'#b8261d',-s*(.5+c*.97),0,0);for(let r=0;r<3;r++)k.box(.62,r?0.85:1.0,.05,r==2?'#ffd894':'#8f1b14',-s*(.5+c*.97),.25+r*1.18,.04,r==2?{glow:.5,glowColor:'#ff9226'}:{})}},{ry:s*.0});
   k.box(1.15,2.5,.16,'#6d1611',-3.15,.1,.1);k.box(.7,.8,.1,'#ffd894',-3.15,1.55,.16,{glow:.5,glowColor:'#ff9226'});k.box(1.3,1.9,.16,tr,3.1,1.1,.04);k.box(1.02,1.6,.08,'#ffd894',3.1,1.24,.12,{glow:.5,glowColor:'#ff9226'});
   k.sign('HOOK & LADDER  8',4.8,.5,{bg:'#efe6d1',fg:'#8c1d16',x:0,y:4.8,z:.36,res:300});
   for(let f=0;f<2;f++){const y=5.5+f*3.45;for(const x of[-2.75,0,2.75]){const ww=x?1.35:2.3;k.box(ww+.36,2.6,.2,tr,x,y,.02);if(f){k.cyl(ww/2+.18,ww/2+.18,.2,tr,x,y+2.5,.02,{rx:PI/2});}k.box(ww,2.35,.1,(f+x)%2?'#223248':'#ffcf80',x,y+.12,.12,(f+x)%2?{rough:.2}:{glow:.5,glowColor:'#ff9226'});if(f)k.cyl(ww/2,ww/2,.1,'#223248',x,y+2.42,.12,{rx:PI/2,rough:.2});k.box(ww,.08,.08,tr,x,y+1.3,.18);k.box(.08,2.35,.08,tr,x,y+.12,.18);k.box(ww+.6,.2,.4,tr,x,y-.18,.12)}}
   k.box(w+.7,.4,1.0,tr,0,h-.35,.2);k.box(w+.3,.5,.6,'#b9a683',0,h-.8,.1);for(let i=0;i<12;i++)k.box(.24,.5,.7,tr,-3.85+i*.7,h-.8,.15);k.box(3.2,.9,.4,tr,0,h+.03,.1);k.sign('1903',1.4,.6,{fg:'#8c1d16',x:0,y:h+.5,z:.32});
   k.cyl(.04,.04,4.4,'#d9d4c4',2.9,7.6,1.4,{rx:.85});const flag=k.group(2.9,8.9,2.95,()=>{for(let i=0;i<7;i++)k.box(.03,.115,1.5,i%2?'#f2efe6':'#c22a28',0,-.115*i,-.75,{r:0});k.box(.04,.46,.62,'#26407c',0,-.35,-1.19,{r:0})},{live:1,ry:PI/2-1.4});k.anim(t=>flag.rotation.y=PI/2-1.5+Math.sin(t*1.3)*.12);
   for(const s of[-1,1]){k.box(.18,.4,.3,'#22262a',s*2.7,3.7,.3);k.ball(.2,'#ffe2a6',s*2.7,3.55,.45,{glow:2.2});k.light(s*2.7,3.4,1.5,'#ffbf73',16,9)}});
  k.front(-9.5,-1.2,10.4,6,{c:'#59483f',base:4,seed:3,lit:.35,d:9,trim:'#8d7a68',more(){for(const x of[-3.2,0,3.2])k.box(2.6,3,.1,'#26313d',x,.3,.05,{rough:.2})}});
  k.front(10.4,-1.2,12,5,{c:'#c7b295',base:4.4,seed:8,lit:.4,d:9,trim:'#ede2ca',more(){for(const x of[-3.8,0,3.8]){k.box(2.9,3.3,.1,'#ffcf86',x,.4,.05,{glow:.5});k.cyl(.2,.2,4.2,'#ede2ca',x-1.9,.1,.25)}},tex:'stone'});
  k.front(-3,-17,20,11,{c:'#4c5468',seed:5,lit:.3,d:5,cornice:0,trim:'#5b6377'});k.front(16,-21,14,14,{c:'#434d66',seed:6,lit:.35,d:5,cornice:0,trim:'#535d77'});
  // the old white hearse with red fins
  k.group(-.6,0,5.0,()=>{k.car(0,0,{c:'#ece9e0',wagon:1,l:6.3,on:1,more(){for(const s of[-1,1]){k.slab([[-3.2,.95],[-3.35,1.5],[-1.2,1.02]],.1,'#b8201a',0,0,s*.84-.05,{bevel:.02,rough:.3});k.box(4.6,.1,.03,'#b8201a',0,.8,s*.93)}
    k.box(3.2,.08,1.3,'#c9ced2',-1.1,1.74,0,{metal:.8,rough:.3});k.cyl(.24,.24,1.7,'#8d959b',-2.0,2.06,-.35,{rz:PI/2,metal:.8,rough:.3});k.box(.9,.4,.6,'#3a4148',-.7,1.8,.2);k.cyl(.22,.22,.5,'#d8b13a',-1.7,1.82,.35);k.ring(.28,.05,'#8d959b',-.1,2.15,-.2,{ry:.6,metal:.8});k.cyl(.12,.14,.2,'#3a78ff',.35,1.78,.3,{glow:2.4});k.cyl(.12,.14,.2,'#3a78ff',.35,1.78,-.3,{glow:2.4});k.tube([[-2.4,2,.1],[-1.6,2.35,.4],[-.9,2.1,.3],[-.4,2.2,0]],.05,'#e8c23a')}})},{ry:-.12});
  const bl=k.light(-.2,2.6,5.6,'#4f86ff',14,8);k.anim(t=>bl.intensity=8+8*Math.max(0,Math.sin(t*7)));
  // the crew, tan overalls and packs
  const crew=(x,z,ry,h,o)=>k.fig(x,z,{h,ry,top:'#b9a27a',leg:'#b9a27a',shoe:'#22201e',belt:'#3b3a36',a1:[.7,.2,.9],a2:[.35,.25,.6],...o,more(){k.box(.36,.55,.16,'#2c2f33',0,.02,-.2);k.cyl(.12,.12,.06,'#4a4f55',0,.03,-.3,{rx:PI/2});k.box(.08,.08,.05,'#e23b2a',.1,.42,-.29,{glow:1.4});k.tube([[.12,.1,-.2],[.35,-.1,0],[.3,.1,.25]],.016,'#17181a')},hold1(){k.cyl(.022,.03,.55,'#2c2f33',0,-.36,.12,{rx:1.3});k.ball(.03,'#ff9a3c',0,-.16,.42,{glow:3})}});
  crew(3.3,4.6,-.5,1.8,{hair:'#4a3524',skin:0});crew(4.4,3.7,-.8,1.84,{hair:'#3a2a1e',skin:0});crew(5.5,4.7,-1.0,1.84,{hair:'#7a5a34',skin:0});
  // the green one
  const gh=k.group(-5.3,3.0,4.4,()=>{const g={alpha:.88,glow:.75,rough:.3},c='#7ed957';k.ball(.72,c,0,0,0,{...g,s:[1.05,.95,.9]});k.lathe([[0,-1.5],[.12,-1.2],[.34,-.75],[.62,-.3],[.66,0]],c,0,0,0,{...g,s:[1,1,.85]});k.ball(.36,'#39203a',.05,-.18,.45,{s:[1.15,.72,.6]});k.box(.5,.09,.08,'#fff8e3',.05,-.03,.63);k.box(.36,.08,.08,'#fff8e3',.05,-.4,.6);for(const s of[-1,1]){k.ball(.15,'#fffdf2',s*.2,.36,.5);k.ball(.06,'#b3261e',s*.19,.36,.63);k.tube([[s*.62,-.05,.2],[s*.98,.1,.45],[s*.95,.42,.6]],.1,c,g);k.ball(.14,c,s*.95,.46,.62,g)}k.light(0,0,1.2,'#8dff5c',12,7)},{live:1,ry:.45});k.anim(t=>{gh.position.y=3+Math.sin(t*1.6)*.28;gh.rotation.z=Math.sin(t*1.1)*.12});
  k.group(-1.9,4.35,-.5,()=>{k.cyl(.035,.035,1.3,'#1d2024',0,1.15,.1,{rx:PI/2});for(const z of[-.2,.4])k.cyl(.014,.014,.42,'#1d2024',0,.72,z);k.cyl(.7,.7,.09,'#f3efe2',0,.05,.1,{rz:PI/2,n:36});k.ring(.7,.05,'#1d2024',0,.05,.1,{ry:PI/2});for(const s of[-1,1])k.slab([[-.3,-.42],[-.34,.1],[-.2,.4],[0,.48],[.2,.4],[.34,.1],[.3,-.42],[.15,-.3],[0,-.42],[-.15,-.3]],.03,'#9cc7d6',s*.05,.05,.1,{ry:s*PI/2});for(const s of[-1,1])for(const q of[-.1,.1])k.ball(.05,'#1d2024',s*.085,.2,.1+q,{s:[.4,1.4,1]})});k.hydrant(-3.4,1.3);k.lamp(6.4,1.4,{on:14});k.box(3.4,.02,.18,'#e8e4d6',-6,.01,7.6,{r:0});k.box(3.4,.02,.18,'#e8e4d6',4,.01,7.6,{r:0});
 },
 shots:[{at:[0,4.7,.5],w:17,h:11.6,pw:9.6,ph:14,pat:[-.2,5.8,.5],yaw:13,pitch:3},{at:[0,6.9,-1],w:12,h:14,yaw:-22,pitch:-2},{at:[-1.6,4.9,0],w:3.4,h:2.6,yaw:-24,pitch:-6},{at:[-.6,1.4,5],w:7,h:3.2,yaw:26,pitch:11}]},

/* The table at Katz's. Warm tile, neon, one very good sandwich. */
'when-harry-met-sally':{sky:['#5b3a26','#8a5a38'],fog:['#8a5a38',30,70],hemi:['#ffe4bd','#6b4028',1.25],key:['#ffe2b4',2.3,[7,13,11]],span:12,env:.4,
 build(k){k.floor(40,30,'#b98d62',0,0,0,{rough:.5});for(let i=-12;i<12;i++)for(let j=-8;j<8;j++)if((i+j)&1)k.box(.98,.012,.98,'#7a4a30',i+.5,0,j+.5,{r:0,cast:false,rough:.45});
  k.box(40,9,.4,'#d9b27c',0,0,-7);k.box(40,2.2,.5,'#7a4428',0,0,-6.95,{tex:'tile'});k.box(40,.16,.6,'#a5673d',0,2.2,-6.9);k.box(40,.5,14,'#e8d3a8',0,7.4,-1,{cast:false});
  // counter, glass case, salamis
  k.group(-5.4,0,-5,()=>{k.box(9,1.15,1.3,'#8e2b20',0,0,0);k.box(9.1,.1,1.5,'#d8dcdc',0,1.15,0,{metal:.6,rough:.3});k.box(8.8,.8,.05,'#cfe6ea',0,1.25,.6,{alpha:.3,rough:.1});k.box(8.8,.05,.8,'#d8dcdc',0,2.05,.25,{metal:.6,rough:.3});for(let i=0;i<8;i++)k.ball(.3,i%3?'#8a3b2c':'#c46a4c',-3.8+i*1.08,1.4,.1,{s:[1.4,.65,.9]});
   k.cyl(.04,.04,9,'#c9ced2',0,3.9,-.6,{rz:PI/2,metal:.9,rough:.3});for(let i=0;i<17;i++){k.cyl(.012,.012,.3,'#e8dcc0',-4.1+i*.51,3.6,-.6);k.cyl(.11,.13,.95+(i%3)*.18,i%2?'#7d2a22':'#93402e',-4.1+i*.51,2.62-(i%3)*.18,-.6,{n:12});}
   k.fig(-1.6,-.9,{top:'#f4f1e8',leg:'#333',hat:'cap',hatc:'#f4f1e8',a1:[.9,.1,.7],a2:[.9,.1,.7],skin:1});k.fig(2,-.9,{top:'#f4f1e8',hat:'cap',hatc:'#f4f1e8',a1:[.6,.2,.9],a2:[.9,.1,.5]})});
  const neon=(t,x,y,w,h,c,o={})=>k.sign(t,w,h,{fg:c,x,y,z:-6.72,lit:1.5,...o});
  k.box(4.6,1.3,.12,'#2a1a18',5.2,5.1,-6.75);neon('PASTRAMI',5.2,5.78,4.2,1.1,'#ff6a4d',{z:-6.66});k.light(5.2,5.4,-5.8,'#ff5c40',12,7);
  k.sign(['SEND A SALAMI','TO YOUR BOY IN THE ARMY'],4.4,1.25,{bg:'#f1e6c8',fg:'#a5231c',x:-1.2,y:5.9,z:-6.7});k.sign('CUTTERS',1.6,.5,{bg:'#a5231c',x:-7,y:4.7,z:-6.6});
  for(let i=0;i<15;i++){const x=1.6+(i%8)*1.02,y=i<8?3.95:2.75;if(x>9.8)continue;k.box(.72,.92,.06,'#2c1b14',x,y-.0,-6.72);k.box(.56,.74,.04,['#c9b590','#a88c6a','#d7c9ad','#8f7a63'][i%4],x,y+.09,-6.67);k.ball(.13,'#5a4434',x,y+.55,-6.64,{s:[1,1.15,.2]});k.ball(.24,'#3a2c26',x,y+.2,-6.64,{s:[1,.65,.12]})}
  // our table
  const table=(x,z,o={})=>k.group(x,0,z,()=>{k.box(o.w||1.7,.07,1.05,'#d8a868',0,.74,0,{rough:.4});k.box((o.w||1.7)+.04,.05,1.09,'#c9ced2',0,.735,0,{metal:.8,rough:.3});k.cyl(.05,.05,.72,'#c9ced2',0,0,0,{metal:.8,rough:.3});k.cyl(.33,.36,.05,'#2a2a2c',0,0,0);o.more?.()},{ry:o.ry||0});
  const chair=(x,z,ry,c='#7a3b24')=>k.group(x,0,z,()=>{for(const a of[-.19,.19])for(const b of[-.19,.19])k.cyl(.022,.022,b<0?.98:.46,'#4a2818',a,0,b,{n:8});k.box(.46,.06,.46,c,0,.45,0);k.box(.44,.26,.05,c,0,.74,-.2)},{ry});
  const plate=(x,z,f)=>k.group(x,.81,z,()=>{k.cyl(.17,.12,.025,'#f7f4ea',0,0,0,{rough:.3});f?.()});
  const sandwich=()=>{for(const s of[-1,1])k.group(s*.055,.02,0,()=>{k.box(.09,.022,.16,'#c08a4e',0,.0,0,{r:.01});for(let i=0;i<6;i++)k.box(.092,.014,.15-.004*i,i%2?'#a8473a':'#c0604c',.002*(i%2),.022+i*.014,.003*(i%3),{r:.005,ry:(i%3-1)*.06});k.box(.09,.022,.16,'#c08a4e',0,.107,0,{r:.01})},{rz:s*.07,ry:s*.2})};
  table(0,1,{w:1.35,more(){plate(-.36,.1,sandwich);plate(.36,.06,()=>{for(let i=0;i<9;i++)k.ball(.045,i%2?'#6fa04b':'#8dbb5f',Math.cos(i*2.3)*.07,.045,Math.sin(i*2.3)*.07,{n:7,flat:1});for(let i=0;i<4;i++)k.ball(.03,'#d64a34',Math.cos(i*1.7)*.08,.07,Math.sin(i*1.7)*.08,{n:8})});
   for(const[x,z,c]of[[-.08,-.28,'#5a2f16'],[.14,.32,'#5a2f16']]){k.cyl(.042,.034,.15,'#dff0f2',x,.81,z,{alpha:.4,rough:.05});k.cyl(.037,.031,.11,c,x,.815,z,{rough:.2})}
   k.cyl(.025,.03,.12,'#d8a21e',.02,.81,.02);k.cyl(.012,.02,.05,'#d8a21e',.02,.93,.02);k.cyl(.03,.032,.12,'#a5231c',.1,.81,-.05);k.box(.1,.09,.07,'#c9ced2',-.02,.81,-.42,{metal:.8,rough:.3});k.box(.1,.004,.17,'#e98a3a',.3,.812,.38,{ry:.3,r:0});k.group(.3,.819,.38,()=>k.sign(['KATZ’S','0247'],.095,.16,{fg:'#18222f',rx:-PI/2,x:0,y:0,z:0,res:3000,depth:0}),{ry:.3});for(let i=0;i<3;i++)k.ball(.035,'#5c8a3c',-.18+i*.03,.83,.3+i*.03,{s:[1.7,.7,.7],n:10})}});
  chair(-1.05,1,PI/2);chair(1.05,1,-PI/2);
  k.fig(-.98,1,{y:.5,sit:1,ry:PI/2,h:1.76,top:'#e9dfc6',leg:'#4a5568',shirt:'#7b8794',hair:'#3a2a20',curl:1,a1:[.75,.05,.85],a2:[.7,.1,1.0],look:.0,lean:-.05});
  const her=k.fig(.98,1,{y:.5,sit:1,ry:-PI/2,h:1.66,live:1,top:'#8f9c7c',leg:'#5b4a3f',hair:'#d9a94e',long2:1,curl:1,a1:[.9,.35,.6],a2:[1.9,.5,.7],nod:-.42,lean:-.12});k.anim(t=>{her.rotation.z=Math.sin(t*2.3)*.025});
  // the other table: the one with the line
  table(3.7,-1.5,{ry:.2,more(){plate(-.3,.1,sandwich);plate(.3,-.1);k.cyl(.04,.034,.14,'#e9dfc6',0,.81,.2)}});chair(4.75,-1.7,-PI/2+.2);chair(2.6,-1.2,PI/2+.2);
  k.fig(4.7,-1.7,{y:.5,sit:1,ry:-PI/2-.3,h:1.6,top:'#5c6f93',leg:'#3d3a45',hair:'#c9c2b8',bob:1,a1:[.6,.1,.9],a2:[1.0,.1,1.0],look:-.35});k.fig(2.65,-1.2,{y:.5,sit:1,ry:PI/2,top:'#7a5a44',hair:'#8d8a86',a1:[.7,.1,.8],a2:[.7,.1,.8],look:-.4});
  table(-3.9,.0,{ry:-.15,more(){plate(-.3,0,sandwich)}});chair(-4.9,.1,PI/2);k.fig(-4.85,.1,{y:.5,sit:1,ry:PI/2,top:'#3f5d4c',hair:'#222',skin:2,a1:[.8,.1,.9],a2:[.8,.1,.9],look:-.6});chair(-2.9,-.1,-PI/2);k.fig(-2.95,-.1,{y:.5,sit:1,ry:-PI/2,top:'#b5533c',hair:'#4a2a1c',long2:1,a1:[.7,.1,.9],a2:[.7,.1,.9],look:.6});
  k.group(0,3.6,1,()=>{k.tube([[0,3.8,0],[0,.6,0]],.02,'#22201e',{straight:1});k.lathe([[.08,.6],[.16,.5],[.5,.12],[.52,.06]],'#2f6b52',0,0,0);k.ball(.12,'#fff2cc',0,.14,0,{glow:3})});k.light(0,3.5,1.2,'#ffdca0',30,9);
  k.group(0,3.2,1,()=>{k.box(.02,.5,.02,'#22201e',0,0,0,{r:0});k.box(.5,.34,.02,'#f1e6c8',0,-.3,0);},{});k.sign(['WHERE HARRY','MET SALLY'],.48,.3,{fg:'#a5231c',x:0,y:3.07,z:1.02,res:700});
 },
 shots:[{at:[0,1.75,.2],w:7.4,h:4.6,pw:4.3,ph:5.9,pat:[0,2,.6],yaw:-6,pitch:7},{at:[0,3.05,1],w:1.3,h:.9,yaw:8,pitch:-4},{at:[.3,.83,1.36],w:.55,h:.4,yaw:-12,pitch:38},{at:[-1.2,5.6,-6.7],w:5.4,h:2.6,yaw:14,pitch:-10}]},
};
