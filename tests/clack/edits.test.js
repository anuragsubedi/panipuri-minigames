import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as RAPIER from '../../games/clack/vendor/rapier.js';
import { decodeLayout, encodeLayout } from '../../games/clack/src/layout/codec.js';
import { bend, erase, fillGap, handlesOf, heightIn, joinLine, lift, looseEnds, placeOne, putBack, raise, reachFloor } from '../../games/clack/src/layout/edits.js';
import { expandLayout } from '../../games/clack/src/layout/expand.js';
import { steady, untangle } from '../../games/clack/src/layout/path.js';
import * as P from '../../games/clack/src/layout/pieces.js';
import { pushAt, pushes, stoppedAt } from '../../games/clack/src/layout/start.js';
import { createRunner } from '../../games/clack/src/physics/runner.js';
import { createTrace } from '../../games/clack/src/physics/trace.js';
import { packScene, startPoses } from '../../games/clack/src/physics/world.js';

await RAPIER.init();
const st = P.DEFAULT_STYLE;

function fall(pieces, seconds = 40) {
  const scene = expandLayout(pieces), runner = createRunner(RAPIER, packScene(scene), pushes(pieces, scene).map((i) => ({ i, dir: 1 })));
  const toppled = new Uint8Array(scene.dominoes.length);
  let out, last = null;
  for (let t = 0; t < seconds; t += 1 / 30) {
    out = runner.advance(1 / 30);
    for (let k = 0; k < out.falls.length; k += 5) { toppled[out.falls[k]] = 1; last = out.falls[k]; }
    if (out.settled && t > 0.5) break;
  }
  runner.dispose();
  return { n: scene.dominoes.length, count: out.count, toppled, last, scene };
}
const falls = (pieces, why) => { const { n, count } = fall(pieces); assert.equal(count, n, why); return n; };
const mineOf = (built, id) => built.dominoes.filter((d) => d.piece === id);

/** Taps one domino after another, each beside the last. */
function tapAlong(steps, height = 0) {
  let pieces = placeOne([], expandLayout([]), { x: -4, z: 14 }, st, { height: 0, heading: Math.PI / 2 }).pieces;
  let way = Math.PI / 2;
  for (const turn of steps) {
    const built = expandLayout(pieces), from = built.dominoes[built.dominoes.length - 1];
    way += turn;
    const next = placeOne(pieces, built, { x: from.x + Math.sin(way) * 0.8, z: from.z + Math.cos(way) * 0.8, from }, st, { height });
    assert.ok(next, 'there is room');
    pieces = next.pieces;
  }
  return pieces;
}

test('taps beside the last domino make a chain that falls, straight and round a bend', () => {
  assert.equal(falls(tapAlong(Array(9).fill(0))), 10);
  assert.equal(falls(tapAlong([0, 0, 0.4, 0.4, 0.4, 0, 0, -0.4, -0.4, 0])), 11);
});

test('raised taps climb one stair at a time, stand on something, and still fall', () => {
  const pieces = tapAlong(Array(16).fill(0), 2), built = expandLayout(pieces);
  const ys = built.dominoes.map((d) => d.y);
  assert.ok(Math.abs(ys[ys.length - 1] - 2) < 1e-6);
  for (let i = 1; i < ys.length; i++) assert.ok(ys[i] - ys[i - 1] < 0.18);
  for (const d of built.dominoes) if (d.y > 0) assert.ok(built.boxes.some((b) => b.kind === 'deck' && Math.hypot(b.x - d.x, b.z - d.z) < 0.01 && Math.abs(b.y + b.hy - d.y) < 1e-6));
  falls(pieces);
});

test('a tap where a domino already stands is refused', () => {
  const pieces = [P.makePath([[-4, 14], [4, 14]], st)], built = expandLayout(pieces);
  const at = built.dominoes[8];
  assert.equal(placeOne(pieces, built, { x: at.x, z: at.z }, st, { heading: at.yaw }), null);
});

test('tapping past the end of a line makes it longer', () => {
  const pieces = [P.makePath([[-4, 14], [4, 14]], st)], built = expandLayout(pieces), from = built.dominoes[built.dominoes.length - 1];
  const next = placeOne(pieces, built, { x: from.x + 0.9, z: from.z, from }, st, {});
  assert.equal(falls(next.pieces), built.dominoes.length + 1);
});

test('tapping any domino of a line adds to the end it faces', () => {
  const pieces = [P.makePath([[-4, 14], [4, 14]], st)], built = expandLayout(pieces), from = built.dominoes[6];
  const next = placeOne(pieces, built, { x: from.x, z: from.z, from }, st, {}), scene = expandLayout(next.pieces);
  assert.ok(scene.dominoes[scene.dominoes.length - 1].x > 4.4);
  falls(next.pieces);
});

test('erasing the middle of a line leaves the rest exactly where and as it was', () => {
  const line = P.makePath([[-8, 10], [-3, 16], [2, 11], [8, 17]], st), built = expandLayout([line]);
  const gone = new Set([14, 15, 16]), pieces = erase([line], built, gone), after = expandLayout(pieces);
  assert.equal(pieces.length, 2);
  const left = built.dominoes.filter((_, i) => !gone.has(i));
  assert.equal(after.dominoes.length, left.length);
  left.forEach((d, i) => {
    const e = after.dominoes[i];
    assert.ok(Math.hypot(d.x - e.x, d.z - e.z) < 0.05, `domino ${i} moved`);
    assert.equal(e.c1, d.c1);
  });
});

test('erasing at an end shortens a line, and a lone survivor stays one domino', () => {
  const line = P.makePath([[-3, 14], [3, 14]], st), built = expandLayout([line]), n = built.dominoes.length;
  const short = erase([line], built, new Set([0, 1]));
  assert.equal(short.length, 1);
  falls(short);
  const alone = erase([line], built, new Set([...Array(n).keys()].slice(1)));
  assert.equal(alone[0].type, 'one');
  assert.deepEqual(erase([line], built, new Set(Array(n).keys())), []);
});

test('nothing is left floating when part of a stack or tower is erased', () => {
  for (const p of [P.makeStack('pyramid', 0, 14, st, 5), P.makeStack('wall', 0, 14, st, 4), P.makeTower(0, 14, st.color)]) {
    const built = expandLayout([p]), high = built.dominoes.reduce((a, d) => (d.y > a.y ? d : a)), low = built.dominoes.reduce((a, d, i) => (d.y < 0.05 && Math.hypot(d.x - high.x, d.z - high.z) < Math.hypot(built.dominoes[a].x - high.x, built.dominoes[a].z - high.z) ? i : a), 0);
    const after = expandLayout(erase([p], built, new Set([low])));
    assert.ok(after.dominoes.length < built.dominoes.length - 1, p.type);
    for (const d of after.dominoes) {
      if (d.y < 0.05) continue;
      const under = after.dominoes.filter((o) => Math.abs(o.y + (o.flat ? 0.16 : 1) - d.y) < 0.06 && Math.hypot(o.x - d.x, o.z - d.z) < 0.62).length;
      const before = built.dominoes.filter((o) => Math.abs(o.y + (o.flat ? 0.16 : 1) - d.y) < 0.06 && Math.hypot(o.x - d.x, o.z - d.z) < 0.62).length;
      assert.equal(under, before);
    }
  }
});

test('the push stays on its domino when others are erased', () => {
  const line = P.makePath([[-6, 14], [6, 14]], st), built = expandLayout([line]);
  const marked = pushAt([line], built, 18), after = erase(marked, built, new Set([4, 5]));
  const scene = expandLayout(after), at = scene.dominoes[pushes(after, scene)[0]];
  assert.ok(Math.hypot(at.x - built.dominoes[18].x, at.z - built.dominoes[18].z) < 0.05);
});

test('erased, raised and single dominoes survive a link', async () => {
  const line = P.makePath([[-8, 14], [8, 14]], st), field = P.makePicture('smile', 0, -2);
  let pieces = [line, field, P.makeOne(12, 20, 0.3, 2, st, 5)];
  pieces = pieces.map((p) => (p === line ? lift(p, null, 1) : p));
  pieces = erase(pieces, expandLayout(pieces), new Set([10, 11, 80, 81]));
  const back = (await decodeLayout(await encodeLayout({ pieces, shots: [], theme: '' }))).pieces;
  const key = (list) => expandLayout(list).dominoes.map((d) => [d.x, d.y, d.z, d.c1, d.c2].join());
  assert.deepEqual(key(back), key(pieces));
});

test('a line drawn from one end to another joins both and falls as one', () => {
  for (const [bx, bz, tilt] of [[6, 14, 0], [6, 20, 1.2], [4, 9, -0.9]]) {
    const a = P.makePath([[-12, 14], [-4, 14]], st), b = P.makePath([[bx, bz], [bx + Math.cos(tilt) * 8, bz + Math.sin(tilt) * 8]], st);
    const built = expandLayout([a, b]);
    // A finger starts and stops near the ends, not on them.
    const stroke = steady(Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [-3.3 + (bx - 0.7 + 3.3) * u, 14.6 + (bz + 0.5 - 14.6) * (u * u * (3 - 2 * u))]; }));
    const { pts, join } = joinLine(stroke, looseEnds([a, b], built), st);
    assert.equal(join, 3);
    falls([a, b, { ...P.makePath(raise(pts, 0, join), st), join }], `to ${bx},${bz}`);
  }
});

test('a raised line meets a low one with stairs at both ends', () => {
  const a = P.makePath([[-14, 14], [-8, 14]], st), b = P.makePath([[10, 14], [16, 14]], st), built = expandLayout([a, b]);
  const { pts } = joinLine([[-7.6, 14], [0, 14], [9.6, 14]], looseEnds([a, b], built), st);
  const line = { ...P.makePath(raise(pts, 2, 3), st), join: 3 }, pieces = [a, b, line];
  assert.ok(Math.max(...mineOf(expandLayout(pieces), line.id).map((d) => d.y)) > 1.5);
  falls(pieces);
});

test('a line drawn off either table and stopped short loops down to the floor and falls', () => {
  for (const pts of [[[20, -12], [20, 6]], [[36, -10], [48, -10]], [[36, -10], [46, -10]], [[-30, 13], [-30, 24]], [[10, -14], [2, -14]], [[14, -8], [9, 2]]]) {
    const { piece, high } = reachFloor(P.makePath(pts, st), expandLayout([])), built = expandLayout([piece]), ys = built.dominoes.map((d) => d.y);
    assert.equal(high, false, String(pts));
    assert.ok(ys[0] > 8 && ys[ys.length - 1] < 0.4);
    falls([piece], String(pts));
  }
});

test('a line that begins on the floor right beside a table gets stairs up', () => {
  const { piece } = reachFloor(P.makePath([[-14, 14], [-30, 14]], st), expandLayout([])), ys = expandLayout([piece]).dominoes.map((d) => d.y);
  assert.ok(ys[0] < 0.4 && ys[ys.length - 1] > 8);
  falls([piece]);
});

test('a line left hanging in 0.3 can be carried on from its end, by drawing or by tapping', () => {
  const old = P.makePath([[20, -12], [20, 6]], st), built = expandLayout([old]), end = looseEnds([old], built).find((e) => e.z > 0);
  assert.ok(end.y > 8, 'it hangs');
  const { pts, join } = joinLine([[20, 6], [20, 9], [16, 14], [8, 16]], [], st, { from: end, to: null });
  const line = { ...P.makePath(raise(pts, 0, join), st), join }, next = expandLayout([old, line]), first = mineOf(next, line.id)[0];
  assert.ok(Math.abs(first.y - end.y) < 0.35, `${first.y} after ${end.y}`);
  const { piece, high } = reachFloor(line, built);
  assert.equal(high, false);
  falls([old, piece]);
  let pieces = [old];
  for (let i = 0; i < 6; i++) { const b = expandLayout(pieces), from = b.dominoes[b.dominoes.length - 1]; pieces = placeOne(pieces, b, { x: from.x, z: from.z, from }, st, {}).pieces; }
  const ys = expandLayout(pieces).dominoes.map((d) => d.y).slice(-6);
  assert.ok(ys[0] < end.y && ys[0] > end.y - 0.31 && ys[5] > 5);
  falls(pieces);
});

test('a line from the floor climbs to join an end in the air', () => {
  const high = lift(P.makePath([[0, 14], [8, 14]], st), null, 3), built = expandLayout([high]), end = looseEnds([high], built).find((e) => e.x < 1);
  const { pts, join } = joinLine([[-16, 14], [-1, 14]], [], st, { from: null, to: end });
  falls([{ ...P.makePath(raise(pts, 0, join), st), join }, high]);
});

test('no Fill is offered where stairs would be too steep', () => {
  const up = lift(P.makePath([[-8, 14], [0, 14]], st), null, 8), low = P.makePath([[2, 14], [8, 14]], st), built = expandLayout([up, low]), n = mineOf(built, up.id).length;
  assert.equal(fillGap([up, low], built, n - 1, n), null);
});

test('pulling a handle bends the line there and leaves the far end alone', () => {
  const line = P.makePath([[-10, 14], [10, 14]], st), built = expandLayout([line]), mine = mineOf(built, line.id), hs = handlesOf(mine);
  const bent = bend(line, mine, hs[1].f, hs[1].f, [0, 3]), after = mineOf(expandLayout([bent]), bent.id);
  assert.ok(Math.max(...after.map((d) => d.z)) > 16);
  assert.ok(Math.hypot(after[after.length - 1].x - 10, after[after.length - 1].z - 14) < 0.05);
  falls([bent]);
});

test('raising one end makes a ramp that falls both ways', () => {
  const line = P.makePath([[-10, 14], [10, 14]], st), mine = mineOf(expandLayout([line]), line.id);
  const ramp = bend(line, mine, 1, 1, [0, 0, 3]);
  const ys = expandLayout([ramp]).dominoes.map((d) => d.y);
  assert.ok(ys[0] < 0.05 && ys[ys.length - 1] > 2.5);
  assert.ok(heightIn(ramp) > 2.5);
  falls([ramp]);
  falls([{ ...ramp, pts: [...ramp.pts].reverse() }]);
});

test('Fill closes the hole where a chain stopped', () => {
  let filled = 0;
  for (const [x, z, a] of [[2, 0, 0], [4, 1, 0.3], [6, -2, -0.4], [9, 2, 0.5], [3, 2, 0.8], [1.4, 0, 0]]) {
    const one = P.makePath([[-10, 14], [-4, 14]], st), two = P.makePath([[-4 + x, 14 + z], [-4 + x + Math.cos(a) * 6, 14 + z + Math.sin(a) * 6]], st), pieces = [one, two];
    const run = fall(pieces), spot = run.scene.dominoes[run.last], broke = stoppedAt(run.scene.dominoes, run.toppled, spot);
    assert.ok(run.count < run.n);
    const add = fillGap(pieces, run.scene, run.last, broke);
    assert.ok(add);
    const again = fall([...pieces, add]);
    assert.equal(again.count, again.n, `${x},${z}`);
    filled++;
  }
  assert.equal(filled, 6);
});

test('curls with no room to climb over themselves are taken out of a scribble, big loops stay', () => {
  const loop = (r) => [[-9, 14], ...Array.from({ length: 41 }, (_, i) => { const a = -Math.PI / 2 + (i / 40) * Math.PI * 2; return [Math.cos(a) * r, 14 + r + Math.sin(a) * r]; }), [9, 14.01]];
  assert.ok(untangle(loop(1)).length < 12);
  assert.ok(untangle(loop(4)).length > 40);
  falls([P.makePath(steady(loop(1)), st)]);
});

test('layouts from before 0.4 expand as they always did', () => {
  const old = { type: 'path', pts: [[-6, 12], [0, 16], [8, 12]], climb: 0, size: 1, spacing: 0.5, grow: false, bridge: true, color: { scheme: 'rainbow', a: 0, b: 1 } };
  const p = P.cleanPiece(old);
  assert.deepEqual({ ...p, id: 0 }, { ...old, id: 0 });
  assert.ok(expandLayout([p]).dominoes.every((d) => d.y === 0));
});

const withBall = () => [P.makePath([[-36, 13], [-24, 13]], st), P.makeBall(-23.35, 13.02, st.color), P.makePath([[-10, 6], [-9, 14], [-12, 22]], st), P.makeTower(-16, 13, st.color)];

/** Runs to the end in slices of `slice()` seconds and returns the final poses and the trace. */
function record(pieces, slice, budget) {
  const built = expandLayout(pieces), packed = packScene(built), runner = createRunner(RAPIER, packed, pushes(pieces, built).map((i) => ({ i, dir: 1 })));
  const trace = createTrace(built), start = startPoses(packed);
  for (let k = 0; k < 6000; k++) { const out = runner.advance(slice(k), budget); trace.feed(out.poses); if (out.settled && out.time > 1) break; }
  const now = Float32Array.from(runner.physics.now);
  runner.dispose();
  return { now, run: trace.finish(now, start) };
}

test('a ball takes the same path every time, whatever the frame rate, even when the device is too slow', () => {
  const a = record(withBall(), () => 1 / 30);
  assert.deepEqual(record(withBall(), () => 1 / 60).now, a.now);
  assert.deepEqual(record(withBall(), (k) => 0.004 + (k % 7) * 0.005).now, a.now);
  assert.deepEqual(record(withBall(), () => 1 / 60, 0).now, a.now);
});

test('pieces added away from the ball leave its path alone', () => {
  const a = record(withBall(), () => 1 / 30).run, b = record([...withBall(), P.makePath([[20, 25], [30, 25]], st), P.makeMark([[-15, 13], [-14, 13]])], () => 1 / 30).run;
  assert.deepEqual(b.balls, a.balls);
});

test('the trace follows the ball off the table and marks where it stopped', () => {
  const { now, run } = record(withBall(), () => 1 / 30), n = expandLayout(withBall()).dominoes.length;
  const path = run.paths.reduce((a, p) => (p.length > a.length ? p : a));
  assert.ok(path[0][1] > 8 && path[path.length - 1][1] < 1);
  const end = run.ends.find((e) => e.ball).at;
  assert.ok(Math.hypot(end[0] - now[n * 7], end[2] - now[n * 7 + 2]) < 1e-6);
  // A line that simply fell over is not worth a ghost.
  assert.equal(record([P.makePath([[-8, 14], [8, 14]], st)], () => 1 / 30).run.dominoes.length, 0);
});

test('marks are never part of the physics, and survive a link and a move', async () => {
  const mark = P.makeMark([[-20, 13], [0, 14]]), built = expandLayout([mark]);
  assert.deepEqual([built.dominoes.length, built.boxes.length, built.balls.length, built.marks.length], [0, 0, 0, 2]);
  assert.ok(built.marks[0].y > 8);
  const back = (await decodeLayout(await encodeLayout({ pieces: [mark], shots: [], theme: '' }))).pieces[0];
  assert.deepEqual(back.pts, mark.pts);
  assert.deepEqual(P.movePiece(mark, 1, 2).pts, [[-19, 15], [1, 16]]);
  assert.deepEqual(erase([mark], built, new Set()), [mark]);
});

test('a crooked tap in a gap still aims for the domino on the far side', () => {
  const style = { ...P.DEFAULT_STYLE }, a = P.makePath([[0, 14], [0, 18]], style), end = expandLayout([a]).dominoes.at(-1);
  const pieces = [a, P.makePath([[0, end.z + 1.5], [0, end.z + 6]], style)], built = expandLayout(pieces), from = built.dominoes[built.first.get(pieces[1].id) - 1];
  const one = placeOne(pieces, built, { x: 0.3, z: end.z + 0.6, from }, style).pieces.at(-1);
  assert.ok(Math.abs(one.x) < 0.05, `${one.x}`);
});

test('a bent line that joins goes last, so it meets the other instead of bridging it, and keeps the push', () => {
  const style = { ...P.DEFAULT_STYLE }, a = P.makePath([[0, 10], [5, 10]], style), b = P.makePath([[5.5, 10], [9, 10]], style);
  const out = putBack([a, b], { ...a, join: 2 });
  assert.deepEqual(out.map((p) => p.id), [b.id, a.id]);
  assert.equal(out[1].starts, true);
  assert.deepEqual(putBack([a, b], { ...a, climb: 0 }).map((p) => p.id), [a.id, b.id]);
});
