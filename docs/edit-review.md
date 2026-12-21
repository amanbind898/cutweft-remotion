# Editing review

Run from the repository root. Node is required; the video commands also need FFmpeg and ffprobe on PATH.

```sh
node scripts/edit-review.mjs check docs/examples/edit-map.json
node scripts/edit-review.mjs rehearse docs/examples/edit-map.json
node scripts/edit-review.mjs pace out/cut.mp4
node scripts/edit-review.mjs sheet out/cut.mp4 out/contact.png
node scripts/edit-review.mjs compare out/before.mp4 out/after.mp4 3.5 out/compare.png
node scripts/edit-review.mjs compare-video out/before.mp4 out/after.mp4 3.5 2 out/compare.mp4
node --test scripts/edit-review.test.mjs
```

The map uses a single integer FPS and half-open frame intervals: start is included and end is excluded. Shots, titles and narration must be ordered and cannot overlap within their own track; effects may overlap. Give every cue a label. The rehearsal prints exact on-screen reading and narration windows, leaving gaps visible. The 180 words/minute check is a rough whitespace-based estimate, not a measurement of your recorded take. Speak and time multilingual lines yourself.

Pace reports near-static video lasting at least one second, with no audio analysis. Intentional holds may be good; low-motion noise can also hide a hold. Treat flags as passages to review, not an artistic verdict. The contact sheet samples up to 12 stills distributed across the video; both comparisons use the same time for both clips, with A on the left. Compare aligned cuts; different start offsets are not corrected. The video comparison is silent at 30 fps so you can judge motion without the mix. Neither comparison overwrites an existing output.
