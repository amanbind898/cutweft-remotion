---
name: cutweft-card-motion
description: Design a readable card stack-to-fan reveal with separate Remotion Sequence layers and reusable layout presets.
---

# Card stack to fan

Use [CardStackToFan](../../../src/CardStackToFan.tsx) as a native Remotion example. Start with a center stack, stagger the separate layers, hold the fan long enough to read, then return if the next beat needs it. Explain why each card enters before adding motion.

1. Edit [editorial.json](../../../presets/editorial.json) for a wide fan or [compact.json](../../../presets/compact.json) for tighter spacing. Set three short headlines and five short card labels.
2. Keep rotations around a shared lower pivot. At 30 fps, use frames 0–50 for the stack, 51–167 for fan and hold, and 168–239 for return. Each layer has an independent delay.
3. Check that all five labels are readable at the held pose. If space is tight, shorten labels or adjust spread before shrinking typography.
4. Preview using npm run dev and render using npm run render:card or npm run render:compact. No optional tool is required.
