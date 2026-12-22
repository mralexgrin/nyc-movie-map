// Photographs the sets for posters, covers and the no-3D fallback: node tools/photos.mjs [ids...]
import fs from 'fs';import{chrome}from'./chrome.mjs';
const b=await chrome({w:1700,h:1100}),U=(process.env.URL||'http://127.0.0.1:4220')+'/tools/shoot.html';await b.open(U,'window.ready');const ids=process.argv.slice(2).length?process.argv.slice(2):await b.js('ids()');fs.mkdirSync('img',{recursive:true});
const save=(f,d)=>fs.writeFileSync('img/'+f+'.webp',Buffer.from(d.split(',')[1],'base64'));
for(const id of ids){save(id,await b.js(`shoot('${id}',0,560,840,.8).img`));save(id+'-wide',await b.js(`shoot('${id}',0,1440,900,.8).img`));for(const i of[1,2,3])save(id+'-'+i,await b.js(`shoot('${id}',${i},800,600,.78).img`))}
console.log(ids.length,'sets',b.errors.join('\n')||'no errors');await b.close();
