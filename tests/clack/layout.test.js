import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addPiece, emptyScene, expandLayout } from '../../games/clack/src/layout/expand.js';
import { decodeLayout, encodeLayout, cleanLayout } from '../../games/clack/src/layout/codec.js';
import * as P from '../../games/clack/src/layout/pieces.js';
import { PRESETS } from '../../games/clack/src/layout/presets.js';
import { spotsAlong } from '../../games/clack/src/layout/path.js';
import { FURNITURE, furnitureAt, groundAt, landing } from '../../games/clack/src/room.js';
import { amend, record, startHistory, undo, redo } from '../../games/clack/src/layout/history.js';

const st = P.DEFAULT_STYLE;
const big = FURNITURE.find((f) => f.id === 'big');

test('a line ends exactly where it was drawn to, with even gaps', () => {
  const spots = spotsAlong([[0, 0], [10.3, 0]]);
  assert.ok(Math.abs(spots.at(-1).x - 10.3) < 0.02);
  const gaps = spots.slice(1).map((d, i) => d.x - spots[i].x);
  assert.ok(Math.max(...gaps) - Math.min(...gaps) < 0.01);
});

test('a line across the room climbs over the table in steps a chain can follow', () => {
  const { dominoes } = expandLayout([P.makePath([[-48, big.z], [50, big.z]], st)]);
  for (const d of dominoes) assert.ok(d.y >= groundAt(d.x, d.z) - 1e-6);
  assert.ok(dominoes.some((d) => d.y === big.top));
  assert.equal(dominoes[0].y, 0);
  dominoes.slice(1).forEach((d, i) => { const up = d.y - dominoes[i].y; assert.ok(up < 0.2 && up > -0.32, `step ${up}`); });
});

test('crossing lines bridge instead of colliding', () => {
  const { dominoes, skipped } = expandLayout([P.makePath([[-8, 15], [8, 15]], st), P.makePath([[0, 2], [0, 30]], st)]);
  assert.equal(skipped, 0);
  assert.ok(Math.max(...dominoes.map((d) => d.y)) > 1);
});

test('every preset fits the room without overlaps', () => {
  for (const p of PRESETS) {
    const scene = expandLayout(p.make());
    assert.equal(scene.skipped, 0, p.id);
    assert.ok(scene.dominoes.length > 40, p.id);
  }
});

test('trying a piece out leaves the scene alone', () => {
  const scene = emptyScene();
  assert.ok(addPiece(scene, P.makeTower(0, 0, st.color), { commit: false }).dominoes.length);
  assert.equal(scene.dominoes.length, 0);
});

test('links carry the whole build', async () => {
  for (const id of ['tour', 'giants', 'relay']) {
    const pieces = PRESETS.find((p) => p.id === id).make();
    const back = await decodeLayout(await encodeLayout({ pieces, shots: [], theme: 'day' }));
    const look = (list) => expandLayout(list).dominoes.map((d) => [d.x, d.y, d.z, d.yaw, d.s].map((v) => Math.round(v * 100)).concat(d.c1, d.c2, d.m));
    assert.deepEqual(look(back.pieces), look(pieces));
  }
});

test('damaged or hostile layouts are refused or trimmed', async () => {
  assert.equal(await decodeLayout('zzzz'), null);
  assert.equal(cleanLayout({ pieces: 'no' }), null);
  const { pieces } = cleanLayout({ pieces: [{ type: 'path', pts: [[1e9, 0], [0, 'x'], [3, 3]], finish: '<b>', size: 99 }, { type: 'stack', kind: 'constructor' }, { type: 'nope' }, null] });
  assert.equal(pieces.length, 1);
  assert.ok(pieces[0].pts[0][0] < 60 && pieces[0].size <= 3 && pieces[0].finish !== '<b>');
});

test('a finger past the near edge of a table never lands underneath it', () => {
  const hit = landing([big.x, 40, 40], [0, -40, -52]);
  assert.ok(!hit || hit.y > 0 || !furnitureAt(hit.x, hit.z));
});

test('undo, redo and quiet amendments', () => {
  let h = record(record(startHistory('a'), 'b'), 'c');
  h = amend(h, 'c2');
  assert.equal(undo(h).now, 'b');
  assert.equal(redo(undo(h)).now, 'c2');
});
