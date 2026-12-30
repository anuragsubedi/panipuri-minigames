/** Turns circles into one loop of sound. It loops exactly: every part of it comes back to where it began. Pure. */
import { curveOf } from '../wave/series.js';

const TABLE = 4096;
function tableOf(harmonics) {
  const t = new Float32Array(TABLE + 1), sum = harmonics.reduce((a, b) => a + b, 0);
  for (let i = 0; i <= TABLE; i++) t[i] = harmonics.reduce((v, h, k) => v + h * Math.sin((2 * Math.PI * (k + 1) * i) / TABLE), 0) / sum;
  return t;
}

/** Octaves to move a tune by, so that it can be heard on a phone. */
export function octaveShift(centre, [low, high]) {
  let shift = 0;
  while (centre + shift < low) shift += 12;
  while (centre + shift > high) shift -= 12;
  return shift;
}

/**
 * How loud the tone is at each point. While the notes are out of tune the tone is one even glide. As they come
 * right they get their own attack, so the rhythm isn't given away before the tune.
 * That begins when a little over half of the tune is right, because a flat stretch can match repeated notes by luck.
 */
export function shapeOf({ notes, seconds, tuned, points, sound }) {
  const env = new Float32Array(points), all = Math.max(0, Math.min(1, (tuned.reduce((a, b) => a + b, 0) / tuned.length - 0.55) / 0.4));
  const { attack, release, decay, sustain } = sound, even = 0.62;
  notes.forEach((n, i) => {
    const next = i + 1 < notes.length ? notes[i + 1].at : seconds + notes[0].at, depth = tuned[i] * all;
    const from = Math.ceil((n.at / seconds) * points), to = Math.ceil((next / seconds) * points);
    for (let k = from; k < to; k++) {
      const t = (k / points) * seconds - n.at, left = n.length - t;
      const played = left <= 0 ? 0 : Math.min(1, t / attack) * Math.min(1, left / release) * (sustain + (1 - sustain) * Math.exp(-t / decay));
      env[k % points] = even + (played - even) * depth;
    }
  });
  // One smoothing pass, run twice round so that its end meets its beginning.
  const keep = Math.exp(-seconds / points / sound.smooth); let v = env[points - 1];
  for (let lap = 0; lap < 2; lap++) for (let k = 0; k < points; k++) { v = env[k] + (v - env[k]) * keep; if (lap) env[k] = v; }
  return env;
}

/**
 * @param {{series: object, count: number, notes: object[], seconds: number, tuned: number[], rate: number, sound: object}} p
 * @returns {Float32Array} one loop
 */
export function renderLoop({ series, count, notes, seconds, tuned, rate, sound }) {
  const size = Math.round(seconds * rate), points = Math.round(size / sound.step), table = tableOf(sound.harmonics);
  const curve = curveOf(series, count, points), env = shapeOf({ notes, seconds, tuned, points, sound });
  const shift = octaveShift(series.centre, sound.comfort);
  const speed = new Float64Array(points + 1); // cycles per sample
  for (let k = 0; k < points; k++) speed[k] = (440 * 2 ** ((curve[k] + shift - 69) / 12)) / rate;
  speed[points] = speed[0];
  // The loop must hold a whole number of cycles. The correction is under a thousandth of a semitone.
  let total = 0;
  for (let i = 0; i < size; i++) { const at = (i * points) / size, k = Math.floor(at); total += speed[k] + (speed[k + 1] - speed[k]) * (at - k); }
  const fix = Math.round(total) / total, out = new Float32Array(size); let cycle = 0;
  for (let i = 0; i < size; i++) {
    const at = (i * points) / size, k = Math.floor(at), f = at - k, e0 = env[k], e1 = env[k + 1 === points ? 0 : k + 1];
    const w = (cycle - Math.floor(cycle)) * TABLE, j = Math.floor(w);
    out[i] = sound.level * (e0 + (e1 - e0) * f) * (table[j] + (table[j + 1] - table[j]) * (w - j));
    cycle += (speed[k] + (speed[k + 1] - speed[k]) * f) * fix;
  }
  return out;
}
