import {useId} from 'react';
import type {ComponentType} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {PALETTES, type PaletteName} from './effects/artwork';
import {AdvancingMaskReveal, ContactLighting, FocusShift, InkMorph, PassingImages,
  PixelatedMatchCut, SplitOpen, StaggeredBands} from './effects/motion';

export const EFFECT_FPS = 30;
export const EFFECT_DEMO_FRAMES = 90;
export const EFFECT_WIDTH = 1920;
export const EFFECT_HEIGHT = 1080;

export const EFFECT_DEMOS = [
  {id:'pixelated-match-cut', compositionId:'PixelatedMatchCut', title:'Pixelated Match Cut', description:'The sun stays fixed while the image breaks into blocks.'},
  {id:'advancing-mask-reveal', compositionId:'AdvancingMaskReveal', title:'Advancing Mask Reveal', description:'A moving edge uncovers the shot underneath.'},
  {id:'split-open', compositionId:'SplitOpen', title:'Split Open', description:'Both halves pull away from the same seam.'},
  {id:'staggered-bands', compositionId:'StaggeredBands', title:'Staggered Bands', description:'Alternating strips slide in, then lock into one image.'},
  {id:'ink-morph', compositionId:'InkMorph', title:'Ink Morph', description:'An irregular ink contour grows into a full-frame reveal.'},
  {id:'focus-shift', compositionId:'FocusShift', title:'Focus Shift', description:'Focus moves from the brass arch to the ceramic disk.'},
  {id:'passing-images', compositionId:'PassingImages', title:'Passing Images', description:'Three prints cross the frame at different depths.'},
  {id:'contact-lighting', compositionId:'ContactLighting', title:'Contact Lighting', description:'Light blooms where the puck touches the surface.'},
] as const;

export type EffectId = typeof EFFECT_DEMOS[number]['id'];
export type EffectsGalleryProps = {palette?: PaletteName; showLabels?: boolean};
export type EffectDemoProps = EffectsGalleryProps & {effect: EffectId};
export const EFFECT_GALLERY_FRAMES = EFFECT_DEMO_FRAMES * EFFECT_DEMOS.length;
export const effectGalleryDefaults: EffectsGalleryProps = {palette:'paper',showLabels:true};
export const effectDemoDefaults: EffectDemoProps = {...effectGalleryDefaults,effect:'pixelated-match-cut'};

type VisualProps={frame: number; p: typeof PALETTES.paper; uid: string};
const VISUALS: Record<EffectId,ComponentType<VisualProps>> = {
  'pixelated-match-cut':PixelatedMatchCut,'advancing-mask-reveal':AdvancingMaskReveal,
  'split-open':SplitOpen,'staggered-bands':StaggeredBands,'ink-morph':InkMorph,
  'focus-shift':FocusShift,'passing-images':PassingImages,'contact-lighting':ContactLighting,
};

/** One independent demonstration; when embedded, supply a 90-frame Sequence. */
export function EffectDemo({effect, palette='paper', showLabels=true}: EffectDemoProps) {
  const id=useId().replace(/[^A-Za-z0-9_-]/g,'_');
  const frame=useCurrentFrame();
  const p=PALETTES[palette] ?? PALETTES.paper;
  const index=EFFECT_DEMOS.findIndex(entry=>entry.id===effect);
  const beat=EFFECT_DEMOS[index];
  if (!beat) throw new Error(`Unknown Cutweft effect: ${effect}`);
  const Artwork=VISUALS[effect];
  if(!showLabels) return (
    <AbsoluteFill style={{overflow:'hidden',background:p.paper}}>
      <Artwork frame={frame} p={p} uid={`effect-${id}`}/>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{overflow:'hidden',background:p.matte,color:p.ink,
      fontFamily:'Inter Variable, Arial, sans-serif',fontVariantNumeric:'tabular-nums'}}>
      <div style={{position:'absolute',left:112,right:112,top:46,display:'flex',alignItems:'baseline',justifyContent:'space-between',gap:56}}>
        <div style={{display:'flex',alignItems:'baseline',gap:29,whiteSpace:'nowrap'}}>
          <span style={{color:p.softInk,fontSize:30,fontWeight:720,letterSpacing:'0.075em'}}>CUTWEFT / EFFECTS</span>
          <span style={{fontSize:60,fontWeight:740,letterSpacing:'-0.045em',lineHeight:1}}>{beat.title}</span>
        </div>
        <div style={{color:p.softInk,fontSize:27,fontWeight:680,letterSpacing:'0.055em'}}>
          {String(index+1).padStart(2,'0')} / {String(EFFECT_DEMOS.length).padStart(2,'0')}
        </div>
      </div>
      <div style={{position:'absolute',left:112,right:112,top:120,bottom:94,overflow:'hidden',
        borderRadius:21,border:`2px solid ${p.line}`,background:p.paper,
        boxShadow:'0 14px 35px #14261d17'}}>
        <Artwork frame={frame} p={p} uid={`effect-${id}`}/>
      </div>
      <div style={{position:'absolute',left:113,right:113,bottom:28,display:'flex',alignItems:'center',gap:32,
        justifyContent:'space-between',color:p.softInk,fontSize:37,fontWeight:540,letterSpacing:'-.015em'}}>
        <span>{beat.description}</span>
        <span style={{display:'flex',gap:9,flexShrink:0}}>
          {EFFECT_DEMOS.map((entry,i)=><span key={entry.id} style={{width:i===index?34:12,height:5,
            borderRadius:4,background:i===index?p.ink:p.softInk,opacity:i===index?1:.36}}/>)}
        </span>
      </div>
    </AbsoluteFill>
  );
}

/** Full gallery in native Sequence tracks so each effect can be scrubbed independently. */
export function EffectsGallery({palette='paper',showLabels=true}: EffectsGalleryProps) {
  return <AbsoluteFill>
    {EFFECT_DEMOS.map(({id,title},i)=><Sequence key={id} name={title} from={i*EFFECT_DEMO_FRAMES}
      durationInFrames={EFFECT_DEMO_FRAMES}><EffectDemo effect={id} palette={palette} showLabels={showLabels}/></Sequence>)}
  </AbsoluteFill>;
}
