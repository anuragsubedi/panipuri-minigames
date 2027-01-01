import { test } from 'node:test';
import assert from 'node:assert/strict';
import { IN_TUNE, MAX_CIRCLES, SOUND, TONES } from '../../games/spintune/src/config.js';
import { TUNES } from '../../games/spintune/src/tune/tunes.js';
import { readTune } from '../../games/spintune/src/tune/parse.js';
import { spin } from '../../games/spintune/src/tune/spin.js';
import { armsAt, curveOf, pitchAt, seriesOf, stepsOf } from '../../games/spintune/src/wave/series.js';
import { circlesAt, sliderAt } from '../../games/spintune/src/wave/scale.js';
import { renderLoop } from '../../games/spintune/src/audio/render.js';

const TAU = 2 * Math.PI, tunes = TUNES.map(readTune), tune = (id) => tunes.find((t) => t.id === id);

/** The same series worked out the slow way, by adding up thousands of samples of the step curve. */
function bySampling({ notes, seconds }, count, size = 20000) {
  const at = (t) => (notes.findLast((n) => n.at <= t) ?? notes.at(-1)).midi, ys = Array.from({ length: size }, (_, i) => at(((i + 0.5) / size) * seconds));
  return { mean: ys.reduce((a, b) => a + b) / size, terms: Array.from({ length: count }, (_, k) => {
    let re = 0, im = 0; ys.forEach((y, i) => { const x = ((i + 0.5) / size) * TAU * (k + 1); re += y * Math.cos(x); im += y * Math.sin(x); });
    return { cos: (2 * re) / size, sin: (2 * im) / size };
  }) };
}
test('circles agree with a separate calculation by sampling', () => {
  for (const id of ['fur-elise', 'saints', 'spring', 'nocturne']) {
    const t = tune(id), exact = seriesOf(t.notes, t.seconds, 30), slow = bySampling(t, 30);
    assert.ok(Math.abs(exact.centre - slow.mean) < 0.01, id);
    slow.terms.forEach(({ cos, sin }, i) => {
      assert.ok(Math.abs(exact.r[i] * Math.sin(exact.phase[i]) - cos) < 0.01 && Math.abs(exact.r[i] * Math.cos(exact.phase[i]) - sin) < 0.01, `${id} circle ${i + 1}`);
    });
  }
});
test('a square wave has its textbook circles', () => {
  const s = seriesOf([{ midi: 61, at: 0 }, { midi: 59, at: 1 }], 2, 5);
  assert.equal(s.centre, 60); [4 / Math.PI, 0, 4 / (3 * Math.PI), 0, 4 / (5 * Math.PI)].forEach((r, i) => assert.ok(Math.abs(s.r[i] - r) < 1e-9));
});
test('the picture, the fast curve and the pen all give one height', () => {
  const s = seriesOf(tune('fur-elise').notes, tune('fur-elise').seconds, 300);
  for (const count of [1, 7.4, 80, 300]) { const c = curveOf(s, count, 500); for (const i of [0, 77, 499]) { const y = pitchAt(s, count, i / 500); assert.ok(Math.abs(c[i] - y) < 1e-6); assert.ok(Math.abs(armsAt(s, count, i / 500).y + s.centre - y) < 1e-6); } }
});
test('rests hold the note before them, also round the loop', () => {
  assert.deepEqual(stepsOf([{ midi: 60, at: 1, length: 1 }, { midi: 62, at: 3, length: 1 }], 5), [{ midi: 60, from: 1, to: 3 }, { midi: 62, from: 3, to: 6 }]);
});
test('every tune is fully in tune at the most circles, and about half at best with one', () => {
  for (const t of tunes) { const s = spin(t); assert.equal(s.right(MAX_CIRCLES), t.notes.length, t.id); assert.ok(s.right(1) <= t.notes.length * 0.55, t.id); }
});
test('the slider reaches both ends and keeps its place', () => {
  assert.equal(circlesAt(0, 300), 1); assert.equal(circlesAt(100, 300), 300);
  for (let n = 1; n <= 300; n++) assert.equal(circlesAt(sliderAt(n, 300), 300), n);
});

/* Sound. 22,050 samples a second keeps these quick; the page uses the phone's own rate. */
const rate = 22050;
const render = (t, count, harmonics = TONES[0].harmonics) => { const s = spin(t); return { s, data: renderLoop({ series: s.series, count, notes: t.notes, seconds: t.seconds, tuned: s.tuned(count), rate, sound: SOUND, harmonics }) }; };
/** Pitch by autocorrelation, which knows nothing about how the sound was made. */
function heard(data, from, size, near) {
  const low = Math.floor(rate / (440 * 2 ** ((near + 7 - 69) / 12))), high = Math.ceil(rate / (440 * 2 ** ((near - 7 - 69) / 12)));
  const match = (lag) => { let a = 0, b = 0, c = 0; for (let i = 0; i < size; i++) { const x = data[from + i], y = data[from + i + lag]; a += x * y; b += x * x; c += y * y; } return a / Math.sqrt(b * c); };
  let best = low; const seen = new Map(); for (let lag = low - 1; lag <= high + 1; lag++) seen.set(lag, match(lag)); for (let lag = low; lag <= high; lag++) if (seen.get(lag) > seen.get(best)) best = lag;
  const [p, q, r] = [seen.get(best - 1), seen.get(best), seen.get(best + 1)], lag = best + (p - r) / (2 * (p - 2 * q + r));
  return 69 + 12 * Math.log2(rate / lag / 440);
}
test('the sound hits the written pitches', () => {
  for (const id of ['fur-elise', 'ode-to-joy', 'daisy-bell', 'frere-jacques']) {
    const t = tune(id), { data } = render(t, 300); let off = 0;
    for (const n of t.notes) { const size = Math.min(1500, Math.floor(n.length * rate * 0.35)), at = Math.floor((n.at + n.length * 0.4) * rate); if (at + size + 400 > data.length) continue; off = Math.max(off, Math.abs(heard(data, at, size, n.midi) - n.midi)); }
    assert.ok(off < IN_TUNE, `${id}: ${off}`);
  }
});
test('loops join without a click, never clip and never go silent', () => {
  for (const id of ['fur-elise', 'swan-lake', 'can-can']) for (const count of [1, 20, 300]) {
    const { data } = render(tune(id), count); let step = 0, top = 0;
    for (let i = 1; i < data.length; i++) { step = Math.max(step, Math.abs(data[i] - data[i - 1])); top = Math.max(top, Math.abs(data[i])); }
    assert.ok(Math.abs(data[0] - data.at(-1)) <= step * 1.01 && top < 0.9 && top > 0.1, `${id} ${count}`);
    assert.ok(data.every(Number.isFinite));
  }
});
test('every tone hits the same pitch and never clips', () => {
  const t = tune('ode-to-joy'), n = t.notes[4];
  for (const { id, harmonics } of TONES) { const { data } = render(t, 300, harmonics), at = Math.floor((n.at + n.length * 0.4) * rate); assert.ok(Math.abs(heard(data, at, 1500, n.midi) - n.midi) < 0.2, id); assert.ok(data.every((v) => Math.abs(v) < 0.9), id); }
});
test('the rhythm stays hidden at one circle and is there at the end', () => {
  const bumps = (count) => { const { data } = render(tune('jingle-bells'), count), loud = []; for (let i = 0; i + 1000 < data.length; i += 1000) loud.push(Math.sqrt(data.subarray(i, i + 1000).reduce((s, v) => s + v * v, 0) / 1000)); return (Math.max(...loud) - Math.min(...loud)) / Math.max(...loud); };
  assert.ok(bumps(1) < 0.1, bumps(1)); assert.ok(bumps(300) > 0.4, bumps(300));
});
