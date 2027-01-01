/** Turns a piece into notes in time. Pure: the same piece and ticks always give the same notes. */
import { TICKS_PER_BAR, soundOf } from '../config.js';
import { bassNote, tuneNote, voicing } from '../music/scales.js';
import { bounceFrom, bounceTick, bounceTurn, placeFor } from './pebble.js';

/** A repeatable random number 0–1 from three whole ones. */
export function chance(a, b, c) {
  let h = Math.imul(a + 101, 0x9e3779b1) ^ Math.imul(b + 7, 0x85ebca6b) ^ Math.imul(c + 53, 0xc2b2ae35);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

/** Which chord of the walk is sounding at a tick. */
export function chordAt(piece, tick) {
  const i = Math.floor(tick / (piece.hold * TICKS_PER_BAR)) % piece.chords.length;
  return (i + piece.chords.length) % piece.chords.length;
}

/** The MIDI notes a sound makes for a place on the current chord. */
export function pitches(piece, layer, place, tick, play = layer.play ?? 'note') {
  const s = soundOf(layer.sound), degree = piece.chords[chordAt(piece, tick)];
  if (s.drum) return [s.base + place];
  if (s.bass) return [bassNote(piece.mood, piece.root, degree, s.base, place)];
  if (play === 'note') return [tuneNote(piece.mood, piece.root, degree, s.base, place)];
  return voicing(piece.mood, piece.root, degree, s.base, place);
}

/**
 * What Drift does to a note this time round: leaves it out, nudges it, softens it or throws it into the
 * echo. Nothing the player made is changed, and the heartbeat always stays.
 */
export function wander(drift, layer, round, note) {
  const d = drift / 100, r = chance(layer.id, round, note.s), feel = 1 - 0.3 * d * chance(layer.id + 40, round, note.s);
  if (layer.sound === 'kick') return { p: note.p, vel: feel, throwIt: false };
  if (round > 0 && r < d * 0.2 && layer.notes.length > 1) return null;
  const nudge = round > 0 && r > 1 - d * 0.35 ? (r > 1 - d * 0.17 ? 1 : -1) : 0;
  return { p: Math.min(7, Math.max(0, note.p + nudge)), vel: feel, throwIt: chance(layer.id + 80, round, note.s) < d * 0.18 };
}

/**
 * @param {number} from first tick, inclusive @param {number} to last tick, exclusive
 * @returns {{tick, id, sound, midi: number[], vel, throwIt, s?, place, turn?}[]} in time order
 */
export function notesBetween(piece, from, to) {
  const out = [];
  for (const ring of piece.rings) {
    if (ring.mute) continue;
    const loop = ring.steps * ring.pace;
    for (let round = Math.floor(from / loop); round * loop < to; round++) {
      for (const note of ring.notes) {
        const tick = round * loop + note.s * ring.pace;
        if (tick < from || tick >= to) continue;
        const w = wander(piece.drift, ring, round, note);
        if (!w) continue;
        const midi = pitches(piece, ring, w.p, tick), base = { id: ring.id, sound: ring.sound, throwIt: w.throwIt, s: note.s, place: w.p };
        if (ring.play === 'run' && midi.length > 1) midi.forEach((m, i) => out.push({ ...base, tick: tick + i, midi: [m], vel: w.vel * (1 - i * 0.12), late: i > 0 }));
        else out.push({ ...base, tick, midi, vel: w.vel });
      }
    }
  }
  for (const pebble of piece.pebbles) {
    if (pebble.mute) continue;
    for (let k = bounceFrom(pebble, from); bounceTick(pebble, k) < to; k++) {
      const tick = bounceTick(pebble, k), turn = bounceTurn(pebble, k), place = placeFor(turn);
      out.push({ tick, id: pebble.id, sound: pebble.sound, midi: pitches(piece, pebble, place, tick), vel: 0.75 + 0.25 * chance(pebble.id, k, 3), throwIt: false, place, turn });
    }
  }
  return out.sort((a, b) => a.tick - b.tick);
}
