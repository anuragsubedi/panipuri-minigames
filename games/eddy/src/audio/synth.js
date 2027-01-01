/**
 * Every sound in Eddy, worked out as samples. Pure: numbers in, samples out, nothing recorded.
 * Doing this once and replaying the result keeps the live work on a phone small.
 */
import { createRng } from '../../../../shared/js/rng.js';

const TAU = Math.PI * 2, TABLE = 2048;
export const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

/** Notes that get their own sample; the ones between are played slightly faster or slower. */
export const ROOT_GAP = 5;
export const rootFor = (base, midi) => base + Math.max(0, Math.round((midi - base) / ROOT_GAP)) * ROOT_GAP;

/** One cycle of a soft sawtooth, with no partial above what the sample rate can hold. */
function sawTable(f, rate, soft) {
  const table = new Float32Array(TABLE + 1), top = Math.min(60, Math.floor((rate * 0.45) / f));
  for (let n = 1; n <= top; n++) { const g = 1 / n ** soft; for (let i = 0; i <= TABLE; i++) table[i] += g * Math.sin((TAU * n * i) / TABLE); }
  return table;
}
const reader = (table, f, rate, phase) => {
  let p = phase * TABLE; const step = (f * TABLE) / rate;
  return () => { const i = p | 0, v = table[i] + (table[i + 1] - table[i]) * (p - i); p += step; if (p >= TABLE) p -= TABLE; return v; };
};
/** Two-pole filter whose cutoff can move every sample. */
function lowpass(rate, q) {
  let low = 0, band = 0; const damp = 1 / q;
  return (x, cutoff) => {
    const g = Math.tan(Math.PI * Math.min(cutoff / rate, 0.45)), a = 1 / (1 + g * (g + damp)), v = a * (band + g * (x - low));
    low += 2 * g * v; band = 2 * v - band;
    return low - g * v;
  };
}
/** Loudest point at 1, and the ends at zero so nothing clicks. */
function finish(data, rate, fade = 0.03) {
  let top = 1e-9; for (const v of data) top = Math.max(top, Math.abs(v));
  const n = Math.min(data.length, Math.round(fade * rate));
  for (let i = 0; i < data.length; i++) data[i] = (data[i] / top) * Math.min(1, (data.length - 1 - i) / n);
  return data;
}
const make = (seconds, rate, fn) => { const d = new Float32Array(Math.round(seconds * rate)); for (let i = 0; i < d.length; i++) d[i] = fn(i / rate, i); return finish(d, rate); };
const swell = (t, up) => (t < up ? 0.5 - 0.5 * Math.cos((Math.PI * t) / up) : 1);

/** rate: samples a second (dark sounds need fewer). make(midi, rate) → samples. */
const VOICES = {
  // The dub chord: detuned saws through a filter that snaps shut.
  stab: { rate: 32000, make: (m, r) => {
    const f = hz(m), t = sawTable(f, r, 1), a = reader(t, f * 0.9965, r, 0.1), b = reader(t, f * 1.0035, r, 0.6), c = reader(t, f / 2, r, 0.3), lp = lowpass(r, 1.6);
    return make(1.5, r, (s) => lp(a() + b() + 0.35 * c(), 420 + 6200 * Math.exp(-s / 0.13) + f * 1.6) * Math.exp(-s / 0.34) * Math.min(1, s / 0.003));
  } },
  // Slow pad: soft saws that open and close over seconds.
  swell: { rate: 24000, make: (m, r) => {
    const f = hz(m), t = sawTable(f, r, 1.15), parts = [0.9955, 1, 1.0048].map((d, i) => reader(t, f * d, r, i * 0.37)), lp = lowpass(r, 0.8);
    return make(7, r, (s) => lp(parts.reduce((v, p) => v + p(), 0), 700 + 3600 * swell(s, 2.6) * Math.exp(-Math.max(0, s - 2.6) / 2.4)) * swell(s, 1.3) * Math.exp(-Math.max(0, s - 2.2) / 1.5));
  } },
  // Water drop: a sine that starts a little sharp.
  drop: { rate: 32000, make: (m, r) => {
    const f = hz(m); let p = 0;
    return make(1.6, r, (s) => { p += (f * (1 + 0.09 * Math.exp(-s / 0.012))) / r; return (Math.sin(TAU * p) + 0.22 * Math.sin(TAU * p * 2) * Math.exp(-s / 0.12) + 0.08 * Math.sin(TAU * p * 3.01) * Math.exp(-s / 0.04)) * Math.exp(-s / 0.3) * Math.min(1, s / 0.002); });
  } },
  // Glass bell: one sine bending another, at a ratio that isn't whole.
  glass: { rate: 44100, make: (m, r) => {
    const f = hz(m);
    return make(2.8, r, (s) => (Math.sin(TAU * f * s + 1.5 * Math.exp(-s / 0.35) * Math.sin(TAU * f * 3.5 * s)) + 0.3 * Math.sin(TAU * f * 1.003 * s)) * Math.exp(-s / 0.75) * Math.min(1, s / 0.002));
  } },
  keys: { rate: 32000, make: (m, r) => {
    const f = hz(m);
    return make(2.4, r, (s) => (Math.sin(TAU * f * s + 0.9 * Math.exp(-s / 0.5) * Math.sin(TAU * f * s)) + 0.1 * Math.exp(-s / 0.05) * Math.sin(TAU * f * 7 * s)) * Math.exp(-s / 0.7) * Math.min(1, s / 0.004) * (1 + 0.1 * Math.sin(TAU * 4.6 * s)));
  } },
  // Deep bass: a sine, plus its first few overtones, which are all a phone speaker can play.
  sub: { rate: 24000, make: (m, r) => {
    const f = hz(m);
    return make(1.2, r, (s) => { const x = Math.sin(TAU * f * s) + 0.5 * Math.sin(TAU * f * 2 * s) * Math.exp(-s / 0.6) + 0.45 * Math.sin(TAU * f * 3 * s) * Math.exp(-s / 0.4) + 0.2 * Math.sin(TAU * f * 4 * s) * Math.exp(-s / 0.3); return Math.tanh(x * 1.2) * Math.exp(-s / 0.42) * Math.min(1, s / 0.008); });
  } },
  // Heartbeat: a kick heard through a wall.
  kick: { rate: 32000, drum: true, make: (m, r) => {
    let p = 0;
    return make(0.5, r, (s) => { p += (48 + 190 * Math.exp(-s / 0.03)) / r; return Math.tanh(2.6 * Math.sin(TAU * p)) * Math.exp(-s / 0.14) * Math.min(1, s / 0.002) + 0.28 * Math.sin(TAU * 310 * s) * Math.exp(-s / 0.022); });
  } },
  // Tick: hiss, longer the higher it sits.
  tick: { rate: 44100, drum: true, make: (m, r) => {
    const rng = createRng(m), place = m - 60, len = 0.016 + 0.014 * place; let a = 0, b = 0;
    return make(0.06 + len * 5, r, (s) => { const x = rng() * 2 - 1, y = x - a; a = x; const z = y - b * 0.4; b = y; return z * Math.exp(-s / len) * Math.min(1, s / 0.001); });
  } },
  // Knock: a woody tap.
  knock: { rate: 32000, drum: true, make: (m, r) => {
    const f = 230 * 2 ** ((m - 60) / 5), rng = createRng(m);
    return make(0.3, r, (s) => Math.sin(TAU * f * s) * Math.exp(-s / 0.045) + 0.5 * Math.sin(TAU * f * 2.76 * s) * Math.exp(-s / 0.018) + 0.35 * (rng() * 2 - 1) * Math.exp(-s / 0.005));
  } },
};

/** @returns {{data: Float32Array, rate: number, root: number}} the sample that plays a note */
export function sampleFor(sound, base, midi) {
  const v = VOICES[sound], root = v.drum ? midi : rootFor(base, midi);
  return { data: v.make(root, v.rate), rate: v.rate, root };
}
export const isDrum = (sound) => Boolean(VOICES[sound].drum);

/** Room echo: noise that fades and gets darker. Side 0 or 1 gives a wide pair. */
export function roomEcho(rate, seconds, side) {
  const rng = createRng(900 + side), d = new Float32Array(Math.round(rate * seconds)); let low = 0, sum = 0;
  for (let i = 0; i < d.length; i++) {
    const s = i / rate, k = 1 - Math.exp((-TAU * (500 + 5200 * Math.exp(-s / 0.55))) / rate);
    low += k * (rng() * 2 - 1 - low);
    d[i] = low * Math.exp((-5.2 * s) / seconds) * Math.min(1, s / 0.035); sum += d[i] ** 2;
  }
  const g = 1 / Math.sqrt(sum); for (let i = 0; i < d.length; i++) d[i] *= g;
  return d;
}

/** A bed of air that loops without a seam. @returns {Float32Array} */
export function airLoop(kind, rate, seconds = 9, side = 0) {
  const n = Math.round(rate * seconds), blend = Math.round(rate * 1.5), total = n + blend, rng = createRng(kind.length * 77 + side), raw = new Float32Array(total);
  const white = () => rng() * 2 - 1, pole = (f) => 1 - Math.exp((-TAU * f) / rate); let a = 0, b = 0, c = 0;
  const turns = (s, k, off = 0) => Math.sin((TAU * k * s) / seconds + off);
  for (let i = 0; i < total; i++) {
    const s = i / rate, w = white();
    if (kind === 'rain') { a += pole(3800) * (w - a); b += pole(500) * (a - b); raw[i] = (a - b) * 0.35; }
    else if (kind === 'wind') { const f = 330 + 190 * turns(s, 1) + 90 * turns(s, 3, 1 + side); a += pole(f) * (w - a); b += pole(f) * (a - b); raw[i] = b * (1.6 + 0.8 * turns(s, 2, side)); }
    else if (kind === 'waves') { const up = 0.5 + 0.5 * turns(s, 1, side * 0.5), g = up ** 2.2; a += pole(350 + 1700 * g) * (w - a); raw[i] = a * (0.12 + g); }
    else { a += pole(5200) * (w - a); c += pole(900) * (a - c); raw[i] = (a - c) * 0.16; }
  }
  // Single drops, or dust on a record.
  const specks = kind === 'rain' ? seconds * 16 : kind === 'tape' ? seconds * 5 : 0;
  for (let k = 0; k < specks; k++) {
    const at = Math.floor(rng() * n), f = kind === 'rain' ? 900 + rng() * 2600 : 2500, len = kind === 'rain' ? 0.012 : 0.0012, g = (kind === 'rain' ? 0.3 : 0.3) * rng() ** 2;
    for (let i = 0; i < len * 5 * rate && at + i < total; i++) raw[at + i] += g * Math.sin((TAU * f * i) / rate) * Math.exp(-i / (len * rate));
  }
  const out = raw.slice(0, n);
  for (let i = 0; i < blend; i++) { const t = i / blend; out[i] = raw[i] * Math.sqrt(t) + raw[n + i] * Math.sqrt(1 - t); }
  let sum = 0; for (const v of out) sum += v * v;
  const g = 0.12 / Math.sqrt(sum / n); for (let i = 0; i < n; i++) out[i] *= g;
  return out;
}
