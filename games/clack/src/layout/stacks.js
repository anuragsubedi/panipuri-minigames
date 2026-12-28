/**
 * Things built upwards: walls, pyramids and blocks, and the tree that turns one push into many.
 * Each returns dominoes around (0, 0), facing +z. Pure.
 */
import { DOMINO } from '../config.js';

/** Height of a storey: dominoes standing side by side with others laid across their tops. */
const STOREY = DOMINO.h + DOMINO.t;
/** Along the travel direction, and from lane to lane. */
const STEP = 0.52, LANE = 0.56;
const SIDE = Math.PI / 2;

/**
 * One storey of dominoes standing in lanes, like short lines side by side, roofed with pairs.
 * Because each storey is itself a set of domino lines, a push at the front always runs right through.
 */
function lanes(l, across, along, put) {
  const y = l * STOREY;
  for (let i = 0; i < across; i++) for (let k = 0; k < along; k++) {
    const x = (i - (across - 1) / 2) * LANE, z = (k - (along - 1) / 2) * STEP;
    put({ x, y, z, yaw: 0, flat: false, l, u: along > 1 ? k / (along - 1) : 0 });
    if (k % 2 === 0 && k + 1 < along) put({ x, y: y + DOMINO.h, z: z + STEP / 2, yaw: 0, flat: true, l, u: k / along });
  }
}

/** A triangle that fans one push out to every lane. */
function lead(across, along, put) {
  const front = -((along - 1) / 2) * STEP;
  for (let r = 1; r < across; r++) for (let j = 0; j < across - r; j++) put({ x: (j - (across - r - 1) / 2) * LANE, y: 0, z: front - r * STEP, yaw: 0, flat: false, l: 0, u: 0, lead: true });
}

export const STACKS = {
  wall: {
    name: 'Wall', levels: 6,
    // The bottom storey is a line that runs along the wall; above it the broad faces look sideways.
    build(n, put) {
      const bays = n + 4, long = STEP * 2;
      lanes(0, 1, bays * 2, put);
      for (let l = 1; l < n; l++) {
        const odd = l % 2, y = l * STOREY, count = bays - odd;
        for (let k = 0; k < count + 1 - (odd ? 0 : 1); k++) put({ x: 0, y, z: (k - (count - (odd ? 0 : 1)) / 2) * long, yaw: SIDE, flat: false, l, u: k / count });
        for (let k = 0; k < bays; k++) put({ x: 0, y: y + DOMINO.h, z: (k - (bays - 1) / 2) * long, yaw: 0, flat: true, l, u: k / bays });
      }
    },
  },
  pyramid: {
    name: 'Pyramid', levels: 5,
    build(n, put) { lead(n * 2, n * 4, put); for (let l = 0; l < n; l++) lanes(l, (n - l) * 2, (n - l) * 4, put); },
  },
  block: {
    name: 'Block', levels: 4,
    build(n, put) { lead(n + 1, n * 2 + 2, put); for (let l = 0; l < n; l++) lanes(l, n + 1, n * 2 + 2, put); },
  },
};

/** @returns {{x, y, z, yaw, flat, u, l}[]} u runs 0–1 across a storey, l is the storey */
export function stackOf(kind, levels) {
  const out = [];
  STACKS[kind].build(levels, (d) => out.push(d));
  return out;
}

const ease = (t) => t * t * (3 - 2 * t);

/**
 * One line that splits in two, again and again.
 * @param {number} levels  how many times it splits
 * @param {number} spread  gap between neighbouring twigs at the far end
 * @returns {{x, z, yaw, u}[]} u runs 0–1 from root to twigs
 */
export function treeOf(levels, spread = 1.5, gap = 0.5) {
  const out = [], ends = 2 ** levels, width = (ends - 1) * spread;
  const reach = Array.from({ length: levels }, (_, j) => Math.max(3, (width / 2 ** (j + 1)) * 1.15));
  const total = 3 + reach.reduce((a, b) => a + b, 0) + 2;
  const run = (z0, length, at) => {
    const n = Math.max(1, Math.round(length / gap));
    for (let i = 0; i < n; i++) {
      const z = z0 + i * gap, x = at(i / n), ahead = at(Math.min(1, (i + 1) / n)), back = at(Math.max(0, (i - 1) / n));
      out.push({ x, z, yaw: Math.atan2(ahead - back, 2 * gap), u: z / total });
    }
    return z0 + n * gap;
  };
  const grow = (x, z, j) => {
    if (j === levels) { run(z, 2, () => x); return; }
    // Both children stand shoulder to shoulder behind the parent, then lean apart.
    for (const s of [-1, 1]) { const to = x + s * (ends * spread) / 2 ** (j + 2); const end = run(z, reach[j], (t) => x + s * 0.27 + (to - x - s * 0.27) * ease(t)); grow(to, end, j + 1); }
  };
  grow(0, run(0, 3, () => 0), 0);
  return out.map((d) => ({ ...d, z: d.z - total / 2 }));
}
