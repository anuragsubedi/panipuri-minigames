/**
 * The real-physics side: every domino is a rigid body in Rapier. Standing dominoes sleep until
 * something touches them, and fallen ones are frozen once still, so the cost follows the moving
 * front and not the size of the build. No DOM.
 */
import { DOMINO, PHYSICS } from '../config.js';

const SQ = Math.SQRT1_2;
/** cos(half of the toppled tilt), compared with the turn away from the starting pose. */
const TOPPLED_HALF = Math.cos(Math.acos(PHYSICS.toppledCos) / 2);

/** Starting rotation of a domino as [x, y, z, w]: yaw, then tipped forward if it starts lying flat. */
export function startRotation(d) {
  const s = Math.sin(d.yaw / 2), c = Math.cos(d.yaw / 2);
  return d.flat ? [c * SQ, s * SQ, -s * SQ, c * SQ] : [0, s, 0, c];
}

/** Middle of the body, from the middle of its base. */
export const startCentreY = (d) => d.y + ((d.flat ? DOMINO.t : DOMINO.h) * d.s) / 2;

/**
 * @param {object} RAPIER an initialised Rapier module
 * @param {{dominoes: object[], boxes: object[], balls: object[], occ: object}} scene
 */
export function createPhysics(RAPIER, scene) {
  const { dominoes, boxes, balls } = scene;
  const n = dominoes.length, total = n + balls.length;
  const world = new RAPIER.World({ x: 0, y: -PHYSICS.gravity, z: 0 });
  world.timestep = PHYSICS.step;

  const fixedBox = (b, friction) => world.createCollider(
    RAPIER.ColliderDesc.cuboid(b.hx, b.hy, b.hz).setTranslation(b.x, b.y, b.z)
      .setRotation({ x: 0, y: Math.sin((b.yaw ?? 0) / 2), z: 0, w: Math.cos((b.yaw ?? 0) / 2) }).setFriction(friction));
  fixedBox({ x: 0, y: -1, z: 0, hx: 400, hy: 1, hz: 400 }, PHYSICS.friction.floor);
  for (const b of boxes) fixedBox(b, PHYSICS.friction.floor);

  /** Poses as x, y, z, qx, qy, qz, qw: the last step and the one before, for smooth drawing. */
  const now = new Float32Array(total * 7), before = new Float32Array(total * 7), start = new Float32Array(total * 7);
  const bodies = new Array(total);
  const byHandle = new Map();
  const { w, h, t } = DOMINO;
  for (let i = 0; i < total; i++) {
    const d = i < n ? dominoes[i] : null, ball = d ? null : balls[i - n];
    const pose = d ? [d.x, startCentreY(d), d.z, ...startRotation(d)] : [ball.x, ball.y, ball.z, 0, 0, 0, 1];
    start.set(pose, i * 7);
    const desc = RAPIER.RigidBodyDesc.dynamic().setSleeping(true).setTranslation(pose[0], pose[1], pose[2])
      .setRotation({ x: pose[3], y: pose[4], z: pose[5], w: pose[6] });
    if (ball) desc.setAngularDamping(0.25).setCcdEnabled(true);
    const body = world.createRigidBody(desc);
    const shape = d
      ? RAPIER.ColliderDesc.cuboid((w * d.s) / 2, (h * d.s) / 2, (t * d.s) / 2).setFriction(PHYSICS.friction.domino).setRestitution(PHYSICS.restitution.domino).setDensity(d.light ? PHYSICS.density.tower : PHYSICS.density.domino)
      : RAPIER.ColliderDesc.ball(ball.r).setFriction(PHYSICS.friction.ball).setRestitution(PHYSICS.restitution.ball).setDensity(PHYSICS.density.ball);
    world.createCollider(shape, body);
    bodies[i] = body;
    byHandle.set(body.handle, i);
  }
  now.set(start);
  before.set(start);
  // New bodies wake up when they first touch the floor. Get that over with, then put the whole
  // build to sleep, so nothing costs time until it's hit.
  world.step();
  for (const body of bodies) body.sleep();

  const toppled = new Uint8Array(total), frozen = new Uint8Array(total), still = new Float32Array(total);
  let count = 0, awake = 0, time = 0;
  /** Bodies that moved in the last step, and every body that moved since the last draw. */
  let moving = new Set();
  const touched = new Set();
  const events = [];

  function freezeIfStill(i, body) {
    const v = body.linvel(), a = body.angvel(), f = PHYSICS.freeze;
    const s = dominoes[i].s;
    const slow = v.x * v.x + v.y * v.y + v.z * v.z < f.speed ** 2 * s && a.x * a.x + a.y * a.y + a.z * a.z < f.spin ** 2;
    still[i] = slow ? still[i] + PHYSICS.step : 0;
    if (still[i] > f.seconds) {
      frozen[i] = 1;
      body.setBodyType(RAPIER.RigidBodyType.Fixed, false);
    }
  }

  function thawAround(ball) {
    const p = bodies[ball].translation(), v = bodies[ball].linvel();
    if (Math.hypot(v.x, v.z) < 0.8) return;
    scene.occ.near(p.x, p.z, balls[ball - n].r + 1.4, (d) => {
      const i = d.index;
      if (i === undefined || !frozen[i]) return;
      frozen[i] = 0;
      still[i] = 0;
      bodies[i].setBodyType(RAPIER.RigidBodyType.Dynamic, true);
    });
  }
  dominoes.forEach((d, i) => { d.index = i; });

  function stepOnce() {
    for (const i of moving) for (let k = i * 7; k < i * 7 + 7; k++) before[k] = now[k];
    world.step();
    time += PHYSICS.step;
    awake = 0;
    const next = new Set();
    world.forEachActiveRigidBody((body) => {
      const i = byHandle.get(body.handle);
      if (i === undefined || frozen[i]) return;
      awake++;
      next.add(i);
      const p = body.translation(), q = body.rotation(), k = i * 7;
      now[k] = p.x; now[k + 1] = p.y; now[k + 2] = p.z;
      now[k + 3] = q.x; now[k + 4] = q.y; now[k + 5] = q.z; now[k + 6] = q.w;
      if (i >= n) return;
      if (!toppled[i]) {
        const dot = Math.abs(q.x * start[k + 3] + q.y * start[k + 4] + q.z * start[k + 5] + q.w * start[k + 6]);
        const moved = Math.abs(p.x - start[k]) + Math.abs(p.y - start[k + 1]) + Math.abs(p.z - start[k + 2]);
        if (dot < TOPPLED_HALF || moved > 0.8 * dominoes[i].s) {
          toppled[i] = 1;
          count++;
          events.push({ i, x: p.x, y: p.y, z: p.z, s: dominoes[i].s, time });
        }
      }
      if (toppled[i]) freezeIfStill(i, body);
    });
    for (let b = n; b < total; b++) if (next.has(b)) thawAround(b);
    // Bodies that just stopped need one more draw at their final pose.
    for (const i of moving) touched.add(i);
    for (const i of next) touched.add(i);
    moving = next;
  }

  return {
    n, total, now, before, start, toppled, events, touched,
    get count() { return count; },
    get moving() { return moving; },
    get awake() { return awake; },
    get time() { return time; },

    /** Tips domino i forward (dir 1) or backward (-1), like a fingertip on its top edge. */
    push(i, dir = 1) {
      const d = dominoes[i], body = bodies[i];
      if (toppled[i]) return;
      const spin = (PHYSICS.push * dir) / Math.sqrt(d.s);
      const fx = Math.sin(d.yaw), fz = Math.cos(d.yaw);
      body.wakeUp();
      body.setAngvel({ x: fz * spin, y: 0, z: -fx * spin }, true);
      body.setLinvel({ x: fx * spin * d.s * 0.5, y: 0, z: fz * spin * d.s * 0.5 }, true);
    },
    /** Rolls ball number b away with a flat velocity. */
    roll(b, vx, vz) {
      const body = bodies[n + b];
      body.wakeUp();
      body.setLinvel({ x: vx, y: 0, z: vz }, true);
    },
    step: stepOnce,
    /** True once nothing is moving. */
    get settled() { return awake === 0; },
    dispose() { world.free(); },
  };
}
