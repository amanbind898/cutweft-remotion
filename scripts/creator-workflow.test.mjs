import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';

const cli = fileURLToPath(new URL('./creator-workflow.mjs', import.meta.url));
const run = (status, ...args) => {
  const result = spawnSync(process.execPath, [cli, ...args], {encoding:'utf8'});
  assert.ifError(result.error);
  const output = result.stdout + result.stderr;
  assert.equal(result.status, status, output);
  return output;
};

test('style choices match the documented card presets and reference option', () => {
  const options = run(0,'options');
  assert.match(options,/Editorial: deep teal/);
  assert.match(options,/Compact: indigo/);
  assert.match(options,/Bring your own: share a link or file/);
  assert.match(options,/Recommended: Editorial/);
  assert.match(run(0,'options','space-constrained'),/Recommended: Compact/);
});

test('creator gates require exact confirmations and reject changed inputs', t => {
  const parent = resolve(tmpdir());
  const scratch = mkdtempSync(join(parent,'cutweft-test-'));
  t.after(() => {
    assert.equal(dirname(resolve(scratch)),parent);
    assert.match(scratch,/cutweft-test-[^\\/]+$/);
    rmSync(scratch,{recursive:true,force:true});
  });
  const project = join(scratch,'test project');
  const proof = join(scratch,'proof.mp4');
  const proofData = 'synthetic byte fixture, intentionally not a playable MP4';
  writeFileSync(proof,proofData);
  assert.match(run(0,'init',project,'reference'),/Bring your own/);
  assert.match(run(0,'status',project),/Script review: PENDING[\s\S]*Edit: BLOCKED[\s\S]*Full render: BLOCKED/);
  assert.match(run(1,'check-edit',project),/Blocked/);
  assert.match(run(1,'record-preview',project,proof),/Blocked/);
  assert.match(run(1,'approve-script',project,'ok'),/explicitly say/);
  assert.match(run(1,'approve-script',project,'Approve script'),/must exist/);
  writeFileSync(join(project,'research.md'),'Official documentation and locally observed demo facts.');
  writeFileSync(join(project,'script.md'),'Scene 01: show the result. Clip 01: wait for the reveal.');
  assert.match(run(0,'approve-script',project,'Approve script'),/Script approved/);
  assert.match(run(0,'check-edit',project),/Edit open/);
  assert.match(run(1,'approve-preview',project,'Approve preview'),/record the current/);
  assert.match(run(0,'record-preview',project,proof),/full render stays blocked/);
  assert.match(run(0,'status',project),/Preview review: PENDING/);
  assert.match(run(1,'check-render',project),/Blocked/);
  assert.match(run(1,'approve-preview',project,'yes'),/explicitly say/);
  assert.match(run(0,'approve-preview',project,'Approve preview'),/Full local render is now open/);
  assert.match(run(0,'check-render',project),/never publishes/);
  writeFileSync(proof,'different proof bytes');
  assert.match(run(1,'check-render',project),/Blocked/);
  assert.match(run(0,'record-preview',project,proof),/full render stays blocked/);
  assert.match(run(0,'approve-preview',project,'Approve preview'),/now open/);
  for (const name of ['script.md','research.md','brief.md']) {
    const input = join(project,name);
    writeFileSync(input,'Changed revision of '+name);
    assert.match(run(1,'check-edit',project),/Blocked/);
    assert.match(run(1,'check-render',project),/Blocked/);
    assert.match(run(0,'approve-script',project,'Approve script'),/Script approved/);
    assert.match(run(1,'check-render',project),/Blocked/);
    assert.match(run(0,'record-preview',project,proof),/full render stays blocked/);
    assert.match(run(0,'approve-preview',project,'Approve preview'),/now open/);
  }
});
