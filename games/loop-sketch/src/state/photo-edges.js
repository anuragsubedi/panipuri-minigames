import { MAX_STROKES } from '../config.js';
import { simplify } from './simplify.js';

const directions = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
];

// Separable Gaussian smoothing, so grain doesn't turn into short strokes.
function blur(gray, w, h, sigma) {
  const radius = Math.ceil(2.5 * sigma);
  const kernel = Array.from({ length: 2 * radius + 1 }, (_, i) =>
    Math.exp(-((i - radius) ** 2) / (2 * sigma ** 2)),
  );
  const sum = kernel.reduce((a, b) => a + b);
  const horizontal = new Float32Array(gray.length);
  const output = new Float32Array(gray.length);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      for (let k = -radius; k <= radius; k++) {
        horizontal[y * w + x] +=
          (gray[y * w + Math.max(0, Math.min(w - 1, x + k))] * kernel[k + radius]) / sum;
      }
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      for (let k = -radius; k <= radius; k++) {
        output[y * w + x] +=
          (horizontal[Math.max(0, Math.min(h - 1, y + k)) * w + x] * kernel[k + radius]) / sum;
      }
    }
  }
  return output;
}

// Keep local peaks normal to the edge. Interpolation reduces breaks on diagonals.
function nonMaximum(gray, w, h) {
  const magnitude = new Float32Array(gray.length);
  const dx = new Float32Array(gray.length);
  const dy = new Float32Array(gray.length);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      dx[i] = (gray[i + 1] - gray[i - 1]) / 2;
      dy[i] = (gray[i + w] - gray[i - w]) / 2;
      magnitude[i] = Math.hypot(dx[i], dy[i]);
    }
  }
  const peaks = new Float32Array(gray.length);
  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const i = y * w + x;
      const ax = Math.abs(dx[i]),
        ay = Math.abs(dy[i]);
      if (magnitude[i] < 0.8) continue;
      const along = ax >= ay ? Math.sign(dx[i]) : w * Math.sign(dy[i]);
      const side = ax >= ay ? w * Math.sign(dy[i]) : Math.sign(dx[i]);
      const mix = Math.min(ax, ay) / Math.max(ax, ay);
      const ahead = (1 - mix) * magnitude[i + along] + mix * magnitude[i + along + side];
      const behind = (1 - mix) * magnitude[i - along] + mix * magnitude[i - along - side];
      if (magnitude[i] >= ahead && magnitude[i] > behind) peaks[i] = magnitude[i];
    }
  }
  return peaks;
}

function peakThreshold(histogram, total, smoothing) {
  let target = total * (0.64 + 0.036 * smoothing);
  let percentile = 0;
  while (percentile < histogram.length - 1 && (target -= histogram[percentile]) > 0) percentile++;
  return Math.max(2 + smoothing * 0.3, Math.min(19, percentile - 0.5));
}

// Compare nearby gradients so a strong silhouette doesn't erase fainter interior lines.
function hysteresis(peaks, offsets, w, smoothing) {
  const histogram = new Uint32Array(181);
  const tileSize = 48;
  const columns = Math.ceil(w / tileSize);
  const tile = (i) => Math.floor((i % w) / tileSize) + columns * Math.floor(i / (w * tileSize));
  const local = Array.from({ length: tile(peaks.length - 1) + 1 }, () => new Uint32Array(181));
  const counts = new Uint32Array(local.length);
  let total = 0;
  for (let i = 0; i < peaks.length; i++) {
    if (peaks[i] < 1.2) continue;
    const bin = Math.round(peaks[i]);
    const cell = tile(i);
    histogram[bin]++;
    local[cell][bin]++;
    counts[cell]++;
    total++;
  }
  const strong = peakThreshold(histogram, total, smoothing);
  const thresholds = local.map((hist, i) =>
    counts[i] < 16 ? strong : Math.min(strong, peakThreshold(hist, counts[i], smoothing)),
  );
  const mask = new Uint8Array(peaks.length);
  const queue = [];
  for (let i = 0; i < peaks.length; i++) {
    if (peaks[i] >= thresholds[tile(i)]) {
      mask[i] = 1;
      queue.push(i);
    }
  }
  for (let head = 0; head < queue.length; head++) {
    for (const offset of offsets) {
      const i = queue[head] + offset;
      if (!mask[i] && peaks[i] >= Math.max(1, thresholds[tile(i)] * 0.36)) {
        mask[i] = 1;
        queue.push(i);
      }
    }
  }
  return { mask, strong };
}

function polylines(mask, peaks, offsets, strong, w, h, smoothing, limit = MAX_STROKES, detail = false) {
  const links = new Uint8Array(mask.length);
  const endpoints = [];
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    let degree = 0;
    for (let d = 0; d < 8; d++) {
      if (!mask[i + offsets[d]]) continue;
      // A diagonal beside an orthogonal link creates a redundant triangle.
      if (d % 2 && (mask[i + offsets[d - 1]] || mask[i + offsets[(d + 1) % 8]])) continue;
      links[i] |= 1 << d;
      degree++;
    }
    if (degree === 1) endpoints.push(i);
  }

  const strokes = [];
  const minimum = Math.max(8, Math.max(w, h) * (detail ? 0.012 : 0.022 + smoothing * 0.01));
  function walk(start) {
    let i = start,
      heading = -1,
      length = 0,
      strength = 0;
    const points = [[i % w, Math.floor(i / w)]];
    while (links[i]) {
      let next,
        turn = Infinity;
      for (let d = 0; d < 8; d++) {
        if (!(links[i] & (1 << d))) continue;
        const diff = Math.abs(d - heading);
        const angle = heading < 0 ? 0 : Math.min(diff, 8 - diff);
        if (angle < turn) {
          next = d;
          turn = angle;
        }
      }
      links[i] &= ~(1 << next);
      i += offsets[next];
      links[i] &= ~(1 << (next + 4) % 8);
      length += next % 2 ? Math.SQRT2 : 1;
      strength += Math.min(3, peaks[i] / strong);
      heading = next;
      if (i === start) break;
      points.push([i % w, Math.floor(i / w)]);
    }
    if (length >= minimum) {
      const closed = i === start;
      const line = simplify(points, detail ? 0.36 : 0.58 + 0.22 * smoothing, closed);
      if (line.length >= (closed ? 3 : 2)) {
        strokes.push({
          points: line,
          closed,
          score: length * (0.65 + (0.35 * strength) / points.length),
        });
      }
    }
  }
  for (const i of endpoints) if (links[i]) walk(i);
  // Closed loops and any remaining branches have no free endpoint.
  for (let i = 0; i < links.length; i++) while (links[i]) walk(i);
  strokes.sort((a, b) => b.score - a.score);
  return { strokes: strokes.slice(0, limit), busy: strokes.length > limit };
}

/** Trace long, high-confidence photo edges as open or closed pen strokes. */
export function photoEdges(gray, w, h, smoothing = 2) {
  const offsets = directions.map(([x, y]) => x + w * y);
  const smoothed = blur(gray, w, h, 0.82 + 0.27 * smoothing);
  const peaks = nonMaximum(smoothed, w, h);
  const { mask, strong } = hysteresis(peaks, offsets, w, smoothing);
  return polylines(mask, peaks, offsets, strong, w, h, smoothing);
}

/** Prepare a fine contour pass and reuse its gradients for any local detail pass. */
export function fineContours(gray, w, h, s) {
  const offsets = directions.map(([x, y]) => x + w * y);
  const peaks = nonMaximum(blur(gray, w, h, 0.64 + 0.12 * s), w, h);
  return (inside, limit) => {
    const { mask, strong } = hysteresis(peaks, offsets, w, inside ? 0 : s);
    if (inside)
      for (let i = 0; i < mask.length; i++) if (mask[i] && !inside([i % w, Math.floor(i / w)])) mask[i] = 0;
    return polylines(mask, peaks, offsets, strong, w, h, 0, limit, !!inside);
  };
}
