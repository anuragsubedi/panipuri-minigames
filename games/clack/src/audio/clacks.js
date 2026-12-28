/** Domino sounds, made on the spot with Web Audio: wooden clacks, or a chime for each fall. */
const VOICES = 26;
const GAP = 0.007; // seconds between clacks, so a wide front rattles instead of roaring
const SCALE = [0, 2, 4, 7, 9]; // major pentatonic: any order sounds fine

export const SOUNDS = ['clack', 'chimes', 'off'];

export function createClacks() {
  let ctx = null, out = null, takes = [], mode = 'clack', playing = 0, last = 0, note = 0;

  function start() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const squash = ctx.createDynamicsCompressor();
    squash.threshold.value = -16; squash.ratio.value = 4; squash.attack.value = 0.004; squash.release.value = 0.14;
    out = ctx.createGain();
    out.gain.value = 0.75;
    out.connect(squash).connect(ctx.destination);
    takes = Array.from({ length: 6 }, (_, i) => clack(i));
  }

  /** A sharp tick (noise), then two short woody rings. */
  function clack(k) {
    const rate = ctx.sampleRate, n = Math.floor(rate * 0.09);
    const buffer = ctx.createBuffer(1, n, rate), d = buffer.getChannelData(0);
    const f1 = 1650 + k * 95, f2 = 3120 + ((k * 211) % 420), f3 = 640 + k * 22;
    let low = 0;
    for (let i = 0; i < n; i++) {
      const t = i / rate, noise = Math.random() * 2 - 1;
      low += (noise - low) * 0.55;
      d[i] = (noise - low) * Math.exp(-t * 900) * 0.7
        + Math.sin(2 * Math.PI * f1 * t) * Math.exp(-t * 150) * 0.42
        + Math.sin(2 * Math.PI * f2 * t) * Math.exp(-t * 230) * 0.24
        + Math.sin(2 * Math.PI * f3 * t) * Math.exp(-t * 95) * 0.3;
    }
    return buffer;
  }

  return {
    /** Call from a tap: browsers only allow sound after one. */
    unlock: start,
    set mode(m) { mode = m; },
    restart() { note = 0; },
    hear() {},
    /**
     * @param {number} size   domino scale; bigger is lower and louder
     * @param {number} loud   0–1, from distance to the camera
     * @param {number} pan    -1 left … 1 right
     * @param {number} speed  playback speed, so slow motion sounds slow
     */
    fall(size, loud, pan, speed) {
      if (!ctx || mode === 'off' || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      if (mode === 'chimes') note++;
      if (playing >= VOICES || t - last < GAP || loud < 0.02) return;
      last = t;
      const gain = ctx.createGain(), place = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (place) { place.pan.value = pan * 0.7; gain.connect(place).connect(out); } else gain.connect(out);
      let source;
      if (mode === 'chimes') {
        const step = note % 24, up = step < 12 ? step : 24 - step;
        source = ctx.createOscillator();
        source.type = 'sine';
        source.frequency.value = (392 * 2 ** ((SCALE[up % 5] + 12 * Math.floor(up / 5)) / 12)) / size ** 0.5;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.22 * loud, t + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0004, t + 0.7);
        source.stop(t + 0.72);
      } else {
        source = ctx.createBufferSource();
        source.buffer = takes[Math.floor(Math.random() * takes.length)];
        source.playbackRate.value = (0.92 + Math.random() * 0.17) * size ** -0.6 * (speed < 1 ? 0.55 + 0.45 * speed : 1);
        gain.gain.value = loud * Math.min(1.5, 0.55 * size ** 0.5) * (0.8 + Math.random() * 0.35);
      }
      source.connect(gain);
      playing++;
      source.onended = () => { playing--; gain.disconnect(); };
      source.start(t);
    },
  };
}
