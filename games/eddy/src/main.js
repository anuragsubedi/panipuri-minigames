/** Wires Eddy together: the piece and its history, the player, the picture, fingers and panels. */
import { el } from '../../../shared/js/dom.js';
import { clipFile, renderPiece } from './audio/clip.js';
import { GUEST } from './audio/desk.js';
import { createPlayer } from './audio/player.js';
import { SOUNDS, VIEW, soundOf } from './config.js';
import { listenTouch } from './input/touch.js';
import { LEVELS, freshEyes, judge, nextLevel } from './learn/levels.js';
import { noteName, rootName, moodOf, tuneNote } from './music/scales.js';
import { decodePiece, encodePiece } from './piece/codec.js';
import { change, seal, startHistory, undo } from './piece/history.js';
import { addNote, cleanPiece, layerOf, moveNote, removeNote, setLayer, setValue } from './piece/piece.js';
import { FIRST } from './piece/presets.js';
import { throwPebble } from './play/pebble.js';
import { chordAt, pitches } from './play/sequence.js';
import { ticksPerSecond } from './play/transport.js';
import * as store from './storage.js';
import { createHud } from './ui/hud.js';
import { createFog } from './view/fog.js';
import { hitPool, stepAt } from './view/layout.js';
import { KINS, css, paletteFor } from './view/looks.js';
import { createPool } from './view/pool.js';

const root = document.querySelector('#app'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, query = new URLSearchParams(location.search);
const prefs = { look: 'auto', hour: 'now', hints: 0, finished: [], ...store.loadPrefs() };
const linked = () => decodePiece(new URLSearchParams(location.hash.slice(1)).get('p'));

let history = startHistory(linked() ?? decodePiece(store.loadCurrent()) ?? FIRST);
/** A piece from a link isn't the player's own until they change it. */
let visiting = Boolean(linked());
let lesson = null, pad = null, touch = null, cursor = null, listening = false, sleep = 0, sleepTimer = 0, lock = null;

const hourNow = () => { const set = Number(query.get('hour') ?? NaN); if (Number.isFinite(set)) return set; const d = new Date(); return prefs.hour === 'now' ? d.getHours() + d.getMinutes() / 60 : Number(prefs.hour); };
const active = () => lesson?.history ?? history;
const player = createPlayer({ piece: () => active().now, hour: hourNow, onState: () => refresh() });

const app = {
  prefs, clip: { state: 'none' },
  get piece() { return active().now; }, get pad() { return pad?.mode ?? null; }, get finished() { return prefs.finished; }, get sleep() { return sleep; }, get pieces() { return store.loadPieces(); },
  /** Every change to the music goes through here. */
  edit(next, key = null) {
    const before = active().now; if (next === before) return;
    const h = change(active(), next, key); if (lesson) lesson.history = h; else { history = h; own(); }
    player.changed(before); if (!key) hud.redraw(); refresh();
  },
  seal() { if (lesson) lesson.history = seal(lesson.history); else history = seal(history); },
  undo() { const before = active().now, h = undo(active()); if (lesson) lesson.history = h; else { history = h; own(); } player.changed(before); hud.redraw(); refresh(); },
  toggle() { if (player.needsTap) return; if (player.playing) player.pause(); else start(); },
  open(name, extra) { if (name && pad) app.setPad(null); if (name === 'share') makeClip(); hud.show(name, extra); cursor = null; },
  dock(id) { if (id === 'pad') { app.setPad(pad ? null : 'shape'); return; } app.open(hud.open?.name === id ? null : id); },
  setPad(mode) {
    if (pad && mode !== pad.mode) player.bend(1, 0);
    pad = mode ? { mode, down: false, x: 0.5, y: 0.3, column: -1 } : null; if (mode) { hud.show(null); start(); }
    hud.pad(mode); refresh();
  },
  setPref(key, value) { prefs[key] = value; keep(); look(); player.changed(); hud.redraw(); },
  load(piece) { swap(cleanPiece(piece)); app.open(null); start(); },
  empty() { swap(cleanPiece({ ...app.piece, rings: [], pebbles: [], air: 'none' })); app.open('rings'); },
  suggestName: () => `${moodOf(app.piece.mood).name} in ${rootName(app.piece.mood, app.piece.root)}`,
  save(name) { const list = app.pieces; const ok = store.savePieces([{ name: name.trim() || app.suggestName(), text: encodePiece(app.piece) }, ...list]); hud.redraw(); hud.hint(ok ? 'Saved on this device' : 'This browser won’t let Eddy save. Share a link to keep it.', 3000); },
  loadSaved(i) { const p = decodePiece(app.pieces[i]?.text); if (p) app.load(p); else hud.hint('That piece can’t be read', 3000); },
  forget(i) { store.savePieces(app.pieces.filter((_, k) => k !== i)); hud.redraw(); },
  setSleep(minutes) { sleep = minutes; clearTimeout(sleepTimer); if (minutes) sleepTimer = setTimeout(() => { player.fadeOut(20); sleep = 0; }, minutes * 60000); hud.redraw(); },
  listen() { app.open(null); start(); listening = true; root.classList.add('is-listening'); hud.hint('Tap anywhere to come back', 4000); },

  startLesson(i) {
    const level = LEVELS[i]; app.open(null); app.setPad(null); player.bend(1, 0);
    const before = app.piece; lesson = { index: i, level, history: startHistory(level.piece), seen: freshEyes(), done: -1 }; picture.forget(); player.changed(before); look(); refresh();
    hud.hint(player.playing ? null : PRESS);
  },
  leaveLesson() { const before = app.piece; lesson = null; app.setPad(null); picture.forget(); hud.show(null); hud.lesson(null); player.changed(before); look(); refresh(); },
  keepLesson() { const piece = app.piece; app.leaveLesson(); swap(piece); hud.hint('This is your piece now', 3000); },

  link: () => `${location.origin}${location.pathname}#p=${encodePiece(app.piece)}`,
  async share() {
    // Asked for here, straight from the tap: a phone only opens its share sheet for a moment after one.
    const files = app.clip.state === 'ready' ? [app.clip.file] : [], text = 'I made this in Eddy.', url = app.link();
    try {
      if (files.length && navigator.canShare?.({ files })) await navigator.share({ files, title: 'Eddy', text: `${text} ${url}` });
      else if (navigator.share) await navigator.share({ title: 'Eddy', text, url });
      else await app.copyLink();
    } catch (e) { if (e.name !== 'AbortError') await app.copyLink(); }
  },
  async copyLink() { try { await navigator.clipboard.writeText(app.link()); hud.hint('Link copied', 2500); } catch { prompt('Copy this link', app.link()); } },
  saveClip() { if (app.clip.state !== 'ready') return; const url = URL.createObjectURL(app.clip.file), a = el('a', { attrs: { href: url, download: app.clip.file.name } }); a.click(); setTimeout(() => URL.revokeObjectURL(url), 10000); },
};

const hud = createHud(root, app), fog = createFog(hud.fog, { calm }), picture = createPool(hud.canvas);

function keep() { store.savePrefs(prefs); }
let saving = 0;
const flush = () => { clearTimeout(saving); saving = 0; store.saveCurrent(encodePiece(history.now)); };
/** The sandbox piece was changed: remember it, and make room if it came from someone else. */
function own() {
  if (visiting) {
    visiting = false; const mine = store.loadCurrent();
    if (mine && mine !== encodePiece(FIRST)) store.savePieces([{ name: 'Before the link', text: mine }, ...store.loadPieces()]);
    window.history.replaceState(null, '', location.pathname + location.search);
  }
  clearTimeout(saving); saving = setTimeout(flush, 400);
}
/** Replace the whole piece, as one step that can be undone. */
function swap(piece) { const before = app.piece; history = change(history, piece); own(); picture.forget(); player.changed(before); look(); refresh(); }
const PRESS = 'Press play in the middle';
function start() { player.play(); if (lesson) hud.hint(null); refresh(); }
function refresh() {
  hud.update({ playing: player.playing, needsTap: player.needsTap, canUndo: active().past.length > 0, tools: lesson?.level.tools ?? null });
  if (player.needsTap) hud.hint('Tap to bring the sound back'); else if (refresh.lost) hud.hint(null); refresh.lost = player.needsTap;
  study(); stayAwake();
}
/** Has the lesson been won? */
function study() {
  if (!lesson) return;
  const r = judge(lesson.level, app.piece, lesson.seen); if (lesson.won || r.done === lesson.done) return;
  lesson.done = r.done; lesson.won = r.won; hud.lesson({ index: lesson.index, total: LEVELS.length, level: lesson.level, ...r });
  if (r.won && !prefs.finished.includes(lesson.level.id)) { prefs.finished = [...prefs.finished, lesson.level.id]; keep(); }
}
async function stayAwake() {
  if (!player.playing) { lock?.release().catch(() => {}); lock = null; return; }
  if (lock || document.hidden) return;
  lock = { release: async () => {} };
  try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } catch { /* Not supported, or low power: the screen may dim. */ }
}

let palette = paletteFor(prefs.look, hourNow());
function look() {
  palette = paletteFor(prefs.look, hourNow()); document.body.dataset.look = palette.id;
  document.body.style.setProperty('--water', css(palette.base)); for (const k of KINS) document.body.style.setProperty(`--${k}`, css(palette.kins[k]));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', `rgb(${palette.base.map(Math.round)})`);
}
setInterval(look, 60000);

/** First steps, shown one at a time and only until they've been done. */
const HINTS = ['Tap the ring to add a note', 'Drag a note outwards for a higher one', 'Rings adds another sound'];
function learnt(step) { if (lesson || prefs.hints !== step) return; prefs.hints = step + 1; keep(); hud.hint(HINTS[prefs.hints] ?? null, prefs.hints === 2 ? 7000 : 0); }

const nameAt = (layer, place) => { const s = soundOf(layer.sound); if (s.drum) return null; const p = app.piece, midi = pitches(p, layer, place, player.now(), layer.play === 'chord' ? 'note' : layer.play); return noteName(p.mood, p.root, midi[0]); };
/** Answer a finger with sound, as soon as there is any. */
function preview(layer, place, tries = 8) {
  if (!layer || layer.mute) return;
  if (!player.audible) { if (tries > 0 && player.playing) setTimeout(() => preview(layer, place, tries - 1), 50); return; }
  const midi = pitches(app.piece, layer, place, player.now()); player.preview({ id: layer.id, sound: layer.sound, midi: layer.play === 'run' ? midi.slice(0, 1) : midi, vel: 0.7 }, layer);
}

/* The pad */
function padAt(p) { const b = hud.canvas.getBoundingClientRect(), edge = 14, c = (v) => Math.min(1, Math.max(0, v)); return { x: c((p.x - edge) / (b.width - edge * 2)), y: c(1 - (p.y - edge) / (b.height - edge * 2)) }; }
const padNames = () => { const p = app.piece, d = p.chords[chordAt(p, player.now())]; return Array.from({ length: 10 }, (_, i) => tuneNote(p.mood, p.root, d, 62, i)); };
function padMove(p, down) {
  Object.assign(pad, padAt(p), { down });
  if (pad.mode === 'shape') app.edit(setValue(setValue(app.piece, 'x', pad.x * 100), 'y', pad.y * 100), 'pad');
  if (pad.mode === 'echo') player.bend(down ? 2 ** ((pad.x - 0.6) * 5) : 1, down ? pad.y * 0.34 : 0);
  if (pad.mode === 'play') {
    const column = Math.min(9, Math.floor(pad.x * 10)); if (!down) { pad.column = -1; return; }
    if (column !== pad.column) { pad.column = column; player.preview({ id: GUEST, sound: 'drop', midi: [padNames()[column]], vel: 0.4 + 0.6 * pad.y }, { level: 90, echo: 55 }); fog.splash('tune', 0.7, ...onScreen(p.x, p.y)); }
  }
}
const onScreen = (x, y) => { const b = hud.canvas.getBoundingClientRect(); return [x + b.left, y + b.top]; };

/* Fingers on the pool */
listenTouch(hud.canvas, {
  down(p) {
    cursor = null;
    if (listening) return { kind: 'wake', free: true };
    if (pad) { padMove(p, true); return { kind: 'pad', free: true }; }
    const tick = player.now(), hit = hitPool(picture.pool, app.piece.rings, p.x, p.y, tick);
    const stone = app.piece.pebbles.find((q) => { const s = picture.pebbleSpot(q, tick); return Math.hypot(s.x - p.x, s.y - p.y) < 24; });
    if (hit.kind === 'ring') touch = { active: hit.id, tag: { text: soundOf(layerOf(app.piece, hit.id).sound).name, x: p.x, y: p.y } };
    return { ...hit, pebble: stone?.id };
  },
  tap(p, s) {
    touch = null; if (s.kind === 'wake') return; if (s.kind === 'pad') { padMove(p, false); app.seal(); return; }
    const first = !player.playing; if (s.kind === 'harmony') { if (!lesson || lesson.level.tools.includes('mood')) app.open('mood'); return; }
    if (s.kind !== 'ring') { if (hud.open && s.kind === 'outside') app.open(null); return; }
    start(); const ring = layerOf(app.piece, s.id); if (!ring) return;
    if (s.note && !first) { app.edit(removeNote(app.piece, s.id, s.s)); return; }
    if (!s.note) { app.edit(addNote(app.piece, s.id, s.s, s.place)); learnt(0); }
    preview(ring, s.place);
  },
  hold(s) { touch = null; const id = s.pebble ?? (s.kind === 'ring' ? s.id : null); if (id == null || (lesson && !lesson.level.tools.includes('rings'))) return; navigator.vibrate?.(8); app.open('rings', id); },
  drag(p, s, from) {
    if (s.kind === 'wake') return; if (s.kind === 'pad') { padMove(p, true); return; }
    const pool = picture.pool, dx = p.x - pool.cx, dy = p.y - pool.cy;
    if (s.pebble) { const R = pool.rim - 3, r = Math.max(1, Math.hypot(dx, dy) / (R * 0.94)); touch = { held: { id: s.pebble, x: dx / R / r, y: dy / R / r } }; return; }
    if (s.kind !== 'ring') return;
    const ring = layerOf(app.piece, s.id); if (!ring) return;
    if (!s.note) { s.note = true; app.edit(addNote(app.piece, s.id, s.s, s.place), 'note'); }
    // Moving out raises the note, wherever on the ring the finger is.
    const place = Math.min(7, Math.max(0, s.place + Math.round((Math.hypot(dx, dy) - s.r) / VIEW.pitchTravel))), to = stepAt(ring, Math.atan2(dx, -dy) / (2 * Math.PI), player.now());
    s.now ??= s.s; s.at ??= s.place;
    // Notes near the middle go round quickly under a still finger, so only a real move changes the step.
    const slid = Math.abs(p.x - from.x) + Math.abs(p.y - from.y) > 0 && Math.abs(Math.atan2(dx, -dy) - Math.atan2(from.x - pool.cx, -(from.y - pool.cy))) * s.r > 16, step = slid ? to : s.now;
    if (step !== s.now || place !== s.at) {
      const next = moveNote(app.piece, s.id, s.now, step, place), moved = !ring.notes.some((n) => n.s === step && step !== s.now);
      app.edit(next, 'note'); if (moved) s.now = step; if (place !== s.at) { s.at = place; preview(ring, place); learnt(1); }
    }
    const name = nameAt(ring, s.at); touch = { active: s.id, drag: { id: s.id, s: s.now }, tag: name ? { text: name, x: p.x, y: p.y } : null };
  },
  drop(p, s, speed) {
    const held = touch?.held; touch = null; if (s.kind === 'wake') return; if (s.kind === 'pad') { padMove(p, false); app.seal(); return; }
    if (held) {
      const tick = player.now(), k = 1000 / (picture.pool.rim - 3) / ticksPerSecond(app.piece.tempo), v = Math.hypot(speed.x, speed.y) > 0.04 ? { x: speed.x * k, y: speed.y * k } : { x: -held.x * 0.1 - 0.02, y: -held.y * 0.1 + 0.06 };
      const flight = throwPebble(held, v, tick); app.edit(setLayer(app.piece, held.id, flight)); picture.landed(held.id, held, layerOf(app.piece, held.id), tick); if (lesson) lesson.seen.throws++; start(); refresh(); return;
    }
    app.seal(); start(); hud.redraw();
  },
  cancel() { touch = null; if (pad) { pad.down = false; player.bend(1, 0); } app.seal(); },
});
// Lifting a finger, not touching down, is what lets a phone start sound.
for (const type of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(type, () => { player.tap(); if (listening && type === 'pointerup' && performance.now() - listened > 500) { listening = false; root.classList.remove('is-listening'); } }, { capture: true });
let listened = 0; const reallyListen = app.listen; app.listen = () => { listened = performance.now(); reallyListen(); };

hud.canvas.addEventListener('keydown', (e) => {
  const step = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: 0, ArrowDown: 0 }[e.key];
  if (pad) { if (step === undefined || pad.mode !== 'shape') return; e.preventDefault(); const p = app.piece; app.edit(setValue(setValue(p, 'x', p.x + ({ ArrowLeft: -5, ArrowRight: 5 }[e.key] ?? 0)), 'y', p.y + ({ ArrowUp: 5, ArrowDown: -5 }[e.key] ?? 0)), 'pad'); return; }
  const slots = picture.pool.rings; if (!slots.length) return;
  if (!cursor || !layerOf(app.piece, cursor.id)) cursor = { id: slots.at(-1).id, s: 0 };
  let ring = layerOf(app.piece, cursor.id); const note = ring.notes.find((n) => n.s === cursor.s);
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { const i = slots.findIndex((q) => q.id === ring.id) + (e.key === 'ArrowUp' ? 1 : -1); ring = layerOf(app.piece, slots[Math.min(slots.length - 1, Math.max(0, i))].id); cursor = { id: ring.id, s: Math.min(cursor.s, ring.steps - 1) }; }
  else if (step) cursor = { ...cursor, s: (cursor.s + step + ring.steps) % ring.steps };
  else if (e.key === 'Enter') { start(); if (note) app.edit(removeNote(app.piece, ring.id, cursor.s)); else { app.edit(addNote(app.piece, ring.id, cursor.s, 3)); preview(ring, 3); learnt(0); } }
  else if (['+', '=', '-'].includes(e.key) && note) { const p = Math.min(7, Math.max(0, note.p + (e.key === '-' ? -1 : 1))); app.edit(moveNote(app.piece, ring.id, note.s, note.s, p)); preview(ring, p); }
  else return;
  e.preventDefault(); const now = layerOf(app.piece, cursor.id).notes.find((n) => n.s === cursor.s); hud.say(`${soundOf(ring.sound).name}, step ${cursor.s + 1}, ${now ? nameAt(ring, now.p) ?? 'on' : 'empty'}`);
});
hud.canvas.addEventListener('blur', () => { cursor = null; });
addEventListener('keydown', (e) => {
  if (e.target.matches?.('input[type=text]')) return;
  if (e.key === ' ' && !e.target.closest?.('button')) { e.preventDefault(); app.toggle(); }
  if (e.key === 'Escape') { if (pad) app.setPad(null); else if (hud.open) app.open(null); }
  if ((e.metaKey || e.ctrlKey) && e.key === 'z') { e.preventDefault(); app.undo(); }
});

/** The clip is made as the panel opens, so it is ready by the time Share is pressed. */
let clipFor = '';
async function makeClip() {
  const piece = app.piece, text = encodePiece(piece); if (clipFor === text && app.clip.state === 'ready') return;
  clipFor = text; app.clip = { state: 'working' };
  const show = () => { if (hud.open?.name === 'share') hud.redraw(); };
  try { const audio = await renderPiece(piece, player.bank, { hour: hourNow() }); if (clipFor !== text) return; app.clip = { state: 'ready', file: clipFile(audio, 'eddy.wav') }; } catch { app.clip = { state: 'failed' }; }
  show();
}

/* Picture */
function measure() {
  const b = hud.water.getBoundingClientRect(); picture.resize(b.width, b.height); fog.resize(innerWidth, innerHeight); hud.hub(picture.layout(app.piece).hub);
}
new ResizeObserver(measure).observe(hud.water); addEventListener('resize', measure);
let last = 0, frames = 0, worst = 0;
function frame(ms) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (ms - last) / 1000); last = ms; frames++; worst = Math.max(worst, dt); fog.pace(dt);
  const p = app.piece, tick = player.now(), mid = onScreen(picture.pool.cx, picture.pool.cy);
  for (const n of player.heard()) {
    const at = picture.spot(n, p), [x, y] = at ? onScreen(...at) : mid; fog.splash(soundOf(n.sound).kin, n.late ? 0.3 : n.vel, x, y);
    if (lesson) lesson.seen.chords.add(p.chords[chordAt(p, n.tick)]);
  }
  if (lesson && player.audible) { const s = lesson.seen; s.low = Math.min(s.low, p.x); s.high = Math.max(s.high, p.x); if (lesson.mood !== p.mood) { lesson.mood = p.mood; lesson.since = ms; } if (ms - lesson.since > 1800) s.moods.add(p.mood); study(); }
  const levels = Object.fromEntries(KINS.map((k) => [k, 0])); for (const l of [...p.rings, ...p.pebbles]) if (!l.mute) levels[soundOf(l.sound).kin] = Math.max(levels[soundOf(l.sound).kin], (l.level / 100) * 0.55); if (p.air !== 'none') levels.air = Math.max(levels.air, p.airLevel / 160);
  const padSpot = pad?.down ? { x: mid[0] - picture.pool.cx + 14 + pad.x * (picture.pool.cx * 2 - 28), y: mid[1] - picture.pool.cy + 14 + (1 - pad.y) * (picture.pool.cy * 2 - 28) } : null;
  fog.draw(ms / 1000, palette, { levels, playing: player.playing, mid: { x: mid[0], y: mid[1] }, touch: padSpot });
  picture.draw(p, tick, palette, dt, { dim: pad ? 0.3 : 1, active: touch?.active, drag: touch?.drag, held: touch?.held, tag: touch?.tag, cursor });
  if (pad) picture.drawPad(pad.mode === 'shape' ? { kin: 'pad', dot: { x: p.x / 100, y: p.y / 100, down: pad.down } } : pad.mode === 'echo' ? { kin: 'chord', dot: pad.down ? pad : { x: 0.6, y: 0, down: false } } : { kin: 'tune', dot: pad.down ? pad : null, names: padNames().map((m) => noteName(p.mood, p.root, m)) }, palette);
}

addEventListener('hashchange', () => { const p = linked(); if (!p) return; if (lesson) app.leaveLesson(); flush(); const before = app.piece; history = startHistory(p); visiting = true; player.changed(before); picture.forget(); look(); refresh(); });
addEventListener('pagehide', () => { if (saving) flush(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (saving) flush(); } else { look(); stayAwake(); } });
// A newer version may load when nothing would be interrupted; the piece is already saved.
addEventListener('panipuri:update', (e) => { if (player.playing || lesson || touch || hud.open) e.preventDefault(); else if (saving) flush(); });

look(); measure(); refresh(); requestAnimationFrame(frame);
if (location.hash.includes('p=') && !visiting) hud.hint('That link is damaged or from a newer Eddy', 5000);
else if (visiting) hud.hint('Someone shared this piece. Press play', 8000);
else if (prefs.hints < 2) hud.hint(HINTS[prefs.hints], 0);
// Work out the first notes now, so that the first tap answers at once.
player.warm([...app.piece.rings.flatMap((r) => r.notes.flatMap((n) => pitches(app.piece, r, n.p, 0).map((midi) => ({ sound: r.sound, midi })))), ...SOUNDS.flatMap((s) => [0, 3, 7].map((d) => ({ sound: s.id, midi: s.base + d })))]);

window.eddy = { app, player, picture, nextLevel, stats: () => { const s = { frames, worst, voices: player.voices, light: player.light, tick: player.now(), audible: player.audible }; frames = 0; worst = 0; return s; } };
