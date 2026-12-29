/**
 * The mixing desk for one audio context, live or offline. Each layer has a strip (filter, pan, sends);
 * strips meet a shared dub echo and one shared room, then a treble lift and a limiter.
 *
 *   note → strip → dry ───────────────┐
 *                ├→ echo ⟲ filters ───┼→ tone → limiter → out
 *                └→ room ─────────────┘
 */
import { AUDIO, soundOf } from '../config.js';
import { ticksPerSecond } from '../play/transport.js';
import { airLoop, isDrum, roomEcho, rootFor, sampleFor } from './synth.js';

/** Samples outlive an audio context, so replacing a stuck one costs almost nothing. */
export function createBank() {
  const notes = new Map(), rooms = new Map(), airs = new Map();
  const buffer = (list, rate) => { const b = new AudioBuffer({ numberOfChannels: list.length, length: list[0].length, sampleRate: rate }); list.forEach((d, i) => b.copyToChannel(d, i)); return b; };
  const keep = (map, key, fn) => { if (!map.has(key)) map.set(key, fn()); return map.get(key); };
  return {
    note(sound, midi) {
      const { base } = soundOf(sound), root = isDrum(sound) ? midi : rootFor(base, midi);
      return keep(notes, `${sound}${root}`, () => { const s = sampleFor(sound, base, midi); return { buffer: buffer([s.data], s.rate), root: s.root }; });
    },
    room: (rate, seconds) => keep(rooms, `${rate}/${seconds}`, () => buffer([roomEcho(rate, seconds, 0), roomEcho(rate, seconds, 1)], rate)),
    air: (kind) => keep(airs, kind, () => buffer([airLoop(kind, 22050, 9, 0), airLoop(kind, 22050, 9, 1)], 22050)),
  };
}

/** Layers with ids from here on aren't part of the piece: notes played by hand on the pad. */
export const GUEST = 900;

// Tape warmth. Quiet sound passes at exactly its own level: any gain here would build up in the echo's loop.
const SOFT = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i / 128 - 1) * 1.2) / 1.2);

export function createDesk(ctx, bank, { light = false } = {}) {
  const gain = (v, ...to) => { const g = ctx.createGain(); g.gain.value = v; to.forEach((n) => g.connect(n)); return g; };
  const filter = (type, f, q, to) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; if (to) b.connect(to); return b; };
  // Settings are repeated all the time, and every call would lengthen the parameter's list of events.
  const aims = new Map();
  const ease = (param, v, tau = 0.08) => { const was = aims.get(param); if (was !== undefined && Math.abs(was - v) <= Math.abs(v) * 0.002) return; aims.set(param, v); param.setTargetAtTime(v, ctx.currentTime, tau); };

  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -10; limit.knee.value = 8; limit.ratio.value = 12; limit.attack.value = 0.004; limit.release.value = 0.18;
  const out = gain(0, ctx.destination), volume = gain(0.9, limit); 
  // The limiter turns itself up and lets the first milliseconds through, so leave room after it.
  limit.connect(gain(0.78, out));
  // Rumble no phone can play still costs loudness.
  const floor = filter('highpass', 28, 0.7, volume), shine = filter('highshelf', 1100, 0.7, floor), duck = gain(1, shine), solid = gain(1, floor);

  const room = ctx.createConvolver(); room.normalize = false; room.buffer = bank.room(ctx.sampleRate, light ? 1.4 : AUDIO.roomSeconds);
  const roomOut = gain(0.5, duck), roomIn = gain(1, room); room.connect(roomOut);

  // Two delays that feed each other, so repeats cross from side to side. Every trip loses highs and lows.
  const echoIn = gain(1), pair = ctx.createChannelMerger(2), echoOut = gain(0.5, duck, roomIn);
  const sides = [0, 1].map(() => { const d = ctx.createDelay(2), hp = filter('highpass', 140, 0.6), lp = filter('lowpass', 2100, 0.6), warm = ctx.createWaveShaper(), back = gain(0.5); warm.curve = SOFT; d.connect(hp); hp.connect(lp); lp.connect(warm); warm.connect(back); return { d, lp, warm, back }; });
  echoIn.connect(sides[0].d); sides[0].back.connect(sides[1].d); sides[1].back.connect(sides[0].d);
  sides.forEach((s, i) => s.warm.connect(pair, 0, i)); pair.connect(echoOut);
  // Worn tape: the echo's pitch wanders a little.
  const wobble = ctx.createOscillator(), depth = gain(0.0011); wobble.frequency.value = 0.23; wobble.connect(depth); sides.forEach((s) => depth.connect(s.d.delayTime)); wobble.start();

  const strips = new Map(), playing = [];
  let shape = { attack: 0.004, drums: 1, duck: 0, cutoff: 4000, shine: 0, echo: 0.5, feedback: 0.4, room: 0.4 }, air = null, bend = { cutoff: 1, feedback: 0 };

  function strip(id, sound) {
    const key = `${id}/${sound}`;
    let s = strips.get(key);
    if (s) return s;
    const bright = soundOf(sound).drum || soundOf(sound).bass, pan = ctx.createStereoPanner ? ctx.createStereoPanner() : gain(1);
    s = { id, sound, bright, echo: gain(0, echoIn), room: gain(0, roomIn), in: null };
    if (pan.pan) pan.pan.value = bright && sound !== 'tick' && sound !== 'knock' ? 0 : [-0.28, 0.3, -0.12, 0.18, 0.4, -0.4][id % 6];
    pan.connect(bright ? solid : duck);
    s.in = filter('lowpass', bright ? 9000 : shape.cutoff, 0.9, pan); s.in.connect(s.echo); s.in.connect(s.room); s.pan = pan;
    strips.set(key, s);
    return s;
  }
  function silence(v, at, tau) { v.env.gain.cancelScheduledValues(at); v.env.gain.setTargetAtTime(0, at, tau); try { v.source.stop(at + tau * 6); } catch { /* Already over. */ } }

  const desk = {
    ctx,
    get voices() { return playing.length; },
    /** Fade everything in or out. */
    fade(v, tau = 0.06) { const t = ctx.currentTime; out.gain.cancelScheduledValues(t); out.gain.setTargetAtTime(v, t, tau); },
    /** The offline version of fade: a fixed plan. */
    plan(points) { points.forEach(([v, t], i) => (i ? out.gain.linearRampToValueAtTime(v, t) : out.gain.setValueAtTime(v, t))); },

    /** Fit the desk to the piece. Cheap enough to call on every slider step. */
    set(piece, next, tau = 0.08) {
      shape = next;
      const d = AUDIO.echoTicks / ticksPerSecond(piece.tempo);
      sides.forEach((s, i) => { ease(s.d.delayTime, Math.min(1.9, d * (i ? 1.004 : 1)), 0.25); ease(s.back.gain, Math.min(0.88, shape.feedback + bend.feedback), tau); ease(s.lp.frequency, Math.min(6000, 650 + shape.cutoff * 0.35) * bend.cutoff, tau); });
      ease(roomOut.gain, shape.room, tau); ease(shine.gain, shape.shine, tau); ease(echoOut.gain, shape.echo + bend.feedback, tau);
      const known = new Map([...piece.rings, ...piece.pebbles].map((l) => [l.id, l]));
      for (const s of strips.values()) {
        const l = known.get(s.id);
        if (!s.bright) ease(s.in.frequency, Math.max(120, Math.min(14000, shape.cutoff * bend.cutoff)), tau);
        if (s.id >= GUEST) continue;
        ease(s.echo.gain, l ? l.echo / 100 : 0, tau); ease(s.room.gain, l && !soundOf(l.sound).bass && l.sound !== 'kick' ? 0.7 : 0.04, tau);
      }
      desk.air(piece.air, (piece.airLevel / 100) ** 1.5);
    },
    /** A finger on the echo pad: cutoff multiplies the filters, feedback is added. */
    bend(cutoff, feedback) { bend = { cutoff, feedback }; },
    air(kind, level) {
      if (air?.kind !== kind) {
        if (air) { ease(air.gain.gain, 0, 0.6); air.source.stop(ctx.currentTime + 4); air = null; }
        if (kind !== 'none') { const source = ctx.createBufferSource(), g = gain(0, volume); source.buffer = bank.air(kind); source.loop = true; source.connect(g); source.start(); air = { kind, source, gain: g }; }
      }
      if (air) ease(air.gain.gain, level * 1.1, 0.4);
    },
    /**
     * @param {{id, sound, midi: number[], vel, throwIt}} note @param {number} at context time
     * @param {{level: number, echo: number}} layer
     */
    play(note, at, layer) {
      const s = soundOf(note.sound), fresh = !strips.has(`${note.id}/${note.sound}`), to = strip(note.id, note.sound), when = Math.max(at, ctx.currentTime);
      if (fresh) { to.echo.gain.value = layer.echo / 100; to.room.gain.value = s.bass || s.id === 'kick' ? 0.04 : 0.7; }
      if (note.throwIt) { to.echo.gain.setTargetAtTime(1.3, when, 0.005); to.echo.gain.setTargetAtTime(layer.echo / 100, when + 0.25, 0.1); }
      const level = s.gain * (layer.level / 100) ** 1.4 * note.vel * (s.drum ? shape.drums : 1) / Math.sqrt(Math.max(1, note.midi.length * 0.7));
      for (const midi of note.midi) {
        const { buffer, root } = bank.note(note.sound, midi), source = ctx.createBufferSource(), env = ctx.createGain(), rate = 2 ** ((midi - root) / 12);
        source.buffer = buffer; source.playbackRate.value = rate;
        const soft = s.drum || s.bass ? 0.002 : shape.attack;
        env.gain.setValueAtTime(0, when); env.gain.linearRampToValueAtTime(level, when + soft);
        source.connect(env); env.connect(to.in); source.start(when);
        const v = { source, env, id: note.id, start: when, end: when + buffer.duration / rate };
        playing.push(v);
        source.onended = () => { const i = playing.indexOf(v); if (i >= 0) playing.splice(i, 1); env.disconnect(); };
      }
      // Bass plays one note at a time, or low notes pile into mud.
      if (s.bass) for (const v of playing.slice(0, -note.midi.length)) if (v.id === note.id && v.end > when && !v.cut) { v.cut = true; silence(v, when, 0.02); }
      if (s.id === 'kick' && shape.duck > 0.01) { duck.gain.setTargetAtTime(1 - shape.duck, when, 0.012); duck.gain.setTargetAtTime(1, when + 0.07, 0.13); }
      // Counted at the note's own time, because offline everything is handed over at once.
      const sounding = playing.filter((v) => !v.cut && v.end > when);
      let extra = sounding.length - (light ? 16 : AUDIO.voices);
      for (const v of sounding) { if (extra <= 0) break; { v.cut = true; silence(v, when, 0.03); extra--; } }
    },
    /** Forget strips of layers that are gone, once their echo has died. */
    tidy(piece) {
      const known = new Set([...piece.rings, ...piece.pebbles].map((l) => `${l.id}/${l.sound}`));
      for (const [key, s] of strips) if (s.id < GUEST && !known.has(key) && !playing.some((v) => v.id === s.id)) { for (const n of [s.in, s.pan, s.echo, s.room]) n.disconnect(); for (const n of [s.in.frequency, s.echo.gain, s.room.gain]) aims.delete(n); strips.delete(key); }
    },
    /** Less work for a phone that can't keep up. */
    lighten() { light = true; room.buffer = bank.room(ctx.sampleRate, 1.4); },
    /** Drop notes that were handed over but haven't started. */
    cancel(from) { for (const v of [...playing]) if (!v.cut) { v.cut = true; silence(v, from, 0.04); } },
  };
  return desk;
}
