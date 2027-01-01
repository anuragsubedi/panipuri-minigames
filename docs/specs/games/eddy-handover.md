# Eddy v2: handover

> Written 2027-01-01 for the next session. Eddy v0.1 is live at https://anuragsubedi.github.io/panipuri-minigames/games/eddy/ and the user doesn't like it. This is a rethink, not a polish pass.

**Labels:** **[User]** is what the user said. **[Measured]** was checked. **[Idea]** is a suggestion nobody has approved.

## 1. The job

Turn Eddy from a toy into something people return to for calm, focus or enjoyment. It should sound good before the user has done anything. Depth is there for those who look for it.

You decide whether rings stay, partly or at all. Research first, compare real prototypes, then build the winner.

## 2. What the user said

- "It honestly sucks and is bit too much like a toy."
- The ambient visual layout should be "more intricate and complicated".
- "I absolutely hate the pad sound." They couldn't say which one (the Slow pad ring or the touch Pad), and suggested presets.
- The arpeggiator is hard to use. Make it "more easy and apparent".
- They couldn't find how to remove a ring.
- Rethink the ring design entirely, partly, or find novel layouts and interactions. This is your call.
- Don't "force the user to do a lot of work to create something that they'd actually enjoy". The default use is a "relaxing, calming, focusing, or enjoyable experience".
- Keep finer controls and experimental features for power users.
- Seriously research a lightweight, novel generative MIDI framework with latent manipulation as an interaction tool. Look at what others have built for ambient, dub, techno and modular music.
- For the visuals, take inspiration from their earlier experiment: a real-time generative picture prompted by the video for "T69 Collapse" by Aphex Twin (directed by Weirdcore, [video](https://youtu.be/SqayDnQ2wmw)). It lives in a private repo; the user will name it when they start the session. They find the idea novel and great, and the current result poor. **Take the idea, not the look or the code.**
- Stress-test the system against a real track, with a separate subagent judging (section 7).

## 3. Design brief

**Listening is the default. Making is optional.** [Idea] One way to layer it:

| Layer | The user does | They get |
|---|---|---|
| Listen | One tap (browsers need one before sound) | Good music that keeps changing, with no setup |
| Nudge | One simple gesture, such as darker, calmer, more pulse | The music leans that way, smoothly and in time |
| Shape | Opens a few clear controls | Sounds, arpeggio, echo, chords, movement |
| Make | Opens the full instrument | Patterns, synthesis, automation, arrangement, export |

- Each layer is complete without the next one. Nobody should need a lesson to enjoy it.
- No sequence of gestures should produce something ugly in the first two layers.
- Calm and intricate can coexist: put the detail in the picture and the sound, not in the number of controls.
- Visuals should show what the music is doing (4c). Respect reduced motion, and avoid flashing.
- Don't claim health or focus benefits.

**First-use test:** open, tap once, put the phone down. Is it still pleasant and still changing after 30 minutes?

## 4. Phase 1: research and prototypes

Do this before rebuilding anything. Bring the user a short findings note and things to try. Start with 4a. The interaction and visual concepts can use step 2's baseline as their music, so they needn't wait for a trained model.

### 4a. Generative engine and latent control (first)

**[User]** This is the part they care about most, and it goes first. They know VAEs, diffusion, MIDI transformers and Bayesian methods, so share the reasoning and involve them in the model design.

**The question:** does moving through a learned space beat well-designed musical rules with a few big controls? Test it. Don't assume it.

The steps and ideas below were outlined to the user, who agreed to put them first. Details are yours to change, with a reason.

**Step 1. Representation.** Encode a loop as steps and places on the current chord, as Eddy already does (`piece/`, `music/scales.js`). Output then stays in key by construction, and a model only has to learn rhythm, contour, density and how parts fit together. Settle loop length, parts, note length, accent and timing feel. Done when loops survive encoding and decoding, with tests.

**Step 2. Rules baseline.** Chords, probability, Euclidean rhythms and slow modulation, seeded. Fold its many settings into a 2D map or a few macros. It costs almost nothing to load. This is the one to beat, so make it good. Done when it plays for 30 minutes unattended and the map is steerable.

**Step 3. MusicVAE probe.** Run an existing model through Magenta.js in a worker. Measure download, load time, time per loop, memory and heat on a phone, smoothness of blends, and how much survives conversion to step 1's form. Judge whether it suits ambient at all. Done when there is a clear yes or no with numbers.

**Step 4. Own small VAE.** Train on step 1's form, outside the site, and export for the browser.
- **Data decides whether this is worth doing.** Loops made by step 2 can only teach it step 2's rules. Look for openly licensed MIDI, or ask the user for their own playing. Record every source and licence. If there is no good data, say so and stop here.
- Tie some directions to things a listener can hear: density, syncopation, brightness, register. Check that they work, and that turning one doesn't move the rest.
- Watch for a decoder that ignores the latent, and for empty regions that decode to rubbish.
- Compare on held-out loops: reconstruction, variety, smoothness between neighbours, and copying from the training set.
- This container has no GPU. A model this small might train on a CPU; otherwise ask the user where they can train, and give them one runnable script.

**Step 5. Blind comparison.** Same sounds, same control surface, same length, labels hidden, order shuffled. Send the user audio, then playable pages. They pick by ear and by feel.

**Choose a learned model only if** the user prefers it, its directions mean something to a listener, moves are smooth and in time, and download, heat and battery are fine on a phone. Load it only when used. Otherwise ship the baseline and say so. A "no" is a good result.

**Ideas worth trying once something works**
- **Self-playing as a pulled random walk.** The position wanders and is drawn gently back to a centre (an Ornstein-Uhlenbeck process). A touch moves the centre. Listening and steering become one mechanism, with speed of wander and strength of pull as the two deep controls. This works on the baseline's map too, so try it in step 2.
- **Learning the user's taste** on the device, from what they keep or skip: a small preference model over the map, or a small model on top of the latent, as Magenta's [MidiMe](https://magenta.tensorflow.org/midi-me) does. Keep it private, visible and resettable.
- **Shared with the picture:** the same position shapes the world (4c).

**Solve either way:** change at bar lines; keep enough repetition to feel like a groove; make results repeatable from a seed and a path, so links still work.

Write each step up in a few lines in `docs/`: what was tried, numbers, what it sounded like to the user, and the decision.

### 4b. Interaction

Make at least three concepts that differ in kind, not in colour. One may keep rings. Starting points [Idea]:

- **Map:** drift across a landscape where each place is a musical state. Places between blend.
- **Patch:** a small living modular system, where cables and modules are the picture.
- **Terrain or weather:** slow forces (pressure, tide, heat) drive density, brightness and echo.
- **Rings, rebuilt:** rings as the picture of a self-playing system, not as an empty grid to fill.

Show each as a screenshot or a tiny playable page. Judge them on the first-use test, clarity on a phone, depth and originality. Recommend one.

### 4c. Visual direction

**[User]** Generative, intricate, and inspired by the earlier experiment. Everything below is **[Idea]**.

- **A world with memory.** Music changes the structure itself, and changes last. A note can leave a mark, a dense passage builds strain, a quiet one repairs it. This is the main thing to borrow. A picture that only pulses with the volume is what we want to leave behind.
- **A place, not an object.** Fill the frame with a world that has depth, texture, light and detail at every scale. Avoid a single flat-shaded shape floating in a dark void with technical labels around it.
- **Calm by default.** The source is fierce, and Eddy's default use is rest. In the Listen layer, favour slow growth, folding, drifting and repair. Fracture and collapse belong to dense music, or to a user who pushes there. Breaking can be slow and quiet too.
- **One state for both.** The position that steers the music (4a) should steer the world too, so moving through one is seen in the other.
- **Intricacy from structure:** panels, lattices, glyphs, terrain or cloth with fine detail at several scales. Not piled-up effects.
- **Touchable.** If the world is also the interface, parts you can press must read as such. If it isn't, controls stay out of its way.
- **Safe and light:** no strobing at any setting, reduced motion respected, steady on a phone for 30 minutes. Fine lines and small text vanish at phone width, so design there first. Sound has priority over frames.
- **Original:** borrow principles, not the video's imagery, lettering or scenes.

At least one concept in 4b should be built on this direction. Compare it, moving and with sound, against a simpler one. The judge scores the picture on its own merits, never as an improvement on the earlier experiment.

### 4d. Leads

A quick scan only. Read the sources before relying on any of it.

| Lead | Why it matters | Status |
|---|---|---|
| [MusicVAE](https://magenta.tensorflow.org/music-vae), [multitrack](https://magenta.tensorflow.org/multitrack), [Magenta.js](https://magenta.tensorflow.org/js-announce) | Latent blending of melodies, drums and multi-instrument bars in the browser | Code is Apache-2.0. Weights [Measured]: `mel_2bar_small` 17.7 MB, `drums_2bar_lokl_small` 18.5, `trio_4bar` 17.6, `multitrack_chords` 28.2. Check the weights' licence, and whether it suits ambient or techno |
| [Latent palettes paper](https://ceur-ws.org/Vol-2068/milc7.pdf) (2017) | 2D grids over learned spaces, with paths that morph by themselves. Close to "listen, then nudge" | Read |
| [DeformTune](https://arxiv.org/html/2508.00160v1) (2025) | Non-musicians steering a music VAE by touch. Lack of a clear interface made some curious and broke others' flow | Read for the pitfalls |
| [Latent spaces as a synth interface](https://zenodo.org/records/16946459) (2025) | Study with novices and experienced musicians | Read |
| [MIDInfinite](https://arxiv.org/html/2411.09625v1) | Endless multi-instrument MIDI in the browser on WebGPU. Token model, no latent space | Probably too heavy for phones; check |
| [PhraseVAE / PhraseLDM](https://arxiv.org/html/2512.11348v2) (2025) | Bars squeezed to 64 numbers, then latent diffusion for full songs | Design reference; no browser version found |
| [RAVE](https://github.com/acids-ircam/RAVE) | Latent control of audio itself, not notes | **Non-commercial licence** (CC BY-NC 4.0). No browser route found |
| [Magenta RealTime 2](https://magenta.tensorflow.org/magenta-realtime-2) (2026) | Live audio model steered by text, audio and MIDI | 230M and 2.4B versions, aimed at Apple silicon Macs. Not for a phone web page; useful for ideas |
| [Bloom](https://en.wikipedia.org/wiki/Bloom_(software)) | Plays itself when left alone, few options | Learn from the principle; don't copy the design (D-006) |
| [generative.fm](https://github.com/generativefm/generative.fm), [ambient.garden album](https://github.com/pac-dev/AmbientGardenAlbum), [acid-banger](https://github.com/pjotor/acid-banger), [web-synth](https://github.com/Ameobea/web-synth) | Browser generative music and synthesis by others | Licences not checked |
| [Tone.js](https://github.com/Tonejs/Tone.js) (MIT), [Strudel](https://github.com/tidalcycles/strudel) (**AGPL-3.0**) | Scheduling, synths, pattern language | Strudel's licence would reach our code. Study it, don't include it |

**Still to search:** Endel; dub and modular-style browser engines; Mutable Instruments' open designs for generative modules; small loop VAEs and controllable MIDI models from 2025 on; openly licensed MIDI or loop datasets; ONNX Runtime Web speed on iPhone.

## 5. Phase 2: build

After the user picks a direction, agree a short step list, then build one step per commit. Likely needs, whatever the concept:

- **Sound first.** Better synthesis, with filters and envelopes that move during a note, real modulation, stronger drums and a proper mix. An AudioWorklet is an option.
- **Pad presets** that are soft, quiet and slowly moving. [Idea] Warm, Air, Glass, Deep.
- **Arpeggiator** in plain sight, heard after one tap. [Idea] Pattern, speed, range, note length, and a visible path.
- **Long form.** Something above the loop that builds, thins out and returns.
- **Every removable thing** has a visible way to remove it, plus undo.
- **Power-user depth:** automation, finer synthesis, MIDI in or out where the browser allows, export.

## 6. What exists today

Read `CLAUDE.md`, `docs/PROGRESS.md`, `eddy.md` (this folder), D-052 to D-058, and the Eddy part of `docs/ARCHITECTURE.md`.

**Worth keeping**
- `shared/js/keeper.js`: recovers sound that gets stuck on iPhone (D-049).
- One function, `notesBetween`, feeds the speakers, the picture and the clip, so they can't disagree.
- Scales, chords, undo and seeded randomness, as pure and tested modules.
- Share links, and a clip rendered offline to WAV. Safari's recorder has [open reports of trouble](https://bugs.webkit.org/show_bug.cgi?id=299164).
- `games/eddy/tools/listen/`: `render.cjs` and `ear.py` measure sound from files; `live.cjs` counts breaks in real time.
- A small model already runs in a worker in Spintune (D-062). Use it as the pattern for loading one. Its vendored files are Spintune's alone.

**Current limits:** 5 rings of 3 to 16 steps, 3 pebbles, 4 chords, 9 sounds of which 3 are drums. Every sound is synthesised once into a fixed sample, so a note can't change while it is held. There is no arrangement above the loop.

**Slow pad** [Measured]: loudest solo sound (−15.6 LUFS), roughest pitched one (0.54 against 0.06 to 0.48), and nearly static while held. Three detuned saws per note, up to four notes at once.

**Arpeggio:** only a "Run" choice inside a ring's settings, reached by holding the ring. Nothing to adjust.

**Checked:** ten minutes live in headless Chromium without a break, 60 fps. **Not checked by us:** any iPhone, iPad or Safari. Ask the user what they saw on theirs.

**Old links:** sound lists are append-only because links store positions. If the format changes, use a new version character, and make old links either open or fail politely.

**Traps**
- An audio worklet used as a probe reported gaps that weren't in the sound (D-057). Use `live.cjs`.
- After changing anything Eddy loads: `node shared/tools/stamp.mjs games/eddy`. After adding or removing files: `node tests/shared/build-files.test.js --refresh`.
- Spintune also uses `keeper.js`. Re-check it after any change there.

## 7. Stress test and judge

**A. Original track.** Make one full-length original piece in the style of early-1990s ambient techno, playable and editable in Eddy, that holds up as a finished record. The user will attach "Polynomial-C" by Aphex Twin as a quality bar. Measure broad qualities only: loudness, tonal balance, width, density, dynamics, tempo range. Don't transcribe, sample or imitate its melody, chords, drum patterns or arrangement, and never commit the file. The user asked for an as-is remake and argued fair use; the last session declined that and offered B instead.

**B. Exact reproduction.** Rebuild a track as closely as possible, from either a recording the user owns or a CC0 or CC BY track. For the second, find three with layered pads, arpeggios and programmed drums, check each licence at its source, and let the user pick. Credit the artist.

**C. Left alone.** Render 30 minutes of the default with no input. Check loudness drift, harsh peaks, sudden jumps, and how soon it audibly repeats.

**Judge.** The user asked for a separate subagent.
- Give it the rubric, renders, measurements and screenshots, not your explanations.
- Agree the rubric and pass marks with the user first: sound, mix, long-form interest, comfort, style, originality, first-use clarity, visuals. For B, also notes, timing, tone and loudness against the source.
- Repeat until all pass. Stop and show the user after two rounds without improvement, or eight in total.
- No agent here can hear. Say what was measured, and send the user audio at each milestone. Their ears decide.

## 8. Rules

- **Never push or merge to `live` without the user's OK.** It publishes the site. The OK given for v0.1 covered v0.1 only. Pushing your own branch is fine.
- **Leave Clack untouched.** Don't branch from `clack-domino-sandbox`.
- Commit under the user's GitHub identity, as in the git log, with no Claude author or co-author line.
- One commit per step. Run `npm test` before pushing.
- Plain HTML, CSS and JavaScript, no build step. The user is open to libraries: check the licence, vendor the file, record the decision.
- This repo is public. Don't copy code, pictures or details from the user's private repos into it without their OK.
- Original name, art and layout (D-006). No copyrighted music in the repo or on the site.
- Keep replies short. On long tasks, give a very short status about every two minutes.
- Record choices in `docs/DECISIONS.md` from the next free number. Design, art and architecture are yours to decide, including the name.

## 9. First steps

1. Read section 6's files and play the live version on a phone-sized screen.
2. Send the user a short plan for Phase 1 and wait for their OK.
3. Start with 4a: representation, then the rules baseline. Let the user hear it before going on to the models. Then the interaction and visual concepts.
4. Agree the direction and the judge's rubric. Then build.
