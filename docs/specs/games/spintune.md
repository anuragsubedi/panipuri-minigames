# Spintune — name the tune from its circles (game + toy)

> **Status:** approved, in progress on branch `spintune` · **Type:** game with a free-play mode
> The user approved building this and releasing it to `live` once the definition of done is met (2026-12-30).

**Pitch:** A tune starts as one turning circle. Add circles until you can name it. Fewer circles score more.

## Where it stands

Done: `src/tune/tunes.js` (55 tunes), `src/tune/parse.js`, `tests/spintune/tunes.test.js`, `tools/` (Basic Pitch bundling script).
Not started: everything else below. No page exists yet, so there is no hub tile.

## How it works

A melody is a step curve: time across, pitch up in semitones. Its Fourier series is `y = r0 + Σ r_n sin(n·x + φ_n)`; each term is one circle. The sum of the first N terms is drawn and played as a gliding pitch.

- **Don't reuse LoopSketch's `state/fourier.js`.** It samples by distance along a line, so a held note would take no time, and it adds circles by size. Here circles go in order of frequency, 1 to N.
- Notes are steps, so each coefficient has an exact formula (sum over notes). No FFT is needed.
- Checked against the user's four screenshots of a YouTube Short: Für Elise, levels exactly on a semitone grid. The 1 and 5 circle frames loop only the first 24 sixteenths and match a rebuild to under 1 px. The 20 circle frame is off by a median of 10 px (a third of a semitone), unexplained.
- Every note of the 48-sixteenth phrase is within half a semitone from about 65 circles. The count doesn't rise steadily: more circles can briefly put a note out.

## Suggested design (not binding)

- **Modes:** Guess (5 rounds, 4 choices, `?seed=`) and Explore (pick any tune, slider 1 to 300 circles, show the notes).
- **Stages:** 1, 5, 12, 20, 40, 80, 300 circles, worth 100, 90, 75, 60, 40, 25, 10. A wrong guess costs 15 and adds circles. Wrong choices come from the same pack and never from a tune's `like` list.
- **Picture:** circles on the left; the pen's height feeds a curve that rolls away to the right. Own look: don't copy the video's layout, wording or branding (D-006).
- **Sound:** compute one loop into an AudioBuffer for each circle count and crossfade between them. It loops exactly, is pure and testable in Node, and avoids Safari's pitch automation. Fade note attacks in as pitches become right, otherwise the rhythm gives the tune away at one circle.
- Eddy's `audio/keeper.js` handles stuck iPhone audio (D-049). A second game now needs it, so move it to `shared/js/`, then update Eddy's import, test and stamp.
- Use `shared/tools/stamp.mjs` and `shared/js/fresh.js` as Eddy does. Place the hub tile next to LoopSketch.

## Your own tunes (the user asked for this)

- Load a `.mid`, or an MP3 or other audio file. Pick the start of a stretch of about 12 seconds, because the user wants the most recognisable part. Name it; it joins the quiz as "My tunes". Everything stays on the device (`localStorage`).
- Audio to notes: Spotify's Basic Pitch (Apache-2.0). `tools/vendor.sh` writes `vendor/`: about 820 KB of script (208 KB gzipped) and a 0.9 MB model. **It has bundled successfully but has never been run on audio.** Load it only when someone picks an audio file.
- Input must be mono at 22,050 Hz (`OfflineAudioContext`). Then reduce to one line: loudest and highest note, favouring small steps. Full mixes will be rough; say so in the interface.
- This is an approved exception to "no dependencies". Record it in `DECISIONS.md` as Clack's was (D-041).

## Songs

Built-in tunes are traditional or were published before 1929, typed by hand, because the site and repo are public. The user first asked for modern songs and film and game scores, and suggested taking MIDIs from the web. That was declined: those melodies are copyrighted. So "modern" became Old favourites, and the film and game packs use old tunes that became famous there. Players add anything else from their own files.

**Notes checked against a published score of the same piece** (Mutopia or Nottingham, pitch order only, allowing for ornaments): fur-elise, nachtmusik, mountain-king, pathetique, minuet-in-g, turkish-march, sonata-facile, toreador, silent-night, amazing-grace, saints, blue-danube, william-tell, entertainer, greensleeves, moonlight, daisy-bell.
**Everything else was typed from memory and not confirmed.** Bars add up, but listen to them. Least certain: nocturne (last bar simplified), yankee-doodle (last bars differ from a fife version), pop-weasel, mo-li-hua, valkyries, spring. The film and game links in `clue` are from memory too: check them, above all Lemmings, Eternal Sonata, Civilization VI and King's Quest.

The user also shared two Vinheteiro videos ("10 Songs…" and "100 Songs You've Heard And Don't Know The Name"). Five of the second's pieces were added to Classical. The first one's list couldn't be read.

## Definition of done

1. At least 50 tunes, ten or more a pack, every bar adding up, each opening on its best-known part. Unconfirmed tunes checked against a score or by ear.
2. The circle maths agrees with a separately written calculation and with the screenshots.
3. Guess, Explore, MIDI import and audio import work start to finish at 375×667 and 1280×800, light and dark, with no console errors or sideways scroll.
4. Rendered sound is measured to hit the right pitches, with no clicks at the loop.
5. `npm test` passes, including new tests for every pure module.
6. Hub tile, README row, `how.html`, `PROJECT.md`, `ARCHITECTURE.md`, `PROGRESS.md` and `DECISIONS.md` updated.
7. Merged and pushed to `live`, then checked on the public URL. Say plainly that no real iPhone has been tested.

Commits go under the user's own name, with no co-author line.
