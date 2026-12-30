# Cutweft roadmap: an agent-native motion design toolkit

The goal is not the biggest list of copied effects. Cutweft should let a creator describe a shot, select a verified implementation, assemble a reproducible edit, revise it, and deliver it without losing control or provenance.

| Milestone | Acceptance criterion |
| --- | --- |
| Motion discovery | Every ID maps to native Studio and source; real playback, searchable gallery, reproducible previews, downloadable JSON plans and attribution. |
| Shot contracts | Explicit prop schemas and safe ranges, intended use, aspect-ratio support, native duration, semantic search tags, and snapshot tests. Adapt reference demos into reusable Cutweft recipes incrementally; never pretend fixed demo text is configurable. |
| Story and sequencing | Validated start/end frames, named tracks, transitions with overlap semantics, trim/retime rules and captions, with CLI and browser plan parity. |
| Asset and voice workflow | User-supplied captures and assets, per-line voice edits, source/license ledger and deterministic timing; keep generation providers optional. |
| Editorial quality | Frame-accurate visual diff, contrast and mobile safe-area checks, audio loudness and clipping checks, preview/revision approvals. |
| Delivery | Portable native Remotion project and render; optional export formats only after validated round trip. |
| Reliability | Protected main; pull request CI, reproducible dependencies, proof artifacts, documented limits, stable composition IDs. |

Current foundation: 163 registered shots, native PlannedFilm, shared discovery/plan model, searchable live gallery, render-proven posters, and local verification. CI is configured in this branch; do not call it a passing hosted check until GitHub actually runs it. Public gallery hosting is separate from building and testing local/static assets.
