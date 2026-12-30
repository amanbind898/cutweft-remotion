# Cutweft

Cutweft is the repo name. Use native Remotion compositions, tooling and rendering; do not introduce a wrapper or custom editor.

- For a new video, read the [Creator Workflow](.agents/skills/cutweft-creator-workflow/SKILL.md). Wait for creator approval at the script and short-preview checkpoints.
- Start with [card choreography](.agents/skills/cutweft-card-motion/SKILL.md) and [frame QA](.agents/skills/cutweft-frame-qa/SKILL.md). See [tool guides](docs/motion-tool-guides.md) for optional resources.
- Register examples in src/Root.tsx. Keep timing in frames, visuals editable, and local machine paths out of source.
- Use the [Showcase skill](.agents/skills/cutweft-showcase/SKILL.md) and [edit notes](docs/showcase-reel.md) when building a demo reel.
- Run npm run typecheck, npm run compositions and npm run proof:card. Verify settled poses at phone width before export.
- Do not copy third-party skill files or media into the project without checking permission and documenting attribution.

## Find a shot from a brief

Run `npm run --silent shots -- find <keyword>` to query runnable shots. For an empty result, list the catalog and check synonyms. Use `get <composition ID>` for source and proof arguments. Read the selected component and its props before editing. Include the selected ID, the proposed input and the viewer-visible result in the script or edit map. Keep the existing workflow approval checkpoints. A reference in docs/style-audit.md is a research candidate; verify a runnable ID in the local catalog before promising it in a cut.

For multi-shot edits, write a new plan with the catalog CLI and use [PlannedFilm](docs/planned-film.md). Keep design decisions and the approved script with the brief. After approval, render a proof range with the same props file used for the full cut.
