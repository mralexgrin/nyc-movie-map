// Drives a private headless Chrome over its debugging port. Used for poster shots and tests.
import {spawn} from 'child_process';import fs from 'fs';import os from 'os';import path from 'path';
export async function chrome({w=1280,h=800,scale=1,mobile=false}={}){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'nyc-'));const p=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--mute-audio','--remote-debugging-port=0','--user-data-dir='+dir,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--hide-scrollbars','--no-first-run','about:blank'],{stdio:'ignore'});
 // never leave a browser behind, even when a test crashes
 process.on('exit',()=>p.kill());for(const s of['SIGINT','SIGTERM'])process.on(s,()=>process.exit(1));
 const f=path.join(dir,'DevToolsActivePort');for(let i=0;i<100&&!fs.existsSync(f);i++)await new Promise(r=>setTimeout(r,100));await new Promise(r=>setTimeout(r,200));
 const port=fs.readFileSync(f,'utf8').split('\n')[0],t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type=='page'),ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let n=0;const wait=new Map(),errors=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){wait.get(m.id)?.(m);wait.delete(m.id)}else if(m.method=='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);else if(m.method=='Runtime.consoleAPICalled'&&m.params.type=='error')errors.push(m.params.args.map(a=>a.value||a.description).join(' '))};
 const send=(method,params={})=>new Promise(r=>{wait.set(++n,r);ws.send(JSON.stringify({id:n,method,params}))});
 await send('Runtime.enable');await send('Page.enable');
 const b={send,errors,size:(w,h,o={})=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:o.scale||1,mobile:!!o.mobile}),
  async js(x){const r=await send('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(r.result.exceptionDetails.exception?.description||r.result.exceptionDetails.text);return r.result?.result?.value},
  async open(u,ready){await send('Page.navigate',{url:u});await b.until(ready||'document.readyState=="complete"')},
  async until(x,ms=15000){const t=Date.now();while(Date.now()-t<ms){try{if(await b.js(x))return}catch{}await new Promise(r=>setTimeout(r,60))}throw Error('timed out: '+x+' '+errors.join('\n'))},
  async snap(file,o={}){const r=await send('Page.captureScreenshot',{format:'jpeg',quality:86,...o});fs.writeFileSync(file,Buffer.from(r.result.data,'base64'))},
  sleep:ms=>new Promise(r=>setTimeout(r,ms)),
  async close(){try{await send('Browser.close')}catch{}p.kill();setTimeout(()=>fs.rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:200}),300)}};
 await b.size(w,h,{scale,mobile});return b}
