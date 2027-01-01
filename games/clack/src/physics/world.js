/**
 * The real-physics side: every domino that moves is a rigid body in Rapier.
 *
 * A body only exists while it can matter. Standing dominoes join the simulation just before the
 * falling front reaches them, and fallen ones are fixed in place once still and dropped once the
 * front is gone. So the cost follows the moving front, not the size of the build. No DOM.
 */
import { DOMINO, PHYSICS } from '../config.js';
import { ROOM, solids } from '../room.js';

const SQ = Math.SQRT1_2;
/** cos(half of the toppled tilt), compared with the turn away from the starting pose. */
const TOPPLED_HALF = Math.cos(Math.acos(PHYSICS.toppledCos) / 2);
const WAITING = 0, LIVE = 1, RESTING = 2, GONE = 3;
const CELL = 2;

/** Starting rotation of a domino as [x, y, z, w]: yaw, then tipped forward if it starts lying flat. */
export function startRotation(d) {
  const s = Math.sin(d.yaw / 2), c = Math.cos(d.yaw / 2);
  return d.flat ? [c * SQ, s * SQ, -s * SQ, c * SQ] : [0, s, 0, c];
}

/** Middle of the body, from the middle of its base. */
export const startCentreY = (d) => d.y + ((d.flat ? DOMINO.t : DOMINO.h) * d.s) / 2;

/** Flattens a scene into plain arrays that can cross to a worker. */
export function packScene({ dominoes, boxes, balls }) {
  const d = new Float32Array(dominoes.length * 7), b = new Float32Array(boxes.length * 7), r = new Float32Array(balls.length * 4);
  dominoes.forEach((q, i) => d.set([q.x, q.y, q.z, q.yaw, q.s, q.flat ? 1 : 0, q.mass ?? 1], i * 7));
  boxes.forEach((q, i) => b.set([q.x, q.y, q.z, q.yaw, q.hx, q.hy, q.hz], i * 7));
  balls.forEach((q, i) => r.set([q.x, q.y, q.z, q.r], i * 4));
  return { dominoes: d, boxes: b, balls: r };
}

/** Starting poses (x, y, z, qx, qy, qz, qw per body) of a packed scene. */
export function startPoses(packed) {
  const n = packed.dominoes.length / 7, m = packed.balls.length / 4;
  const out = new Float32Array((n + m) * 7);
  for (let i = 0; i < n; i++) {
    const [x, y, z, yaw, s, flags] = packed.dominoes.subarray(i * 7, i * 7 + 6), d = { y, yaw, s, flat: flags & 1 };
    out.set([x, startCentreY(d), z, ...startRotation(d)], i * 7);
  }
  for (let i = 0; i < m; i++) out.set([packed.balls[i * 4], packed.balls[i * 4 + 1], packed.balls[i * 4 + 2], 0, 0, 0, 1], (n + i) * 7);
  return out;
}

/**
 * @param {object} RAPIER an initialised Rapier module
 * @param {{dominoes: Float32Array, boxes: Float32Array, balls: Float32Array}} packed from packScene
 */
export function createPhysics(RAPIER, packed) {
  const src = packed.dominoes, n = src.length / 7, nb = packed.balls.length / 4, total = n + nb;
  const boxes = packed.boxes, kb = boxes.length / 7;
  const world = new RAPIER.World({ x: 0, y: -PHYSICS.gravity, z: 0 });
  let dt = PHYSICS.step;
  world.timestep = dt;

  const fixedBox = (x, y, z, yaw, hx, hy, hz) => world.createCollider(
    RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z)
      .setRotation({ x: 0, y: Math.sin(yaw / 2), z: 0, w: Math.cos(yaw / 2) }).setFriction(PHYSICS.friction.floor));
  fixedBox(0, -1, 0, 0, 400, 1, 400);
  for (const [x, z, hx, hz] of [[ROOM.hx + 1, 0, 1, 99], [-ROOM.hx - 1, 0, 1, 99], [0, ROOM.hz + 1, 99, 1], [0, -ROOM.hz - 1, 99, 1]]) fixedBox(x, 40, z, 0, hx, 40, hz);
  for (const b of solids()) fixedBox(b.x, b.y, b.z, 0, b.hx, b.hy, b.hz);

  /** The last step's poses and the one before, for smooth drawing. */
  const start = startPoses(packed), now = start.slice(), before = start.slice();
  const bodies = new Array(total), byHandle = new Map();
  const state = new Uint8Array(total), toppled = new Uint8Array(total), stirred = new Uint8Array(total), boxed = new Uint8Array(kb);
  const still = new Float32Array(total), quietUntil = new Float32Array(total), seen = new Float32Array(total * 2).fill(1e9), speeds = new Float32Array(total * 6);
  const size = (i) => (i < n ? src[i * 7 + 4] : packed.balls[(i - n) * 4 + 3]);

  const cells = new Map(), boxCells = new Map();
  let largest = 1;
  const cellOf = (x, z) => Math.floor(x / CELL) * 4096 + Math.floor(z / CELL);
  const file = (map, x, z, i) => { const k = cellOf(x, z), list = map.get(k); if (list) list.push(i); else map.set(k, [i]); };
  for (let i = 0; i < n; i++) { file(cells, src[i * 7], src[i * 7 + 2], i); largest = Math.max(largest, src[i * 7 + 4]); }
  for (let i = 0; i < kb; i++) file(boxCells, boxes[i * 7], boxes[i * 7 + 2], i);
  const around = (map, x, z, r, visit) => {
    for (let a = Math.floor((x - r) / CELL); a <= Math.floor((x + r) / CELL); a++) for (let b = Math.floor((z - r) / CELL); b <= Math.floor((z + r) / CELL); b++) {
      const list = map.get(a * 4096 + b);
      if (list) for (const i of list) visit(i);
    }
  };

  function addBody(i) {
    const k = i * 7, fixed = state[i] === GONE;
    const desc = (fixed ? RAPIER.RigidBodyDesc.fixed() : RAPIER.RigidBodyDesc.dynamic())
      .setTranslation(now[k], now[k + 1], now[k + 2]).setRotation({ x: now[k + 3], y: now[k + 4], z: now[k + 5], w: now[k + 6] });
    if (i >= n) desc.setAngularDamping(PHYSICS.roll.free).setCcdEnabled(true);
    const body = world.createRigidBody(desc), s = size(i), { friction: f, density: q, restitution: e } = PHYSICS;
    world.createCollider(i < n
      ? RAPIER.ColliderDesc.cuboid((DOMINO.w * s) / 2, (DOMINO.h * s) / 2, (DOMINO.t * s) / 2).setFriction(f.domino).setRestitution(e.domino).setDensity(src[i * 7 + 6] * q.domino)
      : RAPIER.ColliderDesc.ball(s).setFriction(f.ball).setRestitution(e.ball).setDensity(q.ball), body);
    bodies[i] = body;
    byHandle.set(body.handle, i);
    state[i] = fixed ? RESTING : LIVE;
    if (fixed) resting.push(i);
  }

  /** Brings everything within reach of body i into the simulation. */
  function meet(i, x, y, z) {
    const s = size(i), reach = (i < n ? 1.2 * s : s) + 0.7;
    around(cells, x, z, reach + largest * 0.3, (j) => {
      if (state[j] !== WAITING && state[j] !== GONE) return;
      const k = j * 7, sj = src[j * 7 + 4];
      if (Math.hypot(now[k] - x, now[k + 2] - z) < reach + 0.3 * sj && Math.abs(now[k + 1] - y) < 1.4 * s + sj + 0.6) addBody(j);
    });
    around(boxCells, x, z, reach + 1, (j) => {
      if (boxed[j]) return;
      boxed[j] = 1;
      fixedBox(...boxes.subarray(j * 7, j * 7 + 7));
    });
  }

  const resting = [];
  // Stacks and balls hold each other up, so they join together at the start, settle, and sleep until hit.
  const early = [];
  for (let i = 0; i < total; i++) if (i >= n || src[i * 7 + 6] < 1) early.push(i);
  for (const i of early) { addBody(i); around(boxCells, now[i * 7], now[i * 7 + 2], 2, (j) => { if (!boxed[j]) { boxed[j] = 1; fixedBox(...boxes.subarray(j * 7, j * 7 + 7)); } }); }
  if (early.length) { world.step(); for (const i of early) bodies[i].sleep(); }

  let count = 0, active = 0, time = 0, calm = 0;
  /** Bodies that moved in the last step, and every body that moved since the last draw. */
  let moving = new Set();
  const touched = new Set();
  /** {i, x, y, z, s, time} for each domino that falls; {i, x, y, z, power, flat} for each knock worth hearing. */
  const falls = [], knocks = [];

  function rest(i) {
    state[i] = RESTING;
    bodies[i].setBodyType(RAPIER.RigidBodyType.Fixed, false);
    resting.push(i);
    const a = cellOf(start[i * 7], start[i * 7 + 2]), k = i * 7;
    if (cellOf(now[k], now[k + 2]) !== a) file(cells, now[k], now[k + 2], i);
  }
  function wake(i) {
    if (state[i] !== RESTING) return;
    state[i] = LIVE;
    still[i] = 0;
    bodies[i].setBodyType(RAPIER.RigidBodyType.Dynamic, true);
  }
  function forgetOldest() {
    while (resting.length > PHYSICS.keepResting) {
      const i = resting.shift();
      if (state[i] !== RESTING) continue;
      byHandle.delete(bodies[i].handle);
      world.removeRigidBody(bodies[i]);
      bodies[i] = undefined;
      state[i] = GONE;
    }
  }

  function stepOnce() {
    for (const i of moving) for (let k = i * 7; k < i * 7 + 7; k++) before[k] = now[k];
    world.step();
    time += dt;
    active = 0;
    const next = new Set(), arrivals = [];
    world.forEachActiveRigidBody((body) => {
      const i = byHandle.get(body.handle);
      if (i === undefined || state[i] !== LIVE) return;
      const v = body.linvel(), w = body.angvel(), s = size(i);
      const vv = v.x * v.x + v.y * v.y + v.z * v.z, ww = w.x * w.x + w.y * w.y + w.z * w.z;
      if (!stirred[i]) {
        if (vv < 0.02 && ww < 0.02) return;
        stirred[i] = 1;
      }
      active++;
      next.add(i);
      const p = body.translation(), q = body.rotation(), k = i * 7;
      now[k] = p.x; now[k + 1] = p.y; now[k + 2] = p.z;
      now[k + 3] = q.x; now[k + 4] = q.y; now[k + 5] = q.z; now[k + 6] = q.w;
      if (Math.abs(p.x - seen[i * 2]) + Math.abs(p.z - seen[i * 2 + 1]) > 0.35) { seen[i * 2] = p.x; seen[i * 2 + 1] = p.z; arrivals.push(i); }

      // A knock is a sudden change of speed that gravity can't explain.
      const m = i * 6, jolt = Math.hypot(v.x - speeds[m], v.y - speeds[m + 1] + PHYSICS.gravity * dt, v.z - speeds[m + 2])
        + 0.35 * s * Math.hypot(w.x - speeds[m + 3], w.y - speeds[m + 4], w.z - speeds[m + 5]);
      speeds[m] = v.x; speeds[m + 1] = v.y; speeds[m + 2] = v.z; speeds[m + 3] = w.x; speeds[m + 4] = w.y; speeds[m + 5] = w.z;
      if (jolt > PHYSICS.knock.least && time > quietUntil[i]) {
        quietUntil[i] = time + PHYSICS.knock.gap;
        // How far the long edge has tipped tells a slap on a surface from a tap on a neighbour.
        const upright = Math.abs(1 - 2 * (q.x * q.x + q.z * q.z));
        knocks.push({ i, x: p.x, y: p.y, z: p.z, power: jolt, flat: i >= n || upright < 0.45 });
      }
      if (i >= n) { body.setAngularDamping(vv < PHYSICS.roll.speed ** 2 ? PHYSICS.roll.damping : PHYSICS.roll.free); return; }
      if (!toppled[i]) {
        const dot = Math.abs(q.x * start[k + 3] + q.y * start[k + 4] + q.z * start[k + 5] + q.w * start[k + 6]);
        const moved = Math.abs(p.x - start[k]) + Math.abs(p.y - start[k + 1]) + Math.abs(p.z - start[k + 2]);
        if (dot < TOPPLED_HALF || moved > 0.45 * s) { toppled[i] = 1; count++; falls.push({ i, x: p.x, y: p.y, z: p.z, s, time }); }
      }
      if (toppled[i]) {
        const f = PHYSICS.freeze;
        still[i] = vv < f.speed ** 2 * s && ww < f.spin ** 2 ? still[i] + dt : 0;
        if (still[i] > f.seconds) rest(i);
      }
    });
    for (const i of arrivals) meet(i, now[i * 7], now[i * 7 + 1], now[i * 7 + 2]);
    // A rolling ball can still push dominoes that have come to rest.
    for (let b = n; b < total; b++) {
      if (!next.has(b) || Math.hypot(speeds[b * 6], speeds[b * 6 + 2]) < 0.8) continue;
      const x = now[b * 7], z = now[b * 7 + 2], r = size(b) + 1.2;
      around(cells, x, z, r, (j) => { if (state[j] === RESTING && Math.hypot(now[j * 7] - x, now[j * 7 + 2] - z) < r) wake(j); });
    }
    forgetOldest();
    // Bodies that just stopped need one more draw at their final pose.
    for (const i of moving) touched.add(i);
    for (const i of next) touched.add(i);
    moving = next;
    calm = active ? 0 : calm + dt;
  }

  return {
    n, total, now, before, start, toppled, falls, knocks, touched,
    get count() { return count; },
    get moving() { return moving; },
    get awake() { return active; },
    get bodies() { return byHandle.size; },
    get time() { return time; },
    get dt() { return dt; },
    /** Longer steps cost half as much and still carry a chain; used when a device can't keep up. */
    set dt(v) { dt = v; world.timestep = v; },

    /** Tips domino i forward (dir 1) or backward (-1), like a fingertip on its top edge. */
    push(i, dir = 1) {
      if (toppled[i]) return;
      if (state[i] === WAITING) addBody(i);
      const k = i * 7, yaw = src[i * 7 + 3], s = size(i), body = bodies[i];
      meet(i, now[k], now[k + 1], now[k + 2]);
      const spin = (PHYSICS.push * dir) / Math.sqrt(s), fx = Math.sin(yaw), fz = Math.cos(yaw);
      body.wakeUp();
      body.setAngvel({ x: fz * spin, y: 0, z: -fx * spin }, true);
      body.setLinvel({ x: fx * spin * s * 0.5, y: 0, z: fz * spin * s * 0.5 }, true);
      calm = 0;
    },
    step: stepOnce,
    /** True once nothing is moving. */
    get settled() { return calm > 0.12; },
    dispose() { world.free(); },
  };
}
