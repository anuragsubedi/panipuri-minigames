/** How close the circles are to the real notes. Pure. */
import { pitchAt } from './series.js';

/**
 * For every note, the part of its length that is in tune. The very ends are left out, because the curve
 * always needs a moment to get from one note to the next.
 * @returns {number[]} 0 to 1 each
 */
export function inTune(series, count, notes, seconds, within) {
  const looks = 9;
  return notes.map((n) => {
    let good = 0;
    for (let i = 0; i < looks; i++) if (Math.abs(pitchAt(series, count, (n.at + n.length * (0.2 + (0.6 * i) / (looks - 1))) / seconds) - n.midi) < within) good++;
    return good / looks;
  });
}
/** A note counts as right when it is in tune for most of its middle, as an ear would judge it. */
export const isRight = (share) => share >= 0.75;
export const countRight = (shares) => shares.filter(isRight).length;
