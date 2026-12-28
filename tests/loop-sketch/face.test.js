import test from 'node:test';
import assert from 'node:assert/strict';
import { face } from '../../games/loop-sketch/src/state/face.js';

test('The local cascade rejects blank, undersized and striped inputs', () => {
  for (const w of [8, 100]) {
    assert.equal(face(new Uint8Array(w * w).fill(127), w, w), null);
    assert.equal(
      face(
        Uint8Array.from({ length: w * w }, (_, i) => (i % 10 < 5 ? 0 : 255)),
        w,
        w,
      ),
      null,
    );
  }
});
