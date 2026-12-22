// The model city: New York on a tabletop, about 480 metres to a unit, built from the city's own map data.
// The map data is big, so it is fetched after the first set is up. Ask survey() before building the city or using LEGS or others().
export let LAND;let PARK,ROADS,FINE,CITY=[],asked=null;
export const LEGS=[];
export const survey=()=>asked??=import('./geo.js').then(g=>{({LAND,PARK,ROADS,FINE,CITY}=g);LEGS.push(...legs(g.ROUTES))},e=>{asked=null;throw e});
export const flat=([a,b])=>[(a+74.26)*Math.cos(40.7*Math.PI/180)*2300,(40.92-b)*2300];
export const put=([x,y])=>[(x-520)/10,(y-430)/10];
export const spot=ll=>put(flat(ll));
export const TOP=.34;
export const others=mine=>CITY.filter(c=>!mine.has(c[0].toLowerCase())).map(([t,y,d,p,a,b])=>({t,y,d,p,at:put([a,b])}));
const lines=d=>d.split('M').slice(1).map(t=>t.replace('Z','').split('L').map(q=>put(q.split(' ').map(Number))));

export const CITY_SET={keep:1,near:1,far:420,sky:['#1b3759','#2f5a86'],fog:['#22406b',120,300],hemi:['#cfe2f4','#3a4f66',1.25],key:['#ffd9a0',2.5,[-34,34,26]],span:52,env:.3,
 build(k){const T=k.T,V=(x,y)=>new T.Vector2(x,-y),keep=e=>{e.userData.keep=1;return e};
  k.floor(900,900,'#1d3a62',0,0,0,{rough:.75});
  // land
  for(const p of lines(Object.values(LAND).join(''))){if(p.length<4)continue;const g=new T.ExtrudeGeometry(new T.Shape(p.map(q=>V(...q))),{depth:TOP,bevelEnabled:false});const m=k.plane(1,1,'#8b9fae',0,0,0,{});m.geometry=g;m.rotation.x=-Math.PI/2;m.castShadow=false}
  for(const p of lines(PARK)){if(p.length<4)continue;const m=k.plane(1,1,'#5f8f6c',0,TOP+.03,0,{});m.geometry=new T.ShapeGeometry(new T.Shape(p.map(q=>V(...q))));m.rotation.x=-Math.PI/2;m.castShadow=false}
  const ribbon=(L,w,c,y)=>{const v=[],n=[];for(const p of L)for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[d,e]=p[i],l=Math.hypot(d-a,e-b)||1,x=(b-e)/l*w,z=(d-a)/l*w;for(const q of[[a+x,b+z],[d+x,e+z],[a-x,b-z],[d+x,e+z],[d-x,e-z],[a-x,b-z]]){v.push(q[0],y,q[1]);n.push(0,1,0)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2));const m=k.plane(1,1,c,0,0,0,{two:1});m.geometry=g;m.castShadow=false};
  ribbon(lines(ROADS),.055,'#5f7486',TOP+.09);ribbon(lines(FINE),.02,'#768a9a',TOP+.06);
  // draw the map small, then read it back to know where a building may stand
  const N=1000,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true});const col={'Manhattan':'#f00','Brooklyn':'#0f0','Queens':'#0f0','Bronx':'#0f0','Staten Island':'#00f'};for(const b in LAND){g.fillStyle=col[b]||'#0f0';g.fill(new Path2D(LAND[b]))}g.fillStyle='#000';g.fill(new Path2D(PARK));const px=g.getImageData(0,0,N,N).data,at=(x,z)=>{const X=Math.round(x*10+520),Y=Math.round(z*10+430);if(X<0||Y<0||X>=N||Y>=N)return 0;const i=(Y*N+X)*4;return px[i]>200?1:px[i+1]>200?2:px[i+2]>200?3:0};
  const R=k.rnd(11),B=[],hill=(x,z,ll,r)=>{const[a,b]=spot(ll);return Math.exp(-((x-a)**2+(z-b)**2)/(r*r))};
  const lay=(want,step,ang,x0,x1,z0,z1)=>{const s=Math.sin(ang),q=Math.cos(ang),D=70;for(let u=-D;u<D;u+=step)for(let v=-D;v<D;v+=step){const x=u*q-v*s-3,z=u*s+v*q;if(x<x0||x>x1||z<z0||z>z1)continue;const e=step*.42;if(at(x,z)!=want||at(x+e,z)!=want||at(x-e,z)!=want||at(x,z+e)!=want||at(x,z-e)!=want)continue;const mid=hill(x,z,[-73.98,40.7555],2.6),down=hill(x,z,[-74.0105,40.7085],1.5),dt=hill(x,z,[-73.985,40.692],1.1)+hill(x,z,[-73.942,40.7475],1.1);let h=want==1?.2+R()*.28+(mid*2.3+down*2.5)*(.25+R()*.9):.07+R()*.11+dt*(.3+R()*1.1);if(R()<(want==1?.05:.3))continue;B.push([x,z,step*(.55+R()*.2),h,step*(.55+R()*.2),ang])}};
  const A=29*Math.PI/180;lay(1,.44,A,-60,60,-60,60);lay(2,.62,.2,-60,60,-60,60);lay(3,.8,.5,-60,60,-60,60);
  const im=keep(new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:'#fff',roughness:.8}),B.length)),m=new T.Matrix4(),e=new T.Euler(),Q=new T.Quaternion(),tint=['#f4f1ea','#e6e9ea','#dfe3e4','#efe3d2','#d8e0e6'].map(t=>new T.Color(t)),warm=new T.Color('#ffd58a');B.forEach(([x,z,w,h,d,a],i)=>{m.compose(new T.Vector3(x,h/2,z),Q.setFromEuler(e.set(0,-a,0)),new T.Vector3(w,h,d));im.setMatrixAt(i,m);im.setColorAt(i,R()<.035?warm:tint[R()*5|0])});im.castShadow=im.receiveShadow=true;im.frustumCulled=false;const tall=k.group(0,TOP,0,()=>{k.at.add(im);
  // a few things you can recognise from the air
  const on=(ll,f)=>{const[x,z]=spot(ll);k.group(x,0,z,f)},w='#fbf8f0';
  on([-73.98566,40.74844],()=>{k.box(.42,1.5,.34,w,0,0,0);k.box(.3,1.1,.26,w,0,1.5,0);k.box(.2,.6,.18,w,0,2.6,0);k.cyl(.02,.06,.7,'#f7b916',0,3.2,0,{glow:.6})});
  on([-74.0131,40.7127],()=>{k.cyl(.2,.34,3.5,'#bcd6ea',0,0,0,{n:4,rough:.2,metal:.3});k.cyl(.01,.03,.7,w,0,3.5,0)});
  on([-73.9754,40.7516],()=>{k.box(.3,2.2,.26,w,0,0,0);k.cyl(0,.17,.75,'#c9d6dd',0,2.2,0,{n:8,metal:.7,rough:.3})});
  on([-74.0445,40.6892],()=>{k.box(.5,.3,.5,'#d8cdb8',0,-.3,0);k.cyl(.07,.16,.8,'#6fb59a',0,0,0);k.ball(.09,'#6fb59a',0,.88,0);k.cyl(.03,.03,.4,'#6fb59a',.12,.75,0);k.ball(.05,'#f7b916',.12,1.2,0,{glow:2})});
  on([-73.97984,40.57424],()=>{k.group(0,.75,0,()=>{k.ring(.62,.035,'#c9202f',0,0,0);for(let i=0;i<6;i++)k.cyl(.012,.012,1.24,w,0,0,0,{rz:i*Math.PI/6});for(let i=0;i<12;i++)k.ball(.05,'#f7b916',Math.cos(i*Math.PI/6)*.62,Math.sin(i*Math.PI/6)*.62,0)},{ry:.3})});
  on([-73.8449,40.7462],()=>{for(const a of[0,.8,1.6,2.4])k.ring(.42,.018,'#dfe7ea',0,.55,0,{ry:a});k.ring(.42,.018,'#dfe7ea',0,.55,0,{rx:Math.PI/2})});
  },{live:1});CITY_SET.tall=tall;const w='#fbf8f0';
  k.group(...(([x,z])=>[x,.06,z])(spot([-74.03575,40.67633])),()=>{k.box(.34,.14,1.0,'#e8752a',0,0,0,{r:.05});k.box(.26,.13,.7,'#f08a3a',0,.14,0);k.box(.2,.1,.12,w,0,.27,.2)},{ry:.5});
  // the cab and its route, used by the ride
  const cab=k.group(0,TOP+.1,0,()=>k.cab(0,0,{ry:0}),{live:1,s:.24});cab.visible=false;CITY_SET.cab=cab;
  // the city's own list of film locations, as small red posts
  const posts=k.group(0,0,0,()=>{for(const[, , , ,a,b]of CITY){const[x,z]=put([a,b]);k.cyl(.035,.035,.5,'#c9202f',x,TOP,z,{n:6,cast:false});k.ball(.12,'#c9202f',x,TOP+.55,z,{n:10,cast:false})}},{live:1});CITY_SET.posts=posts;
  CITY_SET.trail=null;CITY_SET.root=k.at;CITY_SET.T=T;
 },
 shots:[{at:[-1,0,3],w:62,h:64,yaw:0,pitch:56,pw:36,ph:62,pat:[-1.5,0,5.5]}]};

// the four legs of the ride, in tabletop units, with running length
const legs=R=>R.map(r=>{const p=r.line.map(put),d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{miles:r.miles,names:r.names,p,d,len:d.at(-1)}});
export function along(L,u){const t=Math.max(0,Math.min(1,u))*L.len;let i=1;while(i<L.d.length-1&&L.d[i]<t)i++;const f=(t-L.d[i-1])/((L.d[i]-L.d[i-1])||1),a=L.p[i-1],b=L.p[i];return{x:a[0]+(b[0]-a[0])*f,z:a[1]+(b[1]-a[1])*f,h:Math.atan2(b[0]-a[0],b[1]-a[1])}}
export function street(L,u){let n=L.names[0][1];for(const[m,t]of L.names)if(m<=u*L.miles)n=t;return n}
export function trail(leg){const S=CITY_SET,T=S.T;if(S.trail){S.trail.removeFromParent();S.trail.geometry.dispose();S.trail=null}if(leg==null)return;const p=LEGS[leg].p,q=new T.CurvePath();for(let i=1;i<p.length;i++)q.add(new T.LineCurve3(new T.Vector3(p[i-1][0],TOP+.12,p[i-1][1]),new T.Vector3(p[i][0],TOP+.12,p[i][1])));S.trail=new T.Mesh(new T.TubeGeometry(q,p.length*3,.1,6),new T.MeshStandardMaterial({color:'#f7b916',emissive:'#f7b916',emissiveIntensity:.35}));S.root.add(S.trail)}
