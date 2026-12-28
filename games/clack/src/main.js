/** Wires layout, physics, 3D view, sound and controls together. The only module that knows them all. */
import { CAMERA, FIELD, LIMITS, PHYSICS, BALL, TOWER } from './config.js';
import { createClacks, SOUNDS } from './audio/clacks.js';
import { photoToCells } from './input/photo.js';
import { listen } from './input/pointer.js';
import { cleanLayout, cleanShot, decodeLayout, encodeLayout, packLayout } from './layout/codec.js';
import { addPiece, expandLayout } from './layout/expand.js';
import { amend, record, redo, startHistory, undo } from './layout/history.js';
import { clamp, rotate } from './layout/math.js';
import * as P from './layout/pieces.js';
import { PRESETS } from './layout/presets.js';
import { createPhysics } from './physics/world.js';
import * as store from './storage.js';
import { createHud } from './ui/hud.js';
import { createDirector, VIEWS } from './view/director.js';
import { createRig, eyeOf, framePoints } from './view/camera-rig.js';
import { createStage } from './view/stage.js';
import { themeOr } from './view/themes.js';

const root = document.getElementById('app');
const dark = matchMedia('(prefers-color-scheme: dark)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const prefs = store.loadPrefs();

let history = startHistory({ pieces: [], shots: [], theme: '' });
let built = expandLayout([]);
let tool = 'move', selected = null, style = { ...P.DEFAULT_STYLE, color: { ...P.DEFAULT_STYLE.color } };
let view = VIEWS.includes(prefs.view) ? prefs.view : 'auto', speed = 1, sound = SOUNDS.includes(prefs.sound) ? prefs.sound : 'clack';
let physics = null, RAPIER = null, loading = false, acc = 0, finished = false, rising = null, slowFrames = 0;
let stroke = null, grab = null, learned = Boolean(prefs.learned), keepOld = null;
const layout = () => history.now;

const hud = createHud(root, {
  tool: setTool, topple, reset, undo: () => step(undo), redo: () => step(redo), fit: () => rig.aim(fitView()),
  view(v) { view = v; if (v === 'free') hud.say('Drag to turn, two fingers to slide and zoom'); savePrefs(); refresh(); },
  speed(v) { speed = v; refresh(); },
  sound(v) { sound = clacks.mode = v; clacks.unlock(); savePrefs(); refresh(); },
  theme(v) { change({ theme: v }); },
  add, addWords: (text) => place(P.makeWords(text, 0, 0, style.color.a)),
  async addPhoto(file) {
    hud.say('Turning your photo into dominoes…', 6000);
    try { place(P.makePhoto(await photoToCells(file), 0, 0)); hud.say('Your photo appears as they fall'); } catch { hud.say('That file didn’t open as a picture'); }
  },
  style: restyle, turn: (d) => edit((p) => P.turnPiece(p, (d * Math.PI) / 12)), resize, copy, remove,
  starts() { const on = P.starters(layout().pieces).some((p) => p.id === selected); edit((p) => ({ ...p, starts: !on })); if (on && P.starters(layout().pieces).some((p) => p.id === selected)) hud.say('The first piece starts when no other is marked'); },
  addShot() { const shot = cleanShot(rig.goal); change({ shots: [...layout().shots, shot] }); hud.say('Camera placed'); },
  goShot: (i) => rig.aim(layout().shots[i]), removeShot: (i) => change({ shots: layout().shots.filter((_, k) => k !== i) }),
  preset(id) { load({ pieces: PRESETS.find((p) => p.id === id).make(), shots: [], theme: layout().theme }); },
  save(name) {
    if (!layout().pieces.length) { hud.say('Build something first'); return false; }
    const list = [{ name: name || `Build ${store.loadBuilds().length + 1}`, count: built.dominoes.length, at: Date.now(), layout: packLayout(layout()) }, ...store.loadBuilds()];
    const ok = store.saveBuilds(list);
    hud.say(ok ? 'Saved on this device' : 'This browser is out of storage');
    hud.builds(store.loadBuilds());
    return ok;
  },
  load(i) { const l = cleanLayout(store.loadBuilds()[i]?.layout); if (l) load(l); else hud.say('That build can’t be opened'); },
  forget(i) { store.saveBuilds(store.loadBuilds().filter((_, k) => k !== i)); hud.builds(store.loadBuilds()); },
  share, clear() { if (layout().pieces.length) { change({ pieces: [], shots: [] }); hud.say('Cleared. Undo brings it back'); } },
});
const stage = createStage(hud.surface);
const rig = createRig({ x: 0, y: 0, z: 0, yaw: 0.6, pitch: 0.7, distance: 24 });
const director = createDirector();
const clacks = createClacks();
clacks.mode = sound;

// ————— Layout changes

const themeNow = () => themeOr(layout().theme, dark ? 'night' : 'studio');
const pieceOf = (id) => layout().pieces.find((p) => p.id === id) ?? null;

function rebuild() {
  built = expandLayout(layout().pieces);
  if (!pieceOf(selected)) selected = null;
  stage.show(built);
  stage.glow(built.dominoes, selected && ((d) => d.piece === selected));
  stage.setTheme(themeNow());
  stage.markShots(layout().shots.map((s) => ({ eye: eyeOf(s), target: [s.x, s.y, s.z] })));
}

function change(part, { keep = false } = {}) {
  const next = { ...layout(), ...part };
  history = keep ? amend(history, next) : record(history, next);
  rebuild();
  refresh();
  remember();
}

let saveTimer = 0;
function remember() {
  // Opening someone's link must not lose the build that was here before.
  if (keepOld) { store.saveBuilds([keepOld, ...store.loadBuilds()]); keepOld = null; hud.builds(store.loadBuilds()); }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => store.saveCurrent(packLayout(layout())), 400);
}

function step(way) {
  if (physics) return;
  history = way(history);
  rebuild(); refresh(); remember();
}

function load(next) {
  leavePlay();
  history = record(history, next);
  selected = null;
  rebuild(); refresh(); remember();
  rig.aim(fitView());
}

const edit = (fn, options) => { if (pieceOf(selected)) change({ pieces: layout().pieces.map((p) => (p.id === selected ? fn(p) : p)) }, options); };

function place(piece) {
  const spot = freeSpot(piece);
  const next = P.movePiece(piece, spot.x, spot.z);
  selected = next.id;
  tool = 'move';
  const before = built.skipped;
  change({ pieces: [...layout().pieces, next] });
  if (built.dominoes.length >= LIMITS.dominoes) hud.say(`That’s the limit: ${LIMITS.dominoes.toLocaleString('en')} dominoes`);
  else if (built.skipped > before + 8) hud.say('Some dominoes overlapped, so they were left out. Drag it to a clear spot.');
  showPiece(next);
}

function add(kind, id) {
  if (kind === 'shape') place(P.makeShape(id, 0, 0, style));
  else if (kind === 'picture') place(P.makePicture(id, 0, 0));
  else if (kind === 'tower') place(P.makeTower(0, 0, style.color));
  else place(P.makeBall(0, 0, style.color));
}

/** Middle of the view if it's empty there, otherwise the nearest clear place around it. */
function freeSpot(piece) {
  const { x, z } = rig.goal;
  const own = addPiece(expandLayout([]), piece, { commit: false });
  const parts = own.dominoes.length ? own.dominoes : own.balls;
  const some = parts.filter((_, i) => i % Math.ceil(parts.length / 60) === 0);
  for (let r = 0; r < 60; r += 2) {
    for (let a = 0; a < (r ? 12 : 1); a++) {
      const dx = x + Math.cos((a * Math.PI) / 6) * r, dz = z + Math.sin((a * Math.PI) / 6) * r;
      if (Math.abs(dx) > LIMITS.table - 8 || Math.abs(dz) > LIMITS.table - 8) continue;
      let clear = true;
      for (const d of some) built.occ.near(d.x + dx, d.z + dz, 0.9, () => { clear = false; });
      if (clear) return { x: dx, z: dz };
    }
  }
  return { x, z };
}

function restyle(part, done) {
  const { color, ...rest } = part;
  style = { ...style, ...rest, color: { ...style.color, ...color } };
  const p = pieceOf(selected);
  if (!p || p.type === 'field') { refresh(); return; }
  const next = p.type === 'path' ? { ...p, ...rest, color: { ...p.color, ...color } } : { ...p, color: { ...p.color, ...color } };
  const pieces = layout().pieces.map((q) => (q === p ? next : q));
  if (!restyle.live) { restyle.live = true; change({ pieces }); } else change({ pieces }, { keep: true });
  if (done) restyle.live = false;
}

function resize(d) {
  edit((p) => {
    if (p.type === 'path') return P.stretchPiece(p, d > 0 ? 1.12 : 1 / 1.12);
    if (p.type === 'tower') return { ...p, levels: clamp(p.levels + d, TOWER.min, TOWER.max) };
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
  selected = id;
  const p = pieceOf(id);
  if (p?.type === 'path') style = { size: p.size, spacing: p.spacing, grow: p.grow, bridge: p.bridge, color: { ...p.color } };
  else if (p?.color) style = { ...style, color: { ...p.color } };
  stage.glow(built.dominoes, id && ((d) => d.piece === id));
  refresh();
}

function setTool(next) {
  tool = next;
  hud.close();
  if (next === 'draw') select(null);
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
  for (const b of balls) pts.push([b.x, 0, b.z], [b.x, b.r * 2, b.z]);
  return pts.length ? pts : [[-6, 0, -6], [6, 0, -6], [6, 0, 6], [-6, 0, 6]];
}
/** Lens and the parts of the screen that controls cover. */
function lens() {
  const { height } = stage.size;
  return { aspect: stage.camera.aspect, fov: stage.camera.fov, top: 64 / height, bottom: (physics && stage.camera.aspect < 0.7 ? 128 : 90) / height };
}
const ANYWHERE = Array.from({ length: 24 }, (_, i) => (i * Math.PI) / 12 + 0.13);
/** Prefers the angle that shows the build largest, without peeking at the hidden side of a picture. */
function fitView(options = {}) {
  const pictures = physics ? [] : layout().pieces.filter((p) => p.type === 'field');
  const fair = ANYWHERE.filter((yaw) => pictures.every((p) => Math.cos(yaw - p.rot) > -0.05));
  return framePoints(outline(built.dominoes, built.balls), { ...lens(), pitch: 0.78, yaws: fair.length ? fair : ANYWHERE, ...options });
}
function showPiece(p) {
  const mine = built.dominoes.filter((d) => d.piece === p.id);
  const v = framePoints(outline(mine, built.balls.filter((q) => q.piece === p.id)), { ...lens(), yaws: [rig.goal.yaw], pitch: rig.goal.pitch, margin: 1.3 });
  rig.aim(rig.goal.distance > v.distance ? { x: v.x, z: v.z } : v);
}
/** Views that show each picture whole and the right way up. */
function pictureFrames() {
  return new Map(layout().pieces.filter((p) => p.type === 'field').map((p) => {
    const w = (p.cols * FIELD.step) / 2, d = (p.rows * FIELD.lane) / 2;
    const pts = [[-d, -w], [d, -w], [d, w + 1], [-d, w + 1]].map(([a, b]) => { const [x, z] = rotate(a, b, p.rot); return [p.x + x, 0, p.z + z]; });
    return [p.id, framePoints(pts, { ...lens(), yaws: [p.rot - Math.PI / 2], pitch: 1.05 })];
  }));
}

// ————— Play

let engine = null;
/** Physics is the big download, so it arrives in the background after the first picture. */
function loadEngine() {
  engine ??= import('../vendor/rapier.js').then(async (r) => { await r.init(); RAPIER = r; }).catch((e) => { engine = null; throw e; });
  return engine;
}

async function topple(only) {
  if (physics || rising || !built.dominoes.length) return;
  clacks.unlock();
  hud.close();
  if (!RAPIER) {
    loading = true; refresh();
    try { await loadEngine(); } catch { hud.say('Physics didn’t load. Check your connection and try again'); }
    loading = false; refresh();
    if (!RAPIER || physics) return;
  }
  select(null);
  physics = createPhysics(RAPIER, built);
  acc = 0; finished = false; clacks.restart();
  const first = typeof only === 'object' && only?.index >= 0 ? [only] : P.starters(layout().pieces).map((p) => ({ index: built.first.get(p.id), dir: 1 })).filter((s) => s.index !== undefined);
  for (const s of first) physics.push(s.index, s.dir);
  const d = built.dominoes[first[0]?.index ?? 0];
  director.reset({ x: d.x, y: d.y, z: d.z, yaw: d.yaw, s: d.s });
  topple.frames = pictureFrames();
  learned = true; savePrefs(); refresh();
}

function reset() {
  if (!physics) return;
  const from = physics.now.slice();
  rising = { physics: { now: physics.start, before: from, n: physics.n }, ids: Array.from({ length: physics.total }, (_, i) => i).filter((i) => { for (let k = i * 7; k < i * 7 + 7; k++) if (Math.abs(from[k] - physics.start[k]) > 1e-3) return true; return false; }), t: 0 };
  physics.dispose();
  physics = null;
  rig.aim(fitView());
  refresh();
}
function leavePlay() { physics?.dispose(); physics = null; rising = null; }

function advance(dt) {
  if (!finished) acc += Math.min(dt, PHYSICS.maxFrame) * speed;
  const begin = performance.now();
  while (acc >= PHYSICS.step) {
    physics.step();
    acc -= PHYSICS.step;
    // Too much for this device right now: drop the backlog and run a little slower instead of stuttering.
    if (performance.now() - begin > 13) { acc = Math.min(acc, PHYSICS.step); break; }
  }
  const fell = physics.events.splice(0);
  if (fell.length) topple.last = built.dominoes[fell[fell.length - 1].i].piece;
  const camera = rig.eye;
  for (const e of fell) {
    const far = Math.hypot(e.x - camera[0], e.y - camera[1], e.z - camera[2]);
    const at = stage.toScreen(e.x, e.y, e.z);
    clacks.fall(e.s, clamp(9 / (far + 4), 0.08, 1), clamp((at.x / stage.size.width) * 2 - 1, -1, 1), speed);
  }
  stage.pose(physics, physics.touched, built.dominoes, built.balls, acc / PHYSICS.step);
  physics.touched.clear();
  for (const i of physics.moving) physics.touched.add(i);

  const done = physics.settled && physics.count > 0;
  if (done && !finished) {
    finished = true;
    acc = 0;
    // End on the picture if that's how it ended, otherwise on the whole table.
    const frame = topple.frames.get(topple.last);
    if (view !== 'free') rig.aim(frame ?? fitView());
    topple.hold = Boolean(frame);
  }
  if (view !== 'free') {
    if (finished) { if (!calm && !topple.hold) rig.orbit(dt * 0.07, 0); } else {
      const narrow = stage.camera.aspect < 1 ? 1.12 : 1;
      const said = director.update(dt, fell.map((e) => ({ ...e, piece: built.dominoes[e.i].piece })), { shots: layout().shots, mode: view, frames: topple.frames, narrow });
      if (said) { if (said.cut && far(rig.view, said.view)) rig.cut(said.view); else rig.aim(said.view); }
    }
  }
  const n = physics.n.toLocaleString('en');
  hud.tally(finished ? (physics.count === physics.n ? `All ${n} down in ${physics.time.toFixed(1)} s` : `${physics.count.toLocaleString('en')} of ${n} down. Tap a standing one to push it`) : `${physics.count.toLocaleString('en')} / ${n}`);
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
    if (physics || rising) return false;
    if (tool === 'draw') {
      const g = stage.ground(x, y);
      if (!g) return false;
      stroke = [snapStart(g)];
      return true;
    }
    const i = pickAny(x, y);
    if (!i) return false;
    const g = stage.ground(x, y) ?? { x: 0, z: 0 };
    grab = { id: i, from: g, piece: pieceOf(i), moved: false };
    return true;
  },
  move(x, y) {
    const g = stage.ground(x, y);
    if (!g) return;
    const t = LIMITS.table;
    if (stroke) {
      const p = [clamp(g.x, -t, t), clamp(g.z, -t, t)], last = stroke[stroke.length - 1];
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.14) return;
      stroke.push(p);
      if (stroke.length > 1) stage.ghost(addPiece(built, { ...P.makePath(stroke, style), id: 'ghost' }, { commit: false }));
    } else if (grab) {
      if (!grab.moved) { grab.moved = true; selected = grab.id; history = record(history, layout()); }
      change({ pieces: layout().pieces.map((p) => (p.id === grab.id ? P.movePiece(grab.piece, g.x - grab.from.x, g.z - grab.from.z) : p)) }, { keep: true });
    }
  },
  up(moved) {
    if (stroke) {
      const pts = stroke;
      stroke = null;
      stage.ghost(null);
      if (moved && pts.length > 2) {
        const piece = P.makePath(pts, style), before = built.skipped;
        change({ pieces: [...layout().pieces, piece] });
        const left = built.skipped - before;
        if (built.dominoes.length >= LIMITS.dominoes) hud.say(`That’s the limit: ${LIMITS.dominoes.toLocaleString('en')} dominoes`);
        else if (left > 0) hud.say(`${left} ${left === 1 ? 'domino' : 'dominoes'} didn’t fit, so there may be a gap`);
      }
    }
    grab = null;
  },
  cancel() { stroke = null; grab = null; stage.ghost(null); },
  tap(x, y) {
    clacks.unlock();
    if (rising) return;
    if (physics) {
      const i = stage.pick(x, y, built.dominoes, physics.now);
      if (i >= 0 && !physics.toppled[i]) { physics.push(i, facing(i)); finished = false; }
      return;
    }
    if (tool === 'move') select(pickAny(x, y));
  },
  orbit(yaw, pitch) { takeOver(); rig.orbit(yaw, pitch); },
  slide(x0, y0, x1, y1) {
    takeOver();
    const a = stage.ground(x0, y0), b = stage.ground(x1, y1);
    if (!a || !b) return;
    const cap = rig.goal.distance * 0.25;
    rig.pan(clamp(a.x - b.x, -cap, cap), clamp(a.z - b.z, -cap, cap));
  },
  zoom(k, x, y) { takeOver(); rig.zoom(k, stage.ground(x, y)); },
});

/** Touching the camera during play means the player wants to steer it. */
function takeOver() { if (physics && view !== 'free') { view = 'free'; refresh(); } }

/** @returns {string | null} id of the piece under a screen point */
function pickAny(x, y) {
  const i = stage.pick(x, y, built.dominoes);
  if (i >= 0) return built.dominoes[i].piece;
  const ball = built.balls.find((b) => { const at = stage.toScreen(b.x, b.y, b.z); return Math.hypot(at.x - x, at.y - y) < 30; });
  return ball?.piece ?? null;
}

/** Push away from the viewer. */
function facing(i) {
  const d = built.dominoes[i], [ex, , ez] = rig.eye;
  return Math.sin(d.yaw) * (d.x - ex) + Math.cos(d.yaw) * (d.z - ez) >= 0 ? 1 : -1;
}

/** Starting next to the end of a line carries on from it. */
function snapStart(g) {
  for (const p of layout().pieces) {
    if (p.type !== 'path') continue;
    const mine = built.dominoes.filter((d) => d.piece === p.id), end = mine[mine.length - 1];
    if (!end || end.y > 0 || Math.hypot(end.x - g.x, end.z - g.z) > Math.max(1, end.s)) continue;
    const reach = (p.spacing * (end.s + style.size)) / 2;
    return [end.x + Math.sin(end.yaw) * reach, end.z + Math.cos(end.yaw) * reach];
  }
  return [clamp(g.x, -LIMITS.table, LIMITS.table), clamp(g.z, -LIMITS.table, LIMITS.table)];
}

addEventListener('keydown', (e) => {
  if (e.target.matches?.('input[type=text]') || e.altKey) return;
  const command = e.metaKey || e.ctrlKey, key = e.key.toLowerCase();
  if (command && key === 'z') { e.preventDefault(); step(e.shiftKey ? redo : undo); return; }
  if (command && key === 'y') { e.preventDefault(); step(redo); return; }
  if (command) return;
  if (e.key === 'Escape') { if (hud.opened) hud.close(); else if (physics) reset(); else select(null); return; }
  if (e.target !== document.body && e.target !== hud.surface) return;
  const orbit = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[e.key];
  if (orbit) { e.preventDefault(); takeOver(); rig.orbit(...orbit); } else if (e.key === ' ') { e.preventDefault(); if (!e.repeat) (physics ? reset : topple)(); }
  else if (e.key === '+' || e.key === '=') { takeOver(); rig.zoom(0.88); } else if (e.key === '-') { takeOver(); rig.zoom(1.14); }
  else if (physics) return;
  else if (key === 'd') setTool('draw'); else if (key === 'v' || key === 'm') setTool('move'); else if (key === 'f') rig.aim(fitView());
  else if (e.key === 'Delete' || e.key === 'Backspace') remove(); else if (key === 'q') edit((p) => P.turnPiece(p, -Math.PI / 12)); else if (key === 'e') edit((p) => P.turnPiece(p, Math.PI / 12));
});

// ————— Screen

function savePrefs() { store.savePrefs({ view, sound, learned }); }

function refresh() {
  const now = layout(), playing = Boolean(physics);
  let hint = '';
  if (!playing) {
    if (!now.pieces.length) hint = tool === 'draw' ? 'Drag a finger across the table' : 'Tap Draw, then drag across the table';
    else if (!learned) hint = 'Tap Topple';
    else if (tool === 'draw') hint = 'Drag to draw. Two fingers move the camera';
  }
  hud.update({
    playing, count: built.dominoes.length, canUndo: !playing && history.past.length > 0, canRedo: !playing && history.future.length > 0,
    tool, loading, view, speed, sound, theme: themeNow(), style, shots: now.shots.length, hint,
    selected: pieceOf(selected), selectedStarts: P.starters(now.pieces).some((p) => p.id === selected),
  });
}

/** Lower resolution if frames keep arriving late, so motion stays smooth on older phones. */
let last = 0, dots = 1;
let sharp = Math.min(devicePixelRatio || 1, 2);
function pace(dt) {
  slowFrames = dt > 0.024 ? slowFrames + 1 : Math.max(0, slowFrames - 0.5);
  if (slowFrames > 45 && sharp > 1) { sharp = Math.max(1, sharp - 0.25); slowFrames = 0; fitScreen(); }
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
    stage.pose(rising.physics, rising.ids, built.dominoes, built.balls, u);
    if (rising.t === 1) { rising = null; stage.show(built); }
  }
  const starts = physics || rising ? [] : P.starters(layout().pieces).map((p) => built.dominoes[built.first.get(p.id)]).filter(Boolean);
  stage.markStart(starts, calm ? 0 : t / 1000);
  stage.showMarks(!physics);
  dots += ((physics ? 0 : 1) - dots) * Math.min(1, dt * 5);
  stage.dots(dots);
  rig.update(dt, physics && view !== 'free' ? CAMERA.halfLife.follow : stroke || grab ? CAMERA.halfLife.build : 0.09);
  stage.render(rig);
  pace(dt);
}

async function begin() {
  fitScreen();
  const linked = location.hash.startsWith('#b=') ? await decodeLayout(location.hash.slice(3)) : null;
  const mine = cleanLayout(store.loadCurrent());
  if (linked?.pieces.length) {
    history = startHistory(linked);
    if (mine?.pieces.length) keepOld = { name: 'Before the shared build', count: expandLayout(mine.pieces).dominoes.length, at: Date.now(), layout: packLayout(mine) };
    window.history.replaceState(null, '', location.pathname + location.search);
  } else history = startHistory(mine?.pieces.length ? mine : { pieces: PRESETS[0].make(), shots: [], theme: '' });
  rebuild();
  hud.builds(store.loadBuilds());
  refresh();
  rig.cut(fitView());
  if (location.hash.startsWith('#b=')) hud.say('That link is damaged, so here’s a build to play with');
  else if (linked) hud.say('Someone built this for you. Tap Topple');
  requestAnimationFrame(frame);
  (window.requestIdleCallback ?? ((f) => setTimeout(f, 300)))(() => loadEngine().catch(() => {}));
}
begin();

// For tests and tinkering in the console.
window.clack = { get state() { return { count: built.dominoes.length, down: physics?.count ?? 0, awake: physics?.awake ?? 0, playing: Boolean(physics), finished, time: physics?.time ?? 0, view, pieces: layout().pieces.length, selected, rig: rig.view, sharp }; }, stage, get physics() { return physics; } };
