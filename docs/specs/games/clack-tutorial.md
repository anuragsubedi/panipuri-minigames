# Clack tutorial · fix the broken run

> **Status: confirmed by the user, parked (2026-12-29).** Eight stages. This comes first when Clack resumes. Nothing is built. Three questions at the end are still open: ask them before starting.
>
> Tags: **[user]** is their idea, **[agreed]** was suggested on a call and they said it makes sense, **[proposal]** is ours and not decided one by one.

## Pitch

A short set of puzzles for someone who has never seen Clack. Each stage is a domino run that is broken in one way. Find the break, fix it with one new tool, push, and watch the whole thing fall.

- 5 to 10 stages of rising difficulty that use the different features. **[user]**
- It teaches before the sandbox, and it has to be fun on its own. **[user]**
- Every stage is a broken run that you fix. The first is only a tap on Topple. **[agreed]**

## Stages [confirmed]

Eight stages, confirmed by the user on 2026-12-29. Only the tools a stage needs are on screen, and each stage adds one.

| # | Name | What is wrong | New skill | Won when |
|---|---|---|---|---|
| 1 | Push | Nothing. A line across the rug waits | Topple | The last domino falls |
| 2 | One short | A gap of 1.5, which one domino fixes | Place: tap | The goal falls |
| 3 | Join up | Two lines with a wide gap between | Draw: drag, green ring | The goal falls |
| 4 | Look under | The gap is hidden under the low table | Slide, pinch, turn the view | The goal falls |
| 5 | Save the tower | The line runs into a tower that must stay up | Erase | The goal falls **and** the tower stands |
| 6 | Bend it | The line passes beside its goal | Select, drag a green dot | The goal falls |
| 7 | Up and over | The goal is on the low table | Height, stairs | The goal on the table falls |
| 8 | One push, three goals | Three goals around the room and one start | Shapes: a tree splits the push | All three fall from one push |

If this has to shrink, build 1, 2, 3, 5 and 8 first. They cover the push, the three main tools and the payoff.

After stage 8: a short film of the last run, then "The room is yours" and the empty Sandbox.

## How a stage works [proposal]

1. The camera shows the start and the goal. One line of text says what to do, for example "The tower must stay up".
2. The player changes the room and taps Topple. The normal camera films it.
3. **Won:** the goal rings, one tap goes on. **Not yet:** the existing arrow shows where the chain stopped, the dominoes stand back up, and the player's changes stay.
4. After three misses a Show me button appears. It draws the missing part as a ghost to copy.

No score, timer, lives or stars. More than one answer may win. The check only looks at what fell.

### Win check

A stage names goal pieces and pieces to protect. After the run settles:

- won = every goal domino toppled, and no protected domino toppled
- only Topple's one push counts, so tapping standing dominoes is off here

Whether each domino toppled is already known (`run.toppled` in `src/physics/client.js`).

### Real physics, and it matters

Measured on 2026-12-29 with normal size and spacing:

| Distance between dominoes | Chain |
|---|---|
| up to 1.2 | carries on |
| 1.5 or more | stops |

So **one missing domino does not break a run** (that leaves 1.0). A stage needs at least two missing. A line into a tower fells it. Stopping 2.7 short leaves it standing.

## What it reuses

The stages run in the real room with the real tools and physics. Nothing is scripted.

| Need | Already there |
|---|---|
| Layouts, one push, break arrow | `layout/pieces.js`, `expand.js`, `start.js` (`pushes`, `stoppedAt`) |
| Place, draw, join, erase, bend, height | `layout/edits.js` |
| Tool rules | `input/modes.js` |
| Camera, filming, sound, ghost | `view/`, `audio/`, `stage.echo` |
| Undo | `layout/history.js` |

New: `src/learn/stages.js` (data), `src/learn/check.js` (pure win check), `src/ui/learn.js` (goal text, progress, Skip, Show me). `modes.js` gets a third mode, `learn`, with the tools a stage allows and the pieces it locks. `main.js` is close to 1,000 lines, so wire this in as a separate module.

Hide in stages: Fill the gap (it would solve 2 to 4 with one tap), Style, Builds, Clear room, Share, speed and camera choices.

## First launch, skip and replay

- Opens by itself the first time, with a quiet Skip button. **[agreed]**
- The sandbox is open either way. Skipping locks nothing. **[agreed]** The user first wondered about forcing it.
- Someone who already played Clack does not get it unasked. "Already played" means a saved room, a saved build, or `learned` in the saved settings. **[proposal]**
- A shared link always opens its build first, and offers the tutorial afterwards. **[proposal]**
- Menu gets "Learn Clack", with a row of numbered stages. Any stage reached before can be replayed. **[proposal]**

## What is saved [proposal]

One new key, `panipuri:clack:learn` = `{ v: 1, done: ['push', 'one-short'], next: 'join-up', skipped: false }`.

- Stages are saved by name, so reordering them later is safe.
- A half-solved stage is not saved, but it survives the self-update reload (`keepForUpdate` in `src/storage.js`).
- The tutorial never writes `current` or `builds`. Their sandbox must come back exactly as it was, and there is a test for that.

## Phone layout [proposal]

- Top: "3 of 8" and Skip, below the title bar. Bottom: the tools for this stage and Topple. The goal text sits just above the tools.
- At most two tools plus Topple in one row at 320 wide.
- The goal stays in view with the text open. Goals get a ring and a flag, not only a colour.
- Hints show a finger drawing the gesture once. With reduced motion, a still picture.
- Works in landscape, and never zooms the page (D-044).

## Tests

- In Node, for each stage: left alone it is not won, a stored solution wins, and 20 slightly shifted solutions win. Physics already runs in Node (`tests/clack/topple.test.js`).
- Stage 5: the tower falls when nothing is erased.
- The sandbox and saved builds are identical before and after the whole tutorial.
- Then a real phone, with someone who has never seen it. That is the test that counts.

## Risks

- **A good fix that fails.** Two devices should give the same fall, but that is unmeasured. Leave wide margins and never need exact placement.
- **Stage 7 is the hardest to do by touch.** Stairs need room: stairs drop about 0.3 per domino, and the low table is 8.4 high, so that is about 28 dominoes. The stool, at 6, is easier. Prototype 7 before the easy stages.
- **First load.** The physics download is about 1.7 MB compressed, and stage 1 needs it at once. Start it while the player reads.
- **Two hints at once.** The Sandbox's own first-step prompts must not follow straight after the tutorial.

**Effort:** 2 to 3 sessions. One for stages, checks and tests, one for the interface, and part of one for tuning after someone plays it.

## Open questions for the user

1. Should a stage unlock the next, or are all open from the start? Suggested: unlock in order, since Skip already leaves.
2. Is it part of Clack, or its own tile on the home page? The user mentioned "a separate tutorial game". Suggested: inside Clack.
3. Do people who have already played see an invitation once, or only the Menu entry?

## Also parked for Clack

**Found while building**
- Confirm on a real iPhone that 0.4.1 fixed the sound (D-049).
- A visible sound button, with a sign when the phone blocks sound.
- Tight scribbles still stop in about 1 of 3 (D-047).
- The ghost of the last fall is lost when the page reloads.
- A setting for the size of buttons and text.
- Speed, heat and battery on real devices are unmeasured.

**Put off by the user**
- Musical dominoes, saving a video, challenges, more rooms.
- Tricks: levers, launchers, marbles, planks. First work out how players would design their own.

**Separate game:** the toy-car track builder, [`loop-lab.md`](loop-lab.md).
