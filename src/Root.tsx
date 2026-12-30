import {shotcraft} from './shotcraft';
import catalog from '../presets/shots.json';
import {PlannedFilm, checkFilm} from './PlannedFilm';
import sampleFilm from '../presets/sample-film.json';
import {TypeRegister, DeltaLedger, ClaimTicket} from './EditorialShots';
import {Composition, Folder} from 'remotion';
import editorial from '../presets/editorial.json';
import compact from '../presets/compact.json';
import handoff from '../presets/studio-handoff.json';
import {StudioHandoff, HANDOFF_FPS, HANDOFF_FRAMES} from './StudioHandoff';
import {CardStackToFan, CARD_FRAMES, CARD_FPS} from './CardStackToFan';
import {CutweftShowcase, SHOWCASE_FRAMES, SHOWCASE_FPS} from './CutweftShowcase';
import {
  EffectDemo, EffectsGallery, EFFECT_DEMOS, EFFECT_FPS, EFFECT_DEMO_FRAMES,
  EFFECT_GALLERY_FRAMES, effectDemoDefaults, effectGalleryDefaults,
} from './EffectsGallery';

export const Root = () => (
  <>
    <Composition id="CardStackToFan" component={CardStackToFan} defaultProps={editorial}
      durationInFrames={CARD_FRAMES} fps={CARD_FPS} width={1920} height={1080} />
    <Composition id="CardStackToFanCompact" component={CardStackToFan} defaultProps={compact}
      durationInFrames={CARD_FRAMES} fps={CARD_FPS} width={1920} height={1080} />
    <Composition id="StudioHandoff" component={StudioHandoff} defaultProps={handoff}
      durationInFrames={HANDOFF_FRAMES} fps={HANDOFF_FPS} width={1920} height={1080} />
    <Composition id="CutweftShowcase" component={CutweftShowcase}
      durationInFrames={SHOWCASE_FRAMES} fps={SHOWCASE_FPS} width={1920} height={1080} />
    <Composition id="EffectsGallery" component={EffectsGallery} defaultProps={effectGalleryDefaults}
      durationInFrames={EFFECT_GALLERY_FRAMES} fps={EFFECT_FPS} width={1920} height={1080} />
    <Composition id="PlannedFilm" component={PlannedFilm} defaultProps={sampleFilm} fps={30}
      width={1920} height={1080} durationInFrames={sampleFilm.durationFrames}
      calculateMetadata={({props}) => {checkFilm(props); return {durationInFrames:props.durationFrames};}}/>
    <Folder name="Adapted-motion-studies">
      {Array.from(new Set(catalog.filter(row => shotcraft[row.id]).map(row => row.category))).map(category =>
        <Folder key={category} name={category}>
          {catalog.filter(row => row.category === category && shotcraft[row.id]).map(row =>
            <Composition key={row.id} id={row.id} component={shotcraft[row.id]} durationInFrames={row.durationFrames}
              width={1920} height={1080} fps={30}/>)}
        </Folder>)}
    </Folder>
    <Folder name="Editorial">
      <Composition id="TypeRegister" component={TypeRegister} defaultProps={{word:'PROOF'}} durationInFrames={90} fps={30} width={1920} height={1080}/>
      <Composition id="DeltaLedger" component={DeltaLedger} defaultProps={{before:420,after:170}} durationInFrames={105} fps={30} width={1920} height={1080}/>
      <Composition id="ClaimTicket" component={ClaimTicket} defaultProps={{ticket:'JOB 042'}} durationInFrames={90} fps={30} width={1920} height={1080}/>
    </Folder>
    <Folder name="Effects">
      {EFFECT_DEMOS.map(({id,compositionId}) => (
        <Composition key={id} id={compositionId} component={EffectDemo}
          defaultProps={{...effectDemoDefaults,effect:id}}
          durationInFrames={EFFECT_DEMO_FRAMES} fps={EFFECT_FPS} width={1920} height={1080} />
      ))}
    </Folder>
  </>
);
