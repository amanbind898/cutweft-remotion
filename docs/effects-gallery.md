# Native Remotion effects gallery

Eight original vector examples. They run in Remotion Studio and in the CLI without another editor, plugin, web service, font download, or media file. They are editable examples, not preset filters you install globally.

```bash
npm ci
npm run dev
# Choose EffectsGallery or any effect under Effects in the Studio sidebar.

npx remotion render src/index.ts EffectsGallery out/EffectsGallery.mp4
npx remotion still src/index.ts InkMorph out/InkMorph.png --frame=39 --scale=0.5
```

All examples are 1920×1080 at 30 fps. Each holds a readable opening and ending around its moving beat. Frames are zero-based; the combined gallery is 720 frames (24 seconds), with one native Sequence per effect.

| Studio composition | Recipe | Start–end movement (local frames) | Check frame |
| --- | --- | --- | ---: |
| PixelatedMatchCut | Keep the subject aligned, coarsen a sampled grid into the cut, then resolve the image. | 28–56; cut at 42 | 42 |
| AdvancingMaskReveal | Translate a slanted clipping edge over two locked layers. | 13–64 | 39 |
| SplitOpen | Translate the two clipped halves in opposite directions on a shared seam. | 14–62 | 38 |
| StaggeredBands | Clip seven horizontal rows and alternate their incoming direction. Offset each by three frames. | 12–58 | 35 |
| InkMorph | Animate the radius and curved lobes of a closed SVG contour used as a matte. | 10–67 | 39 |
| FocusShift | Swap the blur depth of near and far planes without zooming to a new subject. | 17–59 | 41 |
| PassingImages | Move separately composited prints, scaling and changing draw order according to their distance from center. | 13–67 | 43 |
| ContactLighting | Ease a puck into the surface, move the shadow with it and bloom the light at contact. | 10–78; contact at 52 | 56 |

## Put one in your own composition

Use a native `Sequence`; its local frame drives the effect. Pass `showLabels={false}` for just the artwork. Keep the decorative gallery label outside your edit if your own title does the job.

```tsx
import {Sequence} from 'remotion';
import {EffectDemo, EFFECT_DEMO_FRAMES} from './EffectsGallery';

<Sequence from={120} durationInFrames={EFFECT_DEMO_FRAMES} name="Ink reveal">
  <EffectDemo effect="ink-morph" palette="midnight" showLabels={false} />
</Sequence>
```

Edit the artwork colors in `src/effects/artwork.tsx` and cue frames in `src/effects/motion.tsx`. The demo uses generated SVG patterns and shapes written for this repo; it contains no third-party footage, sound, or implementation. For a custom footage reveal, replace the appropriate artwork layer with your own framed media. For Pixelated Match Cut, the built-in low-resolution tiles sample the original vector scene's silhouette; custom media needs its own pixel layer.

Run `npm run typecheck` and `npm run compositions` after adding a new effect. Check a still just before and after its main cue and review both at a 390-pixel display width. In Contact Lighting, frame 52 is the contact, not the maximum glow; place any impact sound on 52 or omit it.
