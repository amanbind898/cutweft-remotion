import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { validate, rehearsal } from './edit-review.mjs';

const fixtureUrl = new URL('../docs/examples/edit-map.json', import.meta.url);
const sample = () => JSON.parse(readFileSync(fixtureUrl));
test('checks a valid map and exposes rehearsal through the documented CLI', () => {
  assert.deepEqual(validate(sample()), []);
  assert.match(rehearsal(sample()), /0:03\.333–0:06\.167/);
  const { status, stdout } = spawnSync(process.execPath, ['scripts/edit-review.mjs', 'rehearse', 'docs/examples/edit-map.json'], { encoding: 'utf8' });
  assert.equal(status, 0);
  assert.match(stdout, /Now the cards fan out/);
});
test('rejects overlaps, fractional frames, fast narration, and out-of-bounds SFX', () => {
  const m = sample();
  m.shots[1].start = 89;
  m.narration[0].end = 1;
  m.sfx.push({label:'Too late',start:295,end:301}, {label:'Fraction',start:1.3,end:3});
  const errors = validate(m).join('\n');
  assert.match(errors, /nonoverlapping/);
  assert.match(errors, /180/);
  assert.match(errors, /sfx\[1\].*invalid/);
  assert.match(errors, /sfx\[2\].*invalid/);
});
test('on-screen copy has its own timed track and can share time with narration', () => {
  const m = sample();
  m.titles = [{label:'Hero',text:'A visible change.',start:15,end:75}];
  assert.deepEqual(validate(m),[]);
  assert.match(rehearsal(m),/0:00\.500–0:02\.500 \[SCREEN \/ Hero\]/);
  m.titles[0].end = 15;
  assert.match(validate(m).join('\n'),/titles\[0\].*invalid/);
});
