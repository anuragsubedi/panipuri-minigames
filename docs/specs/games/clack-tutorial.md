# Clack tutorial · fix the broken run

> **Status: built as v0.5 (2026-12-29), waiting for the user's go-ahead to publish.** The user gave free rein on the levels, as long as they are intuitive and interesting, and answered the open questions. This page says what was built. Code: `games/clack/src/learn/`, `src/ui/learn.js`, and the Tutorial part of `src/main.js`.

## Pitch

A short set of puzzles for someone who has never seen Clack. Each stage is a domino run that is broken in one way. Find the break, fix it with one new tool, push, and watch the whole thing fall.

- 5 to 10 stages of rising difficulty that use the different features. **[user]**
- It teaches before the sandbox, and it has to be fun on its own. **[user]**
- Every stage is a broken run that you fix. The first is only a tap on Topple. **[agreed]**

## Stages

| # | Name | What is wrong | New move | What falls |
|---|---|---|---|---|
| 1 | Push | Nothing | Topple | Blank dominoes spell HI |
| 2 | One short | Two dominoes missing, one tap fixes it | Place | A heart appears |
| 3 | Join up | Two lines with a wide gap | Draw | A five-storey pyramid |
| 4 | Look behind | The gap is hidden behind the stool | Turn the view | A smile appears |
| 5 | Save the tower | One push splits towards words and a glass tower | Erase | YES!, while the tower stands |
| 6 | Bend it | The line ends beside a spiral | Drag a green dot | The spiral, then WOW |
| 7 | Off the edge | The run is on a table, its goal on the floor | Draw down; steps appear | Two tall wooden walls |
| 8 | One push | Three breaks across the room | All of it | A big flower, CLACK! and a pyramid, 3,700 dominoes |

### Changed from the plan, and why

- **4** was a gap under the low table. A line can't run under furniture, it climbs over it. The gap now hides behind the stool.
- **7** climbed onto a table with the height buttons. Drawing down from a table makes its own steps, which needs no button and is nicer to watch.
- **8** taught Shapes with a tree. Placing a tree exactly is fiddly on a phone. The tree is already there, and the stage asks for the moves learned so far. Shapes is offered first thing in an empty Sandbox.
- Each fall is a surprise that grows: blank dominoes turn into words and pictures only as they fall.
- **Show me** became a finger that plays the move from the start. In stage 8 it only helps after a miss, at the break the run stopped at.

## How a stage works

1. The camera drifts in. Stars hang over the goals, and one line of text says what to do.
2. A finger plays the move until the player starts. Then Topple pulses.
3. **Won:** stars light up as goals fall, and Next appears. **Not yet:** an arrow shows where the run stopped, Try again stands it up, and the player's changes stay.

Only loose lines can be changed, so a stage can't be spoiled. No score, timer or lives.

### Win check

A stage names goal pieces and pieces to protect. After the run settles:

- won = at least 90% of each goal toppled, and at most 12% of anything protected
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

`main.js` has a third mode, `learn`. A stage has a history of its own, so the sandbox's is never touched.

## First launch, skip and replay

User's decisions:

- It is part of Clack, not its own tile.
- Stages unlock in order.
- A Tutorial button is always at the top. In a stage it lists the stages, and any stage reached can be replayed.
- It opens by itself the first time, with Skip. Skipping locks nothing.

Ours: it does not open unasked for someone who already has a room, a saved build, used Sandbox or toppled anything. A shared link opens its build first.

## What is saved

One new key, `panipuri:clack:learn` = `{ v: 1, done: ['push', 'gap'], skipped: false }`.

- Stages are saved by name, so reordering them later is safe.
- A half-solved stage is not saved. The self-update waits until it is solved or left. An untouched stage opens again after the reload.
- The tutorial never writes `current` or `builds`. Their sandbox must come back exactly as it was, and there is a test for that.

## Checks

- `tests/clack/learn.test.js` plays every stage in Node: broken as it comes, and won with a steady and an unsteady hand.
- In Chromium with simulated touches at 390 × 760: every stage won. Also looked at 320 × 568, 820 × 1180, 844 × 390 and 1280 × 760.
- A room, a saved build and settings were identical before and after.
- **Not done:** a real phone, and someone who has never seen Clack. That is the test that counts.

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
