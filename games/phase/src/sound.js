/** Synthesize one pitched impact buffer for a scene and voice index. */
export function synthesize(ctx, i, scene, count, notes) {
  const tau = 2 * Math.PI;
  const j = (21 * (count - 1 - i)) / (count - 1),
    k = Math.round((j * notes.length) / 5),
    midi = [36, 41, 33, 38, 45, 39][scene] + notes[k % notes.length] + Math.floor(k / notes.length) * 12;
  const pitch = 440 * 2 ** ((midi - 69) / 12),
    rate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.ceil(rate * 1.6), rate),
    data = buffer.getChannelData(0);
  for (let k = 0; k < data.length; k++) {
    const t = k / rate,
      a = tau * pitch * t;
    data[k] =
      0.112 *
      (1 - j * 0.022) *
      (1 - Math.exp(-t * 650)) *
      (Math.sin(a) * Math.exp(-t * ([4, 2.9, 7, 3.6, 3, 3][scene] + j * 0.18)) +
        0.31 * Math.sin([2.006, 3.01, 1.5, 2.75, 2.01, 2.01][scene] * a) * Math.exp(-11 * t) +
        0.22 * Math.sin(4.15 * a) * Math.exp(-28 * t) +
        0.09 * Math.sin(6.8 * a) * Math.exp(-62 * t));
  }
  return buffer;
}
