import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scoreWave} from './score-showcase.mjs';
const sheet = {fps:30,durationInFrames:90,cues:[{frame:32,sound:'tap'}]};
test('showcase foley is deterministic, frame-anchored, and bounded', () => {
  const wave = scoreWave(sheet);
  assert.equal(wave.length,44+2*144000);
  assert.equal(wave.readUInt32LE(24),48000);
  const index = 44 + 2 * 32 * 1600;
  assert.ok(wave.subarray(44,index).every(x=>x===0));
  assert.ok(wave.subarray(index,index+1000).some(x=>x!==0));
  assert.ok(wave.subarray(wave.length-1600).every(x=>x===0));
  assert.deepEqual(wave,scoreWave(sheet));
});
test('showcase foley rejects invalid cue frames and unsupported sounds', () => {
  for (const cue of [{frame:90,sound:'tap'},{frame:1.5,sound:'tap'},{frame:1,sound:'external-file'}]) {
    assert.throws(()=>scoreWave({...sheet,cues:[cue]}),/Invalid/);
  }
});
test('published foley cue sheet and showcase edit map agree frame for frame', async () => {
  const {readFile} = await import('node:fs/promises');
  const read = async p=>JSON.parse(await readFile(new URL(p,import.meta.url),'utf8'));
  const [score,map] = await Promise.all([read('../presets/showcase-foley.json'),read('../docs/examples/showcase-edit-map.json')]);
  assert.equal(score.fps,map.fps);
  assert.equal(score.durationInFrames,map.durationFrames);
  assert.deepEqual(score.cues.map(x=>x.frame),map.sfx.map(x=>x.start));
  assert.equal(map.shots.at(-1).end,score.durationInFrames);
  assert.equal(map.shots.length,10);
});
