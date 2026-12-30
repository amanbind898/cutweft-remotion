# Cutweft

Cutweft is the repo name. Use native Remotion compositions, tooling and rendering; do not introduce a wrapper or custom editor.

- For a new video, read the [Creator Workflow](.agents/skills/cutweft-creator-workflow/SKILL.md). Wait for creator approval at the script and short-preview checkpoints.
- Start with [card choreography](.agents/skills/cutweft-card-motion/SKILL.md) and [frame QA](.agents/skills/cutweft-frame-qa/SKILL.md). See [tool guides](docs/motion-tool-guides.md) for optional resources.
- Register examples in src/Root.tsx. Keep timing in frames, visuals editable, and local machine paths out of source.
- Use the [Showcase skill](.agents/skills/cutweft-showcase/SKILL.md) and [edit notes](docs/showcase-reel.md) when building a demo reel.
- Run npm run typecheck, npm run compositions and npm run proof:card. Verify settled poses at phone width before export.
- Do not copy third-party skill files or media into the project without checking permission and documenting attribution.

## Find a shot from a brief

Run `npm run --silent shots -- find <keyword>` to query runnable shots. For an empty result, list the catalog and check synonyms. Use `get <composition ID>` for source and proof arguments. Read the selected component and its props before editing. Include the selected ID, the proposed input and the viewer-visible result in the script or edit map. Keep the existing workflow approval checkpoints. The Adapted-motion-studies folder contains 150 attributed source-level demos, registered with Sc-prefixed IDs. They are fixed-configuration reference shots unless you explicitly adapt their TSX; do not promise arbitrary JSON props. Verify a runnable ID in the local catalog before promising it in a cut.

For multi-shot edits, write a new plan with the catalog CLI and use [PlannedFilm](docs/planned-film.md). Keep design decisions and the approved script with the brief. After approval, render a proof range with the same props file used for the full cut.

Run `npm run proof:catalog -- <ID> [ID ...]` (or omit IDs for the complete catalog) to render actual proof frames and write out/catalog-proofs/report.json.

Use `npm run gallery` for human shot discovery and `npm run build:gallery` for a static gallery build. The shared catalog model guarantees CLI and gallery plans use identical composition IDs and frame ranges. Keep real preview posters current after modifying any shot.
