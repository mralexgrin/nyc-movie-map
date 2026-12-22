// My walk: places people save, put in walking order and handed to Google Maps. Everything stays on this device.
import {LAND,CITY_SET,TOP,flat,spot} from './city.js'; // LAND arrives with the map data: ask survey() before show()

const KEY='nyc-walk',NEAR=1.5,BEND=1.3; // the longest stretch we call a walk, in miles; how much longer streets are than a straight line
const READY=['home-alone-2','big','breakfast-at-tiffanys','seven-year-itch'];
// where to stand when the scene itself is out on the water
const FERRY={ll:[-74.0131,40.7013],p:'Whitehall Terminal, for the Staten Island Ferry'};

/* ---------- places and distances ---------- */
let shapes=null;const coast=()=>shapes??=Object.entries(LAND).flatMap(([b,d])=>d.split('M').slice(1).map((t,i)=>{const p=t.replace('Z','').split('L').map(q=>q.split(' ').map(Number));return{p,id:/Brooklyn|Queens/.test(b)&&p.length>900?'Brooklyn and Queens':b+i}}));
const inside=([x,y],p)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y!=d>y&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
const edge=([x,y],p)=>{let m=1e9;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],l=(c-a)**2+(d-b)**2,t=l&&Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/l));m=Math.min(m,Math.hypot(a+t*(c-a)-x,b+t*(d-b)-y))}return m};
// which piece of land a place stands on. Nobody walks across a river here, and out on the water is nowhere
const land=ll=>{const q=flat(ll),s=coast().find(s=>inside(q,s.p));if(s)return s.id;const[d,id]=shapes.map(s=>[edge(q,s.p),s.id]).sort((a,b)=>a[0]-b[0])[0];return d<10?id:'water '+ll};
const crow=(a,b)=>{const p=flat(a.ll),q=flat(b.ll);return Math.hypot(p[0]-q[0],p[1]-q[1])/2300*69};
const foot=(a,b)=>crow(a,b)*BEND,sum=L=>L.slice(1).reduce((n,s,i)=>n+foot(L[i],s),0);
const say=m=>m<.95?`about ${Math.max(.1,m).toFixed(1)} miles`:Math.round(m*10)==10?'about 1 mile':`about ${m<10?m.toFixed(1):Math.round(m)} miles`;
const Cap=s=>s[0].toUpperCase()+s.slice(1),between=m=>m<.03?'Same spot':m<.1?'Around the corner':Cap(say(m));
// nearest neighbour, trying each place as the start
function order(L){let best=L,len=Infinity;for(const first of L.length>40?L.slice(0,1):L){const left=L.filter(s=>s!=first),out=[first];while(left.length){const h=out.at(-1);let k=0;left.forEach((s,i)=>{if(crow(h,s)<crow(h,left[k]))k=i});out.push(left.splice(k,1)[0])}const n=sum(out);if(n<len-1e-9){len=n;best=out}}return best}
// places close enough to walk between, one list per part of town
export function plan(stops){let left=[...stops];const G=[];
 while(left.length){const g=[left.shift()];for(let i=0;i<g.length;i++)left=left.filter(s=>s.area==g[i].area&&foot(s,g[i])<=NEAR?(g.push(s),false):true);G.push(order(g))}
 const out=G.length?[G.sort((a,b)=>b.length-a.length).shift()]:[];
 while(G.length){const h=out.at(-1).at(-1),far=g=>Math.min(crow(h,g[0]),crow(h,g.at(-1))),g=G.sort((a,b)=>far(a)-far(b)).shift();if(crow(h,g.at(-1))<crow(h,g[0]))g.reverse();out.push(g)}
 return out}
// Google Maps links: 3 stops between the ends on phones, 9 elsewhere, https://developers.google.com/maps/documentation/urls/get-started
const pt=s=>s.ll[1].toFixed(5)+','+s.ll[0].toFixed(5);
export function directions(L,mode='walking'){const q=[...new Set(L.map(pt))],u=new URLSearchParams({api:1});if(q.length>1)u.set('origin',q[0]);u.set('destination',q.at(-1));if(q.length>2)u.set('waypoints',q.slice(1,-1).join('|'));u.set('travelmode',mode);return'https://www.google.com/maps/dir/?'+u}
// a long walk is cut into links that each start where the last one ended
export function split(L,most){const out=[];for(let i=0;i<L.length-1;i+=most-1)out.push(L.slice(i,i+most));return out.length?out:[L]}

/* ---------- the screen ---------- */
export function makeWalk({el,btn,link,head,board,focus,save,FILMS,POSTS,stage,mark}){
 const all=new Map();
 const add=(key,s)=>all.set(key,{key,...s});
 for(const f of FILMS){const wet=f.id=='working-girl';add(f.id,{t:f.t,p:f.p,ll:f.ll,...(wet&&FERRY),href:'#map--'+f.id,img:`img/${f.id}-1.webp`});if(f.alt)add(f.id+'~2',{t:f.t,p:f.alt.p,ll:f.alt.ll,href:'#map--'+f.id,img:`img/${f.id}-1.webp`})}
 // red posts are known by movie and place, so a longer list never mixes them up
 const postKey=c=>'p:'+c.t+'|'+c.p;
 // the red posts come with the map data. Until then, saved ones are kept as they are
 let mapped=false;const posts=()=>{if(mapped||!POSTS.length)return;mapped=true;POSTS.forEach((c,i)=>add(postKey(c),{t:c.t,p:c.p,ll:[(c.at[0]*10+520)/2300/Math.cos(40.7*Math.PI/180)-74.26,40.92-(c.at[1]*10+430)/2300],...(/Staten Island Ferry/.test(c.p)&&FERRY),href:'#map--p'+i}))};
 const stop=k=>{const s=all.get(k);if(s)s.area??=land(s.ll);return s};
 let keys=[],gone=null,full=false; // full: the device has no room, so the walk lasts for this visit
 // another tab may have changed it, so look again each time
 const known=k=>all.has(k)||!mapped&&typeof k=='string'&&k.startsWith('p:');
 const read=()=>{posts();if(full)return keys;let raw;try{raw=localStorage.getItem(KEY)}catch{return keys}if(raw==null)return keys=[];try{const l=JSON.parse(raw);keys=Array.isArray(l)?[...new Set(l)].filter(known):[]}catch{keys=[]}return keys};
 const has=k=>read().includes(k),put=l=>{keys=l;full=!save(KEY,l)},toggle=k=>put(has(k)?keys.filter(x=>x!=k):[...keys,k]);
 const name=()=>{const n=read().length;return n?`My walk (${n})`:'My walk'};
 // the control on every place: add, or see that it is in and take it out again
 function saver(key){const row=el('div',{class:'keep'}),draw=()=>{const on=has(key);row.replaceChildren(el('button',{type:'button',class:on?'in':'','aria-label':on?'In my walk. Take it out':null,onclick(){toggle(key);draw();row.querySelector('button').focus({preventScroll:true})}},on?'In my walk':'Add to my walk'),...(on?[el('a',{href:'#walk',text:'See my walk'})]:[]))};draw();return row}

 const out=(t,href,c)=>el('a',{class:c,href,target:'_blank',rel:'noopener',text:t});
 function row(s,n,mine){return el('li',{},el('a',{href:s.href},el('i',{class:'n',text:n}),s.img?el('img',{src:s.img,alt:'',width:56,height:42}):el('i',{class:'post'}),el('span',{},s.t,el('small',{text:s.p}))),mine&&el('button',{type:'button',class:'x','aria-label':`Take out ${s.t}, ${s.p}`,onclick(){gone={key:s.key,at:keys.indexOf(s.key)};put(read().filter(k=>k!=s.key));show();(document.querySelector('#panel .undo')||document.querySelector('#panel h2'))?.focus({preventScroll:true})}},'×'))}
 function list(L,from,mine){return el('ol',{class:'stops',start:from},L.flatMap((s,i)=>[i>0&&el('li',{class:'gap',text:between(foot(L[i-1],s))}),row(s,from+i,mine)]))}
 function go(L,from,main){const parts=split(L,matchMedia('(pointer:coarse),(max-width:760px)').matches?5:11);if(parts.length==1)return[out(L.length>1?'Walk it in Google Maps':'Directions there',directions(L),main)];
  let n=from;return parts.map((p,i)=>{const a=n;n+=p.length-1;return out(`Walk stops ${a} to ${n}`,directions(p),i?'alt':main)})}
 function show(){const L=read().map(stop),G=plan(L),undo=gone&&all.has(gone.key)&&!has(gone.key)&&el('p',{class:'undone'},`Took out ${all.get(gone.key).t}. `,el('button',{type:'button',class:'undo',text:'Put it back',onclick(){const l=[...read()];l.splice(gone.at,0,gone.key);put(l);gone=null;show();document.querySelector('#panel h2')?.focus({preventScroll:true})}}));
  if(!L.length){const R=order(READY.map(stop).filter(Boolean));board('story walk',head('My walk'),undo,el('p',{class:'txt',text:'Add places from any set or the map, and they line up here as a walk. Or start with this one.'}),el('h3',{text:'Around Fifth Avenue'}),el('p',{class:'by',text:`${R.length} sets, ${say(sum(R))} on foot`}),list(R,1),el('div',{class:'act'},link('Open the map','#map','alt'),btn('Use this walk',()=>{gone=null;put(R.map(s=>s.key));show();document.querySelector('#panel h2')?.focus({preventScroll:true})})));draw([R]);return}
  const total=G.reduce((n,g)=>n+sum(g),0),one=G.length==1,count=L.length+(L.length==1?' place':' places'),kids=[...head('My walk',L.length==1?count:one?`${count}, ${say(total)} on foot`:G.some(g=>g.length>1)?`${count}, ${say(total)} on foot in all`:count),undo];
  if(!one)kids.push(el('p',{class:'txt',text:(G.some((g,i)=>i&&foot(G[i-1].at(-1),g[0])>NEAR)?'These are too far apart for one walk. ':'There’s water in the way, so this isn’t one walk. ')+(total?'Go on foot within each part of town, and ride between them.':'Ride between them instead.')}));
  else if(total>6)kids.push(el('p',{class:'txt',text:'That’s a lot of walking. You could split it over a few days.'}));
  let n=1,main='go';G.forEach((g,i)=>{const from=n;n+=g.length;
   if(i){const a=G[i-1].at(-1),wet=a.area!=g[0].area;kids.push(el('div',{class:'hop'},el('p',{text:`${wet?'Across the water, ':''}${say(crow(a,g[0]))} away`.replace(/^./,c=>c.toUpperCase())}),out('Get there by transit',directions([a,g[0]],'transit'),'src')))}
   kids.push(list(g,from,true));const b=go(g,from,main);
   if(one){if(b.length>1)kids.push(el('p',{class:'by',text:'Google Maps only takes so many stops at once, so this walk opens in parts.'}));if(L.length==1){const s=g[0],q=FILMS.map(f=>stop(f.id)).filter(x=>x.key!=s.key&&x.area==s.area&&foot(x,s)<=NEAR&&foot(x,s)>.03).sort((a,b)=>foot(a,s)-foot(b,s))[0];if(q)kids.push(el('p',{class:'by'},`${Cap(say(foot(q,s)))} from here: `,el('a',{href:q.href,text:q.t})))}
    kids.push(el('div',{class:b.length>2?'parts':'act'},b))}
   else if(g.length>1){kids.push(el('div',{class:'parts'},b));main='alt'}});
  if(total>0)kids.splice(one?kids.length-1:kids.length,0,el('p',{class:'fine',text:'Distances are approximate. Google Maps has the exact route.'}));
  board(one?'story walk':'walk',kids);draw(G)}

 // the walk on the model city: numbers at the stops, dots between them because these are not the actual streets
 function draw(G){const st=stage();if(!st)return;const L=G.flat(),P=L.map(s=>spot(s.ll)),xs=P.map(p=>p[0]),zs=P.map(p=>p[1]),mid=a=>(Math.min(...a)+Math.max(...a))/2,wide=a=>Math.max(...a)-Math.min(...a),X=wide(xs),Z=wide(zs),w=Math.max(3.4,X*1.5+1,Z*1.5+1);
  const marks=[];L.forEach((s,i)=>{const m=marks.at(-1);if(m&&crow(m.f,s)<.02){m.e.textContent+=', '+(i+1);return}marks.push({e:el('span',{class:'num',text:i+1,'aria-hidden':'true'}),ll:s.ll,f:s,img:1,gap:20})});mark(marks);
  dots(G,w);st.go({at:[mid(xs),TOP,mid(zs)],w,h:w*.8,pw:Math.max(2.6,X*1.3+w*.12),ph:Math.max(2,Z*1.1+w*.17),yaw:0,pitch:58},1500)}
 function dots(G,w){const S=CITY_SET,T=S.T,at=[];for(const g of G)g.slice(1).forEach((s,i)=>{const[a,b]=spot(g[i].ll),[c,d]=spot(s.ll),n=Math.max(2,Math.round(Math.hypot(c-a,d-b)/(w*.018)));for(let k=0;k<=n;k++)at.push([a+(c-a)*k/n,b+(d-b)*k/n])});
  if(S.trail){S.trail.removeFromParent();S.trail.geometry.dispose();S.trail=null}if(!at.length)return;
  // kept where the cab's route is kept, so every other screen already knows how to clear it
  const m=new T.InstancedMesh(new T.SphereGeometry(w*.0055,10,8),new T.MeshStandardMaterial({color:'#f7b916',emissive:'#f7b916',emissiveIntensity:.5}),at.length),q=new T.Matrix4();at.forEach(([x,z],i)=>m.setMatrixAt(i,q.makeTranslation(x,TOP+.13,z)));m.frustumCulled=false;S.trail=m;S.root.add(m)}
 return{saver,show,name,postKey,leave(){gone=null}}}
