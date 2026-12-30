import {build} from 'esbuild';
import {mkdir, cp, copyFile, readFile, stat, writeFile, readdir} from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {resolve, relative, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readPreviewRecords,maxGalleryBytes} from './preview-model.mjs';
import {previewFingerprints} from './preview-fingerprints.mjs';
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const out=resolve(root,'out/gallery');
await mkdir(out,{recursive:true});
await build({entryPoints:[resolve(root,'gallery/entry.tsx')],bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,jsx:'automatic',outfile:resolve(out,'app.js'),loader:{'.woff2':'file','.woff':'file'},assetNames:'assets/[name]-[hash]',define:{'process.env.NODE_ENV':'"production"'}});
await cp(resolve(root,'public'),out,{recursive:true,force:true});
await cp(resolve(root,'gallery/posters'),resolve(out,'posters'),{recursive:true,force:true});
let html=await readFile(resolve(root,'gallery/index.html'),'utf8');
for(const asset of ['app.js','app.css']){const hash=createHash('sha256').update(await readFile(resolve(out,asset))).digest('hex').slice(0,12);html=html.replace('./'+asset+'"','./'+asset+'?v='+hash+'"');}
await writeFile(resolve(out,'index.html'),html);
await copyFile(resolve(root,'docs/media/cutweft-mark.svg'),resolve(out,'cutweft-mark.svg'));
const rows=JSON.parse(await readFile(resolve(root,'presets/shots.json'),'utf8'));
for(const row of rows) await stat(resolve(out,'posters',row.id+'.jpg'));
const mediaDir=resolve(root,'out/gallery-previews');
const fingerprints=await previewFingerprints(root,rows);
const records=await readPreviewRecords(rows,mediaDir,process.argv.includes('--require-previews'),fingerprints);
await mkdir(resolve(out,'media'),{recursive:true});
for(const id of Object.keys(records)) await copyFile(resolve(mediaDir,id+'.mp4'),resolve(out,'media',id+'.mp4'));
await writeFile(resolve(out,'preview-manifest.json'),JSON.stringify(records)+'\n');
await writeFile(resolve(out,'.nojekyll'),'');
const sizeOf=async dir=>{let size=0;for(const ent of await readdir(dir,{withFileTypes:true})){const p=resolve(dir,ent.name);size+=ent.isDirectory()?await sizeOf(p):(await stat(p)).size;}return size;};
const bytes=await sizeOf(out);
if(bytes>maxGalleryBytes) throw new Error('Gallery site exceeds 800 MiB safety budget');
console.log('Built static gallery for '+rows.length+' shots; '+Object.keys(records).length+' MP4 previews, '+Math.round(bytes/1024/1024)+' MiB in out/gallery');
if(process.argv.includes('--serve')){
 const port=Number(process.env.GALLERY_PORT??4173);
 const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.mp4':'video/mp4','.json':'application/json; charset=utf-8'};
 createServer(async(req,res)=>{
   try{
    const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
    const f=resolve(out,'.'+(pathname==='/'?'/index.html':pathname));
    const rel=relative(out,f);
    if(rel==='..'||rel.startsWith('..'+sep)||resolve(out,rel)!==f) {res.writeHead(403).end();return;}
    const info=await stat(f);if(!info.isFile()){res.writeHead(404).end();return;}
    const headers={'Content-Type':types[extname(f)]??'application/octet-stream','Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'};
    const range=req.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
    if(range && (range[1] || range[2])){
      const start=range[1]?Number(range[1]):Math.max(0,info.size-Number(range[2]));
      const end=range[1]&&range[2]?Math.min(Number(range[2]),info.size-1):info.size-1;
      if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>end||start>=info.size){res.writeHead(416,{'Content-Range':'bytes */'+info.size}).end();return;}
      res.writeHead(206,{...headers,'Content-Range':'bytes '+start+'-'+end+'/'+info.size,'Content-Length':end-start+1});
      if(req.method==='HEAD')res.end();else createReadStream(f,{start,end}).pipe(res);return;
    }
    res.writeHead(200,{...headers,'Content-Length':info.size});
    if(req.method==='HEAD')res.end();else createReadStream(f).pipe(res);
   }catch{res.writeHead(404).end('Not found');}
 }).listen(port,'127.0.0.1',()=>console.log('Cutweft gallery: http://127.0.0.1:'+port));
}
