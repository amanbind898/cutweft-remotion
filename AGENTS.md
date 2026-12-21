# Cutweft

Cutweft is the repo name. Use native Remotion compositions, tooling and rendering; do not introduce a wrapper or custom editor.

- For a new video, read the [Creator Workflow](.agents/skills/cutweft-creator-workflow/SKILL.md). Wait for creator approval at the script and short-preview checkpoints.
- Start with [card choreography](.agents/skills/cutweft-card-motion/SKILL.md) and [frame QA](.agents/skills/cutweft-frame-qa/SKILL.md). See [tool guides](docs/motion-tool-guides.md) for optional resources.
- Register examples in src/Root.tsx. Keep timing in frames, visuals editable, and local machine paths out of source.
- Use the [Showcase skill](.agents/skills/cutweft-showcase/SKILL.md) and [edit notes](docs/showcase-reel.md) when building a demo reel.
- Run npm run typecheck, npm run compositions and npm run proof:card. Verify settled poses at phone width before export.
- Do not copy third-party skill files or media into the project without checking permission and documenting attribution.
