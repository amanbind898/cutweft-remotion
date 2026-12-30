import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import {buildPlan,searchCatalog} from '../src/catalog-model.mjs';
import {validate} from './edit-review.mjs';
const catalog=JSON.parse(readFileSync(new URL('../presets/shots.json',import.meta.url),'utf8'));

test('gallery search and CLI planner use the same registry and contiguous frames',()=>{
  assert.equal(searchCatalog(catalog,'type and filter').map(x=>x.id).join(','),'ScTypeAndFilter');
  assert.equal(searchCatalog(catalog,'latency','data').length,1);
  assert.equal(searchCatalog(catalog,'latency','camera').length,0);
  const ids=['DeltaLedger','ScTypeAndFilter','DeltaLedger'];
  const plan=buildPlan(catalog,ids);
  assert.deepEqual(validate(plan),[]);
  assert.deepEqual(plan.shots.map(s=>[s.start,s.end]),[[0,105],[105,178],[178,283]]);
  assert.throws(()=>buildPlan(catalog,[]),/Select at least/);
  assert.throws(()=>buildPlan(catalog,['bad-id']),/Unknown catalog shot/);
});
test('demo display literals do not contain outdated upstream brand text or logo paths',()=>{
  const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
  const matches=[];
  for(const file of walk('src/shotcraft').filter(f=>f.endsWith('.tsx'))){
    const s=readFileSync(file,'utf8');
    const tree=ts.createSourceFile(file,s,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
    const visit=n=>{
      if(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n)||ts.isTemplateHead(n)||ts.isTemplateMiddle(n)||ts.isTemplateTail(n)||ts.isJsxText(n)){
        const raw=n.getText(tree);
        if(/video-shotcraft|\bshotcraft\b|Frame Chisel|镜刻|M16 16h96v26H42|M92 48h28L84/i.test(raw))matches.push(file+': '+raw.slice(0,100));
      }
      ts.forEachChild(n,visit);
    };
    visit(tree);
  }
  assert.deepEqual(matches,[]);
  assert.match(readFileSync('docs/third-party.md','utf8'),/copyright 2026 Wei Yihao/);
});
