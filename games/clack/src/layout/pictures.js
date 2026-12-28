/** Built-in pixel pictures, and photo pixels → a small palette. Pure. */

const pic = (name, colors, art) => {
  const lines = art.trim().split('\n').map((l) => l.trim());
  return { name, colors, cols: lines[0].length, rows: lines.length, cells: lines.join('').replaceAll('.', '0') };
};

export const PICTURES = {
  heart: pic('Heart', ['#e8432f', '#ffb3a6'], `
    .................
    ...1111...1111...
    ..122111.111111..
    .12211111111111..
    .12111111111111..
    .11111111111111..
    ..1111111111111..
    ...11111111111...
    ....111111111....
    .....1111111.....
    ......11111......
    .......111.......
    ........1........
    .................`),
  smile: pic('Smile', ['#f7cf3d', '#3a2f2a', '#e8432f'], `
    .................
    .....1111111.....
    ...11111111111...
    ..1111111111111..
    ..1112111112111..
    .111121111121111.
    .111121111121111.
    .111111111111111.
    .111111111111111.
    .111211111112111.
    ..1122111112211..
    ..1112333332111..
    ...11122222111...
    .....1111111.....
    .................`),
  puri: pic('Panipuri', ['#d98a2b', '#f0b55c', '#4f8f3a', '#8fc65a', '#7a4a1c'], `
    .................
    .....5555555.....
    ...553444443355..
    ..55344433344355.
    ..5344344434435..
    .55333444333355..
    .52555555555215..
    .52211111112115..
    .52221111111115..
    .55222111111155..
    ..522211111115...
    ..55222111155....
    ....55555555.....
    .................`),
  peaks: pic('Peaks', ['#2f6fe4', '#19a7b8', '#f6efe2', '#f59a23', '#35b574'], `
    11111111111111111111
    11111111111111114411
    11111113111111144441
    11111133311111144441
    11111333331111114411
    11112332333111311111
    11122322233313331111
    11222222223332233111
    12222222222322223311
    22222222222222222221
    22222222222222222222
    55522222555222225555
    55555555555555555555
    55555555555555555555`),
};
for (const p of Object.values(PICTURES)) {
  const want = p.cols * p.rows;
  // Hand-drawn rows may be a cell short; pad so every picture is a clean rectangle.
  p.cells = p.cells.padEnd(want, '0').slice(0, want);
}

const DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz';

/** Paints a big picture from a rule: at(u, v) gives a palette index, u and v run 0–1 from the top left. */
function mural(name, cols, rows, colors, at) {
  let cells = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells += DIGITS[at((c + 0.5) / cols, (r + 0.5) / rows, c, r) + 1];
  return { name, cols, rows, colors, cells, big: true };
}

const ridge = (u, a, b, c) => Math.sin(u * a + b) * 0.5 + Math.sin(u * a * 2.3 + c) * 0.3 + Math.sin(u * a * 5.1 + b * 2) * 0.12;

export const MURALS = {
  bay: mural('Sunset bay', 72, 44, ['#33205e', '#5b2a78', '#9a3480', '#d4476f', '#f0694f', '#f79a45', '#fbc95c', '#fff0b8', '#472a63', '#2b1c49', '#1a4a6e', '#23678a', '#f6d9a0'], (u, v, c, r) => {
    const far = 0.5 - 0.08 * ridge(u, 9, 0.4, 2), close = 0.6 - 0.09 * ridge(u, 6, 2.1, 0.3), sea = 0.66;
    const sun = Math.hypot((u - 0.62) * (72 / 44) * 0.9, v - 0.4);
    if (v > sea) {
      const glint = Math.abs(u - 0.62) < 0.05 + (v - sea) * 0.36 && (r * 7 + c * 3) % 5 < 3 - Math.abs(u - 0.62) * 8;
      if (glint) return r % 2 ? 6 : 12;
      return (r + Math.round(Math.sin(c * 0.35 + r) * 1.2)) % 3 ? 10 : 11;
    }
    if (v > close) return 9;
    if (v > far) return 8;
    if (sun < 0.115) return 7;
    return Math.min(6, Math.floor((v / 0.52) * 7 + (sun < 0.2 ? 1.2 : 0)));
  }),
  bloom: mural('Bloom', 40, 40, ['#0f3b46', '#17697a', '#f2b33d', '#e8622f', '#c22f4e', '#7b2466', '#fff1d0'], (u, v) => {
    const x = u - 0.5, y = v - 0.5, d = Math.hypot(x, y) * 2, a = Math.atan2(y, x);
    if (d < 0.13) return 6;
    if (d < 0.2) return 2;
    if (d < 0.5 + 0.13 * Math.cos(a * 8)) return d < 0.33 + 0.08 * Math.cos(a * 8) ? 3 : 4;
    if (d < 0.8 + 0.14 * Math.cos(a * 8 + Math.PI)) return Math.cos(a * 16) > 0.55 ? 2 : 5;
    return (Math.floor(d * 14 + Math.cos(a * 8) * 1.4) & 1) ? 0 : 1;
  }),
};

export const cellAt = (cells, i) => DIGITS.indexOf(cells[i]);

/**
 * Reduces RGBA pixels to at most `count` colours with k-means (fixed start, so it's repeatable).
 * @param {Uint8ClampedArray} rgba
 * @returns {{colors: string[], cells: string}} cells are 1-based palette indexes
 */
export function quantize(rgba, count = 16) {
  const n = rgba.length / 4;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => luma(rgba, a) - luma(rgba, b));
  let centres = Array.from({ length: Math.min(count, n) }, (_, k) => {
    const i = order[Math.floor(((k + 0.5) * n) / Math.min(count, n))] * 4;
    return [rgba[i], rgba[i + 1], rgba[i + 2]];
  });
  const pick = new Uint8Array(n);
  for (let round = 0; round < 10; round++) {
    const sum = centres.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < n; i++) {
      let best = Infinity;
      for (let k = 0; k < centres.length; k++) {
        const c = centres[k];
        const d = 0.3 * (rgba[i * 4] - c[0]) ** 2 + 0.59 * (rgba[i * 4 + 1] - c[1]) ** 2 + 0.11 * (rgba[i * 4 + 2] - c[2]) ** 2;
        if (d < best) { best = d; pick[i] = k; }
      }
      const s = sum[pick[i]];
      for (let ch = 0; ch < 3; ch++) s[ch] += rgba[i * 4 + ch];
      s[3]++;
    }
    centres = centres.map((c, k) => (sum[k][3] ? [0, 1, 2].map((ch) => sum[k][ch] / sum[k][3]) : c));
  }
  const colors = centres.map((c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join(''));
  return { colors, cells: Array.from(pick, (k) => DIGITS[k + 1]).join('') };
}
const luma = (p, i) => 0.3 * p[i * 4] + 0.59 * p[i * 4 + 1] + 0.11 * p[i * 4 + 2];
