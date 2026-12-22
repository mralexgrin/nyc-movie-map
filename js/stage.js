// One camera, one light rig, one set at a time.
import * as T from 'three';
import {RoomEnvironment} from '../vendor/RoomEnvironment.js';
import {kit,bake} from './kit.js';

const D=Math.PI/180,ease=u=>u<.5?4*u*u*u:1-(-2*u+2)**3/2;
export function makeStage(canvas,{still=false,shot:grab=false}={}){
 const gl=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:grab,powerPreference:'high-performance'});
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.05;
 const cam=new T.PerspectiveCamera(32,1,.1,260);
 let scene=null,set=null,anims=[],W=1,H=1,pad={l:0,r:0,t:0,b:0},goal=pad,kept=new Map(),shot=null,look={yaw:0,pitch:0},aim={yaw:0,pitch:0},from=null,t0=0,dur=0,raf=0,clock=0,last=0,onframe=null,best=Math.min(2,devicePixelRatio||1);
 gl.shadowMap.autoUpdate=false;let env=light();function light(){const p=new T.PMREMGenerator(gl),t=p.fromScene(new RoomEnvironment(),.04).texture;p.dispose();return t}
 // when frames run late, give up what is least missed first: how often moving shadows are redrawn, then sharpness, then shadow detail
 const LEVELS=[{ratio:2,shadow:2048,every:1},{ratio:2,shadow:2048,every:2},{ratio:1.5,shadow:2048,every:2},{ratio:1.5,shadow:1024,every:2},{ratio:1.25,shadow:1024,every:3},{ratio:1,shadow:1024,every:3}];
 let level=0,ceiling=0,settled=false,first=0,times=[],good=0;
 const ratio=()=>grab?best:Math.min(best,LEVELS[level].ratio);
 function setLevel(n){level=n;times=[];good=0;dress();size()}
 function dress(){const l=scene?.userData.key,q=LEVELS[level].shadow;if(l&&l.shadow.mapSize.x!=q){l.shadow.mapSize.set(q,q);l.shadow.map?.dispose();l.shadow.map=null;gl.shadowMap.needsUpdate=true}}
 function pace(ms){if(grab)return;if(!ms){ceiling=0;settled=false;tried=-1;first=0;return setLevel(0)}times.push(ms);if(times.length<24)return;const a=[...times].sort((x,y)=>x-y)[14];times=[];
  // full quality was put back at this speed; think again only if it gets slower still
  if(settled){if(a>first*1.35)settled=false;else return}
  if(a>23){good=0;if(!level)first=a;if(level<LEVELS.length-1){setLevel(level+1)}
   // nothing helped, so drawing was never the reason (a phone saving power, say): put the quality back
   else if(first&&a>first*.92){settled=true;setLevel(0)}}
  else if(a<18.5&&level>ceiling&&++good>12){tried=level-1;setLevel(tried)}else if(tried==level&&good>6)tried=-1
  if(a>23&&tried>=0&&level==tried+1){ceiling=level;tried=-1}}
 let tried=-1;
 // a shot names what must fit (w x h metres round a point) and the angle; the lens works out the distance for any screen
 function place(s){const pw=Math.max(80,W-pad.l-pad.r),ph=Math.max(80,H-pad.t-pad.b),v=Math.tan(cam.fov*D/2),unit=2*v/H,portrait=W/H<.8,w=portrait&&s.pw||s.w,h=portrait&&s.ph||s.h;return{at:new T.Vector3(...(portrait&&s.pat||s.at)),yaw:(s.yaw||0)*D,pitch:(s.pitch??6)*D,dist:Math.max(w/(unit*pw),h*(portrait&&pw/ph>.8?.84:1)/(unit*ph))}}
 function pose(p){const y=p.yaw+look.yaw,q=Math.max(-.02,Math.min(1.35,p.pitch+look.pitch)),c=Math.cos(q);cam.position.set(p.at.x+Math.sin(y)*c*p.dist,Math.max(.12,p.at.y+Math.sin(q)*p.dist),p.at.z+Math.cos(y)*c*p.dist);cam.lookAt(p.at);if(scene.fog&&set.fog){const far=Math.max(0,p.dist-set.shots[0].h*1.9);scene.fog.near=set.fog[1]+far;scene.fog.far=set.fog[2]+far}cam.setViewOffset(W,H,(pad.r-pad.l)/2,(pad.b-pad.t)/2,W,H);cam.updateMatrixWorld()}
 function now(){const b=place(shot);if(!from)return b;const u=Math.min(1,(clock-t0)/dur);if(u>=1){from=null;return b}const e=(from.curve||ease)(u);return{at:from.at.clone().lerp(b.at,e),yaw:from.yaw+(b.yaw-from.yaw)*e,pitch:from.pitch+(b.pitch-from.pitch)*e,dist:Math.exp(Math.log(from.dist)+(Math.log(b.dist)-Math.log(from.dist))*e)}}
 const near=(a,b,e)=>Math.abs(a-b)<e?b:a+(b-a)*.12;
 // Everything that can change how the set looks, as a list of numbers. The same list twice means the picture on screen is still right.
 let had=[],eye=[],casts=new WeakMap(),beat=0,owed=true;
 // has the camera itself moved since the last frame?
 function moved(){let d=false;const m=cam.matrixWorld.elements,p=cam.projectionMatrix.elements;for(let i=0;i<16;i++){if(eye[i]!==m[i]||eye[i+16]!==p[i])d=true;eye[i]=m[i];eye[i+16]=p[i]}return d}
 function changed(){let shade=false,diff=false,n=0;const add=(v,s)=>{if(had[n]!==v){diff=true;if(s)shade=true;had[n]=v}n++};
  const see=e=>{if(!e.visible)return;let c=casts.get(e);if(c==null){c=false;e.traverse(x=>{if(x.castShadow)c=true});casts.set(e,c)}
   add(e.id,true);const t=e.material;if(t&&!Array.isArray(t)){add(t.id);add(t.version);add(t.opacity);const q=t.color,g=t.emissive;if(q)add(q.r+q.g*3+q.b*7);if(g)add((g.r+g.g*3+g.b*7)*(1+t.emissiveIntensity));add(t.map?.version||0)}
   // a folded mesh never moves by itself
   if(e.userData.own)return;
   const o=e.position,q=e.quaternion,z=e.scale;add(o.x,c);add(o.y,c);add(o.z,c);add(q.x,c);add(q.y,c);add(q.z,c);add(q.w,c);add(z.x,c);add(z.y,c);add(z.z,c);
   if(e.isLight){add(e.intensity);add(e.color.r+e.color.g*3+e.color.b*7)}
   if(e.geometry){add(e.geometry.id,c);add(e.geometry.attributes.position?.version||0,c)}if(e.isInstancedMesh){add(e.instanceMatrix.version,c);add(e.count,c);add(e.instanceColor?.version||0)}
   for(const k of e.children)see(k)};
  see(scene);if(had.length!=n){diff=shade=true;had.length=n;casts=new WeakMap()}if(shade)owed=true;return diff}
 // force: draw even if nothing has moved
 function frame(force=true){if(!scene)return false;for(const e in pad)pad[e]=near(pad[e],goal[e],.5);look.yaw=near(look.yaw,aim.yaw,2e-5);look.pitch=near(look.pitch,aim.pitch,2e-5);pose(now());for(const f of anims)f(clock);
  const m=moved();onframe?.(clock,m);const d=changed()||m;if(!d&&!force)return false;
  if(owed&&(force||++beat%LEVELS[level].every==0)){gl.shadowMap.needsUpdate=true;owed=false}
  gl.render(scene,cam);return true}
 let drew=false;const dot=new T.Vector3();
 function loop(t){raf=requestAnimationFrame(loop);const ms=t-last,dt=Math.min(.05,ms/1000||0);
  // a long gap is a set being built or the phone being put down, not slow drawing
  if(last&&drew&&ms<200&&!document.hidden)pace(ms);last=t;clock+=dt;drew=frame(owed&&++rest>3);if(drew)rest=0}
 let rest=0;
 canvas.addEventListener('webglcontextrestored',()=>{env=light();for(const x of[scene,...[...kept.values()].map(k=>k.scene)])if(x)x.environment=env;had=[];owed=true;gl.shadowMap.needsUpdate=true;if(scene)frame()});
 function size(){W=canvas.clientWidth||1;H=canvas.clientHeight||1;gl.setPixelRatio(ratio());gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();frame()}
 function drop(){if(!scene)return;if(set?.keep){scene=null;anims=[];return}scene.traverse(e=>{if(e.isMesh){if(e.userData.own)e.geometry.dispose();const m=e.material;if(m.map){m.map.dispose();m.dispose()}}if(e.isLight)e.dispose?.()});scene.background?.dispose?.();scene=null;anims=[]}
 function load(s){drop();times=[];if(!settled&&level)first=0;set=s;had=[];owed=true;gl.shadowMap.needsUpdate=true;cam.near=s.near||.1;cam.far=s.far||260;cam.updateProjectionMatrix();clock=0;from=null;aim={yaw:0,pitch:0};look={yaw:0,pitch:0};shot=s.shots[0];if(kept.has(s)){({scene,anims}=kept.get(s));dress();return}scene=new T.Scene();const[a,b]=s.sky,cv=document.createElement('canvas');cv.width=4;cv.height=512;const g=cv.getContext('2d'),q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,a);q.addColorStop(s.horizon||.8,b);g.fillStyle=q;g.fillRect(0,0,4,512);const bg=new T.CanvasTexture(cv);bg.colorSpace=T.SRGBColorSpace;scene.background=bg;
  scene.environment=env;scene.environmentIntensity=s.env??.35;if(s.fog)scene.fog=new T.Fog(s.fog[0],s.fog[1],s.fog[2]);
  scene.add(new T.HemisphereLight(s.hemi?.[0]||a,s.hemi?.[1]||'#6b5b4b',s.hemi?.[2]??1));
  const key=new T.DirectionalLight(s.key[0],s.key[1]);key.position.set(...s.key[2]);const c=s.span||16;key.target.position.set(0,2,0);key.castShadow=true;key.shadow.mapSize.set(LEVELS[level].shadow,LEVELS[level].shadow);scene.userData.key=key;Object.assign(key.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:1,far:90});key.shadow.bias=-.0004;key.shadow.normalBias=.035;key.shadow.radius=4;scene.add(key,key.target);
  if(s.rim){const r=new T.DirectionalLight(s.rim[0],s.rim[1]);r.position.set(...s.rim[2]);scene.add(r)}
  const root=new T.Group(),k=kit(root);root.userData.live=true;s.build(k);bake(root);scene.add(root);anims=still?[]:k.anims;if(still)k.anims.forEach(f=>f(1.2));if(s.keep)kept.set(s,{scene,anims});gl.compile(scene,cam)}
 // resolves when the graphics chip has everything it needs, so the first picture does not freeze the page
 const ready=()=>scene?Promise.race([gl.compileAsync(scene,cam),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();
 return{gl,cam,load,ready,size,frame:()=>frame(),ease,get quality(){return level},get set(){return set},get calls(){return gl.info.render},get shot(){return shot},
  cut(i){from=null;pad={...goal};shot=typeof i=='number'?set.shots[i]:i;aim={yaw:0,pitch:0};look={yaw:0,pitch:0};frame()},
  go(i,ms=1900,curve){const n=typeof i=='number'?set.shots[i]:i;if(still)return this.cut(n);const p=now();p.yaw+=look.yaw;p.pitch+=look.pitch;look={yaw:0,pitch:0};aim={yaw:0,pitch:0};p.curve=curve;from=p;t0=clock;dur=ms/1000;shot=n},
  turn(dx,dy,free=.5){aim.yaw=Math.max(-free,Math.min(free,aim.yaw+dx));aim.pitch=Math.max(-.22,Math.min(.4,aim.pitch+dy))},
  pad(p,now){goal={l:0,r:0,t:0,b:0,...p};if(now||still||!raf){pad={...goal};frame()}},
  // follow: move the current shot without restarting a camera move
  aim(s){shot=s},get moving(){return!!from},get span(){return[W,H]},get raw(){return kept},
  where(p){const v=dot.set(p[0],p[1],p[2]).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H,v.z<1]},
  play(f){onframe=f||null;if(!raf){last=0;raf=requestAnimationFrame(loop)}},pause(){cancelAnimationFrame(raf);raf=0},drop,pace,time(t){clock=t}}}
