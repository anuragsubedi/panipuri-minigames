import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze, approximate, tip, timeline } from '../../games/loop-sketch/src/state/fourier.js';
import { trace } from '../../games/loop-sketch/src/state/trace.js';
test('more circles reduce error on the same outline and tip follows the reconstructed curve', () => {
  const original = analyze([
    [0, 0],
    [2, 0],
    [2, 1],
    [4, 1],
    [4, 3],
    [1, 4],
  ]);
  const error = (n) => {
    const model = approximate(original, n);
    return model.points.reduce((sum, [x, y], i) => {
      const [u, v] = tip(model, i / model.points.length);
      assert.ok(Math.hypot(x - u, y - v) < 1e-9);
      return sum + Math.hypot(x - original.samples[i][0], y - original.samples[i][1]) ** 2;
    }, 0);
  };
  assert.ok(error(150) < error(5) * 0.01);
  assert.ok(error(1023) < 1e-18);
});
test('separate silhouettes in either polarity and pen-up gap', () => {
  const pixels = Uint8Array.from({ length: 10000 }, (_, i) =>
    Math.abs((i % 100) - 50) > 15 &&
    Math.abs((i % 100) - 50) < 40 &&
    Math.abs(Math.floor(i / 100) - 50) < 25
      ? 255
      : 0,
  );
  for (const gray of [pixels, pixels.map((p) => 255 - p)]) {
    const { paths } = trace(gray, 100, 100);
    assert.equal(paths.length, 2);
    const strokes = paths.map((p) => analyze(p));
    assert.deepEqual(timeline(strokes, 0.5), [
      { progress: 1, active: false },
      { progress: 0, active: false },
    ]);
  }
  assert.deepEqual(trace(new Uint8Array(10000), 100, 100).paths, []);
});
test('a hollow silhouette keeps its hole, with both strokes closed at replay end', () => {
  const pixels = Uint8Array.from({ length: 16000 }, (_, i) => {
    const r = Math.hypot((i % 160) - 80, Math.floor(i / 160) - 50);
    return r > 15 && r < 47 ? 0 : 255;
  });
  const { paths } = trace(pixels, 160, 100);
  assert.equal(paths.length, 2);
  assert.ok(
    timeline(
      paths.map((p) => analyze(p)),
      1,
    ).every((t) => t.progress === 1 && !t.active),
  );
});

test('open Fourier strokes draw once and end at their far endpoint', () => {
  const points = [
    [12, 20],
    [27, 21],
    [40, 42],
    [56, 22],
  ];
  const spectrum = analyze(points, 1024, false);
  const model = approximate(spectrum, 1023);
  const length = Math.hypot(15, 1) + Math.hypot(13, 21) + Math.hypot(16, 20);
  assert.ok(Math.abs(model.length - length) < 1e-8);
  assert.equal(model.points.length, 512);
  const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-8;
  assert.ok(near(tip(model, 0), points[0]));
  assert.ok(near(tip(model, 1), points.at(-1)));
  assert.ok(near(tip(model, 0.5), model.points[256]));
});
