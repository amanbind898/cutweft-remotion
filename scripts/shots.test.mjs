import assert from 'node:assert/strict';
import {test} from 'node:test';
import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {validate} from './edit-review.mjs';

const run = (...args) => JSON.parse(execFileSync(process.execPath,['scripts/shots.mjs', ...args],{encoding:'utf8'}));
test('discovery resolves every source and proof within the edit timeline', () => {
  const rows = run('list');
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
  for (const row of rows) {
    assert.ok(existsSync(row.source));
    assert.ok(row.proofFrame >= 0 && row.proofFrame < row.durationFrames);
  }
  assert.deepEqual(run('find','latency').map(row => row.id), ['DeltaLedger']);
  assert.ok(run('get','DeltaLedger').proofArgs.includes('--frame=66'));
  const map=run('plan',...rows.map(row => row.id));
  assert.deepEqual(validate(map),[]);
  assert.equal(map.shots[1].start,rows[0].durationFrames);
  assert.equal(map.shots[1].proofFrame,map.shots[1].start+rows[1].proofFrame);
  assert.notEqual(spawnSync(process.execPath,['scripts/shots.mjs','plan','unknown']).status,0);
});

test('Shotcraft catalog stays in sync with its native registry and attributed fixtures', () => {
  const rows = run('list').filter(row => row.id.startsWith('Sc'));
  assert.ok(rows.length >= 150, 'Preserve all 150 imported variants');
  assert.equal(new Set(rows.map(row => row.source)).size, rows.length);
  const registry = readFileSync('src/shotcraft/index.ts', 'utf8');
  for (const row of rows) assert.match(registry, new RegExp('\\b'+row.id+':'));
  assert.ok(existsSync('src/shotcraft/LICENSE'));
  const layout = JSON.parse(readFileSync('src/shotcraft/_textures/live-layout.json','utf8'));
  const visit = value => {
    if (!value || typeof value !== 'object') return;
    if (typeof value.file === 'string') assert.ok(existsSync('public/textures/live/'+value.file), value.file);
    Object.values(value).forEach(visit);
  };
  visit(layout);
});
