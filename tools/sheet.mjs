// Contact sheet of every shot: node tools/sheet.mjs [ids...] -> .autonomy/sheet-<id>.jpg
import fs from 'fs';import{chrome}from'./chrome.mjs';
const b=await chrome({w:1700,h:1000}),U=(process.env.URL||'http://127.0.0.1:4220')+'/tools/shoot.html';await b.open(U,'window.ready');
const ids=process.argv.slice(2).length?process.argv.slice(2):await b.js('ids()');
for(const id of ids){const t=await b.js(`(async()=>{const o=[];let L=[];const r=shoot('${id}',0,1000,560);o.push([r.img,0,0,1000,560]);const p=shoot('${id}',0,420,747);o.push([p.img,1000,0,420,747]);for(let i=1;i<r.shots;i++)o.push([shoot('${id}',i,330,250).img,(i-1)*333,563,330,250]);
 const c=document.createElement('canvas');c.width=1420;c.height=815;const g=c.getContext('2d');for(const[s,x,y,w,h]of o){const m=new Image;m.src=s;await m.decode();g.drawImage(m,x,y,w,h)}return{img:c.toDataURL('image/jpeg',.88),calls:r.calls,tri:r.tri}})()`);
 fs.writeFileSync(`.autonomy/sheet-${id}.jpg`,Buffer.from(t.img.split(',')[1],'base64'));console.log(id,'calls',t.calls,'triangles',t.tri)}
console.log(b.errors.join('\n')||'no errors');await b.close();
