import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_COUNT, MAX_COUNT } from '../../games/loop-sketch/src/config.js';
import { circleCount, circleStop, circleStops } from '../../games/loop-sketch/src/state/circles.js';

test('the coarse slider gives low integers their own stops and reaches both limits', () => {
  for (let count = 1; count <= 16; count++) {
    assert.equal(circleStops[count - 1], count);
    assert.equal(circleStop(count), count - 1);
  }
  assert.equal(circleStops[circleStop(MAX_COUNT)], MAX_COUNT);
  assert.ok(circleStops.every((count, i) => i === 0 || count > circleStops[i - 1]));
  assert.ok(circleStop(10) / (circleStops.length - 1) > 0.2);
});

test('exact entry can use every count even between slider stops', () => {
  for (let count = 1; count <= MAX_COUNT; count++) assert.equal(circleCount(count), count);
  assert.ok(!circleStops.includes(127));
  const distance = Math.abs(circleStops[circleStop(127)] - 127);
  assert.equal(distance, Math.min(...circleStops.map((stop) => Math.abs(stop - 127))));
  assert.equal(circleCount(NaN), DEFAULT_COUNT);
  assert.equal(circleCount(NaN, 127), 127);
});

test('count adjustments round half up and clamp at the ends', () => {
  assert.equal(circleCount(5 / 2), 3);
  assert.equal(circleCount(3 / 2), 2);
  assert.equal(circleCount(3 * 2), 6);
  assert.equal(circleCount(1 / 2), 1);
  assert.equal(circleCount(1 - 1), 1);
  assert.equal(circleCount(MAX_COUNT / 2), 512);
  assert.equal(circleCount(MAX_COUNT + 1), MAX_COUNT);
  assert.equal(circleCount(700 * 2), MAX_COUNT);
});
