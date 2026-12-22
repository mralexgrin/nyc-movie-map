// Name the movie: the camera starts tight on one detail of a set and pulls back until someone knows it.
import {FILMS} from './films.js';
import {SETS,need} from './sets/index.js';

// Close-ups left out because a sign or a costume in them gives the title away.
const TOLD=['when-harry-met-sally-1','wall-street-3','taxi-driver-1','spider-man-1','spider-man-3'];
// Where the usual framing is wrong. f: how much of the close-up to start on. by: shift the lens, in metres.
// yaw: another angle. mid: the halfway view.
const AIM={
 'moonstruck-3':{f:.55}, // any closer is a blank white screen
 'breakfast-at-tiffanys-3':{mid:{at:[0,8.7,-2]}}, // keeps the shop's name below the frame
 'joker-3':{yaw:-15},'the-warriors-3':{f:.28}, // on a tall phone the usual spot is inside a building
 'joker-1':{f:.4,by:[0,-.4,0]}, // the suit, not the face
 'youve-got-mail-1':{f:.26},'youve-got-mail-3':{f:.3},'home-alone-2-2':{f:.32}};

/* ---------- the puzzle ---------- */
const POOL=FILMS.map(f=>f.details.map((_,i)=>f.id+'-'+(i+1)).filter(k=>!TOLD.includes(k))).filter(l=>l.length);
const ALL=new Set(POOL.flat()),film=k=>k.slice(0,-2),num=k=>+k.slice(-1);
const seeded=s=>()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,s|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const mix=(a,r)=>{a=[...a];for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
// One cycle deals every close-up once. Each pass takes one from every film, so a film never comes up twice in a day
// and its three close-ups land weeks apart. The order inside a film is fixed, so a new cycle can't open on last week's.
export function cycle(n){const r=seeded(hash('cycle'+n)),deck=[];
 for(let p=0;p<Math.max(...POOL.map(l=>l.length));p++){const late=new Set(deck.slice(-9).map(film)),L=mix(POOL.filter(l=>l[p]).map(l=>mix(l,seeded(hash(film(l[0]))))[p]),r);deck.push(...L.filter(k=>!late.has(film(k))),...L.filter(k=>late.has(film(k))))}
 // a short last day is topped up from the start of the cycle
 const used=()=>deck.slice(-(deck.length%3)).map(film);while(deck.length%3)deck.push(deck.find(k=>!used().includes(film(k))));return deck}
const DAYS=Math.ceil(ALL.size/3);
export const daily=n=>cycle(Math.floor(n/DAYS)).slice(n%DAYS*3,n%DAYS*3+3);
// four titles, the same for everyone, and never the answer to another of the day's rounds
export function choices(shots,i,seed){const r=seeded(hash(seed+shots[i])),own=shots.map(film);return mix([film(shots[i]),...mix(FILMS.map(f=>f.id).filter(id=>!own.includes(id)),r).slice(0,3)],r)}

/* ---------- the three views ---------- */
// tight, halfway out along the same move, then the wide shot
export function views(k){const S=SETS[film(k)].shots,s=S[num(k)],W=S[0],a=AIM[k]||{},f=a.f||Math.max(.3,Math.min(.5,2.2/s.w)),mid=(x,y)=>Math.sqrt(x*y),at=s.at.map((v,i)=>v+(a.by?.[i]||0));
 const T={...s,at,yaw:a.yaw??s.yaw,w:s.w*f,h:s.h*f,...(s.pw&&{pw:s.pw*f,ph:(s.ph||s.h)*f}),...(s.pat&&{pat:s.pat.map((v,i)=>v+(a.by?.[i]||0))})},w=mid(T.w,W.w),gap=Math.hypot(...at.map((v,i)=>W.at[i]-v)),u=Math.min(.5,.2*w/(gap||1));
 return[T,{at:at.map((v,i)=>v+(W.at[i]-v)*u),w,h:mid(T.h,W.h),pw:mid(T.w,W.pw||W.w),ph:mid(T.h,W.ph||W.h),yaw:near(s.yaw||0,W.yaw||0),pitch:((s.pitch??6)+(W.pitch??6))/2,...a.mid},W]}
// a pull-back leaves at once and takes its time to land
const whoosh=u=>1-(1-u**1.5)**3;
// halfway between two angles, the short way round
const near=(a,b)=>a+((b-a+540)%360-180)/2;

/* ---------- what is kept ---------- */
const KEY='nyc-closeup',whole=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
function saved(day){try{const g=JSON.parse(localStorage.getItem(KEY));if(g?.day!==day||!Array.isArray(g.shots)||g.shots.length!=3||new Set(g.shots).size!=3||!g.shots.every(k=>ALL.has(k))||!Array.isArray(g.won))return null;
 const won=g.won.slice(0,3);if(!won.every(v=>whole(v,3)))return null;
 const ids=won.length<3?choices(g.shots,won.length,day):[],out=Array.isArray(g.out)?[...new Set(g.out)].filter(id=>ids.includes(id)&&id!=film(g.shots[won.length])).slice(0,2):[];
 return{day,shots:g.shots,won,out,view:Math.max(out.length,whole(g.view,2)?g.view:0)}}catch{return null}}
const sum=a=>a.reduce((x,y)=>x+y,0),points=n=>n==1?'1 point':n+' points',by=id=>FILMS.find(f=>f.id==id);
export const result=day=>{const g=saved(day);return g?.won.length==3?sum(g.won):null};

/* ---------- on screen ---------- */
export function makeCloseup(app){
 const{el,btn,link,board,head}=app,panel=document.querySelector('#panel'),frame=el('div',{id:'frame','aria-hidden':'true'});document.querySelector('#stage').insertBefore(frame,document.querySelector('#spots'));
 let g=null,up='',calm=0,room=0,hung=[];
 const keep=()=>{if(g.day)app.save(KEY,{day:g.day,shots:g.shots,won:g.won,out:g.out,view:g.view})};
 // the second half of a double tap must not press what has just appeared under it
 const settle=(ms=350)=>calm=performance.now()+ms;
 panel.addEventListener('click',e=>{if(performance.now()<calm&&panel.className=='closeup'){e.preventDefault();e.stopPropagation()}},true);
 const show=(...kids)=>{board('closeup',app.games('movie'),...kids);settle()};
 const score=()=>el('div',{class:'takes',role:'img','aria-label':`Close-up ${Math.min(3,g.won.length+1)} of 3, ${points(sum(g.won))} so far`},g.shots.map((_,i)=>el('span',{},[0,1,2].map(n=>el('i',{class:g.won[i]>n?'y':g.won[i]!=null?'n':i==g.won.length&&!g.over?(n<3-g.view?'worth':'gone'):''})))));

 // without 3D the photographs make the same three moves, inside the space beside the board
 function hang(k,v){hung=[k,v];const r=panel.getBoundingClientRect(),small=app.small(),src=`img/${k}.webp`,wide=`img/${film(k)}${small?'':'-wide'}.webp`;
  Object.assign(frame.style,small?{left:0,top:0,right:0,bottom:r.height+'px'}:{left:r.right+24+'px',top:0,right:0,bottom:0});
  if(frame.dataset.k!=k){frame.dataset.k=k;frame.replaceChildren(el('img',{src:wide,alt:'',class:'far'}),el('img',{src,alt:'',class:'near'}))}
  frame.className='on v'+v}
 new ResizeObserver(()=>{if(!app.st&&frame.className)hang(...hung)}).observe(panel);

 // the camera breathes while someone is looking
 const breathe=()=>{if(app.st&&!app.still)app.every(()=>{const t=performance.now()/1000;app.st.turn(Math.cos(t*.5)*.00035,Math.cos(t*.37)*.00012)})};
 // view: asked for late, because someone may answer while the set is still being built
 async function stand(k,view,me){up='';const id=film(k);
  if(!app.st){app.sound.set(id);hang(k,view());app.curtain(false);up=k;return}
  const set=await need(id).catch(()=>null);if(!app.now(me))return;if(!set)return app.away(me);await app.fonts();if(!app.now(me))return;const v=view();app.load(set,id,views(k)[v]);await new Promise(r=>requestAnimationFrame(r));if(!app.now(me))return;app.curtain(false);up=k;breathe();if(view()!=v)pull(view(),1700)}
 const pull=(v,ms)=>{const k=up;if(!k)return;if(!app.st)hang(k,v);else app.st.go(views(k)[v],ms,whoosh)};

 async function open(me,extra){document.title='Name the movie, New York is the set';const day=app.dayNo();up='';
  g=extra?{shots:mix(mix([...ALL].filter(k=>!daily(day).includes(k)),Math.random).filter((k,i,a)=>a.findIndex(x=>film(x)==film(k))==i),Math.random).slice(0,3),won:[],out:[],view:0,seed:Math.random()}:saved(day)||{day,shots:daily(day),won:[],out:[],view:0};
  g.won.length<3?round(me):finish(me)}

 async function round(me=app.turn()){const G=g,i=g.won.length,k=g.shots[i],ids=choices(g.shots,i,g.day??g.seed);g.over=false;up='';if(!await app.lower(me))return;app.begin();
  const by1=el('p',{class:'by worthy'}),back=btn('Pull back',()=>{if(live()&&g.view<2&&performance.now()>room)wider()},'go back'),opts=ids.map(id=>el('button',{type:'button',text:by(id).t,'data-id':id,onclick:e=>{if(live()&&!g.out.includes(id))answer(id,e.currentTarget)}}));
  const live=()=>g==G&&!g.over&&app.now(me)&&g.won.length==i;
  const tell=()=>{const t=panel.querySelector('.takes');if(t&&G.view)t.children[i].children[3-G.view].className='gone';by1.textContent=(g.day?'':'Extra round. ')+`Worth ${points(3-g.view)}`;for(const b of opts){const o=g.out.includes(b.dataset.id);b.classList.toggle('out',o);o?b.setAttribute('aria-disabled','true'):b.removeAttribute('aria-disabled')}
   back.textContent=g.view==2?'That’s the whole set':'Pull back';g.view==2?back.setAttribute('aria-disabled','true'):back.removeAttribute('aria-disabled')};
  function wider(){g.view++;room=performance.now()+700;keep();tell();pull(g.view,g.view==2?2400:1900)}
  function answer(id,b){const ok=id==film(k);if(!ok){g.out.push(id);app.sound.bell(false);b.classList.remove('no');void b.offsetWidth;b.classList.add('no');if(g.view<2){settle(250);return wider()}}
   end(ok?3-g.view:0)}
  function end(won){const from=g.view;g.over=true;g.won.push(won);g.out=[];g.view=0;keep();if(won)app.sound.bell(true);const f=by(film(k)),d=f.details[num(k)-1],last=g.won.length==3;
   show(score(),head(won?`Yes, ${f.t}.`:`It’s ${f.t}.`,won?points(won).replace(/^./,c=>'+'+c):'No points this time'),el('p',{class:'txt',text:d.text}),el('div',{class:'act'},link('Visit the set','#'+f.id+'--'+num(k),'alt'),btn(last?'See your score':'Next close-up',()=>last?finish():round())));
   app.label('The set of '+f.t);app.focus();g.view=0;if(from<2||!app.st)pull(2,from?2000:2600)}
  tell();show(score(),head('What movie is this?'),by1,el('div',{class:'opts four',role:'group','aria-label':'Your answer'},opts),el('div',{class:'act'},back));app.label('Part of a film set, seen very close. Name the movie it belongs to.');
  await stand(k,()=>G.over?2:G.view,me)}

 async function finish(me=app.turn()){const n=sum(g.won),G=g,miss=g.won.indexOf(0),k=g.shots[miss<0?2:miss];g.over=true;if(g.day)keep();
  show(head(n==9?'Nothing gets past you.':`${n} out of 9`,g.day?'Three new close-ups tomorrow.':'Extra round'),
   el('ul',{class:'seen3'},g.shots.map((k,i)=>{const f=by(film(k));return el('li',{},el('a',{href:'#'+f.id+'--'+num(k),class:g.won[i]?null:'missed'},el('img',{src:`img/${k}.webp`,alt:'',width:800,height:600}),el('b',{text:f.t}),el('small',{text:g.won[i]?points(g.won[i]):'Missed. Take a look'})))})),
   el('div',{class:'act'},btn('Extra round',()=>open(app.turn(),true),g.day?'alt':'go'),g.day&&btn('Share score',e=>app.send(e.currentTarget,text(G)))));
  app.focus();app.label('The set of '+by(film(k)).t);if(up==k&&app.st)return;
  // stand the first missed set behind the score
  if(!await app.lower(me))return;app.begin();await stand(k,()=>2,me)}
 const text=g=>'Name the movie, '+new Date(g.day*864e5).toLocaleDateString('en-US',{day:'numeric',month:'long',timeZone:'UTC'})+`: ${sum(g.won)} of 9\n`+g.won.map(n=>'🟡'.repeat(n)+'⚫'.repeat(3-n)).join('\n')+'\n'+location.href.split(/[?#]/)[0]+'#guess--movie';
 return{open,close(){up='';frame.className=''}}}
