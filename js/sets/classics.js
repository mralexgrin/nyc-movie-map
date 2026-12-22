const PI=Math.PI,amber={glow:.5,glowColor:'#ff9226'};
export default {
/* 1933, so the light is silver. */
'king-kong':{sky:['#6f7680','#dfe1e2'],horizon:.75,fog:['#c9cccf',40,190],hemi:['#eef1f4','#5f6266',1.1],key:['#ffffff',2.7,[-14,18,14]],rim:['#ffffff',1.2,[14,10,-12]],span:16,env:.35,
 build(k){const st='#b9bcbf',lt='#d6d8da',dk='#84888d';
  k.floor(400,400,'#8b9096',0,-62,0);const R=k.rnd(11);for(let i=-9;i<10;i++)for(let j=-14;j<3;j++){if(Math.abs(i)<1&&j>-2&&j<1)continue;const h=14+R()*30+(R()<.12?16:0);k.box(7.6,h,7.6,['#9ba0a6','#a9aeb3','#8d9299','#b5b9bd'][R()*4|0],i*10.5,-62,j*10.5-2,{r:0,cast:false});k.box(4,h*.12+1,4,'#a3a8ad',i*10.5,-62+h,j*10.5-2,{r:0,cast:false})}
  // crown of the tower
  const tier=(w,h,y)=>{k.box(w,h,w,st,0,y,0,{r:.03,tex:'stone'});const n=Math.round(w/1.5);for(const a of[0,1,2,3])k.group(0,0,0,()=>{for(let i=0;i<n;i++){const x=(i+.5)*w/n-w/2;k.box(.7,h-.6,.1,'#4a4e54',x,y+.2,w/2,{r:0});k.box(.12,h,.22,lt,x+w/n/2,y,w/2,{r:.02});for(let q=1;q<h/1.6;q++)k.box(.7,.4,.12,dk,x,y+q*1.6,w/2,{r:0})}},{ry:a*PI/2});k.box(w+.4,.3,w+.4,lt,0,y+h,0)};
  tier(15,30,-34);tier(11.5,7,-4);tier(8.4,3.4,3.2);
  k.cyl(2.7,3.0,1,lt,0,6.8,0,{n:16});k.cyl(2.0,2.2,7.2,st,0,7.6,0,{n:16});for(let i=0;i<8;i++){const a=i*PI/4;k.box(.5,7.6,.9,lt,Math.sin(a)*2.15,7.6,Math.cos(a)*2.15,{ry:a});k.box(.7,5.6,.1,'#4a4e54',Math.sin(a+PI/8)*2.1,8.4,Math.cos(a+PI/8)*2.1,{ry:a+PI/8})}
  k.cyl(1.7,2.3,.5,lt,0,15.2,0,{n:16});k.cyl(1.2,1.6,1.3,dk,0,15.7,0,{n:16});k.ball(1.2,lt,0,17,0,{half:1});k.cyl(.1,.2,3.6,dk,0,18.1,0);
  // Kong, one arm round the mast
  const fur='#2b2a2b',fl='#3a393a';const g=k.group(1.5,10.6,1.9,()=>{
   k.ball(1.75,fur,0,1.6,.1,{s:[1.08,1.2,.9],n:14,flat:1});k.ball(1.25,fl,0,1.8,.75,{s:[1.05,.95,.7],n:12,flat:1});k.ball(1.35,fur,0,.1,0,{s:[1,.9,.9],n:12,flat:1});
   k.group(0,3.75,.35,()=>{k.ball(.95,fur,0,0,0,{s:[.95,1.05,1],n:14,flat:1});k.ball(.5,fur,0,.72,-.2,{n:10,flat:1});k.ball(.62,'#55504e',0,-.25,.6,{s:[1.05,.78,.7],n:14});k.box(1.05,.2,.35,'#1f1e1f',0,.12,.72,{r:.09});k.ball(.09,'#f4f4f4',-.27,.02,.88);k.ball(.09,'#f4f4f4',.27,.02,.88);k.box(.62,.2,.16,'#2a1517',0,-.5,.98,{r:.05});for(let i=0;i<5;i++)k.box(.08,.09,.06,'#f3f3f0',-.2+i*.1,-.41,1.05);for(const s of[-1,1]){k.ball(.07,'#1a1919',s*.13,-.17,1.06);k.ball(.2,'#4a4543',s*.95,0,-.05,{s:[.5,1,.8]})}},{ry:.25,rx:-.12});
   const limb=(p,r)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];k.tube([a,b],r[i-1],fur,{straight:1,flat:1,n:9});k.ball(r[i-1]*1.08,fur,...b,{n:10,flat:1})}};
   limb([[1.35,2.5,.1],[2.9,3.7,.5],[3.5,5.5,1.0]],[.55,.48]);k.ball(.55,'#3a3635',3.6,5.9,1.05,{n:10,flat:1});limb([[-1.4,2.4,0],[-2.7,2.8,-.9],[-3.0,2.3,-2.6]],[.55,.48]);
   limb([[.7,-.6,.1],[1.7,-1.9,.9],[1.1,-3.5,.2]],[.7,.5]);limb([[-.7,-.6,.1],[-1.6,-1.7,1.0],[-1.5,-3.4,.3]],[.7,.5]);for(const x of[1.1,-1.5])k.ball(.55,'#3a3635',x,-3.5,.6,{s:[.9,.5,1.5],n:12})},{live:1});
  k.anim(t=>{g.rotation.z=Math.sin(t*.9)*.05;g.rotation.y=Math.sin(t*.6)*.12});
  // she waits on the ledge
  k.fig(-3.0,3.2,{y:6.9,h:1.65,ry:.6,top:'#f3f3f1',dress:1,long:1,flare:.12,hair:'#e3e0d6',bob:1,a1:[2.2,.4,.8],a2:[1.9,.5,.9],nod:-.3});
  const plane=(x,y,z,ry,rz,r,sp)=>{const a=k.group(x,y,z,()=>{const c='#c4c8cb';k.lathe([[0,-2.2],[.12,-2.1],[.34,.6],[.4,1.3],[.3,1.6],[0,1.7]],c,0,0,0,{rz:-PI/2,n:14});for(const h of[-.32,.75])k.box(1.05,.07,6.4,c,.65,h,0);for(const s of[-2.4,-1.1,1.1,2.4])for(const q of[.3,1])k.cyl(.025,.025,1.05,'#5c6065',q,-.27,s,{n:6});k.box(.6,.05,2,c,-1.9,.1,0);k.box(.6,.75,.05,c,-1.95,.1,0);for(const s of[-1,1]){k.cyl(.3,.3,.02,'#f4f4f4',.65,.83,s*2.4);k.cyl(.13,.13,.03,'#4a4e54',.65,.83,s*2.4);k.cyl(.24,.24,.12,'#3a3d41',.9,-.75,s*.45,{rx:PI/2})}k.ball(.15,'#3b3733',-.25,.5,0);k.cyl(.12,.12,.1,'#3a3d41',1.72,0,0,{rz:PI/2});k.group(1.8,0,0,p=>{k.box(.04,2,.14,'#4a4035',0,-1,0);k.anim(t=>p.rotation.x=t*24)},{live:1})},{ry,rz,rx:r,live:1});k.anim(t=>{a.position.y=y+Math.sin(t*1.1+x)*.5;a.position.x=x+Math.sin(t*.5+z)*1.2*sp})};
  plane(-9.5,15.6,3,-.35,.12,.25,1);plane(9.5,18.8,-3,PI+.35,.08,-.3,-1);plane(-7.2,8.2,8,.25,.16,-.35,1);
 },
 shots:[{at:[0,12.2,0],w:20,h:15.5,pw:11.5,ph:20,pat:[.4,12.2,0],yaw:-14,pitch:-1},{at:[-9.6,15.9,3],w:5.4,h:3.6,yaw:-38,pitch:16},{at:[1.4,12.9,2.6],w:4.6,h:3.8,yaw:8,pitch:-4},{at:[0,16.6,0],w:7,h:6.4,yaw:-24,pitch:6}]},

/* Lexington and 52nd, a hot night. */
'seven-year-itch':{sky:['#0f1a36','#38406b'],fog:['#2c3258',34,95],hemi:['#7f8fd0','#4a3a3a',.9],key:['#ffe9c4',2.3,[8,13,13]],rim:['#8aa8ff',1.1,[-12,10,-8]],span:15,env:.3,
 build(k){k.street(60,14,{z:9.2,c:'#34373f'});k.box(60,.18,6,'#9a968e',0,0,-.8);
  // the picture house
  k.front(0,-3.8,16,3,{base:6.4,c:'#8b7a66',lit:.25,seed:3,d:6,tex:'stone'});k.box(15,3.9,.3,'#3b1f22',0,.18,-3.7);
  for(const x of[-5.6,-3.4,3.4,5.6]){k.box(1.7,2.7,.1,'#c9a24a',x,.7,-3.5,{metal:.6,rough:.35});k.box(1.45,2.4,.06,['#c94b3c','#3f7f8c','#e0b04a','#7a4a7a'][(x*2+11|0)%4],x,.85,-3.43);k.ball(.4,'#f3e3c8',x,2.35,-3.4,{s:[1,1.2,.15]});k.box(.9,.3,.03,'#f3e3c8',x,1.1,-3.39)}
  for(const x of[-1.3,0,1.3]){k.box(1.15,2.9,.1,'#c9a24a',x,.18,-3.5,{metal:.6,rough:.35});k.box(.85,2.3,.06,'#ffdf9c',x,.5,-3.44,amber)}
  k.box(13,.5,4.2,'#7a2028',0,4.1,-2.1);k.box(13.2,.12,4.4,'#e2b64e',0,4.05,-2.1,{metal:.5});k.box(13.2,.12,4.4,'#e2b64e',0,4.6,-2.1,{metal:.5});
  k.box(12.6,1.7,.25,'#f5f3e8',0,4.72,-.1);k.sign(['CREATURE FROM THE','BLACK LAGOON'],12.2,1.5,{bg:'#fbf8ea',fg:'#18222f',x:0,y:5.57,z:.09,lit:.5,res:130});
  for(let i=0;i<34;i++){k.ball(.085,'#ffe6a0',-6.45+i*.39,4.33,.02,{glow:2.6,n:8});if(i%2)k.ball(.07,'#ffe6a0',-6.45+i*.39,4.02,-.6-(i%5)*.7,{glow:2.6,n:8})}
  k.sign(['T','R','A','N','S','L','U','X'],1.0,6.4,{bg:'#7a2028',fg:'#ffe9b0',x:7.3,y:9.2,z:-2.6,lit:.8,res:200,size:.8,pad:.2});for(const x of[-3.5,0,3.5])k.light(x,3.7,-1.2,'#ffcf8a',22,8);
  k.front(-13.4,-3.8,10,5,{base:3.8,c:'#6f4238',lit:.3,seed:7,d:6,more(){k.box(8,2.8,.1,'#ffd894',0,.6,.05,amber);k.box(9,.5,1.6,'#2f5a4a',0,3.3,.8)}});k.front(13.6,-3.8,10,6,{base:3.8,c:'#7c6a5c',lit:.3,seed:12,d:6,more(){k.box(8,2.6,.1,'#263240',0,.6,.05,{rough:.2})}});k.skyline(-18,{h:26,lit:.18,c:['#262e4f','#2c355a','#222947']});
  // the grate, breathing
  k.box(3.6,.03,1.7,'#1b1d20',.1,.18,.6,{r:0});for(let i=0;i<25;i++)k.box(.05,.05,1.6,'#6d7378',-1.6+i*.142,.19,.6,{r:0,metal:.6});for(const z of[.0,.6,1.2])k.box(3.5,.055,.05,'#6d7378',.1,.19,z,{r:0,metal:.6});
  const pf=[];for(let i=0;i<9;i++)pf.push(k.group(-1.3+i*.35,.3,.6,()=>k.ball(.26,'#dfe6f2',0,0,0,{alpha:.13,n:10}),{live:1}));k.anim(t=>pf.forEach((p,i)=>{const u=(t*.5+i*.137)%1;p.position.y=.3+u*2.4;p.scale.setScalar(.5+u*1.8);p.position.x=-1.3+i*.35+Math.sin(t+i)*.2}));
  // white halter dress, all of it going up
  k.fig(.05,.6,{y:.22,h:1.72,ry:.12,top:'#fbf9f2',bare:1,skin:0,hair:'#f0d58a',bob:1,curl:1,shoe:'#f4f1e6',leg:'#f0c7a3',a1:[.75,-.12,.2],a2:[.75,-.05,.2],l1:[0,.09],l2:[.12,.1],look:.45,nod:-.12});
  const pts=[[.15,.02],[.24,.1],[.36,.15],[.48,.13],[.58,.05],[.65,-.07],[.69,-.2],[.68,-.3]];
  const skirt=k.group(.05,1.17,.6,()=>{const m=k.lathe([[.145,.2],[.135,.06],...pts],'#fbf9f2',0,0,0,{n:72}),q=m.geometry.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),z=q.getZ(i),r=Math.hypot(x,z),a=Math.atan2(z,x),u=Math.max(0,(r-.2)/.5),f=1+u*.09*Math.sin(a*11);q.setXYZ(i,x*f,q.getY(i)+u*(.09*Math.sin(a*3+1)+.05*Math.sin(a*5)+(z>0?-.1:.12)*Math.abs(Math.sin(a))),z*f)}m.geometry.computeVertexNormals()},{live:1,s:1.05});k.anim(t=>{skirt.scale.set(1.05+Math.sin(t*5)*.03,1.05+Math.sin(t*7)*.14,1.05+Math.cos(t*4.3)*.04);skirt.rotation.z=Math.sin(t*3)*.05});
  k.fig(1.55,.3,{y:.18,h:1.8,ry:-.7,top:'#d8cba8',leg:'#6d6350',shirt:'#f4f1e8',tie:'#7a2f2a',hair:'#3a2a1e',a1:[.1,.1,.2],a2:[.5,.1,1.1]});
  // the crew and the crowd it drew
  k.group(-4.6,.0,4.6,()=>{for(let i=0;i<3;i++){const a=i*2.1;k.tube([[0,1.5,0],[Math.cos(a)*.65,0,Math.sin(a)*.65]],.03,'#8a6a42',{straight:1})}k.box(.36,.42,.75,'#23262a',0,1.5,0);k.cyl(.2,.2,.12,'#1a1c1f',0,2.1,.1,{rz:PI/2});k.cyl(.2,.2,.12,'#1a1c1f',0,2.1,-.3,{rz:PI/2});k.cyl(.09,.11,.3,'#111',0,1.74,.5,{rx:PI/2});k.box(.4,.3,.03,'#111',0,1.65,.66)},{ry:2.25});
  k.fig(-5.4,5.2,{h:1.76,ry:2.2,top:'#4a5a6e',hat:'cap',a1:[1.2,.1,.5],a2:[1.2,.1,.5]});
  for(const[x,z,r]of[[6.2,4.6,-2.2]])k.group(x,0,z,()=>{for(let i=0;i<3;i++){const a=i*2.1;k.tube([[0,1.3,0],[Math.cos(a)*.6,0,Math.sin(a)*.6]],.03,'#2b2e32',{straight:1})}k.cyl(.04,.04,2.2,'#2b2e32',0,.8,0);k.cyl(.42,.26,.45,'#2b2e32',0,3.1,.1,{rx:PI/2+.25});k.cyl(.38,.38,.03,'#fff6d6',0,3.04,.34,{rx:PI/2+.25,glow:3})},{ry:r});
  k.crowd([[9,2,-1.6],[9.8,2.8,-1.7],[8.6,3.2,-1.8],[10.4,1.7,-1.6],[-8.8,2.2,1.6],[-9.7,2.8,1.7],[-9.2,3.6,1.8],[-10.4,1.8,1.5]],{hats:.8,seed:8});for(const x of[-7.9,7.9]){k.box(.14,.14,3.2,'#d9a441',x,.95,2.8);for(const z of[1.4,4.2])k.box(.7,1,.1,'#d9a441',x,0,z)}
 },
 shots:[{at:[.2,2.9,-.4],w:14.5,h:7.4,pw:6.4,ph:9.4,pat:[.4,3.3,0],yaw:-7,pitch:2},{at:[.05,1.2,.6],w:2.2,h:1.7,yaw:12,pitch:4},{at:[.1,.3,.6],w:3.4,h:1.5,yaw:-16,pitch:34},{at:[0,5.4,0],w:12.6,h:3.6,yaw:14,pitch:-9}]},

/* Fifth Avenue, before anybody is awake. */
'breakfast-at-tiffanys':{sky:['#9fc3d8','#f8dcc3'],fog:['#ecd6c6',38,110],hemi:['#cfe4f0','#8a7668',1.15],key:['#ffd9b0',2.2,[13,12,14]],span:15,env:.4,
 build(k){const gr='#b9b2a8',g2='#cfc8bd',ch={metal:.75,rough:.3};
  k.street(60,15,{z:10.4,c:'#5c6068'});k.box(60,.18,5.6,'#c6c0b6',0,0,.1);
  k.box(22,15,6,gr,0,0,-5.7,{tex:'stone'});k.box(22.2,.5,.5,g2,0,5.7,-2.7);k.box(22.2,.3,.7,g2,0,14.8,-2.7);k.box(22,.9,.2,'#8e867c',0,.18,-2.62,{tex:'stone'});
  for(let f=0;f<2;f++)for(const x of[-9,-6,-3,0,3,6,9]){k.box(1.5,2.7,.14,g2,x,7+f*3.9,-2.7);k.box(1.2,2.4,.1,'#4a5a68',x,7.15+f*3.9,-2.63,{rough:.2});k.box(1.2,.06,.1,g2,x,8.3+f*3.9,-2.58)}
  // revolving door and the clock over it
  k.box(4.2,4.9,.3,g2,0,.18,-2.6);k.box(3.3,4.2,.2,'#33403f',0,.18,-2.45,{rough:.2});for(const x of[-1.65,-.55,.55,1.65])k.box(.09,4.2,.14,'#c9ced2',x,.18,-2.35,ch);k.box(3.4,.1,.14,'#c9ced2',0,3.0,-2.35,ch);k.sign('TIFFANY & CO.',3.2,.44,{bg:'#c9ced2',fg:'#26302f',x:0,y:4.78,z:-2.3,weight:600});
  k.group(0,6.15,-2.1,()=>{const bz='#5d8a78';k.box(.7,.5,.5,g2,0,-.5,0);k.cyl(.1,.12,.75,bz,-.12,0,0,{n:10});k.cyl(.1,.12,.75,bz,.14,0,.05,{n:10});k.lathe([[.14,0],[.2,.12],[.17,.35],[.26,.62],[.12,.74],[0,.76]],bz,0,.72,0,{s:[1.1,1,.7]});k.ball(.16,bz,.02,1.58,.05);for(const s of[-1,1])k.tube([[s*.24,1.32,0],[s*.55,1.7,.05],[s*.48,2.15,.08]],.075,bz);k.cyl(.68,.68,.2,'#6b9a87',0,2.55,.05,{rx:PI/2,n:32});k.cyl(.56,.56,.02,'#f4f1e6',0,2.55,.17,{rx:PI/2,n:32});for(let i=0;i<12;i++)k.box(.035,.12,.02,'#26302f',Math.sin(i*PI/6)*.47,2.49+Math.cos(i*PI/6)*.47,.19,{rz:-i*PI/6,r:0});k.box(.035,.3,.02,'#26302f',.09,2.5,.2,{rz:-1.9,r:0});k.box(.03,.42,.02,'#26302f',.0,2.34,.2,{r:0})});
  // the windows
  const win=(x,w,f)=>k.group(x,0,-2.6,()=>{k.box(w+.8,3.5,.24,g2,0,1,0);k.box(w,2.5,1.1,'#d7edea',0,1.55,-.35);k.box(w+.16,.12,.4,'#c9ced2',0,1.45,.16,ch);k.box(w+.16,.12,.3,'#c9ced2',0,4.0,.16,ch);for(const s of[-1,1])k.box(.1,2.5,.3,'#c9ced2',s*(w/2+.04),1.55,.16,ch);k.group(0,1.57,.32,f);k.light(0,3.5,.9,'#fff4dc',9,4)});
  const neck=(x,y,r,n,c='#fbf8f0')=>{for(let i=0;i<n;i++){const a=PI*(1.02+i/(n-1)*.96);k.ball(.032,c,x+Math.cos(a)*r,y+Math.sin(a)*r*1.35,.1,{rough:.15,n:10})}};
  win(5.6,3.4,()=>{k.lathe([[.22,0],[.3,.25],[.34,.6],[.2,.85],[.11,1.0],[.1,1.25],[0,1.27]],'#26302f',0,0,-.02,{s:[1.15,1,.5]});neck(0,.98,.27,21);k.slab([[-.13,.0],[0,-.19],[.13,0],[.08,.08],[-.08,.08]],.06,'#ffd23a',0,.52,.17,{rough:.08,metal:.2,glow:.25});for(const s of[-1,1]){k.box(.5,.3,.36,'#81d1c6',s*1.05,0,0);k.box(.52,.1,.38,'#81d1c6',s*1.05,.28,0);k.box(.08,.4,.39,'#fff',s*1.05,0,0);k.box(.26,.16,.26,'#81d1c6',s*1.05+.05,.4,0);k.box(.05,.17,.27,'#fff',s*1.05+.05,.4,0)}});
  win(-5.6,3.4,()=>{k.tube([[-1.1,0,0],[-1.0,.7,0],[-.6,1.3,0]],.03,'#8a7a66');for(let i=0;i<7;i++)k.ball(.12,'#f3cfd2',-1.05+i*.09,.35+i*.15,.05,{n:8,flat:1});k.box(.7,.5,.4,'#81d1c6',.3,0,0);k.box(.72,.12,.42,'#81d1c6',.3,.5,0);k.box(.1,.63,.43,'#fff',.3,0,0);neck(.95,.7,.24,15);k.box(.5,.75,.05,'#26302f',.95,.05,.02,{rx:-.2})});
  // black dress, pearls, a pastry
  k.fig(3.7,.55,{y:.18,h:1.76,ry:PI-.35,top:'#14151a',bare:1,dress:1,long:1,flare:.05,hair:'#3a2418',bun:1,skin:0,shoe:'#14151a',a1:[.35,.3,1.5],a2:[.95,.12,1.7],look:.55,
   hold2(){k.slab([[-.05,-.035],[.06,-.03],[.07,.03],[0,.05],[-.06,.02]],.04,'#d79a4e',0,-.33,.04,{bevel:.012})},hold1(){k.cyl(.036,.03,.1,'#f7f4ea',0,-.38,.05);k.box(.02,.2,.15,'#efe9da',.08,-.45,0)},
   head(){k.ring(.1,.012,'#f4f6f8',0,.13,0,{rx:-.9,metal:.6,rough:.1});k.box(.27,.055,.03,'#101114',0,.02,.115,{r:.02});k.ball(.09,'#3a2418',0,.13,-.09)},more(){for(let r=0;r<3;r++)for(let i=0;i<20;i++){const a=i/20*PI*2;k.ball(.014,'#fdfaf2',Math.cos(a)*(.075+r*.016),.585-r*.018,Math.sin(a)*(.065+r*.013),{n:7,rough:.15})}k.box(.02,.3,.02,'#fff',0,0,0)}});
  k.cab(-3.6,7.4,{ry:PI-.05});k.lamp(-9.2,2.1,{h:4.8,on:3});k.bin(8.6,2);k.hydrant(-7.2,2.3,'#4b5257');
  k.front(-17,-2.8,11,5,{c:'#d2c5b0',tex:'stone',base:4.6,seed:2,d:6,more(){k.box(8,3,.1,'#5c6b74',0,.8,.05,{rough:.2})}});k.front(17,-2.8,11,6,{c:'#c2b29c',tex:'stone',base:4.6,seed:5,d:6,more(){k.box(8,3,.1,'#5c6b74',0,.8,.05,{rough:.2})}});k.skyline(-22,{h:34,c:['#c0c9d2','#cfd2d4','#b2bfca']});
 },
 shots:[{at:[1.4,3.6,-1],w:15,h:9.4,pw:7.4,ph:11,pat:[2,4.8,-1],yaw:-13,pitch:1},{at:[3.7,1.15,.5],w:2.4,h:2,yaw:-38,pitch:4},{at:[3.4,1.6,.4],w:.95,h:.75,yaw:-78,pitch:6},{at:[0,7.7,-2],w:3.4,h:3.2,yaw:16,pitch:-14}]},

/* Sixth Avenue at noon. Nobody stopped the traffic. */
'midnight-cowboy':{sky:['#8fb4cf','#efe3c8'],fog:['#dcd6c4',36,110],hemi:['#dbe8f2','#7d7062',1.2],key:['#fff0cf',3.0,[-9,20,12]],span:17,env:.4,
 build(k){k.street(70,17,{z:5.5,c:'#54575d'});k.box(70,.18,4,'#b7b2a8',0,0,-5);
  k.group(0,0,3.2,()=>{for(let i=0;i<9;i++)k.box(.62,.012,5.4,'#ece9df',-4.4+i*1.1,.003,0,{r:0,cast:false})});
  const shop=(t,bg,fg,aw)=>()=>{k.box(6.6,2.9,.1,'#2b3a45',0,.6,.05,{rough:.18});k.box(1.2,2.8,.12,'#c9ced2',2.2,.18,.09,{metal:.6});k.sign(t,6.8,.85,{bg,fg,x:0,y:4.0,z:.2});if(aw)for(let i=0;i<12;i++)k.box(.58,.05,1.5,i%2?'#f4f0e4':aw,-3.2+i*.58,3.15,.85,{rx:.42,r:0});for(let i=0;i<5;i++)k.box(.5,.7,.06,['#d8543f','#f0c04a','#5a8fae','#e9e3d2','#6f9c62'][i],-2.6+i*.85,1.1,.14)};
  k.front(-10.6,-7,8.6,6,{c:'#a06a4c',base:4.7,seed:3,d:6,more:shop('SHOE REPAIR','#23513f','#f6e9c4','#23513f')});k.front(-1.6,-7,8.8,4,{c:'#c9b48e',base:4.7,seed:5,d:6,more:shop('LUNCHEONETTE','#b3261e','#fff3cf','#b3261e')});k.front(7.6,-7,9,7,{c:'#8c5342',base:4.7,seed:9,d:6,escape:3.2,more:shop('LIQUORS','#1f3d66','#ffd54a')});k.front(16.8,-7,9,5,{c:'#b8a17e',base:4.7,seed:4,d:6,more:shop('CAMERAS','#e0a52a','#18222f')});k.front(-19.6,-7,9,8,{c:'#7f7266',base:4.7,seed:14,d:6,more:shop('HOTEL','#6b2a4a','#ffe9c0')});
  k.skyline(-26,{h:44,c:['#b9c3c9','#a9b6bf','#c9cbc6']});
  // the cab that almost had him
  k.cab(4.3,3.1,{ry:PI+.07});k.group(4.3,0,3.1,()=>{k.box(.8,.03,.12,'#2a2b2d',3.4,.01,.8,{r:0});k.box(1.8,.02,.16,'#2a2b2d',4.2,.004,.85,{r:0,cast:false});k.box(1.8,.02,.16,'#2a2b2d',4.2,.004,-.75,{r:0,cast:false})});
  const rz=k.fig(1.05,3.3,{h:1.66,ry:PI/2-.1,live:1,top:'#d9d6c8',leg:'#d9d6c8',shirt:'#5a2f52',hair:'#17120f',coat:'#6b3a34',shoe:'#17181b',a1:[1.35,.05,.25],a2:[1.1,.35,.6],lean:.18,l1:[-.2,.1],l2:[.25,.05],hold1(){k.cyl(.008,.008,.09,'#f7f4ea',.03,-.33,.05,{rx:1.2})}});k.anim(t=>{rz.rotation.z=Math.sin(t*6)*.02*(Math.sin(t*.8)>0?1:0)});
  k.fig(-.6,3.6,{h:1.9,ry:.5,top:'#a8743e',leg:'#2c2f38',shirt:'#e8dcc0',tie:'#a5231c',hat:'cowboy',hatc:'#2b211b',band:'#c9a24a',hair:'#d2a350',boots:'#5a3520',shoe:'#5a3520',a1:[.3,.15,.7],a2:[-.3,.12,.3],l1:[.35,.05],l2:[-.35,.05],knee:[.1,.35],more(){for(let i=0;i<9;i++)for(const s of[-1,1])k.box(.012,.1,.012,'#c79255',s*.06+s*i*.008,.18+i*.03,.13,{r:0})}});
  k.crowd([[-3.6,2.6,.2],[-4.6,4.4,3],[-2.7,1.4,.4],[-7,-4.6,1.5],[-5,-4.3,-1.5],[1.6,-4.4,1.5],[6.4,-4.5,-1.5],[9.4,-4.2,1.6],[-11,-4.4,1.6]],{hats:.3,coats:.3,seed:21});
  k.car(-9.5,8.6,{c:'#3f6f7f'});k.car(12.5,7.2,{c:'#a83e30',ry:PI});k.car(12.2,-.6,{c:'#e4dfd0',ry:PI});k.lamp(-6.2,-3.4,{h:5.4,c:'#7b8a84'});
  k.group(7,0,-3.4,()=>{k.cyl(.07,.09,4.6,'#6f7f79',0,0,0);k.box(.36,1.1,.34,'#e0a52a',0,3.5,.25);['#d8301f','#5a4a1a','#1f4a34'].forEach((c,i)=>k.cyl(.11,.11,.06,c,0,4.4-i*.33,.44,{rx:PI/2,...(i?{}:{glow:2})}))});k.sign('AV OF THE AMERICAS',2,.34,{bg:'#0f4f8b',x:7,y:5,z:-3.3});
  k.group(-8.6,.18,-3.7,()=>{k.box(1.3,.9,.7,'#c9ced2',0,.35,0,{metal:.6});for(const a of[-.45,.45])k.cyl(.2,.2,.06,'#222',a,.2,.38,{rx:PI/2});k.cyl(.03,.03,1.3,'#8d959b',0,1.2,0);k.cyl(.05,1.05,.5,'#e8c02f',0,2.4,0,{n:8,flat:1});k.sign('HOT DOGS',1.1,.3,{bg:'#b3261e',fg:'#ffe9b0',x:0,y:.85,z:.4})});
 },
 shots:[{at:[1.2,2.3,1.6],w:13,h:6.4,pw:6.2,ph:8,pat:[1.1,2.7,2],yaw:-11,pitch:4},{at:[3.4,1.1,3.1],w:4.8,h:2.8,yaw:-22,pitch:10},{at:[1.0,.14,3.35],w:1.1,h:.7,yaw:14,pitch:14},{at:[1.05,.75,3.3],w:1.7,h:1.4,yaw:24,pitch:3}]},

/* Under the el on New Utrecht Avenue. */
'french-connection':{sky:['#8ea2b3','#d6d6ce'],fog:['#c3c8c7',26,90],hemi:['#cfdbe4','#6a6258',1.05],key:['#fff2dc',2.5,[13,17,15]],span:19,env:.35,
 build(k){k.street(80,18,{z:3,c:'#4a4d52'});k.box(80,.18,4,'#a8a59c',0,0,-7.4);
  k.el(-.6,7.2,80,{c:'#5b7466',gap:9,off:4});const tr=k.train(-9,7.3,-.6,3,{c:'#a9b2b6',band:'#a9b2b6',live:1});k.anim(t=>tr.position.x=-9-Math.sin(t*.35)*3);
  const shop=(t,bg,fg)=>()=>{k.box(6,2.7,.1,'#2b3640',0,.6,.05,{rough:.2});k.sign(t,6.2,.7,{bg,fg,x:0,y:3.7,z:.16});k.box(1.1,2.6,.12,'#5a4636',1.9,.18,.09)};
  [['BAKERY','#e9e0c8','#8c2a20','#9a5a45'],['HARDWARE','#24476b','#fff','#b7a182'],['MEATS','#a5231c','#fff3cf','#7d5140'],['BAR & GRILL','#1f3a2c','#ffd76a','#a77b57'],['LAUNDRY','#dfe7ea','#24476b','#8f6a58'],['PORK STORE','#f0e4c4','#a5231c','#a35f48'],['SHOES','#2f2a3a','#f4d9a0','#c0aa88']].forEach(([t,b,f,c],i)=>k.front(-25+i*8.2,-9.4,8,3,{c,base:4.4,seed:i+2,d:6,more:shop(t,b,f)}));
  // the brown LeMans, already dented
  const car=k.group(-1.2,0,5.0,()=>{k.car(0,0,{c:'#7a4a2a',l:5.3,on:1,more(){k.box(.5,.3,.06,'#4a2c18',1.7,.62,.9,{rz:.3});k.box(.3,.02,.5,'#8f979b',2.6,1.0,.2,{rz:.4});k.group(.35,1.12,.36,()=>{k.ball(.15,'#d9a37a',0,.2,0);k.cyl(.2,.2,.02,'#5a4634',0,.31,0);k.cyl(.12,.14,.1,'#5a4634',0,.33,0)})}});k.group(2.9,.62,.0,()=>{k.box(.42,.26,.2,'#1b1d20',0,0,0);k.cyl(.1,.12,.2,'#111',.3,.13,0,{rz:PI/2});k.cyl(.085,.085,.02,'#6f93b8',.41,.13,0,{rz:PI/2,rough:.1});for(const q of[-.06,.1])k.cyl(.11,.11,.05,'#26292d',q-.05,.34,.0,{rx:PI/2});k.box(.6,.05,.3,'#8f979b',-.05,-.05,0,{metal:.7})});for(let i=0;i<7;i++)k.ball(.22+i*.05,'#cfcac0',-3.1-i*.45,.3+i*.05,.7*(i%2?1:-1),{alpha:.35,n:9})},{live:1,ry:-.16});k.anim(t=>{car.position.y=Math.abs(Math.sin(t*9))*.035;car.rotation.z=Math.sin(t*9)*.008;car.rotation.y=-.16+Math.sin(t*1.6)*.05});
  for(const z of[4.4,6.0])k.box(6,.012,.2,'#26282b',-7,.004,z-1.0,{r:0,cast:false,ry:-.1});
  // she steps out with the pram
  k.fig(6.9,6.2,{h:1.64,ry:-PI/2-.2,top:'#3c6a8c',dress:1,hair:'#6b4226',bob:1,a1:[.9,.1,.6],a2:[1.7,.6,.6],lean:-.12});k.group(5.9,0,6.1,()=>{k.lathe([[0,0],[.3,.05],[.42,.35],[.44,.45]],'#24476b',0,.45,0,{s:[1.4,1,.85]});k.ball(.44,'#1c3a58',.2,.88,0,{half:1,s:[1,1,.85]});for(const a of[-.35,.35])for(const b of[-.27,.27])k.ring(.19,.025,'#c9ced2',a,.2,b);k.tube([[.5,.85,.25],[.85,1.05,.25],[.85,1.05,-.25],[.5,.85,-.25]],.02,'#c9ced2');k.ball(.13,'#f0c7a3',-.1,.95,0);k.box(.6,.1,.5,'#f4d7dc',-.2,.82,0,{r:.05})});
  for(const[x,z,r,c]of[[-1.3,8.6,.9,'#b0372c'],[8,8.4,.1,'#d8d2c2']])k.box(.55,.45,.45,c,x,0,z,{ry:r});
  k.car(12.8,5.8,{c:'#4f7a86',ry:PI-.1});k.car(17,-4.4,{c:'#c2b48c'});k.car(-11,-4.4,{c:'#5d2c30'});
  // station stairs
  k.group(11.2,0,-4.4,()=>{for(let i=0;i<20;i++)k.box(.34,.07,1.5,'#6b7672',-i*.3,.3+i*.33,0,{r:.01});for(const s of[-1,1]){k.tube([[.1,1.2,s*.8],[-5.8,7.6,s*.8]],.045,'#5b7466',{straight:1});k.box(8.9,.28,.08,'#5b7466',-2.85,3.35,s*.82,{rz:-.833})}k.box(2.6,.15,2.2,'#5b7466',-7,7,0);k.sign('62 ST',2.4,.6,{bg:'#18222f',x:-.1,y:3.4,z:1.05});k.ball(.24,'#3f9a5c',.9,2.6,.9,{glow:.8});k.cyl(.06,.06,2.5,'#2f3a36',.9,0,.9)},{});
  k.crowd([[13.6,-6.4,-1.5],[2,-6.6,1.5],[-5,-6.4,-1.5],[-14,-6.6,1.5]],{hats:.4,coats:.6,seed:5});k.bin(4.2,-5.8);k.hydrant(-7.6,-5.7);
 },
 shots:[{at:[1.2,4.1,1],w:19,h:9.6,pw:9.6,ph:12.4,pat:[1.2,5,2],yaw:15,pitch:1},{at:[1.6,.75,5.4],w:1.7,h:1.2,yaw:44,pitch:10},{at:[-1.2,.95,5],w:5.8,h:2.8,yaw:20,pitch:7},{at:[8.6,4,-3.6],w:7.4,h:7,yaw:-30,pitch:3}]},

/* A wedding on Longfellow Avenue. */
'the-godfather':{sky:['#7fa3bd','#f4d9a4'],fog:['#e3cfa3',34,95],hemi:['#dce3dc','#6b6a45',1.05],key:['#ffd08a',2.9,[-15,13,12]],span:17,env:.35,
 build(k){k.floor(120,70,'#6f8a4a',0,0,0,{tex:'road'});k.box(4.4,.02,16,'#c9bda2',1.2,0,2,{r:0});
  // the house
  const cr='#d9ccb0',tm='#4b3527';k.group(0,0,-8,()=>{k.box(17,3.6,8,'#9b7c62',0,0,-4,{tex:'stone'});k.box(17,3.2,8,cr,0,3.6,-4);
   for(let i=0;i<=12;i++)k.box(.18,3.2,.1,tm,-8.4+i*1.4,3.6,.02);for(const y of[3.6,5.1,6.6])k.box(17,.18,.12,tm,0,y,.02);for(let i=0;i<6;i++)k.box(.14,1.9,.1,tm,-7.7+i*2.8,3.5,.03,{rz:i%2?.75:-.75});
   k.slab([[-9.3,0],[9.3,0],[7.6,4.6],[-7.6,4.6]],.2,'#5c4a3f',0,6.75,.6,{rx:-.62});k.slab([[-9.2,0],[9.2,0],[7,4],[-7,4]],6,'#5c4a3f',0,6.7,-7.2);
   for(const x of[-4.6,5.2])k.group(x,0,.7,()=>{k.box(4.4,3.6,1.4,'#9b7c62',0,0,-.7,{tex:'stone'});k.box(4.4,3.2,1.4,cr,0,3.6,-.7);k.slab([[-2.2,0],[2.2,0],[0,3.2]],1.4,cr,0,6.8,-1.4);for(const s of[-1,1])k.box(.3,4.2,1.9,'#4a392f',s*1.18,6.35,-.6,{rz:s*.6});for(const q of[-1.4,-.5,.5,1.4])k.box(.15,3.2,.1,tm,q,3.6,.02);k.box(4.4,.18,.12,tm,0,6.7,.02);k.box(.15,2.4,.1,tm,0,6.9,.02);for(const y of[.9,4.1]){k.box(2.5,1.9,.14,tm,0,y,.02);for(let i=0;i<4;i++)k.box(.52,1.65,.1,y>2?'#ffdc9c':'#3c4a52',-.87+i*.58,y+.12,.09,y>2?amber:{rough:.2})}});
   k.box(1.7,2.8,.2,tm,.3,0,.05);k.cyl(.85,.85,.2,tm,.3,2.8,.05,{rx:PI/2});k.box(1.3,2.7,.1,'#6d4a30',.3,0,.16);k.box(1.3,8,1.3,'#8d5a48',7.7,3,-3,{tex:'brick'});k.box(1.5,.3,1.5,'#6e4436',7.7,11,-3)});
  for(let i=0;i<14;i++){const x=-13+i*2;if(Math.abs(x)<1)continue;k.ball(.75,i%2?'#4f7038':'#5b7d40',x,.45,-6.4+(i%3)*.2,{n:8,flat:1})}
  k.tree(-10.5,-2,8,'#5d7f3b');k.tree(11,-3,9,'#64873f',{mix:'#7a9a4c'});k.tree(-15,-8,10,'#54753a');k.tree(16,-10,10,'#4f7038');
  // strung lights
  const post=[[-8.5,1],[-3,2.6],[3.6,2.6],[9,1]];for(const[x,z]of post)k.cyl(.05,.07,4.1,'#6d5138',x,0,z);const str=(a,b,s)=>{const p=[];for(let i=0;i<=14;i++){const u=i/14;p.push([a[0]+(b[0]-a[0])*u,4-Math.sin(u*PI)*s,a[1]+(b[1]-a[1])*u])}k.tube(p,.012,'#3a3027');p.forEach((q,i)=>i%2&&k.ball(.075,'#ffe29a',q[0],q[1]-.08,q[2],{glow:2.6,n:8}))};str(post[0],post[1],.6);str(post[1],post[2],.7);str(post[2],post[3],.6);str(post[1],[-4.6,-7],.5);str(post[2],[5.2,-7],.5);
  // tables
  const tbl=(x,z,f)=>k.group(x,0,z,()=>{k.lathe([[0,.78],[.95,.78],[.99,.7],[1.02,.06]],'#fbf7ea',0,0,0,{n:30});for(let i=0;i<5;i++){const a=i*1.26;k.cyl(.13,.1,.02,'#fff',Math.cos(a)*.7,.79,Math.sin(a)*.7);k.cyl(.03,.03,.14,'#8c1f2a',Math.cos(a+.35)*.62,.79,Math.sin(a+.35)*.62,{rough:.1})}f?.()});
  const fruit=()=>{k.lathe([[.06,0],[.08,.06],[.26,.2],[.28,.2]],'#d8c28a',0,.79,0,{metal:.5,rough:.3});for(let i=0;i<8;i++)k.ball(.085,'#f08a24',Math.cos(i*2.4)*.12*(i<6?1:.3),i<6?1.0:1.11,Math.sin(i*2.4)*.12*(i<6?1:.3),{n:12})};
  tbl(-5.4,1.6,fruit);tbl(6.2,1.7,fruit);tbl(-7.5,-2.6,fruit);tbl(8,-2.6,fruit);
  const sit=(x,z,n,s)=>{for(let i=0;i<n;i++){const a=PI*(1.05+i*.9/(n-1))+s,px=x+Math.cos(a)*1.4,pz=z+Math.sin(a)*1.4;k.box(.4,.45,.4,'#8a6a42',px,0,pz);k.fig(px,pz,{y:.47,sit:1,h:1.7,ry:Math.atan2(x-px,z-pz),top:['#23262c','#6a3b4e','#23262c','#8fa36a','#d9c7a0'][i%5],leg:'#23262c',shirt:i%2?0:'#f4f1e8',tie:i%2?0:'#23262c',hair:['#2a1c14','#4a2f1c','#777'][i%3],long2:i%2,skin:i%2,a1:[.8,.1,.8],a2:[.7,.15,1.0]})}};sit(-5.4,1.6,4,0);sit(6.2,1.7,4,0);
  tbl(-2.2,-3.7,()=>{for(let i=0;i<5;i++)k.cyl(.44-i*.085,.44-i*.085,.24,'#fffaf0',0,.79+i*.25,0,{n:28});for(let i=0;i<5;i++)for(let j=0;j<9-i;j++){const a=j/(9-i)*PI*2;k.ball(.035,i%2?'#f0b8bd':'#fff',Math.cos(a)*(.43-i*.085),1.04+i*.25,Math.sin(a)*(.43-i*.085),{n:7})}k.fig(-.05,0,{y:2.04,h:.22,top:'#1b1c20'});k.fig(.06,0,{y:2.04,h:.21,top:'#fff',dress:1,long:1})});
  // father and bride
  const dn=k.group(1.2,.02,2.1,()=>{k.fig(-.27,0,{h:1.76,ry:PI/2-.25,top:'#17181c',leg:'#17181c',shirt:'#fbf8ee',tie:'#17181c',hair:'#8d8a86',a1:[1.0,.2,.8],a2:[1.35,.3,.4],more(){k.ball(.035,'#b3151c',-.1,.42,.12);k.ball(.02,'#b3151c',-.08,.44,.135)}});k.fig(.3,0,{h:1.64,ry:-PI/2+.2,top:'#fdfaf2',dress:1,long:1,flare:.36,hair:'#2a1a12',long2:1,a1:[1.4,.25,.3],a2:[1.0,.2,.7],head(){k.lathe([[.1,.12],[.17,-.05],[.27,-.6],[.34,-1.05]],'#ffffff',0,.03,-.06,{from:1.3,arc:PI*2-2.6,alpha:.55});k.ring(.1,.018,'#fff',0,.11,0,{rx:PI/2})}})},{live:1});k.anim(t=>dn.rotation.y=Math.sin(t*.6)*.5);
  k.group(-9.3,0,-5,()=>{k.box(4.6,.4,2.4,'#8a6a42',0,0,0);k.fig(-1.3,0,{y:.4,ry:.5,top:'#b9372c',leg:'#1b1c20',hair:'#222',a1:[1.0,.3,1.3],a2:[.7,.3,1.5],more(){k.box(.36,.3,.18,'#e8e0cc',0,.12,.26);k.box(.1,.32,.2,'#23262c',0,.11,.27)}});k.fig(0,.1,{y:.4,ry:.4,top:'#b9372c',leg:'#1b1c20',hair:'#555',a1:[.9,.5,1.4],a2:[1.0,.2,1.5],more(){k.ball(.16,'#c88a42',.12,.06,.2,{s:[1,1.15,.45]});k.cyl(.015,.015,.6,'#5a3520',-.14,.2,.22,{rz:1.1})}});k.fig(1.3,0,{y:.4,ry:.3,top:'#b9372c',leg:'#1b1c20',hair:'#222',a1:[1.2,.2,.9],a2:[1.2,.2,.9],more(){k.cyl(.09,.02,.55,'#e0b04a',0,.4,.6,{rx:PI/2,metal:.7})}})},{ry:.35});
  // the cars at the gate, and the man taking plates
  k.group(12.5,0,1.2,()=>{for(const x of[-3.1,3.1]){k.box(6.2-1.3,2.7,.5,'#8c7c6c',x+(x<0?-1:1)*.4,0,0,{tex:'stone'});k.box(5.1,.18,.7,'#b5a894',x+(x<0?-1:1)*.4,2.7,0)}for(const x of[-1.5,1.5]){k.box(.8,3.3,.8,'#8c7c6c',x,0,0,{tex:'stone'});k.box(1,.2,1,'#b5a894',x,3.3,0);k.ball(.26,'#ffe9b8',x,3.75,0,{glow:1})}for(let i=0;i<8;i++)k.box(.05,2.5+Math.sin(i/7*PI)*.4,.05,'#1b1d20',-.98+i*.28,.1,0);k.box(2.2,.07,.07,'#1b1d20',0,.5,0);k.box(2.2,.07,.07,'#1b1d20',0,2.2,0);
   k.box(.1,2.6,1.6,'#a4835c',-4.4,0,-1,{rz:-.0,ry:PI/2-.0});for(const x of[-4.6,-2.6,2.8,4.8])k.box(.1,2.9,.1,'#b08a5c',x,0,-1.0,{rx:.32})},{ry:-.25});
  k.group(-11.6,0,2.8,()=>{for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=i*.85,z=r*1.2;k.cyl(.025,.03,1.7,'#a98a5c',x,0,z);for(let j=0;j<7;j++){const a=j*2.4;k.ball(.2,'#4f7f38',x+Math.cos(a)*.17,.35+j*.18,z+Math.sin(a)*.17,{n:7,flat:1});if(j%2)k.ball(.085,'#d6301f',x+Math.cos(a+1)*.27,.3+j*.17,z+.12+Math.sin(a+1)*.16,{rough:.25,n:12})}}k.box(3.6,.1,2.2,'#5b4030',1.3,0,.6);k.cyl(.17,.13,.32,'#8f979b',3.6,0,1.2,{metal:.6});k.cyl(.02,.03,.35,'#8f979b',3.85,.22,1.2,{rz:-.9})});
  k.group(12.9,0,5.6,()=>{k.car(0,0,{c:'#17191d',l:5.2});k.sign('NY 72',.5,.24,{bg:'#e9b93a',fg:'#17191d',x:0,y:.62,z:0,ry:-PI/2,res:300,depth:0})},{ry:-.7});k.fig(9.7,5.6,{ry:1.7,top:'#6f6a5c',leg:'#4a463c',hat:'fedora',hatc:'#5a5446',a1:[.9,.1,.8],a2:[1.0,-.1,.9],nod:.25,hold1(){k.box(.1,.02,.14,'#f4f1e6',.05,-.33,.03)}});
 },
 shots:[{at:[.6,3.5,-2],w:19,h:9.6,pw:9.8,ph:13,pat:[.3,4.8,-2],yaw:-8,pitch:5},{at:[12.4,1.9,1.3],w:9,h:5,yaw:-30,pitch:6},{at:[-10.2,.95,3.4],w:3.4,h:2.3,yaw:-10,pitch:12},{at:[-5.4,1,1.6],w:1.3,h:.95,yaw:-14,pitch:16}]},
};
