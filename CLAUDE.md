# panipuri-minigames — Agent Guide

A collection of small, self-contained browser minigames built with **vanilla HTML, CSS and JavaScript** (native ES modules, no dependencies, no build step; only Clack and Spintune vendor libraries, D-041 and D-062).

| Game | Folder | Status |
|------|--------|--------|
| Hue Recall — memorize a color, rebuild it | `games/hue-recall/` | v0.1 shipped; polish **parked** by the user |
| Glimpse — flash of dots, guess how many | `games/glimpse/` | v0.1 shipped |
| Pin Drop — place name, drop a pin on a map | `games/pin-drop/` | v0.2 shipped (World, India, Nepal); NZ, USA next |
| Nepal Atlas — interactive school atlas (tool) | `games/nepal-atlas/` (planned) | spec only (`docs/specs/games/nepal-atlas.md`); next goal |
| Beatween — binaural beats generator (tool) | `games/beatween/` | v0.1 shipped |
| Orbit — gravity sandbox (toy) | `games/orbit/` | v0.1 shipped |
| Phase — musical motion (toy) | `games/phase/` | in review |
| LoopSketch — Fourier drawing (toy) | `games/loop-sketch/` | in review |
| Spintune — take a melody apart into circles (toy) | `games/spintune/` | v0.2 live for the user's review; real-device check pending |
| Clack — 3D domino room (toy) | `games/clack/` | v0.1 early version live; big builds next |
| Eddy — rings of slow music (toy) | `games/eddy/` | v0.1 live for the user's review; real-device check pending |

## Who reads what

- `AGENTS.md` — short pointer here for non-Claude agents (Codex, Cursor, Antigravity). Keep it in sync with this file's essentials.
- `docs/specs/` — all specs. `README.md` (rules + ranking) → `games/<name>.md` (one per planned game; read only the one you need) · `pipeline.md` (release mode + long-term CI/CD) · `architect-agent.md` (long-term automated PR review).
- `README.md` — for **non-technical humans**: how to start and play. Keep it jargon-free; update its game table when a game ships.
- `CLAUDE.md` (this file) — for **agents**: rules, conventions, where things live.
- `docs/` — long-term project memory (below).

## Start every session here

1. Read `docs/PROGRESS.md` — current status, what's next, backlog.
2. Skim `docs/ARCHITECTURE.md` before touching code.
3. Check `docs/DECISIONS.md` before re-opening a settled question.
4. Game rules, specs and scope live in `docs/PROJECT.md`.

## End every session here

- Update `docs/PROGRESS.md` (status, next step, backlog, session log entry).
- Record any non-trivial choice in `docs/DECISIONS.md` (append-only, next `D-0xx` number).
- Keep `docs/ARCHITECTURE.md` in sync if modules were added, moved or renamed.
- If a game shipped or changed how you start things, update `README.md` and the hub `index.html`.

## Working agreement (from the user)

- **Plan → acknowledge → build.** Propose a plan, wait for the user's OK, then build one step at a time and stop for review after each step.
- The user prefers **new games over polishing** existing ones unless they ask (D-014).
- Keep it simple: the smallest change that solves the problem. No frameworks, bundlers or npm packages.
- Games are **original**: a game may share a genre with existing games, but never copy a specific product's name, branding, layout or copy (D-006).
- One commit per completed step, with a clear message.
- **Release flow now (D-025):** work on the `live` branch; GitHub Pages serves it at https://anuragsubedi.github.io/panipuri-minigames/ (≈1 min after push). Run `npm test` before pushing; push only after the user OKs the change, because pushing publishes. `main` is an older snapshot; don't build on it. PR review and auto-merge (Architect agent) are long-term goals, not in use.
- Keep replies **short**; it's a simple prototype. Once a feature is approved, finish it without extra review stops unless asked.

## Backend: Backline (D-063)

A Cloudflare Worker with a D1 database exists for anything the static site cannot do. It is the user's general-purpose backend, shared with other projects, so keep panipuri names out of its core code.

- **URL:** https://backline.anuragsubedi.workers.dev · Worker `backline` · D1 `backline-db` (binding `DB`), TypeScript.
- **Today:** `GET /health` is public. Everything under `/v1/` needs `Authorization: Bearer $BACKLINE_API_KEY`. No feature routes, no tables, **no CORS**, so the games cannot call it from a browser yet.
- **Adding a game feature:** propose it first. Use routes under `/v1/panipuri/`. A browser route must be public, so add it ahead of the key check with CORS for `https://anuragsubedi.github.io`, input validation and abuse limits.
- **Never** put the key in this repo or in front-end code. Both are public.
- **Source:** the private repo `anuragsubedi/backline` (not this one). Change Backline there and follow its `CLAUDE.md`.
- **Deploying:** a push to Backline's `main` deploys to production automatically (Cloudflare Workers Builds, no preview builds), so ask the user first; other projects rely on it. Database migrations do **not** run on push: run `npm run db:remote` with the user's OK and Cloudflare access. Cloud sessions with limited network access need `backline.anuragsubedi.workers.dev` allowed to call it.

## Code conventions

- **Single responsibility.** One module = one job. If a file needs "and" to describe it, split it.
- **Logic and DOM stay separate.**
  - Pure folders (`state/`, `scoring/`, and helpers like `color/`): no `document`, no `window`, no timers. Same input → same output.
  - `ui/` only renders what it is given and reports user intent through callbacks.
  - `main.js` is the only place that wires state, UI and events together.
- **Config over magic numbers.** Tunables (round count, timings, ranges, score curve) live in the game's `config.js`.
- Named exports only; no default exports. No globals.
- Files and folders: `kebab-case.js`. Functions: `camelCase`. Constants: `UPPER_SNAKE_CASE`.
- Short JSDoc on every exported function (params, return). Comments explain *why*, not *what*.
- Prefer small pure functions and plain objects over classes.
- CSS: shared design tokens in `shared/styles/tokens.css`; support light and dark via `prefers-color-scheme`.
- **Shared code** lives in `shared/js/` and `shared/styles/`. Reuse it instead of copying; only move code there once a second game needs it; after changing it, re-check every game (ARCHITECTURE → "Shared code").

## Adding a new game

Follow the checklist in `docs/ARCHITECTURE.md` → "Adding a new game". In short: spec in `PROJECT.md` → user OK → `games/<name>/` mirroring Hue Recall's layout → tests in `tests/<name>/` → a lean `how.html` ("How it works") → hub tile in `index.html` → README table → docs.

## Running

ES modules do not load over `file://`; serve the repo root:

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173/ (hub) or http://localhost:5173/games/hue-recall/.
Add `?seed=42` to a game URL for a reproducible game.
Humans can double-click `start.command` (macOS), which does the same and opens the browser.
The user also drives **cloud sessions from a phone**: work must succeed from a fresh clone with only git/Node/Python, and results should reach the user as a pushed commit on `live` + its public URL, not a localhost URL.
In the Claude desktop app, `.claude/launch.json` defines the same server as `static`.

## Testing

Pure modules are tested with Node's built-in runner (no installs):

```bash
npm test
```

(`package.json` holds only `"type": "module"` and this script — never add dependencies.)
Every pure module gets a test file. Eddy's sound is checked by script: `games/eddy/tools/listen/` (D-057). UI is verified by playing it in the browser (desktop + 375px mobile, light + dark).

## Layout (short)

```
CLAUDE.md            this file (agents)
AGENTS.md            pointer for non-Claude agents
README.md            setup + play instructions (non-technical humans)
start.command        macOS double-click launcher
docs/                long-term project memory
index.html           hub listing all games
shared/js/           helpers used by 2+ games (dom, rng, format, score, verdict, countdown, round badge)
shared/styles/       tokens, reset, top bar, game-kit (card/buttons/etc.), hub styles
games/<game>/        one folder per game (index.html, styles/, src/)
tests/<game>/        node --test suites for that game's pure modules (tests/shared/ for shared/js)
```

Full module map: `docs/ARCHITECTURE.md`.
