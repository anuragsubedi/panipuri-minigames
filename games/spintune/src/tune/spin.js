/** Everything the picture and the sound need to know about a tune, worked out once. Pure. */
import { IN_TUNE, MAX_CIRCLES } from '../config.js';
import { seriesOf } from '../wave/series.js';
import { countRight, inTune } from '../wave/tuning.js';

/** @param {{id: string, notes: object[], seconds: number}} tune times in seconds */
export function spin(tune) {
  const series = seriesOf(tune.notes, tune.seconds, MAX_CIRCLES), seen = new Map(), pitches = tune.notes.map((n) => n.midi);
  const tuned = (count) => { if (!seen.has(count)) seen.set(count, inTune(series, count, tune.notes, tune.seconds, IN_TUNE)); return seen.get(count); };
  return { tune, series, tuned, right: (count) => countRight(tuned(count)), low: Math.min(...pitches), high: Math.max(...pitches) };
}
