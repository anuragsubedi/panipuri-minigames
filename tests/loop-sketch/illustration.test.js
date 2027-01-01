import test from 'node:test';
import assert from 'node:assert/strict';
import { illustration } from '../../games/loop-sketch/src/state/illustration.js';
import { photoEdges } from '../../games/loop-sketch/src/state/photo-edges.js';

const stripes = Uint8Array.from({ length: 200 * 200 }, (_, i) => (Math.floor((i % 200) / 6) % 2) * 255);
test('Illustration keeps more open strokes without changing the fast mode', () => {
  const old = photoEdges(stripes, 200, 200).strokes;
  const result = illustration(stripes, 200, 200).strokes;
  assert.equal(old.length, 16);
  assert.ok(result.length > 16 && result.length <= 50);
  assert.ok(result.every((t) => !t.closed));
  assert.deepEqual(photoEdges(stripes, 200, 200).strokes, old);
});
test('A face box preserves the detail budget and ignores tiny detections', () => {
  const result = illustration(stripes, 200, 200, 6, [100, 100, 90]);
  assert.ok(result.strokes.length <= 26);
  assert.ok(result.strokes.some((t) => t.points.every(([x, y]) => Math.hypot(x - 100, y - 100) < 41)));
  assert.deepEqual(illustration(stripes, 200, 200, 2, [100, 100, 15]), illustration(stripes, 200, 200));
});
test('Flat images produce no fabricated marks even with a face box', () => {
  assert.deepEqual(illustration(new Uint8Array(6400), 80, 80, 2, [40, 40, 60]).strokes, []);
});
