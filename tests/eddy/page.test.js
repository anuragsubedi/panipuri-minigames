import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stamped } from '../../shared/tools/stamp.mjs';
import { VIEW } from '../../games/eddy/src/config.js';
import { cleanPiece } from '../../games/eddy/src/piece/piece.js';
import { PRESETS } from '../../games/eddy/src/piece/presets.js';
import { hitPool, layoutPool, placeRadius, stepTurn } from '../../games/eddy/src/view/layout.js';
import { LOOKS, paletteFor, resolveLook } from '../../games/eddy/src/view/looks.js';

test('the page names exactly the files it loads', () => {
  assert.equal(readFileSync('games/eddy/index.html', 'utf8'), stamped('games/eddy'), 'Run node shared/tools/stamp.mjs games/eddy after changing Eddy or the shared files it loads');
});

test('a finger on any note finds that note, on every screen and at any moment', () => {
  for (const [w, h] of [[320, 420], [390, 520], [1000, 700]]) for (const { piece } of PRESETS) for (const tick of [0, 13.4, 777.7]) {
    const pool = layoutPool(w, h, piece.rings);
    for (const slot of pool.rings) { const ring = piece.rings.find((r) => r.id === slot.id);
      for (const n of ring.notes) {
        const a = stepTurn(ring, n.s, tick) * 2 * Math.PI, r = placeRadius(slot, n.p), hit = hitPool(pool, piece.rings, pool.cx + r * Math.sin(a), pool.cy - r * Math.cos(a), tick);
        assert.deepEqual([hit.kind, hit.id, hit.s, hit.note], ['ring', ring.id, n.s, true]);
      } }
  }
});

test('slower rings are bigger, and every ring fits between the middle and the rim', () => {
  const p = cleanPiece({ rings: [3, 16, 7, 9, 5].map((steps) => ({ sound: 'drop', steps })) }), pool = layoutPool(375, 480, p.rings);
  assert.deepEqual(pool.rings.map((s) => p.rings.find((r) => r.id === s.id).steps), [3, 5, 7, 9, 16]);
  assert.ok(pool.rings[0].r - pool.rings[0].band / 2 >= pool.hub && pool.rings[4].r + pool.rings[4].band / 2 <= pool.rim);
  assert.ok(pool.rings[0].band >= 22, 'a finger still fits'); assert.ok(VIEW.hold < 600);
});

const light = ([r, g, b]) => [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
test('Auto is ink by day and glow at night, and every colour can be seen at any hour', () => {
  assert.equal(resolveLook('auto', 13), 'ink'); assert.equal(resolveLook('auto', 23), 'glow');
  for (const { id } of LOOKS) for (let hour = 0; hour < 24; hour += 0.5) {
    const p = paletteFor(id, hour); assert.ok(contrast(p.line, p.base) >= 4.5, `${id} text at ${hour}`);
    for (const [kin, c] of Object.entries(p.kins)) assert.ok(contrast(c, p.base) >= 2.4, `${id} ${kin} at ${hour}: ${contrast(c, p.base).toFixed(2)}`);
  }
});
