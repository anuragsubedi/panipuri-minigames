# Loop Lab · toy-car track builder

> **Status: proposal, requested by the user for later.** Not approved to build. "Loop Lab" is a working name.

**Original identity (D-006).** Inspired by toy-car track sets in general. No real brand's name, logo, colours, track shapes, car models or packaging.

## The idea

Snap together loops, jumps and boosters around a room, let a small car go, and film it like a stunt. No score. It works or it flies off, and both are fun.

## First version

- **Track:** draw a path in 3D, or snap pieces: straight, curve, bank, hill, loop, corkscrew, jump, landing, funnel, splitter.
- **Power:** gravity drop, launcher, booster wheels, each with a strength slider.
- **Stunts:** gap jumps, ring of paper, knock-down targets, a domino line at the finish.
- **Cars:** four original bodies with different weight and grip.
- **Camera:** chase, trackside, on-board, loop-centre. Auto-cut between them, slow motion at jumps.
- **Help:** a ghost line shows predicted speed along the track, red where the car will leave it.

## Physics

One rigid body per car on a guided rail while it has contact, released to free flight when the force needed to hold it is more than the track can give. A loop of radius r needs an entry speed of at least √(5gr) without boosters, which gives the ghost line its red. Raycast wheels on a mesh track were considered: more lifelike, but they catch on seams at toy scale. Prototype both before choosing.

## Reuse from Clack

Move to `shared/` only when this is approved: the room and its surfaces, `camera-rig.js`, `director.js`, the physics worker, light and materials, `synth.js` and the mixing desk. They are already separate from domino code, apart from `expand.js` and `dominoes.js`.

## Open questions for the user

1. Pieces that snap, a freehand path, or both?
2. Same room as Clack, so a car can set off dominoes, or its own place?
3. How many cars at once?

## Sanity check

- Feasible with the same two libraries. No new dependency.
- Risk: editing in 3D by touch. Loops need a handle-based editor, which is the first thing to prototype.
- Risk: long thin meshes and shadows on phones. Tracks should be instanced segments.
- **Effort:** 3 to 4 sessions.
