import test from 'node:test';
import assert from 'node:assert/strict';
import { createLauncher } from '../../games/orbit/src/ui/launcher.js';

test('pinch follows its midpoint, capture loss cancels and the next drag launches', () => {
  const canvas = Object.assign(new EventTarget(), {
    getBoundingClientRect: () => ({ left: 10, top: 20 }),
    setPointerCapture() {},
    classList: { add() {}, remove() {} },
  });
  const zooms = [], launches = [], active = [];
  const cleanup = createLauncher(canvas, {
    minDragPx: 4, wheelPerPixel: 0.01,
    toWorld: (x, y) => [x, y], hitTest: () => null,
    onSelect: () => assert.fail('unexpected tap'), onAim() {},
    onLaunch: aim => launches.push(aim),
    onZoom: (...args) => zooms.push(args),
    onPinch: value => active.push(value),
  });
  function send(type, pointerId, clientX) {
    canvas.dispatchEvent(Object.assign(new Event(type), { pointerId, clientX, clientY: 80 }));
  }
  send('pointerdown', 1, 20);
  send('pointerdown', 2, 60);
  send('pointermove', 2, 100);
  assert.deepEqual(zooms, [[0.5, [30, 60], [50, 60]]]);
  send('lostpointercapture', 2);
  assert.equal(active.at(-1), false);
  send('pointerup', 1);
  send('pointerdown', 3, 20);
  send('pointermove', 3, 40);
  send('pointercancel', 3);
  send('pointerdown', 4, 30);
  send('pointermove', 4, 60);
  send('pointerup', 4);
  assert.deepEqual(launches, [{ start: [20, 60], end: [50, 60] }]);
  cleanup();
});
