import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanTunes, packTunes } from '../../games/spintune/src/storage.js';

test('stored tunes come back the same, and damaged ones are dropped', () => {
  const t = { id: 'a', pack: 'mine', title: 'Mine', by: 'Your tune', clue: '', seconds: 4, notes: [60, 62, 64].map((midi, i) => ({ midi, at: i, length: 1 })) };
  assert.deepEqual(cleanTunes(JSON.parse(JSON.stringify(packTunes([t])))), [t]);
  for (const bad of [null, 'x', [null], [{ id: 'a' }], [{ id: 'a', title: 'x', seconds: 4, notes: [null, [60], [60, 0, 1]] }], [{ id: 'a', title: 'x', seconds: 1e9, notes: [[60, 0, 1], [60, 1, 1], [60, 2, 1]] }]]) assert.deepEqual(cleanTunes(bad), []);
});
