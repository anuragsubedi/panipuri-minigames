/**
 * A piece: everything that makes the music, as plain data. Every edit returns a new piece. Pure.
 *
 * {tempo, mood, root, chords: [degree], hold, x, y, echo, space, air, airLevel, drift, rings, pebbles}
 * ring:   {id, sound, play, steps, pace, level, echo, mute, notes: [{s: step, p: place 0–7}]}
 * pebble: {id, sound, a: angle of bounce 0, d: turn between bounces, gap, o: tick of bounce 0, level, echo, mute}
 *         a and d are in thousandths of a full turn
 */
import { AIRS, GAPS, HOLDS, LIMITS, PACES, PLAYS, SOUNDS, soundOf } from '../config.js';
import { MOODS } from '../music/scales.js';

const whole = (v, [lo, hi], or) => (Number.isFinite(+v) && v !== null && v !== '' ? Math.min(hi, Math.max(lo, Math.round(+v))) : or);
const oneOf = (v, list, or) => (list.includes(v) ? v : or);
const ids = (list) => list.map((x) => x.id);
const nextId = (piece) => 1 + Math.max(0, ...piece.rings.map((r) => r.id), ...piece.pebbles.map((r) => r.id));

export const DEFAULTS = {
  tempo: 76, mood: 'dark', root: 9, chords: [0], hold: 2, x: 40, y: 45, echo: 55, space: 55,
  air: 'none', airLevel: 40, drift: 20, rings: [], pebbles: [],
};

/** Anything from storage or a link becomes a playable piece; nonsense becomes defaults. */
export function cleanPiece(raw) {
  const r = raw && typeof raw === 'object' ? raw : {}, L = LIMITS.level;
  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);
  const chords = (Array.isArray(r.chords) ? r.chords : []).slice(0, LIMITS.chords).map((d) => whole(d, [0, 6], 0));
  let id = 0;
  return {
    tempo: whole(r.tempo, LIMITS.tempo, DEFAULTS.tempo), mood: oneOf(r.mood, ids(MOODS), DEFAULTS.mood),
    root: whole(r.root, LIMITS.root, DEFAULTS.root), chords: chords.length ? chords : [0], hold: oneOf(r.hold, HOLDS, DEFAULTS.hold),
    x: whole(r.x, L, DEFAULTS.x), y: whole(r.y, L, DEFAULTS.y), echo: whole(r.echo, L, DEFAULTS.echo), space: whole(r.space, L, DEFAULTS.space),
    air: oneOf(r.air, ids(AIRS), 'none'), airLevel: whole(r.airLevel, L, DEFAULTS.airLevel), drift: whole(r.drift, L, DEFAULTS.drift),
    rings: list(r.rings).slice(0, LIMITS.rings).map((q) => {
      const sound = oneOf(q.sound, ids(SOUNDS), 'stab'), steps = whole(q.steps, LIMITS.steps, 8), used = new Set();
      return {
        id: ++id, sound, play: oneOf(q.play, PLAYS, soundOf(sound).play), steps, pace: oneOf(q.pace, PACES, 2),
        level: whole(q.level, L, 80), echo: whole(q.echo, L, soundOf(sound).echo), mute: Boolean(q.mute),
        notes: list(q.notes).map((n) => ({ s: whole(n.s, [0, steps - 1], 0), p: whole(n.p, LIMITS.pitch, 3) }))
          .filter((n) => !used.has(n.s) && used.add(n.s)).sort((m, n) => m.s - n.s),
      };
    }),
    pebbles: list(r.pebbles).slice(0, LIMITS.pebbles).map((q) => {
      const sound = oneOf(q.sound, ids(SOUNDS), 'glass'), gap = oneOf(q.gap, GAPS, 4);
      return {
        id: ++id, sound, a: whole(q.a, [0, 999], 0), d: whole(q.d, [40, 960], 380), gap, o: whole(q.o, [0, gap - 1], 0),
        level: whole(q.level, L, 70), echo: whole(q.echo, L, soundOf(sound).echo), mute: Boolean(q.mute),
      };
    }),
  };
}

/** Same music, ignoring the ids used while editing. */
export const samePiece = (a, b) => JSON.stringify(cleanPiece(a)) === JSON.stringify(cleanPiece(b));

/** Set one of the piece's own values, kept in range. */
export const setValue = (piece, key, value) => ({ ...piece, [key]: cleanPiece({ ...piece, [key]: value })[key] });

const patch = (piece, id, fn) => ({
  ...piece, rings: piece.rings.map((r) => (r.id === id ? fn(r) : r)), pebbles: piece.pebbles.map((r) => (r.id === id ? fn(r) : r)),
});
export const layerOf = (piece, id) => piece.rings.find((r) => r.id === id) ?? piece.pebbles.find((r) => r.id === id) ?? null;

/** How many ticks a ring takes to come round. */
export const loopTicks = (ring) => ring.steps * ring.pace;

/** Rings from the middle outwards: the slowest is always the biggest. */
export const inOrder = (rings) => [...rings].sort((a, b) => loopTicks(a) - loopTicks(b) || a.id - b.id);

const sortNotes = (notes) => [...notes].sort((a, b) => a.s - b.s);
export const addNote = (piece, id, s, p) => patch(piece, id, (r) => ({
  ...r, notes: sortNotes([...r.notes.filter((n) => n.s !== s), { s, p: whole(p, LIMITS.pitch, 3) }]),
}));
export const removeNote = (piece, id, s) => patch(piece, id, (r) => ({ ...r, notes: r.notes.filter((n) => n.s !== s) }));

/** Move a note to another step and place. A step that is taken keeps its own note. */
export function moveNote(piece, id, from, to, p) {
  const ring = layerOf(piece, id), note = ring?.notes?.find((n) => n.s === from);
  if (!note) return piece;
  const s = to !== from && ring.notes.some((n) => n.s === to) ? from : to;
  return patch(piece, id, (r) => ({ ...r, notes: sortNotes([...r.notes.filter((n) => n !== note), { s, p: whole(p, LIMITS.pitch, note.p) }]) }));
}

/** A new ring's length differs from the others', so it drifts against them straight away. */
export function addRing(piece, sound) {
  if (piece.rings.length >= LIMITS.rings) return piece;
  const s = soundOf(sound), taken = new Set(piece.rings.map(loopTicks));
  const wish = s.id === 'kick' ? [[4, 4]] : s.drum ? [[8, 2], [6, 2]]
    : s.kin === 'pad' ? [[4, 8], [5, 8], [6, 8], [3, 8]] : s.bass ? [[8, 2], [8, 4], [6, 4]] : [[5, 4], [7, 2], [12, 2], [9, 2], [11, 2]];
  const [steps, pace] = wish.find(([n, k]) => !taken.has(n * k)) ?? wish[0];
  const notes = s.id === 'kick' ? [0, 1, 2, 3].map((q) => ({ s: q, p: 3 })) : [{ s: 0, p: s.bass ? 0 : 3 }];
  const ring = { id: nextId(piece), sound: s.id, play: s.play, steps, pace, level: 80, echo: s.echo, mute: false, notes };
  // Drums are all but silent at the ambient end, and a new sound must be heard.
  return { ...piece, x: s.drum ? Math.max(piece.x, 55) : piece.x, rings: [...piece.rings, ring] };
}

export function addPebble(piece, sound = 'glass') {
  if (piece.pebbles.length >= LIMITS.pebbles) return piece;
  const n = piece.pebbles.length, gap = [4, 6, 3][n];
  return { ...piece, pebbles: [...piece.pebbles, { id: nextId(piece), sound, a: 120 + 210 * n, d: [382, 291, 447][n], gap, o: 0, level: 70, echo: soundOf(sound).echo, mute: false }] };
}
export const removeLayer = (piece, id) => ({ ...piece, rings: piece.rings.filter((r) => r.id !== id), pebbles: piece.pebbles.filter((r) => r.id !== id) });

/** Change a ring or pebble. Shortening a loop drops the notes past its end; a new sound brings its own way of playing. */
export function setLayer(piece, id, change) {
  return patch(piece, id, (r) => {
    const next = { ...r, ...change };
    if (change.sound && change.sound !== r.sound && r.notes) next.play = soundOf(change.sound).play;
    if (r.notes) { next.steps = whole(next.steps, LIMITS.steps, r.steps); next.notes = r.notes.filter((n) => n.s < next.steps); }
    next.level = whole(next.level, LIMITS.level, r.level); next.echo = whole(next.echo, LIMITS.level, r.echo);
    return next;
  });
}
