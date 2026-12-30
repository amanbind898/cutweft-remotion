import assert from 'node:assert/strict';
import {test} from 'node:test';
import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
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
