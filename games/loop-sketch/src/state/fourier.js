import { SAMPLES } from '../config.js';
const TAU = 2 * Math.PI;
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// Sample by distance so dense runs of edge pixels don't stall the pen.
function resample(points, n) {
  const ends = [0];
  for (let i = 0; i < points.length; i++)
    ends.push(ends[i] + distance(points[i], points[(i + 1) % points.length]));
  const length = ends.at(-1);
  if (!length) throw Error('Empty stroke');
  let j = 0;
  const samples = Array.from({ length: n }, (_, i) => {
    const t = (i * length) / n;
    while (ends[j + 1] <= t) j++;
    const a = points[j],
      b = points[(j + 1) % points.length],
      f = (t - ends[j]) / (ends[j + 1] - ends[j]);
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  });
  return { samples, length };
}

// Radix-2 complex FFT. Forward coefficients include the 1/N factor.
function transform(points, direction) {
  const n = points.length;
  if (n === 1) return points;
  const even = [],
    odd = [];
  for (let i = 0; i < n; i += 2) {
    even.push(points[i]);
    odd.push(points[i + 1]);
  }
  const a = transform(even, direction),
    b = transform(odd, direction),
    out = [];
  for (let i = 0; i < n / 2; i++) {
    const t = (direction * TAU * i) / n,
      c = Math.cos(t),
      s = Math.sin(t);
    const x = c * b[i][0] - s * b[i][1],
      y = s * b[i][0] + c * b[i][1];
    out[i] = [a[i][0] + x, a[i][1] + y];
    out[i + n / 2] = [a[i][0] - x, a[i][1] - y];
  }
  return out;
}

/** Convert a polyline to a center and signed rotating vectors. */
export function analyze(points, n = SAMPLES, closed = true) {
  if (n < 2 || n & (n - 1)) throw Error('Use a power of two');
  // An open stroke returns along itself in the periodic signal. Only draw its outward half.
  const periodic = closed ? points : [...points, ...points.slice(1, -1).reverse()];
  const { samples, length } = resample(periodic, n);
  const span = closed ? 1 : 0.5;
  const [center, ...terms] = transform(samples, -1).map(([x, y], i) => ({
    x: x / n,
    y: y / n,
    r: Math.hypot(x, y) / n,
    k: i > n / 2 ? i - n : i,
    index: i,
  }));
  terms.sort((a, b) => b.r - a.r);
  return { center, terms, length: length * span, span, n, samples };
}

/** Build only the selected reconstruction. Keep the original spectrum unchanged. */
export function approximate({ center, terms, length, span, n }, count) {
  const chosen = terms.slice(0, count);
  const bins = Array(n).fill([0, 0]);
  for (const v of [center, ...chosen]) bins[v.index] = [v.x, v.y];
  return { center, chosen, length, span, points: transform(bins, 1).slice(0, n * span) };
}

/** Evaluate the pen at a fraction of one stroke, optionally visiting its circles. */
export function tip({ center, chosen, span }, fraction, visit) {
  let { x, y } = center;
  for (const v of chosen) {
    const a = TAU * v.k * fraction * span,
      c = Math.cos(a),
      s = Math.sin(a);
    const u = x + c * v.x - s * v.y,
      w = y + s * v.x + c * v.y;
    visit?.(x, y, v.r, u, w);
    x = u;
    y = w;
  }
  return [x, y];
}

/** Each stroke receives its own local clock. A short gap lifts the pen. */
export function timeline(paths, fraction) {
  const total = paths.reduce((sum, p) => sum + p.length, 0),
    gap = total * 0.012;
  let left = fraction * (total + gap * (paths.length - 1));
  return paths.map(({ length }) => {
    const progress = fraction === 1 ? 1 : Math.min(1, Math.max(0, left / length)),
      active = fraction < 1 && left >= 0 && left < length;
    left -= length + gap;
    return { progress, active };
  });
}
