# Architecture

> Status: **Hue Recall v0.1**, **Glimpse v0.1**, **Pin Drop v0.2 (World, India, Nepal)**, **Beatween v0.1** and **Orbit v0.2** playable. Both games share `shared/js` + `shared/styles/game-kit.css`.
> The module table and state section below describe Hue Recall in detail; Glimpse mirrors the same shape (see "Glimpse" section).

## Principles

1. **Pure core, thin shell.** Game rules, color math and scoring are pure functions with no DOM access. The UI is a thin layer that renders state and reports intent.
2. **One wiring point.** `main.js` is the only module that imports from both the core and the UI.
3. **Data flows one way.** `user intent → main.js → state transition → new state → render`.

## Repository layout

```
panipuri-minigames/
├── CLAUDE.md                     # agent guide
├── README.md                     # non-technical setup + play guide
├── start.command                 # macOS double-click launcher (python3 http.server + open browser)
├── .nojekyll                     # GitHub Pages: serve files as-is (Pages deploys the `live` branch root)
├── .claude/launch.json           # "static" server config for the Claude desktop preview
├── docs/                         # long-term memory; docs/specs/ holds specs (games/<name>.md, pipeline, architect)
├── package.json                  # only "type": "module" + `npm test`; no dependencies
├── index.html                    # hub: links to each game
├── shared/                       # code used by more than one game (see "Shared code")
│   ├── js/
│   │   ├── dom.js                # el() element builder, onKey() page-level key listener, fillValues() for doc pages
│   │   ├── plot.js               # curvePath(): SVG path for y = f(x) (doc page charts)
│   │   ├── format.js             # formatPoints()
│   │   ├── rng.js                # createRng(seed), randomInt(), seedFromQuery()
│   │   ├── score.js              # roundScore(error, curve), totalScore()
│   │   ├── verdict.js            # verdictFor(score, verdicts)
│   │   └── components/
│   │       ├── countdown.js      # rAF countdown with caption + bar; onDone; stop()
│   │       └── round-badge.js    # "Round n / N" pill
│   └── styles/
│       ├── tokens.css            # colors, radii, fonts, shadows (light + dark)
│       ├── base.css              # reset, body, shared top bar
│       ├── game-kit.css          # stage, card, screens, buttons, segmented, round badge, countdown, result panel, summary list
│       └── hub.css               # hub page only
├── games/
│   └── hue-recall/
│       ├── index.html            # single mount point (#game) + module entry
│       ├── styles/
│       │   └── game.css          # Hue Recall only: intro, recreate, slider, result, summary
│       └── src/
│           ├── main.js
│           ├── config.js
│           ├── state/
│           │   └── game.js
│           ├── color/
│           │   ├── convert.js
│           │   ├── distance.js
│           │   ├── random.js     # randomHsb (uses shared rng)
│           │   ├── contrast.js
│           │   └── gradient.js
│           └── ui/
│               ├── components/
│               │   ├── slider.js
│               │   └── swatch.js
│               └── screens/
│                   ├── intro.js
│                   ├── memorize.js
│                   ├── recreate.js
│                   ├── round-result.js
│                   └── summary.js
│   ├── glimpse/                  # same shape; see "Glimpse" below
│   ├── pin-drop/                 # same shape + data/ and tools/; see "Pin Drop" below
│   ├── beatween/                 # tool; see "Beatween" below
│   └── orbit/                    # toy; see "Orbit" below
└── tests/
    ├── shared/
    │   ├── rng.test.js
    │   └── score.test.js
    ├── glimpse/                  # dots, error, game
    ├── pin-drop/                 # geo (project, haversine, describe), viewport, packs (bundled data checked), pick, game
    ├── beatween/                 # core (settings, scale, bands, lissajous), noise
    ├── orbit/                    # physics (energy, merge, bounce, preview), presets, world, camera, trails
    └── hue-recall/
        ├── convert.test.js
        ├── distance.test.js
        ├── random.test.js
        ├── score.test.js
        ├── game.test.js
        └── ui-helpers.test.js    # contrast, gradient, verdict
```

## Module responsibilities

| Module                    | Responsibility                                                         | Pure? |
|---------------------------|------------------------------------------------------------------------|-------|
| `config.js`               | All tunables: rounds, difficulties, target/slider ranges, slider start, verdicts, score curve | yes   |
| `color/convert.js`        | HSB → RGB → hex, RGB → XYZ → CIELAB                                    | yes   |
| `color/distance.js`       | CIEDE2000 ΔE between two Lab colors                                    | yes   |
| `color/random.js`         | Constrained random HSB (uses `shared/js/rng.js`)                       | yes   |
| `color/contrast.js`       | Light vs. dark text ink for a background color                         | yes   |
| `color/gradient.js`       | Hex stops for a slider track (one channel swept)                       | yes   |
| `state/game.js`           | Game state shape + transitions, selectors                              | yes   |
| `ui/components/slider.js` | One vertical slider: pointer drag + keyboard, ARIA, gradient track     | no    |
| `ui/components/swatch.js` | Color block with label + hex                                           | no    |
| `ui/screens/*.js`         | Render one phase; report intent via callbacks; return cleanup          | no    |
| `main.js`                 | Holds state, maps phase → screen, commits transitions, owns the RNG    | no    |

Shared modules (`shared/js/…`) are listed in the layout above.

Timers live in UI components (the countdown), never in state; the screen's cleanup cancels them.

## Game state

```js
{
  phase: 'intro' | 'memorize' | 'recreate' | 'roundResult' | 'summary',
  difficulty: 'easy' | 'hard',
  roundIndex: 0,                 // 0-based
  rounds: [                      // one entry per round, filled as play progresses
    { target: {h, s, b}, guess: {h, s, b} | null, deltaE: number | null, score: number | null }
  ],
}
```

Transitions (all pure, `(state, ...args) → newState`):

| Function               | From              | To                             |
|------------------------|-------------------|--------------------------------|
| `createGame(opts)`     | —                 | `intro`                        |
| `setDifficulty(s, d)`  | `intro`/`summary` | same phase, new difficulty     |
| `startGame(s, rng)`    | `intro`/`summary` | `memorize` (targets generated) |
| `endMemorize(s)`       | `memorize`        | `recreate`                     |
| `submitGuess(s, g)`    | `recreate`        | `roundResult` (scored)         |
| `nextRound(s)`         | `roundResult`     | `memorize` or `summary`        |

Invalid transitions **throw**. Selectors: `currentRound(s)`, `gameTotal(s)`, `memorizeMs(s)`.
`rng` is injected (`createRng(seed)` from `shared/js/rng.js`), so games are reproducible in tests.

Color shapes: HSB `{h: 0–360, s: 0–100, b: 0–100}`, RGB `{r, g, b}` as unrounded 0–255 floats, Lab `{L, a, b}` (D65).

## Screen contract

Every screen module exports one function:

```js
/**
 * @param {HTMLElement} root   container to render into
 * @param {object} props       data needed for this phase
 * @param {object} handlers    callbacks for user intent (e.g. onSubmit)
 * @returns {() => void}       cleanup (remove listeners, stop timers)
 */
export function renderX(root, props, handlers) { ... }
```

`main.js` calls the previous screen's cleanup before rendering the next.

## Render loop (`main.js`)

```
commit(nextState) → state = nextState → cleanup() → root.replaceChildren() → screens[state.phase]()
```

- Each phase re-renders the whole card. Slider drags do **not** go through state: the recreate screen keeps its working guess locally and reports it once on submit.
- Exception: difficulty toggling on the intro commits with `{ rerender: false }` because the screen updates its own buttons (keeps keyboard focus).
- Primary actions are also bound to **Enter** via `onKey`, which ignores auto-repeat so one press can't skip two phases.
- `?seed=<n>` in the URL makes target colors and starting hues reproducible.

## Glimpse

```
games/glimpse/src/
├── main.js                 # same render loop as Hue Recall
├── config.js               # ROUNDS, DIFFICULTIES(flashMs), READY_MS, COUNT_BANDS, DOT_LAYOUT, GUESS_LIMITS, SCORE_CURVE, VERDICTS
├── dots/counts.js          # one count per band, shuffled
├── dots/layout.js          # rejection-sampled non-overlapping dots in a unit square
├── scoring/error.js        # ratioError |ln(g/a)|, percentOff
├── state/game.js           # phases intro → ready → flash → guess → roundResult → summary
└── ui/
    ├── components/field.js # SVG dot field (viewBox 0 0 1 1)
    └── screens/            # intro, ready, flash, guess, round-result, summary
```

Round: `{ count, dots: [{x, y}], guess, error, score }`. Transitions: `startGame`, `endReady`, `endFlash`, `submitGuess` (throws `RangeError` unless `isValidGuess`), `nextRound`. The flash screen owns a `setTimeout`; its cleanup clears it.

## Pin Drop

```
games/pin-drop/
├── data/maps/<id>.json      # {bounds, countries: SVG path}; equirectangular, x = lon, y = −lat (degrees).
│                            #   Country maps add focus (the country), states (internal lines only) and note (provenance);
│                            #   Nepal also has districts, locals (palikas, fade in on zoom) and rivers
├── data/packs/*.json        # {id, name, map, scoreScaleKm, source, places: [{name, detail, lat, lon, tier 1–3, region,
│                            #   blurb?, wikidata?, osm?, clue?, shape?: {kind: line|area, paths: [[lon, lat]…]}}]}
├── tools/                   # run by hand, stdlib Python (see each file's header for its command):
│   ├── geojson-to-map.py        # world map (Natural Earth 1:110m)
│   ├── build-region-map.py      # country map: Natural Earth 1:10m point-of-view outline + admin-1 state lines;
│   │                            #   "cod" mode (Nepal): Survey Dept. admin-0/admin-3 via HDX → provinces, districts, palikas, rivers
│   ├── nepal-palikas.py         # 753 palikas (HDX) → OSM town point inside each → nepal-palikas.json (resumable)
│   ├── nepal-cities.py          # nepal-palikas.json + nepal-cities-source.json (HQs, spellings, tiers) → nepal-cities pack
│   ├── geocode-nepal.py         # nepal-*-source.json → OSM (district-checked), HOT waterways, Wikidata points → pack
│   ├── places-to-packs.py       # world capitals/cities (Natural Earth 1:50m)
│   ├── region-packs.py          # a country's capitals/cities (Natural Earth 1:10m), tiers from fame.json
│   ├── geocode-landmarks.py     # *-landmarks-source.json → OSM Nominatim → landmarks pack (osm + wikidata ids)
│   ├── fetch-fame.py            # every pack's wikidata ids → Wikipedia language counts → fame.json
│   └── apply-fame.py            # promote (never demote) landmark tiers from fame.json
├── how.html
└── src/
    ├── main.js              # fetches packs + maps once, then the usual render loop
    ├── config.js            # ROUND_OPTIONS, MAPS (label, detailLabel, gridStep, topics → packs), DIFFICULTIES, SCORE_CURVE, VERDICTS, MAP_VIEW
    ├── geo/project.js       # lat/lon ↔ map units, bounds rect, clamp
    ├── geo/haversine.js     # distanceKm, bearingDeg, compassPoint
    ├── geo/viewport.js      # pure pan/zoom: view {cx, cy, zoom} → viewBox; zoomAt, panBy, fitPoints, screen ↔ map
    ├── geo/describe.js      # formatKm, directionHint (on-target radius scales with the pack)
    ├── geo/shape.js         # nearestOnShape (rivers, areas: 0 km inside), insideArea
    ├── data/load-pack.js    # validatePack (pure), loadPack(url, fetch)
    ├── data/pick-places.js  # poolFor(packs, tiers), pickPlaces (seeded; spreads regions and packs)
    ├── data/clue.js         # clueFor(place, {showDetail}) → {type: 'text', …} or the place's own clue; answerLabel
    ├── state/game.js        # intro → clue → reveal → summary
    └── ui/
        ├── components/world-map.js     # SVG map + HTML pins/dots (constant size), ResizeObserver, frame()
        ├── components/map-gestures.js  # pointer → tap / pin drag / pan / pinch / wheel intents
        ├── components/clue.js          # one renderer per clue type (text now; photo later for Lost Lens)
        └── screens/                    # intro (preview map of the current pool), clue, reveal, summary
```

Round: `{ place (with packId, scaleKm), guess, target, distanceKm, score }`; `target` is the place's point, or for a shape the nearest point of it. Transitions: `createGame({mapId, topic, difficulty, roundCount})`, `setOptions`, `startGame(state, packsById, rng)`, `submitPin` (throws `RangeError` unless `isValidPin`), `nextRound`. The clue screen keeps the working pin locally and reports it once on "Lock it in". Score scale comes from the place's pack, so a regional pack can be stricter. **Adding a country map:** add it to `REGIONS` in `build-region-map.py` (focus code, bounds, point-of-view file, admin-1 remaps for areas a neighbour administers) and in `region-packs.py` (capitals, renames, zones), write `tools/<id>-landmarks-source.json`, run the tools (order: map → region-packs → geocode-landmarks → fetch-fame → region-packs → apply-fame), then add a `MAPS` entry in `config.js`. Nepal took a different route because Natural Earth's Nepal data is outdated: map from the Survey Department (HDX) → `nepal-palikas.py` → `nepal-cities.py`, and `geocode-nepal.py` for landmarks and nature, then the map again with the nature pack (rivers layer); D-035. Tests check every map × topic × difficulty has enough places, every place and shape lies inside its map, and Nepal's cities cover all 77 districts.

## Beatween (tool)

A toy/tool rather than a round-based game, so it **doesn't use the phase state machine or the card**. It's a one-screen instrument whose controls are updated in place (no re-render, so sliders keep working mid-drag).

```
games/beatween/src/
├── main.js                 # holds settings, drives engine, calls each control's update()
├── config.js               # FREQ_RANGE, presets, bands, noise, timer, AUDIO levels, VISUAL tempo
├── state/settings.js       # pure: setChannel (link keeps the beat), stepChannel (½ −1 +1 ×2), setBeat, presets…
├── tone/{scale,bands}.js   # log slider mapping; band names
├── audio/noise.js          # pure pink/brown generators + loop crossfade
├── audio/engine.js         # Web Audio: 2 sines → ChannelMerger (L/R) → master; noise → master
├── visual/lissajous.js     # pure XY figure + slowed tempo (no flicker)
├── storage.js              # guarded localStorage
└── ui/                     # scope (canvas), beat-control, channel-panel, link-toggle, presets, transport, icons
```

Styles: `games/beatween/styles/app.css` (doesn't use `game-kit.css`). Layout: scope over deck on phones; side by side when ≥ 860 px wide or landscape ≤ 540 px tall; `body` is one screen tall and `.app` scrolls only as a fallback.

## Orbit (toy)

A gravity sandbox. Like Beatween it is a one-screen toy with no phase machine and no card: **one continuous `requestAnimationFrame` loop** in `main.js`. Controls are built once and updated in place.

```
games/orbit/src/
├── main.js                 # owns world + loop; accumulator → advance(); camera eases to the center of mass; zoom; saves
├── config.js               # sim units (= real units, see UNITS), G, softening, DT, SIM_RATE, speeds, ranges, kinds, launch, zoom, trails
├── storage.js              # guarded localStorage for saved systems
├── physics/                # pure
│   ├── gravity.js          # O(n²) softened accelerations, energy, momentum
│   ├── integrate.js        # leapfrog (kick-drift-kick) step
│   ├── collide.js          # merge (momentum-conserving) or bounce (impulse + COM-neutral separation)
│   └── predict.js          # aim preview: probe vs frozen bodies, capped steps, stops on a hit
├── sim/                    # pure
│   ├── bodies.js           # body shape, radiusOf, kindOf, nameOf, centerOfMass, recenter
│   ├── units.js            # sim ↔ days, AU, km/s, solar masses
│   ├── solar-system.js     # J2000 elements → state vectors (Kepler), real periods
│   ├── presets.js          # Solar system, Heavy planets, Binary star, Chaos (+ start view, epoch)
│   ├── snapshot.js         # world ↔ JSON for saves, validated on restore
│   └── world.js            # world object + transitions (advance, launch, remove, setGravity, setStarMass…), stepsFor accumulator
├── view/                   # pure, no DOM
│   ├── camera.js           # world ↔ screen, hit test, easing
│   ├── format.js           # elapsed time, calendar date, rate, mass/speed/distance in real units
│   └── trails.js           # per-body history, sampled by distance moved
└── ui/
    ├── canvas-renderer.js  # draws a frame; colours from CSS custom properties; DPR-aware; starfield; AU rings; names
    ├── launcher.js         # pointer input: tap = select, drag = aim + launch, pinch / wheel = zoom
    ├── controls.js         # deck: play/pause, speed, reset, System button, log₂ sliders, chips
    ├── sky-overlay.js      # clock + rate, count → heaviest-bodies list, zoom buttons, paused badge, hint, inspector
    ├── systems-sheet.js    # <dialog>: presets, saved systems (load/delete), save form
    └── icons.js
```

- **Time:** fixed `DT` steps fed by an accumulator (`stepsFor`); real frame time is clamped to `MAX_FRAME_SECONDS` (hidden tabs) and steps per frame are capped.
- **World is immutable from outside:** `advance(world, n)` copies bodies once, mutates its copies for n steps, returns a new world plus the merges (used for selection follow + flash).
- **Body:** `{id, x, y, vx, vy, mass, radius, color, star, name}`; `color` is a palette slot (theme decides the colour), `star` marks what the Sun-mass slider scales and what glows, `name` is optional (Solar system planets).
- **Units (v0.2):** 1 distance unit = 0.01 AU, 1 mass unit = 0.001 M☉, so with G = 1 one time unit ≈ 1.838 days (r = 100 → 1 year). All real-unit readouts go through `sim/units.js` + `view/format.js`.
- **Zoom** is a view radius in `main.js` (not in the world); presets carry a starting view. Launch speed and preview step scale with it.
- **Styles:** `games/orbit/styles/app.css`. Sky is night in dark mode, a pale daylight chart in light mode; canvas has `touch-action: none`. Same responsive breakpoints as Beatween.

## Eddy (D-052 to D-058)

```
games/eddy/src/
├── main.js            # the only wiring point: history, player, picture, fingers, panels, lessons
├── config.js          # limits, sounds, timings. SOUNDS, MOODS and AIRS are append-only (links store positions)
├── music/scales.js    # pure: moods, chords, names, place → MIDI note
├── piece/             # pure: piece.js (data + edits), codec.js (link text), history.js (undo), presets.js
├── play/              # pure: sequence.js (ticks → notes, drift), pebble.js, shape.js (pad + hour → sound), transport.js
├── audio/             # synth.js (pure samples), desk.js (graph, live or offline), player.js (scheduler; uses shared/js/keeper.js), clip.js (WAV)
├── view/              # layout.js (pure geometry + hit test), looks.js (pure colours), pool.js (canvas), fog.js (WebGL)
├── input/touch.js     # tap / hold / drag / drop
├── learn/levels.js    # pure: ten lessons and their checks
└── ui/                # hud.js (frame), panels.js (sheet contents), parts.js (controls), icons.js
```

- **Time** is counted in sixteenth notes ("ticks"). `notesBetween(piece, from, to)` is the only source of notes, for the speakers, the picture and the clip.
- **Every edit** returns a new piece and goes through `app.edit(next, key)`. Edits with the same key undo as one.
- After changing anything it loads: `node shared/tools/stamp.mjs games/eddy`.
- After changing sound: run `tools/listen/` (commands in each file's header).

## Spintune (D-059 to D-067)

```
games/spintune/src/
├── main.js            # the only wiring point: the tune on the bench, its circles, screens and history
├── config.js          # first tune, sound, tones, settings, picture, import limits, worker version
├── storage.js         # the player's own tunes (localStorage), checked when read
├── tune/              # pure: tunes.js (55 tunes, notation in its header), parse.js, arrange.js (speed, key, part), search.js, spin.js (tune → circles + tuning)
├── wave/              # pure: series.js (steps → circles → curve), tuning.js, scale.js (slider), axis.js (names and marks), view.js (pan, zoom, hit test)
├── audio/             # render.js (pure: one loop of samples), player.js (crossfades, pause, mute, swap)
├── import/            # pure: midi.js, melody.js, stretch.js. drafting.js runs a file through them; audio.js decodes; listen-worker.js runs Basic Pitch
└── ui/                # stage.js (main picture), closeup.js (large circles), paint.js (shared drawing), sizes.js (chart + slider), waves.js, settings.js, circle-card.js, library.js, strip.js, importer.js, overview.js, icons.js
```

- **Time:** a loop runs from turn 0 to 1. Picture and sound both read `series.js`, so they can't disagree.
- **Changing a tune:** `arrange` then `spin` gives a new object. `player.load` starts it over, `player.swap` keeps the place. Nothing is changed in place.
- After changing any file it loads: `node shared/tools/stamp.mjs games/spintune`. After changing `listen-worker.js`, put its new version in `IMPORT.worker` first. Tests check both.
- `vendor/` is built by `tools/vendor.sh`. Never edit it by hand.

## "How it works" pages

Each game has `games/<name>/how.html`: a short, plain-language page on the mechanics, styled by `shared/styles/doc.css` and linked from the game's top bar (`.topbar__how`) and one line at the bottom of the hub. Numbers in the text sit in `<span data-value="key">default</span>` and an inline module fills them from the game's own `config.js` (via `fillValues`), so the page can't drift from the code; charts are drawn with `curvePath`. Keep them lean: what you see, how it's computed, the one or two choices worth explaining.

## Adding a new game

Every game follows Hue Recall's shape so any agent can find their way around.

1. **Spec first.** Add a section to `docs/PROJECT.md` (pitch, flow table, difficulty, scoring, out of scope) and get the user's OK.
2. **Folder.** `games/<kebab-name>/` with `index.html` (links `shared/styles/tokens.css`, `base.css`, `game-kit.css`, then its own `styles/game.css`; mounts into `#game.card`), `src/main.js`, `src/config.js`, `src/state/`, `src/scoring/`, `src/ui/{components,screens}/`.
3. **Pure core + tests.** State transitions in `state/game.js` with `PHASES`, `createGame`, `startGame(state, rng)`, and phase assertions that throw. Tests in `tests/<kebab-name>/`.
4. **Screens** follow the screen contract above (`renderX(root, props, handlers) → cleanup`), primary action also on Enter via `onKey`.
5. **How it works.** Add `how.html` (copy a sibling's shape) and the top-bar link.
6. **Hub + README.** Add a tile to `index.html` (+ art class in `shared/styles/hub.css`) and a row to the README game table.
7. **Docs.** Update this file's layout, `PROGRESS.md`, and log decisions.

### Shared code

`shared/` holds code that **two or more games** use. Games import it with relative paths, e.g. from `games/<g>/src/ui/screens/x.js`: `'../../../../../shared/js/dom.js'`; from `games/<g>/src/main.js`: `'../../../shared/js/rng.js'`.

- `shared/js/` — `dom.js`, `format.js`, `rng.js`, `score.js`, `verdict.js`, `keeper.js` (stuck audio on phones, D-049; Eddy and Spintune), `components/countdown.js` (caption is a parameter), `components/round-badge.js`. Pure ones are tested in `tests/shared/`.
- `shared/styles/game-kit.css` — the common card look incl. result panel and summary list; each game's own `styles/game.css` adds only its screens.

Rules:
- Game-specific code (Hue Recall's color math, slider, swatch) stays inside its game.
- Code moves to `shared/` only once a second game actually needs it — don't pre-share speculatively, and never copy-paste between games.
- Changing a shared module means re-checking **every** game that uses it (tests + a quick browser play).

## Musical and drawing toys (D-036)

- `games/phase/src/` — `config.js` defines scene routes and defaults. `main.js` coordinates projection, drawing, pointer input and playback. `state/physics.js` integrates the double pendulum and records note crossings. `sound.js` synthesizes impact buffers. `ui/sphere.js` renders cached bead textures.
- `games/loop-sketch/src/` — `source.js` decodes local files or samples the focus path in `games/pin-drop/data/maps/nepal.json`. `state/photo-edges.js` applies Gaussian smoothing, local Canny thresholds and edge linking to produce open or closed strokes. `state/trace.js` extracts filled silhouettes. Both share polyline simplification. `state/fourier.js` handles resampling, FFT, reconstruction and per-stroke clocks. `main.js` binds controls and passes the selected strokes to `ui/draw.js`. Source and trace settings repeat analysis. `state/circles.js` maps the coarse slider onto the exact count, which changes reconstruction.

### LoopSketch illustration

The module worker in `games/loop-sketch/src/illustration-worker.js` receives bounded grayscale pixels. `state/face.js` evaluates the converted frontal-face classifier in `state/cascade.js` (source and Intel license embedded). `state/illustration.js` reuses fine gradients from `state/photo-edges.js` for long contours and optional shorter face strokes. The worker returns only paths and a temporary box. No photo data leaves the device.

### Play pages and build information (D-040)

Include shared/js/play-touch.js on each game index only. The root touch-action permits scrolling. Individual interactive surfaces keep their own pointer handling. A cancelable multi-touch and WebKit gesture fallback protects mixed targets. The ?zoom=browser link in each how.html restores browser gestures.

On expanding “What’s new & build ID”, shared/js/build-info.js revalidates the same-origin app and shared files listed in shared/build-files.json. The ID is the slug and first 12 hex digits of SHA-256 over JSON pairs of sorted paths and text (shared first, then app). It identifies current served content, including help, rather than a Git SHA or an older tab's in-memory state. HTTPS or localhost is required. Play incurs no hashing requests. After adding, removing or renaming files, run `node tests/shared/build-files.test.js --refresh`. Extend its file types for new asset formats. Keep dated release notes in each how.html.

## Clack (D-041 to D-043)

- `src/room.js` is the single description of the room. Layout, physics, camera, sound and drawing read it, so furniture is changed in one place.
- `src/layout/` is pure: pieces (what is saved and shared) expand into dominoes, steps and balls (`expand.js`). `bridge.js` sets heights over furniture and crossings. Pieces expand in order, so later lines bridge earlier ones.
- `src/physics/`: `world.js` (Rapier, streaming, knocks) → `runner.js` (time to steps) → `worker.js`, with `client.js` on the page. `runner.js` runs unchanged in Node tests.
- `src/view/`: `dominoes.js` draws 13-unit squares of the room as instanced lots with two levels of detail. `light.js` patches three's light chunk. `director.js` and `camera-rig.js` are pure.
- `src/audio/`: `synth.js` and `plan.js` are pure; `sound.js` holds the Web Audio graph.
- `src/main.js` is the only module that knows them all. `window.clack` exposes state for tests.
