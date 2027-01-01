import { cascade } from './cascade.js';

/** Evaluate 24px Haar windows on a luminance pyramid. Return only a consensus box. */
export function face(gray, w, h) {
  const hits = [];
  for (let scale = Math.max(1, Math.min(w, h) / 180); scale * 24 <= Math.min(w, h); scale *= 1.14) {
    const W = Math.floor(w / scale) + 1,
      H = Math.floor(h / scale) + 1;
    const sum = new Uint32Array(W * H),
      sq = new Float64Array(W * H);
    for (let y = 1; y < H; y++) {
      let row = 0,
        row2 = 0;
      for (let x = 1; x < W; x++) {
        const i = y * W + x,
          v = gray[Math.floor((y - 0.5) * scale) * w + Math.floor((x - 0.5) * scale)];
        row += v;
        row2 += v * v;
        sum[i] = sum[i - W] + row;
        sq[i] = sq[i - W] + row2;
      }
    }
    function box(a, i, b, d) {
      return a[i] + a[i + b + d * W] - a[i + b] - a[i + d * W];
    }
    for (let y = 0; y + 24 < H; y++)
      scan: for (let x = 0; x + 24 < W; x++) {
        const i = y * W + x,
          j = i + W + 1;
        const norm = Math.sqrt(484 * box(sq, j, 22, 22) - box(sum, j, 22, 22) ** 2);
        if (norm < 484 * 9) continue;
        for (let k = 0; k < cascade.length; k++) {
          const stage = cascade[k],
            trees = stage[1];
          let score = 0;
          for (let t = 0; t < trees.length; t++) {
            const node = trees[t],
              rects = node[3];
            let response = 0;
            for (let r = 0; r < rects.length; r++) {
              const a = rects[r];
              response += a[4] * box(sum, i + a[0] + W * a[1], a[2], a[3]);
            }
            score += response < node[0] * norm ? node[1] : node[2];
          }
          if (score < stage[0]) continue scan;
        }
        hits.push([(x + 12) * scale, (y + 12) * scale, 24 * scale]);
        if (hits.length > 200) return null;
      }
  }
  let best = 4,
    result = null;
  for (const [x, y, d] of hits) {
    const near = hits.filter(([a, b, c]) => Math.hypot(a - x, b - y) < 0.2 * d && Math.abs(c - d) < 0.35 * d);
    if (near.length > best) {
      best = near.length;
      result = [0, 1, 2].map((i) => near.reduce((s, p) => s + p[i], 0) / best);
    }
  }
  return result;
}
