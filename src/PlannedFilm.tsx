import {shotcraft} from './shotcraft';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {TypeRegister, DeltaLedger, ClaimTicket} from './EditorialShots';
import {CardStackToFan} from './CardStackToFan';
import {EffectDemo, EFFECT_DEMOS} from './EffectsGallery';
import editorial from '../presets/editorial.json';
import compact from '../presets/compact.json';
import catalog from '../presets/shots.json';

type Shot = {label: string; compositionId: string; start: number; end: number; props?: Record<string, unknown>};
type Caption = {text: string; start: number; end: number};
type Sound = {file: string; start: number; end: number; volume?: number};
export type FilmProps = {
  fps: number; durationFrames: number; shots: Shot[]; captions?: Caption[]; sounds?: Sound[];
};

export function checkFilm(plan: FilmProps) {
  if (plan.fps !== 30 || !Number.isSafeInteger(plan.durationFrames) || plan.durationFrames < 1 ||
      !Array.isArray(plan.shots) || !plan.shots.length) throw Error('Expected a 30 fps plan with at least one shot.');
  const inBounds = (cue: {start: number; end: number}) => Number.isSafeInteger(cue.start) &&
    Number.isSafeInteger(cue.end) && cue.start >= 0 && cue.end > cue.start && cue.end <= plan.durationFrames;
  let cursor = 0;
  for (const s of plan.shots) {
    const recipe = catalog.find(item => item.id === s.compositionId);
    if (!recipe || !inBounds(s) || s.start !== cursor || s.end-s.start > recipe.durationFrames)
      throw Error('Check the composition ID, contiguous frame ranges and native duration at '+s.label);
    if (Object.hasOwn(shotcraft, s.compositionId) && Object.keys(s.props ?? {}).length)
      throw Error('Imported Shotcraft demos use source-level customization, not plan props: '+s.compositionId);
    cursor = s.end;
  }
  if (cursor !== plan.durationFrames) throw Error('The last shot must end at durationFrames.');
  let captionEnd = 0;
  for (const c of plan.captions ?? []) {
    if (!inBounds(c) || c.start < captionEnd || !c.text?.trim()) throw Error('Invalid caption or overlapping reading windows.');
    captionEnd = c.end;
  }
  for (const c of plan.sounds ?? []) {
    if (!inBounds(c) || !c.file || /^(?:[a-z]+:|[/\\])|(?:^|[/\\])\.\.(?:[/\\]|$)/i.test(c.file) ||
      !Number.isFinite(c.volume ?? 1) || (c.volume ?? 1)<0 || (c.volume ?? 1)>1)
      throw Error('Sounds require a public-relative file, valid frames and volume between 0 and 1.');
  }
}

function ShotView({shot}: {shot: Shot}) {
  const props = shot.props ?? {};
  const upstream = Object.hasOwn(shotcraft, shot.compositionId) && shotcraft[shot.compositionId];
  if (upstream) {const Shot = upstream; return <Shot/>;}
  switch (shot.compositionId) {
    case 'TypeRegister': return <TypeRegister {...props}/>;
    case 'DeltaLedger': return <DeltaLedger {...props}/>;
    case 'ClaimTicket': return <ClaimTicket {...props}/>;
    case 'CardStackToFan': return <CardStackToFan {...editorial} {...props}/>;
    case 'CardStackToFanCompact': return <CardStackToFan {...compact} {...props}/>;
    default: {
      const effect = EFFECT_DEMOS.find(item => item.compositionId === shot.compositionId);
      if (!effect) throw Error('Unknown shot: '+shot.compositionId);
      return <EffectDemo {...props} effect={effect.id}/>;
    }
  }
}

export function PlannedFilm({shots, captions = [], sounds = []}: FilmProps) {
  return <AbsoluteFill style={{background:'#172824'}}>
    {shots.map(s => <Sequence key={s.start} name={s.label} from={s.start} durationInFrames={s.end-s.start}>
      <ShotView shot={s}/>
    </Sequence>)}
    {captions.map(c => <Sequence key={c.start} name={c.text} from={c.start} durationInFrames={c.end-c.start}>
      <div style={{position:'absolute',bottom:48,left:'10%',width:'80%',textAlign:'center',font:'600 44px Inter Variable, sans-serif',color:'white'}}>
        <span style={{background:'#162721',padding:'6px 16px',boxDecorationBreak:'clone'}}>{c.text}</span>
      </div>
    </Sequence>)}
    {sounds.map((s,i) => <Sequence key={i} name={s.file} from={s.start} durationInFrames={s.end-s.start}>
      <Audio src={staticFile(s.file)} volume={s.volume ?? 1}/>
    </Sequence>)}
  </AbsoluteFill>;
}
