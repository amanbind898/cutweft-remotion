# Contributing a shot

Open a recipe issue when you have a visual problem and an example. For a pull request:

1. Register a native composition in src/Root.tsx and make the input editable through default props. Drive motion from the current frame, including the final hold.
2. Add the composition ID, use case, category, source and inspection frame to presets/shots.json and docs/shots.md.
3. Run the typecheck, existing test suites and composition listing. Use the exact proof arguments returned by the catalog and inspect the held result at phone width.
4. In the PR, include a small preview or still, a second set of input values you tried, and provenance for any new media. An original procedural shot can state that all artwork is drawn in code.

For a copy or documentation fix, describe the command or instruction you verified.
