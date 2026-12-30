import {build} from 'esbuild';
import {mkdir, cp, copyFile, readFile, stat} from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import {createServer} from 'node:http';
import {resolve, relative, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const out=resolve(root,'out/gallery');
await mkdir(out,{recursive:true});
await build({entryPoints:[resolve(root,'gallery/entry.tsx')],bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,jsx:'automatic',outfile:resolve(out,'app.js'),loader:{'.woff2':'file','.woff':'file'},assetNames:'assets/[name]-[hash]',define:{'process.env.NODE_ENV':'"production"'}});
await cp(resolve(root,'public'),out,{recursive:true,force:true});
await cp(resolve(root,'gallery/posters'),resolve(out,'posters'),{recursive:true,force:true});
await copyFile(resolve(root,'gallery/index.html'),resolve(out,'index.html'));
await copyFile(resolve(root,'docs/media/cutweft-mark.svg'),resolve(out,'cutweft-mark.svg'));
const rows=JSON.parse(await readFile(resolve(root,'presets/shots.json'),'utf8'));
for(const row of rows) await stat(resolve(out,'posters',row.id+'.jpg'));
console.log('Built static gallery for '+rows.length+' shots in out/gallery');
if(process.argv.includes('--serve')){
 const port=Number(process.env.GALLERY_PORT??4173);
 const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.mp4':'video/mp4'};
 createServer(async(req,res)=>{
   try{
    const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
    const f=resolve(out,'.'+(pathname==='/'?'/index.html':pathname));
    const rel=relative(out,f);
    if(rel==='..'||rel.startsWith('..'+sep)||resolve(out,rel)!==f) {res.writeHead(403).end();return;}
    const info=await stat(f);if(!info.isFile()){res.writeHead(404).end();return;}
    res.writeHead(200,{'Content-Type':types[extname(f)]??'application/octet-stream','Content-Length':info.size,'X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD')res.end();else createReadStream(f).pipe(res);
   }catch{res.writeHead(404).end('Not found');}
 }).listen(port,'127.0.0.1',()=>console.log('Cutweft gallery: http://127.0.0.1:'+port));
}
