// The slow-connection part of the visitor test: a set or the map data arrives late, or not at all, and the visitor moves on.
import http from 'http';
export default async function({b,ok,text,click,title,go,FILMS,U}){
 let late=null,lost=null;const held=[],free=()=>{late=null;held.splice(0).forEach(f=>f())};
 // stands between the visitor and the app, and can hold a file back or drop it
 const srv=http.createServer(async(q,r)=>{try{if(lost?.test(q.url))return q.socket.destroy();if(late?.test(q.url))await new Promise(f=>held.push(f));const a=await fetch(U.slice(0,-1)+q.url),d=Buffer.from(await a.arrayBuffer());r.writeHead(a.status,{'content-type':a.headers.get('content-type')||'','cache-control':'no-store'});r.end(d)}catch{r.destroy()}});
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const V=`http://127.0.0.1:${srv.address().port}/`,B=x=>V+'?'+x;
 const clear="!document.querySelector('#cover').classList.contains('on')&&!document.querySelector('#curtain').classList.contains('on')",photo="document.querySelector('#cover').classList.contains('on')&&!document.querySelector('#curtain').classList.contains('on')";
 const city=async t=>{await b.sleep(900);ok(t,await b.js(clear+"&&!!APP.st.set.keep"),await b.js("[document.querySelector('#cover').className,document.querySelector('#curtain').className,APP.mode].join('|')"))};
 await b.open(V,'window.APP');await b.js("localStorage.setItem('nyc-hello','1')");
 // leaving for the city while a set is still on its way
 await b.open(B('map')+'#map--joker','window.APP');await title('The step street',12000);await b.until(clear);
 late=/recent\.js/;await go('in-the-heights');await b.until(photo);await go('map--joker');await title('The step street');await city('back to the map');
 await go('in-the-heights--1');await b.until(photo);await go('walk');await title('My walk');await city('on to the walk');
 await go('in-the-heights');await b.until(photo);await go('ride');await title('Rom-com New York');await city('on to the ride');free();
 // the cab leaves before its stop has arrived
 late=/classics\.js/;await click('Get in');await b.sleep(300);await click('Skip');await b.until(photo+"&&!!document.querySelector('#panel .act a')");await click('Back in the cab');await b.until("/cab|Stop 2/.test(document.querySelector('#panel').textContent)");await b.sleep(700);ok('back in the cab',await b.js(clear));free();
 // an answer given while only the photograph is up
 await b.open(B('guess')+'#guess','window.APP');await b.until("document.querySelectorAll('#panel .opts button').length==3&&"+clear);await b.js("document.querySelector('#panel .opts button').click()");await b.until("!!document.querySelector('.flag')");
 late=/js\/sets\/(?!index)/;await b.js("document.querySelector('#panel .act .go').click()");await b.until("document.querySelectorAll('#panel .opts button').length==3");await b.sleep(900);await b.js("document.querySelector('#panel .opts button').click()");await b.until("!!document.querySelector('.flag')",9000);await city('answer shown on the map');free();
 // straight down to the wall while the first set is on its way
 await b.js("localStorage.clear();localStorage.setItem('nyc-hello','1')");late=/js\/sets\/(?!index)/;await b.open(B('wall'),'window.APP');await b.sleep(500);await go('wall');await b.sleep(200);free();await b.until(clear+"&&!!APP.st.set");ok('the first set still arrives',true);
 // no map data
 lost=/geo\.js/;await b.open(B('nomap')+'#guess','window.APP');await b.until("document.querySelectorAll('#panel .opts button').length==3&&"+clear);await b.js("document.querySelector('#panel .opts button').click()");await b.sleep(900);ok('the answer stays',/^(Yes,|It’s) /.test(await text('#panel h2')),await text('#panel h2'));
 await b.js("(()=>{const d=new Date;localStorage.setItem('nyc-guess',JSON.stringify({day:Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),marks:[true,true,false,true,true]}))})()");await b.open(B('nomap2')+'#guess','window.APP');await title('4 out of 5.');await b.sleep(900);ok('the score stays',await text('#panel h2')=='4 out of 5.');
 await b.open(B('nomap3')+'#walk','window.APP');await title('The map needs a connection');ok('says what is missing',true);
 await b.open(B('nomap4'),'window.APP');const find=q=>b.js("(()=>{const q=document.querySelector('#q');q.value="+JSON.stringify(q)+";q.dispatchEvent(new Event('input'))})()");await find('annie hall');await b.sleep(700);ok('search says why',/need a connection/.test(await text('#seen')),await text('#seen'));
 lost=null;await find('annie hal');await find('annie hall');await b.until("document.querySelectorAll('#hits li').length>0",6000).then(()=>ok('search recovers',true),()=>ok('search recovers',false));
 // two tabs
 await b.js("localStorage.clear();localStorage.setItem('nyc-hello','1')");await b.open(B('tabs')+'#joker','window.APP');await title('Joker');await b.sleep(400);await b.js("localStorage.setItem('nyc-looks','{\"big\":[1,2,3,4]}');localStorage.setItem('nyc-sets','[\"big\"]')");await go('joker--1');await title('The red suit');ok('two tabs add up',await b.js("(()=>{const l=JSON.parse(localStorage.getItem('nyc-looks'));return l.big.length==4&&l.joker+''=='1'})()"));
 // a post, then the pin before it
 await b.open(B('post')+'#map--big','window.APP');await b.until("!!document.querySelector('.pin.on')&&!APP.st.moving&&"+clear,12000);const big=await text('#panel h2');await go('map--p0');await b.until("!!document.querySelector('.flag')");await b.js("document.querySelector('.pin[aria-label^=\"Big,\"]').click()");await title(big);ok('the pin answers again',true);
 // a finished game without 3D
 await b.js("(()=>{const d=new Date;localStorage.setItem('nyc-guess',JSON.stringify({day:Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),marks:[true,true,true,true,true]}))})()");await b.open(B('photos')+'&photos#joker','window.APP');await b.open(V+'?photos#joker','window.APP');await title('Joker');await go('guess');await title('You know this town.');ok('the set is put away',await b.js("document.querySelector('#line').hidden&&APP.mode=='guess'"));
 b.errors.splice(0,b.errors.length,...b.errors.filter(e=>!/geo\.js|dynamically imported/.test(e)));srv.closeAllConnections();srv.close()}
