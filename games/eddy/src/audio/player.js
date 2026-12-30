/** Plays a piece: turns ticks into notes on the desk, a little ahead of time, and survives a lost context. */
import { AUDIO, TICKS_PER_BAR } from '../config.js';
import { notesBetween } from '../play/sequence.js';
import { shapeOf, tide } from '../play/shape.js';
import { retime, startAt, tickAt, timeOf } from '../play/transport.js';
import { createBank, createDesk } from './desk.js';
import { createKeeper } from '../../../../shared/js/keeper.js';

/**
 * @param {{piece: () => object, hour: () => number, onState?: () => void}} p
 */
export function createPlayer({ piece, hour, onState = () => {} }) {
  const bank = createBank(), seconds = () => performance.now() / 1000;
  let desk = null, playing = false, light = false, done = 0, hidden = false, told = '';
  // The rings turn before there is any sound, so until then the page's own clock drives them.
  let wall = startAt(0, seconds(), piece().tempo), sound = null, queue = [];

  const keeper = createKeeper({
    open: () => new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'balanced' }),
    build: (ctx) => { desk = createDesk(ctx, bank, { light }); sound = null; desk.set(piece(), mould(), 0.01); desk.fade(1); },
  });
  const mould = () => { const s = shapeOf(piece(), hour()); return { ...s, cutoff: s.cutoff * tide(piece().drift, now()) }; };
  const live = () => playing && keeper.alive && sound;
  const now = () => (live() ? tickAt(sound, desk.ctx.currentTime) : tickAt(wall, frozen ?? seconds()));
  let frozen = null;

  function anchor() { sound = startAt(tickAt(wall, frozen ?? seconds()), desk.ctx.currentTime + 0.05, piece().tempo); done = sound.tick; frozen = null; queue = []; }
  function follow() { if (live()) { wall = startAt(now(), seconds(), piece().tempo); } }
  function tell() { const s = `${playing}${keeper.needsTap}`; if (s !== told) { told = s; onState(); } }

  function schedule() {
    if (!playing || !desk || !keeper.alive) return;
    if (!sound) anchor();
    const time = desk.ctx.currentTime, to = tickAt(sound, time + (hidden ? AUDIO.aheadHidden : AUDIO.ahead)), here = tickAt(sound, time);
    // After a long stall, carry on from now instead of playing everything that was missed at once.
    if (done < here - 1) done = here;
    if (to <= done) return;
    const p = piece(), layers = new Map([...p.rings, ...p.pebbles].map((l) => [l.id, l]));
    for (const n of notesBetween(p, done, to)) { desk.play(n, timeOf(sound, n.tick), layers.get(n.id)); queue.push(n); }
    done = to;
  }

  setInterval(schedule, AUDIO.every);
  setInterval(() => {
    const state = keeper.watch();
    if (state === 'lost' && sound) { frozen = null; wall = startAt(tickAt(wall, seconds()), seconds(), piece().tempo); sound = null; }
    // The phone is falling behind: fewer voices and a shorter room, once.
    if (state === 'slow' && !light) { light = true; desk.lighten(); }
    if (state === 'ok') follow();
    desk?.tidy(piece()); if (state === 'ok') desk?.set(piece(), mould(), 0.8);
    tell();
  }, 500);
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; if (hidden) schedule(); else { keeper.wake(); schedule(); } });
  addEventListener('pageshow', (e) => { if (e.persisted) keeper.wake(); });

  return {
    get playing() { return playing; },
    get needsTap() { return playing && keeper.needsTap; },
    get light() { return light; },
    get audible() { return Boolean(live()); },
    get voices() { return desk?.voices ?? 0; },
    now,
    bar: () => Math.floor(now() / TICKS_PER_BAR),
    /** Notes that have sounded since the last call, for the picture. */
    heard() { const t = now(), out = []; while (queue.length && queue[0].tick <= t) out.push(queue.shift()); return out; },
    /** Call whenever a finger lifts. */
    tap() { if (keeper.tap()) { if (playing) schedule(); tell(); } },
    play() {
      if (playing) return;
      if (frozen !== null) { wall = startAt(tickAt(wall, frozen), seconds(), piece().tempo); frozen = null; }
      playing = true; sound = null; keeper.want(true); keeper.tap(); desk?.fade(1, 0.05); schedule(); tell();
    },
    pause() {
      if (!playing) return;
      follow(); playing = false; frozen = seconds(); sound = null; queue = [];
      keeper.want(false); desk?.fade(0, 0.05); desk?.cancel(desk.ctx.currentTime + 0.25);
      setTimeout(() => keeper.sleep(), 700); tell();
    },
    /** Let the piece fade away over some seconds, then stop. */
    fadeOut(s) { desk?.fade(0, s / 4); setTimeout(() => this.pause(), s * 1000); },
    /** The piece or the pad changed. */
    changed(before) {
      const p = piece();
      if (before && before.tempo !== p.tempo) { if (sound && live()) sound = retime(sound, desk.ctx.currentTime, p.tempo); wall = retime(wall, frozen ?? seconds(), p.tempo); }
      desk?.set(p, mould());
    },
    bend(cutoff, feedback) { if (!desk) return; desk.bend(cutoff, feedback); desk.set(piece(), mould(), 0.04); },
    /** Sound one note now, to answer a finger. */
    preview(note, layer) { if (live()) desk.play({ vel: 0.8, throwIt: false, ...note }, desk.ctx.currentTime + 0.005, layer); },
    /** Work out samples before they're needed, a few at a time. */
    warm(list) { const next = () => { const n = list.shift(); if (!n) return; bank.note(n.sound, n.midi); setTimeout(next, 30); }; next(); },
    bank,
  };
}
