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
