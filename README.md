# Cutweft

A starter kit for making motion graphics in **Remotion**: runnable examples, reusable style skills, and a guide to tools for preparing visuals, timing, and audio. Cutweft is the repository name, not a separate editor.

## Watch the cut, then change it

[![Cutweft showcase: eight editable effects](docs/media/showcase-poster.jpg)](docs/media/showcase-preview.mp4)

[Watch the 35-second preview](docs/media/showcase-preview.mp4).

**CutweftShowcase** is a 35-second editable reel: real Studio footage, a match cut into the native card animation, then eight original effect studies. Open it in Remotion Studio or render it:

~~~sh
npm ci
npm run dev
npm run render:showcase
npm run score:showcase
~~~

The final command is optional. It uses local FFmpeg to add original frame-timed SFX, with no music or narration. [Showcase edit notes and source](docs/showcase-reel.md).

| Part of the kit | What you can run |
| --- | --- |
| [Effects Gallery](docs/effects-gallery.md) | See all eight effects together or open one under **Effects** in Studio. Change the palette and labels through props. |
| [Studio handoff](docs/studio-handoff.md) | Rebuild the real UI-to-animation match cut; inspect the exact transfer frames with the existing phone-size QA command. |
| [Audio review](docs/audio-review.md) | Compare music against the same cut and check the decoded audio levels with local FFmpeg. |
| [Editing review](docs/edit-review.md) | Use timed edit plans, reading windows, stills, and motion/pace review. |

## Try the card example

Requires Node.js 22.14+ and npm.

~~~sh
npm ci
npm run dev
~~~

In Remotion Studio, choose **CardStackToFan**. Five editable card layers enter as a stack, open into a fan and settle back. Switch to **CardStackToFanCompact** to see the same motion with a different palette accent, tighter spacing, and new copy.

~~~sh
npm run compositions
npm run typecheck
npm run proof:card
npm run render:card
npm run render:compact
~~~

Still and MP4 outputs go to the ignored local out/ directory. No optional tool is needed to render the native Remotion examples. Audio and edit utilities list their own requirements.

## Create your own video

Start with [Creator Workflow](docs/creator-workflow.md): choose a style or share a reference, review the script, then approve a short Remotion test before a full local render.

## Make it yours

1. Change the headlines, labels, accent and spread in [the editorial preset](presets/editorial.json), or use [the compact preset](presets/compact.json) as a starting point.
2. Change per-layer motion and the hold interval in [the composition](src/CardStackToFan.tsx). Each card and headline is a named Remotion Sequence.
3. Use the [card choreography skill](.agents/skills/cutweft-card-motion/SKILL.md) to plan the movement and the [frame-review skill](.agents/skills/cutweft-frame-qa/SKILL.md) to check it before exporting.
4. Pick tool references by job from the [motion-tool guide](docs/motion-tool-guides.md). The guide includes Wyzowl SFX Kit along with tools for rhythm, math, 3D and other motion styles.

## Licensing

The original Cutweft code, example graphics and documentation in this repository are [MIT-licensed](LICENSE). Dependencies and linked resources retain their own terms; see [third-party notices](docs/third-party.md). In particular, Remotion has [separate license terms](https://www.remotion.dev/docs/license).
