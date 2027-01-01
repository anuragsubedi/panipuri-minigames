/** Plays a tune faster or slower, higher or lower, or only its beginning. Pure. */
import { SETTINGS, SOUND } from '../config.js';

/** Octaves to move a tune by, in semitones, so that a phone speaker can play it. */
export function octaveShift(centre, [low, high]) {
  let shift = 0;
  while (centre + shift < low) shift += 12;
  while (centre + shift > high) shift -= 12;
  return shift;
}

/** The middle of a tune: its average pitch, weighted by time. */
const middle = (notes) => notes.reduce((sum, n) => sum + n.midi * n.length, 0) / notes.reduce((sum, n) => sum + n.length, 0);

/** The notes that start in the first `part` of a tune. */
const opening = (tune, part) => tune.notes.filter((n) => n.at < tune.seconds * part - 1e-6);

/** Whether that much of the tune still has a melody in it. */
export const canCut = (tune, part) => part === 1 || (new Set(opening(tune, part).map((n) => n.midi)).size > 1 && opening(tune, part).length > 2);

/**
 * @param {{notes: {midi: number, at: number, length: number}[], seconds: number}} tune as written
 * @param {{speed: number, key: number, octave: number, part: number}} [settings]
 * @returns {object} the tune as it sounds, so the picture can name the pitches that are heard
 */
export function arrange(tune, { speed, key, octave, part } = SETTINGS) {
  const cut = canCut(tune, part) ? part : 1, seconds = tune.seconds * cut, up = octaveShift(middle(tune.notes), SOUND.comfort) + key + 12 * octave;
  const notes = opening(tune, cut).map((n) => ({ midi: n.midi + up, at: n.at / speed, length: Math.min(n.length, seconds - n.at) / speed }));
  return { ...tune, notes, seconds: seconds / speed };
}
