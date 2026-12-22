// node serve.mjs   PORT=4220 by default. PAGES=1 acts like the live site: under /nyc-movie-map/, compressed, kept by the browser for ten minutes.
import http from 'http';import fs from 'fs';import path from 'path';import zlib from 'zlib';
const root=import.meta.dirname,pages=!!process.env.PAGES,base=pages?'/nyc-movie-map':'',T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
http.createServer((q,r)=>{let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch{r.writeHead(400);return r.end()}
 if(base){if(u==base){r.writeHead(301,{location:base+'/'});return r.end()}if(!u.startsWith(base+'/')){r.writeHead(404);return r.end()}u=u.slice(base.length)}
 const f=path.join(root,u.endsWith('/')?u+'index.html':u);
 if(!f.startsWith(root+path.sep)||/\/\./.test(u)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 const s=fs.statSync(f),x=path.extname(f),tag=`"${s.size.toString(36)}-${Math.round(s.mtimeMs).toString(36)}"`,h={'content-type':T[x]||'application/octet-stream','cache-control':pages?'max-age=600':'no-store',etag:tag};
 if(q.headers['if-none-match']==tag){r.writeHead(304,h);return r.end()}
 if(pages&&/html|css|js|svg|manifest/.test(x)&&/gzip/.test(q.headers['accept-encoding']||'')){r.writeHead(200,{...h,'content-encoding':'gzip',vary:'accept-encoding'});return fs.createReadStream(f).pipe(zlib.createGzip()).pipe(r)}
 r.writeHead(200,h);fs.createReadStream(f).pipe(r)}).listen(process.env.PORT||4220,'127.0.0.1');
