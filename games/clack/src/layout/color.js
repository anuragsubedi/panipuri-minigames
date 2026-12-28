/** Colour schemes for lines and towers. Pure. */
import { PALETTE } from '../config.js';
import { mixHex, toHex } from './math.js';

/** Schemes: solid, two-colour stripe, fade between two, and a full rainbow. */
export const SCHEMES = ['solid', 'stripe', 'fade', 'rainbow'];

const RAINBOW = ['#e8432f', '#f59a23', '#f7cf3d', '#35b574', '#19a7b8', '#2f6fe4', '#8a4fdc', '#ef6a9a'];

export const paletteHex = (i) => PALETTE[((i % PALETTE.length) + PALETTE.length) % PALETTE.length].hex;

/**
 * @param {{scheme: string, a: number, b: number}} color palette indexes
 * @param {number} i  position in the line
 * @param {number} n  length of the line
 * @returns {string} '#rrggbb'
 */
export function colorAt(color, i, n) {
  const a = paletteHex(color.a), b = paletteHex(color.b);
  switch (color.scheme) {
    case 'stripe': return Math.floor(i / 5) % 2 ? b : a;
    case 'fade': return toHex(mixHex(a, b, n > 1 ? i / (n - 1) : 0));
    case 'rainbow': {
      const span = Math.max(1, Math.round(n / 90)); // long lines repeat the rainbow
      const u = ((i / Math.max(1, n - 1)) * span * (RAINBOW.length - 1)) % RAINBOW.length;
      const k = Math.floor(u);
      return toHex(mixHex(RAINBOW[k % RAINBOW.length], RAINBOW[(k + 1) % RAINBOW.length], u - k));
    }
    default: return a;
  }
}
