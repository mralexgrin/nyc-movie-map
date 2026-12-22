import {FILMS} from './films.js';
import {SETS,need} from './sets/index.js';
import {makeStage} from './stage.js';
import {CITY_SET,LEGS,along,street,trail,spot,TOP,flat,others,survey} from './city.js';
import {sound} from './sound.js';
import {makeWalk} from './walk.js';
import {makeCloseup,result} from './closeup.js';

const $=s=>document.querySelector(s),by=id=>FILMS.find(f=>f.id==id),still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<=760;
const el=(t,a={},...kids)=>{const e=document.createElement(t);for(const k in a){const v=a[k];if(v==null||v===false)continue;if(k.startsWith('on'))e[k]=v;else if(k=='class')e.className=v;else if(k=='text')e.textContent=v;else e.setAttribute(k,v===true?'':v)}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e};
const box=$('#stage'),canvas=$('#set'),cover=$('#cover'),curtain=$('#curtain'),spots=$('#spots'),pins=$('#pins'),line=$('#line'),panel=$('#panel');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- what this device remembers ---------- */
let seen=[],looks={};const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
// another tab may have added to it, so take in what is kept before adding more
function recall(){try{const l=JSON.parse(localStorage.getItem('nyc-sets')||'[]').filter(by);seen=[...seen.filter(x=>!l.includes(x)),...l]}catch{}
 try{const l=JSON.parse(localStorage.getItem('nyc-looks'));if(l&&typeof l=='object')for(const f of FILMS)if(Array.isArray(l[f.id]))looks[f.id]=[...new Set([...(looks[f.id]||[]),...l[f.id]])].filter(n=>[1,2,3,4].includes(n))}catch{}}
recall();
// newest last, so the front page can carry on from there
const visit=id=>{recall();seen=seen.filter(x=>x!=id);seen.push(id);save('nyc-sets',seen)};
// which parts of each set have been seen: three close-ups and the place. All four and the set is wrapped
const parts=id=>looks[id]||[],wrapped=id=>parts(id).length==4,wraps=()=>FILMS.filter(f=>wrapped(f.id)).length;
function look(id,i){recall();if(!i||parts(id).includes(i))return false;looks[id]=[...parts(id),i];save('nyc-looks',looks);return wrapped(id)}
let hello=true;try{hello=!localStorage.getItem('nyc-hello')&&!seen.length}catch{}

/* ---------- stage: 3D when the device can, photographs of the same sets when it can't ---------- */
let st=null;try{if(new URLSearchParams(location.search).has('photos'))throw 0;st=makeStage(canvas,{still})}catch{document.body.classList.add('photos')}
$('#snd').onclick=e=>e.currentTarget.setAttribute('aria-pressed',String(sound.toggle()));
let turnNo=0,view='',film=null,step=0,mode='',city=null;
const photo=(id,i=0)=>`img/${id}${i?'-'+i:innerWidth/innerHeight<.8?'':'-wide'}.webp`;
const fonts=Promise.all(['800','600'].map(w=>document.fonts?.load(w+' 30px "Sofia Sans Extra Condensed"').catch(()=>{}))).then(()=>{});
// raise the curtain on a set: the photograph shows first, the live set fades in behind it
async function raise(set,id,me){
 sound.set(id);const got=st&&need(id).catch(()=>null);cover.src=photo(id);let pic=cover.decode().then(()=>true,()=>false);
 // a picture that never arrives must not hold up the set
 pic=await(st?Promise.race([pic,wait(4000)]):pic);if(me!=turnNo)return;
 cover.classList.toggle('on',!!pic);if(pic)curtain.classList.remove('on');if(!st)return pic||away(me);
 set=await got;if(me!=turnNo)return;if(!set)return away(me);
 await Promise.race([fonts,wait(1500)]);await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,20)));if(me!=turnNo)return;
 st.pause();st.load(set);await st.ready();if(me!=turnNo)return;st.size();fit(true);st.cut(0);st.play(tick);await new Promise(r=>requestAnimationFrame(r));cover.classList.remove('on');curtain.classList.remove('on');settle()}
// no connection, and this one was never kept on the device
function away(me){if(me!=turnNo)return;turnNo++;const far=!navigator.onLine,last=[...seen].reverse().map(by).find(f=>SETS[f.id]||f!=film);
 if(view=='home'){$('#lead').textContent=(far?'You’re offline. ':'The set couldn’t load. ')+(last?'Sets you’ve visited still work.':'Come back when you’re connected.');$('#ask').hidden=true;$('#doors').replaceChildren(last?link('Open '+last.t,'#'+last.id):btn('Try again',()=>location.reload()));return}
 line.hidden=true;spots.className='';mode='away';
 board('',head(['map','walk','ride'].includes(view)?'The map needs a connection':'This set needs a connection'),el('p',{class:'txt',text:(far?'You’re offline. ':'It couldn’t load just now. ')+(last?'Sets you’ve already visited still work.':'Try again when you’re connected.')}),el('div',{class:'act'},btn('Try again',()=>location.reload(),last?'alt':'go'),last&&link(last.t,'#'+last.id)));curtain.classList.remove('on')}
addEventListener('online',()=>{if(mode=='away')location.reload()});
// the set now standing on the stage, once its curtain is fully up
let live='';
async function lower(me){if(me!=turnNo)return false;live='';line.hidden=true;spots.className='';curtain.classList.add('on');if(!still)await wait(330);return me==turnNo}

// keep the subject clear of the board, whatever the screen
let edge=null; // where the board is, measured when it changes rather than on every frame
function fit(now){edge=panel.hidden?null:panel.getBoundingClientRect();if(view=='home'){st?.pad(small()?{t:64,b:Math.max(112,$('.marquee').offsetHeight-98)}:{t:70,b:120},now);return}const r=edge,w=innerWidth,h=innerHeight,bar=68;let p={t:bar};if(r&&r.height){if(small())p.b=Math.min(r.height,h*.62);else p.l=r.right+(step&&mode=='set'?0:-60)}
 // lift the scene clear of the subtitle
 if(!line.hidden)p.b=(p.b||0)+line.offsetHeight+(small()?30:24);
 st?.pad(p,now);
 line.style.bottom=(small()?(r?.height||0)+22:44)+'px';line.style.left=small()||!r?'50%':(r.right+w)/2+'px';line.style.maxWidth=small()?'':w-r?.right-60+'px'}
{const o=new ResizeObserver(()=>fit());o.observe(panel);o.observe($('.marquee'))}
let sized=0;new ResizeObserver(()=>{cancelAnimationFrame(sized);sized=requestAnimationFrame(()=>{st?.size();fit(true)})}).observe(box);

/* ---------- every frame ---------- */
let every=null;
let kids=[],calm=0;
function tick(t,moved){
 every?.();if(st.set==CITY_SET&&CITY_SET.tall){low+=(lowTo-low)*.07;CITY_SET.tall.scale.y=low}
 // dots and pins only need placing when the camera or the list of them has changed
 const k=[pins.firstChild,pins.lastChild,spots.firstChild,mode,step,picked];if(moved===false&&++calm%15&&k.every((x,i)=>x==kids[i]))return;kids=k;
 if(mode=='set'&&film&&!step&&SETS[film.id]==st.set){const S=st.set,set=[],r=edge||{top:1e4,right:0},[ww]=st.span,sm=ww<=760;[...spots.children].forEach((b,i)=>{let[x,y,ok]=st.where(S.shots[i+1].at);
  // dots that would touch step aside
  for(const[u,v]of set){const d=Math.hypot(x-u,y-v);if(d<40){const a=d>4?Math.atan2(y-v,x-u):1;x=u+Math.cos(a)*40;y=v+Math.sin(a)*40}}set.push([x,y]);b.style.transform=`translate(${x}px,${y}px)`;const hid=!ok||x<14||y<74||x>ww-14||(sm?y>r.top-10:x<r.right+6&&y>r.top-10);const vis=hid?'hidden':'';if(b.style.visibility!=vis)b.style.visibility=vis})}
 if(pins.childElementCount)place()}

/* ---------- board ---------- */
function board(cls,...kids){panel.className=cls||'';panel.hidden=false;panel.replaceChildren(...kids.flat().filter(Boolean));panel.scrollTop=0;fit();focus();return panel}
const head=(t,by)=>[el('h2',{tabindex:-1,text:t}),by&&el('p',{class:'by',text:by})];
const btn=(t,fn,c='go',more={})=>el('button',{class:c,type:'button',onclick:fn,text:t,...more});
const link=(t,href,c='go')=>el('a',{class:c,href,text:t});
const source=u=>el('a',{class:'src',href:u,target:'_blank',rel:'noopener',text:'Source: '+new URL(u).hostname.replace(/^www\./,'')});
// a new board takes the focus, so the keyboard carries on from it and a screen reader reads it out
const focus=()=>panel.querySelector('h2')?.focus({preventScroll:true});

/* ---------- home ---------- */
const FIRST=['moonstruck','ghostbusters','big','joker','youve-got-mail','in-the-heights','royal-tenenbaums'];
let boro='All',query='';
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f’'.,]/g,'').toLowerCase(),has=(q,...s)=>{const t=plain(s.join(' '));return plain(q).split(/\s+/).every(w=>t.includes(w))};
function wall(){
 const n=wraps(),q=query.trim(),sets=FILMS.filter(f=>q?has(q,f.t,f.y,f.p,f.a,f.b,f.d,f.c.join(' ')):boro=='All'||f.b==boro),hits=q?POSTS.map((c,i)=>[c,i]).filter(([c])=>has(q,c.t,c.y,c.p,c.d)):[];
 $('#seen').textContent=q?(sets.length||hits.length?`${sets.length} ${sets.length==1?'set':'sets'}, ${hits.length} other ${hits.length==1?'place':'places'}`:asked?'Nothing by that name. Try a street or a director.':lost?'No set by that name. The other places need a connection.':'Looking…'):n==FILMS.length?'You’ve wrapped every set.':n?`${n} of ${FILMS.length} sets wrapped`:`${FILMS.length} sets to explore`;
 $('#chips').hidden=!!q;$('#more').hidden=!hits.length;$('#hits').replaceChildren(...hits.slice(0,12).map(([c,i])=>el('li',{},el('a',{href:'#map--p'+i},el('b',{text:c.t}),el('small',{text:c.y+', '+c.p})))));$('#rest').textContent=hits.length>12?`And ${hits.length-12} more. Add a word to narrow it down.`:'';
 $('#chips').replaceChildren(...['All','Manhattan','Brooklyn','Queens','The Bronx','Staten Island'].map(b=>{const L=FILMS.filter(f=>b=='All'||f.b==b),w=L.filter(f=>wrapped(f.id)).length;return el('button',{type:'button','data-b':b,'aria-pressed':String(b==boro),'aria-label':w?`${b}, ${w} of ${L.length} wrapped`:null,onclick(){boro=b;wall();[...$('#chips').children].find(e=>e.dataset.b==b)?.focus()}},b,w>0&&el('small',{text:`${w}/${L.length}`}))}));
 $('#posters').replaceChildren(...sets.map((f,i)=>el('li',{},el('a',{href:'#'+f.id},el('span',{class:'pic'},el('img',{src:`img/${f.id}.webp`,alt:'',width:560,height:840,loading:i>5?'lazy':null,decoding:'async'}),wrapped(f.id)&&el('i',{class:'stamp',text:'Wrapped'})),el('b',{text:f.t}),el('small',{text:f.y+(wrapped(f.id)||!seen.includes(f.id)?'':parts(f.id).length?`, ${parts(f.id).length} of 4 parts seen`:', visited')})))))}
// the other places come with the map data, fetched as soon as someone starts a search
let asked=false,lost=false;const places=()=>{if(!asked)ground().then(ok=>{asked=ok;lost=!ok;if(query)wall()})};$('#q').onfocus=places;$('#q').oninput=e=>{query=e.target.value;places();wall()};$('#find').onsubmit=e=>{e.preventDefault();$('#q').blur()};
// the board out front: a question for a newcomer, the unfinished set for someone who left one, otherwise today's set
function front(){
 const n=wraps(),open=[...seen].reverse().find(x=>!wrapped(x)),day=dayNo(),ask=$('#ask'),say=t=>$('#lead').textContent=t,doors=(...k)=>$('#doors').replaceChildren(...k);ask.hidden=true;
 if(hello){const id=FIRST[day%FIRST.length],f=by(id),yes=ASK[id][0];say(`${FILMS.length} movies, rebuilt as tiny film sets. Where in New York is this one?`);doors();ask.hidden=false;
  ask.replaceChildren(...shuffle(ASK[id]).map(t=>el('button',{type:'button',text:t,onclick(){const ok=t==yes;hello=false;save('nyc-hello',1);sound.bell(ok);ask.hidden=true;say(ok?`Yes, ${yes}! This is the set of ${f.t}.`:`It’s ${yes}, ${miles(f.ll,HOOD[t]).toFixed(1)} miles from your guess. This is the set of ${f.t}.`);doors(link('Step inside','#'+id),link('Pick a movie','#wall','alt'));$('#doors a').focus({preventScroll:true})}})));return id}
 const five=kept(day),todo=FILMS.filter(f=>!wrapped(f.id)),L=todo.length?todo:FILMS,id=open||L[day*37%L.length].id,f=by(id),count=n?`${n} of ${FILMS.length} sets wrapped.`:`${FILMS.length} movies, rebuilt as tiny film sets.`;
 if(open){const next=parts(id).length?[1,2,3,4].find(i=>!parts(id).includes(i)):0;say(`You left off on the set of ${f.t}. ${n?count:''}`.trim());doors(link('Carry on','#'+id+(next?'--'+next:'')))}
 else{say((todo.length?count:`You’ve wrapped all ${FILMS.length} sets.`)+` Today’s set is ${f.t}.`);doors(link('Step inside','#'+id))}
 $('#doors').append(link(five.length==5?`Today: ${five.filter(Boolean).length} of 5`:five.length?'Finish the five':'Today’s five','#guess','alt'));return id}
async function home(me){recall();
 live='';mode='home';film=null;step=0;panel.hidden=true;every=null;clearPins();spots.replaceChildren();line.hidden=true;
 const id=front();wall();document.title='New York is the set';canvas.setAttribute('aria-label','The set of '+by(id).t);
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
  talk(at||0);need(id).then(()=>visit(id),()=>{});await raise(S,id,me);if(me!=turnNo)return;live=id}
 shootStep(at||0,same)}
const goto=i=>{location.hash=film.id+(i?'--'+i:'')};
const where=f=>f.p+', '+(f.p.includes(f.b)?f.a:f.b);
function reel(){return el('div',{class:'reel',role:'group','aria-label':'Shots'},['Wide shot',...film.details.map(d=>d.title),'The place'].map((t,i)=>el('button',{type:'button','aria-label':t,title:t,class:i<step?'done':'','aria-current':i==step?'step':null,onclick:()=>goto(i)},el('i'))))}
let justNow='';
// what finishing a set says, or what is left to see
function wrapNote(f){const left=[1,2,3].filter(i=>!parts(f.id).includes(i));
 if(left.length)return btn((left.length==1?'One close-up left: ':left.length+' close-ups left. Next: ')+f.details[left[0]-1].title,()=>goto(left[0]),'src');
 const n=wraps(),r=FILMS.filter(x=>x.b==f.b&&!wrapped(x.id)).length;
 return el('div',{class:'wrap'+(justNow==f.id?' new':'')},el('i',{class:'stamp',text:'That’s a wrap'}),el('p',{text:n==FILMS.length?`All ${FILMS.length} sets. New York is yours.`:`${n} of ${FILMS.length} sets. `+(r==0?`Every set in ${f.b} is done.`:r==1?`One more finishes ${f.b}.`:r==2?`Two more finish ${f.b}.`:'')}))}
function talk(i){step=i;const f=film,d=f.details[i-1],last=f.details.length;
 if(look(f.id,i)){justNow=f.id;sound.bell(true)}else if(i<=last)justNow='';
 if(!i)board('',reel(),head(f.t,`${f.y}, directed by ${f.d}`),el('p',{class:'txt',text:`${where(f)}.`}),el('div',{class:'act'},btn('Look closer',()=>goto(1))));
 else if(i<=last)board('',reel(),head(d.title),el('p',{class:'txt',text:d.text}),source(d.src),el('div',{class:'act'},btn('Back',()=>goto(i-1),'alt'),btn(i<last?'Next close-up':f.why?'Why this place?':'What happened here?',()=>goto(i+1))));
 else{const s=f.why||f.story,maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(f.a);
  board('story',reel(),wrapNote(f),head(f.why?'Why this place?':'What happened here?',f.p),walk.saver(f.id),el('p',{class:'txt',text:s.text}),source(s.src),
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
async function toCity(me,start){if(!await ground(me))return false;
 if(st?.set!=CITY_SET||mode=='home'){if(!await crane(me))return false;clearPins();spots.replaceChildren();
  if(!st){curtain.classList.remove('on');cover.classList.remove('on')}else{cover.classList.remove('on');await new Promise(r=>setTimeout(r,20));if(me!=turnNo)return false;st.load(CITY_SET);sound.set('city');st.size();st.cut(start||ALL);st.play(tick);curtain.classList.remove('on')}}
 // the city never left the stage, but a set on its way in may have covered it
 else{cover.classList.remove('on');curtain.classList.remove('on');line.hidden=true;spots.replaceChildren();if(sound.now!='city')sound.set('city');st.play(tick)}
 return me==turnNo}
function makePins(){pinList=FILMS.map(f=>{const e=el('button',{class:'pin',type:'button','aria-label':`${f.t}, ${f.p}`,onclick:()=>{location.hash='map--'+f.id}},el('img',{src:`img/${f.id}-1.webp`,alt:'',width:46,height:46,decoding:'async'}),el('b',{text:f.t}));return{e,f,ll:f.ll,img:1}});pins.replaceChildren(...pinList.map(p=>p.e))}
function place(){const taken=[],[ww,hh]=st.span,L=[...pinList].sort((a,b)=>(b.f==picked)-(a.f==picked));for(const p of L){const[x,z]=p.at||spot(p.ll),[u,v,ok]=st.where([x,TOP+.1,z]);const out=!ok||u<-40||v<-40||u>ww+40||v>hh+60;if(p.out!==out)p.e.style.display=(p.out=out)?'none':'';if(out)continue;if(p.img){const c=taken.some(q=>Math.abs(q[0]-u)<(p.gap||50)&&Math.abs(q[1]-v)<(p.gap||54))&&p.f!=picked;if(p.c!==c)p.e.classList.toggle('small',p.c=c);if(!c)taken.push([u,v])}p.e.style.transform=`translate(${u}px,${v}px)`}}
async function openMap(id,me){if(!await ground(me))return;
 const f=id&&by(id),c=/^p\d+$/.test(id||'')&&POSTS[id.slice(1)],fresh=st?.set!=CITY_SET||mode!='map';
 const from=f&&mode=='set'?over(f.ll,3.4):null;if(!st){flatMap(f);if(c)showPost(c);return}
 if(fresh)panel.hidden=true;if(!await toCity(me,from))return;mode='map';step=0;every=null;trail(null);flatten(false);CITY_SET.posts.visible=true;unpost();CITY_SET.cab.visible=false;document.title=(f?f.t+' on the map':'Map')+', New York is the set';canvas.setAttribute('aria-label','A model of New York City');
 if(fresh)makePins();picked=f||null;pinList.forEach(p=>{p.e.classList.toggle('on',p.f==picked);if(p.f)p.ll=p.f.ll});
 if(c){showPost(c);if(!tapped)st.go({at:[c.at[0],TOP,c.at[1]],w:13,h:10,pw:8,ph:10,yaw:0,pitch:50},1500);tapped=false}
 else if(f){mapCard(f);if(from)st.cut(from);st.go(over(f.ll),from?2400:1500);if(!fresh)focus()}
 else{board('',head('Every set, where it belongs'),el('p',{class:'txt',text:'Drag to move, pinch or scroll to get closer. Pins are sets you can visit. Red posts are other places movies were filmed.'}),el('div',{class:'act'},btn('Surprise me',()=>{const l=FILMS.filter(x=>!seen.includes(x.id)),p=l.length?l:FILMS;location.hash='map--'+p[Math.random()*p.length|0].id}),link(walk.name(),'#walk','alt')));st.go(ALL,1500)}}
// the red posts: places from the city's own film list 
const POSTS=[];let post=null;
const ground=me=>survey().then(()=>{if(!POSTS.length)POSTS.push(...others(new Set()));return me==null||me==turnNo},()=>{if(me!=null)away(me);return false});
function unpost(){if(!post)return;post.e.remove();pinList=pinList.filter(p=>p!=post);post=null}
function tapPost(x,y){let best=null,d=28;for(const c of POSTS){const[u,v,ok]=st.where([c.at[0],TOP+.5,c.at[1]]),q=Math.hypot(u-x,v-y);if(ok&&q<d){d=q;best=c}}if(best){const h='#map--p'+POSTS.indexOf(best);if(location.hash!=h){tapped=true;location.hash=h}}}
// a post someone tapped is already in view, so the camera stays put
let tapped=false;
function showPost(best){unpost();picked=null;pinList.forEach(p=>p.e.classList.remove('on'));const here=POSTS.filter(c=>c!=best&&Math.hypot(c.at[0]-best.at[0],c.at[1]-best.at[1])<.12);if(st){post={e:el('span',{class:'flag',text:best.t}),at:best.at,f:null};pins.append(post.e);pinList.push(post)}
 const far=f=>{const[x,z]=spot(f.ll);return Math.hypot(x-best.at[0],z-best.at[1])},n=[...FILMS].sort((a,b)=>far(a)-far(b))[0],maps=link('Find it on Google Maps','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(best.p+', New York'),'src');maps.target='_blank';maps.rel='noopener';
 board('',head(best.t,best.y+', directed by '+best.d),el('p',{class:'txt',text:best.p}),here.length&&el('p',{class:'by',text:'Also filmed here: '+here.slice(0,4).map(c=>c.t).join(', ')+'.'}),walk.saver(walk.postKey(best)),maps,el('div',{class:'act'},link('Nearest set: '+n.t,'#'+n.id)))}
function near(f){const l=FILMS.filter(x=>x!=f&&!seen.includes(x.id)),p=l.length?l:FILMS.filter(x=>x!=f);return p.map(x=>[miles(f.ll,x.ll),x]).sort((a,b)=>a[0]-b[0])[0]}
function mapCard(f,alt){const p=alt?f.alt:f,been=seen.includes(f.id),[m,n]=near(f);
 board('',head(p.p,p.a),el('p',{class:'txt',text:`${f.t}, ${f.y}. ${p.k}.`}),walk.saver(alt?f.id+'~2':f.id),
  f.alt&&el('p',{},btn(alt?'Back to '+f.p:'There’s a second place',()=>{mapCard(f,!alt);st?.go(over(alt?f.ll:f.alt.ll),1800);const q=pinList.find(q=>q.f==f);if(q)q.ll=alt?f.ll:f.alt.ll},'src')),
  el('div',{class:'act'},link(been?'Back to the set':'Step onto the set','#'+f.id,been?'alt':'go'),been&&link('Next: '+n.t,'#'+n.id)),
  been&&el('p',{class:'by',text:m<.1?'It’s right around the corner.':`It’s ${m.toFixed(1)} miles from here.`}))}
function flatMap(f){mode='map';spots.replaceChildren();line.hidden=true;cover.src=photo((f||FILMS[0]).id);cover.classList.add('on');curtain.classList.remove('on');if(f)mapCard(f);else board('',head('The map needs 3D'),el('p',{class:'txt',text:'This browser can’t draw the model city. You can still visit every set.'}),el('div',{class:'act'},link('Pick a movie','#movies'),link(walk.name(),'#walk','alt')))}
// places people save, in walking order: see walk.js
const walk=makeWalk({el,btn,link,head,board,focus,save,FILMS,POSTS,stage:()=>st,mark(l){pinList=l;pins.replaceChildren(...l.map(p=>p.e))}});
async function openWalk(me){if(!await ground(me))return;if(st){if(mode!='walk')panel.hidden=true;if(!await toCity(me))return;unpost();CITY_SET.posts.visible=CITY_SET.cab.visible=false}else flatMap();
 mode='walk';film=null;step=0;every=null;picked=null;flatten(true);lowTo=.03;if(still)low=lowTo;document.title='My walk, New York is the set';canvas.setAttribute('aria-label','Your walk on a model of New York City');walk.leave();walk.show();focus()}

/* ---------- guess where ---------- */
const HOOD={'Lincoln Square':[-73.9845,40.7738],'Forest Hills, Queens':[-73.848,40.717],'Greenwich Village':[-74.0008,40.7336],'Midtown':[-73.984,40.7549],'Midtown East':[-73.9722,40.7577],'Fifth Avenue':[-73.9738,40.763],'East Village':[-73.9865,40.7285],'Tribeca':[-74.0085,40.7175],'Lower East Side':[-73.986,40.718],'Financial District':[-74.0105,40.7067],'Upper West Side':[-73.976,40.79],'Harlem':[-73.9455,40.8125],'Washington Heights':[-73.937,40.843],'Chinatown':[-73.997,40.7155],'Coney Island':[-73.98,40.5755],'Bensonhurst':[-73.996,40.61],'Bed-Stuy':[-73.94,40.687],'Brooklyn Heights':[-73.995,40.696],'Williamsburg':[-73.957,40.714],'Park Slope':[-73.98,40.671],'Astoria':[-73.918,40.766],'Elmhurst, Queens':[-73.879,40.737],'Flushing, Queens':[-73.838,40.75],'Highbridge, the Bronx':[-73.926,40.837],'Belmont, the Bronx':[-73.888,40.8553],'Staten Island':[-74.12,40.6],'New York Harbor':[-74.036,40.682]};
const ASK={'west-side-story':['Lincoln Square','Harlem','Lower East Side'],'uncut-gems':['Midtown','Forest Hills, Queens','Chinatown'],'spider-man':['Forest Hills, Queens','Bensonhurst','Staten Island'],'rear-window':['Greenwich Village','Brooklyn Heights','Harlem'],'ghostbusters':['Tribeca','Harlem','Williamsburg'],'joker':['Highbridge, the Bronx','East Village','Park Slope'],'big':['Fifth Avenue','Coney Island','Brooklyn Heights'],'when-harry-met-sally':['Lower East Side','Upper West Side','Astoria'],'moonstruck':['Brooklyn Heights','Belmont, the Bronx','Harlem'],'youve-got-mail':['Upper West Side','Park Slope','Flushing, Queens'],'breakfast-at-tiffanys':['Fifth Avenue','Financial District','Brooklyn Heights'],'king-kong':['Midtown','Financial District','Coney Island'],'the-warriors':['Coney Island','Highbridge, the Bronx','Chinatown'],'taxi-driver':['East Village','Washington Heights','Bensonhurst'],'men-in-black':['Flushing, Queens','Financial District','Coney Island'],'coming-to-america':['Elmhurst, Queens','Harlem','Bensonhurst'],'the-godfather':['Staten Island','Belmont, the Bronx','Bensonhurst'],'saturday-night-fever':['Bensonhurst','Astoria','East Village'],'home-alone-2':['Fifth Avenue','Park Slope','Financial District'],'in-the-heights':['Washington Heights','Williamsburg','Elmhurst, Queens'],'royal-tenenbaums':['Harlem','Brooklyn Heights','Astoria'],'midnight-cowboy':['Midtown','Bed-Stuy','Belmont, the Bronx'],'seven-year-itch':['Midtown East','Bed-Stuy','Coney Island'],'french-connection':['Bensonhurst','Elmhurst, Queens','Washington Heights']};
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let game=null;
// everyone gets the same five each day, and every set comes round once in four days
const dayNo=()=>{const d=new Date;return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
// the pool is dealt out five a day, then shuffled again. Sets left over at the end of a deal sit that one out
function todays(n){const a=Object.keys(ASK),days=Math.floor(a.length/5);let s=Math.floor(n/days)*2654435761>>>0;const r=()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,s|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a.slice(n%days*5,n%days*5+5)}
const kept=n=>{try{const k=JSON.parse(localStorage.getItem('nyc-guess'));if(k?.day==n&&Array.isArray(k.marks))return k.marks.slice(0,5).map(Boolean)}catch{}return[]};
// two daily games, one tap apart
const games=on=>{const n=dayNo(),five=kept(n),m=result(n),tab=(k,h,t,s)=>el('a',{href:h,'aria-current':k==on?'page':null,onclick(){if(location.hash==h)route()}},t,s&&el('small',{text:s}));return el('nav',{class:'games','aria-label':'Daily games'},tab('five','#guess','Today’s five',five.length==5&&`${five.filter(Boolean).length}/5`),tab('movie','#guess--movie','Name the movie',m!=null&&`${m}/9`))};
const closeup=makeCloseup({st,still,small,el,btn,link,board,head,focus,save,dayNo,sound,lower,games,fonts:()=>Promise.race([fonts,wait(1500)]),send:(b,t)=>send(b,t),
 now:me=>me==turnNo,turn:()=>++turnNo,every:f=>every=f,curtain:on=>curtain.classList.toggle('on',on),label:t=>canvas.setAttribute('aria-label',t),
 away,
 begin(){mode='guess';film=null;step=0;every=null;clearPins();spots.replaceChildren();cover.classList.remove('on')},
 load(set,id,shot){sound.set(id);st.load(set);st.size();fit(true);st.cut(shot);st.play(tick)}});
async function guess(me,extra){closeup.close();document.title='Guess where, New York is the set';const n=dayNo();game=extra?{list:shuffle(Object.keys(ASK)).slice(0,5),marks:[]}:{day:n,list:todays(n),marks:kept(n)};
 if(game.marks.length<5)return round(me);
 // today's five are done: straight to the score
 score()}
const marks=()=>el('div',{class:'score',role:'img','aria-label':`${game.marks.filter(x=>x).length} right so far`},game.list.map((_,i)=>el('i',{class:game.marks[i]==null?'':game.marks[i]?'y':'n'})));
async function round(me=++turnNo){const id=game.list[game.marks.length],f=by(id);if(!await lower(me))return;mode='guess';film=null;step=0;every=null;clearPins();spots.replaceChildren();
 board('',games('five'),marks(),head('Where in New York is this?',game.day?'Today’s five':'Extra round'),el('div',{class:'opts',role:'group','aria-label':'Your guess'},shuffle(ASK[id]).map(t=>el('button',{type:'button',text:t,onclick:()=>answer(id,t)}))));canvas.setAttribute('aria-label','A film set. Guess which part of New York it belongs to.');
 await raise(SETS[id],id,me);if(me==turnNo&&game.marks.length)focus()}
async function answer(id,t){const me=++turnNo,f=by(id),yes=ASK[id][0],ok=t==yes;game.marks.push(ok);if(game.day)try{localStorage.setItem('nyc-guess',JSON.stringify({day:game.day,marks:game.marks}))}catch{}sound.bell(ok);const end=game.marks.length==game.list.length;
 const m=miles(f.ll,HOOD[t]);board('',games('five'),marks(),head(ok?'Yes, '+yes+'.':'It’s '+yes+'.'),el('p',{class:'txt',text:`${f.p}, from ${f.t}.`+(ok?'':` You were ${m.toFixed(1)} miles off.`)}),el('div',{class:'act'},link('Visit the set','#'+id,'alt'),btn(end?'See your score':'Next set',()=>end?score():round())));focus();
 // no map to show it on: the answer stays up all the same
 if(!st||!await ground()||me!=turnNo)return;mode='set';if(!await toCity(me,over(f.ll,3.4)))return;mode='guess';CITY_SET.posts.visible=false;trail(null);flatten(false);CITY_SET.cab.visible=false;const flag=(ll,s,c)=>({e:el('span',{class:'flag '+c,text:s}),ll,f:null});pinList=[flag(f.ll,ok?yes:f.t,'yes'),...(ok?[]:[flag(HOOD[t],'You said '+t,'')])];picked=null;pins.replaceChildren(...pinList.map(p=>p.e));
 const[a,b]=spot(f.ll),[c,d]=spot(HOOD[t]);if(ok)st.go(over(f.ll,16),2200);else{const w=Math.max(16,Math.abs(a-c)*1.7+7,Math.abs(b-d)*1.7+7);st.go({at:[(a+c)/2,TOP,(b+d)/2],w,h:w,pw:Math.abs(a-c)*1.6+9,ph:Math.abs(b-d)*1.35+9,yaw:0,pitch:54},2400)}}
const shareScore=e=>send(e.currentTarget,'New York is the set, '+new Date().toLocaleDateString('en-US',{day:'numeric',month:'long'})+'\n'+game.marks.map(x=>x?'🟡':'⚫').join('')+'\n'+location.href.split('#')[0]+'#guess');
async function send(b,t){try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);b.textContent='Score copied'}}catch(x){if(x.name!='AbortError')b.textContent='Couldn’t copy'}}
async function score(){const n=game.marks.filter(x=>x).length,me=++turnNo;board('',games('five'),marks(),head(n==5?'You know this town.':`${n} out of 5.`,game.day?'Today’s five. Five new ones tomorrow.':'Extra round'),el('p',{class:'txt',text:n==5?'Five for five. Nobody is giving you directions.':n>2?'A solid New Yorker.':'You’d make a great tourist.'}),el('div',{class:'act'},btn('Extra round',()=>guess(++turnNo,true),game.day?'alt':'go'),game.day&&btn('Share score',shareScore)));focus();clearPins();if(!st){mode='guess';film=null;step=0;line.hidden=true;spots.replaceChildren();return}if(!await ground()||me!=turnNo)return;
 // a quick tap can land here before the city has arrived
 if(st.set!=CITY_SET&&mode!='home')mode='set';if(!await toCity(me))return;mode='guess';curtain.classList.remove('on');CITY_SET.posts.visible=false;trail(null);flatten(false);CITY_SET.cab.visible=false;st.go(ALL,2000)}

/* ---------- the ride ---------- */
// the skyline sinks while the cab drives, so the street stays in view
let low=1,lowTo=1;const flatten=on=>{lowTo=on?.16:1;if(still||!on&&mode!='map')low=lowTo};
const STOPS=[['breakfast-at-tiffanys','Early morning. One coffee, one pastry, one address on Fifth.'],['moonstruck','Downtown and over the bridge. The moon is enormous tonight.'],['when-harry-met-sally','Back over the river. Somebody’s hungry.'],['youve-got-mail','All the way uptown, to finally meet.']];
let trip=0,done=0;
async function ride(me){document.title='The ride, New York is the set';trip=0;done=0;if(!st)return flatMap();panel.hidden=true;if(!await toCity(me))return;mode='ride';every=null;clearPins();trail(0);flatten(true);CITY_SET.posts.visible=false;const c=CITY_SET.cab,p=along(LEGS[0],0);c.visible=true;c.position.set(p.x,TOP+.12,p.z);c.rotation.y=p.h-Math.PI/2;
 board('',head('Rom-com New York','One cab, four movies, 14.8 miles'),el('ol',{class:'stops'},STOPS.map(([id])=>el('li',{},el('img',{src:`img/${id}-1.webp`,alt:'',width:56,height:42}),el('span',{},by(id).t,el('small',{text:by(id).p}))))),el('div',{class:'act'},btn('Get in',()=>drive(++turnNo))));st.go({at:[p.x,TOP,p.z],w:26,h:22,pw:16,ph:22,yaw:0,pitch:48},1600)}
function drive(me){const L=LEGS[trip],id=STOPS[trip][0],f=by(id),base=done,c=CITY_SET.cab,T=(4.5+L.miles*1.15)*1000;mode='ride';sound.set('cab');trail(trip);c.visible=true;let t0=performance.now(),yaw=null,ended=false;const fare=el('output',{'aria-live':'off'}),road=el('p',{class:'by'});
 board('',el('h2',{class:'sr',tabindex:-1,text:'On the way to '+f.p}),el('div',{class:'meter'},fare,el('span',{text:`Stop ${trip+1} of 4`})),road,el('p',{class:'txt',text:STOPS[trip][1]}),el('div',{class:'act'},btn(`Skip to ${f.p}`,()=>finish(),'alt')));
 const finish=()=>{if(ended)return;ended=true;every=null;done=base+L.miles;arrive(++turnNo)};
 const go=()=>{if(me!=turnNo)return;const u=Math.min(1,(performance.now()-t0)/T),e=st.ease(u)*.55+u*.45,p=along(L,e),q=along(L,Math.min(1,e+.03));c.position.set(p.x,TOP+.12,p.z);const h=Math.atan2(q.x-p.x,q.z-p.z);let w=h-Math.PI/2;let dw=((w-c.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;if(u<.97)c.rotation.y+=dw*.16;
  const want=h+Math.PI;yaw??=want;yaw+=(((want-yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*.018;if(!st.moving)st.aim({at:[p.x,TOP+.2,p.z],w:9,h:7.5,pw:5.6,ph:8,yaw:yaw*180/Math.PI,pitch:37});
  const m=base+e*L.miles;const s='$'+(3+.7*Math.floor(m*5)).toFixed(2);if(fare.value!=s)fare.value=s;const r=street(L,e);if(road.textContent!=r)road.textContent=r;if(u>=1)finish()};
 if(still)return finish();every=go}
async function arrive(me){const id=STOPS[trip][0],f=by(id),last=trip==3;if(!await lower(me))return;mode='stop';film=null;step=0;line.textContent='“'+f.q+'”';board('',head(f.t,where(f)),el('p',{class:'txt',text:f.details[0].text}),el('div',{class:'act'},link('Look around','#'+id,'alt'),btn(last?'Pay the driver':'Back in the cab',()=>last?pay():again())));await raise(SETS[id],id,me);if(me!=turnNo)return;line.hidden=false;visit(id);fit(true);focus()}
async function again(){const me=++turnNo;trip++;if(!await lower(me))return;st.load(CITY_SET);sound.set('cab');st.size();const p=along(LEGS[trip],0);st.cut({at:[p.x,TOP,p.z],w:9,h:7.5,pw:5.6,ph:8,yaw:(p.h+Math.PI)*180/Math.PI,pitch:37});st.play(tick);cover.classList.remove('on');curtain.classList.remove('on');drive(me)}
function pay(){turnNo++;board('',head('$'+(3+.7*Math.floor(done*5)).toFixed(2)+', plus tip.',`${done.toFixed(1)} miles, four movies`),el('p',{class:'txt',text:'Four movies in one fare. There are '+(FILMS.length-4)+' more sets to visit.'}),el('div',{class:'act'},link('All movies','#movies','alt'),link('Open the map','#map')));focus()}

/* ---------- hands ---------- */
const touch=new Map();let gap=0,moved=0;
const panCity=(dx,dy)=>{if(st.moving)return;const{pat,...s}=st.shot,[W,H]=st.span,o=W/H<.8&&pat||s.at,k=Math.max(small()&&s.pw||s.w,1)/W;st.aim({...s,at:[Math.max(-50,Math.min(50,o[0]-dx*k)),o[1],Math.max(-42,Math.min(46,o[2]-dy*k*1.35))]})};
const zoomCity=q=>{if(st.moving)return;const s=st.shot,c=v=>v&&Math.max(4,Math.min(90,v*q));if(s.w*q<5||s.w*q>80)return;st.aim({...s,w:c(s.w),h:c(s.h),pw:c(s.pw),ph:c(s.ph)})};
// a pin reached with the Tab key slides out from under the bar or the board
pins.addEventListener('focusin',e=>{if(!st||mode!='map'||!e.target.matches(':focus-visible'))return;const r=e.target.getBoundingClientRect(),top=$('#bar nav').getBoundingClientRect().bottom+8,low=(small()?panel.getBoundingClientRect().top:innerHeight)-8;if(r.top<top)panCity(0,(top-r.top)*1.4);else if(r.bottom>low)panCity(0,(low-r.bottom)*1.2)});
const mapHands=()=>mode=='map'||mode=='walk'||mode=='guess'&&st.set==CITY_SET;
canvas.addEventListener('pointerdown',e=>{touch.set(e.pointerId,[e.clientX,e.clientY]);if(view!='home'||e.pointerType=='mouse')canvas.setPointerCapture(e.pointerId);gap=0;moved=0});
canvas.addEventListener('pointermove',e=>{const p=touch.get(e.pointerId);if(!p||!st)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];touch.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
 if(touch.size==2){const[a,b]=[...touch.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap&&mapHands())zoomCity(gap/d);gap=d}
 if(mapHands())panCity(dx/touch.size,dy/touch.size);else if(mode!='ride'&&touch.size==1)st.turn(-dx*.0042,view=='home'?0:dy*.003,step?.6:.42)});
canvas.addEventListener('pointerup',e=>{if(mode=='map'&&moved<8&&touch.size==1&&st)tapPost(e.clientX,e.clientY)});
for(const n of['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(n,e=>{touch.delete(e.pointerId);gap=0});
canvas.addEventListener('wheel',e=>{if(!st||view=='home')return;e.preventDefault();if(mapHands())zoomCity(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0035))},{passive:false});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(mode=='set'&&film){if(e.key=='ArrowRight'&&step<=film.details.length)goto(step+1);else if(e.key=='ArrowLeft'&&step>0)goto(step-1);else if(e.key=='Escape')location.hash=step?film.id:'movies';else return;e.preventDefault()}
 else if(mode=='map'||mode=='walk'){const d={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(d)panCity(...d);else if(e.key=='+'||e.key=='=')zoomCity(.8);else if(e.key=='-')zoomCity(1.25);else if(e.key=='Escape')location.hash=picked?'map':'movies';else return;e.preventDefault()}
 else if(e.key=='Escape'&&view!='home')location.hash='movies'});
$('.skip').onclick=e=>{e.preventDefault();if(view=='home'){$('#wall').scrollIntoView();$('#wall').focus({preventScroll:true})}else focus()};

/* ---------- addresses: every screen has one, so Back always works ---------- */
let homeAt=0;
function route(){const h=decodeURIComponent(location.hash.slice(1)),[a,b]=h.split('--'),was=view;
 // only a scroll: the set above carries on arriving
 if(a=='wall'&&was=='home')return;const me=++turnNo;
 if(was=='home')homeAt=scrollY;
 view=by(a)?'set':['map','walk','guess','ride'].includes(a)?a:'home';
 document.body.dataset.view=view;for(const n of document.querySelectorAll('[data-nav]'))n.dataset.nav==({set:'home',walk:'map'}[view]||view)?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current');
 if(view=='home'){home(me);// back where you were: the poster you left by, or the top
  if(was&&was!='home'&&(document.activeElement==document.body||panel.contains(document.activeElement)))(was=='set'&&homeAt&&$(`#posters a[href="#${seen.at(-1)}"]`)||$('h1')).focus({preventScroll:true});if(a=='wall')$('#wall').scrollIntoView();else scrollTo(0,was?homeAt:0)}else{if(was=='home'&&mode=='home')mode='';scrollTo(0,0);if(view=='set')openSet(a,Math.max(0,Math.min(4,parseInt(b)||0)),me);else if(view=='map')openMap(b,me);else if(view=='walk')openWalk(me);else if(view=='guess')b=='movie'?closeup.open(me):guess(me);else ride(me)}}
addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{sound.hush(document.hidden);if(!st?.set)return;document.hidden?st.pause():st.play(tick)});
/* ---------- once the first set is up: fetch the map quietly, and keep what is here for a trip underground ---------- */
let settled=false;
function settle(){if(settled)return;settled=true;const later=self.requestIdleCallback||(f=>setTimeout(f,600));setTimeout(()=>later(()=>{if(!navigator.connection?.saveData)ground();keep()}),900)}
async function keep(){const local=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);if(!('serviceWorker'in navigator)||local&&!new URLSearchParams(location.search).has('worker'))return;
 try{await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});const r=await navigator.serviceWorker.ready;
  // the first visit starts before the worker does, so tell it what has been fetched already
  const send=()=>r.active.postMessage({keep:performance.getEntriesByType('resource').map(e=>e.name)});send();addEventListener('pagehide',send)}catch{}}
addEventListener('beforeinstallprompt',e=>e.preventDefault());
if(!st)addEventListener('load',settle);
window.APP={get st(){return st},get mode(){return mode},get step(){return step}};
route();
