import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export function validate(map) {
  const errors = [];
  if (!map || typeof map !== 'object') return ['Expected an edit map object'];
  const {fps, durationFrames, shots, narration = [], titles = [], sfx = []} = map;
  if (!Number.isInteger(fps) || fps < 1 || fps > 240) errors.push('fps must be an integer from 1 to 240');
  if (!Number.isSafeInteger(durationFrames) || durationFrames < 1) errors.push('durationFrames must be a positive safe integer');
  function rows(items, name, min = 0) {
    if (!Array.isArray(items) || items.length < min) {
      errors.push(name + ' must be an array' + (min ? ' with at least one item' : ''));
      return;
    }
    let previousEnd = 0;
    for (const [index, item] of items.entries()) {
      const tag = name + '[' + index + ']';
      if (!item || typeof item.label !== 'string' || !item.label.trim()) {
        errors.push(tag + ': label is required');
        continue;
      }
      const {start, end} = item;
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end <= start || end > durationFrames) {
        errors.push(tag + ': invalid [start, end) frame range');
        continue;
      }
      if (name !== 'sfx' && start < previousEnd) errors.push(tag + ': ranges must be ordered and nonoverlapping');
      previousEnd = end;
      if (name === 'narration' || name === 'titles') {
        if (typeof item.text !== 'string' || !item.text.trim()) errors.push(tag + ': text is required');
        else if (item.text.trim().split(/\s+/u).length * 60 * fps > (end - start) * 180)
          errors.push(tag + ': reading window exceeds 180 estimated words/min');
      }
    }
  }
  rows(shots, 'shots', 1);
  rows(narration, 'narration');
  rows(titles, 'titles');
  rows(sfx, 'sfx');
  return errors;
}

export function rehearsal(map) {
  const clock = frame => {
    const ms = Math.round(frame * 1000 / map.fps);
    return Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0') + '.' + String(ms % 1000).padStart(3, '0');
  };
  const lines = [...(map.narration || []).map(x=>({...x,kind:'VO'})), ...(map.titles || []).map(x=>({...x,kind:'SCREEN'}))];
  return lines.sort((a,b)=>a.start-b.start).map(({start, end, label, text, kind}) => clock(start) + '–' + clock(end) + ' [' + kind + ' / ' + label + '] ' + text).join('\n');
}

function ffmpeg(args) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', ...args], {encoding:'utf8'});
  if (r.error) throw r.error;
  if (r.status !== 0) throw Error(r.stderr || 'FFmpeg failed');
  return r.stderr;
}

function videoSeconds(path) {
  const r=spawnSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=duration:format=duration','-of','json',path],{encoding:'utf8'});
  if (r.error) throw r.error;
  if (r.status !== 0) throw Error(r.stderr || 'ffprobe failed');
  const {streams,format}=JSON.parse(r.stdout);
  const duration=Number(streams?.[0]?.duration ?? format?.duration);
  if (!streams?.length || !Number.isFinite(duration) || duration<=0) throw Error('Could not determine video duration');
  return duration;
}

const seconds = x => {
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(x || '') || !Number.isFinite(Number(x))) throw Error('Expected a nonnegative time in seconds');
  return String(Number(x));
};

function main([action, ...args]) {
  if ((action === 'check' || action === 'rehearse') && args.length === 1) {
    const map = JSON.parse(readFileSync(args[0], 'utf8'));
    const errors = validate(map);
    if (errors.length) throw Error(errors.join('\n'));
    console.log(action === 'check' ? 'Edit map OK' : rehearsal(map) || '(No narration cues)');
  } else if (action === 'pace' && args.length === 1) {
    const report = ffmpeg(['-i', args[0], '-an', '-vf', 'freezedetect=n=-45dB:d=1', '-f', 'null', '-']);
    console.log('Near-static passages ≥1s (heuristic; not an artistic verdict):');
    console.log(report.split('\n').filter(l => l.includes('lavfi.freezedetect.')).map(l => l.substring(l.indexOf('lavfi.freezedetect.'))).join('\n') || 'None detected');
  } else if (action === 'sheet' && args.length === 2) {
    const duration=videoSeconds(args[0]);
    const count=Math.min(12,Math.max(1,Math.ceil(duration*2)));
    const interval=duration/count;
    ffmpeg(['-n','-i',args[0],'-vf','fps='+String(1/interval)+':start_time=0,scale=320:-2,tile=4x3','-frames:v','1','-update','1',args[1]]);
    if (!readFileSync(args[1]).length) throw Error('No contact sheet produced');
  } else if (action === 'compare' && args.length === 4) {
    const [a,b,time,out] = args;
    ffmpeg(['-n','-ss',seconds(time),'-i',a,'-ss',seconds(time),'-i',b,'-filter_complex_threads','1','-filter_complex',
      "[0:v]scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2,setsar=1[a];[1:v]scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2,setsar=1[b];[a][b]hstack=shortest=1",
      '-frames:v','1','-update','1',out]);
    if (!readFileSync(out).length) throw Error('No comparison frame produced at the requested time');
  } else if (action === 'compare-video' && args.length === 5) {
    const [a,b,start,length,out]=args;
    const at=Number(seconds(start));
    const total=Number(seconds(length));
    if (total<.1 || total>60 || at+total>Math.min(videoSeconds(a),videoSeconds(b))+1e-6) {
      throw Error('Choose a 0.1–60 second comparison range present in both input videos');
    }
    const fit='fps=30,scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2,setsar=1';
    ffmpeg(['-n','-ss',String(at),'-i',a,'-ss',String(at),'-i',b,'-filter_complex_threads','1','-filter_complex',
      '[0:v]'+fit+'[a];[1:v]'+fit+'[b];[a][b]hstack=shortest=1[v]','-map','[v]','-t',String(total),
      '-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',out]);
    if (videoSeconds(out)<total-.05) throw Error('Comparison ended before the requested duration');
  } else throw Error('Usage: edit-review.mjs check|rehearse MAP; pace VIDEO; sheet VIDEO PNG; compare VIDEO_A VIDEO_B SECONDS PNG; compare-video VIDEO_A VIDEO_B START LENGTH MP4');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
