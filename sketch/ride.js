// Themed cab rides. Uses the map helpers that index.html puts on MAP.
{
const $=s=>document.querySelector(s),{V,paint,at,draw,el,kit,W,still}=MAP,by=id=>FILMS.find(f=>f.id==id);
const RIDE={title:'Rom-com New York',stops:[
 {id:'breakfast-at-tiffanys',bg:'#8fd3cb',fg:'#26272b',say:'Early morning. One coffee, one pastry, one address on Fifth.'},
 {id:'moonstruck',bg:'#26355c',fg:'#fff',say:'Downtown and over the bridge. The moon is enormous tonight.'},
 {id:'when-harry-met-sally',bg:'#ffc21a',fg:'#26272b',say:'Back over the river. Somebody’s hungry.'},
 {id:'youve-got-mail',bg:'#a9d08c',fg:'#26272b',say:'All the way uptown, to finally meet.'}]};
const stops=RIDE.stops.map(s=>by(s.id));
let run=0,skip=null,boil=0,miles=0,fare=0;
const wait=(ms,me)=>new Promise((ok,no)=>{const t=setTimeout(()=>me==run?ok():no('left'),still?0:ms);skip=()=>{clearTimeout(t);ok()}});

/* ---------- sound: made here, no recordings; silent until the viewer asks ---------- */
let ac=null,bus,rumble,tone,loud=false;
function sound(on){loud=on;$('#snd').textContent=on?'Sound on':'Sound off';$('#snd').setAttribute('aria-pressed',on);
 if(on&&!ac){try{ac=new(window.AudioContext||webkitAudioContext)()}catch{return}
  bus=ac.createGain();bus.connect(ac.destination);bus.gain.value=0;
  const n=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=n.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=(b+.02*(Math.random()*2-1))/1.02;d[i]=b*3.2}
  const s=ac.createBufferSource();s.buffer=n;s.loop=true;tone=ac.createBiquadFilter();tone.type='lowpass';tone.frequency.value=220;rumble=ac.createGain();rumble.gain.value=.12;s.connect(tone).connect(rumble).connect(bus);s.start()}
 if(ac){on&&ac.resume().catch(()=>{});bus.gain.setTargetAtTime(on?.8:0,ac.currentTime,.08)}}
const engine=on=>{if(!ac)return;const t=ac.currentTime;rumble.gain.setTargetAtTime(on?.38:.1,t,.4);tone.frequency.setTargetAtTime(on?420:200,t,.5)};
function note(f,len,vol,type='sine',when=0){if(!ac||!loud)return;const t=ac.currentTime+when,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(bus);o.start(t);o.stop(t+len)}
const tick=()=>note(1900,.03,.09,'square'),bell=()=>{note(1318,1.1,.16);note(1976,.8,.07);note(1318,1.3,.13,'sine',.22)},horn=()=>{note(392,.24,.05,'sawtooth');note(494,.24,.05,'sawtooth')};
$('#snd').onclick=()=>sound(!loud);

/* ---------- meter ---------- */
function meter(m,street){const f=3+.7*Math.floor(m*5);if(f!=fare){if(fare)tick();fare=f;$('#fare').textContent='$'+f.toFixed(2)}if($('#street').firstChild.data!=street)$('#street').firstChild.data=street}
const dotsUp=i=>{$('#legs').innerHTML=stops.map((_,j)=>`<i class="${j<i?'done':''}"></i>`).join('')};

/* ---------- driving ---------- */
function drive(i,me){return new Promise((ok,no)=>{
 const L=ROUTES[i],p=L.line,cum=[0];for(let j=1;j<p.length;j++)cum.push(cum[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));
 const total=cum.at(-1),T=Math.min(9500,3600+L.miles*950),base=miles,z1=W()>700?17:14,zm=Math.max(6,z1-L.miles*1.7),t0=performance.now(),z0=V().z,v0={...V()};
 const before=ROUTES.slice(0,i).map(r=>r.line);let j=0,face=1,done=false,honk=false,frame=0;
 const put=u=>{const s=total*u;while(j<p.length-2&&cum[j+1]<s)j++;while(j>0&&cum[j]>s)j--;const k=(s-cum[j])/((cum[j+1]-cum[j])||1),x=p[j][0]+(p[j+1][0]-p[j][0])*k,y=p[j][1]+(p[j+1][1]-p[j][1])*k;
  let a=j;while(a<p.length-1&&cum[a]<s+1.5)a++;if(Math.abs(p[a][0]-x)>.35)face=p[a][0]<x?-1:1;
  MAP.cab([x,y,face]);MAP.route([...before,[...p.slice(0,j+1),[x,y]]]);
  const m=L.miles*u,n=L.names.filter(q=>q[0]<=m).at(-1)[1];meter(base+m,n);return[x,y]};
 const end=()=>{if(done)return;done=true;cancelAnimationFrame(frame);const q=put(1);miles=base+L.miles;MAP.setV({x:q[0],y:q[1],z:z1});paint();ok()};
 skip=end;if(still)return end();
 const step=t=>{if(me!=run){done=true;return no('left')}if(done)return;const u=Math.min(1,(t-t0)/T),e=u<.5?2*u*u:1-2*(1-u)*(1-u),q=put(e);
  if(!honk&&u>.45){honk=true;if(i%2)horn()}
  const s=Math.min(1,u/.22),ss=s*s*(3-2*s),zt=z1+(zm-z1)*Math.sin(Math.PI*Math.min(1,Math.max(0,(u-.05)/.9))),z=Math.exp(Math.log(z0)+(Math.log(zt)-Math.log(z0))*ss);
  MAP.setV({x:v0.x+(q[0]-v0.x)*ss,y:v0.y+(q[1]-v0.y)*ss,z});paint();u<1?frame=requestAnimationFrame(step):end()};
 frame=requestAnimationFrame(step)})}

/* ---------- arriving ---------- */
function arrive(i,me){return new Promise((ok,no)=>{
 const S=RIDE.stops[i],f=stops[i],show=$('#show'),box=$('#big'),[x,y]=at(f.p0);
 show.style.setProperty('--x',x+'px');show.style.setProperty('--y',y+'px');show.style.setProperty('--bg',S.bg);show.style.setProperty('--fg',S.fg);
 clearInterval(boil);const v=[1,2,3].map(n=>draw(f.id,n*31,1));box.replaceChildren(...v);v[0].classList.add('show');
 const q=$('#quote');q.replaceChildren();q.setAttribute('aria-label','“'+f.q+'”');let n=0;
 for(const w of('“'+f.q+'”').split(' ')){const s=document.createElement('span');s.setAttribute('aria-hidden','true');for(const c of w+' '){const c1=document.createElement('i');c1.style.setProperty('--n',n++);c1.textContent=c;s.append(c1)}q.append(s)}
 $('#where').replaceChildren();const st=document.createElement('strong');st.textContent=`${f.t} (${f.y})`;$('#where').append(st,document.createElement('br'),`${f.by}. ${f.p}, ${f.a}`);
 for(const e of[$('#where'),$('#next')]){e.style.animation='none';e.offsetWidth;e.style.animation=''}
 $('#next').textContent=i<3?'Drive on':'Pay the fare';
 // the sketch draws itself, stroke by stroke
 const parts=v.map(s=>[...s.querySelectorAll('*')].filter(e=>e.parentNode==s||(e.parentNode.classList?.length&&e.parentNode!=s)).filter(e=>!e.classList.length));let shown=0,t1=0;
 if(!still)parts.flat().forEach(e=>e.style.opacity=0);
 const reveal=k=>{for(const a of parts)for(let j=Math.floor(shown*a.length);j<Math.floor(k*a.length);j++)a[j].style.opacity='';shown=k};
 const pen=t=>{if(me!=run||!box.contains(v[0]))return;t1||=t+350;const k=Math.max(0,Math.min(1,(t-t1)/1700));if(k>shown)reveal(k);if(k<1)requestAnimationFrame(pen)};if(!still)requestAnimationFrame(pen);
 let b=0;if(!still)boil=setInterval(()=>{v[b].classList.remove('show');b=(b+1)%3;v[b].classList.add('show')},200);
 show.hidden=false;show.className='';show.offsetWidth;show.className='in';bell();engine(false);dotsUp(i+1);$('#street').firstChild.data=f.p;
 document.body.classList.remove('driving');$('#next').focus({preventScroll:true});
 skip=null;$('#next').onclick=()=>{$('#next').onclick=null;f.stamp=true;MAP.cabOff(i==3);paint();const[a,c]=at(f.p0);show.style.setProperty('--x',a+'px');show.style.setProperty('--y',c-50+'px');show.className='out';
  setTimeout(()=>{if(me!=run)return no('left');show.hidden=true;clearInterval(boil);box.replaceChildren();ok()},still?0:700)}})}

/* ---------- the whole trip ---------- */
async function start(){
 const me=++run;miles=0;fare=0;MAP.stop();MAP.close();$('#ticket').hidden=$('#receipt').hidden=$('#found').hidden=true;document.body.classList.remove('reveal');$('#home').hidden=true;MAP.route([]);stops.forEach(f=>f.stamp=false);MAP.setTour(stops);
 document.body.classList.add('riding');for(const s of['#stage','header','#strip'])$(s).inert=true;dotsUp(0);$('#fare').textContent='$3.00';fare=3;
 const p=ROUTES[0].line[0];MAP.cab([...p,1]);
 try{for(let i=0;i<stops.length;i++){$('#say p').textContent=RIDE.stops[i].say;document.body.classList.add('driving');engine(true);await drive(i,me);await wait(260,me);await arrive(i,me)}}catch(e){if(e!='left')throw e;return}
 finish()}
function free(){document.body.classList.remove('riding','driving');for(const s of['#stage','header','#strip'])$(s).inert=false;clearInterval(boil);$('#show').hidden=true;engine(false);MAP.cabOff(true);skip=null}
function finish(){free();$('#total').textContent='$'+fare.toFixed(2);$('#sum').textContent=`4 movies, ${Math.round(miles)} miles, 1 happy ending`;$('#receipt').hidden=false;$('#receipt').scrollTop=0;
 const a=ROUTES.flatMap(r=>r.line),x=a.map(p=>p[0]),y=a.map(p=>p[1]);MAP.fit(Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y));$('#again').focus({preventScroll:true})}
function leave(){run++;free();MAP.setTour(null);MAP.route([]);$('#receipt').hidden=true;$('#ticket').hidden=false;MAP.home()}
$('#start').onclick=$('#again').onclick=start;$('#explore').onclick=$('#quit').onclick=leave;$('#ahead').onclick=()=>skip?.();
addEventListener('keydown',e=>{if(document.body.classList.contains('riding')){if(e.key=='Escape')leave();else if(e.key=='ArrowRight'){skip?skip():$('#next').click()}}});
for(const f of stops){$('.thumbs').append(f.art.cloneNode(true));const l=document.createElement('li'),b=document.createElement('button'),d=document.createElement('span'),s=document.createElement('strong');s.textContent=f.t;d.append(s,f.p+', '+f.y);b.append(f.art.cloneNode(true),d);b.onclick=()=>MAP.go(f);l.append(b);$('#receipt ol').append(l)}
}
