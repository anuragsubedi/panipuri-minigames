/**
 * The mixing desk. Knocks from the physics become sounds placed around the listener; a near and a far
 * bus share one room echo, a crowd layer carries what individual voices can't, and a limiter keeps
 * thousands of falls from distorting.
 */
import { FINISHES } from '../config.js';
import { surfaceUnder } from '../room.js';
import { MIX, chooseVoices, placeSound } from './plan.js';
import { MATERIALS, SURFACES, crowd, roomEcho, rumble, strike } from './synth.js';

export const SOUNDS = ['real', 'chimes', 'off'];
const TAKES = 6, VOICES = 48;
/** After this long (ms), Topple starts on a new audio context, in case the old one went silent without a sign. */
const FRESH = 20000;
/** One tap arrives as several events this close together (ms), and must not start several contexts. */
const YOUNG = 400;
const SCALE = [0, 2, 4, 7, 9]; // major pentatonic: any order sounds fine

/**
 * @param {() => BaseAudioContext} open makes the audio context; tests pass an offline one
 * @param {() => number} clock milliseconds
 */
export function createSound(open = () => new (window.AudioContext || window.webkitAudioContext)(), clock = () => performance.now()) {
  let ctx = null, buses = null, bank = null, mode = 'real', note = 0, allowance = MIX.burst, last = 0, bed = null, roller = null, ticked = 0;
  let ends = [];
  // Health of the context: when it was made, its last reading, checks it has failed, contexts tried since one worked.
  let born = 0, seen = 0, failed = 0, stale = false, tries = 0;

  const buffer = (data) => { const list = Array.isArray(data) ? data : [data], b = ctx.createBuffer(list.length, list[0].length, ctx.sampleRate); list.forEach((d, i) => b.copyToChannel(d, i)); return b; };
  const gainOf = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };

  function build() {
    const rate = ctx.sampleRate;
    // Samples outlive a context, so replacing one costs almost nothing. A headset or a call can change the rate.
    if (bank?.rate !== rate) {
      const takes = (kind) => Array.from({ length: TAKES }, (_, i) => buffer(strike(kind, i, rate)));
      bank = {
        rate, echo: buffer([roomEcho(rate, 0), roomEcho(rate, 1)]),
        hit: FINISHES.map((f) => takes(MATERIALS[f.id])),
        land: Object.fromEntries(Object.entries(SURFACES).map(([k, s]) => [k, takes(s)])),
        crowd: FINISHES.map(() => null), rumble: null, last: {},
      };
    }
    const limit = ctx.createDynamicsCompressor();
    limit.threshold.value = -9; limit.knee.value = 6; limit.ratio.value = 14; limit.attack.value = 0.002; limit.release.value = 0.12;
    limit.connect(ctx.destination);
    const master = gainOf(1.75, limit);
    const echo = ctx.createConvolver();
    echo.normalize = false;
    echo.buffer = bank.echo;
    echo.connect(gainOf(0.3, master));
    // Two buses instead of a filter on every voice: close and crisp, or distant, dull and echoey.
    const near = gainOf(0.8, master), far = gainOf(0.8), dull = ctx.createBiquadFilter();
    dull.type = 'lowpass'; dull.frequency.value = 2600;
    far.connect(dull); dull.connect(gainOf(0.8, master));
    near.connect(gainOf(0.35, echo)); dull.connect(gainOf(0.9, echo));
    buses = { master, near, far, echo };
  }

  /**
   * A new context in place of the old one. iPhones can leave a context stuck: "interrupted", or "running"
   * with a stopped clock, and then resume() does nothing for as long as the page lives.
   */
  function renew() {
    const old = ctx;
    try { old?.close?.()?.catch(() => {}); } catch { /* Already closed. */ }
    bed = roller = null; ends = []; last = ticked = seen = failed = 0; stale = false; born = clock();
    try {
      // "playback" sounds even when the ringer is off, but can be refused while a call holds the speaker. Then
      // every other try asks for the default, which shares it.
      if (globalThis.navigator?.audioSession) navigator.audioSession.type = tries++ % 2 ? 'auto' : 'playback';
      ctx = open(); build();
    } catch { ctx = null; return; }
    resume();
  }
  function resume() { ctx.resume?.()?.catch(() => {}); }

  function loop(data, to) {
    const s = ctx.createBufferSource(), g = gainOf(0, to);
    s.buffer = data; s.loop = true; s.connect(g); s.start();
    return { source: s, gain: g.gain };
  }

  /** A different take each time, so repeats never sound like a machine gun. */
  function pick(list, key) {
    let i = Math.floor(Math.random() * list.length);
    if (i === bank.last[key]) i = (i + 1) % list.length;
    bank.last[key] = i;
    return list[i];
  }

  function voice(k, at, speed) {
    const out = ctx.createGain(), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const bus = k.far > 0.35 ? buses.far : buses.near;
    if (pan) { pan.pan.value = k.pan; out.connect(pan); pan.connect(bus); } else out.connect(bus);
    // Bigger things ring lower; slow motion drops the pitch too, but not all the way.
    const pitch = k.size ** -0.62 * (speed < 1 ? 0.55 + 0.45 * speed : 1);
    if (mode === 'chimes') {
      if (k.flat) return;
      const step = note++ % 24, up = step < 12 ? step : 24 - step, tone = ctx.createOscillator();
      tone.type = 'sine';
      tone.frequency.value = (392 * 2 ** ((SCALE[up % 5] + 12 * Math.floor(up / 5)) / 12)) * k.size ** -0.5;
      out.gain.setValueAtTime(0, at);
      out.gain.linearRampToValueAtTime(Math.min(0.24, 0.5 * k.gain), at + 0.004);
      out.gain.exponentialRampToValueAtTime(0.0003, at + 0.8);
      tone.connect(out); tone.start(at); tone.stop(at + 0.82);
      ends.push(at + 0.5);
      return;
    }
    out.gain.value = Math.min(1.25, k.gain) * (0.85 + Math.random() * 0.3);
    const add = (data, rate, level) => {
      const s = ctx.createBufferSource();
      s.buffer = data;
      s.playbackRate.value = rate * (0.94 + Math.random() * 0.12);
      if (level < 0.999) { const g = gainOf(level, out); s.connect(g); } else s.connect(out);
      s.start(at);
      ends.push(at + data.duration / rate);
    };
    const under = k.flat ? SURFACES[k.surface] : null;
    add(pick(bank.hit[k.finish], `h${k.finish}`), pitch, under ? 0.62 * (1 - under.soak) : 0.8);
    if (under) add(pick(bank.land[k.surface], k.surface), pitch ** 0.7, 0.75);
  }

  return {
    get ready() { return Boolean(ctx) && ctx.state === 'running'; },
    get voices() { return ends.length; },
    /** Call from a tap: browsers only allow sound after one. @param {boolean} again also replace a context that has been around a while */
    unlock(again = false) {
      if (mode === 'off') return;
      if (!ctx || (again && clock() - born > FRESH)) renew(); else this.tap();
    },
    /** Call on every tap: brings back sound the phone has cut off. */
    tap() {
      if (!ctx || mode === 'off') return;
      if (clock() - born < YOUNG) { if (ctx.state !== 'running') resume(); } else if (stale || ctx.state !== 'running') renew();
    },
    /** Call about twice a second: notices a context that has stopped, and nudges it in case no tap is needed. */
    watch() {
      if (!ctx || mode === 'off') return;
      const now = ctx.currentTime, alive = ctx.state === 'running' && now > seen;
      seen = now;
      if (alive) { failed = tries = 0; return; }
      if (++failed < 2) return;
      stale = true;
      if (failed > 6) return;
      if (ctx.state === 'running') ctx.suspend?.()?.catch(() => {});
      resume();
    },
    pause() { if (ctx?.state === 'running') ctx.suspend?.()?.catch(() => {}); },
    /** Back on screen. Whatever the context claims, the next tap replaces it. */
    wake() { if (!ctx) return; stale = true; failed = 0; if (mode !== 'off') resume(); },
    set mode(m) { mode = m; if (m === 'off') this.pause(); },
    restart() { note = 0; allowance = MIX.burst; },

    /**
     * @param {Float32Array} knocks i, x, y, z, power, flat for each
     * @param {{dominoes: object[], balls: object[]}} built
     * @param {{eye: number[], yaw: number, speed: number, at?: number}} ear
     */
    hear(knocks, built, { eye, yaw, speed, at }) {
      if (!ctx || mode === 'off' || (at === undefined && ctx.state !== 'running')) return;
      const now = at ?? ctx.currentTime;
      ends = ends.filter((t) => t > now);
      allowance = Math.min(MIX.burst, allowance + Math.max(0, now - last) * MIX.rate);
      last = now;
      const list = [], n = built.dominoes.length;
      for (let q = 0; q < knocks.length; q += 6) {
        const [i, x, y, z, power, flat] = knocks.subarray(q, q + 6), d = built.dominoes[i];
        const k = { x, y, z, power, flat: flat > 0.5, size: d ? d.s : built.balls[i - n].r * 2.4, finish: d ? d.m ?? 0 : 1 };
        Object.assign(k, placeSound(k, { eye, yaw }));
        if (k.flat) k.surface = surfaceUnder(x, y, z);
        list.push(k);
      }
      const { play, crowd: rest } = chooseVoices(list, Math.min(allowance, VOICES - ends.length));
      allowance -= play.length;
      // Spread over the time the slice covers, or a whole frame's knocks would land as one.
      for (const k of play) voice(k, now + Math.random() * 0.016, speed);

      if (mode !== 'real') return;
      const main = play[0]?.finish ?? bed?.finish ?? 0;
      if (rest > 0.02 && bed?.finish !== main) {
        bed?.gain.setTargetAtTime(0, now, 0.1); bed?.source.stop(now + 0.6);
        bed = { finish: main, ...loop(bank.crowd[main] ??= buffer(crowd(MATERIALS[FINISHES[main].id], ctx.sampleRate)), buses.near) };
      }
      bed?.gain.setTargetAtTime(Math.min(0.55, rest * 0.32), now, rest > 0.02 ? 0.05 : 0.16);
    },
    /** Rolling balls: how fast the liveliest one goes, and where. */
    roll(speed, at, ear) {
      if (!ctx || mode === 'off' || ctx.state !== 'running') return;
      if (!roller) { if (speed < 0.5) return; roller = loop(bank.rumble ??= buffer(rumble(ctx.sampleRate)), buses.near); }
      const { gain } = at ? placeSound({ ...at, power: 6, size: 1 }, ear) : { gain: 0 };
      roller.gain.setTargetAtTime(Math.min(0.5, gain * speed * 0.05), ctx.currentTime, 0.08);
      roller.source.playbackRate.setTargetAtTime(0.6 + Math.min(1.6, speed * 0.07), ctx.currentTime, 0.1);
    },
    /** A quiet tick as a domino is set down. */
    place(finish = 0) {
      if (!ctx || mode === 'off' || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      if (now - ticked < 0.028) return;
      ticked = now;
      const s = ctx.createBufferSource(), g = gainOf(0.1, buses.near);
      s.buffer = pick(bank.hit[finish], 'p'); s.playbackRate.value = 1.15 + Math.random() * 0.2;
      s.connect(g); s.start(now);
    },
    hush() { if (!ctx) return; const t = ctx.currentTime; bed?.gain.setTargetAtTime(0, t, 0.08); roller?.gain.setTargetAtTime(0, t, 0.08); },
  };
}
