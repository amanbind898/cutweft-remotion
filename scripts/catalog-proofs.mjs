import {bundle} from '@remotion/bundler';
import {getCompositions, openBrowser, renderStill} from '@remotion/renderer';
import {readFile, mkdir, writeFile, rename} from 'node:fs/promises';
import {resolve} from 'node:path';

const catalog = JSON.parse(await readFile(new URL('../presets/shots.json', import.meta.url), 'utf8'));
const selected = process.argv.slice(2);
const rows = selected.length ? catalog.filter(row => selected.includes(row.id)) : catalog;
if (!rows.length || selected.some(id => !rows.some(row => row.id === id))) throw new Error('Unknown catalog shot ID');
const out = resolve('out/catalog-proofs');
await mkdir(out, {recursive:true});
console.log('Bundling native Studio entry');
const serveUrl = await bundle({entryPoint:resolve('src/index.ts')});
const browser = await openBrowser('chrome', {logLevel:'error'});
const report = [];
const reportName = selected.length ? 'report-subset' : 'report';
try {
  const comps = await getCompositions({serveUrl, puppeteerInstance:browser, logLevel:'error'});
  const byId = new Map(comps.map(comp => [comp.id, comp]));
  for (const row of rows) {
    try {
      const comp = byId.get(row.id);
      if (!comp || comp.durationInFrames !== row.durationFrames || comp.fps !== 30 || comp.width !== 1920 || comp.height !== 1080)
        throw new Error('Composition registration does not match catalog metadata');
      await renderStill({serveUrl, composition:comp, frame:row.proofFrame, output:resolve(out, row.id+'.jpg'),
        imageFormat:'jpeg', scale:0.2, jpegQuality:80, puppeteerInstance:browser, logLevel:'error'});
      report.push({id:row.id, status:'passed', frame:row.proofFrame});
      console.log('PASS '+row.id);
    } catch(error) {
      report.push({id:row.id, status:'failed', error:String(error)});
      console.error('FAIL '+row.id, String(error));
    }
    await writeFile(resolve(out,reportName+'.tmp.json'), JSON.stringify(report,null,2)+'\n');
    await rename(resolve(out,reportName+'.tmp.json'), resolve(out,reportName+'.json'));
  }
} finally { await browser.close({silent:true}); }
console.log(report.filter(row=>row.status==='passed').length+'/'+rows.length+' still proofs passed');
if (report.some(row=>row.status==='failed')) process.exitCode=1;
