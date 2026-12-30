import {bundle} from '@remotion/bundler';
import {getCompositions, openBrowser, renderMedia} from '@remotion/renderer';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFile, mkdir, rename, writeFile, stat, rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import {selectPreviewRows, validatePreviewProbe} from './preview-model.mjs';

const catalog = JSON.parse(await readFile(new URL('../presets/shots.json',import.meta.url),'utf8'));
const rows = selectPreviewRows(catalog, process.argv.slice(2));
const out = resolve('out/gallery-previews');
await mkdir(out,{recursive:true});
const ffprobe = process.env.FFPROBE || 'ffprobe';
execFileSync(ffprobe,['-version'],{stdio:'ignore'});
const serveUrl = await bundle({entryPoint:resolve('src/index.ts')});
const browser = await openBrowser('chrome',{logLevel:'error'});
const failures=[];
try {
  const comps = new Map((await getCompositions({serveUrl,puppeteerInstance:browser,logLevel:'error'})).map(c=>[c.id,c]));
  for (const row of rows) {
    const temp=resolve(out,row.id+'.partial.mp4');
    const file=resolve(out,row.id+'.mp4');
    const metadata=resolve(out,row.id+'.json');
    try {
      // Remove only the stale record, so an interrupted render cannot be packaged as current.
      await rm(metadata,{force:true});
      const composition=comps.get(row.id);
      if (!composition || composition.fps!==30 || composition.width!==1920 || composition.height!==1080 || composition.durationInFrames!==row.durationFrames)
        throw new Error('Composition registration does not match catalog');
      console.log('RENDER '+row.id+' ('+row.durationFrames+' frames)');
      await renderMedia({serveUrl,composition,puppeteerInstance:browser,outputLocation:temp,codec:'h264',scale:0.5,crf:25,pixelFormat:'yuv420p',muted:true,enforceAudioTrack:false,concurrency:2,imageFormat:'jpeg',jpegQuality:85,colorSpace:'bt709',x264Preset:'fast',overwrite:true,logLevel:'error'});
      const probe=JSON.parse(execFileSync(ffprobe,['-v','error','-show_streams','-of','json',temp],{encoding:'utf8'}));
      const {size}=await stat(temp);
      validatePreviewProbe(row,probe,size);
      const v=probe.streams[0];
      const sha256=createHash('sha256').update(await readFile(temp)).digest('hex');
      await rename(temp,file);
      const record={id:row.id,codec:v.codec_name,pixelFormat:v.pix_fmt,width:v.width,height:v.height,frameRate:v.avg_frame_rate,frames:Number(v.nb_frames),bytes:size,sha256};
      await writeFile(metadata,JSON.stringify(record)+'\n');
      console.log('PASS '+row.id+' '+Math.round(size/1024)+' KiB');
    } catch (error) {
      failures.push(row.id);
      console.error('FAIL '+row.id, String(error));
      await rm(temp,{force:true});
    }
  }
} finally {await browser.close({silent:true});}
console.log((rows.length-failures.length)+'/'+rows.length+' MP4 previews verified');
if(failures.length) process.exitCode=1;
