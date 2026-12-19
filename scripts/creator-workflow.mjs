import {existsSync, mkdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';

const [cmd, name, answer] = process.argv.slice(2);
const help = 'Commands: options [space-constrained] | init <project> <editorial|compact|reference> | status <project> | approve-script <project> "Approve script" | check-edit <project> | record-preview <project> <local-mp4> | approve-preview <project> "Approve preview" | check-render <project>';
const styles = {
  editorial: 'Editorial: deep teal, wider card spacing, best for an airy landscape walkthrough.',
  compact: 'Compact: indigo and a tighter card fan, best when space is constrained.',
  reference: 'Bring your own: share a link or file to break down its structure, timing, type, and color.'
};
const requireIt = (test,msg) => {if(!test) throw new Error(msg);};
const signature = path => createHash('sha256').update(readFileSync(path)).digest('hex');

try {
  if (cmd === 'options') {
    for (const item of Object.values(styles)) console.log(item);
    console.log(name === 'space-constrained'
      ? 'Recommended: Compact, because constrained layouts need tighter card spacing.'
      : 'Recommended: Editorial, because its wider spacing leaves room to read the cards.');
  } else {
    requireIt(cmd && name,help);
    const folder = resolve(name);
    const statePath = join(folder, 'workflow.json');
    const scriptPath = join(folder, 'script.md');
    const briefPath = join(folder, 'brief.md');
    const researchPath = join(folder, 'research.md');
    const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath,'utf8')) : null;
    const write = data => writeFileSync(statePath,JSON.stringify(data,null,2)+'\n');
    const currentScript = () => [briefPath, researchPath, scriptPath].every(existsSync)
      ? [briefPath,researchPath,scriptPath].map(signature).join(':') : null;
    const readyToEdit = () => Boolean(state?.scriptApproval && state.scriptApproval === currentScript());
    const previewCurrent = () => Boolean(readyToEdit() && state?.preview?.scriptApproval === state.scriptApproval &&
      existsSync(state.preview.path) && state.preview.hash === signature(state.preview.path));
    const readyToRender = () => Boolean(previewCurrent() && state.previewApproval === state.preview.hash);
    const gate = (condition,msg) => requireIt(condition, 'Blocked: ' + msg);

    if (cmd === 'init') {
      requireIt(Object.hasOwn(styles,answer), 'Choose editorial, compact, or reference.');
      requireIt(!existsSync(folder),'Choose a new project folder.');
      mkdirSync(folder,{recursive:true});
      writeFileSync(briefPath, '# Creator brief\n\nStyle: '+answer+'\n\nAudience, goal, format, duration:\n\nReference URL or file (optional):\n');
      write({style: answer});
      console.log(styles[answer]+'\nNext: write research.md and script.md, then ask the creator to review.');
    } else {
      requireIt(state, 'No workflow found. Run init first.');
      switch (cmd) {
        case 'status':
          console.log(styles[state.style]);
          console.log('Script review: ' + (readyToEdit() ? 'APPROVED' : 'PENDING'));
          console.log('Edit: ' + (readyToEdit() ? 'OPEN' : 'BLOCKED'));
          console.log('Preview review: ' + (readyToRender() ? 'APPROVED' : previewCurrent() ? 'PENDING' : 'NO CURRENT PREVIEW'));
          console.log('Full render: ' + (readyToRender() ? 'OPEN' : 'BLOCKED'));
          break;
        case 'approve-script':
          requireIt(answer === 'Approve script','Creator must explicitly say "Approve script".');
          requireIt(currentScript() && [briefPath,researchPath,scriptPath].every(p => readFileSync(p,'utf8').trim().length), 'Brief, research and script files must exist and be non-empty.');
          write({style: state.style,scriptApproval: currentScript()});
          console.log('Script approved. Edit and make a 10-second Remotion preview; full render is blocked.');
          break;
        case 'check-edit':
          gate(readyToEdit(),'ask the creator to approve the current brief, research and script before editing.');
          console.log('Edit open. Build only a short test first.');
          break;
        case 'record-preview': {
          gate(readyToEdit(),'approve the script first.');
          requireIt(answer,'Provide the local MP4 you rendered and checked.');
          const path=resolve(answer);
          requireIt(path.toLowerCase().endsWith('.mp4') && existsSync(path) && statSync(path).isFile() && statSync(path).size>0,'Provide a nonempty local MP4.');
          write({...state,preview:{path, hash:signature(path),scriptApproval:state.scriptApproval},previewApproval:null});
          console.log('Preview recorded. Show it to the creator; full render stays blocked.');
          break;
        }
        case 'approve-preview':
          requireIt(answer === 'Approve preview','Creator must explicitly say "Approve preview".');
          gate(previewCurrent(),'record the current Remotion preview first.');
          write({...state,previewApproval:state.preview.hash});
          console.log('Preview approved. Full local render is now open.');
          break;
        case 'check-render':
          gate(readyToRender(),'show the current preview and get explicit creator approval before a full render.');
          console.log('Full local render open. This workflow never publishes.');
          break;
        default: throw new Error(help);
      }
    }
  }
} catch(e) {
  console.error(e.message);
  process.exitCode=1;
}
