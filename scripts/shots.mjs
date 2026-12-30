import {readFileSync, writeFileSync} from 'node:fs';

const catalog = JSON.parse(readFileSync(new URL('../presets/shots.json', import.meta.url), 'utf8'));
const [action = 'list', ...args] = process.argv.slice(2);
const outputIndex = args.indexOf('--out');
const terms = outputIndex < 0 ? args : args.slice(0, outputIndex);
if (outputIndex >= 0 && (action !== 'plan' || outputIndex !== args.length-2 || !args.at(-1)?.endsWith('.json'))) {
  console.error('Use plan <IDs> --out <new JSON file>.');
  process.exit(1);
}
const query = terms.join(' ').trim().toLowerCase();
if (action === 'list' && !query) {
  console.log(JSON.stringify(catalog, null, 2));
} else if (action === 'find' && query) {
  const words = query.split(/\s+/);
  const matches = catalog.filter(shot => words.every(word =>
    [shot.id, shot.category, shot.use].join(' ').toLowerCase().includes(word)));
  console.log(JSON.stringify(matches, null, 2));
} else if (action === 'plan' && terms.length && terms.every(id => catalog.some(shot => shot.id === id))) {
  let cursor = 0;
  const shots = terms.map(id => {
    const entry = catalog.find(shot => shot.id === id);
    const start = cursor;
    cursor += entry.durationFrames;
    return {label: id, compositionId: id, start, end: cursor, proofFrame: start + entry.proofFrame};
  });
  const json = JSON.stringify({fps: 30, durationFrames: cursor, shots, captions: [], sounds: []}, null, 2);
  if (outputIndex < 0) console.log(json);
  else writeFileSync(args.at(-1), json+'\n', {flag:'wx'});

} else if (action === 'get' && catalog.some(shot => shot.id === terms[0]) && terms.length === 1) {
  const shot = catalog.find(entry => entry.id === terms[0]);
  console.log(JSON.stringify({...shot, proofArgs: ['remotion', 'still', 'src/index.ts', shot.id,
    'out/'+shot.id+'.png', '--frame='+shot.proofFrame, '--scale=0.5']}, null, 2));
} else {
  console.error('Usage: shots list | find <keywords> | get <exact composition ID> | plan <ID> [ID ...] [--out file.json]');
  process.exitCode = 1;
}
