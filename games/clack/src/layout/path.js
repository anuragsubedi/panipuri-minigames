/** Turns a finger stroke into evenly spaced standing spots. A point is [x, z] or [x, z, height]. Pure. */
import { PATH } from '../config.js';
import { headingOf, round2 } from './math.js';

/**
 * Drops points that barely change the line (Ramer–Douglas–Peucker).
 * @param {[number, number][]} pts
 * @param {number} tolerance
 */
export function simplify(pts, tolerance = 0.06) {
  const tidy = ([x, z, h]) => (h ? [round2(x), round2(z), round2(h)] : [round2(x), round2(z)]);
  if (pts.length < 3) return pts.map(tidy);
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, az] = pts[a], dx = pts[b][0] - ax, dz = pts[b][1] - az;
    const len = Math.hypot(dx, dz);
    let worst = 0, at = -1;
    for (let i = a + 1; i < b; i++) {
      const px = pts[i][0] - ax, pz = pts[i][1] - az;
      const t = len ? Math.max(0, Math.min(1, (px * dx + pz * dz) / (len * len))) : 0;
      const rise = (pts[i][2] ?? 0) - (pts[a][2] ?? 0) - ((pts[b][2] ?? 0) - (pts[a][2] ?? 0)) * t;
      const d = Math.hypot(px - dx * t, pz - dz * t, rise);
      if (d > worst) { worst = d; at = i; }
    }
    if (worst > tolerance) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep[i]).map(tidy);
}

const heightAt = (a, b, t) => (a[2] ?? 0) + ((b[2] ?? 0) - (a[2] ?? 0)) * t;

/** Centripetal Catmull–Rom through the points: smooth, and never loops at sharp turns. */
export function smooth(pts, step = 0.12) {
  if (pts.length < 3) return pts;
  const out = [];
  const at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    let p0 = at(i - 1);
    const p1 = at(i), p2 = at(i + 1);
    let p3 = at(i + 2);
    if (i === 0) p0 = [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]];
    if (i === pts.length - 2) p3 = [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
    const knot = (a, b) => Math.max(1e-4, Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])));
    const t0 = 0, t1 = knot(p0, p1), t2 = t1 + knot(p1, p2), t3 = t2 + knot(p2, p3);
    const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = t1 + ((t2 - t1) * k) / n;
      const mix = (a, b, ta, tb) => [0, 1].map((d) => ((tb - t) * a[d] + (t - ta) * b[d]) / (tb - ta));
      const a1 = mix(p0, p1, t0, t1), a2 = mix(p1, p2, t1, t2), a3 = mix(p2, p3, t2, t3);
      out.push([...mix(mix(a1, a2, t0, t2), mix(a2, a3, t1, t3), t1, t2), heightAt(p1, p2, k / n)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/**
 * Rounds corners and finger wobble with a sliding average, wide enough that each domino can
 * reach the next one round the bend. The ends stay where they were drawn.
 */
export function roundCorners(line, radius, step = 0.12) {
  const total = [0];
  for (let i = 1; i < line.length; i++) total.push(total[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const n = Math.max(1, Math.round(total[total.length - 1] / step));
  const even = [];
  for (let i = 0, k = 1; i <= n; i++) {
    const at = (total[total.length - 1] * i) / n;
    while (k < line.length - 1 && total[k] < at) k++;
    const span = total[k] - total[k - 1], t = span ? (at - total[k - 1]) / span : 0;
    even.push([line[k - 1][0] + (line[k][0] - line[k - 1][0]) * t, line[k - 1][1] + (line[k][1] - line[k - 1][1]) * t, heightAt(line[k - 1], line[k], t)]);
  }
  const reach = Math.round(radius / step);
  let out = even;
  for (let pass = 0; pass < 2; pass++) {
    const sum = [[0, 0, 0]];
    for (const [x, z, h] of out) { const [a, b, c] = sum[sum.length - 1]; sum.push([a + x, b + z, c + h]); }
    out = out.map((_, i) => {
      const r = Math.min(reach, i, n - i), m = 2 * r + 1;
      return [(sum[i + r + 1][0] - sum[i - r][0]) / m, (sum[i + r + 1][1] - sum[i - r][1]) / m, (sum[i + r + 1][2] - sum[i - r][2]) / m];
    });
  }
  return out;
}

/**
 * Walks the smoothed line and places dominoes. Bigger dominoes sit further apart.
 * `exact` points are already smooth, so they are followed as they are.
 * @returns {{x: number, z: number, yaw: number, s: number, h: number}[]} h: height wanted above the surface
 */
export function spotsAlong(pts, { size = 1, spacing = PATH.spacing.default, grow = false, exact = false, limit = Infinity } = {}) {
  if (pts.length < 2) return [];
  const line = exact ? pts : roundCorners(smooth(pts), PATH.corner * size);
  if (line.length < 2) return [];
  // Stretch the gaps a hair so the last domino stands exactly where the line ends, ready to hit what's next.
  let total = 0;
  for (let i = 1; i < line.length; i++) total += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
  const step = spacing * size;
  const gap = grow || total < step ? spacing : (total - 1e-6) / Math.max(1, Math.round(total / step)) / size;
  const spots = [];
  let s = size, need = 0;
  for (let i = 1; i < line.length; i++) {
    const [ax, az] = line[i - 1], [bx, bz] = line[i];
    const len = Math.hypot(bx - ax, bz - az);
    let along = 0;
    while (along + need <= len) {
      along += need;
      const t = len ? along / len : 0;
      spots.push({ x: ax + (bx - ax) * t, z: az + (bz - az) * t, yaw: 0, s, h: heightAt(line[i - 1], line[i], t) });
      if (spots.length >= limit) { i = line.length; break; }
      const next = grow ? Math.min(PATH.maxScale, s * PATH.growRate) : s;
      need = gap * (s + next) / 2;
      s = next;
    }
    need -= len - along;
  }
  // Face each domino along the chord between its neighbours, so it hits the next one squarely.
  for (let i = 0; i < spots.length; i++) {
    const a = spots[Math.max(0, i - 1)], b = spots[Math.min(spots.length - 1, i + 1)];
    spots[i].yaw = spots.length > 1 ? headingOf(b.x - a.x, b.z - a.z) : headingOf(line[1][0] - line[0][0], line[1][1] - line[0][1]);
  }
  return spots;
}

/**
 * Takes out loops too small to climb over. A line needs a run-up to bridge itself, so a tight curl in
 * a scribble would always stop the chain; the line goes straight on where it crossed instead.
 * @param {number[][]} pts
 * @param {number} least shortest loop kept, measured along the line
 */
export function untangle(pts, least = PATH.loop) {
  let line = pts;
  for (let again = true; again;) {
    again = false;
    for (let i = 0; i < line.length - 3 && !again; i++) {
      let run = 0;
      for (let j = i + 2; j < line.length - 1; j++) {
        run += Math.hypot(line[j][0] - line[j - 1][0], line[j][1] - line[j - 1][1]);
        if (run > least) break;
        const at = crossing(line[i], line[i + 1], line[j], line[j + 1]);
        if (at) { line = [...line.slice(0, i + 1), at, ...line.slice(j + 1)]; again = true; break; }
      }
    }
  }
  return line;
}

/** Where segments ab and cd cross, or null. */
function crossing(a, b, c, d) {
  const rx = b[0] - a[0], rz = b[1] - a[1], sx = d[0] - c[0], sz = d[1] - c[1], k = rx * sz - rz * sx;
  if (Math.abs(k) < 1e-9) return null;
  const t = ((c[0] - a[0]) * sz - (c[1] - a[1]) * sx) / k, u = ((c[0] - a[0]) * rz - (c[1] - a[1]) * rx) / k;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [a[0] + rx * t, a[1] + rz * t] : null;
}

/** A finger's wobbles and tight curls, made into a line that can fall. Used on strokes, never on saved lines. */
export const steady = (pts) => {
  const line = untangle(pts);
  return line.length < 3 ? line : roundCorners(line, PATH.steady);
};
