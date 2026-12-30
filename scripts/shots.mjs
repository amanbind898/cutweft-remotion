import {readFileSync} from 'node:fs';

const catalog = JSON.parse(readFileSync(new URL('../presets/shots.json', import.meta.url), 'utf8'));
const [action = 'list', ...terms] = process.argv.slice(2);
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
  console.log(JSON.stringify({fps: 30, durationFrames: cursor, shots}, null, 2));
} else if (action === 'get' && catalog.some(shot => shot.id === terms[0]) && terms.length === 1) {
  const shot = catalog.find(entry => entry.id === terms[0]);
  console.log(JSON.stringify({...shot, proofArgs: ['remotion', 'still', 'src/index.ts', shot.id,
    'out/'+shot.id+'.png', '--frame='+shot.proofFrame, '--scale=0.5']}, null, 2));
} else {
  console.error('Usage: shots list | find <keywords> | get <exact composition ID> | plan <ID> [ID ...]');
  process.exitCode = 1;
}
