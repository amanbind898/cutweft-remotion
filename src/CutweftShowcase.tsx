import {AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {EffectsGallery, EFFECT_GALLERY_FRAMES} from './EffectsGallery';
import {StudioHandoff} from './StudioHandoff';
import handoff from '../presets/studio-handoff.json';

const OPENING_FRAMES = 240;
const CLOSE_FRAMES = 90;
export const SHOWCASE_FPS = 30;
export const SHOWCASE_FRAMES = OPENING_FRAMES + EFFECT_GALLERY_FRAMES + CLOSE_FRAMES;

function Signature() {
  const frame = useCurrentFrame();
  const enter = interpolate(frame,[0,15],[0,1],{
    easing:Easing.out(Easing.cubic),extrapolateLeft:'clamp',extrapolateRight:'clamp',
  });
  return (
    <AbsoluteFill style={{background:'#f4efe1',color:'#182d26',fontFamily:'Inter Variable, Arial, sans-serif',
      padding:'104px 120px',justifyContent:'center'}}>
      <div style={{position:'absolute',left:120,right:120,top:92,borderTop:'2px solid #183c30',
        paddingTop:28,fontWeight:720,fontSize:27,letterSpacing:5,display:'flex',justifyContent:'space-between'}}>
        <span>CUTWEFT</span><span style={{color:'#496456'}}>MOTION STUDIES / 01–08</span>
      </div>
      <div style={{alignSelf:'start',opacity:enter,transform:'translateY('+Math.round(28*(1-enter))+'px)'}}>
        <div style={{fontSize:145,lineHeight:.96,fontWeight:760,letterSpacing:-10}}>Make the cut.<br/>Keep the code.</div>
        <div style={{fontSize:39,fontWeight:510,marginTop:52,color:'#35584a'}}>Eight editable effects. Native Remotion.</div>
      </div>
      <div style={{position:'absolute',right:135,bottom:105,display:'flex',gap:8}}>
        {[0,1,2,3,4,5,6,7].map(i=><span key={i} style={{display:'block',width:19,height:19,background:i===7?'#bfdb71':'#214839'}}/>)}
      </div>
    </AbsoluteFill>
  );
}

export function CutweftShowcase() {
  return (
    <AbsoluteFill style={{background:'#f4efe1'}}>
      <Sequence from={0} durationInFrames={OPENING_FRAMES} name="Real Studio → native render">
        <StudioHandoff {...handoff}/>
      </Sequence>
      <Sequence from={OPENING_FRAMES} durationInFrames={EFFECT_GALLERY_FRAMES} name="Eight editable effects">
        <EffectsGallery palette="paper" showLabels/>
      </Sequence>
      <Sequence from={OPENING_FRAMES+EFFECT_GALLERY_FRAMES} durationInFrames={CLOSE_FRAMES} name="Cutweft signature">
        <Signature/>
      </Sequence>
    </AbsoluteFill>
  );
}
