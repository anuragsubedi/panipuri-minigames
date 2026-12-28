import { DEFAULT_COUNT, MAX_COUNT } from '../config.js';

const EXACT_STEPS = 16;
const COARSE_STEPS = 25;

// Give each small count its own stop, then spread the remaining travel by ratio.
export const circleStops = [
  ...Array.from({ length: EXACT_STEPS }, (_, i) => i + 1),
  ...Array.from({ length: COARSE_STEPS }, (_, i) =>
    Math.round(EXACT_STEPS * (MAX_COUNT / EXACT_STEPS) ** ((i + 1) / COARSE_STEPS)),
  ),
];

/** Round a count to the nearest integer and keep it in the Fourier sample range. */
export function circleCount(value, fallback = DEFAULT_COUNT) {
  return Number.isNaN(value) ? fallback : Math.min(MAX_COUNT, Math.max(1, Math.round(value)));
}

/** Find the slider stop nearest to an exact count without changing that count. */
export function circleStop(count) {
  return circleStops.reduce(
    (best, stop, i) => (Math.abs(stop - count) < Math.abs(circleStops[best] - count) ? i : best),
    0,
  );
}
