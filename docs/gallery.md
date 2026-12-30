# Motion gallery

Open the local browser gallery using `npm run gallery` after `npm ci` (defaults to http://127.0.0.1:4173). This is a discovery and assembly surface, not a separate editor. The single selected animation plays directly from the same Remotion source used in Studio. Posters were rendered using `npm run proof:catalog`.

- Search by shot ID, category or description, or filter by category.
- Select a shot, play it, scrub, or inspect its source. Copy its exact ID or shareable hash link.
- Add shots, reorder or remove them, and export the JSON plan. Open native Studio: `npx remotion studio src/index.ts --props=cutweft-plan.json`. Select PlannedFilm.
- Native authored shots use props. Cutweft-branded adapted demos are Apache-2.0 reference implementations and require source-level edits; see [credit and licenses](third-party.md). Demo UI and sample metrics are illustrative, not claims about Cutweft features.
- `npm run build:gallery` produces the complete static site at `out/gallery` with local fonts, posters and public textures. Serve it over HTTP(S), not file://. No API credentials, analytics, external media, or public deployment are required.

## Quality gate
Run `npm run typecheck`, `npm run test:shots`, `npm run test:workflow`, `npm run test:production`, and `npm run build:gallery`. Use `npm run proof:catalog` for full screenshot QA after shared demo changes. GitHub CI samples native compositions on pull requests and feature pushes.

Keep the existing composition IDs compatible when updating artwork. After a successful full proof audit run `python scripts/refresh-gallery.py` (Pillow required) to copy all actual posters and regenerate the category sheets. If a failed shot is repaired, run `npm run proof:catalog -- <failed IDs>` then `python scripts/refresh-gallery.py --include-retry`; this requires exact matching passed retry IDs. The static build validates a poster for each catalog ID.

## Public MP4 showcase

`npm run render:previews` renders each current native shot at 960×540, 30 fps, H.264/yuv420p, no sound. Render a subset with `npm run render:previews -- TypeRegister ScTypeAndFilter`, or a shard with `npm run render:previews -- --shard 1/8`. FFprobe must be on PATH (or set FFPROBE). Each video must match its exact catalog duration and a 6 MiB per-clip budget; a checksum record ties it to the rendered file. No copied upstream preview media is used. Generated clips stay out of Git.

The local static build includes whichever verified, current previews are available. `npm run build:gallery -- --require-previews` refuses to publish with any missing clip and enforces 800 MiB site size. The grid plays only visible videos; pause previews globally, use reduced-motion or data-saver preferences, or choose an editable live Remotion playback in the inspector.

For the public repository, enable **Settings → Pages → Source: GitHub Actions**. The Publish motion showcase workflow runs on main, uses eight independent shards on standard GitHub-hosted runners, verifies all previews, assembles the site artifact, and deploys through GitHub Pages. On a pull request, CI renders only two sample previews. No API keys or paid server are needed. Pages limits and bandwidth still apply: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits .

### Incremental preview rendering

The first run renders all missing previews. Each subsequent render checks an exact native source fingerprint, media checksum, and FFprobe metadata; unchanged clips are reused without launching Chromium. Individual shot-source changes invalidate only their dependent compositions; shared registration, package, renderer, preset or public assets changes conservatively invalidate relevant/all clips. The dependency closure is derived from esbuild's local source graph, and dynamic imports fall back to hashing all source code. Gallery-only layout changes reuse matching clips. Pass `--force` to deliberately render a selected shot again.

GitHub Actions restores a previous cache per stable ID-hashed shard even if the new commit changed the cache key. Verified clips are reused and only missing/stale/corrupt clips rerender. Caches are an optimization, not permanent storage. If GitHub evicts one, CI can restore unchanged MP4s from the last published gallery by source fingerprint, SHA-256 and FFprobe validation; a missing, changed or corrupted clip is rendered from source. The first deployment (no previous gallery) renders all missing shots. The published gallery must remain accessible for this fallback; if it is not, only unavailable clips are rendered. No third-party write credentials are needed and no video files enter Git history.
