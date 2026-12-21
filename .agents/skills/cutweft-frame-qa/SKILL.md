---
name: cutweft-frame-qa
description: Check visual and audio cue timing in a Remotion composition using decoded frames and exact frame indices.
---

# Frame review before export

1. Confirm the composition ID, frame rate and intended duration with npm run compositions. Use zero-based frame numbers.
2. Identify one frame on each side of a cue, plus a held frame. For the card demo, check 50/51 (change of headline), 108 (held fan), 167/168 (return begins), and 239 (last visible frame).
3. Capture the held frame with npm run proof:card. For other frames use npx remotion still src/index.ts CardStackToFan out/check.png --frame=51 --scale=0.5. Look at the resulting still at 390 pixels wide for clipping, readability and accidental overlap.
4. If the composition uses audio, compare the cue's audible onset with the decoded frame, leaving headroom. An audio layer's start does not guarantee its waveform starts immediately.
5. Render using the native CLI only after the stills show the intended transitions.
6. If this export is expected to contain audio, measure the delivery audio of the exported file after export: run `ffmpeg -i <delivery>.mp4 -vn -af ebur128=framelog=verbose:peak=true -f null -` and read the Summary `I` and `True Peak` (`Peak`). Accept -14 LUFS ±2 with true peak ≤ -1 dBTP. A silent track reads I -70.0 LUFS with true peak -inf: that is a failed render, not a pass. A missing audio stream fails the check the same way. Fix the audio and re-render. If the mix is outside the window, correct it with two-pass loudnorm using `I=-14:TP=-1:LRA=7` in both passes (measure with `loudnorm=I=-14:TP=-1:LRA=7:print_format=json`, then apply with the measured values, the same targets and `linear=true`) and re-measure, and only deliver once the re-measured file passes.
