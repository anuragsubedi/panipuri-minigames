import test from 'node:test';
import assert from 'node:assert/strict';
import { trace } from '../../games/loop-sketch/src/state/trace.js';
import { photoEdges } from '../../games/loop-sketch/src/state/photo-edges.js';

test('faint lines on a shaded subject survive even without a separate brightness region', () => {
  const w = 160,
    h = 128;
  const gray = Uint8Array.from({ length: w * h }, (_, i) => {
    const x = i % w,
      y = Math.floor(i / w);
    const shade = Math.round(x / 10);
    if (x < 14 || x >= 146 || y < 12 || y >= 116) return 233 + shade;
    const crease = x >= 38 && x <= 120 && Math.abs(y - (61 + Math.sin(x / 20) * 6)) < 1.8;
    return 149 + shade - (crease ? 14 : 0);
  });
  const inside = (points) => points.every(([x, y]) => x > 30 && x < 130 && y > 49 && y < 75);
  assert.ok(!trace(gray, w, h, 2).paths.some(inside));
  const { strokes } = photoEdges(gray, w, h, 2);
  assert.ok(strokes.some(({ points }) => inside(points)));
  assert.ok(strokes.every(({ points }) => points.every(([x, y]) => x > 0 && y > 0)));
});

test('photo edges skip blank inputs and keep distant strokes separate', () => {
  const w = 128,
    h = 112;
  const gray = new Uint8Array(w * h).fill(160);
  assert.deepEqual(photoEdges(gray, w, h).strokes, []);
  for (let y = 16; y < 96; y++) {
    for (let x = 12; x < 116; x++) {
      if (x < 40 || x > 88) gray[y * w + x] = 75;
    }
  }
  const { strokes } = photoEdges(gray, w, h);
  assert.equal(strokes.length, 2);
  assert.ok(
    strokes.every(
      ({ points, closed }) => closed && (points.every(([x]) => x < 45) || points.every(([x]) => x > 83)),
    ),
  );
});
