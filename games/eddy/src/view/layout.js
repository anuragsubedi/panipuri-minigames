/**
 * Where everything sits in the pool, and what a finger is on. Pure. Angles are turns clockwise from the
 * top, where the light is. A note is at 0 when it sounds.
 */
import { VIEW } from '../config.js';
import { inOrder } from '../piece/piece.js';
import { turnOf } from '../play/pebble.js';

const mod = (n, m) => ((n % m) + m) % m;

/** @returns {{cx, cy, R, rim, hub, gap, rings: {id, r, band}[]}} R: outer edge, rim: where the water ends */
export function layoutPool(width, height, rings) {
  const R = Math.max(60, Math.min(width, height) / 2 - 10), small = R < 130, harmony = small ? 14 : VIEW.harmony, rim = R - harmony, hub = Math.max(small ? 22 : 34, R * VIEW.hub);
  const inner = hub + 6, room = rim - 6 - inner, gap = room / Math.max(1, rings.length), band = Math.min(VIEW.maxBand, gap);
  return { cx: width / 2, cy: height / 2, R, rim, hub, gap, rings: inOrder(rings).map((ring, i) => ({ id: ring.id, r: inner + gap * (i + 1) - band / 2, band })) };
}

/** Turns from the light for a step of a ring at a tick. */
export const stepTurn = (ring, s, tick) => mod(tick / ring.pace - s, ring.steps) / ring.steps;
/** The step nearest to an angle at a tick. */
export const stepAt = (ring, turn, tick) => mod(Math.round(tick / ring.pace - turn * ring.steps), ring.steps);
/** How far out in its band a place sits. */
export const placeRadius = (slot, p) => slot.r + ((p - 3.5) / 7) * slot.band * 0.56;
export const placeAtRadius = (slot, r) => Math.min(7, Math.max(0, Math.round(((r - slot.r) / (slot.band * 0.56)) * 7 + 3.5)));

/**
 * What is under a finger.
 * @returns {{kind: 'hub' | 'harmony' | 'ring' | 'outside', id?, s?, place?, note?, turn, r}} note: there is one here
 */
export function hitPool(pool, rings, x, y, tick) {
  const dx = x - pool.cx, dy = y - pool.cy, r = Math.hypot(dx, dy), turn = turnOf(dx, dy), at = { turn, r };
  if (r < pool.hub) return { kind: 'hub', ...at };
  if (r > pool.R + 14) return { kind: 'outside', ...at };
  // The note nearest to the finger wins over the ring's edge, so small rings stay easy to hit.
  let best = null;
  for (const slot of pool.rings) {
    const ring = rings.find((q) => q.id === slot.id);
    for (const n of ring.notes) {
      const a = stepTurn(ring, n.s, tick) * 2 * Math.PI, q = placeRadius(slot, n.p), d = Math.hypot(dx - q * Math.sin(a), dy + q * Math.cos(a));
      if (d < Math.min(24, Math.max(15, slot.band * 0.55)) && d < (best?.d ?? Infinity)) best = { d, id: slot.id, s: n.s, place: n.p };
    }
  }
  if (best && r <= pool.rim + 8) return { kind: 'ring', id: best.id, s: best.s, place: best.place, note: true, ...at };
  if (r > pool.rim) return { kind: 'harmony', ...at };
  const slot = pool.rings.reduce((a, b) => (!a || Math.abs(b.r - r) < Math.abs(a.r - r) ? b : a), null);
  if (!slot) return { kind: 'outside', ...at };
  const ring = rings.find((q) => q.id === slot.id), s = stepAt(ring, turn, tick), there = ring.notes.find((n) => n.s === s);
  return { kind: 'ring', id: slot.id, s, place: there ? there.p : placeAtRadius(slot, r), note: Boolean(there), ...at };
}
