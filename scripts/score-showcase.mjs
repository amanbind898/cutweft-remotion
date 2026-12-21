import {spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const RATE = 48_000;

export function scoreWave({fps, durationInFrames, cues}) {
  if (fps !== 30 || !Number.isInteger(durationInFrames) || durationInFrames < 1 || durationInFrames > 3600 || !Array.isArray(cues)) {
    throw new Error('Expected a 30 fps cue sheet of no more than 2 minutes.');
  }
  const samples = durationInFrames * RATE / fps;
  const wave = Buffer.alloc(44 + samples * 2);
  const mix = new Float32Array(samples);
  for (const {frame, sound} of cues) {
    if (!Number.isInteger(frame) || frame < 0 || frame >= durationInFrames ||
        !['click','brush','tap'].includes(sound)) throw new Error('Invalid showcase cue.');
    const offset = frame * RATE / fps;
    const time = sound === 'brush' ? .23 : sound === 'tap' ? .19 : .085;
    const count = Math.min(Math.round(RATE * time), samples - offset);
    let seed = (frame + 1) * 47 | 0;
    let smooth = 0;
    for (let i = 0; i < count; i++) {
      const t = i / RATE;
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      const noise = seed / 2147483648;
      smooth += .12 * (noise - smooth);
      // Short fades avoid clicks from cutting the generated tones themselves.
      const ramp = Math.min(1, i / 100, (count - 1 - i) / 260);
      const hit = sound === 'brush'
        ? .13 * smooth * Math.sin(Math.PI*t/time) ** 1.8
        : sound === 'tap'
          ? (.15*Math.sin(2*Math.PI*(210*t - 135*t*t))+.085*smooth)*Math.exp(-24*t)
          : (.12*Math.sin(2*Math.PI*1180*t)+.125*noise)*Math.exp(-68*t);
      mix[offset+i] += hit*ramp;
    }
  }
  wave.write('RIFF',0); wave.writeUInt32LE(wave.length-8,4); wave.write('WAVEfmt ',8);
  wave.writeUInt32LE(16,16); wave.writeUInt16LE(1,20); wave.writeUInt16LE(1,22);
  wave.writeUInt32LE(RATE,24); wave.writeUInt32LE(RATE*2,28); wave.writeUInt16LE(2,32);
  wave.writeUInt16LE(16,34); wave.write('data',36); wave.writeUInt32LE(samples*2,40);
  for (let i=0;i<samples;i++) wave.writeInt16LE(Math.round(Math.min(.95,Math.max(-.95,mix[i]))*32767),44+i*2);
  return wave;
}

function run(name, args) {
  const result = spawnSync(name,args,{encoding:'utf8'});
  if (result.error?.code==='ENOENT') throw new Error('Install FFmpeg and ffprobe to score the finished reel.');
  if (result.status!==0 || result.error) throw new Error(result.error?.message ?? result.stderr.trim());
  return result.stdout;
}

function main() {
  const [input = 'out/CutweftShowcase.mp4', dest = 'out/CutweftShowcase-scored.mp4'] = process.argv.slice(2);
  const source = resolve(input);
  const target = resolve(dest);
  if (source===target) throw new Error('Choose a different output path; the original is preserved.');
  const sheet = JSON.parse(readFileSync(new URL('../presets/showcase-foley.json',import.meta.url),'utf8'));
  const {streams:[stream]} = JSON.parse(run('ffprobe',['-v','error','-count_frames','-select_streams','v:0','-show_entries','stream=nb_read_frames,avg_frame_rate','-of','json',source]));
  if (stream?.avg_frame_rate!=='30/1'||Number(stream.nb_read_frames)!==sheet.durationInFrames) {
    throw new Error('Use the full 35-second, 30 fps CutweftShowcase export.');
  }
  mkdirSync(dirname(target),{recursive:true});
  const temporary = mkdtempSync(resolve(tmpdir(),'cutweft-foley-'));
  try {
    const stem=resolve(temporary,'foley.wav');
    writeFileSync(stem,scoreWave(sheet));
    run('ffmpeg',['-v','error','-n','-i',source,'-i',stem,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',target]);
    console.log('Added original frame-timed SFX to '+target+'. No music or narration.');
  } finally {
    rmSync(temporary,{recursive:true,force:true});
  }
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
  try {main();} catch (error) {console.error('Showcase score: '+error.message);process.exitCode=1;}
}
