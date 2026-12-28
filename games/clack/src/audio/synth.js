/**
 * Every sound in the room, worked out as samples: no recordings. A struck thing rings at a handful of
 * pitches that die away at their own speeds ("modes"), plus a short burst of noise from the contact
 * itself. Changing those few numbers is what makes plastic, wood, metal and glass. Pure.
 */

/** Modes as [frequency Hz, strength, decay per second]; click is the noise burst and its decay. */
export const MATERIALS = {
  plastic: { modes: [[1580, 0.34, 190], [2740, 0.3, 230], [4380, 0.2, 300], [6900, 0.1, 420]], click: [0.5, 1500], length: 0.07 },
  wood: { modes: [[760, 0.46, 120], [1290, 0.3, 150], [2210, 0.15, 230], [3300, 0.06, 320]], click: [0.34, 1100], length: 0.09 },
  metal: { modes: [[1870, 0.2, 13], [2010, 0.12, 16], [5160, 0.17, 24], [9400, 0.08, 40]], click: [0.3, 2200], length: 0.42 },
  glass: { modes: [[2620, 0.3, 26], [4210, 0.16, 34], [7030, 0.12, 52]], click: [0.26, 2400], length: 0.22 },
};

/** What a falling domino slaps against. `soak` is how much of the domino's own ring the surface swallows. */
export const SURFACES = {
  floor: { modes: [[118, 0.5, 48], [236, 0.4, 62], [405, 0.26, 85], [810, 0.1, 140]], click: [0.12, 420], length: 0.14, soak: 0.15 },
  table: { modes: [[172, 0.56, 26], [298, 0.44, 34], [524, 0.28, 52], [930, 0.12, 90]], click: [0.12, 460], length: 0.2, soak: 0.1 },
  shelf: { modes: [[222, 0.52, 30], [376, 0.36, 40], [702, 0.22, 66]], click: [0.12, 480], length: 0.17, soak: 0.1 },
  ramp: { modes: [[430, 0.42, 58], [790, 0.32, 78], [1420, 0.16, 120]], click: [0.12, 620], length: 0.1, soak: 0.05 },
  rug: { modes: [[82, 0.62, 58], [150, 0.24, 90]], click: [0.05, 190], length: 0.1, soak: 0.72 },
};

/** Repeatable noise, so sounds can be tested. */
export function noiseFrom(seed) {
  let a = (seed * 7919 + 17) | 0;
  return () => { a = (a * 1664525 + 1013904223) | 0; return a / 2147483648; };
}

/**
 * One strike. Each `take` detunes the modes a little, because no two dominoes are cut alike.
 * @returns {Float32Array} samples, peak about 0.9
 */
export function strike({ modes, click: [loud, fade], length }, take, rate) {
  const n = Math.floor(length * rate), out = new Float32Array(n), noise = noiseFrom(take + 1);
  const bent = modes.map(([f, g, d]) => [2 * Math.PI * f * (1 + noise() * 0.045), g * (1 + noise() * 0.3), d * (1 + noise() * 0.15), noise() * 0.4]);
  let low = 0, peak = 1e-6;
  for (let i = 0; i < n; i++) {
    const t = i / rate, x = noise();
    low += (x - low) * 0.5;
    let v = (fade > 700 ? x - low : low) * loud * Math.exp(-t * fade);
    for (const [w, g, d, p] of bent) v += Math.sin(w * t + p) * g * Math.exp(-t * d);
    // A soft start of a third of a millisecond keeps it from being a digital tick.
    v *= Math.min(1, t * 3000) * Math.min(1, (n - i) / (0.008 * rate));
    out[i] = v;
    peak = Math.max(peak, Math.abs(v));
  }
  for (let i = 0; i < n; i++) out[i] *= 0.9 / peak;
  return out;
}

/** Hundreds of overlapping strikes, looping without a seam: a crowd too thick to hear one by one. */
export function crowd(material, rate, seconds = 2.6, perSecond = 210) {
  const n = Math.floor(rate * seconds), out = new Float32Array(n), noise = noiseFrom(99);
  const takes = Array.from({ length: 8 }, (_, i) => strike(material, i + 20, rate));
  for (let k = 0; k < seconds * perSecond; k++) {
    const one = takes[k % takes.length], at = Math.floor(((noise() + 1) / 2) * n), g = 0.15 + 0.85 * ((noise() + 1) / 2) ** 3, step = 0.85 + (noise() + 1) * 0.16;
    for (let i = 0; i * step < one.length - 1; i++) out[(at + i) % n] += one[Math.floor(i * step)] * g;
  }
  let sum = 0;
  for (const v of out) sum += v * v;
  const k = 0.16 / Math.sqrt(sum / n);
  return out.map((v) => Math.max(-1, Math.min(1, v * k)));
}

/** How this furnished room answers a clap: a few early bounces off walls, then a short soft tail. */
export function roomEcho(rate, channel, seconds = 0.62) {
  const n = Math.floor(rate * seconds), out = new Float32Array(n), noise = noiseFrom(5 + channel * 31);
  let low = 0;
  for (let i = 0; i < n; i++) {
    const t = i / rate, dull = Math.max(0.12, 0.62 - t * 1.1); // high notes die first
    low += (noise() - low) * dull;
    out[i] = low * Math.exp(-t * 9.5) * Math.min(1, t / 0.012) * 0.5;
  }
  for (const [ms, g] of [[7.1, 0.5], [11.7, 0.42], [16.9, 0.36], [21.3, 0.28], [29.9, 0.2]]) out[Math.floor(((ms + channel * 1.7) / 1000) * rate)] += g * (noise() > 0 ? 1 : -1);
  return out;
}

/** Low rumble for a rolling ball. */
export function rumble(rate, seconds = 2) {
  const n = Math.floor(rate * seconds), out = new Float32Array(n), noise = noiseFrom(3);
  let a = 0, b = 0;
  const blend = Math.floor(rate * 0.1), raw = Array.from({ length: n + blend }, () => { a += (noise() - a) * 0.09; b += (a - b) * 0.2; return (a - b * 0.5) * 3.2; });
  for (let i = 0; i < n; i++) out[i] = i < blend ? (raw[i] * i + raw[n + i] * (blend - i)) / blend : raw[i];
  return out;
}
