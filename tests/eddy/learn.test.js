import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, freshEyes, judge, nextLevel } from '../../games/eddy/src/learn/levels.js';
import * as P from '../../games/eddy/src/piece/piece.js';

/** One way to win each lesson, with the edits a player would make. */
const WINS = {
  drop: (p) => P.addNote(P.addNote(p, 1, 3, 4), 1, 5, 2),
  higher: (p) => P.moveNote(P.moveNote(p, 1, 0, 0, 7), 1, 3, 3, 0),
  drift: (p) => P.addRing(p, 'glass'),
  echo: (p) => P.setValue([1, 3, 4, 6, 7].reduce((q, s) => P.removeNote(q, 1, s), p), 'echo', 70),
  chords: (p, s) => { s.chords.add(0).add(5); return P.setValue(p, 'chords', [0, 5]); },
  mood: (p, s) => { s.moods.add('dark').add('warm').add('open'); return p; },
  pulse: (p) => P.addNote(P.moveNote([1, 2, 3].reduce((q, s) => P.addNote(q, 1, s, 3), p), 2, 0, 1, 0), 2, 5, 1),
  pad: (p, s) => { s.low = 0; s.high = 100; return p; },
  pebble: (p, s) => { s.throws = 2; return p; },
  own: (p) => P.setValue(P.addRing(P.addRing(p, 'drop'), 'keys'), 'chords', [0, 3]),
};
for (const level of LEVELS) test(`"${level.title}" starts unsolved and can be won`, () => {
  const seen = freshEyes(), before = judge(level, level.piece, seen);
  assert.equal(before.done, 0); assert.ok(level.piece.rings.length && level.learned);
  assert.ok(judge(level, WINS[level.id](level.piece, seen), seen).won);
});
test('a new ring in any sound wins the drift lesson', () => {
  const l = LEVELS.find((q) => q.id === 'drift');
  for (const s of ['stab', 'swell', 'drop', 'glass', 'keys', 'sub', 'tick', 'knock']) assert.ok(judge(l, P.addRing(l.piece, s), freshEyes()).won, s);
  assert.ok(judge(l, P.addRing(l.piece, 'kick'), freshEyes()).won, 'kick');
});
test('lessons carry on where the player stopped', () => { assert.equal(nextLevel([]), 0); assert.equal(nextLevel(['drop', 'higher']), 2); });
