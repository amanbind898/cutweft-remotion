import {spawnSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {resolve} from 'node:path';

const args = process.argv.slice(2);
const reel = args[0] === '--reel';
if (reel) args.shift();
const [input = reel ? 'out/CutweftShowcase-scored.mp4' : 'out/StudioHandoff.mp4',
  destination = reel ? 'out/showcase-review' : 'out/handoff-review'] = args;
const length = reel ? 1050 : 300;
const source = resolve(input);
const out = resolve(destination);

function run(command, args) {
  const result = spawnSync(command, args, {encoding:'utf8'});
  if (result.error?.code === 'ENOENT') throw new Error('Install FFmpeg (ffmpeg and ffprobe) to run this optional review.');
  if (result.error || result.status !== 0) throw new Error(result.error?.message ?? result.stderr.trim());
  return result.stdout;
}

try {
  const {streams:[video]} = JSON.parse(run('ffprobe', [
    '-v','error','-select_streams','v:0','-count_frames','-show_streams','-of','json', source,
  ]));
  if (!video || video.width !== 1920 || video.height !== 1080 ||
      video.avg_frame_rate !== '30/1' || Number(video.nb_read_frames) !== length) {
    throw new Error('Expected a fully decodable 1920×1080, 30 fps, '+length+'-frame export.');
  }
  const {frames} = JSON.parse(run('ffprobe', ['-v','error','-select_streams','v:0','-show_frames','-show_entries','frame=best_effort_timestamp_time','-of','json',source]));
  const start = Number(frames[0]?.best_effort_timestamp_time);
  if (frames.length !== length || !Number.isFinite(start) || frames.some((f,i)=>{
    const time = Number(f.best_effort_timestamp_time);
    return !Number.isFinite(time) || Math.abs(time-start-i/30) > .0005;
  })) throw new Error('Decoded frame timestamps do not follow a constant 30 fps cadence.');
  if (reel && (!['color_space','color_primaries','color_transfer'].every(tag=>video[tag]==='bt709'))) {
    throw new Error('Expected Rec.709 color metadata. Use npm run render:showcase.');
  }
  run('ffmpeg', ['-v','error','-xerror','-i',source,'-map','0:v:0','-f','null','-']);
  mkdirSync(out, {recursive:true});
  // A 360px-wide strip per frame makes small-screen readability issues visible.
  const checkpoints = reel ? [0,106,132,285,375,465,555,645,735,825,915,1000] : [0,65,106,124,128,132,150,211,280];
  const select = checkpoints.map(n => 'eq(n,' + n + ')').join('+');
  run('ffmpeg', ['-v','error','-y','-i',source,'-vf',
    'select=\''+select+'\',scale=360:-1,tile=3x'+(reel?'4':'3')+':padding=8:margin=8:color=0x18221f',
    '-frames:v','1','-update','1',resolve(out,'phone-sheet.png')]);
  run('ffmpeg', ['-v','error','-y','-i',source,'-vf','select=between(n\\,124\\,132)',
    '-fps_mode','vfr','-frames:v','9','-start_number','124',resolve(out,'match-%03d.png')]);
  console.log('PASS: '+length+' decoded frames at 1920×1080 / 30 fps, constant cadence. Color: '+(video.color_space??'untagged')+'.');
  console.log('Review phone-sheet.png and match-124.png through match-132.png in ' + out);
} catch (error) {
  console.error('Showcase review: ' + error.message);
  process.exitCode = 1;
}
