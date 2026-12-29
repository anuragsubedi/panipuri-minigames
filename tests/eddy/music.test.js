import test from 'node:test';
import assert from 'node:assert/strict';
import { MOODS, bassNote, chordName, chordPcs, degreeName, degreePc, noteName, tuneNote, voicing } from '../../games/eddy/src/music/scales.js';

test('chords are named the way musicians write them', () => {
  assert.deepEqual(chordName('dark', 9, 0), { name: 'Am7', roman: 'i7' });
  assert.deepEqual(chordName('dark', 9, 5), { name: 'Fmaj7', roman: 'VImaj7' });
  assert.deepEqual(chordName('dark', 9, 1), { name: 'Bm7♭5', roman: 'iiø7' });
  assert.deepEqual(chordName('warm', 2, 3), { name: 'G7', roman: 'IV7' });
  assert.deepEqual(chordName('dreamy', 5, 1), { name: 'G7', roman: 'II7' });
  assert.deepEqual(chordName('uneasy', 4, 1), { name: 'Fmaj7', roman: '♭IImaj7' });
  assert.equal(chordName('dark', 1, 0).name, 'C♯m7');
  assert.equal(chordName('open', 1, 0).name, 'D♭maj7');
});

test('every key spells its scale with seven different letters and no double accidentals', () => {
  for (const { id } of MOODS) for (let root = 0; root < 12; root++) {
    const names = [0, 1, 2, 3, 4, 5, 6].map((d) => degreeName(id, root, d));
    assert.equal(new Set(names.map((n) => n[0])).size, 7);
    assert.ok(names.every((n) => n.length <= 2), names.join(' '));
  }
});

test('nothing played can leave the scale, and higher places are higher notes', () => {
  for (const { id } of MOODS) for (let root = 0; root < 12; root++) for (let d = 0; d < 7; d++) {
    const scale = [0, 1, 2, 3, 4, 5, 6].map((n) => degreePc(id, root, n));
    let low = 0, deep = 0;
    for (let p = 0; p < 8; p++) {
      const t = tuneNote(id, root, d, 62, p), b = bassNote(id, root, d, 29, p), v = voicing(id, root, d, 50, p);
      for (const m of [t, b, ...v]) assert.ok(scale.includes(m % 12));
      assert.ok(t > low && b > deep); low = t; deep = b;
      assert.equal(new Set(v).size, 4);
    }
    assert.equal(bassNote(id, root, d, 29, 0) % 12, chordPcs(id, root, d)[0], 'the lowest bass note is the root');
  }
});

test('a tune moves little when the chord changes', () => {
  for (let p = 0; p < 8; p++) assert.ok(Math.abs(tuneNote('dark', 9, 0, 62, p) - tuneNote('dark', 9, 5, 62, p)) <= 3);
  assert.equal(noteName('dark', 9, 60), 'C');
});
