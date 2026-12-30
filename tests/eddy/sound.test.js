import test from 'node:test';
import assert from 'node:assert/strict';
import { AIRS, SOUNDS } from '../../games/eddy/src/config.js';
import { airLoop, roomEcho, rootFor, sampleFor } from '../../games/eddy/src/audio/synth.js';
import { toWav } from '../../games/eddy/src/audio/clip.js';

test('every sound is finite, full and starts and ends without a click', () => {
  for (const s of SOUNDS) for (const midi of [s.base, s.base + 7]) {
    const { data, rate, root } = sampleFor(s.id, s.base, midi);
    let top = 0; for (const v of data) { assert.ok(Number.isFinite(v)); top = Math.max(top, Math.abs(v)); }
    assert.ok(top > 0.8 && top <= 1, s.id); assert.ok(Math.abs(data[0]) < 0.3 && Math.abs(data.at(-1)) < 0.001, s.id);
    assert.ok(Math.abs(root - midi) <= 3 && rate >= 22050);
  }
});

test('samples play in tune', () => {
  for (const id of ['drop', 'keys', 'glass']) {
    const s = SOUNDS.find((x) => x.id === id), { data, rate, root } = sampleFor(id, s.base, s.base + 5), f = 440 * 2 ** ((root - 69) / 12);
    // Strength of a frequency in the ring-out, compared with a quarter tone to each side.
    const power = (hz) => { let a = 0, b = 0; for (let i = Math.round(rate * 0.2); i < rate * 0.8; i++) { a += data[i] * Math.cos((2 * Math.PI * hz * i) / rate); b += data[i] * Math.sin((2 * Math.PI * hz * i) / rate); } return a * a + b * b; };
    assert.ok(power(f) > 5 * power(f * 2 ** (0.5 / 12)) && power(f) > 5 * power(f / 2 ** (0.5 / 12)), id);
  }
  assert.equal(rootFor(50, 50), 50); assert.equal(rootFor(50, 58), 60);
});

test('air loops without a seam and the room dies away', () => {
  for (const { id } of AIRS.slice(1)) {
    const d = airLoop(id, 22050, 3); let step = 0;
    for (let i = 1; i < d.length; i++) step = Math.max(step, Math.abs(d[i] - d[i - 1]));
    assert.ok(Math.abs(d[0] - d.at(-1)) <= step, id);
  }
  const r = roomEcho(8000, 2, 0), e = (a, b) => r.slice(a, b).reduce((s, v) => s + v * v, 0);
  assert.ok(e(0, 4000) > 50 * e(12000, 16000));
});

test('a WAV file has the right header and samples', () => {
  const v = new DataView(toWav([Float32Array.of(0, 1, -1), Float32Array.of(0.5, 2, 0)], 44100));
  assert.equal(v.byteLength, 44 + 12); assert.equal(v.getUint32(24, true), 44100); assert.equal(v.getUint16(22, true), 2);
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => v.getInt16(44 + i * 2, true)), [0, 16384, 32767, 32767, -32767]);
});
