/** Heights: lines climb onto furniture, step down off it and bridge over each other. Pure. */
import { BRIDGE, DOMINO } from '../config.js';
import { groundAt } from '../room.js';
import { createOccupancy, footprintsOverlap } from './occupancy.js';

/**
 * Sets y on every spot: on top of whatever is below, with stairs up and down wherever that changes.
 * @param {{x, z, yaw, s, y}[]} spots  mutated: y, and `floor` (the surface height below)
 * @param {{near: Function}} occ       what is already built
 * @param {{bridge: boolean, spacing: number, climb: number}} o  climb: start this high and come down along the line;
 *   join: 1 if the start meets another line, 2 if the end does, 3 for both. Those meet instead of climbing over
 */
export function settleHeights(spots, occ, { bridge = true, spacing = 0.5, climb = 0, join = 0 } = {}) {
  const n = spots.length, k = Math.min(1, spacing / 0.5) ** 1.6; // tight lines need gentler stairs
  const need = new Float64Array(n);
  spots.forEach((d, i) => { d.floor = groundAt(d.x, d.z, d.s * 0.3); need[i] = d.floor; });
  if (climb) {
    const last = Math.max(1, n - 8);
    spots.forEach((d, i) => { need[i] = d.floor + Math.max(0, climb * (1 - i / last)); });
  }
  if (spots.some((d) => d.h > 0)) {
    // Asked-for heights can only change as fast as stairs allow. Low places win, so ends meet what they join.
    const want = spots.map((d) => d.h);
    // An end that joins something high starts from there and comes down, or climbs up to it.
    if (join & 1) for (let i = 1; i < n; i++) want[i] = Math.max(want[i], want[i - 1] - BRIDGE.down * k * spots[i].s + spots[i - 1].floor - spots[i].floor);
    if (join & 2) for (let i = n - 2; i >= 0; i--) want[i] = Math.max(want[i], want[i + 1] - BRIDGE.up * k * spots[i].s + spots[i + 1].floor - spots[i].floor);
    for (let i = 1; i < n; i++) want[i] = Math.min(want[i], want[i - 1] + BRIDGE.up * k * spots[i].s);
    for (let i = n - 2; i >= 0; i--) want[i] = Math.min(want[i], want[i + 1] + BRIDGE.down * k * spots[i].s);
    want.forEach((h, i) => { need[i] += h; });
  }
  const settle = () => {
    let y = -Infinity;
    for (let i = 0; i < n; i++) { y = Math.max(need[i], y - BRIDGE.down * k * spots[i].s); spots[i].y = y; }
    y = -Infinity;
    for (let i = n - 1; i >= 0; i--) { y = Math.max(spots[i].y, y - BRIDGE.up * k * spots[i].s); spots[i].y = y - spots[i].floor > 0.03 ? y : spots[i].floor; }
  };
  settle();
  if (!bridge || climb) return;
  const own = createOccupancy();
  spots.forEach((d, i) => { d.at = i; own.add(d); });
  for (let pass = 0; pass < 8; pass++) {
    let changed = false;
    for (let i = 0; i < n; i++) {
      const d = spots[i];
      let up = 0;
      const check = (o) => {
        const clear = o.y + BRIDGE.clearance * o.s;
        if (d.y >= clear - 1e-6 || d.y + d.s * 1.1 < o.y - BRIDGE.deck) return;
        if (footprintsOverlap(d, o, 0.24)) up = Math.max(up, clear);
      };
      const met = (join & 1 && i < 4 && spots[0]) || (join & 2 && i > n - 5 && spots[n - 1]) || null;
      occ.near(d.x, d.z, d.s, met ? (o) => { if (Math.hypot(o.x - met.x, o.z - met.z) > 1.6 * o.s) check(o); } : check);
      own.near(d.x, d.z, d.s, (o) => { if (i - o.at > 6) check(o); });
      if (up <= need[i] + 1e-6) continue;
      changed = true;
      for (let j = Math.max(0, i - BRIDGE.flat); j <= Math.min(n - 1, i + BRIDGE.flat); j++) need[j] = Math.max(need[j], up);
    }
    if (!changed) break;
    settle();
  }
  for (const d of spots) delete d.at;
}

/** A step under every raised spot. @returns {object[]} boxes by centre and half-size */
export function decksFor(spots, spacing) {
  const boxes = [];
  spots.forEach((d, i) => {
    // Half over an edge still needs something to stand on.
    const hangs = d.floor > 0 && groundAt(d.x, d.z, -0.3 * d.s) < d.floor;
    if (d.y - d.floor <= 0 && !hangs) return;
    const deck = BRIDGE.deck;
    boxes.push({ x: d.x, y: d.y - deck / 2, z: d.z, yaw: d.yaw, hx: (BRIDGE.width * d.s) / 2, hy: deck / 2, hz: spacing * d.s * 0.56, kind: 'deck', post: i % BRIDGE.pillarEvery === 0, s: d.s });
  });
  return boxes;
}

/** Posts from the decks down to whatever is below, wherever they wouldn't stand on a domino. */
export function postsFor(decks, occ) {
  const posts = [];
  for (const b of decks) {
    if (!b.post) continue;
    const base = groundAt(b.x, b.z), under = b.y - b.hy, h = under - base;
    if (h < 0.05) continue;
    let blocked = false;
    occ.near(b.x, b.z, b.s, (o) => { if (o.y < under - 0.4 && o.y >= base - 0.1 && Math.hypot(o.x - b.x, o.z - b.z) < 0.4 * b.s + 0.42 * o.s) blocked = true; });
    if (!blocked) posts.push({ x: b.x, y: base + h / 2, z: b.z, yaw: b.yaw, hx: 0.13 * b.s, hy: h / 2, hz: DOMINO.t * 0.8 * b.s, kind: 'post' });
  }
  return posts;
}
