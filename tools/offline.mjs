// Lists every file of the app in sw.js, each with a mark that changes when the file does: node tools/offline.mjs
// New files are found by themselves. Run it after any change, last thing before a commit. With --check it only says whether sw.js is up to date.
import fs from 'fs';import path from 'path';import{createHash}from'crypto';
const root=path.join(import.meta.dirname,'..'),all=d=>fs.readdirSync(path.join(root,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?all(d+'/'+e.name):[d+'/'+e.name]);
const files=['index.html','app.webmanifest',...['css','js','vendor','img'].flatMap(all)].filter(f=>/\.(html|webmanifest|css|js|webp|png|svg|woff2)$/.test(f)).sort();
const line='const FILES='+JSON.stringify(Object.fromEntries(files.map(f=>[f,createHash('sha1').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8)])))+';';
const sw=path.join(root,'sw.js'),was=fs.readFileSync(sw,'utf8'),now=was.replace(/^const FILES=.*;$/m,()=>line);
if(process.argv.includes('--check')){console.log(was==now?'sw.js is up to date':'sw.js is out of date: run node tools/offline.mjs');process.exit(was==now?0:1)}
fs.writeFileSync(sw,now);console.log(files.length,'files listed in sw.js');
