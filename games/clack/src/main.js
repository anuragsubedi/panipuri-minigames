/** Wires layout, physics, 3D view, sound and controls together. The only module that knows them all. */
import { BRIDGE, BUILD, CAMERA, FIELD, FINISHES, LIMITS, MARK, BALL, PATH, STACK, TOWER, TREE } from './config.js';
import { createSound, SOUNDS } from './audio/sound.js';
import { photoToCells } from './input/photo.js';
import { MODES, TOOLS, dragDoes, tapDoes } from './input/modes.js';
import { listen } from './input/pointer.js';
import { cleanLayout, cleanShot, decodeLayout, encodeLayout, packLayout } from './layout/codec.js';
import { addPiece, expandLayout, finishScene } from './layout/expand.js';
import { bend, erase, fillGap, handlesOf, heightIn, joinLine, lift, looseEnds, placeOne, putBack, raise, reachFloor } from './layout/edits.js';
import { amend, record, redo, startHistory, undo } from './layout/history.js';
import { clamp, headingOf, rotate } from './layout/math.js';
import { steady } from './layout/path.js';
import * as P from './layout/pieces.js';
import { pushAt, pushes, stoppedAt, surprise } from './layout/start.js';
import { PRESETS } from './layout/presets.js';
import { cleanProgress, nextStage } from './learn/check.js';
import { createLesson, fixFor, mayTouch, starsLit, starsOf, verdict } from './learn/lesson.js';
import { MINE, STAGES } from './learn/stages.js';
import { loadPhysics, startRun } from './physics/client.js';
import { createTrace } from './physics/trace.js';
import { PLACES, ROOM, RUG, clampX, clampZ, furnitureAt, groundAt, landing, rayToSolid } from './room.js';
import * as store from './storage.js';
import { fitPage } from './ui/fit-page.js';
import { createHud } from './ui/hud.js';
import { createDirector, VIEWS } from './view/director.js';
import { createRig, eyeOf, framePoints } from './view/camera-rig.js';
import { createStage } from './view/stage.js';
import { themeOr } from './view/themes.js';

const root = document.getElementById('app');
const dark = matchMedia('(prefers-color-scheme: dark)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const prefs = store.loadPrefs();
fitPage(root);

let history = startHistory({ pieces: [], shots: [], theme: '' });
let built = expandLayout([]);
/** View shows a room and never changes it; Sandbox is the player's own. `show` is a build on show in View. */
let mode = 'view', show = null, mood = null;
/** The Sandbox tool in hand ('shape' while something from Add waits for its place) and the height new pieces get. */
let tool = 'select', armed = null, height = 0, joins = prefs.joins !== false;
let selected = null, style = { ...P.DEFAULT_STYLE, color: { ...P.DEFAULT_STYLE.color } };
let view = VIEWS.includes(prefs.view) ? prefs.view : 'auto', speed = 1, sound = SOUNDS.includes(prefs.sound) ? prefs.sound : 'real';
let physics = null, loading = false, finished = false, rising = null, quality = ['low', 'medium', 'high'].includes(prefs.quality) ? prefs.quality : 'auto', level = 'medium';
let repeat = 1, stats = prefs.stats === true || new URLSearchParams(location.search).has('stats');
/** The domino last tapped in Sandbox, and the one where a chain stopped. */
let tapped = -1, broke = -1;
let stroke = null, grab = null, rub = null, grip = null, dots = null, learned = Boolean(prefs.learned);
/** The last Sandbox run: while it is under way, once it is over, and whether to show it. */
let trace = null, echo = null, echoOn = true;
/** The tutorial stage being played. It has a history of its own, so the sandbox's is never touched. */
let lesson = null;
const LESSONS = STAGES.map((s) => s.id);
let progress = cleanProgress(store.loadLearn(), LESSONS);
const building = () => mode === 'sandbox' || mode === 'learn';
const layout = () => (lesson ? lesson.history.now : mode === 'view' && show ? show : history.now);

const hud = createHud(root, {
  learn: { stage: (k) => openLesson(k), skip: skipLesson, next: () => (lesson.k + 1 < STAGES.length ? openLesson(lesson.k + 1) : endLessons()), retry: () => reset(), sandbox: () => leaveLesson('sandbox'), watch: () => { show = { pieces: PRESETS[0].make(), shots: [], theme: '' }; leaveLesson('view'); } },
  mode(id) { if (id !== mode) { if (id === 'view' && history.now.pieces.length) show = null; setMode(id); if (layout().pieces.length) hud.say(MODES[id].about); } },
  tool: (id) => setTool(id), draw: () => setTool('draw'), here() { putShape(null); }, height: stepHeight, handle, fill, done: () => select(null),
  mine() { show = null; setMode(mode, true); },
  remix() {
    if (show) { const copyOf = show; show = null; mode = 'sandbox'; const had = history.now.pieces.length; load({ ...copyOf, pieces: copyOf.pieces.map((p) => ({ ...p })) }); hud.say(had ? 'Copied into your sandbox. Undo brings back what was there' : 'Copied into your sandbox. Change anything you like'); } else setMode('sandbox');
  },
  surprise() { change({ pieces: surprise(P, Math.random) }); rig.aim(fitView()); hud.say('Tap Topple, or tap a piece to change it'); },
  turnView: (dx, dy) => turnView(dx, dy), topple, reset: () => reset(), undo: () => step(undo), redo: () => step(redo), fit: () => rig.aim(fitView()), visit,
  quality(v) { quality = v; savePrefs(); setLevel(v === 'auto' ? firstLevel() : v); refresh(); },
  repeat(v) { repeat = v; refresh(); }, stats(v) { stats = v; savePrefs(); refresh(); },
  view(v) { view = v; if (v === 'free') hud.say('Drag to slide, pinch to zoom, Turn to look around'); savePrefs(); refresh(); },
  speed(v) { speed = v; refresh(); },
  sound(v) { sound = clacks.mode = v; clacks.unlock(); savePrefs(); refresh(); },
  theme(v) { if (mode === 'view') { mood = v; showBuilt(); refresh(); } else { mood = null; change({ theme: v }); } },
  echo() { echoOn = !echoOn; refresh(); },
  joins(v) { joins = v; savePrefs(); refresh(); },
  add, addWords: (text) => arm('words', () => P.makeWords(text, 0, 0, style.color.a)),
  async addPhoto(file) {
    hud.say('Turning your photo into dominoes…', 6000);
    try { const photo = await photoToCells(file); arm('photo', () => P.makePhoto(photo, 0, 0)); } catch { hud.say('That file didn’t open as a picture'); }
  },
  style: restyle, turn: (d) => edit((p) => P.turnPiece(p, (d * Math.PI) / 12)), resize, copy, remove,
  /** The push goes to the very domino that was tapped to pick the piece. */
  starts() { if (tapped < 0) return; change({ pieces: pushAt(layout().pieces, built, tapped) }); hud.say('Topple will push this domino'); },
  addShot() { const shot = cleanShot(rig.goal); change({ shots: [...layout().shots, shot] }); hud.say('Camera placed'); },
  goShot: (i) => rig.aim(layout().shots[i]), removeShot: (i) => change({ shots: layout().shots.filter((_, k) => k !== i) }),
  preset(id) { present({ pieces: PRESETS.find((p) => p.id === id).make(), shots: [], theme: '' }); },
  save(name) {
    if (!layout().pieces.length) { hud.say('Build something first'); return false; }
    const list = [{ name: name || `Build ${store.loadBuilds().length + 1}`, count: built.dominoes.length, at: Date.now(), layout: packLayout(layout()) }, ...store.loadBuilds()];
    const ok = store.saveBuilds(list);
    hud.say(ok ? 'Saved on this device' : 'This browser is out of storage');
    hud.builds(store.loadBuilds());
    return ok;
  },
  load(i) { const l = cleanLayout(store.loadBuilds()[i]?.layout); if (!l) hud.say('That build can’t be opened'); else if (mode === 'sandbox') load(l); else present(l); },
  forget(i) {
    const before = store.loadBuilds(), gone = before[i];
    if (!gone) return;
    store.saveBuilds(before.filter((_, k) => k !== i));
    // Put back into whatever is saved by then, so an undo can't lose a newer build.
    hud.builds(store.loadBuilds(), { at: i, name: gone.name, undo() { const list = store.loadBuilds(); list.splice(Math.min(i, list.length), 0, gone); if (!store.saveBuilds(list)) hud.say('This browser is out of storage'); hud.builds(store.loadBuilds()); } });
  },
  share, clear() { if (layout().pieces.length) { setTool('select'); change({ pieces: [], shots: [] }); hud.say('A blank room. Undo brings it all back'); } },
}, STAGES);
let stage;
try { stage = createStage(hud.surface); } catch (e) {
  // No 3D graphics here, e.g. switched off in the browser's settings. Say so instead of showing an empty page.
  root.dataset.mode = 'none';
  hud.say('This browser can’t show 3D graphics (WebGL). Try another browser or device.', 1e9);
  throw e;
}
const rig = createRig({ x: 0, y: 0, z: 0, yaw: 0.6, pitch: 0.7, distance: 24 });
const director = createDirector();
const clacks = createSound();
clacks.mode = sound;

// ————— Layout changes

const themeNow = () => themeOr(mood ?? layout().theme, dark ? 'evening' : 'day');
const pieceOf = (id) => layout().pieces.find((p) => p.id === id) ?? null;

function rebuild() {
  built = expandLayout(layout().pieces);
  if (!pieceOf(selected)) { selected = null; grip = null; }
  holdPoints();
  showBuilt();
  stage.markShots(layout().shots.map((s) => ({ eye: eyeOf(s), target: [s.x, s.y, s.z] })));
}

const isPicked = (d) => d.piece === selected;
let lit = '';
function showBuilt() {
  stage.show(built, selected ? isPicked : null);
  showMarks();
  if (lit !== themeNow()) stage.setTheme(lit = themeNow());
}

const showMarks = (more = [], skip = null) => stage.dots([...built.marks.filter((d) => !skip?.has(d)).map((d) => (d.piece === selected ? { ...d, lit: true } : d)), ...more]);

function change(part, { keep = false } = {}) {
  if (!building()) return; // View changes nothing, whoever asks
  const next = { ...layout(), ...part }, put = keep ? amend : record;
  if (lesson) lesson.history = put(lesson.history, next); else history = put(history, next);
  rebuild();
  refresh();
  remember();
}

let saveTimer = 0;
function remember() {
  if (lesson) return; // The tutorial never writes over the player's own room
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => store.saveCurrent(packLayout(history.now)), 400);
}

function step(way) {
  if (physics || !building()) return;
  if (lesson) lesson.history = way(lesson.history); else history = way(history);
  rebuild(); refresh(); remember();
}

/** Puts a build on show in View. The sandbox keeps what it has. */
function present(next) {
  show = next;
  setMode('view', true);
}

function setMode(next, again = false) {
  if (next === mode && !again) return;
  leavePlay();
  mode = next; tool = 'select'; armed = null; grip = null; selected = null; mood = null;
  stage.ghost(null);
  hud.close();
  rebuild(); refresh(); savePrefs();
  if (layout().pieces.length) rig.aim(fitView()); else startView();
}
/** An empty sandbox begins close to the rug, square on, with room to draw. */
function startView() { rig.aim({ x: RUG.x, y: 0, z: RUG.z, yaw: 0, pitch: 0.85, distance: stage.camera.aspect < 1 ? 24 : 26 }); }

function load(next) {
  leavePlay();
  history = record(history, next);
  selected = null;
  rebuild(); refresh(); remember();
  rig.aim(fitView());
}

const edit = (fn, options) => { if (pieceOf(selected)) change({ pieces: layout().pieces.map((p) => (p.id === selected ? fn(p) : p)) }, options); };

/** Takes something from Add in hand. It shows where it would fit and waits for a tap. */
function arm(name, make) {
  setTool('shape');
  armed = { name, make };
  refresh();
  const piece = raised(make()), spot = freeSpot(piece);
  stage.ghost(addPiece(built, P.movePiece(piece, spot.x, spot.z), { commit: false }));
}
const raised = (piece) => (height && piece.type === 'path' && !piece.climb ? lift(piece, null, height) : piece);

/** Puts what is in hand at a tapped spot, or close by if that is taken. Without a spot, where it was shown. */
function putShape(g) {
  if (!armed) return;
  const piece = raised(armed.make()), spot = g ? freeSpot(piece, g, 8) : freeSpot(piece), next = P.movePiece(piece, spot.x, spot.z), before = built.skipped;
  stage.ghost(null);
  tool = 'select'; armed = null; grip = null;
  selected = next.id;
  change({ pieces: [...layout().pieces, next] });
  tapped = built.first.get(next.id) ?? -1;
  clacks.place(FINISHES.findIndex((f) => f.id === style.finish));
  if (built.dominoes.length >= LIMITS.dominoes) hud.say(`That’s the limit: ${LIMITS.dominoes.toLocaleString('en')} dominoes`);
  else if (built.skipped > before + 8) hud.say('Some dominoes overlapped, so they were left out. Drag it to a clear spot');
  showPiece(next);
  refresh();
}

function add(kind, id) {
  if (kind === 'mark') { setTool('mark'); return; }
  const make = {
    shape: () => P.makeShape(id, 0, 0, style),
    picture: () => P.makePicture(id, 0, 0),
    tower: () => ({ ...P.makeTower(0, 0, style.color), finish: style.finish }),
    stack: () => P.makeStack(id, 0, 0, style),
    tree: () => P.makeTree(0, 0, style),
    ball: () => P.makeBall(0, 0, style.color),
  }[kind];
  arm(hud.nameOf(kind, id), make);
}

// ————— Tools

function setTool(next) {
  if (!building() || loading || (lesson && !lesson.stage.tools.includes(next))) return;
  // Picking up a tool is reason enough to stand everything back up, right where the camera is.
  if (physics || rising) { leavePlay(); rebuild(); }
  tool = next; armed = null; grip = null;
  hud.close();
  stage.ghost(null);
  select(next === 'select' ? lesson?.made.free?.[0] ?? null : null);
  // One domino at a time needs a closer look than a whole room gives.
  if (next === 'place' && !lesson && rig.goal.distance > 17) rig.aim({ distance: 14 });
}

/** Where a finger points, with the tabletop or floor raised to the height in use. */
function spotAt(x, y, up = height) {
  const g = stage.surface(x, y);
  if (!g || !up) return g;
  let p = stage.ground(x, y, g.y + up);
  if (!p) return g;
  if (groundAt(p.x, p.z) !== g.y) p = stage.ground(x, y, groundAt(p.x, p.z) + up) ?? p;
  return { x: clampX(p.x), z: clampZ(p.z), y: groundAt(p.x, p.z) };
}

/** One more domino: beside the one that was tapped, or on its own. */
function placeAt(x, y) {
  const i = stage.pick(x, y, built.dominoes, undefined, coarse ? 38 : 24), near = built.dominoes[i];
  const chain = near && !near.flat && ['path', 'one', 'tree'].includes(pieceOf(near.piece)?.type) ? stage.ground(x, y, near.y) : null;
  // Tapping a domino itself carries its line on; tapping next to it says which way.
  const onIt = chain && stage.pick(x, y, [near], undefined, 3) === 0;
  const joined = chain && (onIt || Math.hypot(chain.x - near.x, chain.z - near.z) < 1.35 * near.s);
  const g = joined ? { ...(onIt ? { x: near.x, z: near.z } : chain), from: near } : spotAt(x, y);
  if (!g) return;
  const [ex, , ez] = rig.eye, lastOne = pieceOf(placeAt.last);
  const next = placeOne(layout().pieces, built, g, style, { height, heading: lastOne?.rot ?? headingOf(rig.goal.x - ex, rig.goal.z - ez) });
  if (!next) { hud.say('No room for one there'); return; }
  if (built.dominoes.length >= LIMITS.dominoes || next.pieces.length > BUILD.pieces) { hud.say('This room is full'); return; }
  placeAt.last = next.id;
  change({ pieces: next.pieces });
  clacks.place(FINISHES.findIndex((f) => f.id === style.finish));
}

/** Rubs out whatever is under the finger. The layout changes once, when the finger lifts. */
function rubAt(x, y) {
  if (Math.hypot(x - rub.x, y - rub.y) < 5) return;
  Object.assign(rub, { x, y });
  let i = stage.pick(x, y, built.dominoes, undefined, 13, rub.gone);
  if (lesson && i >= 0 && !mayTouch(lesson, pieceOf(built.dominoes[i].piece), 'erase')) i = -1;
  const mark = i < 0 ? markAt(x, y, rub.marks) : null;
  if (mark) { rub.marks.add(mark); showMarks([], rub.marks); return; }
  if (i >= 0) { rub.gone.add(i); stage.hide([i]); clacks.place(built.dominoes[i].m); return; }
  const ball = ballAt(x, y);
  if (ball) rub.balls.add(ball.piece);
}
function rubOut() {
  const { gone, balls, marks } = rub;
  rub = null;
  if (!gone.size && !balls.size && !marks.size) return;
  const dotted = new Set([...marks].map((d) => d.piece)), left = (p) => p.pts.filter((_, k) => ![...marks].some((d) => d.piece === p.id && d.k === k));
  change({ pieces: erase(layout().pieces, built, gone).filter((p) => !balls.has(p.id)).flatMap((p) => { if (!dotted.has(p.id)) return [p]; const pts = left(p); return pts.length ? [{ ...p, pts }] : []; }) });
}

/** One step up or down: for the handle in hand, else the picked piece, else whatever comes next. */
function stepHeight(d) {
  const p = pieceOf(selected);
  if (!p) {
    height = clamp(height + d, BUILD.height.min, BUILD.height.max);
    refresh();
    if (armed) { const piece = raised(armed.make()), spot = freeSpot(piece); stage.ghost(addPiece(built, P.movePiece(piece, spot.x, spot.z), { commit: false })); return; }
    // A sample on its steps, so the number means something.
    const { x, z } = rig.goal, sample = tool === 'place' ? P.makeOne(x, z, rig.goal.yaw, height, style) : P.makePath([[x - 2, z, height], [x + 2, z, height]], style);
    stage.ghost(height ? addPiece(built, sample, { commit: false }) : null);
    clearTimeout(stepHeight.timer);
    stepHeight.timer = setTimeout(() => { if (!stroke && !armed && !grab) stage.ghost(null); }, 1600);
    return;
  }
  const mine = mineOf(p.id);
  if (grip === null) { edit((q) => lift(q, mine, d)); return; }
  const h = points[grip];
  // Long enough a ramp for stairs that dominoes can climb.
  const span = clamp(((pointHeight() + 1) * 1.7) / (0.17 * mine.length), 1 / (points.length - 1), 1), before = pointHeight();
  edit((q) => bend(q, mine, h.f, span, [0, 0, d]));
  if (d > 0 && pointHeight() < before + 0.4) hud.say('This line is too short to climb higher');
}
const mineOf = (id) => built.dominoes.filter((d) => d.piece === id);

/** The grab points of the picked line. */
let points = [];
function holdPoints() {
  const p = building() && !physics && tool === 'select' ? pieceOf(selected) : null;
  points = p?.type === 'path' ? handlesOf(mineOf(p.id)) : [];
  if (grip !== null && !points[grip]) grip = null;
}
const pointHeight = () => { const h = points[grip]; return h ? Math.max(0, h.y - groundAt(h.x, h.z)) : 0; };

/** Dragging a grab point bends the line; tapping it chooses it for the height buttons. */
function handle(k, phase, x, y) {
  const p = pieceOf(selected), h = points[k];
  if (phase === 'down') { if (p && h) grab = { handle: k, id: p.id, piece: p, mine: mineOf(p.id), h, from: stage.ground(x, y, h.y), rest: expandLayout(layout().pieces.filter((q) => q.id !== p.id)) }; return; }
  if (grab?.handle !== k) return;
  if (phase === 'move') {
    const g = stage.ground(x, y, grab.h.y);
    if (!g || !grab.from) return;
    const span = 1 / (points.length - 1), end = grab.h.f === 0 || grab.h.f === 1;
    let next = bend(grab.piece, grab.mine, grab.h.f, span, [g.x - grab.from.x, g.z - grab.from.z]);
    let marks = [];
    if (end) {
      const others = layout().pieces.filter((q) => q.id !== grab.id), ends = joins ? looseEnds(others, grab.rest) : [], side = grab.h.f ? 2 : 1;
      const line = side === 2 ? [...next.pts].reverse() : next.pts, made = joinLine(line, ends, next, { from: endUnder(ends, x, y), to: null }), { join = 0, ...bare } = next, keep = join & ~side;
      next = bare;
      if (made.join & 1) { next.pts = side === 2 ? [...made.pts].reverse() : made.pts; marks = made.met; }
      const both = keep | (made.join & 1 ? side : 0);
      if (both) next.join = both;
    }
    grab.next = next;
    stage.markJoins(marks);
    stage.ghost(addPiece(grab.rest, next, { commit: false }));
    return;
  }
  const { next } = grab;
  grab = null;
  stage.ghost(null); stage.markJoins([]);
  if (phase === 'cancel') return;
  if (next) change({ pieces: putBack(layout().pieces, next) });
  else { grip = grip === k ? null : k; refresh(); }
}

/** Closes the hole where the last run stopped. */
const gapLine = () => (mode === 'sandbox' && physics && finished && broke >= 0 && !physics.toppled[broke] ? fillGap(layout().pieces, built, topple.spot?.i, broke) : null);
function fill() {
  const line = gapLine();
  if (!line) return;
  leavePlay();
  const before = built.dominoes.length;
  change({ pieces: [...layout().pieces, line] });
  const n = built.dominoes.length - before;
  hud.say(`Added ${n} ${n === 1 ? 'domino' : 'dominoes'}. Tap Topple to try again`);
  showPiece(line);
}

/** Middle of the view if there's room, otherwise the nearest clear place around it. */
function freeSpot(piece, at = rig.goal, within = 70) {
  const x = clampX(at.x), z = clampZ(at.z);
  const own = addPiece(expandLayout([]), P.movePiece(piece, 0, 0), { commit: false });
  // Shape the piece around (0, 0) on open floor, whatever happens to stand there.
  const parts = own.dominoes.length ? own.dominoes : own.balls;
  const some = parts.filter((_, i) => i % Math.ceil(parts.length / 80) === 0), levelOnly = piece.type !== 'path';
  for (const want of [true, false]) for (let r = 0; r < within; r += 2) {
    for (let a = 0; a < (r ? 12 : 1); a++) {
      const dx = x + Math.cos((a * Math.PI) / 6) * r, dz = z + Math.sin((a * Math.PI) / 6) * r, y = groundAt(dx, dz);
      if (Math.abs(dx) > ROOM.hx - 2 || Math.abs(dz) > ROOM.hz - 2) continue;
      const clear = some.every((d) => {
        const px = d.x + dx, pz = d.z + dz;
        if (Math.abs(px) > ROOM.hx - 1 || Math.abs(pz) > ROOM.hz - 1) return false;
        if ((want || levelOnly) && (groundAt(px, pz, 0.5) !== y || groundAt(px, pz, -0.5) !== y)) return false;
        let free = true;
        built.occ.near(px, pz, 0.9, (o) => { if (Math.abs(o.y - y) < 1.5) free = false; });
        return free;
      });
      if (clear) return { x: dx, z: dz };
    }
  }
  return { x, z };
}

function restyle(part, done) {
  const { color, ...rest } = part;
  style = { ...style, ...rest, color: { ...style.color, ...color } };
  const p = pieceOf(selected);
  if (!p || p.type === 'field' || p.type === 'mark') { refresh(); return; }
  const next = p.type === 'one' ? { ...p, ...(rest.finish ? { finish: rest.finish } : {}), ...(rest.size ? { size: rest.size } : {}), color: { ...p.color, ...color } } : p.type === 'path' ? { ...p, ...rest, color: { ...p.color, ...color } } : { ...p, ...(rest.finish ? { finish: rest.finish } : {}), color: { ...p.color, ...color } };
  const pieces = layout().pieces.map((q) => (q === p ? next : q));
  if (!restyle.live) { restyle.live = true; change({ pieces }); } else change({ pieces }, { keep: true });
  if (done) restyle.live = false;
}

function resize(d) {
  edit((p) => {
    if (p.type === 'one') return { ...p, size: clamp(Math.round((p.size + d * 0.2) * 10) / 10, PATH.size.min, PATH.size.max) };
    if (p.type === 'path') return P.stretchPiece(p, d > 0 ? 1.12 : 1 / 1.12);
    const levels = { tower: TOWER, stack: STACK, tree: TREE }[p.type];
    if (levels) return { ...p, levels: clamp(p.levels + d, levels.min, levels.max) };
    if (p.type === 'ball') return { ...p, r: clamp(Math.round((p.r + d * 0.1) * 100) / 100, BALL.min, BALL.max) };
    return p;
  });
}

function copy() {
  const p = pieceOf(selected);
  if (!p) return;
  const twin = P.copyPiece(p);
  selected = twin.id;
  change({ pieces: [...layout().pieces, twin] });
}

function remove() {
  if (!pieceOf(selected)) return;
  change({ pieces: layout().pieces.filter((p) => p.id !== selected) });
}

function select(id) {
  if (id !== selected) grip = null;
  selected = id;
  holdPoints();
  tapped = id && built.first.has(id) ? built.first.get(id) : -1;
  const p = pieceOf(id);
  if (p?.type === 'path') style = { size: p.size, spacing: p.spacing, grow: p.grow, bridge: p.bridge, finish: p.finish ?? 'plastic', color: { ...p.color } };
  else if (p?.color) style = { ...style, color: { ...p.color } };
  stage.glow(built.dominoes, id ? isPicked : null);
  showMarks();
  refresh();
}

async function share() {
  if (!layout().pieces.length) { hud.say('Build something first'); return; }
  const url = `${location.origin}${location.pathname}#b=${await encodeLayout(layout())}`;
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: 'Clack', text: 'Knock these over', url }); return; }
    await navigator.clipboard.writeText(url);
    hud.say(url.length > 6000 ? 'Link copied. It’s long, so some chat apps may cut it' : 'Link copied. The whole build is inside it');
  } catch (e) { if (e?.name !== 'AbortError') hud.say('Couldn’t share from this browser'); }
}

// ————— Framing

/** Corners of up to 400 dominoes plus the balls: enough to frame any build. */
function outline(list, balls = []) {
  const pts = [], every = Math.ceil(list.length / 400);
  list.forEach((d, i) => { if (i % every === 0 || i === list.length - 1 || d.y > 2) pts.push([d.x, d.y, d.z], [d.x, d.y + d.s, d.z]); });
  for (const b of balls) pts.push([b.x, b.y - b.r, b.z], [b.x, b.y + b.r, b.z]);
  return pts.length ? pts : [[-6, 0, -6], [6, 0, -6], [6, 0, 6], [-6, 0, 6]];
}
/** Lens and the parts of the screen that controls cover. */
function lens() {
  const { height } = stage.size;
  return { aspect: stage.camera.aspect, fov: stage.camera.fov, top: (lesson ? 116 : 64) / height, bottom: (hud.covered() + 16) / height };
}
const ANYWHERE = Array.from({ length: 24 }, (_, i) => (i * Math.PI) / 12 + 0.13);
/** Prefers the angle that shows the build largest, without peeking at the hidden side of a picture. */
function fitView(options = {}) {
  if (lesson) return framePoints(outline(built.dominoes, built.balls), { ...lens(), margin: 1.17, pitch: lesson.stage.look.pitch, yaws: [stage.camera.aspect < 1 ? lesson.stage.look.tall ?? lesson.stage.look.yaw : lesson.stage.look.yaw], ...options });
  const pictures = physics ? [] : layout().pieces.filter((p) => p.type === 'field');
  const fair = ANYWHERE.filter((yaw) => pictures.every((p) => Math.cos(yaw - p.rot) > -0.05));
  // From the front, where the room is open; pictures that read from elsewhere win.
  const front = stage.camera.aspect < 1 ? [] : (fair.length ? fair : ANYWHERE).filter((yaw) => Math.abs(Math.atan2(Math.sin(yaw), Math.cos(yaw))) < 0.8);
  return framePoints(outline(built.dominoes, built.balls), { ...lens(), pitch: 0.78, yaws: front.length ? front : fair.length ? fair : ANYWHERE, ...options });
}
/** Goes to a table, the rug, or the whole room. */
function visit(id) {
  const q = PLACES.find((f) => f.id === id), pts = [];
  for (const i of [-1, 1]) for (const j of [-1, 1]) for (const h of id === 'room' ? [0, 17] : [q.top]) pts.push([q.x + i * q.hx, h, q.z + j * q.hz]);
  rig.aim(framePoints(pts, { ...lens(), pitch: id === 'room' ? 0.62 : 0.85, yaws: id === 'room' ? [0.45, 0, -0.35] : [0.3, 0, -0.3, Math.PI / 2 - 0.2], margin: 1.02 }));
}
function showPiece(p) {
  const mine = built.dominoes.filter((d) => d.piece === p.id);
  const v = framePoints(outline(mine, built.balls.filter((q) => q.piece === p.id)), { ...lens(), yaws: [rig.goal.yaw], pitch: rig.goal.pitch, margin: 1.3 });
  rig.aim(rig.goal.distance > v.distance ? { x: v.x, y: v.y, z: v.z } : v);
}
/** Views that show each picture whole and the right way up. */
function pictureFrames() {
  return new Map(layout().pieces.filter((p) => p.type === 'field').map((p) => {
    const w = (p.cols * FIELD.step) / 2, d = (p.rows * FIELD.lane) / 2;
    const pts = [[-d, -w], [d, -w], [d, w + 1], [-d, w + 1]].map(([a, b]) => { const [x, z] = rotate(a, b, p.rot); return [p.x + x, groundAt(p.x, p.z), p.z + z]; });
    return [p.id, framePoints(pts, { ...lens(), yaws: [p.rot + (p.flip ? Math.PI / 2 : -Math.PI / 2)], pitch: 1.05 })];
  }));
}

// ————— Play

async function topple() {
  if (physics || rising || loading || !built.dominoes.length) return;
  clacks.unlock(true);
  if (lesson) view = 'auto';
  hud.close();
  const first = pushes(layout().pieces, built).map((index) => ({ index, dir: 1 }));
  const scene = built;
  loading = true; refresh();
  let run = null;
  // Physics is the big download, so the first run may have to wait for it.
  try { run = await startRun(built, first.map((s) => ({ i: s.index, dir: s.dir }))); } catch { hud.say('Physics didn’t load. Check your connection and try again'); }
  loading = false;
  // Another room or stage may have been opened while it loaded.
  if (!run || physics || built !== scene) { if (run && built !== scene) run.dispose(); refresh(); return; }
  select(null);
  physics = run;
  trace = mode === 'sandbox' ? Object.assign(createTrace(built), { pieces: layout().pieces }) : null;
  holdPoints();
  finished = false; broke = -1; clacks.restart();
  const d = built.dominoes[first[0]?.index ?? 0];
  director.reset({ x: d.x, y: d.y, z: d.z, yaw: d.yaw, s: d.s });
  topple.frames = pictureFrames();
  if (lesson) lesson.result = null; else learned = true;
  savePrefs(); refresh();
}

function reset() {
  if (!physics) return;
  keepEcho();
  const { now, start, n, total } = physics, ids = [];
  for (let i = 0; i < total; i++) for (let k = i * 7; k < i * 7 + 7; k++) if (Math.abs(now[k] - start[k]) > 1e-3) { ids.push(i); break; }
  rising = { now, start, n, ids, poses: new Float32Array(ids.length * 8), t: 0 };
  physics.dispose();
  physics = null;
  holdPoints();
  clacks.hush();
  rolled.clear();
  if (lesson) { lesson.result = null; view = 'auto'; pickFree(); }
  rig.aim(fitView());
  refresh();
}
/** The run is over: what it left behind becomes the ghost to build against. */
function keepEcho() {
  if (trace && physics?.count) echo = { ...trace.finish(physics.now, physics.start), pieces: trace.pieces };
  trace = null;
}
/** Shows the last run while any of its build is still here; greyed once part of that build has changed. */
let echoed = '';
function showEcho() {
  const here = new Set(mode === 'sandbox' ? history.now.pieces : []), same = echo?.pieces.filter((p) => here.has(p)).length ?? 0;
  const state = { any: Boolean(echo && same && !physics && (echo.dominoes.length || echo.paths.length)), stale: Boolean(echo && same < echo.pieces.length) };
  const key = state.any && echoOn ? `${state.stale}` : '';
  if (key !== echoed || (key && showEcho.last !== echo)) { stage.echo(key ? echo : null, state.stale); echoed = key; showEcho.last = echo; }
  return state;
}

function leavePlay() { keepEcho(); clacks.hush(); physics?.dispose(); physics = null; rising = null; }

/** Eases every moved body back to where it stood. */
function rise(u) {
  const { now, start, ids, poses, n } = rising;
  ids.forEach((i, at) => {
    const k = i * 7, o = at * 8;
    let dot = 0, size = 0;
    for (let j = 3; j < 7; j++) dot += now[k + j] * start[k + j];
    poses[o] = i;
    for (let j = 0; j < 7; j++) {
      const a = now[k + j] * (j > 2 && dot < 0 ? -1 : 1);
      poses[o + 1 + j] = a + (start[k + j] - a) * u;
      if (j > 2) size += poses[o + 1 + j] ** 2;
    }
    size = Math.sqrt(size) || 1;
    for (let j = 4; j < 8; j++) poses[o + j] /= size;
  });
  stage.pose(poses, n, built.dominoes, built.balls);
}

/** Finds the fastest ball in a slice, for its rumble. */
const rolled = new Map();
function rolling({ poses, time }, eye) {
  if (!built.balls.length) return;
  let best = 0, at = null;
  for (let k = 0; k < poses.length; k += 8) {
    const i = poses[k];
    if (i < physics.n) continue;
    const [x, y, z] = poses.subarray(k + 1, k + 4), was = rolled.get(i);
    rolled.set(i, { x, y, z, time });
    const fast = was && time > was.time ? Math.hypot(x - was.x, z - was.z) / (time - was.time) : 0;
    if (fast > best && y - built.balls[i - physics.n].r - groundAt(x, z) < 0.2) { best = fast; at = { x, y, z }; }
  }
  clacks.roll(best, at, { eye, yaw: rig.view.yaw });
}

function advance(dt) {
  if (!finished) physics.advance(dt * speed);
  const fell = [], camera = rig.eye;
  for (const slice of physics.take()) {
    for (let k = 0; k < slice.falls.length; k += 5) { const [i, x, y, z, s] = slice.falls.subarray(k, k + 5); fell.push({ i, x, y, z, s }); }
    stage.pose(slice.poses, physics.n, built.dominoes, built.balls);
    trace?.feed(slice.poses);
    clacks.hear(slice.knocks, built, { eye: camera, yaw: rig.view.yaw, speed });
    rolling(slice, camera);
  }
  if (fell.length) topple.spot = fell[fell.length - 1];
  if (fell.length) topple.last = built.dominoes[fell[fell.length - 1].i].piece;

  const done = physics.settled && physics.count > 0;
  if (lesson && (fell.length || done)) judgeLesson(done);
  if (done && !finished) {
    finished = true;
    broke = physics.count < physics.n ? stoppedAt(built.dominoes, physics.toppled, topple.spot) : -1;
    // End on the picture if that's how it ended, otherwise on the whole table.
    const frame = topple.frames.get(topple.last);
    if (view !== 'free') rig.aim(frame ?? fitView());
    topple.hold = Boolean(frame);
    refresh();
  }
  if (view !== 'free') {
    if (finished) { if (!calm && !topple.hold) rig.orbit(dt * 0.07, 0); } else {
      const narrow = stage.camera.aspect < 1 ? 1.12 : 1;
      const said = director.update(dt, fell.map((e) => ({ ...e, piece: built.dominoes[e.i].piece })), { shots: layout().shots, mode: view, frames: topple.frames, narrow });
      if (said) { if (said.cut && far(rig.view, said.view)) rig.cut(said.view); else rig.aim(said.view); }
    }
  }
  const n = physics.n.toLocaleString('en');
  hud.tally(finished ? (physics.count === physics.n ? `All ${n} down in ${physics.time.toFixed(1)} s` : `${physics.count.toLocaleString('en')} of ${n} down${broke >= 0 ? '. The chain stopped at the arrow' : ''}${mode === 'sandbox' ? '. Tap any domino to push it' : ''}`) : `${physics.count.toLocaleString('en')} / ${n}`);
}
/** Nearby views glide into each other; distant ones cut, like in a film. */
function far(a, b) {
  const [ax, ay, az] = eyeOf(a), [bx, by, bz] = eyeOf(b);
  return Math.hypot(ax - bx, ay - by, az - bz) > 7 || Math.abs(Math.atan2(Math.sin(a.yaw - b.yaw), Math.cos(a.yaw - b.yaw))) > 0.7;
}

// ————— Hands on the table

listen(hud.surface, {
  down(x, y) {
    if (hud.opened) hud.close();
    if (rising) return false;
    const does = dragDoes(mode, { playing: Boolean(physics), tool, picked: selected, under: selected && !physics ? pickAny(x, y) : null });
    if (does === 'camera') return false;
    // Nothing goes until the finger moves or lifts, so a pinch that starts here erases nothing.
    if (does === 'erase') { rub = { gone: new Set(), balls: new Set(), marks: new Set(), x: -99, y: -99, start: [x, y] }; return true; }
    if (does === 'mark') { const at = stage.surface(x, y); if (!at) return false; dots = [[at.x, at.z]]; return true; }
    if (does === 'draw') {
      const at = spotAt(x, y);
      if (!at) return false;
      stage.ghost(null);
      const ends = joins && repeat === 1 ? looseEnds(layout().pieces, built) : [], from = endUnder(ends, x, y);
      stroke = [from ? [from.x, from.z] : [clampX(at.x), clampZ(at.z)]];
      // `y` is how high the line is at the finger, so points stay under the fingertip on the way down.
      Object.assign(stroke, { ends, from, to: null, y: from ? from.y : at.y + height });
      if (from) stage.markJoins([from]);
      return true;
    }
    const g = stage.surface(x, y);
    grab = { id: selected, from: g ?? { x: 0, z: 0 }, piece: pieceOf(selected), moved: false };
    return true;
  },
  move(x, y) {
    if (rub) { if (rub.start) { rubAt(...rub.start); rub.start = null; } rubAt(x, y); return; }
    const g = stroke ? spotAt(x, y) : stage.surface(x, y);
    if (!g && !stroke) return;
    if (dots) {
      // Evenly spaced however fast the finger goes
      for (let [a, b] = dots[dots.length - 1], far = Math.hypot(g.x - a, g.z - b); far >= MARK.step && dots.length < MARK.points; far = Math.hypot(g.x - a, g.z - b)) {
        a += ((g.x - a) / far) * MARK.step; b += ((g.z - b) / far) * MARK.step;
        dots.push([a, b]);
      }
      showMarks(dots.map(([a, b]) => ({ x: a, y: groundAt(a, b), z: b })));
      return;
    }
    if (stroke) {
      const next = follow(x, y, g), last = stroke[stroke.length - 1];
      if (!next) return;
      const { p, y: up } = next;
      stroke.to = endUnder(stroke.ends.filter((e) => e !== stroke.from), x, y);
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.14) return;
      stroke.push(p);
      stroke.y = up;
      const part = { dominoes: [], boxes: [] };
      const lines = copies(stroke);
      stage.markJoins(lines.met);
      for (const piece of lines) { const one = addPiece(built, piece, { commit: false }); part.dominoes.push(...one.dominoes); part.boxes.push(...one.boxes); }
      if (part.dominoes.length > (stroke.count ?? 0)) clacks.place(FINISHES.findIndex((f) => f.id === style.finish));
      stroke.count = part.dominoes.length;
      stage.ghost(part);
    } else if (grab) {
      grab.moved = true;
      grab.next = P.movePiece(grab.piece, g.x - grab.from.x, g.z - grab.from.z);
      stage.ghost(addPiece(grab.rest ??= expandLayout(layout().pieces.filter((p) => p.id !== grab.id)), grab.next, { commit: false }));
    }
  },
  up(moved) {
    if (rub) { if (rub.start) rubAt(...rub.start); rubOut(); return; }
    if (dots) { const pts = dots; dots = null; change({ pieces: [...layout().pieces, P.makeMark(pts)] }); return; }
    if (stroke) {
      const pts = stroke, lines = moved && pts.length > 2 ? copies(pts) : [];
      stroke = null;
      stage.ghost(null); stage.markJoins([]);
      if (moved && pts.length > 2) {
        const before = built.skipped;
        change({ pieces: [...layout().pieces, ...lines] });
        const left = built.skipped - before;
        if (built.dominoes.length >= LIMITS.dominoes) hud.say(`That’s the limit: ${LIMITS.dominoes.toLocaleString('en')} dominoes`);
        else if (lines.high) hud.say('This line ends in the air. Draw on from its end to bring it down');
        else if (left > 0) hud.say(`${left} ${left === 1 ? 'domino' : 'dominoes'} didn’t fit, so there may be a gap`);
      }
    }
    if (grab?.next) { stage.ghost(null); const { id, next } = grab; change({ pieces: layout().pieces.map((p) => (p.id === id ? next : p)) }); }
    grab = null;
  },
  cancel() { if (rub?.gone.size) showBuilt(); else if (rub || dots) showMarks(); rub = null; dots = null; stroke = null; grab = null; stage.ghost(null); stage.markJoins([]); },
  tap(x, y) {
    clacks.unlock();
    if (rising) return;
    const does = tapDoes(mode, { playing: Boolean(physics), tool });
    // Quick taps with a tool in hand are work, not a double tap.
    if (does === 'place') { placeAt(x, y); return; }
    if (does === 'shape') { const g = stage.surface(x, y); if (g) putShape(g); return; }
    if (does === 'mark' || (building() && tool === 'erase' && !physics)) return; // Done when the finger lifted
    const now = performance.now(), again = now - lastTap.at < 330 && Math.hypot(x - lastTap.x, y - lastTap.y) < 30;
    lastTap = { at: again ? 0 : now, x, y };
    if (again) { const g = stage.surface(x, y); if (g) goNear(g); return; }
    if (does === 'remind') { hud.say('Drag to draw a line. Place adds one at a time'); return; }
    if (does === 'push') {
      const i = stage.pick(x, y, built.dominoes, physics.now);
      if (i >= 0 && !physics.toppled[i]) { physics.push(i, facing(i)); finished = false; broke = -1; refresh(); }
      return;
    }
    if (does === 'pick' && lesson) { const p = pieceOf(pickAny(x, y)); if (mayTouch(lesson, p, 'select')) select(p.id); return; }
    if (does === 'pick') { const i = stage.pick(x, y, built.dominoes); select(pickAny(x, y)); tapped = i; refresh(); }
  },
  turn: turnView,
  hold(x, y) {
    glide = null;
    // Whatever is under the finger, tabletop or floor, stays under it for the whole drag.
    held = rig.under(screen(), x, y, stage.surface(x, y)?.y ?? rig.goal.y);
  },
  slide(x, y) { Object.assign(lastSlide, { x, y }); if (held) { takeOver(); rig.carry(held, screen(), x, y); } },
  pinch(k, twist, x, y) {
    if (!held) return;
    takeOver();
    const spot = rig.under(screen(), x, y);
    rig.zoom(k, spot);
    if (twist) rig.orbitAbout(twist, spot);
    rig.carry(held, screen(), x, y);
    // The hold is on a height the pinch may have changed the feel of; refresh it so errors never add up.
    held = rig.under(screen(), x, y, held.y);
  },
  release(vx, vy) {
    if (physics && view !== 'free') { held = null; return; }
    if (!calm && held && Math.hypot(vx, vy) > 120) glide = { held, x: lastSlide.x, y: lastSlide.y, vx: clamp(vx, -2400, 2400), vy: clamp(vy, -2400, 2400) };
    else rig.settle(landing);
    held = null;
  },
  zoom(k, x, y) { takeOver(); rig.zoom(k, rig.under(screen(), x, y)); },
});

let held = null, glide = null;
const lastSlide = { x: 0, y: 0 };
const screen = () => ({ width: stage.size.width, height: stage.size.height, fov: stage.camera.fov });
function turnView(dx, dy) { takeOver(); glide = null; rig.orbit(-dx * 0.0062, dy * 0.0062); }

/** The room keeps sliding for a moment after a flick, as if the finger carried on and slowed down. */
function coast(dt) {
  if (!glide) return;
  glide.x += glide.vx * dt; glide.y += glide.vy * dt;
  rig.carry(glide.held, screen(), glide.x, glide.y);
  const k = 2 ** (-dt / 0.13);
  glide.vx *= k; glide.vy *= k;
  if (Math.hypot(glide.vx, glide.vy) < 25) { glide = null; rig.settle(landing); }
}

let lastTap = { at: 0, x: 0, y: 0 };
/** Double tap: closer to that spot, or back out to the whole surface when already close. */
function goNear(g) {
  takeOver();
  const f = furnitureAt(g.x, g.z);
  if (rig.goal.distance > 45 || Math.abs(rig.goal.y - g.y) > 1) rig.aim({ x: g.x, y: g.y, z: g.z, distance: f ? Math.max(18, f.hx * 1.5) : 26 });
  else if (rig.goal.distance > 14) rig.aim({ x: g.x, y: g.y, z: g.z, distance: 9 });
  else visit(f?.id ?? 'floor');
}

/** Touching the camera during play means the player wants to steer it. */
function takeOver() { if (physics && view !== 'free') { view = 'free'; refresh(); } }

/** The stroke as pieces: joined to what it touches, or turned around the middle of whatever it was started on. */
function copies(pts) {
  const at = furnitureAt(pts[0][0], pts[0][1]) ?? RUG;
  const build = (to) => {
    const made = joinLine(steady(pts), [], style, { from: pts.from ?? null, to }), line = P.makePath(raise(made.pts, height, made.join), style);
    return { line: made.join ? { ...line, join: made.join } : line, met: made.met };
  };
  let { line, met } = build(pts.to ?? null);
  if (line.join & 2) {
    // Only join what stairs can really reach.
    const mine = addPiece(built, line, { commit: false }).dominoes, end = mine[mine.length - 1];
    if (!end || end.y - pts.to.y > BRIDGE.up + 0.05 || pts.to.y - end.y > BRIDGE.down + 0.05) ({ line, met } = build(null));
  }
  const { piece, high } = reachFloor(line, built);
  return Object.assign(P.repeatAround(piece, repeat, at.x, at.z), { met, high });
}

/** The loose end under a fingertip, judged on screen, so its height makes no difference. */
function endUnder(ends, x, y) {
  let best = null, near = coarse ? 36 : 22;
  for (const e of ends) {
    const low = stage.toScreen(e.x, e.y, e.z), top = stage.toScreen(e.x, e.y + e.s, e.z);
    if (low.behind) continue;
    // Anywhere along the domino counts, foot to head.
    const t = clamp(((y - top.y) / (low.y - top.y || 1)), 0, 1), far = Math.hypot(top.x + (low.x - top.x) * t - x, top.y + (low.y - top.y) * t - y);
    if (far < near) { near = far; best = e; }
  }
  return best;
}

/** Where the line continues under the finger. Coming off something high, it can only sink as fast as stairs. */
function follow(x, y, g) {
  const last = stroke[stroke.length - 1], top = stroke.y, slope = BRIDGE.down / style.spacing, level = (g?.y ?? 0) + height;
  if (top <= level + 0.2) return g && { p: [clampX(g.x), clampZ(g.z)], y: level };
  const at = (h) => { const q = stage.ground(x, y, h); return q && [clampX(q.x), clampZ(q.z)]; };
  const tooLow = (h, p) => h < top - slope * Math.hypot(p[0] - last[0], p[1] - last[1]);
  // Sink from the last height until the stairs could not have come down any further by the time they are
  // under the fingertip. Looking from the top matters: lower down, the same finger points under the table.
  let high = top, low = null;
  for (let k = 1; k <= 48 && low === null; k++) {
    const h = top + ((level - top) * k) / 48, q = at(h);
    if (q && tooLow(h, q)) low = h; else if (q) high = h;
  }
  for (let k = 0; low !== null && k < 10; k++) { const mid = (low + high) / 2, q = at(mid); if (q && !tooLow(mid, q)) high = mid; else low = mid; }
  const p = at(high);
  if (!p) return null;
  // Still over the tabletop: stay on it.
  const ground = groundAt(p[0], p[1]) + height;
  return ground > high && ground <= top + 0.2 ? { p: at(ground) ?? p, y: ground } : { p, y: high };
}

function markAt(x, y, skip = null) {
  let best = null, near = 20;
  for (const d of built.marks) { if (skip?.has(d)) continue; const at = stage.toScreen(d.x, d.y, d.z), far = Math.hypot(at.x - x, at.y - y); if (!at.behind && far < near) { near = far; best = d; } }
  return best;
}
const ballAt = (x, y) => built.balls.find((b) => { const at = stage.toScreen(b.x, b.y, b.z); return Math.hypot(at.x - x, at.y - y) < 30; });

/** @returns {string | null} id of the piece under a screen point */
function pickAny(x, y) {
  const i = stage.pick(x, y, built.dominoes);
  if (i >= 0) return built.dominoes[i].piece;
  const ball = ballAt(x, y);
  return ball?.piece ?? (physics ? null : markAt(x, y)?.piece) ?? null;
}

/** Push away from the viewer. */
function facing(i) {
  const d = built.dominoes[i], [ex, , ez] = rig.eye;
  return Math.sin(d.yaw) * (d.x - ex) + Math.cos(d.yaw) * (d.z - ez) >= 0 ? 1 : -1;
}

document.addEventListener('visibilitychange', () => { if (document.hidden) clacks.pause(); else clacks.wake(); });
// iPhones count the end of a touch as a tap, not its start.
for (const type of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(type, () => clacks.tap(), { capture: true, passive: true });
setInterval(() => { if (!document.hidden) clacks.watch(); }, 500);

/** A newer version is out. Save the room, or refuse while a reload would interrupt or lose something. */
addEventListener('panipuri:update', (e) => {
  if (!began) return; // Nothing has been touched yet, and the room is still in storage.
  // A stage half solved can wait for its update; an untouched one opens again by itself.
  if (lesson && (lesson.result || lesson.history.past.length)) { e.preventDefault(); return; }
  const falling = loading || (physics && !finished);
  if (falling || stroke || grab || rub || dots || hud.opened) { e.preventDefault(); return; }
  clearTimeout(saveTimer);
  if (history.now.pieces.length && !store.saveCurrent(packLayout(history.now))) { e.preventDefault(); return; }
  store.keepForUpdate({ mode: lesson?.away.prefs.mode ?? mode, stage: lesson?.stage.id, show: show && packLayout(show), past: history.past.slice(-20).map(packLayout), eye: lesson ? null : cleanShot(rig.goal) });
});

addEventListener('keydown', (e) => {
  if (e.target.matches?.('input[type=text]') || e.altKey) return;
  const command = e.metaKey || e.ctrlKey, key = e.key.toLowerCase();
  if (command && key === 'z') { e.preventDefault(); step(e.shiftKey ? redo : undo); return; }
  if (command && key === 'y') { e.preventDefault(); step(redo); return; }
  if (command) return;
  if (e.key === 'Escape') { if (hud.opened) hud.close(); else if (physics) reset(); else if (lesson) return; else if (tool !== 'select' || !selected) setTool('select'); else select(null); return; }
  if (e.target !== document.body && e.target !== hud.surface) return;
  const orbit = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[e.key];
  if (orbit) { e.preventDefault(); takeOver(); rig.orbit(...orbit); } else if (e.key === ' ') { e.preventDefault(); if (!e.repeat && (physics || building())) (physics ? reset : topple)(); }
  else if (e.key === '+' || e.key === '=') { takeOver(); rig.zoom(0.88); } else if (e.key === '-') { takeOver(); rig.zoom(1.14); }
  else if (physics || lesson) return;
  else if (key === 'v') setMode(mode === 'view' ? 'sandbox' : 'view'); else if (key === 'f') rig.aim(fitView());
  else if (mode !== 'sandbox') return;
  else if ({ s: 1, p: 1, d: 1, x: 1 }[key]) setTool({ s: 'select', p: 'place', d: 'draw', x: 'erase' }[key]);
  else if (e.key === 'Delete' || e.key === 'Backspace') remove(); else if (key === 'q') edit((p) => P.turnPiece(p, -Math.PI / 12)); else if (key === 'e') edit((p) => P.turnPiece(p, Math.PI / 12));
});

// ————— Tutorial

/** Opens a stage. What the player had in hand is put away first and comes back when they leave. */
function openLesson(k) {
  if (k > nextStage(progress, LESSONS) || !STAGES[k]) return;
  const away = lesson?.away ?? { prefs: { view, joins, mode }, style, height, repeat, speed, mood };
  leavePlay();
  hud.close();
  lesson = Object.assign(createLesson(k), { away, stars: [], spot: null });
  mode = 'learn'; view = 'auto'; joins = true; style = MINE; height = 0; repeat = 1; speed = 1; mood = null;
  selected = null; grip = null; armed = null; tool = lesson.stage.tools[0] ?? 'select';
  rebuild();
  lesson.stars = starsOf(lesson, built);
  pickFree(); refresh();
  // Drift in from a little further back
  const to = fitView();
  rig.cut(calm ? to : { ...to, distance: to.distance * 1.25, yaw: to.yaw + 0.3 });
  rig.aim(to);
  loadPhysics().catch(() => {});
}
const pickFree = () => { if (tool === 'select') select(lesson.made.free?.[0] ?? null); style = MINE; };

/** Back to where the player was, or to `to`. Their room, tools and undo steps are as they left them. */
function leaveLesson(to) {
  const { prefs: was, ...rest } = lesson.away;
  leavePlay();
  lesson = null;
  ({ view, joins } = was);
  ({ style, height, repeat, speed } = rest);
  hud.learn.stars([]); hud.learn.finger(null);
  setMode(to ?? was.mode, true);
  mood = rest.mood;
}
function skipLesson() {
  progress = { ...progress, skipped: true };
  store.saveLearn(progress);
  leaveLesson();
}
function endLessons() { reset(); rising = null; showBuilt(); lesson.result = 'end'; refresh(); }

function judgeLesson(settled) {
  if (lesson.result) return;
  const result = verdict(lesson, built, physics.toppled, settled);
  if (!result) return;
  lesson.result = result;
  if (result === 'won') {
    progress = cleanProgress({ ...progress, done: [...progress.done, lesson.stage.id] }, LESSONS);
    store.saveLearn(progress);
  } else lesson.misses++;
  // The arrow is worked out just after this, once the run has settled.
  lesson.spot = result === 'missed' ? topple.spot : null;
  refresh();
}

/** Stars over the goals, and a finger that plays the fix until the player starts on it. */
function guide(t) {
  const lit = physics ? starsLit(lesson, built, physics.toppled) : new Set(), hide = Boolean(rising) || lesson.result === 'end';
  hud.learn.stars(hide ? [] : lesson.stars.map((s) => ({ ...stage.toScreen(s.x, s.y + 0.8, s.z), kind: s.kind, lit: lit.has(s.id) })));
  const fix = fixFor(lesson, lesson.spot), busy = physics || rising || lesson.result || stroke || rub || grab || lesson.history.past.length || hud.opened;
  const [ex, ey, ez] = rig.eye, behind = Boolean(fix?.hidden) && rayToSolid([ex, ey, ez], [fix.from[0] - ex, 0.5 - ey, fix.from[1] - ez], 1) !== Infinity;
  root.toggleAttribute('data-look', !busy && behind);
  if (!fix || busy || behind) { hud.learn.finger(null); return; }
  const on = ([x, z]) => stage.toScreen(x, groundAt(x, z) + 0.4, z), a = on(fix.from), b = fix.to ? on(fix.to) : a;
  // Touch, drag, lift, wait
  const u = calm ? 0.5 : (t % 2.6) / 2.6, go = clamp((u - 0.2) / 0.5, 0, 1), k = go * go * (3 - 2 * go);
  hud.learn.finger({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, down: u > 0.12 && u < 0.78, behind: a.behind || b.behind });
}

document.getElementById('tutorial').addEventListener('click', () => {
  if (hud.opened === 'learn') { hud.close(); return; }
  const k = nextStage(progress, LESSONS);
  if (lesson || k >= STAGES.length) hud.open('learn'); else openLesson(k);
});

// ————— Screen

function savePrefs() { store.savePrefs({ view, joins, mode, ...lesson?.away.prefs, sound, learned, quality, stats }); }

function refresh() {
  const now = layout(), playing = Boolean(physics);
  const p = pieceOf(selected), some = now.pieces.length > 0, set = p ? heightIn(p) : null;
  const hint = armed ? `Tap where the ${armed.name} goes` : tool === 'mark' ? 'Tap for a dot, drag for a dotted line' : tool === 'select' ? (!some ? '' : learned ? TOOLS.select.hint : 'Tap Topple, or tap a piece') : TOOLS[tool]?.hint ?? '';
  hud.update({
    playing, count: built.dominoes.length, mode, tool, armed: Boolean(armed), showing: Boolean(show), first: mode === 'sandbox' && !playing && tool === 'select' && !some,
    height: grip !== null ? pointHeight() : p ? set : height, canRaise: p ? set !== null : ['place', 'draw', 'shape'].includes(tool), grip, joins,
    fill: Boolean(playing && gapLine()), echo: showEcho(), echoOn,
    canUndo: !playing && (lesson?.history ?? history).past.length > 0, canRedo: !playing && (lesson?.history ?? history).future.length > 0,
    stages: { k: lesson?.k, open: nextStage(progress, LESSONS), done: progress.done },
    learn: lesson && { k: lesson.k, done: progress.done, text: lesson.stage.text, tools: lesson.stage.tools, result: lesson.result, ready: !playing && (!lesson.stage.tools.length || lesson.history.past.length > 0) },
    loading, view, speed, sound, theme: themeNow(), quality, stats, repeat, style, shots: now.shots.length, hint,
    selected: pieceOf(selected), selectedStarts: tapped >= 0 && pushes(now.pieces, built).includes(tapped),
  });
}

/** Starts at a level this kind of device should manage, then moves with the frames it really gets. */
const LEVELS = ['low', 'medium', 'high'];
const coarse = matchMedia('(pointer: coarse)').matches;
const firstLevel = () => (coarse ? 'medium' : 'high');
let last = 0, sharp = 1, lateFrames = 0;
function setLevel(next) {
  level = next;
  stage.setQuality(level);
  sharp = Math.min(devicePixelRatio || 1, stage.sharp);
  lateFrames = 0;
  fitScreen();
}
function pace(dt) {
  if (dt > 0.2 || document.hidden) return;
  lateFrames = dt > 0.024 ? lateFrames + 1 : Math.max(0, lateFrames - 0.4);
  if (quality !== 'auto' || lateFrames < 50) return;
  lateFrames = 0;
  const at = LEVELS.indexOf(level);
  if (at > 0) setLevel(LEVELS[at - 1]);
  else if (sharp > 1) { sharp = Math.max(1, sharp - 0.25); fitScreen(); }
}
function fitScreen() {
  const was = stage.camera.aspect;
  stage.resize(root.clientWidth, root.clientHeight, sharp);
  // Turned the phone: frame the build again for the new shape.
  if (last && was < 1 !== stage.camera.aspect < 1 && !physics) rig.aim(fitView());
  if (physics) topple.frames = pictureFrames();
}
new ResizeObserver(fitScreen).observe(root);

function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.25, (t - last) / 1000 || 0.016);
  last = t;
  if (physics) advance(dt);
  else if (rising) {
    rising.t = Math.min(1, rising.t + dt / 0.65);
    const u = rising.t < 0.5 ? 4 * rising.t ** 3 : 1 - (-2 * rising.t + 2) ** 3 / 2;
    rise(u);
    if (rising.t === 1) { rising = null; showBuilt(); }
  }
  const starts = physics ? (broke >= 0 && !physics.toppled[broke] ? [built.dominoes[broke]] : []) : rising ? [] : pushes(layout().pieces, built).map((i) => built.dominoes[i]);
  stage.markStart(starts, calm ? 0 : t / 1000);
  stage.showMarks(!physics || broke >= 0);
  coast(dt);
  if (lesson) guide(t / 1000);
  hud.handles(points.map((h) => stage.toScreen(h.x, h.y + h.s * 0.5, h.z)), grip);
  // Under a finger the view must not lag; moves it makes by itself glide.
  rig.update(dt, held || glide ? CAMERA.halfLife.held : physics && view !== 'free' ? CAMERA.halfLife.follow : stroke || grab ? CAMERA.halfLife.build : 0.09);
  stage.render(rig);
  pace(dt);
  if (stats) count(dt);
}

/** The numbers a playtester can read out: averaged over half a second. */
let frames = 0, spent = 0, worst = 0;
function count(dt) {
  frames++; spent += dt; worst = Math.max(worst, dt);
  if (spent < 0.5) return;
  const run = physics ? `\n${physics.awake} moving · physics ${physics.ms.toFixed(1)} ms${physics.coarse ? ' (big steps)' : ''}` : '';
  hud.stats(`${Math.round(frames / spent)} fps · slowest ${Math.round(worst * 1000)} ms\n${built.dominoes.length.toLocaleString('en')} dominoes · ${level} · ${sharp}×${run}`);
  frames = spent = worst = 0;
}

let began = false;
async function begin() {
  setLevel(quality === 'auto' ? firstLevel() : quality);
  const linked = location.hash.startsWith('#b=') ? await decodeLayout(location.hash.slice(3)) : null;
  const mine = cleanLayout(store.loadCurrent());
  if (mine) history = startHistory(mine);
  const kept = store.takeAfterUpdate(), past = Array.isArray(kept?.past) ? kept.past.map(cleanLayout).filter(Boolean) : [];
  history = { ...history, past };
  if (linked?.pieces.length) {
    show = linked;
    window.history.replaceState(null, '', location.pathname + location.search);
  } else if (kept) {
    mode = kept.mode === 'sandbox' ? 'sandbox' : 'view';
    show = mode === 'view' ? cleanLayout(kept.show) : null;
  } else if (prefs.mode === 'sandbox') mode = 'sandbox';
  else show = { pieces: PRESETS[0].make(), shots: [], theme: '' };
  rebuild();
  hud.builds(store.loadBuilds());
  refresh();
  if (layout().pieces.length) rig.cut(fitView()); else { startView(); rig.cut(rig.goal); }
  const eye = kept && !linked && cleanShot(kept.eye);
  if (eye) rig.cut(eye);
  if (kept) hud.say('Updated to the newest version');
  // Someone new starts with the tutorial. A room, a saved build, a past topple, the Sandbox or a shared link says they aren't.
  const again = LESSONS.indexOf(kept?.stage), fresh = !linked && !kept && !mine && !learned && prefs.mode !== 'sandbox' && !store.loadBuilds().length && !progress.skipped;
  if (again >= 0) openLesson(again); else if (fresh && nextStage(progress, LESSONS) < STAGES.length) openLesson(nextStage(progress, LESSONS));
  if (location.hash.startsWith('#b=')) hud.say('That link is damaged, so here’s a build to watch');
  else if (linked) hud.say('Someone built this for you. Tap Topple');
  requestAnimationFrame(frame);
  began = true;
  (window.requestIdleCallback ?? ((f) => setTimeout(f, 300)))(() => loadPhysics().catch(() => {}));
}
begin();

// For tests and tinkering in the console.
window.clack = { get lesson() { return lesson; }, get layout() { return layout(); }, get built() { return built; }, get mine() { return history.now; }, get starts() { return pushes(layout().pieces, built); }, get state() { return { count: built.dominoes.length, down: physics?.count ?? 0, awake: physics?.awake ?? 0, playing: Boolean(physics), finished, time: physics?.time ?? 0, view, pieces: layout().pieces.length, selected, mode, tool, height, grip, points, echo, rig: rig.view, sharp, level, bodies: physics?.bodies ?? 0, ms: physics?.ms ?? 0 }; }, stage, look: (v) => rig.cut(v), get physics() { return physics; } };
