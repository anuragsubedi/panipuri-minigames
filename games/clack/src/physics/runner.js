/** Turns elapsed time into physics steps and packs what changed. Works in a worker, on the page and in Node. */
import { PHYSICS } from '../config.js';
import { createPhysics } from './world.js';

/** @param {{i: number, dir: number}[]} pushes dominoes to tip over at once */
export function createRunner(RAPIER, packed, pushes) {
  const physics = createPhysics(RAPIER, packed);
  for (const p of pushes) physics.push(p.i, p.dir);
  let acc = 0, late = 0;
  // Changing the step changes where a ball rolls. Slow motion doesn't.
  const exact = packed.balls.length > 0 || packed.dominoes.length / 7 <= PHYSICS.exact;
  return {
    physics,
    push: (i, dir) => physics.push(i, dir),
    /**
     * @param {number} dt      simulated seconds to cover
     * @param {number} budget  milliseconds it may take; past that the fall runs a little slow instead of stuttering
     */
    advance(dt, budget = Infinity) {
      acc += dt;
      const begin = performance.now();
      let behind = false;
      while (acc >= physics.dt) {
        physics.step();
        acc -= physics.dt;
        if (performance.now() - begin > budget) { behind = acc > physics.dt; acc = Math.min(acc, physics.dt); break; }
      }
      // Steps that keep running late get twice as long; they go back once there's room again.
      late = Math.max(0, late + (behind ? 1 : -0.25));
      if (!exact && late > 12 && physics.dt === PHYSICS.step) { physics.dt = PHYSICS.step * 2; late = 6; }
      const alpha = Math.min(1, acc / physics.dt), { now, before, touched } = physics;
      const poses = new Float32Array(touched.size * 8);
      let at = 0;
      for (const i of touched) {
        const k = i * 7;
        let dot = 0;
        for (let j = 3; j < 7; j++) dot += now[k + j] * before[k + j];
        const sign = dot < 0 ? -1 : 1;
        poses[at++] = i;
        for (let j = 0; j < 7; j++) { const a = before[k + j] * (j > 2 ? sign : 1); poses[at++] = a + (now[k + j] - a) * alpha; }
      }
      touched.clear();
      for (const i of physics.moving) touched.add(i);
      const falls = Float32Array.from(physics.falls.splice(0).flatMap((f) => [f.i, f.x, f.y, f.z, f.s]));
      const knocks = Float32Array.from(physics.knocks.splice(0).flatMap((h) => [h.i, h.x, h.y, h.z, h.power, h.flat ? 1 : 0]));
      return { poses, falls, knocks, count: physics.count, awake: physics.awake, bodies: physics.bodies, time: physics.time, settled: physics.settled, coarse: physics.dt > PHYSICS.step, ms: performance.now() - begin };
    },
    dispose: () => physics.dispose(),
  };
}
