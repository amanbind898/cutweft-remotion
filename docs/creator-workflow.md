# Create a video with Cutweft

Open this repo in your coding agent and say:

> Use the Cutweft Creator Workflow. Give me style options and a recommendation. Ask if I have a reference. Research and draft the video scene by scene. Wait for my script approval, make a ten-second Remotion preview, then wait for my approval before the full local render.

## Pick a real starting point

| Choice | What is included |
| --- | --- |
| [Editorial](../presets/editorial.json) | Deep teal and a wide fan. Start here for a roomy, landscape walkthrough. |
| [Compact](../presets/compact.json) | Indigo and a tighter fan. Choose it when the graphic has less room; it is still a landscape example. |
| Bring your own reference | The agent breaks down its timing and look, then proposes an original treatment. This is not a third bundled preset. |

[Card Motion](../.agents/skills/cutweft-card-motion/SKILL.md) and [Frame QA](../.agents/skills/cutweft-frame-qa/SKILL.md) are reusable skills. The optional tools are listed in [the tool guide](motion-tool-guides.md), not installed by this workflow.

## Review two checkpoints

The agent does the research, writing and editing. These optional Node commands just record your choices and approvals; they do not generate content, render, publish, or authenticate an approver. Run them from the repo root. Keep local project notes under ignored `out/`.

~~~sh
npm run workflow -- options
npm run workflow -- init out/my-video editorial
# Fill in out/my-video/brief.md, then create research.md and script.md there.
npm run workflow -- status out/my-video
# Only the creator should authorize the next command after reading the script.
npm run workflow -- approve-script out/my-video "Approve script"
npm run workflow -- check-edit out/my-video
npm run dev
~~~

In Remotion Studio, open the composition and choose the riskiest 10 seconds. At 30 fps, frames `0–299` are ten seconds; select a different range if the critical shot is later. Example for a 30 fps composition of at least 300 frames, substituting its real ID:

~~~sh
npx remotion render src/index.ts YourComposition out/my-video/ten-second-test.mp4 --frames=0-299
npm run workflow -- record-preview out/my-video out/my-video/ten-second-test.mp4
npm run workflow -- status out/my-video
# Show the MP4, then wait for the creator's explicit approval.
npm run workflow -- approve-preview out/my-video "Approve preview"
npm run workflow -- check-render out/my-video
~~~

The bundled card example is eight seconds, so make its proof with `npm run render:card` instead. Use the actual frame rate and real test range for other compositions. The helper records the submitted MP4, not its runtime or contents, so watch and verify it yourself. If the script or the proof MP4 changes, the corresponding approval no longer passes. If you change the underlying test scene, re-render and re-record the proof manually. This is a local review checklist, not a runtime barrier around Remotion.
