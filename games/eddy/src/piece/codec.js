/**
 * A piece as a short text for links. Pure. The first character is the format's version, the rest is
 * base64url: about 80 characters for a full piece. Old versions must stay readable, so add a new one
 * instead of changing this.
 */
import { AIRS, GAPS, HOLDS, PACES, PLAYS, SOUNDS } from '../config.js';
import { MOODS } from '../music/scales.js';
import { cleanPiece } from './piece.js';

const at = (list, id) => list.findIndex((x) => (x.id ?? x) === id);
const sum = (bytes) => bytes.reduce((h, b) => (h * 31 + b) & 255, 7);

/** @returns {string} */
export function encodePiece(raw) {
  const p = cleanPiece(raw), b = [p.tempo, at(MOODS, p.mood) << 4 | p.root, p.chords.length << 4 | at(HOLDS, p.hold), ...p.chords,
    p.x, p.y, p.echo, p.space, at(AIRS, p.air), p.airLevel, p.drift, p.rings.length << 4 | p.pebbles.length];
  for (const r of p.rings) {
    b.push(at(SOUNDS, r.sound), (r.steps - 1) << 4 | at(PACES, r.pace) << 2 | at(PLAYS, r.play), (r.mute ? 128 : 0) | r.level, r.echo, r.notes.length);
    for (const n of r.notes) b.push(n.s << 3 | n.p);
  }
  for (const q of p.pebbles) b.push(at(SOUNDS, q.sound), at(GAPS, q.gap) << 4 | q.o, q.a >> 8, q.a & 255, q.d >> 8, q.d & 255, (q.mute ? 128 : 0) | q.level, q.echo);
  b.push(sum(b));
  return '1' + btoa(String.fromCharCode(...b)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

/** @returns {object | null} the piece, or null if the text is damaged or from a newer version */
export function decodePiece(text) {
  if (typeof text !== 'string' || text[0] !== '1' || text.length > 400) return null;
  let b;
  try { b = Array.from(atob(text.slice(1).replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0)); } catch { return null; }
  if (b.length < 13 || b.pop() !== sum(b)) return null;
  let i = 0;
  const next = () => { if (i >= b.length) throw new RangeError('short'); return b[i++]; };
  try {
    const p = { tempo: next() }, key = next(), walk = next();
    p.mood = MOODS[key >> 4]?.id; p.root = key & 15; p.hold = HOLDS[walk & 15];
    p.chords = Array.from({ length: walk >> 4 }, next);
    p.x = next(); p.y = next(); p.echo = next(); p.space = next(); p.air = AIRS[next()]?.id; p.airLevel = next(); p.drift = next();
    const count = next();
    p.rings = Array.from({ length: count >> 4 }, () => {
      const sound = SOUNDS[next()]?.id, shape = next(), level = next(), echo = next(), n = next();
      return { sound, steps: (shape >> 4) + 1, pace: PACES[shape >> 2 & 3], play: PLAYS[shape & 3], level: level & 127, mute: level > 127, echo,
        notes: Array.from({ length: n }, () => { const v = next(); return { s: v >> 3, p: v & 7 }; }) };
    });
    p.pebbles = Array.from({ length: count & 15 }, () => {
      const sound = SOUNDS[next()]?.id, time = next(), a = next() << 8 | next(), d = next() << 8 | next(), level = next();
      return { sound, gap: GAPS[time >> 4], o: time & 15, a, d, level: level & 127, mute: level > 127, echo: next() };
    });
    return i === b.length ? cleanPiece(p) : null;
  } catch { return null; }
}
