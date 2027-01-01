/**
 * A tune as a Fourier series. Its curve is a set of steps: time across, pitch (MIDI semitones) up. Around one
 * loop, x from 0 to 2π, it is r0 + Σ r[n] sin(n·x + φ[n]), and each term is one turning circle. Pure.
 */
const TAU = 2 * Math.PI;

/** The steps: each note holds its pitch until the next one starts, through any rest, and round the loop. */
export function stepsOf(notes, seconds) {
  return notes.map((n, i) => ({ midi: n.midi, from: n.at, to: i + 1 < notes.length ? notes[i + 1].at : seconds + notes[0].at }));
}

/**
 * Steps have an exact answer, so nothing is sampled.
 * @param {{midi: number, at: number}[]} notes in order of time @param {number} seconds length of the loop
 * @param {number} count how many circles to work out
 * @returns {{centre: number, r: Float64Array, phase: Float64Array}} circle n is at index n - 1
 */
export function seriesOf(notes, seconds, count) {
  const steps = stepsOf(notes, seconds), w = TAU / seconds, r = new Float64Array(count), phase = new Float64Array(count);
  const centre = steps.reduce((sum, s) => sum + s.midi * (s.to - s.from), 0) / seconds;
  for (let n = 1; n <= count; n++) {
    let a = 0, b = 0;
    for (const { midi, from, to } of steps) {
      a += (midi - centre) * (Math.sin(n * w * to) - Math.sin(n * w * from));
      b += (midi - centre) * (Math.cos(n * w * from) - Math.cos(n * w * to));
    }
    r[n - 1] = Math.hypot(a, b) / (Math.PI * n);
    phase[n - 1] = Math.atan2(a, b);
  }
  return { centre, r, phase };
}

/** How much of circle n (from 1) shows while the count is between two whole numbers. */
export const share = (count, n) => Math.max(0, Math.min(1, count - n + 1));

/** The height of the pen. @param {number} turn 0 to 1 round the loop */
export function pitchAt({ centre, r, phase }, count, turn) {
  let y = centre;
  for (let n = 1; n < count + 1 && n <= r.length; n++) y += share(count, n) * r[n - 1] * Math.sin(n * TAU * turn + phase[n - 1]);
  return y;
}

/** The whole loop at `size` even steps. Each circle is stepped round by a fixed turn, which avoids a sine per point. */
export function curveOf({ centre, r, phase }, count, size) {
  const out = new Float64Array(size).fill(centre);
  for (let n = 1; n < count + 1 && n <= r.length; n++) {
    const size1 = share(count, n) * r[n - 1], cos = Math.cos((n * TAU) / size), sin = Math.sin((n * TAU) / size);
    let s = size1 * Math.sin(phase[n - 1]), c = size1 * Math.cos(phase[n - 1]);
    for (let i = 0; i < size; i++) { out[i] += s; const next = s * cos + c * sin; c = c * cos - s * sin; s = next; }
  }
  return out;
}

/** Where every circle's rim touches the next centre, in semitones from the middle. @returns {{x: number, y: number, r: number}[]} */
export function armsAt({ r, phase }, count, turn) {
  const arms = []; let x = 0, y = 0;
  for (let n = 1; n < count + 1 && n <= r.length; n++) {
    const size = share(count, n) * r[n - 1], angle = n * TAU * turn + phase[n - 1];
    arms.push({ x, y, r: size }); x += size * Math.cos(angle); y += size * Math.sin(angle);
  }
  return { arms, x, y };
}

/** The closed line the pen draws in one loop, in semitones from the middle. @returns {{x: number, y: number}[]} */
export function pathOf(series, count, size) {
  const up = curveOf({ ...series, centre: 0 }, count, size), across = curveOf({ ...series, centre: 0, phase: series.phase.map((p) => p + Math.PI / 2) }, count, size);
  return Array.from(up, (y, i) => ({ x: across[i], y }));
}

/** The same circles with some left out. They keep their numbers and turn with no size. @param {Set<number>} out circles, from 1 */
export const without = (series, out) => ({ ...series, r: series.r.map((r, i) => (out.has(i + 1) ? 0 : r)) });
