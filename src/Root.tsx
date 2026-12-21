import {Composition} from 'remotion';
import editorial from '../presets/editorial.json';
import compact from '../presets/compact.json';
import handoff from '../presets/studio-handoff.json';
import {StudioHandoff, HANDOFF_FPS, HANDOFF_FRAMES} from './StudioHandoff';
import {CardStackToFan, CARD_FRAMES, CARD_FPS} from './CardStackToFan';

export const Root = () => (
  <>
    <Composition id="CardStackToFan" component={CardStackToFan} defaultProps={editorial}
      durationInFrames={CARD_FRAMES} fps={CARD_FPS} width={1920} height={1080} />
    <Composition id="CardStackToFanCompact" component={CardStackToFan} defaultProps={compact}
      durationInFrames={CARD_FRAMES} fps={CARD_FPS} width={1920} height={1080} />
    <Composition id="StudioHandoff" component={StudioHandoff} defaultProps={handoff}
      durationInFrames={HANDOFF_FRAMES} fps={HANDOFF_FPS} width={1920} height={1080} />
  </>
);
