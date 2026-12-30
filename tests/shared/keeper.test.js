import test from 'node:test';
import assert from 'node:assert/strict';
import { createKeeper } from '../../shared/js/keeper.js';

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
