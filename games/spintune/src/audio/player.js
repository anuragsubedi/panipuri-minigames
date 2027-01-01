/** Plays one loop at a time and changes smoothly between circle counts. Keeps turning, silently, without sound. */
import { SOUND, TONES } from '../config.js';
import { createKeeper } from '../../../../shared/js/keeper.js';
import { renderLoop } from './render.js';

const wrap = (v, size) => ((v % size) + size) % size;

export function createPlayer({ onState = () => {} } = {}) {
  let out = null, spun = null, count = 1, playing = false, muted = false, clip = null, told = '', tone = TONES[0];
  let voice = null; // {source, gain, origin}: origin is the context time at which its loop began
  let soon = 0, wall = 0, held = 0; // the loop began at `wall` on the page's clock; `held` is where it stands while paused
  const MOST = 6e6; // samples kept, about 24 MB
  const cache = new Map(), seconds = () => performance.now() / 1000;

  const keeper = createKeeper({
    open: () => new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'balanced' }),
    build(ctx) { const cut = clip; voice = null; clip = null; cut?.done?.(); out = ctx.createGain(); out.gain.value = muted ? 0 : 1; out.connect(ctx.destination); if (playing) start(); },
  });
  const loop = () => spun.tune.seconds;
  const live = () => Boolean(voice) && keeper.alive;
  const place = () => (live() ? wrap(keeper.ctx.currentTime - voice.origin, loop()) : wrap(seconds() - wall, loop()));
  function tell() { const s = `${playing}${keeper.needsTap}${muted}${Boolean(clip)}`; if (s !== told) { told = s; onState(); } }

  function bufferFor(ctx) {
    const key = `${spun.tune.id}:${count}:${tone.id}:${ctx.sampleRate}`;
    if (!cache.has(key) || cache.get(key).spun !== spun) {
      const data = renderLoop({ series: spun.series, count, notes: spun.tune.notes, seconds: loop(), tuned: spun.tuned(count), rate: ctx.sampleRate, sound: SOUND, harmonics: tone.harmonics });
      const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate); buffer.getChannelData(0).set(data);
      cache.delete(key); cache.set(key, { spun, buffer });
      let held = 0; for (const [k, v] of [...cache].reverse()) { held += v.buffer.length; if (held > MOST && k !== key) cache.delete(k); }
    }
    return cache.get(key).buffer;
  }
  function hush(v, over) {
    if (!v) return;
    const t = keeper.ctx.currentTime; v.gain.gain.cancelScheduledValues(t); v.gain.gain.setTargetAtTime(0, t, over / 3); v.source.stop(t + over * 2.5);
  }
  /** Brings in the loop for the current circles at the place the picture has reached. */
  function start(over = SOUND.crossfade) {
    const ctx = keeper.ctx; if (!ctx || !spun) return;
    const buffer = bufferFor(ctx), at = ctx.currentTime + 0.02, from = wrap(place() + (at - ctx.currentTime), loop()), old = voice;
    const source = ctx.createBufferSource(), gain = ctx.createGain();
    source.buffer = buffer; source.loop = true; source.connect(gain).connect(out);
    gain.gain.setValueAtTime(0, at); gain.gain.linearRampToValueAtTime(1, at + over); source.start(at, Math.min(from, buffer.duration - 0.001));
    voice = { source, gain, origin: at - from }; hush(old, over);
  }
  function endClip() { const c = clip; if (!c) return; clip = null; hush(c, 0.04); c.done?.(); tell(); }

  setInterval(() => {
    const state = keeper.watch();
    if (state === 'ok' && live()) wall = seconds() - place();
    if (state === 'lost') voice = null;
    if (state === 'ok' && playing && !voice && !clip && keeper.alive) start();
    tell();
  }, 500);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (playing || clip) { if (playing) { held = place(); } endClip(); hush(voice, SOUND.fade); voice = null; keeper.want(false); setTimeout(() => { if (document.hidden) keeper.sleep(); }, 300); } }
    else if (playing) { wall = seconds() - held; keeper.want(true); keeper.wake(); tell(); }
  });

  return {
    get playing() { return playing; },
    get muted() { return muted; },
    get needsTap() { return (playing || Boolean(clip)) && keeper.needsTap; },
    get clipping() { return Boolean(clip); },
    get audible() { return live(); },
    /** Where the loop is, 0 to 1, as heard now rather than as sent to the speaker. */
    turn() {
      if (!spun) return 0;
      if (!playing) return held / loop();
      const late = live() ? keeper.ctx.outputLatency || keeper.ctx.baseLatency || 0 : 0;
      return wrap(place() - Math.min(late, 0.4), loop()) / loop();
    },
    /** Change the tune. It starts from its beginning. */
    load(next, circles) { endClip(); if (keeper.ctx) hush(voice, SOUND.fade); voice = null; spun = next; count = circles; held = 0; wall = seconds(); if (playing && keeper.ctx) start(); },
    /** Change how the same tune is played, without losing the place in it. */
    swap(next, circles) {
      const at = this.turn() * next.tune.seconds, old = voice; clearTimeout(soon);
      voice = null; spun = next; count = circles; held = at; wall = seconds() - at; if (playing && keeper.ctx && old) { start(); hush(old, SOUND.crossfade); }
    },
    tone(next) { if (next === tone) return; tone = next; if (playing && voice && keeper.ctx) start(); },
    /** Move to a place in the loop while paused. @param {number} turn 0 to 1 */
    seek(turn) { if (!playing && spun) held = turn * loop(); },
    circles(n) {
      if (n === count) return; count = n; clearTimeout(soon);
      // A dragged slider asks for many counts. Only the one it rests on is worth computing.
      soon = setTimeout(() => { if (playing && voice && keeper.ctx) start(); }, 50);
    },
    play() { if (playing || !spun) return; endClip(); playing = true; wall = seconds() - held; keeper.want(true); if (!keeper.tap() && keeper.ctx) start(); tell(); },
    pause() { if (!playing) return; held = place(); playing = false; if (keeper.ctx) hush(voice, SOUND.fade); voice = null; keeper.want(false); setTimeout(() => { if (!playing && !clip) keeper.sleep(); }, 400); tell(); },
    mute(on) { muted = on; if (keeper.ctx) out.gain.setTargetAtTime(on ? 0 : 1, keeper.ctx.currentTime, 0.02); tell(); },
    /** Call whenever a finger lifts, so a phone can give the sound back. */
    tap() { keeper.tap(); tell(); },
    /** Plays part of a recording once, in place of the tune. */
    clip({ data, rate }, from, length, done) {
      this.pause(); endClip(); keeper.want(true); keeper.tap(); const ctx = keeper.ctx; if (!ctx) { done?.(); return; }
      const first = Math.floor(from * rate), part = data.subarray(first, Math.min(data.length, first + Math.floor(length * rate))), buffer = ctx.createBuffer(1, Math.max(1, part.length), rate);
      buffer.getChannelData(0).set(part);
      const source = ctx.createBufferSource(), gain = ctx.createGain(), t = ctx.currentTime + 0.02; source.buffer = buffer; source.connect(gain).connect(out);
      gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(0.9, t + 0.05); source.start(t);
      const mine = clip = { source, gain, done }; source.onended = () => { if (clip === mine) { clip = null; keeper.want(false); done?.(); tell(); } }; tell();
    },
    endClip,
  };
}
