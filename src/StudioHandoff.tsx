import {AbsoluteFill, Easing, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import editorial from '../presets/editorial.json';
import {CardStackToFan} from './CardStackToFan';

export const HANDOFF_FPS = 30;
export const HANDOFF_FRAMES = 300;
const WIDTH = 1920;
const HEIGHT = 1080;
const TAKE_FRAMES = 72;
const ANCHOR_FRAME = 108;
const MATCH_FRAME = 128;
const END_CARD = 252;
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;

export type HandoffProps = {
  /** Local recordings inside public/ only; never use a signed-in desktop. */
  capture: string;
  viewport: {width: number; height: number};
  preview: {x: number; y: number; width: number; height: number};
};

export function StudioHandoff({capture, viewport, preview}: HandoffProps) {
  const frame = useCurrentFrame();
  const camera = interpolate(frame, [64, MATCH_FRAME], [0, 1], {
    ...clamp, easing: Easing.inOut(Easing.cubic),
  });
  const startScale = WIDTH / viewport.width;
  const scale = interpolate(camera, [0, 1], [startScale, WIDTH / preview.width]);
  // Track the same point: the optical center of the actual preview, not the browser window.
  const previewCenterX = preview.x + preview.width / 2;
  const previewCenterY = preview.y + preview.height / 2;
  const screenCenterX = interpolate(camera, [0, 1], [previewCenterX * startScale, WIDTH / 2]);
  const screenCenterY = interpolate(camera, [0, 1], [previewCenterY * startScale, HEIGHT / 2]);
  const x = screenCenterX - scale * previewCenterX;
  const y = screenCenterY - scale * previewCenterY;
  const mix = interpolate(frame, [MATCH_FRAME - 4, MATCH_FRAME + 4], [1, 0], clamp);
  // Keep the fan still long enough to read before resuming its original beat.
  const playback = Math.min(230, ANCHOR_FRAME + Math.max(0, frame - 139));
  const cardReveal = interpolate(frame, [END_CARD, END_CARD + 22], [0, 1], {
    ...clamp, easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{background:'#f4f2e7',overflow:'hidden',fontFamily:'Inter Variable, Arial, sans-serif'}}>
      <Sequence name="Editable Remotion composition" from={0} durationInFrames={HANDOFF_FRAMES}>
        <Freeze frame={playback}><CardStackToFan {...editorial}/></Freeze>
      </Sequence>
      <Sequence name="Recorded Studio → match cut" from={0} durationInFrames={MATCH_FRAME + 4}>
        <AbsoluteFill style={{opacity:mix}}>
          <div style={{position:'absolute',left:x,top:y,width:viewport.width,height:viewport.height,
            transformOrigin:'0 0',transform:'scale('+scale+')'}}>
            <Freeze frame={Math.min(frame, TAKE_FRAMES - 1)}>
              <OffthreadVideo src={staticFile(capture)} muted style={{width:'100%',height:'100%',display:'block'}}/>
            </Freeze>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence name="Showcase end card" from={END_CARD} durationInFrames={HANDOFF_FRAMES-END_CARD}>
        <AbsoluteFill style={{background:'#17372e',color:'#f5f1de',justifyContent:'center',alignItems:'center',
          opacity:cardReveal}}>
          <div style={{textAlign:'center',transform:'translateY('+ (1-cardReveal)*30 +'px)'}}>
            <div style={{fontSize:30,fontWeight:690,letterSpacing:7,color:'#cfe299'}}>CUTWEFT / REMOTION</div>
            <div style={{fontSize:112,letterSpacing:-7,fontWeight:790,marginTop:18}}>From edit to motion.</div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
}
