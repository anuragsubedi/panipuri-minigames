import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as RAPIER from '../../games/clack/vendor/rapier.js';
import { expandLayout } from '../../games/clack/src/layout/expand.js';
import * as P from '../../games/clack/src/layout/pieces.js';
import { pushes, surprise } from '../../games/clack/src/layout/start.js';
import { PRESETS } from '../../games/clack/src/layout/presets.js';
import { createRunner } from '../../games/clack/src/physics/runner.js';
import { packScene } from '../../games/clack/src/physics/world.js';

await RAPIER.init();

function run(pieces, seconds = 70) {
  const scene = expandLayout(pieces);
  const list = pushes(pieces, scene).map((i) => ({ i, dir: 1 }));
  const runner = createRunner(RAPIER, packScene(scene), list);
  let out = null, knocks = 0, bodies = 0;
  for (let t = 0; t < seconds; t += 1 / 30) {
    out = runner.advance(1 / 30);
    knocks += out.knocks.length / 6;
    bodies = Math.max(bodies, out.bodies);
    if (out.settled && t > 0.5) break;
  }
  runner.dispose();
  return { n: scene.dominoes.length, count: out.count, knocks, bodies };
}

for (const p of PRESETS) {
  test(`${p.id} falls completely from its own push`, () => {
    const { n, count, knocks } = run(p.make());
    assert.equal(count, n);
    assert.ok(knocks > n);
  });
}

test('a gap stops the chain, as it would on a real floor', () => {
  const st = P.DEFAULT_STYLE, one = P.makePath([[-10, 14], [-4, 14]], st), two = P.makePath([[-1.5, 14], [5, 14]], st);
  const n = expandLayout([one]).dominoes.length;
  assert.equal(run([one, two]).count, n);
});

test('every surprise falls from its one push', () => {
  for (let k = 0; k < 6; k++) { let i = 0; const { n, count } = run(surprise(P, () => ((k / 3 + i++ * 0.23) % 1))); assert.equal(count, n, `surprise ${k}`); }
});

test('nothing falls until it is pushed', () => {
  const scene = expandLayout([P.makeStack('pyramid', 0, 14, P.DEFAULT_STYLE), P.makePath([[-14, 5], [-14, 25]], P.DEFAULT_STYLE)]);
  const runner = createRunner(RAPIER, packScene(scene), []);
  let out;
  for (let i = 0; i < 90; i++) out = runner.advance(1 / 30);
  assert.equal(out.count, 0);
  runner.dispose();
});

test('a long line only keeps the dominoes near the front in the simulation', () => {
  const pts = Array.from({ length: 200 }, (_, i) => { const a = i * 0.25, r = 3 + i * 0.05; return [2 + Math.cos(a) * r, 14 + Math.sin(a) * r]; });
  const { n, bodies } = run([P.makePath(pts, P.DEFAULT_STYLE)], 8);
  assert.ok(n > 600 && bodies < 800, `${n} placed, ${bodies} simulated`);
});
