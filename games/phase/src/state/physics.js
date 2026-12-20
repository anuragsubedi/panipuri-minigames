import { hz, lengthSec } from '../config.js';
const { sin, cos, PI } = Math,
  tau = 2 * PI,
  steps = hz * lengthSec;
/** Toggle a voice between its base cycle count and twice that count. */
export function toggleRhythm(base, current) {
  return current === base ? base * 2 : base;
}
/** Integrate a pair of release angles in degrees. Return the states and bottom crossings. */
export function integrate(deg1, deg2, primary = true) {
  const hits = [];
  const h = 1 / hz,
    G = 9.81;
  const initial = [((deg1 - 180) * PI) / 180, ((deg2 - 180) * PI) / 180, 0, 0];
  const states = [initial],
    k = new Float64Array(4),
    l = k.slice(),
    m = k.slice(),
    p = k.slice();
  function slope(a, b, u, v, out) {
    const c = cos(a - b),
      s = sin(a - b),
      f = -2 * G * sin(a) - s * v * v,
      g = -G * sin(b) + s * u * u;
    out[0] = u;
    out[1] = v;
    out[2] = (f - c * g) / (2 - c * c);
    out[3] = (2 * g - c * f) / (2 - c * c);
  }

  for (let n = 1; n <= steps; n++) {
    const state = states[n - 1],
      [a, b, u, v] = state;
    slope(a, b, u, v, k);
    slope(a + (h * k[0]) / 2, b + (h * k[1]) / 2, u + (h * k[2]) / 2, v + (h * k[3]) / 2, l);
    slope(a + (h * l[0]) / 2, b + (h * l[1]) / 2, u + (h * l[2]) / 2, v + (h * l[3]) / 2, m);
    slope(a + h * m[0], b + h * m[1], u + h * m[2], v + h * m[3], p);
    const y = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) y[i] = state[i] + (h * (k[i] + 2 * l[i] + 2 * m[i] + p[i])) / 6;
    if (primary)
      for (let j = 0; j < 2; j++) {
        const a = state[j],
          b = y[j];
        if (Math.floor(a / tau) !== Math.floor(b / tau) && Math.abs(y[2 + j]) > 0.08)
          hits.push({ t: (n - 1 + (Math.round(b / tau) * tau - a) / (b - a)) / hz, j });
      }
    states.push(y);
  }
  hits.sort((a, b) => a.t - b.t);
  return { states, hits };
}
