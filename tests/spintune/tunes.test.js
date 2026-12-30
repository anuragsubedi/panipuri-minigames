import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PACKS, TUNES } from '../../games/spintune/src/tune/tunes.js';
import { barLengths, midiOf, parseTune, readTune } from '../../games/spintune/src/tune/parse.js';

test('note names become MIDI numbers', () => {
  assert.deepEqual(['C4', 'A4', 'F#4', 'Bb3'].map(midiOf), [60, 69, 66, 58]);
  assert.throws(() => midiOf('H4'));
});

test('lengths, rests and held notes', () => {
  assert.deepEqual(parseTune('C4 r D4/2 | ~ E4'), {
    notes: [{ midi: 60, at: 0, length: 1 }, { midi: 62, at: 2, length: 3 }, { midi: 64, at: 5, length: 1 }], length: 6,
  });
  assert.throws(() => parseTune('C4/x'));
});

test('every pack has at least ten tunes, and ids are unique', () => {
  for (const { id } of PACKS) assert.ok(TUNES.filter((t) => t.pack === id).length >= 10, id);
  assert.equal(new Set(TUNES.map((t) => t.id)).size, TUNES.length);
  for (const t of TUNES) for (const other of t.like ?? []) assert.ok(TUNES.some((x) => x.id === other), other);
});

test('every bar is full, and a pickup is made up by the last bar', () => {
  for (const t of TUNES) {
    const bars = barLengths(t.notes), full = bars.every((b) => b === t.bar);
    const pickup = bars[0] + bars.at(-1) === t.bar && bars.slice(1, -1).every((b) => b === t.bar);
    assert.ok(full || pickup, `${t.id}: ${bars}`);
  }
});

test('Für Elise is the phrase decoded from the reference frames', () => {
  const tune = readTune(TUNES.find((t) => t.id === 'fur-elise'));
  assert.deepEqual(tune.notes.map((n) => n.midi), [76, 75, 76, 75, 76, 71, 74, 72, 69, 60, 64, 69, 71, 64, 72, 71, 69, 71, 72, 74, 76, 67, 77, 76, 74, 65, 76, 74, 72, 64, 74, 72, 71]);
});
