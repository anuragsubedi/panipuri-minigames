import test from 'node:test';
import assert from 'node:assert/strict';
import { AIRS, SOUNDS } from '../../games/eddy/src/config.js';
import { createKeeper } from '../../games/eddy/src/audio/keeper.js';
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

/** Just enough of an audio context to break the ways iPhones do. */
function phone() {
  const made = [], time = { now: 0 }, session = { type: '' }, env = { dead: false };
  const keeper = createKeeper({
    clock: () => time.now, session, build() {},
    open() {
      const c = { state: 'suspended', currentTime: 0, stuck: env.dead, slow: 1,
        resume() { if (!c.stuck && c.state !== 'closed') c.state = 'running'; return Promise.resolve(); },
        suspend() { if (!c.stuck) c.state = 'suspended'; return Promise.resolve(); }, close() { c.state = 'closed'; return Promise.resolve(); } };
      made.push(c); return c;
    },
  });
  const said = []; const pass = (ms) => { for (let t = 0; t < ms; t += 500) { time.now += 500; const c = made.at(-1); if (c?.state === 'running' && !c.stuck) c.currentTime += 0.5 * c.slow; said.push(keeper.watch()); } };
  return { keeper, made, session, env, pass, said };
}
const started = () => { const p = phone(); p.keeper.want(true); p.keeper.tap(); p.pass(3000); return p; };

test('a healthy context is kept, and asks to ignore the silent switch', () => {
  const p = started(); for (let i = 0; i < 20; i++) { p.keeper.tap(); p.pass(500); }
  assert.equal(p.made.length, 1); assert.equal(p.session.type, 'playback'); assert.ok(p.keeper.alive && !p.keeper.needsTap);
});
for (const state of ['interrupted', 'suspended', 'running', 'closed']) test(`one tap brings sound back from a context stuck "${state}"`, () => {
  const p = started(); p.made[0].stuck = true; p.made[0].state = state; p.pass(2500);
  assert.ok(p.keeper.needsTap); p.keeper.tap(); p.pass(1000);
  assert.equal(p.made.length, 2); assert.equal(p.made[0].state, 'closed'); assert.ok(p.keeper.alive && !p.keeper.needsTap);
});
test('a context that can wake by itself needs no tap', () => {
  const p = started(); p.made[0].state = 'interrupted'; p.pass(1500); assert.equal(p.made.length, 1); assert.ok(p.keeper.alive);
});
test('after coming back to the page the next tap always starts fresh, once', () => {
  const p = started(); p.keeper.wake(); p.pass(1000); p.keeper.tap(); p.keeper.tap(); p.pass(1000); p.keeper.tap(); assert.equal(p.made.length, 2);
});
test('while a call holds the speaker, taps take turns between the two sessions', () => {
  const p = started(); p.env.dead = true; p.made[0].stuck = true; p.made[0].state = 'interrupted'; p.pass(2500);
  const types = []; for (let i = 0; i < 3; i++) { p.keeper.tap(); types.push(p.session.type); p.pass(2500); }
  assert.ok(types.includes('auto') && types.includes('playback'));
});
test('a phone that falls behind is noticed, one hiccup is not', () => {
  const p = started(); p.made[0].slow = 0.5; p.pass(500); p.made[0].slow = 1; p.pass(5000); assert.ok(!p.said.includes('slow'));
  p.made[0].slow = 0.7; p.pass(4000); assert.ok(p.said.includes('slow'));
});
test('nothing is made before a tap or while paused', () => { const p = phone(); p.keeper.tap(); p.pass(1000); assert.equal(p.made.length, 0); });
