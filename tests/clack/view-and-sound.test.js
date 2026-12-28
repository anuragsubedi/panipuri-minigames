import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRig, eyeOf, framePoints, liftOver } from '../../games/clack/src/view/camera-rig.js';
import { createDirector } from '../../games/clack/src/view/director.js';
import { FURNITURE, rayToSolid, surfaceUnder } from '../../games/clack/src/room.js';
import { chooseVoices, placeSound } from '../../games/clack/src/audio/plan.js';
import { MATERIALS, SURFACES, crowd, roomEcho, strike } from '../../games/clack/src/audio/synth.js';

const RATE = 22050;

test('framing keeps every point on screen for phone and desktop shapes', () => {
  const pts = [[-20, 0, -5], [20, 0, 8], [25, 16, -10], [0, 3, 20]];
  for (const aspect of [0.46, 1, 2.16]) {
    const fov = 50, v = framePoints(pts, { aspect, fov, yaws: [0.3], pitch: 0.7 }), eye = eyeOf(v);
    const f = [v.x - eye[0], v.y - eye[1], v.z - eye[2]].map((a) => a / v.distance), r = [Math.cos(v.yaw), 0, -Math.sin(v.yaw)];
    const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]], t = Math.tan((fov * Math.PI) / 360);
    for (const q of pts) {
      const d = q.map((a, i) => a - eye[i]), dot = (a) => a[0] * d[0] + a[1] * d[1] + a[2] * d[2], w = dot(f);
      assert.ok(w > 0 && Math.abs(dot(r) / w) < t * aspect && Math.abs(dot(u) / w) < t, `${aspect} ${q}`);
    }
  }
});

test('the camera rises over furniture that blocks the view', () => {
  const f = FURNITURE.find((q) => q.id === 'shelf');
  const v = { x: f.x, y: 0, z: f.z + f.hz + 1.5, yaw: Math.PI, pitch: 0.2, distance: 14 };
  const up = liftOver(v), eye = eyeOf({ ...v, pitch: v.pitch + up });
  assert.ok(up > 0);
  assert.equal(rayToSolid([v.x, 0.6, v.z], [eye[0] - v.x, eye[1] - 0.6, eye[2] - v.z], 1, 0.3), Infinity);
});

test('zooming towards a point keeps it in place and within limits', () => {
  const rig = createRig({ x: 0, y: 0, z: 14, yaw: 0, pitch: 1, distance: 20 });
  rig.zoom(0.5, { x: 4, z: 14 });
  assert.deepEqual([rig.goal.x, rig.goal.distance], [2, 10]);
  rig.zoom(1e9);
  assert.ok(rig.goal.distance < 200);
});

test('the film camera cuts to a placed shot when the fall gets there', () => {
  const d = createDirector();
  d.reset({ x: 0, y: 0, z: 0, yaw: 0, s: 1 });
  const shot = { x: 0, y: 0, z: 20, yaw: 1, pitch: 0.4, distance: 6 };
  let cut = false;
  for (let i = 0; i < 300; i++) { const said = d.update(1 / 30, [{ x: 0, y: 0, z: i * 0.1, s: 1 }], { shots: [shot] }); if (said.cut && said.view.yaw === 1) cut = true; }
  assert.ok(cut);
});

test('near, hard knocks are louder; left is left', () => {
  const ear = { eye: [0, 5, 10], yaw: 0 }, at = (x, z, power) => placeSound({ x, y: 0, z, power, size: 1 }, ear);
  assert.ok(at(0, 0, 8).gain > at(0, 0, 3).gain && at(0, 0, 8).gain > at(0, -60, 8).gain);
  assert.ok(at(-9, 0, 5).pan < 0 && at(9, 0, 5).pan > 0);
});

test('a flood of knocks keeps the loudest and folds the rest into the crowd', () => {
  const { play, crowd: rest } = chooseVoices(Array.from({ length: 200 }, (_, i) => ({ gain: i / 200 })), 12);
  assert.equal(play.length, 12);
  assert.equal(play[0].gain, 199 / 200);
  assert.ok(rest > 1);
});

test('sounds are finite, end quietly and never clip', () => {
  for (const kind of [...Object.values(MATERIALS), ...Object.values(SURFACES)]) {
    const s = strike(kind, 2, RATE);
    assert.ok(s.every((v) => Number.isFinite(v) && Math.abs(v) <= 0.91));
    assert.ok(Math.abs(s.at(-1)) < 0.02);
  }
  assert.ok(crowd(MATERIALS.wood, RATE).every((v) => Math.abs(v) <= 1));
  assert.ok(roomEcho(RATE, 0).every(Number.isFinite));
});

test('surfaces are told apart', () => {
  const [big, , shelf] = FURNITURE;
  assert.deepEqual([surfaceUnder(big.x, big.top + 0.1, big.z), surfaceUnder(shelf.x, shelf.top + 0.1, shelf.z), surfaceUnder(2, 0.1, 13), surfaceUnder(-48, 0.1, 30), surfaceUnder(2, 5, 13)], ['table', 'shelf', 'rug', 'floor', 'ramp']);
});
