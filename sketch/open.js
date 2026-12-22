// The opening: one scene fills the screen, you guess where it is, and the map is the answer.
{
const $=s=>document.querySelector(s),{draw,still,xy}=MAP;
const HOOD={'Midtown':[-73.984,40.7549],'Midtown East':[-73.9722,40.7577],'Fifth Avenue':[-73.9738,40.763],'East Village':[-73.9865,40.7285],'Tribeca':[-74.0085,40.7175],'Lower East Side':[-73.986,40.718],'Financial District':[-74.0105,40.7067],'Upper West Side':[-73.976,40.79],'Harlem':[-73.9455,40.8125],'Washington Heights':[-73.937,40.843],'Chinatown':[-73.997,40.7155],
 'Coney Island':[-73.98,40.5755],'Bensonhurst':[-73.996,40.61],'Bed-Stuy':[-73.94,40.687],'Brooklyn Heights':[-73.995,40.696],'Williamsburg':[-73.957,40.714],'Park Slope':[-73.98,40.671],'Astoria':[-73.918,40.766],'Elmhurst, Queens':[-73.879,40.737],'Flushing, Queens':[-73.838,40.75],'Highbridge, the Bronx':[-73.926,40.837],'Belmont, the Bronx':[-73.888,40.8553],'Staten Island':[-74.12,40.6],'New York Harbor':[-74.036,40.682]};
// film: [answer, two wrong turns, middle of the drawing, background, text]
const T='#26272b',ASK={
 'ghostbusters':['Tribeca','Harlem','Williamsburg',160,'#1c2747','#fff'],
 'joker':['Highbridge, the Bronx','East Village','Park Slope',160,'#8f2a22','#fff'],
 'big':['Fifth Avenue','Coney Island','Brooklyn Heights',164,'#ffc21a',T],
 'when-harry-met-sally':['Lower East Side','Upper West Side','Astoria',160,'#ffc21a',T],
 'moonstruck':['Brooklyn Heights','Belmont, the Bronx','Harlem',206,'#26355c','#fff'],
 'youve-got-mail':['Upper West Side','Park Slope','Flushing, Queens',188,'#a9d08c',T],
 'breakfast-at-tiffanys':['Fifth Avenue','Financial District','Brooklyn Heights',164,'#8fd3cb',T],
 'king-kong':['Midtown','Financial District','Coney Island',160,'#cfe0ee',T],
 'do-the-right-thing':['Bed-Stuy','Harlem','Staten Island',214,'#ffd36b',T],
 'the-warriors':['Coney Island','Highbridge, the Bronx','Chinatown',150,'#26355c','#fff'],
 'taxi-driver':['East Village','Washington Heights','Bensonhurst',160,'#26272b','#fff'],
 'men-in-black':['Flushing, Queens','Financial District','Coney Island',130,'#26272b','#fff'],
 'coming-to-america':['Elmhurst, Queens','Harlem','Bensonhurst',160,'#cfe0ee',T],
 'the-godfather':['Staten Island','Belmont, the Bronx','Bensonhurst',160,'#26272b','#fff'],
 'saturday-night-fever':['Bensonhurst','Astoria','East Village',190,'#8fd3cb',T],
 'home-alone-2':['Fifth Avenue','Park Slope','Financial District',130,'#26355c','#fff'],
 'in-the-heights':['Washington Heights','Williamsburg','Elmhurst, Queens',190,'#8fd3cb',T],
 'royal-tenenbaums':['Harlem','Brooklyn Heights','Astoria',164,'#f3b7c0',T],
 'midnight-cowboy':['Midtown','Bed-Stuy','Belmont, the Bronx',160,'#ffc21a',T],
 'seven-year-itch':['Midtown East','Bed-Stuy','Coney Island',160,'#8fd3cb',T],
 'working-girl':['New York Harbor','Coney Island','Highbridge, the Bronx',150,'#cfe0ee',T],
 'wall-street':['Financial District','Midtown','Astoria',130,'#a9d08c',T],
 'french-connection':['Bensonhurst','Elmhurst, Queens','Washington Heights',160,'#26355c','#fff'],
 'a-bronx-tale':['Belmont, the Bronx','Bensonhurst','Tribeca',100,'#8f2a22','#fff']};
window.ASKS=ASK;const by=id=>FILMS.find(f=>f.id==id),order=Object.keys(ASK);
// found scenes stay on this device; the game still works if storage is blocked
let found=[];try{found=JSON.parse(localStorage.getItem('nyc-found')||'[]').filter(by)}catch{}
const keep=id=>{if(!found.includes(id))found.push(id);try{localStorage.setItem('nyc-found',JSON.stringify(found))}catch{}};
const cold=$('#cold'),scene=$('#scene');let f=null,boil=0,turn=0;
const lock=on=>{for(const s of['#home','#stage','header','#strip','#ticket','.zoom','#found','#card'])$(s).inert=on};

// fill the space whatever its shape: crop round the middle of the drawing
function crop(){if(!f||cold.hidden)return;const w=scene.clientWidth,h=scene.clientHeight;if(!w||!h)return;const a=w/h,vw=Math.min(320,180*a),vh=vw/a,x=Math.max(0,Math.min(320-vw,ASK[f.id][3]-vw/2)),y=(180-vh)*.4;for(const s of scene.children)s.setAttribute('viewBox',`${x} ${y} ${vw} ${vh}`)}
new ResizeObserver(crop).observe(scene);

let mode='guess';
function ask(id,m='guess'){
 const me=++turn;mode=m;f=by(id);const[yes,a,b,,bg,fg]=ASK[id];
 cold.style.setProperty('--bg',bg);cold.style.setProperty('--fg',fg);
 clearInterval(boil);const v=[1,2,3].map(n=>draw(id,n*31,1));v[0].classList.add('show');scene.replaceChildren(...v);let i=0;if(!still)boil=setInterval(()=>{v[i].classList.remove('show');i=(i+1)%3;v[i].classList.add('show')},200);
 const q=$('#line');q.replaceChildren();q.setAttribute('aria-label','“'+f.q+'”');let n=0;
 for(const w of('“'+f.q+'”').split(' ')){const s=document.createElement('span');s.setAttribute('aria-hidden','true');for(const c of w+' '){const e=document.createElement('i');e.style.setProperty('--n',n++);e.textContent=c;s.append(e)}q.append(s)}
 q.classList.toggle('long',f.q.length>46);
 const guess=m=='guess',o=$('#opts'),make=(t,go,c='btn')=>{const e=document.createElement('button');e.className=c;e.textContent=t;e.onclick=()=>go(e);return e};
 $('#ask').textContent=guess?'Where in New York is this?':`${f.t} (${f.y}), with ${f.c.slice(0,2).join(' and ')}`;
 o.className=guess?'':'one';
 o.replaceChildren(...guess?[yes,a,b].map(t=>[Math.random(),t]).sort((x,y)=>x[0]-y[0]).map(([,t])=>make(t,e=>answer(t,e,me))):[make('Show me where',e=>{e.disabled=true;reveal(true,null)},'btn hail')]);
 cold.hidden=false;lock(true);crop()}

function answer(t,btn,me){
 const yes=ASK[f.id][0],ok=t==yes;
 for(const b of $('#opts').children){b.disabled=true;if(b.textContent==yes)b.classList.add('yes')}if(!ok)btn.classList.add('no');
 $('#ask').textContent=ok?'You got it.':'Not quite.';
 setTimeout(()=>me==turn&&reveal(ok,ok?null:t),ok?750:1100)}

function reveal(ok,guess){
 keep(f.id);const me=turn,g=guess&&xy(HOOD[guess]),p=f.p0,name=ASK[f.id][0];
 $('#found h2').textContent=mode=='watch'?name:(ok?'Yes, ':'It’s ')+name;
 $('#who').textContent=`${f.t} (${f.y})`;$('#spot').textContent=`${f.k}: ${f.p}, ${f.a}`;$('#fact').textContent=f.n;
 $('#off').hidden=ok;if(g){const m=Math.hypot(g[0]-p[0],g[1]-p[1])/33.3;$('#off').textContent=`You were ${m<10?m.toFixed(1):Math.round(m)} miles off.`}
 $('#tally').textContent=found.length<FILMS.length?`${found.length} of ${FILMS.length} scenes seen`:`All ${FILMS.length} scenes seen`;
 $('#more').textContent=mode=='watch'?'Pick another movie':'Another scene';$('#other').textContent=mode=='watch'?'Guess where':'All movies';
 $('#home').hidden=$('#ticket').hidden=true;$('#found').hidden=false;document.body.classList.add('reveal');
 MAP.reveal(f,[f,...found.map(by).filter(x=>x!=f)],g&&{t:guess,p:g});
 const[x,y]=MAP.at(p);cold.style.setProperty('--x',x+'px');cold.style.setProperty('--y',y+'px');cold.className='out';
 setTimeout(()=>{if(me!=turn)return;hide();$('#found h2').focus({preventScroll:true});MAP.approach(p,g)},still?0:900)}

function hide(){cold.hidden=true;cold.className='';clearInterval(boil);scene.replaceChildren();lock(false)}
function next(){const l=order.filter(id=>!found.includes(id)),r=order.filter(id=>id!=f?.id);return l[0]||r[Math.random()*r.length|0]}
// open the scene out of a point on screen
function show(id,m,x,y){cold.style.setProperty('--x',x+'px');cold.style.setProperty('--y',y+'px');ask(id,m);cold.className='in';$('#opts button').focus({preventScroll:true})}
function again(){const h=$('#home').hidden&&f;show(next(),'guess',...h?MAP.at(f.p0):[innerWidth/2,innerHeight/2])}
function clear(){turn++;hide();$('#found').hidden=true;$('#card').hidden=true;$('#ticket').hidden=false;document.body.classList.remove('reveal');MAP.close();MAP.setTour(null);MAP.route([])}
function toMap(){clear();$('#home').hidden=true;MAP.home()}

/* ---------- the front page ---------- */
const home=$('#home'),wall=$('#wall');let top=0;
home.addEventListener('scroll',()=>top=home.scrollTop,{passive:true});
function toHome(){const id=f?.id,y=top;clear();home.hidden=false;lock(true);home.inert=false;home.scrollTop=y;wall.querySelector(`[data-id="${id}"]`)?.focus({preventScroll:true})}
const tiles=order.map((id,i)=>{const m=by(id),[,,,mid,bg,fg]=ASK[id],b=document.createElement('button'),art=m.art.cloneNode(true),cap=document.createElement('span'),t=document.createElement('strong'),s=document.createElement('small');
 b.className='tile'+(i%3==1?' flip':'');b.dataset.id=id;b.style.setProperty('--bg',bg);b.style.setProperty('--fg',fg);b.setAttribute('aria-label',`${m.t}, ${m.y}. ${m.p}`);
 t.textContent=m.t;t.style.setProperty('--size',Math.max(...m.t.split(' ').map(w=>w.length))>9||m.t.length>17?.9:m.t.length<8?1.35:1);cap.append(t,s);b.append(art,cap);
 b.onclick=()=>{const r=b.getBoundingClientRect();show(id,'watch',r.left+r.width/2,r.top+r.height/2)};
 wall.append(b);return{m,mid,art,s}});
function view(v){wall.className=v;for(const b of document.querySelectorAll('.view button'))b.setAttribute('aria-pressed',b.dataset.v==v);
 for(const{m,mid,art,s}of tiles){art.setAttribute('viewBox',v=='posters'?`${Math.max(0,Math.min(140,mid-90))} 0 180 180`:'0 0 320 180');s.textContent=v=='posters'?m.c[0]+', '+m.y:m.p+', '+m.y}}
view('posters');for(const b of document.querySelectorAll('.view button'))b.onclick=()=>view(b.dataset.v);

$('#skip').onclick=$('#films').onclick=toHome;$('#look').onclick=$('#roam').onclick=toMap;$('#guess').onclick=again;$('#ride').onclick=()=>{lock(false);$('#start').click()};
$('#more').onclick=()=>mode=='watch'?toHome():again();$('#other').onclick=()=>mode=='watch'?again():toHome();
addEventListener('keydown',e=>{if(e.key=='Escape'&&(!cold.hidden||!$('#found').hidden))toHome()});
addEventListener('hashchange',()=>{if(by(location.hash.slice(1))){turn++;hide();home.hidden=true}});
if(MAP.linked)home.hidden=true;else{home.hidden=false;lock(true);home.inert=false}
}
