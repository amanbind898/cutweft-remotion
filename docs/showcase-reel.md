# Cutweft Showcase: 35 seconds

This reel is an editable native Remotion composition, not an editor plugin. It has no external media dependencies beyond the existing original Studio capture. Render `npm run render:showcase`; if FFmpeg is installed, `npm run score:showcase` makes a second copy with original synthesized foley. FFmpeg never changes the video frames or overwrites an existing export. Use `npm run review:showcase` to verify cadence and Rec.709 tags and check the phone-size storyboard.

| Time | Subject | What to inspect |
| --- | --- | --- |
| 00:00–00:08 | Actual Studio playhead and card animation | The preview grows from the Studio interface into the same native pose. |
| 00:08–00:11 | Pixelated match cut | Lose detail at the cut, regain it on the new artwork. |
| 00:11–00:14 | Advancing mask reveal | Follow the edge of the reveal, not a second headline. |
| 00:14–00:17 | Split open | Look where the opening first exposes the new layer. |
| 00:17–00:20 | Staggered bands | Read the stagger as a single transition. |
| 00:20–00:23 | Ink morph | Follow one mark through both shapes. |
| 00:23–00:26 | Focus shift | Check that the intended subject gets the sharpest detail. |
| 00:26–00:29 | Passing images | Watch the contrast between the near and far cards. |
| 00:29–00:32 | Contact lighting | The light should lead back to where the shapes meet. |
| 00:32–00:35 | Cutweft signature | A quiet, legible end hold. |

Run `npm run edit -- rehearse docs/examples/showcase-edit-map.json` for the reel’s timed on-screen text.

Composition: [CutweftShowcase.tsx](../src/CutweftShowcase.tsx). SFX: [cue sheet](../presets/showcase-foley.json) and [original sound generator](../scripts/score-showcase.mjs). Source terms: [third-party notices](third-party.md).

Try one change first: in Studio, open **StaggeredBands**, switch the palette, then render that single composition. This keeps the same timing and motion, making the new art direction easier to judge. Before finishing your own edit, compare it muted at phone width, then listen only for the cues. Don't add a sound to every moving element.
