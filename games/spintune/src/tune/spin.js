/** Everything the picture and the sound need to know about a tune, worked out once. Pure. */
import { IN_TUNE, MAX_CIRCLES } from '../config.js';
import { seriesOf, without } from '../wave/series.js';
import { countRight, inTune } from '../wave/tuning.js';

/**
 * @param {{id: string, notes: object[], seconds: number}} tune times in seconds
 * @param {Set<number>} [out] circles to leave out
 */
export function spin(tune, out = new Set()) {
  const whole = seriesOf(tune.notes, tune.seconds, MAX_CIRCLES), series = out.size ? without(whole, out) : whole, seen = new Map(), pitches = tune.notes.map((n) => n.midi);
  const tuned = (count) => { if (!seen.has(count)) seen.set(count, inTune(series, count, tune.notes, tune.seconds, IN_TUNE)); return seen.get(count); };
  return { tune, series, whole, tuned, right: (count) => countRight(tuned(count)), low: Math.min(...pitches), high: Math.max(...pitches) };
}
