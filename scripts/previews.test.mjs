import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {selectPreviewRows,validatePreviewProbe,maxPreviewBytes,readPreviewRecords} from './preview-model.mjs';
const rows=JSON.parse(readFileSync(new URL('../presets/shots.json',import.meta.url),'utf8'));
test('preview shards are disjoint and cover all registered catalog IDs',()=>{
  const all=Array.from({length:8},(_,i)=>selectPreviewRows(rows,['--shard',`${i+1}/8`])).flat();
  assert.equal(all.length,rows.length);
  assert.equal(new Set(all.map(r=>r.id)).size,rows.length);
  assert.deepEqual(selectPreviewRows(rows,[rows[0].id]),[rows[0]]);
  assert.throws(()=>selectPreviewRows(rows,['--shard','0/8']),/Invalid/);
  assert.throws(()=>selectPreviewRows(rows,['unknown']),/Unknown/);
});
test('preview gate rejects wrong frame count, format, audio, and size',()=>{
  const r=rows[0], video={codec_type:'video',codec_name:'h264',pix_fmt:'yuv420p',width:960,height:540,avg_frame_rate:'30/1',nb_frames:String(r.durationFrames)};
  const good={streams:[video]};
  assert.doesNotThrow(()=>validatePreviewProbe(r,good,10000));
  assert.throws(()=>validatePreviewProbe(r,{streams:[{...video,nb_frames:'1'}]},10000));
  assert.throws(()=>validatePreviewProbe(r,{streams:[{...video,codec_name:'gif'}]},10000));
  assert.throws(()=>validatePreviewProbe(r,{streams:[video,{codec_type:'audio'}]},10000));
  assert.throws(()=>validatePreviewProbe(r,good,maxPreviewBytes+1));
});

test('static packaging fails on missing or tampered videos and permits optional local previews',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'cutweft-preview-test-'));
  try{
    const r=rows[0], payload=Buffer.from('test MP4 fixture');
    assert.deepEqual(await readPreviewRecords([r],dir),{});
    await assert.rejects(readPreviewRecords([r],dir,true),/ENOENT/);
    const record={id:r.id,codec:'h264',pixelFormat:'yuv420p',width:960,height:540,frameRate:'30/1',frames:r.durationFrames,bytes:payload.length,sha256:createHash('sha256').update(payload).digest('hex')};
    await writeFile(join(dir,r.id+'.mp4'),payload);
    await writeFile(join(dir,r.id+'.json'),JSON.stringify(record));
    const manifest=await readPreviewRecords([r],dir,true);
    assert.ok(manifest[r.id].url.includes('.mp4?v='));
    await writeFile(join(dir,r.id+'.mp4'),Buffer.from('BAD content here'));
    await assert.rejects(readPreviewRecords([r],dir,true),new RegExp('Stale/corrupt'));
  }finally{await rm(dir,{recursive:true,force:true});}
});

test('shard assignment stays stable when catalog entries are reordered or inserted',()=>{
  const before=Object.fromEntries(Array.from({length:8},(_,i)=>selectPreviewRows(rows,['--shard',`${i+1}/8`]).map(r=>[r.id,i])).flat());
  const inserted={...rows[0],id:'AdditionalMotion'};
  const after=Object.fromEntries(Array.from({length:8},(_,i)=>selectPreviewRows([inserted,...rows.slice().reverse()],['--shard',`${i+1}/8`]).map(r=>[r.id,i])).flat());
  for(const r of rows)assert.equal(after[r.id],before[r.id]);
});

test('preview fingerprints invalidate one source or dependent shared asset, not gallery-only edits',async()=>{
  const {previewFingerprints}=await import('./preview-fingerprints.mjs');
  const {mkdir}=await import('node:fs/promises');
  const dir=await mkdtemp(join(tmpdir(),'cutweft-fingerprint-test-'));
  try{
    const add=async(name,value)=>{await mkdir(join(dir,name,'..'),{recursive:true});await writeFile(join(dir,name),value);};
    for(const name of ['package.json','package-lock.json','tsconfig.json'])await add(name,'{}');
    for(const name of ['src/index.ts','src/Root.tsx','src/shotcraft/index.ts','scripts/render-previews.mjs','scripts/preview-model.mjs','scripts/preview-fingerprints.mjs'])await add(name,'export {};');
    await add('src/shared.ts','export const x=1;');
    await add('src/a.ts','import {x} from "./shared"; export const a=x;');
    await add('src/b.ts','export const b=1;');
    await add('public/texture.png','placeholder');
    await add('presets/shots.json','[]');
    await add('gallery/index.html','old');
    const catalog=[{id:'A',durationFrames:30,source:'src/a.ts'},{id:'B',durationFrames:45,source:'src/b.ts'}];
    const first=await previewFingerprints(dir,catalog);
    await add('gallery/index.html','new');
    assert.deepEqual(await previewFingerprints(dir,catalog),first);
    await add('src/a.ts','import {x} from "./shared"; export const a=x+2;');
    const second=await previewFingerprints(dir,catalog);
    assert.notEqual(second.A,first.A); assert.equal(second.B,first.B);
    await add('src/shared.ts','export const x=2;');
    const third=await previewFingerprints(dir,catalog);
    assert.notEqual(third.A,second.A); assert.equal(third.B,second.B);
    await add('public/texture.png','changed');
    const fourth=await previewFingerprints(dir,catalog);
    assert.notEqual(fourth.A,third.A);assert.notEqual(fourth.B,third.B);
  }finally{await rm(dir,{recursive:true,force:true});}
});

test('stale source fingerprints cannot pass a complete showcase build',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'cutweft-fingerprint-record-'));
  try{
    const r=rows[0],payload=Buffer.from('sample');
    const record={id:r.id,codec:'h264',pixelFormat:'yuv420p',width:960,height:540,frameRate:'30/1',frames:r.durationFrames,bytes:payload.length,sha256:createHash('sha256').update(payload).digest('hex'),fingerprint:'old'};
    await writeFile(join(dir,r.id+'.mp4'),payload);
    await writeFile(join(dir,r.id+'.json'),JSON.stringify(record));
    assert.deepEqual(await readPreviewRecords([r],dir,false,{[r.id]:'new'}),{});
    await assert.rejects(readPreviewRecords([r],dir,true,{[r.id]:'new'}),/Preview source changed/);
    assert.ok((await readPreviewRecords([r],dir,true,{[r.id]:'old'}))[r.id]);
  }finally{await rm(dir,{recursive:true,force:true});}
});

test('published-cache fallback accepts only matching fingerprint and verified bytes from its own gallery',async()=>{
  const {publishedPreviewManifest,publishedPreviewCandidate}=await import('./preview-restore.mjs');
  const r=rows[0],payload=Buffer.from('fixture media bytes'),base='https://example.test/cutweft/';
  const record={id:r.id,url:'https://unrelated.test/ignore.mp4',frames:r.durationFrames,bytes:payload.length,
    sha256:createHash('sha256').update(payload).digest('hex'),fingerprint:'current'};
  const requests=[];
  const fetcher=async url=>{
    requests.push(String(url));
    if(String(url).endsWith('preview-manifest.json'))return new Response(JSON.stringify({[r.id]:record}));
    return new Response(payload);
  };
  const manifest=await publishedPreviewManifest(base,fetcher);
  assert.equal(await publishedPreviewCandidate(base,r,'different',manifest,fetcher),null);
  assert.equal(requests.length,1);
  assert.deepEqual(await publishedPreviewCandidate(base,r,'current',manifest,fetcher),payload);
  assert.equal(requests[1],base+'media/'+r.id+'.mp4');
  await assert.rejects(publishedPreviewCandidate(base,r,'current',manifest,async()=>new Response('wrong')),/checksum mismatch/);
  await assert.rejects(publishedPreviewManifest('http://example.test/',fetcher),/HTTPS/);
});
