import {Composition} from 'remotion';
import editorial from '../presets/editorial.json';
import compact from '../presets/compact.json';
import {CardStackToFan, CARD_FRAMES, CARD_FPS} from './CardStackToFan';

export const Root = () => (
  <>
    <Composition id="CardStackToFan" component={CardStackToFan} defaultProps={editorial}
      durationInFrames={CARD_FRAMES} fps={CARD_FPS} width={1920} height={1080} />
    <Composition id="CardStackToFanCompact" component={CardStackToFan} defaultProps={compact}
      durationInFrames={CARD_FRAMES} fps={CARD_FPS} width={1920} height={1080} />
  </>
);
