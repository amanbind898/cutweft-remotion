# Make a film from a shot plan

From the repository root, after npm ci:

~~~sh
npm run --silent shots -- plan TypeRegister DeltaLedger --out my-film.json
npx remotion studio src/index.ts --props=my-film.json
~~~

Select **PlannedFilm**. The generator writes UTF-8 JSON and preserves an existing file. To try a finished example, use presets/sample-film.json instead. Each shot receives its own frame zero. A shorter end trims its tail; ranges are contiguous, start-inclusive and end-exclusive. Adjust durationFrames to the end of the final shot after trimming.

Set an optional props object on a native Cutweft shot to override that component's defaults. Imported Sc-prefixed Shotcraft demos are fixed-configuration examples: edit their TSX/fixture source to customize the content; nonempty plan props on these demos are rejected rather than silently ignored. See presets/sample-film.json for a custom headline, compared values and a timed caption. Captions are screen-space, independent of camera movement. Sounds are optional and may overlap. For example, with a user-owned public/audio/tick.wav, a sounds entry of {"file":"audio/tick.wav","start":90,"end":103,"volume":0.3} plays the beginning of the clip at frame 90. The proofFrame fields from the generator are suggestions for review; update those when rearranging shots.

After script approval, make a short proof with a frame range inside your plan:

~~~sh
npx remotion render src/index.ts PlannedFilm out/proof.mp4 --props=my-film.json --frames=0-89
~~~

After creator approval of the preview, render the full cut:

~~~sh
npx remotion render src/index.ts PlannedFilm out/my-film.mp4 --props=my-film.json
~~~

The supplied catalog runs at 1920x1080 and 30 fps. An unknown ID, a gap, an overlapping caption, or a shot longer than its source duration is rejected during composition metadata resolution. Render the draft with its assets available locally before delivery.
