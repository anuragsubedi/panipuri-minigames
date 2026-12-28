/** Small deterministic helpers for layouts. Pure. */

/** @returns {number} v limited to [lo, hi] */
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** @returns {number} rounded to 2 decimals, which keeps saved layouts and links short */
export const round2 = (v) => Math.round(v * 100) / 100;

/** Heading of travel (dx, dz) as a yaw where 0 faces +z. */
export const headingOf = (dx, dz) => Math.atan2(dx, dz);

/** Rotates a local (x right, z forward) offset by yaw. */
export function rotate(x, z, yaw) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return [x * c + z * s, -x * s + z * c];
}

/** @returns {[number, number, number]} linear mix of two '#rrggbb' colours as 0–255 RGB */
export function mixHex(a, b, t) {
  const pa = parseHex(a), pb = parseHex(b);
  return pa.map((v, i) => v + (pb[i] - v) * t);
}

export function parseHex(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export const toHex = (rgb) => '#' + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
