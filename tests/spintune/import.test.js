import { test } from 'node:test';
import assert from 'node:assert/strict';
import { IMPORT } from '../../games/spintune/src/config.js';
import { isMidi, readMidi } from '../../games/spintune/src/import/midi.js';
import { likelyPart, oneLine } from '../../games/spintune/src/import/melody.js';
import { cutLoop } from '../../games/spintune/src/import/stretch.js';

const text = (s) => [...s].map((c) => c.charCodeAt(0)), u32 = (n) => [n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255];
const track = (...bytes) => { const b = [...bytes.flat(), 0, 0xff, 0x2f, 0]; return [...text('MTrk'), ...u32(b.length), ...b]; };
const file = (division, ...tracks) => Uint8Array.from([...text('MThd'), ...u32(6), 0, 1, 0, tracks.length, ...division, ...tracks.flat()]);
const beat = [0, 96], near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} is not ${b}`);

test('tempo changes, running status and note-ons of zero', () => {
  const m = readMidi(file(beat, track([0, 0xff, 0x51, 3, 0x07, 0xa1, 0x20], [96, 0xff, 0x51, 3, 0x0f, 0x42, 0x40]), track([0, 0xff, 3, 4, ...text('Lead')], [0, 0x90, 60, 127], [96, 60, 0], [0, 62, 64], [0x81, 0x40, 62, 0])));
  assert.equal(m.parts.length, 1); assert.equal(m.parts[0].name, 'Lead');
  const [a, b] = m.parts[0].notes; near(a.length, 0.5); near(b.at, 0.5); near(b.length, 2); near(m.seconds, 2.5); assert.equal(a.loud, 1);
});
test('drums are left out, channels split, system messages skipped, hanging notes closed', () => {
  const m = readMidi(file(beat, track([0, 0xf0, 2, 1, 0xf7], [0, 0x99, 35, 100], [0, 0xc0, 5], [0, 0x90, 60, 90], [0, 0x91, 48, 90], [96, 0xe0, 0, 64], [0, 0x80, 60, 0])));
  assert.deepEqual(m.parts.map((p) => p.notes.map((n) => n.midi)), [[60], [48]]); near(m.parts[1].notes[0].length, 0.5);
});
test('film time codes and wrapped files are read', () => {
  const plain = file([256 - 25, 40], track([0, 0x90, 60, 90], [0x87, 0x68, 60, 0])); near(readMidi(plain).seconds, 1);
  const wrapped = Uint8Array.from([...text('RIFF'), 0, 0, 0, 0, ...text('RMIDdata'), 0, 0, 0, 0, ...plain]); assert.ok(isMidi(wrapped)); near(readMidi(wrapped).seconds, 1);
});
test('files that are no use say so, and damaged ones do not hang', () => {
  assert.ok(!isMidi(new Uint8Array(40))); assert.throws(() => readMidi(new Uint8Array(40)), /MIDI/); assert.throws(() => readMidi(file(beat, track())), /no notes/);
  const good = file(beat, track([0, 0x90, 60, 90], [96, 60, 0], [0, 64, 90], [96, 64, 0]));
  for (let cut = 14; cut < good.length; cut++) { try { readMidi(good.subarray(0, cut)); } catch (e) { assert.match(e.message, /MIDI/); } }
});

const note = (midi, at, length = 0.5, loud = 0.7) => ({ midi, at, length, loud });
const tune = [72, 74, 76, 77, 79, 77, 76, 74].map((m, i) => note(m, i * 0.5));
test('the tune is found above chords and bass', () => {
  const chords = [0, 1, 2, 3].flatMap((i) => [48, 55, 60, 64].map((m) => note(m, i, 1, 0.6)));
  const line = oneLine([...tune, ...chords].sort((a, b) => a.at - b.at)); assert.deepEqual(line.map((n) => n.midi), tune.map((n) => n.midi));
  line.forEach((n, i) => { assert.ok(Math.abs(n.at - tune[i].at) < 0.03); if (i) assert.ok(line[i - 1].at + line[i - 1].length <= n.at + 1e-6); });
});
test('faint high noise does not pull the line away, and repeats and rests stay', () => {
  assert.deepEqual(oneLine([...tune, note(100, 1.1, 0.1, 0.15), note(98, 2.6, 0.12, 0.15)].sort((a, b) => a.at - b.at)).map((n) => n.midi), tune.map((n) => n.midi));
  const line = oneLine([note(60, 0, 0.45), note(60, 0.5, 0.45), note(62, 2, 0.5)]); assert.equal(line.length, 3); assert.ok(line[1].at + line[1].length < 1.05); assert.deepEqual(oneLine([]), []);
});
test('the likely part is the melody', () => {
  const bass = { name: 'Bass', notes: tune.map((n) => ({ ...n, midi: n.midi - 36 })) }, pad = { name: 'Strings', notes: tune.flatMap((n) => [0, 4, 7].map((d) => ({ ...n, midi: n.midi - 12 + d }))) };
  assert.equal(likelyPart([bass, pad, { name: 'Part 3', notes: tune }], 4), 2); assert.equal(likelyPart([{ name: 'Vocals', notes: tune }, { name: 'x', notes: tune }], 4), 0);
});
test('a loop starts on a note, ends where one begins and stays about as long as asked', () => {
  const line = Array.from({ length: 60 }, (_, i) => note(60 + (i % 5), i * 0.7, 0.6)), loop = cutLoop(line, 7.2, 12, IMPORT);
  assert.equal(loop.notes[0].at, 0); assert.equal(loop.notes[0].midi, line[11].midi); assert.ok(Math.abs(loop.seconds - 11.9) < 0.01); assert.equal(loop.notes.length, 17);
  for (const n of loop.notes) assert.ok(n.at + n.length <= loop.seconds + 1e-9);
  assert.equal(cutLoop(line, 41, 12, IMPORT), null); assert.equal(cutLoop([], 0, 12, IMPORT), null);
  const gap = cutLoop([...line.slice(0, 5), note(60, 60)], 0, 12, IMPORT); assert.ok(gap.seconds <= 15);
});
