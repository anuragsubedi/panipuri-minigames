# Clack · 3D domino room

> **Status:** v0.4.1 live (2026-12-29), v0.1 first published (2026-12-28), open for playtesting. Decisions D-041 to D-043. Name is a working title.

## The idea

Fill a furnished room with dominoes and push one. The reward is watching, and hearing, something you built travel over the furniture. No score.

The user asked for: thousands of customisable dominoes, intricate layouts, real physics, a camera that is good on a phone, a whole room rather than one table, PBR materials, and audio treated as a core system.

## What we took from large real builds

Read from Hevesh5's structure and trick lists and from Wikipedia's page on domino toppling. The videos could not be watched, so nothing here copies a specific build.

| Seen in real builds | In Clack |
|---|---|
| Fields that reveal a picture as they fall | Two-colour dominoes, pictures, words, photos |
| 2D and 3D pyramids, walls, cubes, towers | Stacks. Every storey is also a set of lines, so one push runs right through |
| Double and triple spirals, circle fields | In-and-out spirals, repeat drawing in a ring |
| Splits | Trees, two dominoes standing shoulder to shoulder |
| Staircases and high bridges | Automatic, wherever a line meets furniture or another line |

Not yet: speedwalls crossing, domino launchers, levers, tape-pull zippers, planks and marbles.

## Numbers (2026-12-28)

Measured on a cloud computer, not on a phone.

| | |
|---|---|
| Limit per room | 40,000 placed. Expands in 0.2 s, starts in under 0.1 s |
| 8 lines falling at once in that room | 148 moving, physics runs 2.5× faster than real time |
| Sunset bay, 4,217 | up to 695 moving, normal speed |
| 1,900 moving at once (tall block) | slower than real time, so it plays in slow motion |
| Amateur real-world record | 1,070,134 (2025). Out of reach here: memory and drawing give out first |

**Unmeasured:** drawing speed, heat and battery on a real iPhone or iPad. Menu → Show numbers is there to find out.

## Principles used (from the gamedev glossary)

- Camera: smoothing by half-life, look-ahead, hard cuts for far views and glides for near ones, eye lifted over obstacles.
- Physics: fixed step, interpolated drawing, slow down rather than skip.
- Light: linear colour, environment reflections for PBR, contact darkening, texel-snapped shadows, one tone map.
- Speed: instancing, culling by room square, detail levels with a gap between their limits, resolution that follows frame time.
- Sound: transient + body + room, shuffled takes, voice budget by loudness, one shared reverb, limiter, unlock on touch.
- Touch: 44 pt targets, undo instead of confirmations, one verb of onboarding, reduced motion respected.

## Rules from playtests

- The page view never changes, whatever the player does. Browser zoom is not a feature here (D-044).
- Looking around must never be able to move a build (D-045).
- Building your own comes before watching someone else's: two taps from opening to the first domino.

## Next

**Parked 2026-12-29.** When work resumes, the tutorial comes first: [`clack-tutorial.md`](clack-tutorial.md), which also lists everything else that is parked.

1. Playtest findings from real devices.
2. Tight scribbles still stop in about 1 of 3 (D-047).
3. A size setting for buttons, icons and text, inside the game. All sizes are in `styles/app.css`.
4. More tricks from the "not yet" list.
