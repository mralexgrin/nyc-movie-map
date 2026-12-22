// The model shop. Every set is built from these parts. Units are metres; y is up; +z faces the camera.
import * as T from 'three';
import {RoundedBoxGeometry} from '../vendor/RoundedBoxGeometry.js';

const mats=new Map(),geos=new Map();
// one material per look, shared by every set
export function mat(color,o={}){
 if(color?.isMaterial)return color;
 const key=color+JSON.stringify(o);let m=mats.get(key);
 if(!m){m=new T.MeshStandardMaterial({color,roughness:o.rough??.86,metalness:o.metal??0,flatShading:!!o.flat});
  if(o.glow){m.emissive=new T.Color(o.glowColor||color);m.emissiveIntensity=o.glow}
  if(o.alpha!=null){m.transparent=true;m.opacity=o.alpha;m.depthWrite=false}
  if(o.two)m.side=T.DoubleSide;if(o.tex)grain(m,o.tex);mats.set(key,m)}
 return m}
// painted surfaces, worked out from where a point sits in the world: no image files
const TEX={
 brick:'vec2 b=q/vec2(.44,.15);b.x+=.5*mod(floor(b.y),2.);vec2 e=fract(b),w=fwidth(b);float fade=clamp(1.-max(w.x,w.y)*1.6,0.,1.);float m=smoothstep(.03,.05+w.x,min(e.x,1.-e.x))*smoothstep(.07,.11+w.y,min(e.y,1.-e.y));diffuseColor.rgb*=mix(1.,mix(1.22,.84+.26*h2(floor(b)),m),fade);',
 stone:'vec2 b=q/vec2(1.3,.62);b.x+=.5*mod(floor(b.y),2.);vec2 e=fract(b),w=fwidth(b);float m=smoothstep(.012,.022+w.x,min(e.x,1.-e.x))*smoothstep(.025,.045+w.y,min(e.y,1.-e.y));diffuseColor.rgb*=(.94+.1*h2(floor(b)))*mix(.78,1.,m);',
 wood:'float p=q.y/.2,r=h2(vec2(floor(p),7.));float e=fract(p),w=fwidth(p);diffuseColor.rgb*=(.86+.22*r)*mix(.72,1.,smoothstep(.03,.05+w,min(e,1.-e)))*(.97+.05*sin(q.x*9.+r*40.+sin(q.x*2.3)*3.));',
 road:'diffuseColor.rgb*=.92+.1*h2(floor(q*22.))+.05*h2(floor(q*2.));',
 tile:'vec2 b=q/vec2(.3,.15);b.x+=.5*mod(floor(b.y),2.);vec2 e=fract(b),w=fwidth(b);float m=smoothstep(.02,.03+w.x,min(e.x,1.-e.x))*smoothstep(.04,.06+w.y,min(e.y,1.-e.y));diffuseColor.rgb*=mix(.72,1.+.05*h2(floor(b)),m);'};
function grain(m,name){m.customProgramCacheKey=()=>'tex-'+name;m.onBeforeCompile=s=>{
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;varying vec3 wn;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;varying vec3 wn;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}').replace('#include <color_fragment>','#include <color_fragment>\n{vec3 a=abs(wn);vec2 q=a.y>max(a.x,a.z)?wp.xz:a.x>a.z?wp.zy:wp.xy;'+TEX[name]+'}')}}
const geo=(key,make)=>{let g=geos.get(key);if(!g)geos.set(key,g=make());return g};
const rnd=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

export const SKIN=['#f0c7a3','#d99f74','#a86c46','#6e432c'];

export function kit(root){
 let P=root;const anims=[];
 const put=(g,m,x=0,y=0,z=0,o={})=>{const e=new T.Mesh(g,m);e.position.set(x,y,z);if(o.rx||o.ry||o.rz)e.rotation.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');if(o.s)e.scale.set(...[].concat(o.s,o.s,o.s).slice(0,3));
  e.castShadow=o.cast??!(m.transparent||m.emissiveIntensity>1&&m.emissive.getHex());e.receiveShadow=o.receive??!m.transparent;P.add(e);return e};
 const k={T,rnd,anims,
  get at(){return P},
  // a part that moves on its own
  group(x,y,z,f,o={}){const g=new T.Group();g.position.set(x,y,z);if(o.ry)g.rotation.y=o.ry;if(o.rz)g.rotation.z=o.rz;if(o.rx)g.rotation.x=o.rx;if(o.s)g.scale.setScalar(o.s);g.userData.live=!!o.live;P.add(g);const b=P;P=g;f(g);P=b;return g},
  anim:f=>anims.push(f),
  // y is the underside
  box(w,h,d,c,x=0,y=0,z=0,o={}){const r=o.r??Math.min(.04,w/6,h/6,d/6);const g=r>.012?geo(`rb${w}|${h}|${d}|${r}`,()=>new RoundedBoxGeometry(w,h,d,o.seg||2,r)):geo(`b${w}|${h}|${d}`,()=>new T.BoxGeometry(w,h,d));return put(g,mat(c,o),x,y+h/2,z,o)},
  cyl(r1,r2,h,c,x=0,y=0,z=0,o={}){return put(geo(`c${r1}|${r2}|${h}|${o.n||20}|${!!o.open}|${o.arc||0}`,()=>new T.CylinderGeometry(r1,r2,h,o.n||20,1,!!o.open,0,o.arc||Math.PI*2)),mat(c,o),x,o.rx||o.rz?y:y+h/2,z,o)},
  ball(r,c,x=0,y=0,z=0,o={}){return put(geo(`s${r}|${o.n||20}|${o.half||0}`,()=>new T.SphereGeometry(r,o.n||20,Math.ceil((o.n||20)*.7),0,Math.PI*2,0,o.half?Math.PI/2:Math.PI)),mat(c,o),x,y,z,o)},
  ring(r,t,c,x,y,z,o={}){return put(geo(`t${r}|${t}|${o.arc||0}`,()=>new T.TorusGeometry(r,t,10,32,o.arc||Math.PI*2)),mat(c,o),x,y,z,o)},
  tube(p,r,c,o={}){const v=p.map(q=>new T.Vector3(...q)),u=o.straight?(()=>{const q=new T.CurvePath();for(let i=1;i<v.length;i++)q.add(new T.LineCurve3(v[i-1],v[i]));return q})():new T.CatmullRomCurve3(v);return put(new T.TubeGeometry(u,o.seg||p.length*6,r,o.n||8,!!o.closed),mat(c,o),0,0,0,o)},
  // flat outline pushed into depth; pts are [x,y]
  slab(pts,d,c,x=0,y=0,z=0,o={}){const s=Array.isArray(pts)?new T.Shape(pts.map(p=>new T.Vector2(...p))):pts;return put(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:!!o.bevel,bevelSize:o.bevel||0,bevelThickness:o.bevel||0,bevelSegments:2,curveSegments:16}),mat(c,o),x,y,z,o)},
  lathe(pts,c,x=0,y=0,z=0,o={}){return put(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),o.n||24,o.from||0,o.arc||Math.PI*2),mat(c,{two:1,...o}),x,y,z,o)},
  plane(w,h,m,x,y,z,o={}){return put(geo(`p${w}|${h}`,()=>new T.PlaneGeometry(w,h)),mat(m,o),x,y,z,o)},
  floor(w,d,c,x=0,y=0,z=0,o={}){return put(geo(`p${w}|${d}`,()=>new T.PlaneGeometry(w,d)),mat(c,o),x,y,z,{...o,rx:-Math.PI/2,cast:false,tex:o.tex})},
  // painted lettering
  sign(text,w,h,o={}){
   const px=Math.min(1600,Math.max(256,Math.round(w*(o.res||260)))),py=Math.round(px*h/w),cv=document.createElement('canvas');cv.width=px;cv.height=py;const g=cv.getContext('2d');
   if(o.bg){g.fillStyle=o.bg;g.fillRect(0,0,px,py)}o.under?.(g,px,py);
   const L=[].concat(text),lh=py/(L.length+(o.pad??.35));g.textAlign='center';g.textBaseline='middle';g.fillStyle=o.fg||'#fff';
   L.forEach((s,i)=>{let z=lh*(o.size||.95);const font=()=>g.font=`${o.weight||800} ${z}px ${o.font||'"Sofia Sans Extra Condensed"'}, "Arial Narrow", sans-serif`;font();const m=g.measureText(s).width;if(m>px*.9){z*=px*.9/m;font()}
    const y=py/2+(i-(L.length-1)/2)*lh+z*.04;if(o.edge){g.lineWidth=z*.14;g.lineJoin='round';g.strokeStyle=o.edge;g.strokeText(s,px/2,y)}g.fillText(s,px/2,y)});
   const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
   const m=new T.MeshStandardMaterial({map:t,roughness:.7,transparent:!o.bg,alphaTest:o.bg?0:.3});if(o.lit){m.emissive=new T.Color('#fff');m.emissiveMap=t;m.emissiveIntensity=o.lit}
   if(o.bg&&o.depth!==0)put(geo(`b${w}|${h}|sg`,()=>new T.BoxGeometry(w,h,.08)),mat(o.back||o.bg),o.x||0,o.y||0,(o.z||0)-(o.ry?0:.045),o);
   const e=put(new T.PlaneGeometry(w,h),m,o.x||0,o.y||0,(o.z||0),{...o,cast:false});if(o.ry&&o.bg&&o.depth!==0)e.translateZ(.045);return e},
  light(x,y,z,c,i=20,d=14){const l=new T.PointLight(c,i,d,1.8);l.position.set(x,y,z);P.add(l);return l},

  /* ---------- city parts ---------- */
  // a street front. base = height of the ground floor left blank for a shop
  front(x,z,w,floors,o={}){
   const fh=o.fh||3.4,base=o.base??0,h=base+floors*fh+.5,d=o.d||5,c=o.c||'#9c4f3a',trim=o.trim||'#d8cdbb',R=rnd(o.seed||Math.round(x*7+w*13+floors)),n=o.bays||Math.max(2,Math.round(w/2.1)),ww=o.ww||1.05,wh=o.wh||1.9;
   k.group(x,0,z,()=>{
    k.box(w,h,d,c,0,0,-d/2,{r:.03,tex:o.tex===undefined?'brick':o.tex});
    for(let f=0;f<floors;f++)for(let i=0;i<n;i++){const wx=(i+.5)*w/n-w/2,wy=base+f*fh+.75,on=R()<(o.lit||0);
     k.box(ww+.22,wh+.2,.1,trim,wx,wy-.1,.02);k.box(ww,wh,.06,on?(o.litc||'#ffd98a'):(o.glass||'#2b3a4d'),wx,wy,.06,on?{glow:.5,glowColor:o.litg||'#ff9226',r:0}:{rough:.25,r:0});
     k.box(ww,.07,.05,trim,wx,wy+wh/2-.03,.1,{r:0});if(o.mull)k.box(.06,wh,.05,trim,wx,wy,.1,{r:0});
     k.box(ww+.42,.14,.24,trim,wx,wy-.2,.1);if(o.lintel!==0)k.box(ww+.36,.26,.16,trim,wx,wy+wh+.02,.06);
     if(!on&&R()<.5)k.box(ww-.04,wh*(.25+R()*.4),.02,o.blind||'#e9dfc8',wx,wy+wh-wh*.45,.095,{r:0})}
    if(o.cornice!==0){k.box(w+.3,.35,.55,trim,0,h-.1,.1);k.box(w+.1,.22,.3,trim,0,h-.4,.06);for(let i=0;i<w/.8;i++)k.box(.16,.34,.4,trim,(i+.5)*w/Math.round(w/.8)-w/2>w/2?0:(i+.5)*w/Math.ceil(w/.8)-w/2,h-.42,.12)}
    if(o.escape){const ew=o.escape;for(let f=0;f<floors;f++){const y=base+f*fh+.45,m='#23272b';k.box(ew,.07,1.1,m,0,y,.65);for(const[a,b,s]of[[0,1.18,ew]]){k.box(s,.05,.05,m,a,y+.95,b);k.box(s,.04,.04,m,a,y+.5,b)}for(let i=0;i<=ew/.3;i++)k.box(.035,.95,.035,m,-ew/2+i*.3,y,1.18,{r:0});for(const q of[-1,1]){k.box(.05,.05,1.1,m,q*ew/2,y+.95,.65)}
      if(f<floors-1){const L=Math.hypot(fh,1.9),q=f%2?1:-1;for(const e of[.45,.85])k.box(.06,L,.05,m,0,y+fh/2-L/2,e,{rz:q*.51});for(let s=0;s<9;s++)k.box(.06,.04,.42,m,q*(.95-(s+.5)*1.9/9),y+(s+.5)*fh/9,.65,{r:0})}}}
    o.more?.(h)},{ry:o.ry});return h},
  street(w,d,o={}){k.floor(w,d,o.c||'#3c4048',0,o.y||0,o.z||0,{rough:o.wet?.22:.95,tex:o.wet?null:'road'});if(o.walk){k.box(w,.16,o.walk,o.wc||'#a9a69f',0,o.y||0,o.wz??-4,{r:.03});const n=Math.round(w/2);for(let i=1;i<n;i++)k.box(.03,.004,o.walk,'#7f7d78',-w/2+i*w/n,(o.y||0)+.161,o.wz??-4,{r:0,cast:false})}},
  zebra(x,z,n,o={}){for(let i=0;i<n;i++)k.box(o.w||.5,.012,o.l||3,'#e9e7df',x+(i-(n-1)/2)*(o.gap||1),.002,z,{r:0,cast:false})},
  lamp(x,z,o={}){const c=o.c||'#25302e',h=o.h||4.4;k.cyl(.09,.13,h,c,x,0,z);k.cyl(.2,.27,.5,c,x,0,z);k.ball(.27,o.g||'#fff0c4',x,h+.24,z,{glow:o.on?2.4:.15});k.cyl(.02,.3,.2,c,x,h+.45,z);if(o.on)k.light(x,h,z+.5,'#ffd28a',o.on,11)},
  hydrant(x,z,c='#c5392c'){k.cyl(.14,.17,.6,c,x,0,z);k.ball(.16,c,x,.6,z,{half:1});k.cyl(.05,.05,.12,c,x,.74,z);k.cyl(.07,.07,.46,c,x-.0,.2,z,{rz:Math.PI/2});k.cyl(.22,.22,.08,c,x,0,z)},
  tree(x,z,h=5,c='#5f8f4a',o={}){const R=rnd(Math.round(x*31+z*17+h*7)+99);k.cyl(.09*h/4,.16*h/4,h*.55,'#5b4030',x,0,z);for(let i=0;i<(o.n||9);i++){const a=R()*6.3,r=h*.2*R()**.5;k.ball(h*(.13+R()*.1),o.mix&&i%3==0?o.mix:c,x+Math.cos(a)*r,h*(.58+R()*.34),z+Math.sin(a)*r,{n:9,flat:1})}},
  bin(x,z){k.cyl(.3,.24,.85,'#3c5a48',x,0,z,{n:14});k.cyl(.33,.33,.06,'#2c4436',x,.83,z,{n:14});k.box(.4,.1,.3,'#e8e4d6',x,.85,z,{ry:.5,rz:.2})},
  sack(x,z,s=1){k.ball(.38*s,'#1d2024',x,.3*s,z,{s:[1,.85,1],rough:.35,n:10});k.cyl(.02,.1*s,.18*s,'#1d2024',x,.58*s,z,{rough:.35,n:8})},
  cab(x,z,o={}){return k.car(x,z,{c:'#f7b916',cab:1,...o})},
  car(x,z,o={}){const c=o.c||'#7d2b2b',L=o.l||4.9;return k.group(x,0,z,()=>{
   const paint={rough:.28},ch={rough:.2,metal:.9};
   const b=new T.Shape();b.moveTo(-L/2,.38);b.lineTo(-L/2,.9);b.quadraticCurveTo(-L/2,1,-L/2+.15,1.02);b.lineTo(L/2-.35,.98);b.quadraticCurveTo(L/2,.94,L/2,.75);b.lineTo(L/2,.38);b.closePath();k.slab(b,1.72,c,0,0,-.86,{bevel:.05,...paint});
   const r=o.wagon?[[-L/2+.1,1],[-L/2+.25,1.66],[.35,1.68],[1.05,1]]:[[-1.75,1],[-1.15,1.58],[.3,1.6],[1.05,1]];k.slab(r,1.5,'#1d2733',0,0,-.75,{rough:.12});k.box((o.wagon?L/2+.42:1.6),.07,1.56,c,o.wagon?-L/4+.25:-.42,1.6,0,paint);
   for(const s of[-1,1]){for(const q of(o.wagon?[[-L/2+.17,-.2],[-.9,0],[.68,.9]]:[[-1.45,-.8],[-.45,0],[.68,.9]]))k.box(.08,q[1]?.86:.66,.05,c,q[0],q[1]?.87:.97,s*.765,{rz:q[1],...paint});
    for(const a of[-L*.31,L*.31]){k.cyl(.35,.35,.2,'#15171a',a,.35,s*.8,{rx:Math.PI/2});k.cyl(.2,.2,.03,'#c9ced2',a,.35,s*.915,{rx:Math.PI/2,...ch})}
    k.box(L*.9,.05,.03,'#c9ced2',0,.66,s*.925,ch);k.box(.18,.04,.03,'#c9ced2',-.3,.85,s*.93,ch);
    k.cyl(.11,.11,.05,'#fff6d8',L/2+.03,.66,s*.6,{rz:Math.PI/2,glow:o.on?3:.3});k.box(.05,.14,.32,'#c22a20',-L/2-.04,.7,s*.6,{glow:o.on?1.6:.2});
    if(o.cab)for(let i=0;i<14;i++)k.box(.13,.07,.02,i%2?'#1b1b1b':'#f4f1e6',-1.1+i*.13,.75+(i%2?.0:0),s*.93,{r:0})}
   k.box(.1,.16,1.84,'#c9ced2',L/2+.06,.36,0,ch);k.box(.1,.16,1.84,'#c9ced2',-L/2-.06,.36,0,ch);k.box(.05,.24,.8,'#8d959b',L/2+.04,.58,0,ch);
   if(o.cab)k.sign('TAXI',.75,.24,{bg:'#fff3c9',fg:'#1b1b1b',x:-.4,y:1.8,z:.05,lit:o.on?1.1:.2,res:400});
   o.more?.()},{ry:o.ry||0,live:o.live})},

  // steps up to a front door; z is the building line
  stoop(x,z,n,w=2,o={}){const c=o.c||'#8a6a55',h=.18;for(let i=0;i<n;i++)k.box(w,h*(i+1),.32,c,x,0,z+(n-i-.5)*.3+.5,{r:.02});k.box(w,h*n,.6,c,x,0,z+.25);
   if(o.rail!==0)for(const s of[-1,1]){k.box(.2,.7,.3,c,x+s*(w/2+.05),0,z+n*.3+.55);k.tube([[x+s*w/2,.95,z+n*.3+.55],[x+s*w/2,.95+h*n,z+.35],[x+s*w/2,.95+h*n,z+.05]],.035,'#1e2022',{straight:1});for(let i=0;i<=n;i+=1)k.cyl(.018,.018,.95,'#1e2022',x+s*w/2,h*(n-i),z+.45+i*.3,{n:6})}
   k.box(1.25,2.5,.12,o.door||'#4a2f22',x,h*n,z+.02);k.box(1.7,.3,.4,o.trim||c,x,h*n+2.55,z+.05);for(const s of[-1,1])k.box(.2,2.6,.22,o.trim||c,x+s*.75,h*n,z+.05);k.box(.8,.9,.05,'#ffd894',x,h*n+1.3,z+.08,{glow:.4,glowColor:'#ff9226'})},
  // elevated railway running along x
  el(z,y,len,o={}){const c=o.c||'#4f6b5e';for(const s of[-1,1]){k.box(len,1.0,.3,c,0,y-1.0,z+s*2.1);k.box(len,.12,.5,c,0,y-1.05,z+s*2.1);k.box(len,.12,.5,c,0,y-.05,z+s*2.1);for(let i=0;i<len/1.6;i++)k.box(.08,.8,.36,c,-len/2+i*1.6,y-.9,z+s*2.1,{r:0});
    for(let x=-len/2+(o.off||2);x<len/2;x+=o.gap||8){k.box(.42,y-1,.42,c,x,0,z+s*2.1);k.box(.6,.25,.6,c,x,0,z+s*2.1);for(const q of[-1,1])k.box(.14,1.7,.14,c,x+q*.6,y-2.35,z+s*2.1,{rz:-q*.75})}}
   for(let i=0;i<len/.8;i++)k.box(.22,.16,5.2,'#5a4636',-len/2+i*.8,y,z,{r:0});for(const q of[-1.6,-.2,.2,1.6])k.box(len,.12,.08,'#8d959b',0,y+.16,z+q,{r:0,metal:.7})},
  train(x,y,z,n,o={}){const c=o.c||'#b9c0c4';return k.group(x,y,z,()=>{for(let i=0;i<n;i++)k.group(i*15.4,0,0,()=>{k.box(15,2.75,2.7,c,0,.55,0,{r:.12,metal:o.metal??.5,rough:.38});k.box(14.6,.3,2.2,o.roof||'#8a9296',0,3.25,0,{r:.1});k.box(15.02,.3,2.74,o.band||'#2f5aa8',0,1.15,0,{r:0});
    for(const s of[-1,1])for(let j=0;j<9;j++){const dr=j%3==1;k.box(dr?1.1:1.3,dr?2.05:.95,.05,dr?'#8f979b':(o.lit?'#ffe3a6':'#24303c'),-6.4+j*1.6,dr?.75:1.8,s*1.36,{r:0,...(o.lit&&!dr?{glow:.6}:{})});if(dr)k.box(.75,.8,.05,o.lit?'#ffe3a6':'#24303c',-6.4+j*1.6,1.85,s*1.38,{r:0,...(o.lit?{glow:.6}:{})})}
    for(const q of[-5.2,5.2])k.box(2.8,.55,2,'#1c1f22',q,.1,0);
    k.box(.05,1.1,.8,'#24303c',-7.5,1.8,-.75,{r:0});k.box(.05,1.1,.8,'#24303c',-7.5,1.8,.75,{r:0});k.box(.05,1.9,.8,'#8f979b',-7.5,.85,0,{r:0});for(const s of[-1,1])k.cyl(.12,.12,.06,'#fff3c4',-7.53,1.0,s*1.0,{rz:Math.PI/2,glow:2})})},{live:o.live,ry:o.ry})},
  // plain blocks far behind the set
  skyline(z,o={}){const R=rnd(o.seed||5),c=o.c||['#6c7a93','#5f6d88','#7886a0'],W=o.w||80;let x=-W/2;while(x<W/2){const w=4+R()*6,h=(o.h||14)*(.45+R()*.9),q=c[R()*c.length|0];k.box(w,h,4,q,x+w/2,o.y||0,z-R()*5,{r:0,cast:false});if(R()<.3)k.box(w*.5,h*.16,2,q,x+w/2,(o.y||0)+h,z-3,{r:0,cast:false});
    if(o.lit)for(let i=0;i<w/1.3-1;i++)for(let j=1;j<h/1.7-1;j++)if(R()<o.lit)k.box(.5,.75,.04,'#ffdf9a',x+.9+i*1.3,(o.y||0)+j*1.7,z+2.03-0,{r:0,glow:.6,glowColor:'#ff9e38'});x+=w+(o.space||.3)}},
  // people in the street, each a little different
  crowd(list,o={}){const C=o.c||['#3d5a80','#8f4f3a','#5c6b4f','#c9b28a','#6a4a6e','#2f3a44','#b0463a','#d8d2c2'],Hh=['#2a1c14','#4a2f1c','#1b1612','#8a6236','#777'],R=rnd(o.seed||3);for(const[x,z,ry=0]of list){const w=R()<.45;k.fig(x,z,{y:o.y||0,h:1.6+R()*.24,ry:ry+(R()-.5)*.5,top:C[R()*C.length|0],leg:['#2a2f3a','#4a4238','#39424f'][R()*3|0],skin:R()*4|0,hair:Hh[R()*5|0],long2:w,dress:w&&R()<.5?C[R()*C.length|0]:0,hat:o.hats&&!w&&R()<o.hats?'fedora':0,coat:o.coats&&R()<o.coats?1:0,a1:[(R()-.3)*.8,.12,R()*.8],a2:[(R()-.3)*.8,.12,R()*.8],l1:[(R()-.5)*.4,.04],l2:[(R()-.5)*.4,.04]})}},

  /* ---------- people: painted model figures, no faces ---------- */
  // arms/legs: [forward swing, outward] in radians; forward is +z before ry
  fig(x,z,o={}){const h=o.h||1.74,u=h/1.74,skin=typeof o.skin=='string'?o.skin:SKIN[o.skin??0],top=o.top||'#3d5a80',leg=o.leg||'#2a2f3a',a1=o.a1||[0,.12],a2=o.a2||[0,.12],l1=o.l1||[0,.04],l2=o.l2||[0,.04],sit=o.sit;
   return k.group(x,o.y||0,z,g=>{const hip=sit?.0:.86;
    k.group(0,hip,0,()=>{
     for(const[s,l]of[[-1,l1],[1,l2]])k.group(s*.095,.02,0,()=>{const bend=o.knee?.[s<0?0:1]??(sit?1.5:0),c=o.dress?skin:leg;
       k.cyl(.085,.07,.44,c,0,-.44,0,{n:12});k.ball(.071,c,0,-.44,0,{n:12});k.group(0,-.44,0,()=>{k.cyl(.07,.055,.4,o.boots||c,0,-.4,0,{n:12});k.box(.11,.09,.27,o.shoe||'#1c1c20',0,-.46,.05,{r:.035})},{rx:bend})},{rx:-(sit?1.5:l[0]),rz:s*l[1]});
     k.lathe([[0,0],[.15,.0],[.165,.08],[.145,.24],[.175,.42],[.17,.5],[.09,.56],[.055,.58],[0,.58]],o.vest?skin:top,0,-.02,0,{s:[1.12,1,.74],n:18});
     if(o.belt)k.cyl(.165,.165,.05,o.belt,0,.0,0,{s:[1.12,1,.76]});
     if(o.dress){const L=o.long?.86:.46,f=o.flare??.2;k.lathe([[.125,.2],[.16,.04],[.16+f*.6,-L*.55],[.16+f,-L],[.13+f,-L+.01],[.1,0]],o.dress===1?top:o.dress,0,0,0,{s:[1,1,.85],n:26})}
     if(o.coat){k.lathe([[.17,.42],[.19,.1],[.215,-.42],[.2,-.42],[.12,.1]],o.coat===1?top:o.coat,0,0,0,{s:[1.1,1,.82],n:20})}
     if(o.vest)k.slab([[-.17,.04],[-.18,.5],[-.05,.4],[.05,.4],[.18,.5],[.17,.04]],.27,top,0,-.02,-.135,{bevel:.01});
     if(o.shirt){k.slab([[-.055,.54],[.055,.54],[.02,.16],[-.02,.16]],.02,o.shirt,0,0,.115,{rx:-.04});if(o.tie)k.slab([[-.022,.5],[.022,.5],[.03,.22],[0,.17],[-.03,.22]],.012,o.tie,0,0,.14,{rx:-.04})}
     for(const[s,a]of[[-1,a1],[1,a2]])k.group(s*.2,.485,0,()=>{const sl=o.vest||o.bare?skin:top;k.ball(.07,sl,0,0,0,{n:12});k.cyl(.064,.054,.29,sl,0,-.29,0,{n:12});k.ball(.054,sl,0,-.29,0,{n:12});k.group(0,-.29,0,()=>{k.cyl(.052,.042,.25,o.short?skin:sl,0,-.25,0,{n:12});k.ball(.052,skin,0,-.29,0,{n:12,s:[.85,1.15,.7]});o['hold'+(s<0?1:2)]?.()},{rx:-(a[2]??.15)})},{rx:-a[0],rz:s*a[1]});
     k.cyl(.05,.055,.12,skin,0,.54,0,{n:12});
     k.group(0,.74,0,()=>{k.ball(.128,skin,0,0,0,{s:[.9,1.1,.98]});k.ball(.022,skin,0,-.01,.125,{n:8});
      const hc=o.hair;if(hc){k.ball(.141,hc,0,.018,-.018,{s:[.94,1.09,.98],half:1,rx:-.42});if(o.long2||o.bob){k.lathe([[.125,.05],[.15,-.06],[.15,o.bob?-.14:-.3],[.05,o.bob?-.15:-.32]],hc,0,0,-.03,{s:[1,1,.8],from:1.05,arc:Math.PI*2-2.1})}if(o.curl)for(let i=0;i<15;i++){const a=i*2.4;k.ball(.055,hc,Math.cos(a)*.115,.03+(i%4)*.034,-.03+Math.sin(a)*.1,{n:8})}if(o.bun)k.ball(.075,hc,0,.17,-.03)}
      if(o.hat){const q=o.hat,c=o.hatc||'#2a2420';if(q=='cap'){k.ball(.146,c,0,.03,0,{half:1});k.box(.18,.02,.15,c,0,.03,.17,{r:.008})}else{k.cyl(q=='cowboy'?.27:.21,q=='cowboy'?.27:.21,.022,c,0,.08,0,{s:[1,1,q=='cowboy'?.78:.95]});k.cyl(.105,.135,.15,c,0,.09,0);k.cyl(.137,.138,.035,o.band||'#111',0,.1,0)}}
      o.head?.()},{rx:o.nod||0,ry:o.look||0});
     o.more?.()},{ry:o.twist||0,rx:o.lean||0})},{ry:o.ry||0,s:u,live:o.live})}
 };return k}

// Fold still parts into one mesh per material, so a phone draws dozens of things instead of a thousand.
export function bake(root){
 root.updateMatrixWorld(true);const sets=new Map(),gone=[];
 const walk=(e,host,back)=>{if(e.userData.live&&e!=host){host=e;back=new T.Matrix4().copy(e.matrixWorld).invert()}
  if(e.isMesh&&!e.userData.keep){const key=host.id+'|'+e.material.id+'|'+e.castShadow+e.receiveShadow;let s=sets.get(key);if(!s)sets.set(key,s={host,m:e.material,c:e.castShadow,r:e.receiveShadow,parts:[],n:0,i:0,index:false});
   const g=e.geometry,n=g.attributes.position.count;s.parts.push([g,new T.Matrix4().multiplyMatrices(back,e.matrixWorld)]);s.n+=n;s.i+=g.index?g.index.count:n;if(g.index)s.index=true;gone.push(e)}
  for(const c of e.children)walk(c,host,back)};
 walk(root,null,new T.Matrix4());for(const e of gone)e.removeFromParent();
 const N=new T.Matrix3();
 for(const s of sets.values()){const P=new Float32Array(s.n*3),Q=new Float32Array(s.n*3),U=s.m.map?new Float32Array(s.n*2):null,I=s.index?new(s.n>65535?Uint32Array:Uint16Array)(s.i):null;let v=0,w=0;
  for(const[g,M]of s.parts){const p=g.attributes.position.array,q=g.attributes.normal.array,n=p.length/3,m=M.elements,k=N.getNormalMatrix(M).elements;
   for(let i=0,o=v*3;i<p.length;i+=3,o+=3){let x=p[i],y=p[i+1],z=p[i+2];P[o]=m[0]*x+m[4]*y+m[8]*z+m[12];P[o+1]=m[1]*x+m[5]*y+m[9]*z+m[13];P[o+2]=m[2]*x+m[6]*y+m[10]*z+m[14];
    x=q[i];y=q[i+1];z=q[i+2];const a=k[0]*x+k[3]*y+k[6]*z,b=k[1]*x+k[4]*y+k[7]*z,c=k[2]*x+k[5]*y+k[8]*z,l=1/(Math.sqrt(a*a+b*b+c*c)||1);Q[o]=a*l;Q[o+1]=b*l;Q[o+2]=c*l}
   if(U)U.set(g.attributes.uv.array,v*2);if(I){if(g.index){const a=g.index.array;for(let i=0;i<a.length;i++)I[w++]=a[i]+v}else for(let i=0;i<n;i++)I[w++]=v+i}v+=n}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q,3));if(U)g.setAttribute('uv',new T.BufferAttribute(U,2));if(I)g.setIndex(new T.BufferAttribute(I,1));
  const e=new T.Mesh(g,s.m);e.castShadow=s.c;e.receiveShadow=s.r;e.userData.own=1;e.matrixAutoUpdate=false;s.host.add(e)}
}
