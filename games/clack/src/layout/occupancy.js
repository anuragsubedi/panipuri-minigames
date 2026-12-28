/** Spatial hash of standing dominoes: finds overlaps between lines. Pure. */
import { DOMINO } from '../config.js';

const CELL = 2;
const key = (i, j) => i * 73856093 ^ j * 19349663;

/** Separating-axis test for two standing dominoes seen from above, with a little breathing room. */
export function footprintsOverlap(a, b, gap = 0.05) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const reach = (a.s + b.s) * 0.27 + gap;
  if (dx * dx + dz * dz > reach * reach * 1.3) return false;
  for (const [p, q] of [[a, b], [b, a]]) {
    const c = Math.cos(p.yaw), s = Math.sin(p.yaw);
    const cr = Math.abs(Math.cos(q.yaw - p.yaw)), sr = Math.abs(Math.sin(q.yaw - p.yaw));
    const alongX = Math.abs(dx * c - dz * s), alongZ = Math.abs(dx * s + dz * c);
    const { w, t } = DOMINO;
    if (alongX > (p.s * w + q.s * (w * cr + t * sr)) / 2 + gap) return false;
    if (alongZ > (p.s * t + q.s * (w * sr + t * cr)) / 2 + gap) return false;
  }
  return true;
}

export function createOccupancy() {
  const cells = new Map();
  let largest = 1;
  return {
    add(d) {
      largest = Math.max(largest, d.s);
      const k = key(Math.floor(d.x / CELL), Math.floor(d.z / CELL));
      const list = cells.get(k);
      if (list) list.push(d); else cells.set(k, [d]);
    },
    /** Calls visit(domino) for everything whose centre is within r of (x, z). */
    near(x, z, r, visit) {
      const reach = r + largest * 0.3;
      for (let i = Math.floor((x - reach) / CELL); i <= Math.floor((x + reach) / CELL); i++) {
        for (let j = Math.floor((z - reach) / CELL); j <= Math.floor((z + reach) / CELL); j++) {
          const list = cells.get(key(i, j));
          if (list) for (const d of list) if (Math.hypot(d.x - x, d.z - z) <= reach) visit(d);
        }
      }
    },
    /** @returns {object | null} the first domino that `d` would collide with */
    hit(d) {
      let found = null;
      this.near(d.x, d.z, d.s * 0.6, (o) => {
        if (found || d.y + d.s * 1.02 <= o.y || o.y + o.s * 1.02 <= d.y) return;
        if (footprintsOverlap(d, o)) found = o;
      });
      return found;
    },
  };
}
