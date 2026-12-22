// One camera, one light rig, one set at a time.
import * as T from 'three';
import {RoomEnvironment} from '../vendor/RoomEnvironment.js';
import {kit,bake} from './kit.js';

const D=Math.PI/180,ease=u=>u<.5?4*u*u*u:1-(-2*u+2)**3/2;
export function makeStage(canvas,{still=false,shot:grab=false}={}){
 const gl=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:grab,powerPreference:'high-performance'});
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.05;
 const cam=new T.PerspectiveCamera(32,1,.1,260),pm=new T.PMREMGenerator(gl),env=pm.fromScene(new RoomEnvironment(),.04).texture;
 let scene=null,set=null,anims=[],W=1,H=1,pad={l:0,r:0,t:0,b:0},goal=pad,kept=new Map(),shot=null,look={yaw:0,pitch:0},aim={yaw:0,pitch:0},from=null,t0=0,dur=0,raf=0,clock=0,last=0,onframe=null,slow=0,ratio=Math.min(2,devicePixelRatio||1);
 // a shot names what must fit (w x h metres round a point) and the angle; the lens works out the distance for any screen
 function place(s){const pw=Math.max(80,W-pad.l-pad.r),ph=Math.max(80,H-pad.t-pad.b),v=Math.tan(cam.fov*D/2),unit=2*v/H,portrait=W/H<.8,w=portrait&&s.pw||s.w,h=portrait&&s.ph||s.h;return{at:new T.Vector3(...(portrait&&s.pat||s.at)),yaw:(s.yaw||0)*D,pitch:(s.pitch??6)*D,dist:Math.max(w/(unit*pw),h*(portrait&&pw/ph>.8?.84:1)/(unit*ph))}}
 function pose(p){const y=p.yaw+look.yaw,q=Math.max(-.02,Math.min(1.35,p.pitch+look.pitch)),c=Math.cos(q);cam.position.set(p.at.x+Math.sin(y)*c*p.dist,Math.max(.12,p.at.y+Math.sin(q)*p.dist),p.at.z+Math.cos(y)*c*p.dist);cam.lookAt(p.at);if(scene.fog&&set.fog){const far=Math.max(0,p.dist-set.shots[0].h*1.9);scene.fog.near=set.fog[1]+far;scene.fog.far=set.fog[2]+far}cam.setViewOffset(W,H,(pad.r-pad.l)/2,(pad.b-pad.t)/2,W,H);cam.updateMatrixWorld()}
 function now(){const b=place(shot);if(!from)return b;const u=Math.min(1,(clock-t0)/dur);if(u>=1){from=null;return b}const e=(from.curve||ease)(u);return{at:from.at.clone().lerp(b.at,e),yaw:from.yaw+(b.yaw-from.yaw)*e,pitch:from.pitch+(b.pitch-from.pitch)*e,dist:Math.exp(Math.log(from.dist)+(Math.log(b.dist)-Math.log(from.dist))*e)}}
 function frame(){if(!scene)return;for(const e in pad)pad[e]=Math.abs(goal[e]-pad[e])<.5?goal[e]:pad[e]+(goal[e]-pad[e])*.12;look.yaw+=(aim.yaw-look.yaw)*.12;look.pitch+=(aim.pitch-look.pitch)*.12;pose(now());for(const f of anims)f(clock);gl.render(scene,cam);onframe?.(clock)}
 function loop(t){raf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);
  // drop sharpness before dropping frames
  if(last&&!document.hidden){slow=slow*.95+(t-last)*.05;if(slow>30&&ratio>1){ratio=Math.max(1,ratio-.25);slow=16;size()}}last=t;clock+=dt;frame()}
 function size(){W=canvas.clientWidth||1;H=canvas.clientHeight||1;gl.setPixelRatio(ratio);gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();frame()}
 function drop(){if(!scene)return;if(set?.keep){scene=null;anims=[];return}scene.traverse(e=>{if(e.isMesh&&e.userData.own)e.geometry.dispose();if(e.isLight)e.dispose?.()});scene=null;anims=[]}
 function load(s){drop();set=s;cam.near=s.near||.1;cam.far=s.far||260;cam.updateProjectionMatrix();clock=0;from=null;aim={yaw:0,pitch:0};look={yaw:0,pitch:0};shot=s.shots[0];if(kept.has(s)){({scene,anims}=kept.get(s));return}scene=new T.Scene();const[a,b]=s.sky,cv=document.createElement('canvas');cv.width=4;cv.height=512;const g=cv.getContext('2d'),q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,a);q.addColorStop(s.horizon||.8,b);g.fillStyle=q;g.fillRect(0,0,4,512);const bg=new T.CanvasTexture(cv);bg.colorSpace=T.SRGBColorSpace;scene.background=bg;
  scene.environment=env;scene.environmentIntensity=s.env??.35;if(s.fog)scene.fog=new T.Fog(s.fog[0],s.fog[1],s.fog[2]);
  scene.add(new T.HemisphereLight(s.hemi?.[0]||a,s.hemi?.[1]||'#6b5b4b',s.hemi?.[2]??1));
  const key=new T.DirectionalLight(s.key[0],s.key[1]);key.position.set(...s.key[2]);const c=s.span||16;key.target.position.set(0,2,0);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:1,far:90});key.shadow.bias=-.0004;key.shadow.normalBias=.035;key.shadow.radius=4;scene.add(key,key.target);
  if(s.rim){const r=new T.DirectionalLight(s.rim[0],s.rim[1]);r.position.set(...s.rim[2]);scene.add(r)}
  const root=new T.Group(),k=kit(root);root.userData.live=true;s.build(k);bake(root);scene.add(root);anims=still?[]:k.anims;if(still)k.anims.forEach(f=>f(1.2));if(s.keep)kept.set(s,{scene,anims});gl.compile(scene,cam)}
 return{gl,cam,load,size,frame,ease,get set(){return set},get calls(){return gl.info.render},get shot(){return shot},
  cut(i){from=null;pad={...goal};shot=typeof i=='number'?set.shots[i]:i;aim={yaw:0,pitch:0};look={yaw:0,pitch:0};frame()},
  go(i,ms=1900,curve){const n=typeof i=='number'?set.shots[i]:i;if(still)return this.cut(n);const p=now();p.yaw+=look.yaw;p.pitch+=look.pitch;look={yaw:0,pitch:0};aim={yaw:0,pitch:0};p.curve=curve;from=p;t0=clock;dur=ms/1000;shot=n},
  turn(dx,dy,free=.5){aim.yaw=Math.max(-free,Math.min(free,aim.yaw+dx));aim.pitch=Math.max(-.22,Math.min(.4,aim.pitch+dy))},
  pad(p,now){goal={l:0,r:0,t:0,b:0,...p};if(now||still||!raf){pad={...goal};frame()}},
  // follow: move the current shot without restarting a camera move
  aim(s){shot=s},get moving(){return!!from},get span(){return[W,H]},get raw(){return kept},
  where(p){const v=new T.Vector3(...p).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H,v.z<1]},
  play(f){onframe=f||null;if(!raf){last=0;raf=requestAnimationFrame(loop)}},pause(){cancelAnimationFrame(raf);raf=0},drop,time(t){clock=t}}}
