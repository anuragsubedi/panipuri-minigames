import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MODES, dragDoes, tapDoes } from '../../games/clack/src/input/modes.js';
import { placeInView } from '../../games/clack/src/ui/fit-page.js';
import { createRig, eyeOf } from '../../games/clack/src/view/camera-rig.js';
import { decodeLayout, encodeLayout } from '../../games/clack/src/layout/codec.js';
import { expandLayout } from '../../games/clack/src/layout/expand.js';
import * as P from '../../games/clack/src/layout/pieces.js';
import { pushAt, pushes, stoppedAt, surprise } from '../../games/clack/src/layout/start.js';
import { landing } from '../../games/clack/src/room.js';

const PHONE = { width: 390, height: 760, fov: 60 };

test('view can never reach a build or start a fall', () => {
  for (const playing of [true, false]) for (const tool of ['select', 'place', 'draw', 'erase', 'shape']) for (const picked of [null, 'p1']) for (const under of [null, 'p1', 'p2']) {
    assert.equal(dragDoes('view', { playing, tool, picked, under }), 'camera');
    assert.equal(tapDoes('view', { playing, tool }), 'nothing');
  }
});

test('in the sandbox only the build that was picked first is carried', () => {
  const now = (picked, under) => dragDoes('sandbox', { playing: false, tool: 'select', picked, under });
  assert.deepEqual([now(null, 'a'), now('a', 'b'), now('a', null), now('a', 'a')], ['camera', 'camera', 'camera', 'piece']);
});

test('nothing edits while dominoes fall', () => {
  for (const mode of Object.keys(MODES)) assert.equal(dragDoes(mode, { playing: true, tool: 'draw', picked: 'a', under: 'a' }), 'camera');
});

test('taps and drags never do the same job', () => {
  const now = { playing: false, picked: null, under: 'a' };
  assert.deepEqual(['select', 'place', 'draw', 'erase'].map((tool) => [dragDoes('sandbox', { ...now, tool }), tapDoes('sandbox', { ...now, tool })]),
    [['camera', 'pick'], ['camera', 'place'], ['draw', 'remind'], ['erase', 'nothing']]);
});

const st = P.DEFAULT_STYLE;
const a = P.makePath([[-10, 14], [-2, 14]], st), apart = P.makePath([[-10, 20], [6, 20]], st);

test('topple pushes one domino, and never starts pieces that do not touch', () => {
  assert.deepEqual(pushes([a, apart], expandLayout([a, apart])), [0]);
});

test('the push goes to the exact domino that was chosen, and survives a link', async () => {
  const scene = expandLayout([a, apart]), index = scene.first.get(apart.id) + 7, marked = pushAt([a, apart], scene, index);
  assert.deepEqual(pushes(marked, scene), [index]);
  const back = (await decodeLayout(await encodeLayout({ pieces: marked, shots: [], theme: '' }))).pieces;
  assert.deepEqual(pushes(back, expandLayout(back)), [index]);
  // Moving the push leaves no second one behind.
  assert.deepEqual(pushes(pushAt(marked, scene, 3), scene), [3]);
});

test('the arrow marks the standing domino nearest to where the chain broke', () => {
  const list = [0, 1, 2, 5, 6].map((x) => ({ x, y: 0, z: 0 }));
  assert.equal(stoppedAt(list, [1, 1, 1, 0, 0], list[2]), 3);
  assert.equal(stoppedAt(list, [1, 1, 1, 1, 1], list[4]), -1);
});

test('a surprise always fits and always has a start', () => {
  for (let k = 0; k < 40; k++) {
    let n = 0;
    const pieces = surprise(P, () => ((k * 0.137 + n++ * 0.311) % 1)), scene = expandLayout(pieces);
    assert.equal(scene.skipped, 0);
    assert.equal(pushes(pieces, scene).length, 1);
  }
});

test('the spot under the finger stays under it while dragging', () => {
  for (const height of [0, 15.6]) for (const yaw of [0, 1.1, -2.4]) {
    const rig = createRig({ x: 2, y: 0, z: 13, yaw, pitch: 0.8, distance: 40 });
    const held = rig.under(PHONE, 200, 420, height);
    for (let i = 1; i <= 12; i++) rig.carry(held, PHONE, 200 + i * 4, 420 - i * 6);
    const now = rig.under(PHONE, 248, 348, height);
    assert.ok(Math.hypot(now.x - held.x, now.z - held.z) < 0.02);
  }
});

test('twisting turns about the fingers, not the middle of the screen', () => {
  const rig = createRig({ x: 0, y: 0, z: 10, yaw: 0.3, pitch: 0.9, distance: 30 });
  const spot = rig.under(PHONE, 90, 500);
  rig.orbitAbout(0.4, spot);
  const now = rig.under(PHONE, 90, 500);
  assert.ok(Math.hypot(now.x - spot.x, now.z - spot.z) < 0.01);
});

test('settling on a tabletop does not move the picture', () => {
  const rig = createRig({ x: 25, y: 0, z: -20, yaw: 0, pitch: 0.8, distance: 60 });
  const before = eyeOf(rig.goal);
  rig.settle(landing);
  assert.ok(rig.goal.y > 15);
  eyeOf(rig.goal).forEach((v, i) => assert.ok(Math.abs(v - before[i]) < 0.01));
});

test('a zoomed page is scaled back so the game fills the screen', () => {
  const page = { width: 390, height: 760 };
  assert.deepEqual(placeInView(page, { scale: 1, offsetLeft: 0, offsetTop: 0, height: 760 }), { x: 0, y: 0, scale: 1, keyboard: 0 });
  assert.deepEqual(placeInView(page, { scale: 2, offsetLeft: 60, offsetTop: 100, height: 380 }), { x: 60, y: 100, scale: 0.5, keyboard: 0 });
  // Zoomed and with the keyboard up at the same time.
  assert.deepEqual(placeInView(page, { scale: 2, offsetLeft: 0, offsetTop: 0, height: 230 }), { x: 0, y: 0, scale: 0.5, keyboard: 300 });
});

test('text boxes are at least 16px and the page forbids zooming', () => {
  const css = readFileSync('games/clack/styles/app.css', 'utf8'), html = readFileSync('games/clack/index.html', 'utf8');
  assert.ok(+/\.field \{[^}]*font-size: (\d+)px/.exec(css)[1] >= 16);
  assert.match(html, /minimum-scale=1, maximum-scale=1/);
});

test('in the tutorial tools work, but lines stay put and nothing can be pushed twice', () => {
  const now = { playing: false, picked: 'a', under: 'a' };
  assert.deepEqual(['select', 'place', 'draw', 'erase'].map((tool) => [dragDoes('learn', { ...now, tool }), tapDoes('learn', { ...now, tool })]), [['camera', 'pick'], ['camera', 'place'], ['draw', 'remind'], ['erase', 'nothing']]);
  assert.equal(dragDoes('learn', { ...now, playing: true, tool: 'draw' }), 'camera');
  assert.equal(tapDoes('learn', { playing: true, tool: 'select' }), 'nothing');
});
