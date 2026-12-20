import { MAX_STROKES } from '../config.js';

// Choose a split that maximizes the variance between dark and light classes.
function threshold(gray) {
  const hist = new Uint32Array(256);
  let total = 0;
  for (const v of gray) {
    hist[v]++;
    total += v;
  }
  let mass = 0,
    sum = 0,
    max = 0,
    split = 0;
  for (let i = 0; i < 255; i++) {
    mass += hist[i];
    sum += i * hist[i];
    if (!mass || mass === gray.length) continue;
    const score = (sum * gray.length - total * mass) ** 2 / (mass * (gray.length - mass));
    if (score > max) {
      max = score;
      split = i;
    }
  }
  return { split, contrast: Math.sqrt(max) / gray.length };
}

// Emit clockwise boundary edges, preferring right turns at diagonal contacts.
function contours(mask, w, h) {
  const stride = w + 1,
    edges = new Uint8Array(stride * (h + 1));
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x,
        p = y * stride + x;
      if (!mask[i]) continue;
      if (!mask[i - w]) edges[p] |= 1;
      if (x === w - 1 || !mask[i + 1]) edges[p + 1] |= 2;
      if (!mask[i + w]) edges[p + stride + 1] |= 4;
      if (!x || !mask[i - 1]) edges[p + stride] |= 8;
    }
  const delta = [1, stride, -1, -stride],
    loops = [];
  for (let start = 0; start < edges.length; start++)
    while (edges[start]) {
      let p = start,
        dir = 0,
        area = 0;
      const points = [];
      do {
        const x = p % stride,
          y = Math.floor(p / stride);
        points.push([x, y]);
        dir = [1, 0, 3, 2].map((i) => (dir + i) % 4).find((i) => edges[p] & (1 << i));
        edges[p] &= ~(1 << dir);
        p += delta[dir];
        area += x * Math.floor(p / stride) - y * (p % stride);
      } while (p !== start);
      loops.push({ points, area: Math.abs(area) / 2 });
    }
  return loops;
}

// Iterative Douglas-Peucker with a closed seam.
function simplify(points, tol) {
  const pts = [...points, points[0]],
    keep = new Set([0]),
    stack = [[0, points.length]];
  while (stack.length) {
    const [a, b] = stack.pop(),
      [x, y] = pts[a],
      dx = pts[b][0] - x,
      dy = pts[b][1] - y;
    let far = -1,
      err = tol ** 2;
    for (let i = a + 1; i < b; i++) {
      const u = pts[i][0] - x,
        v = pts[i][1] - y;
      const t = Math.max(0, Math.min(1, (u * dx + v * dy) / (dx * dx + dy * dy || 1)));
      const d = (u - t * dx) ** 2 + (v - t * dy) ** 2;
      if (d > err) {
        far = i;
        err = d;
      }
    }
    if (far >= 0) {
      keep.add(far);
      stack.push([a, far], [far, b]);
    }
  }
  return points.filter((_, i) => keep.has(i));
}

/** Extract separate silhouette and hole boundaries from grayscale pixels. */
export function trace(gray, w, h, smoothing = 2) {
  const { split, contrast } = threshold(gray);
  if (contrast < 5) return { paths: [], busy: false };
  let dark = 0,
    edge = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (!x || !y || x === w - 1 || y === h - 1) {
        dark += gray[y * w + x] <= split;
        edge++;
      }
  let mask = gray.map((v) => Number(v <= split !== dark > edge / 2));
  for (let pass = 0; pass < smoothing; pass++) {
    const next = mask.slice();
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        let n = 0;
        for (const j of [i - w, i, i + w]) n += mask[j - 1] + mask[j] + mask[j + 1];
        next[i] = Number(n >= 5);
      }
    mask = next;
  }
  const loops = contours(mask, w, h)
    .filter((l) => l.area > Math.max(6, w * h * (0.00015 + 0.00017 * smoothing ** 2)))
    .sort((a, b) => b.area - a.area);
  const paths = loops
    .slice(0, MAX_STROKES)
    .map((l) => simplify(l.points, 0.6 + 0.42 * smoothing))
    .filter((p) => p.length >= 3);
  return { paths, busy: loops.length > MAX_STROKES || paths.reduce((a, p) => a + p.length, 0) > 450 };
}
