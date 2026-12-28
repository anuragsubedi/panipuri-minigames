/**
 * The room as data: its size and every solid thing in it. Layout, physics, sound and drawing all
 * read this one description, so a table is in the same place for all of them. Pure.
 */
import { clamp } from './layout/math.js';

/** Half-sizes of a 5 × 3.6 m room, and its ceiling, in domino heights (48 mm). */
export const ROOM = { hx: 52, hz: 38, height: 52 };

/**
 * Things to build on. `x, z` is the middle, `top` the height of the surface.
 * A `slab` is a board on legs; without one the piece is solid to the floor.
 */
export const FURNITURE = [
  { id: 'big', name: 'Big table', x: 25, z: -13, hx: 18, hz: 10, top: 15.6, slab: 0.9, leg: 0.8, surface: 'table' },
  { id: 'low', name: 'Low table', x: -30, z: 13, hx: 13, hz: 7.5, top: 8.4, slab: 0.8, leg: 0.7, surface: 'table' },
  { id: 'shelf', name: 'Sideboard', x: -22, z: -33, hx: 23, hz: 4.6, top: 12, slab: 0, leg: 0, surface: 'shelf' },
  { id: 'stool', name: 'Stool', x: 32, z: 22, hx: 5.5, hz: 5.5, top: 6, slab: 0.8, leg: 0.6, surface: 'table' },
];

/** The rug lies flat, so it only changes the look and the sound. */
export const RUG = { x: 2, z: 13, hx: 17, hz: 14 };

/** Openings in the walls, as middle and half-size along the wall and up it. `wall` is 'left' or 'back'. */
export const WINDOWS = [
  { wall: 'left', at: -4, y: 27, half: 15, tall: 13 },
  { wall: 'back', at: 24, y: 30, half: 13, tall: 11 },
];

/** Places the camera can jump to. */
export const PLACES = [
  { id: 'room', name: 'Whole room', x: 0, z: 0, hx: ROOM.hx - 6, hz: ROOM.hz - 4, top: 0 },
  { id: 'floor', name: 'Rug', ...RUG, top: 0 },
  ...FURNITURE,
];

export const clampX = (x) => clamp(x, -ROOM.hx + 1, ROOM.hx - 1);
export const clampZ = (z) => clamp(z, -ROOM.hz + 1, ROOM.hz - 1);

/** The piece of furniture above a spot on the plan, or null for open floor. `pad` widens the furniture. */
export function furnitureAt(x, z, pad = 0) {
  let best = null;
  for (const f of FURNITURE) if (Math.abs(x - f.x) < f.hx + pad && Math.abs(z - f.z) < f.hz + pad && (!best || f.top > best.top)) best = f;
  return best;
}

/** Height of the highest surface under a spot. */
export const groundAt = (x, z, pad = 0) => furnitureAt(x, z, pad)?.top ?? 0;

/** What something resting at (x, y, z) lies on: 'floor', 'rug', 'table', 'shelf' or 'ramp'. */
export function surfaceUnder(x, y, z) {
  const f = furnitureAt(x, z), h = f?.top ?? 0;
  if (f && y > h - 0.3) return y < h + 0.75 ? f.surface : 'ramp';
  if (y > 0.75) return 'ramp';
  return Math.abs(x - RUG.x) < RUG.hx && Math.abs(z - RUG.z) < RUG.hz ? 'rug' : 'floor';
}

/** Every solid as centre and half-size boxes, for physics and for keeping the camera out. */
export function solids() {
  const out = [];
  for (const f of FURNITURE) {
    if (!f.slab) { out.push({ x: f.x, y: f.top / 2, z: f.z, hx: f.hx, hy: f.top / 2, hz: f.hz }); continue; }
    out.push({ x: f.x, y: f.top - f.slab / 2, z: f.z, hx: f.hx, hy: f.slab / 2, hz: f.hz });
    const leg = f.leg, h = (f.top - f.slab) / 2;
    for (const i of [-1, 1]) for (const j of [-1, 1]) out.push({ x: f.x + i * (f.hx - leg - 0.8), y: h, z: f.z + j * (f.hz - leg - 0.8), hx: leg, hy: h, hz: leg, kind: 'leg' });
  }
  return out;
}

const SOLIDS = solids();

/** How far along a ray (0–`far`) the first solid is, or Infinity. */
export function rayToSolid([ox, oy, oz], [dx, dy, dz], far = 1e4, pad = 0) {
  let best = Infinity;
  for (const s of SOLIDS) {
    let lo = 0, hi = far;
    for (const [o, d, c, h] of [[ox, dx, s.x, s.hx], [oy, dy, s.y, s.hy], [oz, dz, s.z, s.hz]]) {
      if (Math.abs(d) < 1e-9) { if (Math.abs(o - c) > h + pad) { lo = 1; hi = 0; break; } continue; }
      const a = (c - h - pad - o) / d, b = (c + h + pad - o) / d;
      lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b));
    }
    if (lo <= hi && lo < best) best = lo;
  }
  return best;
}

/**
 * Where a ray from the eye lands on something you can build on.
 * Floor hidden under furniture doesn't count, so a stroke leaving a table carries on beyond it.
 * @returns {{x, y, z} | null}
 */
export function landing(o, d) {
  let best = null, at = Infinity;
  for (const f of [...FURNITURE, { x: 0, z: 0, hx: ROOM.hx, hz: ROOM.hz, top: 0 }]) {
    if (d[1] >= -1e-3) return null;
    const t = (f.top - o[1]) / d[1];
    if (t <= 0 || t >= at) continue;
    const x = o[0] + d[0] * t, z = o[2] + d[2] * t;
    if (Math.abs(x - f.x) > f.hx || Math.abs(z - f.z) > f.hz) continue;
    if (!f.top && furnitureAt(x, z)) continue;
    best = { x, y: f.top, z }; at = t;
  }
  return best;
}
