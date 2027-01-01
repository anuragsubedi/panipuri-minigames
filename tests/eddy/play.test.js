import test from 'node:test';
import assert from 'node:assert/strict';
import { SOUNDS } from '../../games/eddy/src/config.js';
import { cleanPiece, setValue } from '../../games/eddy/src/piece/piece.js';
import { PRESETS } from '../../games/eddy/src/piece/presets.js';
import { bounceTick, bounceTurn, pebbleAt, placeFor, throwPebble, turnOf } from '../../games/eddy/src/play/pebble.js';
import { chordAt, notesBetween } from '../../games/eddy/src/play/sequence.js';
import { daylight, shapeOf } from '../../games/eddy/src/play/shape.js';
import { retime, startAt, tickAt, timeOf } from '../../games/eddy/src/play/transport.js';
import { createRng } from '../../shared/js/rng.js';

test('cutting time into slices never loses or repeats a note', () => {
  for (const { piece } of PRESETS) {
    const whole = notesBetween(piece, 0, 400), parts = [];
    for (let t = 0; t < 400;) { const u = Math.min(400, t + 0.37 + (t % 1.9)); parts.push(...notesBetween(piece, t, u)); t = u; }
    const key = (n) => `${n.tick}/${n.id}/${n.midi}`;
    assert.deepEqual(parts.map(key).sort(), whole.map(key).sort());
    assert.ok(whole.length > 5);
  }
});

test('rings of 8 and 5 steps meet again after 40', () => {
  const p = cleanPiece({ drift: 0, rings: [{ sound: 'drop', steps: 8, pace: 1, notes: [{ s: 0, p: 1 }] }, { sound: 'keys', steps: 5, pace: 1, notes: [{ s: 0, p: 1 }] }] });
  const at = (id) => new Set(notesBetween(p, 0, 81).filter((n) => n.id === id).map((n) => n.tick));
  assert.deepEqual([...at(1)].filter((t) => at(2).has(t)), [0, 40, 80]);
});

test('drift changes the notes but never the piece or the heartbeat, and zero drift changes nothing', () => {
  const p = PRESETS[1].piece, still = setValue(p, 'drift', 0), kick = p.rings.find((r) => r.sound === 'kick').id;
  const count = (q, id) => notesBetween(q, 0, 1600).filter((n) => !id || n.id === id).length;
  assert.equal(count(setValue(p, 'drift', 100), kick), 400);
  assert.ok(count(setValue(p, 'drift', 100)) < count(still));
  assert.ok(notesBetween(still, 0, 300).every((n) => !n.throwIt && n.vel >= 0.75));
});

test('muted layers are silent, chords walk in order', () => {
  const p = cleanPiece({ chords: [0, 5, 3], hold: 1, rings: [{ sound: 'drop', mute: true, notes: [{ s: 0, p: 0 }] }] });
  assert.equal(notesBetween(p, 0, 500).length, 0);
  assert.deepEqual([0, 15, 16, 32, 48].map((t) => chordAt(p, t)), [0, 0, 1, 2, 0]);
});

test('a pebble moves straight, bounces like light off a mirror, and stays in the pool', () => {
  const rng = createRng(3);
  for (let i = 0; i < 300; i++) {
    const r = rng() * 0.9, t = rng() * 6.283, w = rng() * 6.283, v = 0.05 + rng() * 0.5, tick = rng() * 5000;
    const from = { x: r * Math.cos(t), y: r * Math.sin(t) }, speed = { x: v * Math.cos(w), y: v * Math.sin(w) };
    const p = throwPebble(from, speed, tick);
    assert.ok(p.d >= 40 && p.d <= 960 && p.o < p.gap && p.a >= 0 && p.a < 1000);
    for (let u = tick; u < tick + 40; u += 1.7) { const q = pebbleAt(p, u); assert.ok(Math.hypot(q.x, q.y) < 1.0001); }
    if (p.d === 40 || p.d === 960) continue;
    // Follow the throw by hand: straight to the rim, then reflect.
    const s = Math.hypot(speed.x, speed.y), ux = speed.x / s, uy = speed.y / s, b = from.x * ux + from.y * uy;
    const L = -b + Math.sqrt(b * b + 1 - from.x ** 2 - from.y ** 2), hx = from.x + ux * L, hy = from.y + uy * L;
    const dot = ux * hx + uy * hy, rx = ux - 2 * dot * hx, ry = uy - 2 * dot * hy, L2 = -2 * (hx * rx + hy * ry);
    const near = (a, b2) => { const g = Math.abs(a - b2) % 1; return Math.min(g, 1 - g); };
    assert.ok(near(turnOf(hx + rx * L2, hy + ry * L2) - turnOf(hx, hy) + 1, p.d / 1000) < 0.002, 'turn between bounces');
    const k = Math.round((Math.max(Math.ceil(tick), tick) - p.o) / p.gap), hits = [k - 1, k, k + 1, k + 2].map((n) => bounceTurn(p, n));
    assert.ok(Math.min(...hits.map((h) => near(h, turnOf(hx, hy)))) < 0.002, 'lands where it was thrown');
  }
  assert.equal(placeFor(0), 7); assert.equal(placeFor(0.5), 0); assert.equal(bounceTick({ o: 1, gap: 4 }, 3), 13);
});

test('a harder throw bounces faster', () => {
  const gap = (v) => throwPebble({ x: 0, y: 0.2 }, { x: v, y: 0 }, 0).gap;
  assert.ok(gap(0.9) < gap(0.3) && gap(0.3) < gap(0.08));
});

test('the pad runs from soft and drumless to tight and driving, and from dark to bright', () => {
  const at = (x, y, h = 12) => shapeOf({ x, y, echo: 50, space: 50 }, h);
  assert.ok(at(0, 50).attack > 0.3 && at(100, 50).attack < 0.01);
  assert.ok(at(0, 50).drums < 0.2 && at(100, 50).drums === 1);
  for (let y = 0; y < 100; y += 10) assert.ok(at(50, y + 10).cutoff > at(50, y).cutoff);
  assert.ok(at(50, 50, 13).cutoff > at(50, 50, 2).cutoff * 1.3, 'nights are darker');
  for (let e = 0; e <= 100; e += 5) assert.ok(shapeOf({ x: 50, y: 50, echo: e, space: 100 }).feedback < 0.8, 'the echo always dies away');
  const a = daylight(23.999), b = daylight(0); assert.ok(Math.abs(a.light - b.light) < 0.01);
});

test('time and ticks agree, and a new tempo does not jump', () => {
  const t = startAt(10, 2, 60); assert.equal(tickAt(t, 3), 14); assert.equal(timeOf(t, 14), 3);
  const u = retime(t, 5, 120); assert.equal(tickAt(u, 5), tickAt(t, 5)); assert.equal(tickAt(u, 6), 30);
});

test('every sound has a balance and a colour', () => { for (const s of SOUNDS) assert.ok(s.gain > 0 && s.kin); });
