import test from 'node:test';
import assert from 'node:assert/strict';
import { AIRS, GAPS, LIMITS, PACES, PLAYS, SOUNDS, HOLDS } from '../../games/eddy/src/config.js';
import { MOODS } from '../../games/eddy/src/music/scales.js';
import * as P from '../../games/eddy/src/piece/piece.js';
import { decodePiece, encodePiece } from '../../games/eddy/src/piece/codec.js';
import { FIRST, PRESETS } from '../../games/eddy/src/piece/presets.js';
import { change, seal, startHistory, undo } from '../../games/eddy/src/piece/history.js';
import { createRng } from '../../shared/js/rng.js';

const empty = P.cleanPiece({});

test('nonsense becomes a playable piece', () => {
  for (const raw of [null, 7, 'x', [], { rings: 4, chords: [], tempo: 'fast' }, { rings: [null, { notes: [{ s: 99, p: -4 }, { s: 99, p: 1 }] }], pebbles: [{}] }]) {
    const p = P.cleanPiece(raw);
    assert.deepEqual(P.cleanPiece(p), p); assert.ok(p.chords.length);
  }
  assert.equal(P.cleanPiece({ tempo: null }).tempo, P.DEFAULTS.tempo);
});

test('notes can be added, moved, raised and removed', () => {
  let p = P.addRing(empty, 'drop'); const id = p.rings[0].id;
  p = P.addNote(p, id, 2, 5); p = P.moveNote(p, id, 2, 4, 7);
  assert.deepEqual(P.layerOf(p, id).notes, [{ s: 0, p: 3 }, { s: 4, p: 7 }]);
  assert.deepEqual(P.moveNote(p, id, 4, 0, 6).rings[0].notes, [{ s: 0, p: 3 }, { s: 4, p: 6 }], 'a taken step keeps its note');
  assert.equal(P.removeNote(p, id, 4).rings[0].notes.length, 1);
  assert.equal(P.setLayer(p, id, { steps: 3 }).rings[0].notes.length, 1);
});

test('new rings always differ in length, stop at the limit, and drums can be heard', () => {
  let p = P.setValue(empty, 'x', 0);
  for (const s of ['stab', 'drop', 'glass', 'keys', 'keys', 'kick']) p = P.addRing(p, s);
  assert.equal(p.rings.length, LIMITS.rings);
  assert.equal(new Set(p.rings.map(P.loopTicks)).size, LIMITS.rings);
  assert.equal(p.x, 0); assert.ok(P.addRing(empty, 'kick').x >= 55);
  const order = P.inOrder(p.rings).map(P.loopTicks);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test('a link brings back exactly the same piece', () => {
  const rng = createRng(5), any = (list) => list[Math.floor(rng() * list.length)], n = (lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
  const pieces = PRESETS.map((x) => x.piece);
  for (let i = 0; i < 400; i++) pieces.push(P.cleanPiece({
    tempo: n(50, 132), mood: any(MOODS).id, root: n(0, 11), chords: Array.from({ length: n(1, 4) }, () => n(0, 6)), hold: any(HOLDS),
    x: n(0, 100), y: n(0, 100), echo: n(0, 100), space: n(0, 100), air: any(AIRS).id, airLevel: n(0, 100), drift: n(0, 100),
    rings: Array.from({ length: n(0, 5) }, () => ({ sound: any(SOUNDS).id, play: any(PLAYS), steps: n(3, 16), pace: any(PACES), level: n(0, 100), echo: n(0, 100), mute: rng() < 0.3, notes: Array.from({ length: n(0, 16) }, () => ({ s: n(0, 15), p: n(0, 7) })) })),
    pebbles: Array.from({ length: n(0, 3) }, () => ({ sound: any(SOUNDS).id, a: n(0, 999), d: n(40, 960), gap: any(GAPS), o: n(0, 15), level: n(0, 100), echo: n(0, 100), mute: rng() < 0.3 })),
  }));
  for (const p of pieces) {
    const text = encodePiece(p);
    assert.match(text, /^1[\w-]+$/); assert.ok(text.length <= 220);
    assert.deepEqual(decodePiece(text), p);
  }
});

test('the first version of the link format stays readable', () => {
  // Never change this text. If it fails, old links have been broken.
  assert.deepEqual(decodePiece(encodePiece(FIRST)), FIRST);
  assert.equal(encodePiece(FIRST), '1SAkhAAUeLT48ACgPEAB1VUYBAZo');
});

test('damaged and foreign links are refused', () => {
  const good = encodePiece(FIRST);
  for (const bad of ['', '1', '2' + good.slice(1), good.slice(0, -3), good.replace(/.(.{6})$/, (_, t) => '_' + t), '1%%%', null, '1' + 'A'.repeat(9999)]) assert.equal(decodePiece(bad), null, String(bad).slice(0, 20));
});

test('undo steps back one change, and one drag is one change', () => {
  let h = startHistory(1);
  h = change(h, 2, 'tempo'); h = change(h, 3, 'tempo'); h = seal(h); h = change(h, 4, 'tempo');
  h = undo(h); assert.equal(h.now, 3); h = undo(h); assert.equal(h.now, 1); assert.equal(undo(h).now, 1);
});
