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
