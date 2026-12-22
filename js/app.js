import {FILMS} from './films.js';
import {SETS} from './sets/index.js';
import {makeStage} from './stage.js';
import {CITY_SET,LEGS,along,street,trail,spot,TOP,flat,others} from './city.js';
import {sound} from './sound.js';

const $=s=>document.querySelector(s),by=id=>FILMS.find(f=>f.id==id),still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<=760;
const el=(t,a={},...kids)=>{const e=document.createElement(t);for(const k in a){const v=a[k];if(v==null||v===false)continue;if(k.startsWith('on'))e[k]=v;else if(k=='class')e.className=v;else if(k=='text')e.textContent=v;else e.setAttribute(k,v===true?'':v)}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e};
const box=$('#stage'),canvas=$('#set'),cover=$('#cover'),curtain=$('#curtain'),spots=$('#spots'),pins=$('#pins'),line=$('#line'),panel=$('#panel');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- what this device remembers ---------- */
let seen=[];try{seen=JSON.parse(localStorage.getItem('nyc-sets')||'[]').filter(by)}catch{}
const visit=id=>{if(seen.includes(id))return;seen.push(id);try{localStorage.setItem('nyc-sets',JSON.stringify(seen))}catch{}};

/* ---------- stage: 3D when the device can, photographs of the same sets when it can't ---------- */
let st=null;try{if(new URLSearchParams(location.search).has('photos'))throw 0;st=makeStage(canvas,{still})}catch{document.body.classList.add('photos')}
$('#snd').onclick=e=>e.currentTarget.setAttribute('aria-pressed',String(sound.toggle()));
let turnNo=0,view='',film=null,step=0,mode='',city=null;
const photo=(id,i=0)=>`img/${id}${i?'-'+i:innerWidth/innerHeight<.8?'':'-wide'}.webp`;
const fonts=Promise.all(['800','600'].map(w=>document.fonts?.load(w+' 30px "Sofia Sans Extra Condensed"').catch(()=>{}))).then(()=>{});
// raise the curtain on a set: the photograph shows first, the live set fades in behind it
async function raise(set,id,me){
 sound.set(id);if(!st){cover.src=photo(id);cover.classList.add('on');curtain.classList.remove('on');return}
 if(id){cover.src=photo(id);await cover.decode?.().catch(()=>{});if(me!=turnNo)return;cover.classList.add('on')}
 curtain.classList.remove('on');
 await Promise.race([fonts,wait(1500)]);await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,20)));if(me!=turnNo)return;
 st.load(set);st.size();fit(true);st.cut(0);st.play(tick);await new Promise(r=>requestAnimationFrame(r));cover.classList.remove('on')}
// the set now standing on the stage, once its curtain is fully up
let live='';
async function lower(me){if(me!=turnNo)return false;live='';line.hidden=true;spots.className='';curtain.classList.add('on');if(!still)await wait(330);return me==turnNo}

// keep the subject clear of the board, whatever the screen
function fit(now){if(view=='home'){st?.pad(small()?{t:64,b:112}:{t:70,b:120},now);return}const r=panel.hidden?null:panel.getBoundingClientRect(),w=innerWidth,h=innerHeight,bar=68;let p={t:bar};if(r&&r.height){if(small())p.b=Math.min(r.height,h*.62);else p.l=r.right+(step&&mode=='set'?0:-60)}
 // lift the scene clear of the subtitle
 if(!line.hidden)p.b=(p.b||0)+line.offsetHeight+(small()?30:24);
 st?.pad(p,now);
 line.style.bottom=(small()?(r?.height||0)+22:44)+'px';line.style.left=small()||!r?'50%':(r.right+w)/2+'px';line.style.maxWidth=small()?'':w-r?.right-60+'px'}
new ResizeObserver(()=>fit()).observe(panel);
let sized=0;new ResizeObserver(()=>{cancelAnimationFrame(sized);sized=requestAnimationFrame(()=>{st?.size();fit(true)})}).observe(box);

/* ---------- every frame ---------- */
let every=null;
function tick(){
 every?.();if(st.set==CITY_SET&&CITY_SET.tall){low+=(lowTo-low)*.07;CITY_SET.tall.scale.y=low}
 if(mode=='set'&&film&&!step){const S=SETS[film.id],set=[];[...spots.children].forEach((b,i)=>{let[x,y,ok]=st.where(S.shots[i+1].at);
  // dots that would touch step aside
  for(const[u,v]of set){const d=Math.hypot(x-u,y-v);if(d<40){const a=d>4?Math.atan2(y-v,x-u):1;x=u+Math.cos(a)*40;y=v+Math.sin(a)*40}}set.push([x,y]);b.style.transform=`translate(${x}px,${y}px)`;const r=panel.getBoundingClientRect(),hid=!ok||x<14||y<74||x>innerWidth-14||(small()?y>r.top-10:x<r.right+6&&y>r.top-10);b.style.visibility=hid?'hidden':''})}
 if(pins.childElementCount)place()}

/* ---------- board ---------- */
function board(cls,...kids){panel.className=cls||'';panel.hidden=false;panel.replaceChildren(...kids.flat().filter(Boolean));panel.scrollTop=0;fit();return panel}
const head=(t,by)=>[el('h2',{tabindex:-1,text:t}),by&&el('p',{class:'by',text:by})];
const btn=(t,fn,c='go',more={})=>el('button',{class:c,type:'button',onclick:fn,text:t,...more});
const link=(t,href,c='go')=>el('a',{class:c,href,text:t});
const source=u=>el('a',{class:'src',href:u,target:'_blank',rel:'noopener',text:'Source: '+new URL(u).hostname.replace(/^www\./,'')});
const focus=()=>{if(document.activeElement!=document.body||panel.dataset.keys)panel.querySelector('h2')?.focus({preventScroll:true})};

/* ---------- home ---------- */
const day=Math.floor(Date.now()/864e5),lead=['moonstruck','ghostbusters','do-the-right-thing','joker','youve-got-mail','in-the-heights','royal-tenenbaums'];
let boro='All';
function wall(){
 const n=seen.length;$('#seen').textContent=n==FILMS.length?'You have been on every set.':n?`You have been on ${n} of ${FILMS.length} sets.`:`${FILMS.length} sets to explore.`;
 $('#chips').replaceChildren(...['All','Manhattan','Brooklyn','Queens','The Bronx','Staten Island'].map(b=>el('button',{type:'button','aria-pressed':String(b==boro),onclick(){boro=b;wall();[...$('#chips').children].find(e=>e.textContent==b)?.focus()},text:b})));
 $('#posters').replaceChildren(...FILMS.filter(f=>boro=='All'||f.b==boro).map((f,i)=>el('li',{},el('a',{href:'#'+f.id},el('span',{class:'pic'},el('img',{src:`img/${f.id}.webp`,alt:'',width:560,height:840,loading:i>5?'lazy':null,decoding:'async'})),el('b',{text:f.t}),el('small',{text:f.y+(seen.includes(f.id)?', visited':'')})))))}
async function home(me){
 live='';mode='home';film=null;step=0;panel.hidden=true;every=null;clearPins();spots.replaceChildren();
 const id=lead[day%lead.length];$('#tonight').href='#'+id;wall();document.title='New York is the set';canvas.setAttribute('aria-label','The set of '+by(id).t);
 await raise(SETS[id],id,me);if(me!=turnNo||!st)return;
 // the camera drifts, as if someone were looking the model over
 if(!still)every=()=>{const t=performance.now()/1000;st.turn(Math.cos(t*.22)*.0011,Math.cos(t*.17)*.0002,.2)}}
new IntersectionObserver(([e])=>{if(view=='home'&&st&&st.set)e.isIntersecting?st.play(tick):st.pause()}).observe(box);

/* ---------- a set ---------- */
async function openSet(id,at,me){
 const f=by(id),same=film==f&&mode=='set'&&live==id;
 if(!same){film=f;mode='set';step=0;every=null;const S=SETS[id];
  if(!await lower(me))return;clearPins();
  spots.replaceChildren(...f.details.map((d,i)=>el('button',{class:'spot',type:'button','aria-label':'Look closer: '+d.title,onclick:()=>goto(i+1)},el('span',{text:d.title}))));
  line.textContent='“'+f.q+'”';line.hidden=!!at;document.title=f.t+', New York is the set';canvas.setAttribute('aria-label',`The set of ${f.t}: ${f.p}`);
  talk(at||0);await raise(S,id,me);if(me!=turnNo)return;live=id;visit(id);step=-1}
 shootStep(at||0,same)}
const goto=i=>{location.hash=film.id+(i?'--'+i:'')};
const where=f=>f.p+', '+(f.p.includes(f.b)?f.a:f.b);
function reel(){return el('div',{class:'reel',role:'group','aria-label':'Shots'},['Wide shot',...film.details.map(d=>d.title),'The place'].map((t,i)=>el('button',{type:'button','aria-label':t,title:t,class:i<step?'done':'','aria-current':i==step?'step':null,onclick:()=>goto(i)},el('i'))))}
function talk(i){step=i;const f=film,d=f.details[i-1],last=f.details.length;
 if(!i)board('',reel(),head(f.t,`${f.y}, directed by ${f.d}`),el('p',{class:'txt',text:`${where(f)}.`}),el('div',{class:'act'},btn('Look closer',()=>goto(1))));
 else if(i<=last)board('',reel(),head(d.title),el('p',{class:'txt',text:d.text}),source(d.src),el('div',{class:'act'},btn('Back',()=>goto(i-1),'alt'),btn(i<last?'Next close-up':f.why?'Why this place?':'What happened here?',()=>goto(i+1))));
 else{const s=f.why||f.story,maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(f.a);
  board('story',reel(),head(f.why?'Why this place?':'What happened here?',f.p),el('p',{class:'txt',text:s.text}),source(s.src),
   f.why&&[el('h3',{text:'On the day'}),el('p',{class:'txt',text:f.story.text}),source(f.story.src)],
   f.line&&[el('h3',{text:'Movie magic'}),el('p',{class:'txt',text:f.line})],
   el('h3',{text:'If you go'}),el('p',{class:'txt',text:f.now.text}),source(f.now.src),
   el('dl',{},el('dt',{text:'Where'}),el('dd',{},el('a',{href:maps,target:'_blank',rel:'noopener',text:f.a})),el('dt',{text:'With'}),el('dd',{text:f.c.join(', ')}),el('dt',{text:'Line by'}),el('dd',{text:f.by})),
   el('div',{class:'act'},btn('Share',share,'alt'),btn('See it on the map',()=>{location.hash='map--'+f.id})))}}
function shootStep(i,move){if(step!=i||move)talk(i);step=i;const wide=!i,end=i>film.details.length;
 line.hidden=!wide;spots.className=wide?'spots-on':'';[...spots.children].forEach((b,j)=>b.classList.toggle('done',!!film.looked?.has(j+1)));(film.looked??=new Set).add(i);
 fit();if(st)move?st.go(end?0:i,end?1800:1500):st.cut(end?0:i);else{cover.src=photo(film.id,end?0:i);cover.classList.add('on')}
 if(move)focus();const n=i+1;if(n<=film.details.length&&!st)new Image().src=photo(film.id,n)}
async function share(e){const b=e.currentTarget,u=location.href.split('#')[0]+'#'+film.id;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({title:film.t,text:`Step onto the set of ${film.t}`,url:u});else{await navigator.clipboard.writeText(u);b.textContent='Link copied';setTimeout(()=>b.textContent='Share',2000)}}catch{}}

/* ---------- the model city ---------- */
const clearPins=()=>{pins.replaceChildren();pinList=[]};let pinList=[],picked=null;
const miles=(a,b)=>{const p=flat(a),q=flat(b);return Math.hypot(p[0]-q[0],p[1]-q[1])/2300*69};
const over=(ll,w=15)=>{const[x,z]=spot(ll);return{at:[x,TOP,z],w,h:w*.8,pw:w*.62,ph:w*.8,yaw:0,pitch:50}};
const ALL=CITY_SET.shots[0];
// from inside a set the camera cranes up; the cut to the city hides in the move
async function crane(me){if(st&&st.set&&st.set!=CITY_SET&&!still&&mode=='set'){const s=st.shot;spots.className='';line.hidden=true;st.go({at:s.at,w:s.w*2.6,h:s.h*2.6,yaw:(s.yaw||0),pitch:66},1300);await wait(620)}return lower(me)}
async function toCity(me,start){
 if(st?.set!=CITY_SET||mode=='home'){if(!await crane(me))return false;clearPins();spots.replaceChildren();
  if(!st){curtain.classList.remove('on');cover.classList.remove('on')}else{cover.classList.remove('on');await new Promise(r=>setTimeout(r,20));if(me!=turnNo)return false;st.load(CITY_SET);sound.set('city');st.size();st.cut(start||ALL);st.play(tick);curtain.classList.remove('on')}}
 return me==turnNo}
function makePins(){pinList=FILMS.map(f=>{const e=el('button',{class:'pin',type:'button','aria-label':`${f.t}, ${f.p}`,onclick:()=>{location.hash='map--'+f.id}},el('img',{src:`img/${f.id}-1.webp`,alt:'',width:46,height:46,decoding:'async'}),el('b',{text:f.t}));return{e,f,ll:f.ll,img:1}});pins.replaceChildren(...pinList.map(p=>p.e))}
function place(){const taken=[];const L=[...pinList].sort((a,b)=>(b.f==picked)-(a.f==picked));for(const p of L){const[x,z]=p.at||spot(p.ll),[u,v,ok]=st.where([x,TOP+.1,z]);const out=!ok||u<-40||v<-40||u>innerWidth+40||v>innerHeight+60;p.e.style.display=out?'none':'';if(out)continue;if(p.img){const c=taken.some(q=>Math.abs(q[0]-u)<50&&Math.abs(q[1]-v)<54)&&p.f!=picked;p.e.classList.toggle('small',c);if(!c)taken.push([u,v])}p.e.style.transform=`translate(${u}px,${v}px)`}}
async function openMap(id,me){
 const f=id&&by(id),fresh=st?.set!=CITY_SET||mode!='map';
 const from=f&&mode=='set'?over(f.ll,3.4):null;if(!st)return flatMap(f);
 if(fresh)panel.hidden=true;if(!await toCity(me,from))return;mode='map';step=0;every=null;trail(null);flatten(false);CITY_SET.posts.visible=true;unpost();CITY_SET.cab.visible=false;document.title=(f?f.t+' on the map':'Map')+', New York is the set';canvas.setAttribute('aria-label','A model of New York City');
 if(fresh)makePins();picked=f||null;pinList.forEach(p=>p.e.classList.toggle('on',p.f==picked));
 if(f){mapCard(f);if(from)st.cut(from);st.go(over(f.ll),from?2400:1500);if(!fresh)focus()}
 else{board('',head('Every set, where it belongs'),el('p',{class:'txt',text:'Drag to move, pinch or scroll to get closer. Pins are sets you can visit. Red posts are other places movies were filmed.'}),el('div',{class:'act'},btn('Surprise me',()=>{const l=FILMS.filter(x=>!seen.includes(x.id)),p=l.length?l:FILMS;location.hash='map--'+p[Math.random()*p.length|0].id})));st.go(ALL,1500)}}
// the red posts: places from the city's own film list 
const POSTS=others(new Set());let post=null;
function unpost(){if(!post)return;post.e.remove();pinList=pinList.filter(p=>p!=post);post=null}
function tapPost(x,y){let best=null,d=28;for(const c of POSTS){const[u,v,ok]=st.where([c.at[0],TOP+.5,c.at[1]]),q=Math.hypot(u-x,v-y);if(ok&&q<d){d=q;best=c}}if(!best)return;
 unpost();picked=null;pinList.forEach(p=>p.e.classList.remove('on'));const here=POSTS.filter(c=>c!=best&&Math.hypot(c.at[0]-best.at[0],c.at[1]-best.at[1])<.12);post={e:el('span',{class:'flag',text:best.t}),at:best.at,f:null};pins.append(post.e);pinList.push(post);
 board('',head(best.t,best.y+', directed by '+best.d),el('p',{class:'txt',text:best.p}),here.length&&el('p',{class:'by',text:'Also filmed here: '+here.slice(0,4).map(c=>c.t).join(', ')+'.'}),el('div',{class:'act'},link('Find on a map','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(best.p+', New York'),'alt')));const a=panel.querySelector('.act a');a.target='_blank';a.rel='noopener'}
function near(f){const l=FILMS.filter(x=>x!=f&&!seen.includes(x.id)),p=l.length?l:FILMS.filter(x=>x!=f);return p.map(x=>[miles(f.ll,x.ll),x]).sort((a,b)=>a[0]-b[0])[0]}
function mapCard(f,alt){const p=alt?f.alt:f,been=seen.includes(f.id),[m,n]=near(f);
 board('',head(p.p,p.a),el('p',{class:'txt',text:`${f.t}, ${f.y}. ${p.k}.`}),
  f.alt&&el('p',{},btn(alt?'Back to '+f.p:'There’s a second place',()=>{mapCard(f,!alt);st?.go(over(alt?f.ll:f.alt.ll),1800);const q=pinList.find(q=>q.f==f);if(q)q.ll=alt?f.ll:f.alt.ll},'src')),
  el('div',{class:'act'},link(been?'Back to the set':'Step onto the set','#'+f.id,been?'alt':'go'),been&&link('Next: '+n.t,'#'+n.id)),
  been&&el('p',{class:'by',text:m<.1?'It’s right around the corner.':`It’s ${m.toFixed(1)} miles from here.`}))}
function flatMap(f){mode='map';spots.replaceChildren();line.hidden=true;cover.src=photo((f||FILMS[0]).id);cover.classList.add('on');curtain.classList.remove('on');if(f)mapCard(f);else board('',head('The map needs 3D'),el('p',{class:'txt',text:'This browser can’t draw the model city. You can still visit every set.'}),el('div',{class:'act'},link('Pick a movie','#movies')))}

/* ---------- guess where ---------- */
const HOOD={'Midtown':[-73.984,40.7549],'Midtown East':[-73.9722,40.7577],'Fifth Avenue':[-73.9738,40.763],'East Village':[-73.9865,40.7285],'Tribeca':[-74.0085,40.7175],'Lower East Side':[-73.986,40.718],'Financial District':[-74.0105,40.7067],'Upper West Side':[-73.976,40.79],'Harlem':[-73.9455,40.8125],'Washington Heights':[-73.937,40.843],'Chinatown':[-73.997,40.7155],'Coney Island':[-73.98,40.5755],'Bensonhurst':[-73.996,40.61],'Bed-Stuy':[-73.94,40.687],'Brooklyn Heights':[-73.995,40.696],'Williamsburg':[-73.957,40.714],'Park Slope':[-73.98,40.671],'Astoria':[-73.918,40.766],'Elmhurst, Queens':[-73.879,40.737],'Flushing, Queens':[-73.838,40.75],'Highbridge, the Bronx':[-73.926,40.837],'Belmont, the Bronx':[-73.888,40.8553],'Staten Island':[-74.12,40.6],'New York Harbor':[-74.036,40.682]};
const ASK={'ghostbusters':['Tribeca','Harlem','Williamsburg'],'joker':['Highbridge, the Bronx','East Village','Park Slope'],'big':['Fifth Avenue','Coney Island','Brooklyn Heights'],'when-harry-met-sally':['Lower East Side','Upper West Side','Astoria'],'moonstruck':['Brooklyn Heights','Belmont, the Bronx','Harlem'],'youve-got-mail':['Upper West Side','Park Slope','Flushing, Queens'],'breakfast-at-tiffanys':['Fifth Avenue','Financial District','Brooklyn Heights'],'king-kong':['Midtown','Financial District','Coney Island'],'the-warriors':['Coney Island','Highbridge, the Bronx','Chinatown'],'taxi-driver':['East Village','Washington Heights','Bensonhurst'],'men-in-black':['Flushing, Queens','Financial District','Coney Island'],'coming-to-america':['Elmhurst, Queens','Harlem','Bensonhurst'],'the-godfather':['Staten Island','Belmont, the Bronx','Bensonhurst'],'saturday-night-fever':['Bensonhurst','Astoria','East Village'],'home-alone-2':['Fifth Avenue','Park Slope','Financial District'],'in-the-heights':['Washington Heights','Williamsburg','Elmhurst, Queens'],'royal-tenenbaums':['Harlem','Brooklyn Heights','Astoria'],'midnight-cowboy':['Midtown','Bed-Stuy','Belmont, the Bronx'],'seven-year-itch':['Midtown East','Bed-Stuy','Coney Island'],'french-connection':['Bensonhurst','Elmhurst, Queens','Washington Heights']};
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let game=null;
// everyone gets the same five each day, and every set comes round once in four days
const dayNo=()=>{const d=new Date;return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
function todays(n){let s=Math.floor(n/4)*2654435761>>>0;const r=()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,s|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296},a=Object.keys(ASK);for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a.slice(n%4*5,n%4*5+5)}
const kept=n=>{try{const k=JSON.parse(localStorage.getItem('nyc-guess'));if(k?.day==n&&Array.isArray(k.marks))return k.marks.slice(0,5).map(Boolean)}catch{}return[]};
async function guess(me,extra){document.title='Guess where, New York is the set';const n=dayNo();game=extra?{list:shuffle(Object.keys(ASK)).slice(0,5),marks:[]}:{day:n,list:todays(n),marks:kept(n)};
 if(game.marks.length<5)return round(me);
 // today's five are done: straight to the score
 score()}
const marks=()=>el('div',{class:'score',role:'img','aria-label':`${game.marks.filter(x=>x).length} right so far`},game.list.map((_,i)=>el('i',{class:game.marks[i]==null?'':game.marks[i]?'y':'n'})));
async function round(me=++turnNo){const id=game.list[game.marks.length],f=by(id);if(!await lower(me))return;mode='guess';film=null;step=0;every=null;clearPins();spots.replaceChildren();
 board('',marks(),head('Where in New York is this?',game.day?'Today’s five':'Extra round'),el('div',{class:'opts'},shuffle(ASK[id]).map(t=>el('button',{type:'button',text:t,onclick:()=>answer(id,t)}))));canvas.setAttribute('aria-label','A film set. Guess which part of New York it belongs to.');
 await raise(SETS[id],id,me);if(me==turnNo&&game.marks.length)focus()}
async function answer(id,t){const me=++turnNo,f=by(id),yes=ASK[id][0],ok=t==yes;game.marks.push(ok);if(game.day)try{localStorage.setItem('nyc-guess',JSON.stringify({day:game.day,marks:game.marks}))}catch{}sound.bell(ok);const end=game.marks.length==game.list.length;
 const m=miles(f.ll,HOOD[t]);board('',marks(),head(ok?'Yes, '+yes+'.':'It’s '+yes+'.'),el('p',{class:'txt',text:`${f.p}, from ${f.t}.`+(ok?'':` You were ${m.toFixed(1)} miles off.`)}),el('div',{class:'act'},link('Visit the set','#'+id,'alt'),btn(end?'See your score':'Next set',()=>end?score():round())));focus();
 if(!st)return;mode='set';if(!await toCity(me,over(f.ll,3.4)))return;mode='guess';CITY_SET.posts.visible=false;trail(null);flatten(false);CITY_SET.cab.visible=false;const flag=(ll,s,c)=>({e:el('span',{class:'flag '+c,text:s}),ll,f:null});pinList=[flag(f.ll,ok?yes:f.t,'yes'),...(ok?[]:[flag(HOOD[t],'You said '+t,'')])];picked=null;pins.replaceChildren(...pinList.map(p=>p.e));
 const[a,b]=spot(f.ll),[c,d]=spot(HOOD[t]);if(ok)st.go(over(f.ll,16),2200);else{const w=Math.max(16,Math.abs(a-c)*1.7+7,Math.abs(b-d)*1.7+7);st.go({at:[(a+c)/2,TOP,(b+d)/2],w,h:w,pw:Math.abs(a-c)*1.6+9,ph:Math.abs(b-d)*1.35+9,yaw:0,pitch:54},2400)}}
async function shareScore(e){const b=e.currentTarget,t='New York is the set, '+new Date().toLocaleDateString('en-US',{day:'numeric',month:'long'})+'\n'+game.marks.map(x=>x?'🟡':'⚫').join('')+'\n'+location.href.split('#')[0]+'#guess';
 try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);b.textContent='Score copied'}}catch(x){if(x.name!='AbortError')b.textContent='Couldn’t copy'}}
async function score(){const n=game.marks.filter(x=>x).length,me=++turnNo;board('',marks(),head(n==5?'You know this town.':`${n} out of 5.`,game.day?'Today’s five. Five new ones tomorrow.':'Extra round'),el('p',{class:'txt',text:n==5?'Five for five. Nobody is giving you directions.':n>2?'A solid New Yorker.':'You’d make a great tourist.'}),el('div',{class:'act'},btn('Extra round',()=>guess(++turnNo,true),game.day?'alt':'go'),game.day&&btn('Share score',shareScore)));focus();clearPins();if(!st)return;
 // a quick tap can land here before the city has arrived
 if(st.set!=CITY_SET&&mode!='home')mode='set';if(!await toCity(me))return;mode='guess';curtain.classList.remove('on');CITY_SET.posts.visible=false;trail(null);flatten(false);CITY_SET.cab.visible=false;st.go(ALL,2000)}

/* ---------- the ride ---------- */
// the skyline sinks while the cab drives, so the street stays in view
let low=1,lowTo=1;const flatten=on=>{lowTo=on?.16:1;if(still||!on&&mode!='map')low=lowTo};
const STOPS=[['breakfast-at-tiffanys','Early morning. One coffee, one pastry, one address on Fifth.'],['moonstruck','Downtown and over the bridge. The moon is enormous tonight.'],['when-harry-met-sally','Back over the river. Somebody’s hungry.'],['youve-got-mail','All the way uptown, to finally meet.']];
let trip=0,done=0;
async function ride(me){document.title='The ride, New York is the set';trip=0;done=0;if(!st)return flatMap();panel.hidden=true;if(!await toCity(me))return;mode='ride';every=null;clearPins();trail(0);flatten(true);CITY_SET.posts.visible=false;const c=CITY_SET.cab,p=along(LEGS[0],0);c.visible=true;c.position.set(p.x,TOP+.12,p.z);c.rotation.y=p.h-Math.PI/2;
 board('',head('Rom-com New York','One cab, four movies, 14.8 miles'),el('ol',{class:'stops'},STOPS.map(([id])=>el('li',{},el('img',{src:`img/${id}-1.webp`,alt:'',width:56,height:42}),el('span',{},by(id).t,el('small',{text:by(id).p}))))),el('div',{class:'act'},btn('Get in',()=>drive(++turnNo))));st.go({at:[p.x,TOP,p.z],w:26,h:22,pw:16,ph:22,yaw:0,pitch:48},1600)}
function drive(me){const L=LEGS[trip],id=STOPS[trip][0],f=by(id),base=done,c=CITY_SET.cab,T=(4.5+L.miles*1.15)*1000;mode='ride';sound.set('cab');trail(trip);c.visible=true;let t0=performance.now(),yaw=null,ended=false;const fare=el('output'),road=el('p',{class:'by'});
 board('',el('div',{class:'meter'},fare,el('span',{text:`Stop ${trip+1} of 4`})),road,el('p',{class:'txt',text:STOPS[trip][1]}),el('div',{class:'act'},btn(`Skip to ${f.p}`,()=>finish(),'alt')));
 const finish=()=>{if(ended)return;ended=true;every=null;done=base+L.miles;arrive(++turnNo)};
 const go=()=>{if(me!=turnNo)return;const u=Math.min(1,(performance.now()-t0)/T),e=st.ease(u)*.55+u*.45,p=along(L,e),q=along(L,Math.min(1,e+.03));c.position.set(p.x,TOP+.12,p.z);const h=Math.atan2(q.x-p.x,q.z-p.z);let w=h-Math.PI/2;let dw=((w-c.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;if(u<.97)c.rotation.y+=dw*.16;
  const want=h+Math.PI;yaw??=want;yaw+=(((want-yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*.018;if(!st.moving)st.aim({at:[p.x,TOP+.2,p.z],w:9,h:7.5,pw:5.6,ph:8,yaw:yaw*180/Math.PI,pitch:37});
  const m=base+e*L.miles;const s='$'+(3+.7*Math.floor(m*5)).toFixed(2);if(fare.value!=s)fare.value=s;const r=street(L,e);if(road.textContent!=r)road.textContent=r;if(u>=1)finish()};
 if(still)return finish();every=go}
async function arrive(me){const id=STOPS[trip][0],f=by(id),last=trip==3;if(!await lower(me))return;mode='stop';film=null;step=0;line.textContent='“'+f.q+'”';board('',head(f.t,where(f)),el('p',{class:'txt',text:f.details[0].text}),el('div',{class:'act'},link('Look around','#'+id,'alt'),btn(last?'Pay the driver':'Back in the cab',()=>last?pay():again())));await raise(SETS[id],id,me);if(me!=turnNo)return;line.hidden=false;visit(id);fit(true);focus()}
async function again(){const me=++turnNo;trip++;if(!await lower(me))return;st.load(CITY_SET);sound.set('cab');st.size();const p=along(LEGS[trip],0);st.cut({at:[p.x,TOP,p.z],w:9,h:7.5,pw:5.6,ph:8,yaw:(p.h+Math.PI)*180/Math.PI,pitch:37});st.play(tick);curtain.classList.remove('on');drive(me)}
function pay(){turnNo++;board('',head('$'+(3+.7*Math.floor(done*5)).toFixed(2)+', plus tip.',`${done.toFixed(1)} miles, four movies`),el('p',{class:'txt',text:'Four movies in one fare. There are twenty more sets to visit.'}),el('div',{class:'act'},link('All movies','#movies','alt'),link('Open the map','#map')));focus()}

/* ---------- hands ---------- */
const touch=new Map();let gap=0,moved=0;
const panCity=(dx,dy)=>{if(st.moving)return;const s=st.shot,[W,H]=st.span,k=Math.max(small()&&s.pw||s.w,1)/W;st.aim({...s,at:[Math.max(-50,Math.min(50,s.at[0]-dx*k)),s.at[1],Math.max(-42,Math.min(46,s.at[2]-dy*k*1.35))]})};
const zoomCity=q=>{if(st.moving)return;const s=st.shot,c=v=>v&&Math.max(4,Math.min(90,v*q));if(s.w*q<5||s.w*q>80)return;st.aim({...s,w:c(s.w),h:c(s.h),pw:c(s.pw),ph:c(s.ph)})};
const mapHands=()=>mode=='map'||mode=='guess'&&st.set==CITY_SET;
canvas.addEventListener('pointerdown',e=>{touch.set(e.pointerId,[e.clientX,e.clientY]);if(view!='home'||e.pointerType=='mouse')canvas.setPointerCapture(e.pointerId);gap=0;moved=0});
canvas.addEventListener('pointermove',e=>{const p=touch.get(e.pointerId);if(!p||!st)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];touch.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
 if(touch.size==2){const[a,b]=[...touch.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap&&mapHands())zoomCity(gap/d);gap=d}
 if(mapHands())panCity(dx/touch.size,dy/touch.size);else if(mode!='ride'&&touch.size==1)st.turn(-dx*.0042,view=='home'?0:dy*.003,step?.6:.42)});
canvas.addEventListener('pointerup',e=>{if(mode=='map'&&moved<8&&touch.size==1&&st)tapPost(e.clientX,e.clientY)});
for(const n of['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(n,e=>{touch.delete(e.pointerId);gap=0});
canvas.addEventListener('wheel',e=>{if(!st||view=='home')return;e.preventDefault();if(mapHands())zoomCity(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0035))},{passive:false});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;panel.dataset.keys=1;
 if(mode=='set'&&film){if(e.key=='ArrowRight'&&step<=film.details.length)goto(step+1);else if(e.key=='ArrowLeft'&&step>0)goto(step-1);else if(e.key=='Escape')location.hash=step?film.id:'movies';else return;e.preventDefault()}
 else if(mode=='map'){const d={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(d)panCity(...d);else if(e.key=='+'||e.key=='=')zoomCity(.8);else if(e.key=='-')zoomCity(1.25);else if(e.key=='Escape')location.hash=picked?'map':'movies';else return;e.preventDefault()}
 else if(e.key=='Escape'&&view!='home')location.hash='movies'});
addEventListener('pointerdown',()=>delete panel.dataset.keys,true);

/* ---------- addresses: every screen has one, so Back always works ---------- */
let homeAt=0;
function route(){const h=decodeURIComponent(location.hash.slice(1)),[a,b]=h.split('--'),me=++turnNo,was=view;
 if(was=='home')homeAt=scrollY;
 view=by(a)?'set':['map','guess','ride'].includes(a)?a:'home';if(a=='wall')return;
 document.body.dataset.view=view;for(const n of document.querySelectorAll('[data-nav]'))n.dataset.nav==(view=='set'?'home':view)?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current');
 if(view=='home'){home(me);scrollTo(0,was?homeAt:0)}else{if(was=='home'&&mode=='home')mode='';scrollTo(0,0);if(view=='set')openSet(a,Math.max(0,Math.min(4,parseInt(b)||0)),me);else if(view=='map')openMap(b,me);else if(view=='guess')guess(me);else ride(me)}}
addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{sound.hush(document.hidden);if(!st?.set)return;document.hidden?st.pause():st.play(tick)});
window.APP={get st(){return st},get mode(){return mode},get step(){return step}};
route();
