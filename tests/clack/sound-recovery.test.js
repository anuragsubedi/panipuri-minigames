import test from 'node:test';
import assert from 'node:assert/strict';
import { createSound } from '../../games/clack/src/audio/sound.js';

/** Just enough of an audio context to break in the ways iPhones do. */
function phone({ rate = 48000 } = {}) {
  const made = [], time = { now: 0 };
  const param = () => ({ value: 0, setTargetAtTime() {}, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} });
  const node = () => ({ gain: param(), pan: param(), frequency: param(), playbackRate: param(), threshold: param(), knee: param(), ratio: param(), attack: param(), release: param(), connect() {}, start() { this.on?.(); }, stop() {} });
  const state = { rate, dead: false };
  const open = () => {
    const c = { state: 'suspended', currentTime: 0, sampleRate: state.rate, destination: {}, resumes: 0, started: 0, stuck: state.dead, buffers: 0,
      resume() { c.resumes++; if (!c.stuck && c.state !== 'closed') c.state = 'running'; return Promise.resolve(); },
      suspend() { if (!c.stuck) c.state = 'suspended'; return Promise.resolve(); },
      close() { c.state = 'closed'; return Promise.resolve(); },
      createBuffer(n, length, r) { c.buffers++; return { duration: length / r, sampleRate: r, copyToChannel() {} }; },
      createBufferSource() { return Object.assign(node(), { on: () => c.started++ }); } };
    for (const k of ['Gain', 'StereoPanner', 'BiquadFilter', 'Convolver', 'DynamicsCompressor', 'Oscillator']) c[`create${k}`] = node;
    made.push(c);
    return c;
  };
  const sound = createSound(open, () => time.now);
  /** Time passes; only a healthy context's clock moves. */
  const pass = (ms) => { for (let t = 0; t < ms; t += 500) { time.now += 500; const c = made.at(-1); if (c && c.state === 'running' && !c.stuck) c.currentTime += 0.5; sound.watch(); } };
  return { sound, made, pass, state, time, get now() { return made.at(-1); } };
}
const built = { dominoes: [{ s: 1, m: 0 }], balls: [] };
const ear = { eye: [0, 5, 10], yaw: 0, speed: 1 };
const heard = (p) => { const n = p.now.started; p.sound.hear(new Float32Array([0, 0, 0, 0, 6, 0]), built, ear); return p.now.started > n; };

test('a healthy context is kept through any number of taps', () => {
  const p = phone(); p.sound.unlock(true); p.pass(5000);
  for (let i = 0; i < 20; i++) { p.sound.tap(); p.pass(500); }
  assert.equal(p.made.length, 1); assert.ok(heard(p));
});

for (const [name, state] of [['interrupted', 'interrupted'], ['suspended', 'suspended'], ['running with a stopped clock', 'running'], ['closed', 'closed']]) {
  test(`one tap brings sound back from a context stuck ${name}`, () => {
    const p = phone(); p.sound.unlock(true); p.pass(3000);
    p.now.stuck = true; p.now.state = state; p.pass(1500);
    p.sound.tap();
    assert.equal(p.made.length, 2); assert.equal(p.made[0].state, 'closed'); assert.ok(p.sound.ready); assert.ok(heard(p));
    assert.equal(p.made[1].buffers, 0, 'reuses the samples');
  });
}

test('a context that can wake by itself needs no tap', () => {
  const p = phone(); p.sound.unlock(); p.pass(2000);
  p.now.state = 'interrupted'; p.pass(1500);
  assert.equal(p.made.length, 1); assert.ok(heard(p));
});

test('Topple starts fresh when silence would leave no sign', () => {
  const p = phone(); p.sound.unlock(true); p.pass(25000); p.sound.unlock(); assert.equal(p.made.length, 1);
  p.sound.unlock(true); assert.equal(p.made.length, 2);
  p.pass(3000); p.sound.unlock(true); assert.equal(p.made.length, 2, 'not on every quick retry');
});

test('the events of one tap make one context, and coming back to the page makes a new one', () => {
  const p = phone(); p.sound.unlock(); p.pass(2000);
  p.sound.pause(); p.time.now += 60000; p.sound.wake(); assert.ok(p.sound.ready, 'tries without a tap');
  p.sound.tap(); p.sound.tap(); p.sound.tap(); p.sound.unlock(true);
  assert.equal(p.made.length, 2); assert.ok(heard(p));
});

test('a phone that refuses sound for now is asked again on later taps', () => {
  const p = phone(); p.state.dead = true; p.sound.unlock(); p.pass(2000);
  p.sound.tap(); p.pass(1000); p.state.dead = false; p.sound.tap();
  assert.ok(p.sound.ready); assert.ok(heard(p));
});

test('off stays off, and a new sample rate remakes the samples', () => {
  const p = phone(); p.sound.unlock(); p.pass(1000); p.sound.mode = 'off'; p.sound.wake(); p.sound.tap(); p.sound.unlock(true); p.pass(2000);
  assert.equal(p.made.length, 1); assert.notEqual(p.now.state, 'running');
  p.state.rate = 24000; p.sound.mode = 'real'; p.time.now += 1000; p.sound.unlock();
  assert.ok(p.now.buffers > 0); assert.ok(heard(p));
});
