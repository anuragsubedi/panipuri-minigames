import test from 'node:test';
import assert from 'node:assert/strict';
import * as RAPIER from '../../games/clack/vendor/rapier.js';
import { addPiece, expandLayout } from '../../games/clack/src/layout/expand.js';
import { bend, erase, joinLine, looseEnds, placeOne, putBack, reachFloor } from '../../games/clack/src/layout/edits.js';
import * as P from '../../games/clack/src/layout/pieces.js';
import { pushes } from '../../games/clack/src/layout/start.js';
import { createRunner } from '../../games/clack/src/physics/runner.js';
import { packScene } from '../../games/clack/src/physics/world.js';
import { cleanProgress, judge, nextStage } from '../../games/clack/src/learn/check.js';
import { MINE, STAGES } from '../../games/clack/src/learn/stages.js';

await RAPIER.init();

function play(stage, pieces, seconds = 90) {
  const built = expandLayout(pieces), toppled = new Uint8Array(built.dominoes.length + built.balls.length);
  const runner = createRunner(RAPIER, packScene(built), pushes(pieces, built).map((i) => ({ i, dir: 1 })));
  let out;
  for (let t = 0; t < seconds; t += 1 / 30) {
    out = runner.advance(1 / 30);
    for (let k = 0; k < out.falls.length; k += 5) toppled[out.falls[k]] = 1;
    if (out.settled && t > 0.5) break;
  }
  runner.dispose();
  return { ...judge(stage, built, toppled), count: out.count, n: built.dominoes.length, time: out.time };
}

// The hands of a player, `off` units out.
const near = (built, x, z) => built.dominoes.reduce((a, d) => (Math.hypot(d.x - x, d.z - z) < Math.hypot(a.x - x, a.z - z) ? d : a));
const tapAt = (pieces, [x, z]) => { const built = expandLayout(pieces); return placeOne(pieces, built, { x, z, from: near(built, x, z) }, MINE)?.pieces ?? pieces; };
/** A freehand line: it bulges to one side, and begins and ends near the two loose ends. */
function drawn(pieces, [ax, az], [bx, bz], off) {
  const built = expandLayout(pieces), ends = looseEnds(pieces, built), long = Math.hypot(bx - ax, bz - az);
  const close = (x, z) => ends.reduce((a, e) => (Math.hypot(e.x - x, e.z - z) < Math.hypot(a.x - x, a.z - z) ? e : a));
  const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40, b = Math.sin(u * Math.PI) * off * 0.12 * long; return [ax + (bx - ax) * u + ((bz - az) / long) * b, az + (bz - az) * u - ((bx - ax) / long) * b]; });
  const made = joinLine(pts, [], MINE, { from: close(ax, az), to: close(bx, bz) });
  return [...pieces, reachFloor({ ...P.makePath(made.pts, MINE), join: made.join }, built).piece];
}
const rubbed = (pieces, id, from, count) => { const built = expandLayout(pieces), first = built.first.get(id); return erase(pieces, built, new Set(Array.from({ length: count }, (_, i) => first + from + i))); };
function bent(pieces, id, [x, z]) {
  const built = expandLayout(pieces), mine = built.dominoes.filter((d) => d.piece === id), end = mine[mine.length - 1], p = pieces.find((q) => q.id === id);
  const n = Math.max(2, Math.min(8, Math.round(mine.length / 14))), next = bend(p, mine, 1, 1 / n, [x - end.x, z - end.z]);
  const others = pieces.filter((q) => q.id !== id), ends = looseEnds(others, expandLayout(others));
  const to = ends.reduce((a, e) => (Math.hypot(e.x - x, e.z - z) < Math.hypot(a.x - x, a.z - z) ? e : a));
  const made = joinLine([...next.pts].reverse(), ends, next, { from: to, to: null });
  return putBack(pieces, { ...next, pts: [...made.pts].reverse(), ...(made.join & 1 ? { join: 2 } : {}) });
}

/** One way to solve each stage. `off` runs from -1 to 1: how unsteady the hand is. */
const SOLVED = {
  push: ({ pieces }) => pieces,
  gap: ({ pieces, fix }, off) => tapAt(pieces, [fix.from[0] + off * 0.3, fix.from[1] + off * 0.3]),
  join: ({ pieces, fix }, off) => drawn(pieces, fix.from, fix.to, off),
  behind: ({ pieces, fix }, off) => tapAt(pieces, [fix.from[0] + off * 0.3, fix.from[1] + off * 0.2]),
  save: ({ pieces }, off) => rubbed(pieces, pieces[2].id, 5 + Math.round(off * 3), 4),
  bend: ({ pieces, free, fix }, off) => bent(pieces, free[0], [fix.to[0] + off * 0.6, fix.to[1] + off * 0.6]),
  down: ({ pieces, fix }, off) => drawn(pieces, fix.from, fix.to, off),
  all(s, off) {
    const [, west, north, , far, , , east] = s.pieces, last = (p) => p.pts[p.pts.length - 1].slice(0, 2);
    let pieces = drawn(s.pieces, last(west), north.pts[0].slice(0, 2), off);
    pieces = tapAt(pieces, last(far));
    return bent(pieces, east.id, [-4.4, 10.6].map((v) => v + off * 0.4));
  },
};

for (const [k, s] of STAGES.entries()) {
  test(`stage ${k + 1}, ${s.id}: broken as it comes, and won once fixed`, () => {
    const made = s.make();
    if (k) assert.equal(play(made, made.pieces).won, false, 'nothing to solve');
    for (const off of s.id === 'all' ? [0, -1, 1] : [0, -1, -0.5, 0.5, 1]) {
      const stage = s.make(), r = play(stage, SOLVED[s.id](stage, off));
      assert.ok(r.won, `hand off by ${off}: ${JSON.stringify(r)}`);
    }
  });
}

test('the tower falls when nothing is rubbed out', () => {
  const s = STAGES.find((q) => q.id === 'save').make(), r = play(s, s.pieces);
  assert.equal(r.lost, true); assert.equal(r.down, 1);
});

test('every stage names pieces it has, and no text is long', () => {
  assert.equal(new Set(STAGES.map((s) => s.id)).size, STAGES.length);
  for (const s of STAGES) {
    const m = s.make(), ids = new Set(m.pieces.map((p) => p.id)), built = expandLayout(m.pieces);
    for (const id of [...m.goals, ...(m.keep ?? []), ...(m.free ?? [])]) assert.ok(ids.has(id), s.id);
    assert.equal(built.skipped, 0, `${s.id} overlaps itself`);
    assert.ok(s.text.length <= 62, s.text);
  }
});

test('stages open in order, and odd saved data is harmless', () => {
  const ids = STAGES.map((s) => s.id);
  assert.equal(nextStage(cleanProgress(null, ids), ids), 0);
  assert.equal(nextStage(cleanProgress({ done: ['push', 'gap', 'gone'] }, ids), ids), 2);
  assert.equal(nextStage(cleanProgress({ done: ['gap'] }, ids), ids), 0);
  assert.equal(nextStage(cleanProgress({ done: [...ids] }, ids), ids), ids.length);
  for (const bad of [7, 'x', [], { done: 'push' }, { done: [{}], skipped: 'yes' }]) assert.deepEqual(cleanProgress(bad, ids), { v: 1, done: [], skipped: false });
});
