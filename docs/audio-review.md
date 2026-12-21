# Audio review

Install FFmpeg and ffprobe separately, or set `FFMPEG` and `FFPROBE` to their executable paths. Use local files with a shared timeline and audio starting at picture time zero. Quote paths containing spaces.

~~~sh
node scripts/audio-review.mjs ab picture.mp4 mix-a.wav mix-b.wav out/mix-review.mkv
node scripts/audio-review.mjs stems picture.mp4 sfx.wav music.wav out/stem-review.mkv
node scripts/audio-review.mjs check final.mp4
node --test scripts/audio-review.test.mjs
~~~

Create the output directory first. Open each review MKV in a player with audio-track switching (for example, VLC). Switch tracks at the same moment; do not compare separately encoded picture edits. The original video stream is copied, its original audio is not included, and the output has two named selectable FLAC tracks. Use a different output path for each review; existing files are not overwritten.

A/B matching measures integrated loudness over the picture interval, trims or pads each mix to that interval, then uses a fixed gain to bring both down to a common target while reserving approximately 2 dB of true-peak headroom. It remeasures the exported tracks; it does not use a limiter or alter the dynamics with compression. Silent/unmeasurable tracks are rejected in A/B mode. Use stem mode to hear SFX and music separately at their supplied levels; it does not separate a mixed file into stems. Check the actual final deliverable for integrated LUFS and true peak per audio track; an unmeasurable reading is reported as FFmpeg's string (such as `-inf`). Delivery targets depend on the destination. Short or sparse excerpts can give unstable loudness comparisons: also listen at a fixed playback level. This tool does not auto-sync input offsets or publish anything.
