# Studio handoff

**StudioHandoff** is a 10-second, 30 fps Remotion motion study. It starts in the real local Remotion Studio, zooms into the preview, and hands that exact card pose to an editable Remotion composition. There is no voice, music, terminal montage, or mocked UI.

| Frames | What to look at |
| --- | --- |
| 0–71 | Studio's timeline and preview show the five-card fan opening. |
| 64–132 | The camera follows the preview's center until the preview fills the frame. The recorded frame and matching native frame briefly overlap. |
| 132–251 | The native animation holds on the readable fan before the cards close. |
| 252–299 | The brand card fades up. |

Run it:

```sh
npm ci
npm run dev
npm run render:handoff
```

The source take in `public/showcase/studio-card-fan.mp4` was captured from the local Cutweft project using the real Studio interface. Its 72 frames progress from source frame 37 to frame 108. The capture and native result use the editorial preset. The browser toolbar and account data are not part of the capture. The Remotion interface retains Remotion's own terms and branding.

To adapt this to another take, change the capture path, viewport dimensions and visible 16:9 preview bounds in `presets/studio-handoff.json`. Keep the viewport at 16:9. In `src/StudioHandoff.tsx`, set the number of recorded frames and anchor frame to match your take. Use matching artwork and props on both sides. A preview window scaled from a recording isn't the final visual; the matching native composition is.

**Review gates:** Play muted at a phone-sized width. Inspect frames 124, 128 and 132 at full size for a composition shift, cropping or a flash; then check the card copy at 150 and the end card at 280. Confirm the export has 300 frames at 30 fps. With FFmpeg and ffprobe installed, `npm run review:handoff` verifies the decode and produces a phone-width contact sheet plus all nine full-resolution transition frames under `out/handoff-review/`. The review is optional and the render does not depend on it.

Creative reference: [Cinetic's published edit map](https://github.com/Leonxlnx/cinetic/blob/main/examples/launch/README.md) inspired the subject-led handoff and room for the result to read. No Cinetic code, music, or footage is bundled.
