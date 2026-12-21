import {spawnSync} from 'node:child_process';
import {statSync, existsSync} from 'node:fs';
import {resolve, extname} from 'node:path';

const ffmpeg = process.env.FFMPEG || 'ffmpeg';
const ffprobe = process.env.FFPROBE || 'ffprobe';
const usage = 'Usage: audio-review.mjs check <media> | ab <picture> <mix-a> <mix-b> <review.mkv> | stems <picture> <sfx> <music> <review.mkv>';
const need = (ok, why) => { if (!ok) throw new Error(why); };
function tool(command, args) {
  const r = spawnSync(command,args,{encoding:'utf8',maxBuffer:32*1024*1024});
  if (r.error?.code === 'ENOENT') throw new Error('Install FFmpeg and ffprobe, or set FFMPEG and FFPROBE.');
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(r.stderr.trim() || command + ' failed.');
  return r;
}
function file(path) {
  const p = resolve(path);
  need(statSync(p,{throwIfNoEntry:false})?.isFile(),'Not a local file: ' + path);
  return p;
}
function inspect(path) {
  return JSON.parse(tool(ffprobe,['-v','error','-show_streams','-show_format','-of','json',path]).stdout);
}
const ff = args => tool(ffmpeg,['-nostdin','-hide_banner','-loglevel','info',...args]);
function measure(path, stream='0:a:0', seconds, gain=0) {
  const filters = seconds ? 'apad,atrim=duration='+seconds+',' : '';
  const result = ff(['-i',path,'-map',stream,'-af',filters+'volume='+gain+'dB,loudnorm=print_format=json','-f','null','-']);
  const matches = [...result.stderr.matchAll(/\{\s*"input_i"[^{}]+\}/g)];
  need(matches.length,'FFmpeg did not return loudness measurements.');
  const data = JSON.parse(matches.at(-1)[0]);
  return {integratedLufs:data.input_i,truePeakDbtp:data.input_tp};
}
try {
  const [command,...args] = process.argv.slice(2);
  if (command==='--help' && args.length===0) console.log(usage);
  else if (command==='check' && args.length===1) {
    const p = file(args[0]);
    const streams = inspect(p).streams.filter(s=>s.codec_type==='audio');
    need(streams.length,'No audio stream found.');
    console.log(JSON.stringify(streams.map((s,i)=>({track:i+1,...measure(p,'0:'+s.index)})),null,2));
  } else if (['ab','stems'].includes(command) && args.length===4) {
    const [picture,a,b] = args.slice(0,3).map(file);
    const out = resolve(args[3]);
    need(extname(out).toLowerCase()==='.mkv','Review output must be .mkv for selectable audio tracks.');
    need(!existsSync(out),'Review output already exists; choose a new path.');
    const metadata = inspect(picture);
    const video = metadata.streams.find(s=>s.codec_type==='video'&&!s.disposition?.attached_pic);
    const tag = video?.tags?.DURATION?.split(':').map(Number);
    const taggedDuration = tag?.length===3 ? tag[0]*3600+tag[1]*60+tag[2] : NaN;
    const duration = [Number(video?.duration),taggedDuration,Number(metadata.format.duration)]
      .find(value=>Number.isFinite(value)&&value>0);
    need(video && Number.isFinite(duration) && duration>0,'Picture requires a video stream with known duration.');
    const measured = [a,b].map(p => measure(p,'0:a:0',duration));
    let target=null, gains=[0,0];
    if(command==='ab') {
      const [x,y] = measured.map(m => Number(m.integratedLufs));
      const peaks = measured.map(m=>Number(m.truePeakDbtp));
      need([x,y,...peaks].every(Number.isFinite),'A/B requires two measurable mixes; use stems for silence.');
      target = Math.min(x,y,x-peaks[0]-2,y-peaks[1]-2);
      gains = [target-x,target-y];
    }
    const titles = command==='ab'?['Mix A','Mix B']:['SFX only','Music only'];
    const filter = gains.map((g,i)=>'['+(i+1)+':a:0]volume='+g+'dB,apad,atrim=duration='+duration+'[a'+i+']').join(';');
    ff(['-n','-i',picture,'-i',a,'-i',b,'-filter_complex',filter,'-map','0:'+video.index,'-map','[a0]','-map','[a1]',
      '-c:v','copy','-c:a','flac','-map_metadata','-1','-metadata:s:a:0','title='+titles[0],'-metadata:s:a:1','title='+titles[1],
      '-disposition:a:0','default','-disposition:a:1','0',out]);
    console.log(JSON.stringify({file:out,targetLufs:target,tracks:titles.map((title,i)=>({title,gainDb:gains[i],...measure(out,'0:a:'+i)}))},null,2));
  } else { console.error(usage); process.exitCode=2; }
} catch(error) { console.error(error.message); process.exitCode=1; }
