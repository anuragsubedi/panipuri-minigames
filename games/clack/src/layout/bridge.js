/** Lifts a line over whatever it crosses, and builds the deck underneath. Pure. */
import { BRIDGE, DOMINO } from '../config.js';
import { footprintsOverlap } from './occupancy.js';

/**
 * Sets y on every spot so the line climbs over earlier lines (and over itself).
 * @param {{x, z, yaw, s, y}[]} spots  mutated: y
 * @param {{near: Function}} occ       what is already on the table
 * @returns {boolean} true if anything was raised
 */
export function liftOverCrossings(spots, occ) {
  const goals = new Map(); // index → required height
  const own = (i, j) => Math.abs(i - j) > 6;
  for (let pass = 0; pass < 5; pass++) {
    let changed = false;
    for (let i = 0; i < spots.length; i++) {
      const d = spots[i];
      let need = 0;
      const check = (o) => {
        const clear = o.y + BRIDGE.clearance * o.s;
        if (d.y >= clear - 1e-6 || d.y + d.s * 1.1 < o.y - BRIDGE.deck) return;
        if (footprintsOverlap(d, o, 0.24)) need = Math.max(need, clear);
      };
      occ.near(d.x, d.z, d.s, check);
      for (let j = 0; j < i; j++) if (own(i, j) && Math.abs(spots[j].x - d.x) < 1.2 * d.s && Math.abs(spots[j].z - d.z) < 1.2 * d.s) check(spots[j]);
      if (need > (goals.get(i) ?? 0) + 1e-6) { goals.set(i, need); changed = true; }
    }
    if (!changed) break;
    for (let i = 0; i < spots.length; i++) {
      let y = 0;
      for (const [k, h] of goals) y = Math.max(y, h - Math.max(0, Math.abs(i - k) - BRIDGE.flat) * BRIDGE.rise * spots[i].s);
      spots[i].y = y > 0.03 ? y : 0;
    }
  }
  return goals.size > 0;
}

/**
 * Deck slabs and pillars for every raised spot.
 * @returns {{x, y, z, yaw, hx, hy, hz, kind}[]} boxes by centre and half-size
 */
export function supportsFor(spots, spacing, blocked) {
  const boxes = [];
  spots.forEach((d, i) => {
    if (d.y <= 0) return;
    const len = spacing * d.s;
    const deck = Math.min(d.y, BRIDGE.deck);
    boxes.push({ x: d.x, y: d.y - deck / 2, z: d.z, yaw: d.yaw, hx: (BRIDGE.width * d.s) / 2, hy: deck / 2, hz: len * 0.56, kind: 'deck' });
    const h = d.y - deck;
    if (h > 0.05 && i % BRIDGE.pillarEvery === 0 && !blocked(d)) {
      boxes.push({ x: d.x, y: h / 2, z: d.z, yaw: d.yaw, hx: 0.13 * d.s, hy: h / 2, hz: DOMINO.t * 0.8 * d.s, kind: 'pillar' });
    }
  });
  return boxes;
}
