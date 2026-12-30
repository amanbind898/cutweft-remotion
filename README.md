<div align="center">

<img src="docs/media/cutweft-mark.svg" width="84" height="84" alt="Cutweft woven ribbon">

<h1>Cutweft</h1>

<p>Editable motion graphics for Remotion. Pick a shot, change its inputs, and render the film from a JSON plan.</p>

<p><a href="#contribute-or-support"><img alt="Support Cutweft" src="https://img.shields.io/badge/Support-Cutweft-246354?style=for-the-badge"></a></p>

<p><a href="docs/shots.md"><strong>Shot catalog</strong></a> &nbsp;·&nbsp; <a href="docs/media/showcase-preview.mp4"><strong>Watch the showcase</strong></a> &nbsp;·&nbsp; <a href="AGENTS.md"><strong>Agent guide</strong></a></p>

<p><a href="https://github.com/amanbind898/cutweft-remotion/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/amanbind898/cutweft-remotion?style=flat"></a>
<a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-246354"></a>
<a href="docs/planned-film.md"><img alt="Native Remotion workflow" src="https://img.shields.io/badge/Remotion-editable_films-375995"></a>
<a href="AGENTS.md"><img alt="Agent instructions" src="https://img.shields.io/badge/agents-AGENTS.md-785886"></a></p>

<a href="docs/shots.md"><img src="docs/media/shot-wall.jpg" width="100%" alt="Six Cutweft frames showing print registration, a card fan, a job ticket, two motion effects and a latency comparison"></a>

</div>

## Motion library

**163 native Remotion compositions:** 13 original Cutweft catalog shots plus 150 attributed [Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) demo variants across 10 categories. Search IDs with the CLI or open the Adapted-motion-studies folders in Studio. The imported demos are source-editable examples; unlike native prop-driven shots, they require TSX edits to change their content. Browse [all 163 rendered proof frames](docs/shots.md), select any ID in native Studio and play the full animation. Review [license notices](docs/third-party.md).

<a href="docs/shots.md"><img src="docs/media/catalog/camera.jpg" width="100%" alt="Gallery of actual camera and spatial motion proof frames"></a>

## Live motion gallery

```sh
npm ci
npm run gallery
```

Open the local address shown in the terminal. Search every verified shot, play the actual native composition, copy its ID or shareable hash URL, and assemble a downloadable JSON plan. `npm run build:gallery` creates a static, hostable build at `out/gallery`. Gallery UI and demo previews use the Cutweft identity; adapted source remains credited separately. See [gallery guide](docs/gallery.md) and the [engineering roadmap](docs/roadmap.md).

## Try a shot

With Node 22.14+ installed, run:

```sh
git clone https://github.com/amanbind898/cutweft-remotion.git
cd cutweft-remotion
npm ci
npm run dev
```

Open **Editorial / DeltaLedger** in Studio. Set `before` to 700 and `after` to 280 in the props panel. The bars share a scale so the improvement stays proportional.

| For this shot | Open in Studio | What to edit |
| --- | --- | --- |
| Offset ink plates settling into one word | TypeRegister | Title |
| A measured before/after change | DeltaLedger | Two latency values in milliseconds |
| A single job moving to a worker | ClaimTicket | Ticket label |

![Three editable shots in motion](docs/media/editorial-studies.gif)

## Assemble your own film

Generate a plan, edit shot inputs, then open **PlannedFilm** in Studio. Each shot, caption and sound appears on its own timed track. [Build and render a film from JSON](docs/planned-film.md) · [Feature comparison and remaining gaps](docs/capabilities.md)

## Give your agent a brief

> Read AGENTS.md. I need to explain a latency improvement from 700 ms to 280 ms. Search the local shots, propose a script, and after approval make a short proof. Hold the final comparison long enough for someone to read both values on a phone.

```sh
npm run --silent shots -- find latency
npm run --silent shots -- get DeltaLedger
npm run --silent shots -- plan TypeRegister DeltaLedger ClaimTicket
```

The first command returns matching recipes as JSON. The second returns the source file, inspection frame and native Remotion proof arguments. The third emits an edit map with frame ranges and absolute proof frames, ready for the existing edit-review tool. [Creator review workflow](docs/creator-workflow.md) · [Style coverage and upstream research](docs/style-audit.md)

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

The original Cutweft code, example graphics and documentation in this repository are [MIT-licensed](LICENSE). Imported Shotcraft source is separately Apache-2.0. Dependencies and linked resources retain their own terms; see [third-party notices](docs/third-party.md). In particular, Remotion has [separate license terms](https://www.remotion.dev/docs/license).

### Public motion showcase

[Open the public gallery](https://amanbind898.github.io/cutweft-remotion/) once the Pages deployment succeeds. The [motion gallery guide](docs/gallery.md) explains the lightweight MP4 previews and native live inspector. The public GitHub Pages workflow builds and validates the complete gallery from this repository, without checking video files into Git.
