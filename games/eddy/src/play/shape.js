/** What the pad's two directions, the hour and the sliders mean for the sound. Pure. */

const mix = (a, b, t) => a + (b - a) * t;
const ramp = (lo, hi, v) => { const t = Math.min(1, Math.max(0, (v - lo) / (hi - lo))); return t * t * (3 - 2 * t); };

/** Keyframes over 24 hours: how bright the sound is, and the light that tints the water. */
const DAY = [
  { h: 0, bright: -0.5, light: 0.05, warm: 0.15 }, { h: 5, bright: -0.35, light: 0.15, warm: 0.35 }, { h: 7, bright: 0.1, light: 0.55, warm: 0.8 },
  { h: 12, bright: 0.35, light: 1, warm: 0.35 }, { h: 17, bright: 0.15, light: 0.75, warm: 0.6 }, { h: 19.5, bright: -0.1, light: 0.4, warm: 1 },
  { h: 22, bright: -0.4, light: 0.12, warm: 0.4 }, { h: 24, bright: -0.5, light: 0.05, warm: 0.15 },
];
/** @param {number} hour 0–24, with fractions @returns {{bright, light, warm}} */
export function daylight(hour) {
  const h = ((hour % 24) + 24) % 24, i = DAY.findIndex((k) => k.h > h), a = DAY[i - 1], b = DAY[i], t = (h - a.h) / (b.h - a.h);
  return { bright: mix(a.bright, b.bright, t), light: mix(a.light, b.light, t), warm: mix(a.warm, b.warm, t) };
}

/**
 * @param {{x, y, echo, space}} piece x: ambient 0 to rhythmic 100, y: calm 0 to bright 100
 * @returns engine settings: seconds, Hz and gains
 */
export function shapeOf({ x, y, echo, space }, hour = 12) {
  const r = x / 100, day = daylight(hour).bright;
  return {
    attack: 0.45 * (1 - ramp(0, 0.6, r)) ** 2 + 0.004,
    drums: 0.12 + 0.88 * ramp(0.1, 0.6, r),
    duck: 0.55 * ramp(0.35, 0.9, r),
    // Five octaves of filter, with up to half an octave from the time of day.
    cutoff: Math.min(14000, 380 * 2 ** ((y / 100) * 5 + day * 0.9)),
    // Soft sounds have few highs to let through, so the bright end also lifts them (dB).
    shine: mix(-5, 11, y / 100) + day * 2,
    echo: (echo / 100) ** 1.3 * 0.8, feedback: 0.25 + 0.52 * (echo / 100),
    room: (space / 100) ** 1.4 * mix(0.62, 0.34, r),
  };
}

/** Two slow swells, out of step, that open and close the filter over minutes. Drift sets how far. */
export const tide = (drift, tick) => 2 ** ((drift / 100) * (0.65 * Math.sin(tick / 97) + 0.35 * Math.sin(tick / 41)));
