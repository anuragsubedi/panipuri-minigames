# Decision Log

Append-only. Each entry: context, decision, why, consequences. Supersede rather than edit.

---

## D-001 · Vanilla HTML/JS with native ES modules, no build step

- **Date:** 2026-10-26
- **Context:** Quick, iterative prototype that must stay readable and maintainable.
- **Decision:** Plain HTML/CSS/JS using `<script type="module">`. No npm, bundler or framework.
- **Why:** Zero setup, nothing to upgrade, any browser can run it. Modules give us real file-level separation.
- **Consequences:** Must be served over HTTP (`python3 -m http.server`), not `file://`.

## D-002 · Pure core separated from DOM

- **Date:** 2026-10-26
- **Decision:** `state/`, `color/`, `scoring/` contain only pure functions; `ui/` renders; `main.js` wires.
- **Why:** Logic is testable with `node --test` without a browser; UI can be restyled without touching rules.
- **Consequences:** Timers live in `main.js`/UI components, never in state.

## D-003 · Tests via Node's built-in test runner

- **Date:** 2026-10-26
- **Decision:** `node --test tests/` for pure modules. No test framework.
- **Why:** Keeps the zero-dependency promise.

## D-004 · CIEDE2000 for color distance

- **Date:** 2026-10-26
- **Context:** Scoring must feel fair; equal RGB distances are not perceptually equal.
- **Decision:** Compare colors in CIELAB using CIEDE2000.
- **Why:** Current standard for perceptual difference; ~60 lines of pure code.
- **Alternatives:** RGB Euclidean (unfair), ΔE76 (simpler but over-penalizes saturated colors).

## D-005 · HSB sliders as the input method

- **Date:** 2026-10-26
- **Decision:** Three vertical sliders: hue, saturation, brightness.
- **Why:** Maps to how people describe color ("a darker, duller blue"); easy to render live gradients.

## D-006 · Original identity

- **Date:** 2026-10-26
- **Decision:** The game is named **Hue Recall** with its own visual design and copy. The memorize-and-recreate mechanic is a common genre; we do not copy any existing product's branding, layout or text.

## D-007 · Minimal package.json for ESM + test script

- **Date:** 2026-10-26
- **Context:** Node treats `.js` as CommonJS unless told otherwise; tests import the browser ES modules directly.
- **Decision:** Root `package.json` with only `"type": "module"` and `"test": "node --test \"tests/**/*.test.js\""`. No dependencies, ever.
- **Why:** Same source files run in the browser and in Node without duplication or renaming to `.mjs`.

## D-008 · Score curve: max · exp(-(ΔE / scale) ^ shape)

- **Date:** 2026-10-26
- **Decision:** Starting values `scale = 22`, `shape = 1.6` (in `config.js`).
- **Resulting points:** ΔE 2.3 → 9.73 · 5 → 9.11 · 10 → 7.53 · 20 → 4.24 · 30 → 1.93 · 50 → 0.24.
- **Why:** `shape > 1` keeps barely-noticeable errors near-perfect; decay is smooth with no cliffs. To be tuned in Step 4.

## D-009 · Pure state transitions throw on invalid phase

- **Date:** 2026-10-26
- **Decision:** `state/game.js` transitions assert the current phase and throw otherwise.
- **Why:** Wiring bugs in `main.js` (e.g. double submit) fail loudly instead of corrupting state.

## D-010 · Slider start position: random hue, S 50, B 75

- **Date:** 2026-10-26
- **Decision:** Each round the hue slider starts at a random value; saturation and brightness start at 50 / 75 (`START_GUESS` in `config.js`).
- **Why:** A random hue stops the player anchoring to the same spot; mid-high S/B keeps every track's gradient readable (at S = 0 the hue track goes grey).

## D-011 · Shared styles across games

- **Date:** 2026-10-26
- **Decision:** `shared/styles/{tokens,base}.css` hold the design tokens, reset and top bar for the hub and every game; each game adds only its own stylesheet.
- **Why:** One visual identity for the collection without games importing from each other.

## D-012 · Whole-card re-render per phase; no virtual DOM

- **Date:** 2026-10-26
- **Decision:** On every state change `main.js` cleans up the current screen and renders the next from scratch. High-frequency input (slider drags) stays local to the screen.
- **Why:** Five small screens make full re-renders cheap and keep each screen a single function with no diffing logic.

## D-013 · Pointer capture + ARIA slider instead of `<input type="range">`

- **Date:** 2026-10-26
- **Decision:** Custom vertical slider (`role="slider"`, arrow / Shift / PageUp / Home / End keys, pointer capture for drag).
- **Why:** Native vertical range inputs are inconsistent across browsers and hard to style with live gradients and a color-filled thumb.

## D-014 · Hue Recall polish parked; prioritize new games

- **Date:** 2026-10-26
- **Context:** After playing v0.1 the user found it "pretty playable" and chose not to do the planned Step 4 (playtest & polish).
- **Decision:** Hue Recall stays at v0.1. Its polish ideas move to the backlog in `PROGRESS.md`. New effort goes to new games.
- **Consequences:** Don't tune or polish Hue Recall unless the user asks.

## D-015 · Non-technical README + macOS double-click launcher

- **Date:** 2026-10-26
- **Decision:** Root `README.md` written for non-coders; `start.command` starts `python3 -m http.server 5173` bound to 127.0.0.1 and opens the browser. If the port is already in use it just opens the browser.
- **Why:** Lowest-effort start for a layperson without adding tooling or dependencies. Python 3 ships with/is easily installed on macOS.
- **Consequences:** README must stay jargon-free; `CLAUDE.md` remains the technical entry point.

## D-016 · Second game: Glimpse (proposed)

- **Date:** 2026-10-26
- **Decision:** Proposed a dot-count estimation game ("Glimpse") as game 2; spec in `PROJECT.md`. Awaiting user approval.
- **Why:** Quick (≈1 min), tests a different perceptual skill (number sense) than Hue Recall, reuses the card / screen / render-loop architecture, and is a generic genre rather than a copy of a specific product.
- **Scoring:** ratio-based error `|ln(guess/actual)|` so being 10% off feels the same at 10 dots and 100 dots.

## D-017 · Shared JS/CSS extracted ahead of Glimpse

- **Date:** 2026-10-26
- **Decision:** Moved `dom.js`, `format.js`, the countdown and round badge components, and the RNG (`createRng`, `randomInt`, new `seedFromQuery`) into `shared/js/`; moved card/screen/button/segmented/countdown CSS into `shared/styles/game-kit.css`. Countdown caption is now a parameter. Hue Recall imports from `shared/`; behaviour unchanged (same seed → same game).
- **Why:** Glimpse needs the same building blocks; one copy avoids drift. Moves used `git mv` to keep history.
- **Not moved:** Hue Recall's result/summary styles (`result__*`, `summary__*`) — revisit in Glimpse step 3 if Glimpse reuses them.

## D-018 · Glimpse v0.1 shipped; more shared code

- **Date:** 2026-10-26
- **Decision:** `score.js` and `verdict.js` moved to `shared/js/` (both games use the same decaying curve and verdict lookup). Result panel and summary list CSS moved into `game-kit.css`. Glimpse renders dots as SVG in a unit-square viewBox; guesses are typed (numeric keypad on phones) with −/+ steppers.
- **Why:** Avoid duplicate code; SVG scales crisply to any card size.
- **Note:** The user asked for faster, terser work, so steps 2–3 were finished back to back.

## D-019 · Future-game specs + AGENTS.md

- **Date:** 2026-10-26
- **Decision:** `docs/GAME-SPECS.md` holds ranked, self-contained proposals (not approved builds) for Orbit, Pin Drop, Keyfall, Breakbench, Drift, Lost Lens and Blockyard. Each has a sanity check. `AGENTS.md` points any agent tool at `CLAUDE.md`.
- **Why:** The user wants to build games independently in fresh sessions and in other tools (Cursor, Codex, Antigravity).
- **Notable calls:** a full street-imagery geo game is split into Pin Drop (map-only, first) and Lost Lens (a photo pack inside Pin Drop). Breakbench recommends its own engine over wrapping AGPL Strudel. Blockyard likely needs a dependency exception.

## D-020 · Proposed pipeline: GitHub Pages + Actions, PR-only flow (proposal)

- **Date:** 2026-10-26
- **Status:** proposed, not implemented.
- **Proposal:** `npm run verify` (zero-dep checks: tests, import graph, relative links, game registry, no deps, size) and `npm run build` (assemble `_site/`); CI on every PR; deploy `main` to GitHub Pages; agents work on branches and never merge their own PRs; Phase 2 adds Cloudflare Pages previews and CI-only Playwright smoke tests.
- **Why:** The site is static, so free hosting and sub-minute CI are enough. Previews let the user play a branch before merging.

## D-021 · Long-term hosting view (proposal)

- **Date:** 2026-10-26
- **Status:** proposed.
- **View:** GitHub Pages is fine for Phase 1. Longer term, Cloudflare (Pages or Workers static assets) is preferred: unmetered static traffic, previews, custom headers (COOP/COEP), commercial use on free tier, and Workers/Durable Objects for future server features. Vercel is preferred only if moving to Next.js (Hobby tier is non-commercial). Host-agnostic `_site/` keeps switching cheap. Details in `docs/PIPELINE-SPEC.md` → Hosting choice.

## D-022 · Host: GitHub Pages; server features on Cloudflare Workers

- **Date:** 2026-10-26
- **Decision (user):** Deploy the static site to GitHub Pages. When games need server compute (leaderboards, multiplayer, keeping API keys secret), add Cloudflare Workers as a separate backend; the site stays on Pages.
- **Supersedes:** the open hosting question in D-020/D-021.

## D-023 · Architect agent for PR review and merge (proposal)

- **Date:** 2026-10-26
- **Status:** proposed; depends on the pipeline (D-020).
- **Decision:** Authors never merge their own PRs. A separate Architect agent (its own GitHub App identity) reviews every CI-green PR. It auto-merges only **tier A** PRs (changes confined to one game + append-only hotspot edits + docs); tier B (`shared/`, multi-game) and tier C (`.github/`, `scripts/`, `package.json`, agent guides) need the user, enforced by CODEOWNERS. The tier comes from a deterministic path-classification script, not the model.
- **Why:** Lets builder agents ship routine work end-to-end while the user keeps control of shared code, pipeline and policy. Guards against PRs rewriting their own reviewer, the `GITHUB_TOKEN` no-trigger gotcha, and prompt injection via PR content.

## D-024 · Phone-first agent workflow is a design goal

- **Date:** 2026-10-26
- **Context (user):** The user wants to start agent sessions from a phone (cloud sessions) to add features and games ad hoc.
- **Decision:** Treat cloud/phone sessions as first-class. The build/verify must need only git, Node 22 and Python 3; results reach the user as PRs with preview links. PR previews (Cloudflare Pages, previews only, production still on GitHub Pages) and CI browser smoke tests move up to Phase 1.5; an issue-driven `@claude` mention flow comes in Phase 2.
- **Why:** On a phone, the user can't open an agent's localhost, and cloud agents may lack a browser, so previews and automated browser checks are the only practical way to see and trust changes.

## D-025 · Release branch `live`, served directly by GitHub Pages

- **Date:** 2026-10-26
- **Decision (user):** A new branch **`live`** is the release branch. GitHub Pages deploys it via "Deploy from a branch" (root, `.nojekyll`, no Actions) at https://anuragsubedi.github.io/panipuri-minigames/. Agents commit and push to `live` directly (after the user OKs a change in-session), with no PR or merge step. `main` stays as an older snapshot; a PR `live → main` records the harness overhaul.
- **Why:** The user wants agents (including phone-driven cloud sessions) to ship quickly without PR merge overhead. A static site with no build step can be served straight from the branch.
- **Trade-off:** No CI gate, so a bad push goes live (mitigated by `npm test` before pushing; fix by pushing a revert). The CI/PR flow in `docs/specs/pipeline.md` remains the long-term plan.

## D-026 · Specs folder; Architect agent is long-term

- **Date:** 2026-10-26
- **Decision:** `docs/GAME-SPECS.md` was split into `docs/specs/README.md` (rules, ranking, build order) plus one file per game in `docs/specs/games/`, each with a status header. `PIPELINE-SPEC.md` and `ARCHITECT-AGENT-SPEC.md` moved to `docs/specs/pipeline.md` and `docs/specs/architect-agent.md`. Earlier decision entries keep their old paths (append-only log).
- **Why:** Agents read and edit only the spec they need, which keeps context small and avoids conflicts between parallel edits.
- **Also (user):** The Architect PR-review/merge loop is a long-term goal for when panipuri scales massively, not near-term work.

## D-027 · `live` is the default branch

- **Date:** 2026-10-26
- **Decision (user):** GitHub default branch set to `live`, so fresh clones and cloud/phone agent sessions start on the release branch.

## D-028 · Beatween (binaural tool) design choices

- **Date:** 2026-10-27
- **Name:** spec "Drift" shipped as **Beatween** (the beat lives between the two tones). User asked for a fitting name.
- **Layout:** a one-screen instrument (not the game card): XY scope + control deck, stacked on phones, side by side on wide/landscape. Controls update in place instead of re-rendering.
- **Visual:** XY Lissajous of left vs right tone, phosphor afterglow; morph speed is the beat **slowed and capped (≤ 0.9 Hz)** to avoid 2–40 Hz flicker (photosensitivity). Scope is always dark; the rest follows the theme.
- **Controls:** per-ear typed value + log slider + ½ / −1 / +1 / ×2; link toggle keeps the beat when either ear moves; beat ± on the scope moves the right ear.
- **Audio:** ChannelMerger for exact L/R separation; `navigator.audioSession.type = 'playback'` (iOS silent switch) when available; screen wake lock while playing (phones stop audio on lock); context suspended after fade-out.
- **Copy:** no health claims ("Not medical advice", "keep the volume low").

## D-029 · Orbit (gravity sandbox) design choices

- **Date:** 2026-10-27
- **Scope:** v0.1 is the spec minus the "mission" stretch mode (candidate for v0.2). 2D only; a 3D take could be a separate spec later.
- **Physics:** leapfrog (kick-drift-kick) with fixed `DT = 0.05`, accumulator, real time clamped to 0.25 s, ≤ 400 steps/frame; Plummer softening 1.5; O(n²); cap 50 bodies; bodies > 2400 units from the center of mass are dropped. Energy drift < 1% over 20 000 steps (tested).
- **Units:** G = 1, Sun mass 1000, view radius 250, 20 sim time units per real second at 1×. Gravity and Sun mass are **multipliers** on a log₂ slider (0.25×–4×, 1× in the middle; tap the value to snap back to 1×).
- **Stars are flagged** (`star: true`), not inferred from mass, so the Sun-mass slider can scale them down and back. Merges keep the heavier body's id and colour.
- **Camera** eases toward the center of mass, so launched momentum doesn't carry the system off screen.
- **Launch:** drag from empty sky; arrow + predicted path (others frozen, 300 coarse steps, dots at equal time so spacing shows speed, ✕ on a hit). Tap selects. Launch size cycles Moon / Planet / Giant.
- **Look:** sky is night (canvas starfield) in dark mode and a pale daylight chart in light mode; planets lit from the brightest star; tapered fading trails; merge ring flash (off with reduced motion, which also starts at ½×). Deck uses the house tokens.
- **Hub:** new "Toys" section (Beatween + Orbit).

## D-030 · Orbit v0.2: real units, clock, masses, Solar system, saves

- **Date:** 2026-10-27
- **Real units, same numbers:** 1 unit = 0.01 AU, 1 mass unit = 0.001 M☉, G = 1 ⇒ 1 time unit ≈ 1.838 days (Gauss's constant). Existing presets didn't change; their readouts became honest.
- **Clock:** elapsed time ("3 yr 4 mo"), or a calendar date when the system has an epoch (Solar system starts 1 Jan 2000); a rate line ("1 s ≈ 5.3 weeks"). Speeds changed to ¼×, 1×, 4×, 16×, 64× (≈ 9 days to 6.4 years per second).
- **Kinds by real thresholds:** rocky < 10 M⊕, gas giant < 13 M♃, brown dwarf < 80 M♃, else star. Launch sizes Earth / Jupiter / Brown dwarf. The old "Inner planets" preset is renamed **Heavy planets** (its bodies are Jupiter-class, kept that heavy on purpose so they tug visibly).
- **Masses:** the body count opens a list of the 10 heaviest (Suns / Jupiters / Earths); the inspector adds km/s and AU from the heaviest star.
- **Solar system preset:** J2000 approximate elements (a, e, L, ϖ) for 8 planets, flattened to 2D, Moon left out (inside softening). Tested: periods within 0.5% of real, vis-viva reproduces a and e, Earth closes its orbit after a year.
- **Zoom:** pinch, wheel/trackpad, −/+ buttons, +/− keys; 40–8000 units. Trails sample by distance moved (∝ view) and draw as midpoint curves. Physics runs in 8-step chunks with a trail sample after each (not once per frame), so 64× doesn't leave jagged chords that linger after slowing down (+~12% physics cost).
- **Saves:** up to 12 named snapshots in `localStorage`, validated on restore; Reset restarts the loaded save. A single "System" button opens a `<dialog>` sheet holding presets + saves, so the deck didn't grow.
- **Perf:** no `backdrop-filter` over the canvas (GPU cost every frame on phones); overlays use a solid tint. 64× with the Solar system ≈ 0.5 ms/frame.

## D-031 · "How it works" pages

- **Date:** 2026-10-27
- One page per game at `games/<name>/how.html`, not a big spec hub, so the main hub stays clean: games link to it from the top bar (replacing Beatween/Orbit's tag line), the hub has a single sentence of links.
- **Numbers come from each game's `config.js`** at load (markup holds the current value as a fallback), so docs follow tuning changes. Charts (score curves, beat waves) are computed from the same config.
- **Lean by design** (user ask): a few short sections per game; more can be added later.
- Shared pieces: `shared/styles/doc.css`, `shared/js/plot.js` (tested), `fillValues` in `shared/js/dom.js`.

## D-032 · Pin Drop v0.1 design choices

- **Date:** 2026-10-27
- **2D equirectangular map**, not Mercator or a 3D globe: a tap → lat/lon is linear, the whole answer is visible at once, and the poles aren't blown up. A globe could come later as a mode. The map crops at 84° N / 60° S (no Antarctica targets), which gives phones more height.
- **Map data:** Natural Earth 1:110m countries → one SVG path (≈ 110 KB JSON, ≈ 35 KB gzipped), generated by a committed stdlib script. Faint country borders and a 30° grid; **no labels** (they'd give answers away).
- **Topic and difficulty are separate** (user point: a famous landmark is easy, an obscure capital is hard). Every place has a fame tier 1–3; Easy draws tier 1, Medium 1–2, Hard 2–3 and hides the country. Topics: Capitals, Cities, Landmarks, **Mix** (all packs). Rounds: 5 or 10.
- **Tiers:** capitals/cities from Natural Earth places with population, the `worldcity` flag and hand lists (in `tools/places-to-packs.py`); landmarks hand-picked with hand tiers. One capital per country (constitutional/official seat where there are several, e.g. Sucre, Pretoria, Porto-Novo); disputed capitals/states left out to stay neutral (Israel, Kosovo, Taiwan, Somaliland, Western Sahara; Taipei and Tel Aviv appear as cities).
- **Picking:** seeded shuffle, then each pick prefers a place whose region **and pack** are both fresh, so rounds spread across continents and Mix rotates topics instead of being mostly cities.
- **Score:** shared `roundScore` with shape 1 (exponential) and `scale = pack.scoreScaleKm` (1500 km for world packs), so regional packs can set their own.
- **Clue is pluggable:** a place may carry `clue: {type, …}`; otherwise a text clue is built. One renderer per type in `ui/components/clue.js`, ready for Lost Lens photos.
- **Gestures are Pin Drop's own**, not shared with Orbit: Orbit's launcher is about aiming; here a short tap drops the pin, a drag that starts on the pin moves it, any other drag pans. Pins are HTML over the SVG, so they keep their size at any zoom.
- **Straight reveal line** on the flat map (not a great-circle arc); the distance is always the true great-circle one. Noted on the how page.
- **Card is wider/taller** for this game (up to 880 × 820 px) since the map needs room.

## D-033 · Pin Drop: OSM landmark coordinates, intro preview map

- **Date:** 2026-10-27
- **Landmark coordinates come from OpenStreetMap** (user ask: real data, not typed from memory). `tools/landmarks-source.json` holds the hand-made part (name, tier, region, ISO country codes, optional search text); `tools/geocode-landmarks.py` asks Nominatim (1 req/s, country-restricted so e.g. "Lalibela" can't hit a restaurant abroad) and writes each place with its `osm` id. Matches were reviewed by hand; areas (Baikal, Kakadu…) use OSM's own centroid. Attribution: © OpenStreetMap contributors (ODbL) in the pack, how page and README. Wikimedia APIs rate-limit the cloud IP, so Wikipedia wasn't usable as a source.
- **Intro preview map:** the empty middle of the start screen now shows the real map with a dot for every place the current topic + difficulty can draw from, plus labelled choices and a one-line pool summary ("Lesser-known places, country hidden · 445 places"). Dots are one SVG path of zero-length round-capped segments with a non-scaling stroke (constant size, cheap). Same stacked layout on phone and desktop; the map takes the leftover height.

## D-034 · Pin Drop v0.2: country maps (India first)

- **Date:** 2026-10-27
- **Order (user):** India → Nepal → NZ → USA.
- **Borders (user decision):** a country map uses Natural Earth's *point-of-view* file for that country (`ne_10m_admin_0_countries_ind`), with a small on-map note "Borders: India's official view · Natural Earth"; the how page explains it. Natural Earth admin-1 follows de facto control, so state lines are derived as **edges shared by two different states** of the focus country only, after relabelling pieces administered by a neighbour to the state the official map puts them in (Azad Kashmir → J&K, Gilgit-Baltistan/Northern Areas and the KAS sliver → Ladakh). Result: no LoC/LAC lines, and the J&K–Ladakh line continues across. Nepal's official map disagrees with India's over Kalapani–Lipulekh; each country map shows its own official view.
- **Map data:** 1:10m, Douglas–Peucker ≈ 1.3 km; neighbours clipped just past the view and simplified harder → India map ≈ 104 KB (≈ 30 KB gzipped).
- **No paid or credit-only sources:** Natural Earth (PD) + Wikidata (CC0) + OSM (ODbL, attribution only). GeoNames/geoBoundaries not needed; Google Maps/Places rejected (billing account, exposed key, terms forbid storing place data, network during play).
- **Fame tiers from Wikidata** (Wikipedia language editions per item, `fetch-fame.py`). Cities and capitals: thresholds (cities ≥ 90 / ≥ 45 / keep ≥ 35). Landmarks: the data can only **promote** a hand tier, never demote, because the count is a global signal that undersells places famous mainly at home (Gateway of India ≈ 44). OSM's `wikidata` tag gives ids for most landmarks; the rest were found by Wikidata search within 30 km.
- **Landmark blurbs:** one line that says *what* a place is, never *where*; shown via an ⓘ on the clue and under the answer on the reveal. World landmarks got blurbs too.
- **UI:** a Map choice (World | India) on the intro; topic keys are shared so switching map keeps the topic; India's capitals topic is labelled "Capitals" (state capitals) to fit a phone row. Verdict words made scale-neutral ("Getting warm", "Ballpark"). Reveal framing uses more padding and a lower max zoom, so you keep your bearings.
- **India capitals:** one per state/UT; J&K → Srinagar (summer), Ladakh → Leh, Andhra Pradesh → Amaravati, Chandigarh once for Punjab & Haryana, Daman for the merged UT. Natural Earth's outdated names fixed (Prayagraj, Gurugram, Chhatrapati Sambhajinagar…); "Delhi" left out of cities (sits on New Delhi).

## D-035 · Pin Drop: Nepal map (official survey data, palikas, rivers as shapes)

- **Date:** 2026-10-27
- **Boundaries from the Survey Department of Nepal** (COD-AB v02, 2024, via OCHA HDX, CC BY 3.0 IGO), not Natural Earth: NE's admin-1 still has the 14 pre-2015 zones and only 17 Nepal places. The survey outline already includes Kalapani–Lipulekh–Limpiyadhura (Nepal's 2020 official map), so no point-of-view patching was needed; Natural Earth's `_nep` file supplies only the neighbours, with a neighbour-coloured seam under the outline to hide gaps between the two surveys. Note: "Borders: Survey Department of Nepal (official map) · OCHA HDX". This extends D-034's rule (each country map shows that country's official view) with a better source.
- **As detailed as possible (user):** province lines solid, all 77 district lines dashed, all 753 palika lines as hairlines that fade in past ~2× zoom (`--zoom` CSS variable), all derived from the one admin-3 file so they share vertices (`build-region-map.py` "cod" mode). 427 KB, 113 KB gzipped; loaded up front like the other maps.
- **Topics: Cities · Landmarks · Nature · Mix** (no Capitals: Nepal has 8). Cities = every palika (6 metropolitan, 11 sub-metropolitan, 276 municipalities, 460 rural municipalities); type from the survey pcode's 7th digit. Rural municipalities are tier 3 (Hard only) unless they hold a district HQ. Every district HQ is tier ≤ 2, so Medium covers all 77 districts (tested).
- **Points:** each palika sits at its OpenStreetMap town node, accepted only if inside that palika's polygon; else the survey's label point. District HQs and old names are placed at the town ("Salleri (Solududhkunda)", "Bhairahawa (Siddharthanagar)"). Landmarks and nature places are checked the same way against their stated district (`geocode-nepal.py`).
- **Rivers, parks and lakes are shapes** (`place.shape`, OSM geometry, rivers clipped to Nepal, ≈ 300 m simplification): the score uses the nearest point of the shape, or the pin itself inside an area (`geo/shape.js`); the reveal highlights the shape. The river shapes also draw the base map's faint river layer (user: all rivers, not just the biggest).
- **Score scale 75 km** (Nepal ≈ 885 km long; India 250 km for ≈ 3,000 km). Zones are the 7 provinces.
- **Switching map** keeps the topic when the new map has it, else uses that map's first topic.
- **Data quality rules for Nepal places:** a hit must lie in the stated district (border places list extra districts; border summits and the Koshi Barrage skip the check) and must not be a business named after the place (OSM had a café "…Boudhanath", a dental clinic "Kakrebihar", a shop "Malikarjun"). Rivers and lakes come from the HOT OSM waterways export on HDX by exact OSM names, because Nominatim returns only part of a long river; each river's district list was checked by hand. A few points come from Wikidata items (CC0) where OSM lacks the place. Places without trustworthy coordinates stay out of the packs, marked `"todo"` in the source list, rather than being typed from memory.
- **"Right on it"** now means within a tenth of the pack's score scale (capped at 25 km): 7.5 km in Nepal.

## D-036 · Phase and LoopSketch as separate toys

- **Date** 2026-12-20
- Keep all six musical scenes under Phase. Query links select a scene on a static host. Use the Web Audio clock after sound activation and a shared impact schedule for motion and sound.
- Double Pendulum starts with a nearly identical pair. Dragging a joint sets new initial conditions for both. Interaction references include myPhysicsLab’s [draggable pendulum](https://www.myphysicslab.com/pendulum/double-pendulum-en.html) and [side-by-side comparison](https://www.myphysicslab.com/pendulum/compare-double-pendulum-en.html).
- LoopSketch uses the existing Nepal boundary (D-035) and local silhouette extraction. Keep the photo-derived grayscale buffer, line geometry, spectra and playback separate. Limit complex images to 16 contours and show a warning. No new runtime packages.

## D-037 · Trace photos as edges, retain silhouette mode

- **Date** 2026-12-20
- Default photo tracing follows edges with local thresholds to preserve weaker changes in brightness. Keep the existing threshold-based contour extractor for high-contrast silhouettes.
- For an open stroke, mirror the return path internally so the Fourier signal stays periodic. Draw only the outward half. No new runtime dependencies or network requests during tracing.

## D-038 · Exact LoopSketch circle controls

- **Date** 2026-12-28
- Keep one exact circle count through source changes. The slider allocates individual stops to 1–16 and uses geometric spacing above 16. The number field and single-step buttons reach every integer. Doubling and halving clamp to the sample range, with odd halves rounded up.

## D-039 · Optional local Illustration mode

Keep Photo edges as the fast default and preserve the exact circle count. For Illustration, detect one frontal face on-device and reserve up to 37% of the strokes for shorter marks there. Reusing continuous edges retained cup rims better than tracing posterized bands. The worker and compact Intel-licensed OpenCV cascade load only on request. Switching modes terminates the worker. Failure restores Photo edges.

## D-040 · Touch during play and content-based build IDs

Keep document scrolling available on play pages. Limit pinch and double-tap page zoom there so two fingers can operate a scene or cross controls safely. Leave the hub and help pages zoomable. Every help page links to a browser-zoom mode that returns touch gestures to the browser. Safari and assistive technologies can still override site preferences.

Keep branch Pages and .nojekyll (D-025). Static responses have no reliable Git revision or build time. Show dated release history separately from a fingerprint of the files served when help is expanded. This avoids claiming that a branch tip is deployed.

## D-041 · Clack vendors three.js and Rapier

- **Date** 2026-12-28
- An exception to D-001 for one toy, allowed by the user's assignment. Prebuilt copies live in `games/clack/vendor/` with licences, so the site still has no build step and no CDN. `games/clack/tools/vendor.sh` rebuilds them by hand. Nothing outside `games/clack/` may import them.
- Rapier (about 1.7 MB compressed) loads in a module worker after the first picture. Hand-written physics was rejected: stacks, balls and mixed sizes need a real solver.

## D-042 · Clack simulates only near the front

- **Date** 2026-12-28
- A domino gets a physics body just before the fall reaches it. A fallen one is fixed once still and removed later, and comes back if something returns. Cost follows the number of moving dominoes, not the number placed. No fall is scripted.
- Gravity is 70 heights/s², about a third of the true value at this size, because the real speed is too quick to follow. Stacked dominoes are lighter than loose ones so that one push can fell a wall. Help says both.
- When a device can't keep up, steps double from 1/120 s to 1/60 s and then time slows. It never skips.

## D-043 · Clack's light and sound are generated

- **Date** 2026-12-28
- One shadow map. The shader works out window patches and lamp pools by looking back along the key light. Reflections come from a small model of the same room.
- Knocks are sudden speed changes in the physics. Each becomes a modal sound for its finish and surface. Loudest first within a budget; the rest feed a crowd layer, then a limiter. No recordings and no image files.

## D-044 · Clack never lets the page zoom

- **Date** 2026-12-28
- The user's rule for this game: no user action may change the page view, and browser zoom is always blocked. On a phone the page had zoomed when a text box got focus, survived a reload, and could not be pinched back because the game takes every pinch for its camera (D-040).
- The viewport is limited to normal size, and pinch, double-tap, trackpad and keyboard zoom are cancelled. `?zoom=browser` (D-040) does not apply to Clack. Ctrl or Cmd+0 stays free as the way back.
- Some zooms cannot be blocked, such as a phone's accessibility zoom. If the page is zoomed anyway, `ui/fit-page.js` scales the whole game the other way inside what can be seen, so every button stays in reach.
- Bigger buttons and text would be a setting inside the game. Not built yet.

## D-045 · View and Sandbox

- **Date** 2026-12-28
- The user asked for two top-level modes. **View** opens first with a ready-made build. It is read-only: `change()` refuses in View, taps and drags only move the camera, and only the Topple button starts a fall. **Sandbox** is the player's own room. It starts empty and is the only thing autosaved. Ready-made builds and shared links open in View, and Edit a copy takes one across.
- In Sandbox there is no separate move tool. A piece has to be picked with a tap before a drag can carry it, so sliding the view never moves a build.
- One finger slides the room under the fingertip, as on a map. Pinch zooms, a twist turns about the fingers, and a Turn button does it with one thumb.
- **Topple is one push** (user's decision: it must work like a real domino set). It lands on the domino the builder flagged, or the first one placed, and only physics carries it on. Pieces that don't touch are never started. After a stop, an arrow shows where the chain broke, and in Sandbox a tap pushes any domino. Ready-made builds may show several arrows, one for each push a person would give.
- **Clear room** empties the sandbox in one tap. It is one undo step and never touches saved builds. Reset only stands dominoes back up.

## D-046 · Clack updates itself

- **Date** 2026-12-29
- The user's phone kept showing the old version after v0.3 was published. GitHub Pages lets browsers reuse files for ten minutes and its headers can't be changed. File names never changed between versions, so nothing told an open or cached page to look again.
- `index.html` now names one build and addresses every script and stylesheet by content (`?v=`, through an import map), so two versions never mix. `games/clack/tools/stamp.mjs` writes the versions, and a test fails when they are out of date. This is a hand-run stamp like `build-files.json`, not a build step. It narrows D-040's "changes need no stamp" for Clack and the four shared files it loads.
- `shared/js/fresh.js` asks for the page again on load and whenever the player returns. A new build reloads the page, at most once per build in ten minutes. Clack refuses during a fall, a drag, an open panel, or when the room can't be saved, and otherwise carries the room, undo steps and camera across.
- A module worker can't use the import map, so its files are checked against the page after each update. If they differ, physics runs on the page until the next load.
- A service worker was rejected: a faulty one can trap players on an old version, which is the problem being solved.
- Only Clack uses it for now. Another game needs the `build` line and versioned addresses in its own `index.html`, plus one listener if a reload could lose something. Browsers without import maps (before iOS 16.4) still play and still reload, without the guarantee against mixing.

## D-047 · Building by hand in Clack

- **Date** 2026-12-29
- The user asked for an eraser, single dominoes, reshaping and visible height, with tap and drag clearly apart. One row holds Select, Place, Draw, Erase and Shapes. Each uses a tap or a drag, never both for different jobs, and two fingers always move the camera. `input/modes.js` is the only place that decides.
- **Lines come apart.** Erasing cuts a line into separate lines that stand exactly where they stood (`exact` points, `tint` for the colours). Pictures, trees and stacks keep a list of what is `gone`. A stack also loses what rested on it, because nothing may float.
- **Height is a third number on a point.** It is a wish: `settleHeights` lowers it to what stairs allow, and decks and posts hold everything up. Low ends win, except that a joined end keeps its own height.
- **Joins are judged on screen**, not on the floor behind the domino, so they work at any height. `join` stops a line from bridging over what it meets.
- **A line may not end in the air** by accident. Stairs drop at most 0.3 per domino, so leaving the big table takes 52 dominoes. `reachFloor` adds a loop of stairs. In v0.3 such a line just stopped halfway.
- **Scribbles:** loops shorter than 10 have no room to climb over themselves and are taken out as you draw. Of 20 simulated tight scribbles, 1 fell whole before and about 13 do now. Loose ones went from 6 to about 19.
- Older builds open unchanged: all v0.3 presets and 30 random lines expand to identical positions.

## D-048 · The last fall stays as a ghost

- **Date** 2026-12-29
- The user wants to build around where a ball rolls. That needs runs to repeat, and they do: poses are identical at 30, 60 and 120 frames a second. The one thing that changed them was the longer step used when a device falls behind, so builds with a ball or up to 3,000 dominoes never use it and play in slow motion instead. Same result on two different devices is expected but unmeasured.
- A slow ball is braked, so a run ends about 7 seconds in where it took 25.
- The ghost shows ball paths, landings and only dominoes that left their place, at most 2,500. It can't be picked, saved or shared. It greys when a piece from that run changes.
- Guide dots are pieces, so they are saved, undone and erased, but physics never hears of them.
- Levers and player-made tricks come later. Pieces, joins and the ghost don't assume that everything is a domino line.

## D-049 · A stuck audio context is replaced, not resumed

- **Date** 2026-12-29
- iPhones can leave an audio context "interrupted", or "running" with a stopped clock, where `resume()` does nothing until the page is reloaded (WebKit bugs 263627, 276016 and 291892, all open). Clack only ever called `resume()`, so its sound stayed gone.
- Now it checks the context's clock twice a second and nudges it. If that fails, the next tap closes it and starts a new one. The samples are kept, so this costs almost nothing.
- Two cases show no sign at all, so they don't wait for one: the first tap after returning to the page, and Topple once the context is 20 seconds old, always start a new one.
- Every other try in a row asks for the default audio session, because "playback" may be refused while a call holds the speaker.
- The cause on the user's own phone is inferred from their report. No real iPhone was available to test on.

## D-052 · Eddy: rings turning past a light

- **Date** 2026-12-29 (D-050 and D-051 are on the branch `clack-domino-sandbox`)
- The user asked for a slow music toy and gave full autonomy over design and architecture. **Name:** Eddy, a small circular current. Alternates: Undertow, Halocline.
- **One ring is one loop of one sound.** Rings turn and notes sound under a fixed light, so there is no time grid to read. The slowest ring is always the biggest, and a new ring never has the same length as another, so pieces drift against each other from the start.
- **Out is higher.** A note stores a step and a place from 0 to 7, not a pitch. The place is looked up on the current chord, from four chord notes and a ninth (or eleventh where a ninth clashes). That keeps every note in the scale and lets one tap on a chord move the whole piece. Chords get their proper names and numerals for players who want them.
- Tap, drag and hold each do one job. Every hold has a button that does the same.
- At most five rings and three pebbles: more rings would be thinner than a finger on a phone.

## D-053 · Pebbles are circular billiards

- **Date** 2026-12-29
- The user wanted bouncing elements that play melodies. In a circle every bounce turns by the same angle and takes the same time. So a flight is four small numbers, stays on the beat for ever without a physics engine, and is identical for everyone who opens the link. A throw is bent slightly to land on the beat.

## D-054 · Eddy's own sound engine

- **Date** 2026-12-29
- No library. Each sound is computed once into a few buffers, one every five semitones. A playing note is then one buffer and one gain, whatever the sound is. 28 seconds of the busiest piece takes under 2 seconds to compute on the cloud machine; no iPhone has been measured.
- One dub echo (two crossed delays, dotted eighths, filtered on every trip), one convolution room, one limiter. Notes are scheduled 0.28 s ahead of the audio clock.
- `audio/keeper.js` follows D-049: a stuck context is replaced on the next tap. If the audio clock falls behind real time, the desk drops to 16 voices and a shorter room.
- Clack's `sound.js` was not shared or changed: it was off limits, and it is built around knocks, not a running clock.

## D-055 · Looks, water and time of day

- **Date** 2026-12-29
- One WebGL shader draws the water at about a third of full size and 30 frames a second, and shrinks further if frames are slow. Rings are a 2D canvas on top.
- **Glow** is lights under dark water. **Ink** takes its lines from floating-ink marbling. **Auto** is ink by day and glow after dark. A test keeps text and note colours visible against the water at every hour.
- The clock tints the water and moves the filter by up to about half an octave. The player can fix the hour.

## D-056 · Eddy shares a recipe and an offline clip, not a recording

- **Date** 2026-12-29
- The link holds the piece in about 80 characters, starting with a format version. Lists of sounds, moods and airs may only be added to at the end, and a test pins one old link.
- **The clip is sound only (WAV, 24 s).** It is computed offline with the same engine, so a busy phone can't make it stutter. Video needs Safari's recorder, which produced files with missing content on iOS 26 ([WebKit bug 299164](https://bugs.webkit.org/show_bug.cgi?id=299164)). The bug is marked fixed, but later reports say it persisted in 26.1, and it can't be tested from the cloud.
- Opening a link never overwrites the player's own piece. It is saved under "Before the link" when they first change the shared one.

## D-057 · Eddy is listened to by script

- **Date** 2026-12-29
- The user asked for a way to hear it with tools. `games/eddy/tools/listen/render.cjs` plays the real engine to WAV files, and `ear.py` measures loudness, headroom, clicks, tuning, timing, echo spacing and decay, room, roughness, and what is left on a phone speaker or in mono. It also draws spectrograms.
- It found four faults that code review had missed: an echo that grew louder with each repeat, a pad that didn't brighten, bass and kick that vanished on small speakers, and clipping in one corner of the pad.
- `live.cjs` plays it in real time and counts breaks with the browser's own meters. A first probe, an audio worklet, reported 89 gaps in ten minutes. The same toy with only the native meters showed none in 4.5 minutes, and those meters do catch planted faults. So the gaps came from the probe.
- It can't tell whether the music is good. That needs a person.
- Needs Playwright, ffmpeg, numpy, scipy and matplotlib. These are tools for the person running it, not dependencies of the site.

## D-058 · Lessons are open, and updates are stamped by a shared tool

- **Date** 2026-12-29
- Ten lessons, each with its own piece, showing only the buttons it needs. Any change that meets the goal wins. They open in any order, because a musician shouldn't have to pass "Drop a note". The sandbox opens first, since the first tap already explains itself. The player's piece is untouched during lessons.
- Eddy updates itself like Clack (D-046). The stamp tool is now `shared/tools/stamp.mjs <game folder>`. Clack keeps its own copy until someone works on Clack.
- Reloads wait while music plays, during a lesson, or with a panel open.
- Page zoom is limited as in D-040 and D-044, because every pinch would land on the rings.

## D-059 · Spintune's built-in tunes are out of copyright

- **Date** 2026-12-30
- Every tune is traditional or was published before 1929, and typed by hand, because the site and the repo are public. The user first asked for modern songs and film and game scores; those melodies are copyrighted, so players load them from their own files.
- 48 of the 55 were compared with a score or a published transcription. The seven that weren't are listed in the spec.

## D-060 · Spintune's circles go in order of speed, with exact maths

- **Date** 2026-12-30
- A melody is a step curve (time across, semitones up). Circle n turns n times per loop, and its size and angle come from a formula summed over the notes. LoopSketch's Fourier code is not reused: it samples by distance along a line and sorts circles by size, so a held note would take no time.
- Rests hold the previous pitch. A note counts as in tune when three quarters of its middle is within half a semitone.
- A wrong guess costs points and adds circles. Three wrong guesses end the round at zero. Wrong names come from the same pack and never from a tune's `like` list.

## D-061 · Spintune's sound is one computed loop

- **Date** 2026-12-30
- For each circle count, a pure function renders the whole loop to samples. The player crossfades between loops. It repeats without a seam, can be measured in Node, and avoids Safari's pitch automation.
- Note attacks fade in only once more than about half the notes are in tune. Otherwise the rhythm names the tune at one circle.
- Eddy's `keeper.js` (stuck iPhone audio, D-049) now has a second user and moved to `shared/js/`.

## D-062 · Spintune vendors Basic Pitch

- **Date** 2026-12-30
- A second exception to D-001, asked for by the user: Spotify's Basic Pitch (Apache-2.0) turns a recording into notes. `games/spintune/vendor/` holds the prebuilt script and model with the licence, and `tools/vendor.sh` rebuilds them. Nothing outside Spintune may import them. They load only when someone converts a recording.
- It runs in a worker, because on the main thread it froze the page for 2 to 16 seconds. It uses the graphics chip and falls back to the processor.
- The notes are then reduced to one line, favouring high notes and small steps. One voice or instrument works well; full mixes are rough, and the page says so.

## D-063 · The Workers backend is Backline, shared across projects

- **Date** 2026-12-30
- **Decision (user):** The backend foreseen in D-022 is now deployed as `backline` with D1 `backline-db`. It is general-purpose, not only for panipuri. It starts bare: a health check, a key for `/v1/`, an empty database.
- The site stays static on GitHub Pages. Using the backend from a game is a separate, approved step. Details: `CLAUDE.md` → "Backend: Backline".

## D-064 · Spintune is a workbench, not a game

- **Date** 2027-01-01
- **Decision (user):** stop the guessing game and focus on how a melody comes apart. Rounds, points and the game code are gone (this ends the scoring part of D-060). The page opens on one tune.
- The picture keeps one scale for a tune at every circle count, so the line can be seen closing in on the notes. Its side names real pitches, and the tune is moved by octaves before the circles are worked out, so the names match what is heard.
- The size chart stands exactly over the slider and shares its axis.
- Each screen is a step in the browser's history, so the phone's back gesture closes it.

## D-065 · Spintune's tunes are grouped by kind of music

- **Date** 2027-01-01
- The film and video game packs made sense for guessing but not for browsing. Groups are now piano, orchestra, stage, folk, sing-alongs and nursery rhymes. Where a tune is known from stays in its `clue`, which search reads, so "Tetris" still finds Korobeiniki.
- Each tune is drawn as a strip of punched paper made from its own notes.

## D-066 · File pickers don't filter by type

- **Date** 2027-01-01
- On the user's iPhone, MP3 files were greyed out and MP4 was allowed. WebKit treats `accept="audio/*"` as video ([bug 242110](https://bugs.webkit.org/show_bug.cgi?id=242110), open). Spintune's picker has no `accept`, and the file is checked after it is chosen. A test keeps it that way.

## D-067 · No YouTube import

- **Date** 2027-01-01
- **Decision (user):** parked. yt-dlp can't run in a Worker (Backline would need paid Containers), cloud addresses are often blocked, and it breaks YouTube's terms through the user's own account. Serving melodies of songs in copyright has the problem described in D-059.
