import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PICTURE, RANGES, SETTINGS, SOUND } from '../../games/spintune/src/config.js';
import { PACKS, TUNES } from '../../games/spintune/src/tune/tunes.js';
import { readTune } from '../../games/spintune/src/tune/parse.js';
import { arrange, canCut, octaveShift } from '../../games/spintune/src/tune/arrange.js';
import { findTunes } from '../../games/spintune/src/tune/search.js';
import { spin } from '../../games/spintune/src/tune/spin.js';
import { noteName, pitchTicks, timeStep } from '../../games/spintune/src/wave/axis.js';
import { armsAt, curveOf, pathOf, pitchAt } from '../../games/spintune/src/wave/series.js';
import { fitView, hitCircle, toScreen, toWorld, zoomAt } from '../../games/spintune/src/wave/view.js';

const elise = readTune(TUNES.find((t) => t.id === 'fur-elise')), near = (a, b, by = 1e-6) => assert.ok(Math.abs(a - b) < by, `${a} ${b}`);

test('settings change speed, key and length, and nothing else', () => {
  arrange(elise).notes.forEach((n, i) => { assert.equal(n.midi, elise.notes[i].midi); near(n.at, elise.notes[i].at); near(n.length, elise.notes[i].length); });
  const slow = arrange(elise, { ...SETTINGS, speed: 0.5, key: 3, octave: -1 });
  near(slow.seconds, elise.seconds * 2); slow.notes.forEach((n, i) => { assert.equal(n.midi, elise.notes[i].midi - 9); near(n.at, elise.notes[i].at * 2); near(n.length, elise.notes[i].length * 2); });
});
test('part of a tune stays inside its loop, and a part without a melody is refused', () => {
  for (const t of TUNES.map(readTune)) for (const part of RANGES.parts) {
    const cut = arrange(t, { ...SETTINGS, part }); assert.ok(cut.notes.length > 2, t.id); near(cut.seconds, t.seconds * (canCut(t, part) ? part : 1));
    for (const n of cut.notes) assert.ok(n.length > 0 && n.at + n.length <= cut.seconds + 1e-6, t.id);
  }
  assert.equal(canCut({ seconds: 4, notes: [60, 60, 60, 62].map((midi, at) => ({ midi, at, length: 1 })) }, 0.5), false);
});
test('tunes outside a phone’s range move by whole octaves', () => {
  for (const c of [20, 59, 70, 100]) { const s = octaveShift(c, SOUND.comfort); assert.equal(Math.abs(s % 12), 0); assert.ok(c + s >= SOUND.comfort[0] && c + s <= SOUND.comfort[1]); }
});
test('search ignores accents, case and order, and reads what a tune is known from', () => {
  const ids = (q) => findTunes(TUNES, q).map((t) => t.id);
  assert.deepEqual(ids('fur ELISE'), ['fur-elise']); assert.deepEqual(ids('elise beethoven'), ['fur-elise']); assert.ok(ids('tetris').includes('korobeiniki')); assert.ok(ids("she'll").includes('round-the-mountain'));
  assert.equal(ids('').length, TUNES.length); assert.deepEqual(ids('zzz'), []);
});
test('every tune is in a group, and every group has tunes', () => {
  for (const t of TUNES) assert.ok(PACKS.some((p) => p.id === t.pack), t.id); for (const p of PACKS) assert.ok(TUNES.filter((t) => t.pack === p.id).length >= 5, p.id);
});

test('pitches get their usual names', () => {
  assert.deepEqual([60, 69, 73, 59].map((m) => noteName(m)), ['C4', 'A4', 'C♯5', 'B3']); assert.equal(noteName(70, true), 'B♭4');
});
test('marks never touch', () => {
  const ticks = pitchTicks(elise.notes, 2); assert.ok(ticks.length > 3); for (let i = 1; i < ticks.length; i++) assert.ok(ticks[i] - ticks[i - 1] >= 2);
  for (const per of [3, 20, 38, 200]) assert.ok(timeStep(per, 44) * per >= 44);
});

test('a circle left out keeps its number, and the rest add up as before', () => {
  const all = spin(elise), some = spin(elise, new Set([2])); assert.equal(some.series.r[1], 0); assert.equal(some.whole.r[1], all.series.r[1]);
  near(pitchAt(all.series, 9, 0.3) - pitchAt(some.series, 9, 0.3), all.series.r[1] * Math.sin(2 * 2 * Math.PI * 0.3 + all.series.phase[1]));
});
test('the path of the pen is where the arms end', () => {
  const { series } = spin(elise), path = pathOf(series, 12, 50), up = curveOf(series, 12, 50);
  for (const i of [0, 7, 49]) { const a = armsAt(series, 12, i / 50); near(path[i].x, a.x); near(path[i].y, a.y); near(up[i], a.y + series.centre); }
});
test('the large view fits, zooms round a finger and maps back', () => {
  const v = fitView([{ x: -2, y: -1 }, { x: 4, y: 3 }], 300, 500, 20), at = { x: 40, y: 90 };
  for (const p of [{ x: -2, y: -1 }, { x: 4, y: 3 }]) { const s = toScreen(v, p, 300, 500); assert.ok(s.x >= 19 && s.x <= 281 && s.y >= 19 && s.y <= 481); const w = toWorld(v, s, 300, 500); near(w.x, p.x); near(w.y, p.y); }
  const z = zoomAt(v, 2, at, 300, 500, [1, 1000]), a = toWorld(v, at, 300, 500), b = toWorld(z, at, 300, 500); near(a.x, b.x); near(a.y, b.y); near(z.k, v.k * 2); near(zoomAt(v, 1e9, at, 300, 500, [1, 1000]).k, 1000);
});
test('a tap finds the nearest rim, then the circle it is inside', () => {
  const arms = [{ x: 0, y: 0, r: 5 }, { x: 5, y: 0, r: 2 }, { x: 7, y: 0, r: 0 }];
  assert.equal(hitCircle(arms, { x: 0, y: 5.2 }, 0.5), 1); assert.equal(hitCircle(arms, { x: 5, y: 1.8 }, 0.5), 2); assert.equal(hitCircle(arms, { x: -1, y: 0 }, 0.5), 1); assert.equal(hitCircle(arms, { x: 20, y: 0 }, 0.5), null);
});
test('the build-up only adds circles and reaches them all', () => { PICTURE.build.forEach((n, i, all) => i && assert.ok(n > all[i - 1])); assert.equal(PICTURE.build.at(-1), 300); });
