# Third-party notices

The repository's MIT license covers the original Cutweft source, vector artwork, presets and docs; it does not relicense dependencies or outside material.

- [Remotion](https://www.remotion.dev/docs/license) and its CLI are installed from npm. Review Remotion's separate license terms before using it.
- [Inter](https://github.com/rsms/inter), loaded from the @fontsource-variable/inter npm package, uses the [SIL Open Font License 1.1](https://github.com/rsms/inter/blob/master/LICENSE.txt). The font is not committed to this repo.
- [React](https://github.com/facebook/react/blob/main/LICENSE) and [TypeScript](https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt) are used through npm; their packages retain upstream notices.
- The optional projects in the [motion-tool guide](motion-tool-guides.md) are links, not redistributed files. No Cinetic footage, code, skill files, brand artwork or audio are included. The Studio handoff uses an original capture of Cutweft running in Remotion Studio, retaining the Remotion interface and marks. The showcase foley is generated from original code in this repository.

## Shotcraft motion studies

- The 150 imported Remotion demos and shared fixtures in `src/shotcraft/` are adapted from [video-shotcraft at revision 7c8f06b6720833a48809f2201d8085b78fa4a486](https://github.com/Vincentwei1021/video-shotcraft/tree/7c8f06b6720833a48809f2201d8085b78fa4a486), copyright 2026 Wei Yihao, under the [Apache License 2.0](../src/shotcraft/LICENSE). Cutweft adds composition registration, catalog metadata and original synthetic texture plates; visible sample branding is adapted to Cutweft, and upstream authorship and license are retained. Demonstration UI, metrics and commands are illustrative, not a feature or performance claim. The independently implemented VerticalTicker replaces a helper of uncertain separate licensing.
- The layout JSON carries the original coordinate data; `public/textures/live/` contains locally generated synthetic UI placeholders, not copied screenshots. No upstream MP4 previews, fonts, music, sound effects, or other audio are included.
- `@remotion/motion-blur`, bundler and renderer use their own Remotion terms. Original Cutweft files remain MIT.
