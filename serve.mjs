import http from 'http';import fs from 'fs';import path from 'path';
const root=import.meta.dirname,T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,u.endsWith('/')?u+'index.html':u);
 if(!f.startsWith(root+path.sep)||/\/\./.test(u)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});fs.createReadStream(f).pipe(r)}).listen(process.env.PORT||4220,'127.0.0.1');
