# Cutweft

Editable motion graphics for Remotion. Pick a shot by what the viewer should understand, change its props, and inspect the result at a known frame. Codex, Claude Code and other repository agents can use the same local commands.

![Three original Cutweft studies: print registration, a latency comparison, and a job ticket moving to a worker](docs/media/editorial-studies.gif)

[Browse the shot catalog](docs/shots.md) ? [Watch the showcase](docs/media/showcase-preview.mp4) ? [Agent instructions](AGENTS.md) ? [Contribute or support](#contribute-or-support)

## Try a shot

With Node 22.14+ installed, run:

```sh
git clone https://github.com/amanbind898/cutweft-remotion.git
cd cutweft-remotion
npm ci
npm run dev
```

Open **Editorial ? DeltaLedger** in Studio. Set `before` to 700 and `after` to 280 in the props panel. The bars share a scale so the improvement stays proportional.

| For this shot | Open in Studio | What to edit |
| --- | --- | --- |
| Offset ink plates settling into one word | TypeRegister | Title |
| A measured before/after change | DeltaLedger | Two latency values in milliseconds |
| A single job moving to a worker | ClaimTicket | Ticket label |

## Assemble your own film

Generate a plan, edit shot inputs, then open **PlannedFilm** in Studio. Each shot, caption and sound appears on its own timed track. [Build and render a film from JSON](docs/planned-film.md) ? [Feature comparison and remaining gaps](docs/capabilities.md)

## Give your agent a brief

> Read AGENTS.md. I need to explain a latency improvement from 700 ms to 280 ms. Search the local shots, propose a script, and after approval make a short proof. Hold the final comparison long enough for someone to read both values on a phone.

```sh
npm run --silent shots -- find latency
npm run --silent shots -- get DeltaLedger
npm run --silent shots -- plan TypeRegister DeltaLedger ClaimTicket
```

The first command returns matching recipes as JSON. The second returns the source file, inspection frame and native Remotion proof arguments. The third emits an edit map with frame ranges and absolute proof frames, ready for the existing edit-review tool. [Creator review workflow](docs/creator-workflow.md) ? [Style coverage and upstream research](docs/style-audit.md)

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

## Contribute or support

[Suggest a recipe](https://github.com/amanbind898/cutweft-remotion/issues/new?template=recipe.yml) with the visual problem, an example input and the frame that proves the result. To contribute an implementation, follow the [contributor guide](CONTRIBUTING.md). If you use Cutweft in a film, you can share a public example through the same form.

For sponsorship inquiries, open a [maintainer inquiry](https://github.com/amanbind898/cutweft-remotion/issues/new?title=Sponsorship%20inquiry) with your organization and a public contact page. [Star Cutweft](https://github.com/amanbind898/cutweft-remotion/stargazers) to find it again.

## Licensing

The original Cutweft code, example graphics and documentation in this repository are [MIT-licensed](LICENSE). Dependencies and linked resources retain their own terms; see [third-party notices](docs/third-party.md). In particular, Remotion has [separate license terms](https://www.remotion.dev/docs/license).
