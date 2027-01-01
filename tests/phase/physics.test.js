import test from 'node:test';
import assert from 'node:assert/strict';
import { integrate, toggleRhythm } from '../../games/phase/src/state/physics.js';
import { hz, lengthSec } from '../../games/phase/src/config.js';

test('a second tap restores the original beat', () => {
  assert.equal(toggleRhythm(17, 17), 34);
  assert.equal(toggleRhythm(17, 34), 17);
});
test('twins diverge from nearby releases while conserving energy', () => {
  const { states, hits } = integrate(315, 15);
  const other = integrate(315, 15.06, false);
  assert.equal(states.length, hz * lengthSec + 1);
  const energy = ([a, b, u, v]) =>
    u * u + (v * v) / 2 + u * v * Math.cos(a - b) - 9.81 * (2 * Math.cos(a) + Math.cos(b));
  const initial = energy(states[0]);
  assert.ok(states.every((s) => Math.abs(energy(s) - initial) < 0.002));
  assert.ok(states.some(([a], i) => Math.abs(Math.sin(a) - Math.sin(other.states[i][0])) > 0.5));
  assert.ok(hits.length > 10 && hits.every(({ t }, i) => t >= (hits[i - 1]?.t ?? 0) && t <= lengthSec));
  assert.equal(other.hits.length, 0);
});
