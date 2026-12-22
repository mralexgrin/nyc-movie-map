// The offline part of the visitor test. Works on a copy of the app at an address like the live one, and pulls the plug by stopping its server.
import fs from 'fs';import os from 'os';import path from 'path';import net from 'net';import{spawn,execFileSync}from'child_process';
const root=path.join(import.meta.dirname,'..'),BOX='nyc-set-1';
export default async function({b,ok,text,title,go,fits,FILMS}){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'nyc-site-')),tool=(d,...a)=>{try{return execFileSync('node',[path.join(d,'tools/offline.mjs'),...a],{encoding:'utf8'})}catch(e){return'STALE '+e.stdout}};
 ok('sw.js lists the files as they are',!tool(root,'--check').startsWith('STALE'),'run node tools/offline.mjs');
 const{IDS}=await import('../js/sets/index.js');ok('every film has a set file',FILMS.every(f=>IDS.includes(f.id)),FILMS.filter(f=>!IDS.includes(f.id)).map(f=>f.id)+'');
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');ok('files loaded early exist',[...html.matchAll(/modulepreload" href="([^"]+)/g)].every(m=>fs.existsSync(path.join(root,m[1]))));
 for(const f of['index.html','app.webmanifest','sw.js','serve.mjs','css','js','vendor','img','tools'])fs.cpSync(path.join(root,f),path.join(dir,f),{recursive:true});
 const port=await new Promise(r=>{const s=net.createServer().listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>r(p))})}),U=`http://127.0.0.1:${port}/nyc-movie-map/`;let srv=null;
 const plug=async()=>{srv=spawn('node',[path.join(dir,'serve.mjs')],{env:{...process.env,PORT:port,PAGES:'1'},stdio:'ignore'});for(let i=0;i<60;i++){try{await fetch(U);return}catch{await b.sleep(50)}}},pull=async()=>{const gone=new Promise(r=>srv.on('exit',r));srv.kill();await gone};
 process.on('exit',()=>{srv?.kill();fs.rmSync(dir,{recursive:true,force:true})});
 const fresh=async u=>{await b.open('about:blank','location.href=="about:blank"');await b.open(U+u,'window.APP')},live=()=>b.until("!!APP.st.set&&!document.querySelector('#cover').classList.contains('on')&&!document.querySelector('#curtain').classList.contains('on')"),keys=()=>b.js(`caches.open('${BOX}').then(c=>c.keys()).then(k=>k.map(r=>r.url))`),holds=(s,ms=12000)=>b.until(`caches.open('${BOX}').then(c=>c.keys()).then(k=>k.some(r=>r.url.includes(${JSON.stringify(s)})))`,ms);
 await plug();
 // on this computer the worker stays away unless asked
 await fresh('');await live();await b.sleep(2200);ok('no worker on localhost unless asked',await b.js("navigator.serviceWorker.getRegistrations().then(r=>r.length==0)"));
 const m=await b.js(`fetch('app.webmanifest').then(r=>r.json()).then(async m=>({ok:m.display=='standalone'&&m.start_url=='./',icons:await Promise.all([...m.icons,{src:document.querySelector('[rel=apple-touch-icon]').getAttribute('href'),sizes:'180x180'}].map(async i=>{const g=new Image;g.src=i.src;await g.decode();return g.naturalWidth+'x'+g.naturalHeight==i.sizes})),mask:m.icons.some(i=>i.purpose=='maskable')}))`);ok('manifest and icons',m.ok&&m.mask&&m.icons.every(Boolean),JSON.stringify(m));
 // a first visit, straight onto a set
 await b.js("caches.open('another-app').then(c=>c.put('x',new Response('x')))");await fresh('?worker#joker');await title('Joker');await live();await holds('js/sets/pilot.js');await holds('img/joker');await holds('js/geo.js');await holds('fonts.gstatic.com');
 {const e=(await b.send('Page.getInstallabilityErrors')).result?.installabilityErrors||[];ok('can be installed',!e.filter(x=>x.errorId!='in-incognito').length,JSON.stringify(e))}
 ok('sets not visited are not fetched',!(await keys()).some(k=>/sets\/(eighties|nineties|classics)/.test(k)));
 await pull();
 await fresh('?worker#joker');await title('Joker');await live();ok('a visited set works offline',await b.js("APP.mode=='set'&&APP.st.calls.triangles>1000"));await fits('offline set');await go('joker--1');await title('The red suit');
 await go('map');await title('Every set, where it belongs',9000);ok('the map works offline',await b.js("document.querySelectorAll('.pin').length")>=24);
 await go('big');await title('This set needs a connection',9000);await fits('offline message');ok('and offers one that works',await b.js("[...document.querySelectorAll('#panel a')].some(a=>a.hash=='#joker')"));ok('nothing in the way',await b.js("!document.querySelector('#curtain').classList.contains('on')&&document.querySelector('#line').hidden"));
 await b.js("[...document.querySelectorAll('#panel a')].find(a=>a.hash=='#joker').click()");await title('Joker');await live();
 await fresh('?worker');await b.until("document.querySelectorAll('#posters li').length>0");await b.until("document.querySelectorAll('#doors a').length>0");ok('front page opens offline',/offline|Today|left off|couldn/.test(await text('#lead')),await text('#lead'));
 // a new version goes out
 fs.appendFileSync(path.join(dir,'js/app.js'),'\nwindow.NEWER=1;\n');fs.copyFileSync(path.join(dir,'img/big.webp'),path.join(dir,'img/joker.webp'));fs.copyFileSync(path.join(dir,'img/big-wide.webp'),path.join(dir,'img/joker-wide.webp'));const before=await keys();tool(dir);await plug();
 await fresh('?worker#joker');ok('the new version shows on the first load',await b.js('window.NEWER==1'));await title('Joker');await live();
 const mark=f=>JSON.parse(fs.readFileSync(path.join(dir,'sw.js'),'utf8').match(/^const FILES=(.*);$/m)[1])[f];await holds('js/app.js?v='+mark('js/app.js'));await b.until("navigator.serviceWorker.getRegistration().then(r=>!r.installing&&!r.waiting&&r.active?.state=='activated')");
 const now=await keys(),app=now.filter(k=>/js\/app\.js/.test(k));ok('old copies are cleared',app.length==1&&before.length>5&&now.filter(k=>k.startsWith(U)).every(k=>{const[p,v]=k.slice(U.length).split('?v=');return mark(p)==v}),app+'');
 const pic=await b.js("fetch(innerWidth/innerHeight<.8?'img/joker.webp':'img/joker-wide.webp').then(r=>r.arrayBuffer()).then(a=>a.byteLength)");ok('pictures are brought up to date',pic==fs.statSync(path.join(dir,(await b.js('innerWidth/innerHeight<.8'))?'img/joker.webp':'img/joker-wide.webp')).size,pic);
 ok('other apps at this address are left alone',await b.js("caches.keys().then(k=>k.includes('another-app'))"));
 await pull();await fresh('?worker#joker');await title('Joker');await live();ok('the new version works offline too',await b.js('window.NEWER==1'));
 // offline, the browser itself notes each file it could not reach; only real errors count
 b.errors.splice(0,b.errors.length,...b.errors.filter(e=>!/Failed to fetch|dynamically imported/.test(e)))}
