/**
 * Pebbles: balls bouncing inside the round pool. Pure. In a circle every bounce turns by the same
 * angle and takes the same time, so the whole flight follows from four numbers, stays on the beat for
 * ever, and is the same for everyone who opens the link. Angles are turns, clockwise from the top;
 * places are {x, y} with the rim at distance 1 and y pointing down.
 */
import { GAPS } from '../config.js';

const wrap = (t) => ((t % 1) + 1) % 1;
const onRim = (turn) => ({ x: Math.sin(turn * 2 * Math.PI), y: -Math.cos(turn * 2 * Math.PI) });
export const turnOf = (x, y) => wrap(Math.atan2(x, -y) / (2 * Math.PI));

/** Where bounce number k lands, in turns. */
export const bounceTurn = (pebble, k) => wrap((pebble.a + k * pebble.d) / 1000);
/** Higher on the rim is a higher note. */
export const placeFor = (turn) => Math.round((1 + Math.cos(turn * 2 * Math.PI)) * 3.5);
/** The first bounce at or after a tick. */
export const bounceFrom = (pebble, tick) => Math.ceil((tick - pebble.o) / pebble.gap - 1e-9);
export const bounceTick = (pebble, k) => pebble.o + k * pebble.gap;

/** Where the pebble is at a tick. */
export function pebbleAt(pebble, tick) {
  const t = (tick - pebble.o) / pebble.gap, k = Math.floor(t), f = t - k;
  const from = onRim(bounceTurn(pebble, k)), to = onRim(bounceTurn(pebble, k + 1));
  return { x: from.x + (to.x - from.x) * f, y: from.y + (to.y - from.y) * f };
}

/**
 * A new flight after a throw, bent slightly so it lands on the beat.
 * @param {{x, y}} from where it was let go @param {{x, y}} speed rim-widths per tick @param {number} tick
 * @returns {{a, d, gap, o}}
 */
export function throwPebble(from, speed, tick) {
  const r = Math.hypot(from.x, from.y), k = r > 0.96 ? 0.96 / r : 1, x = from.x * k, y = from.y * k;
  const v = Math.hypot(speed.x, speed.y) || 1e-6, ux = speed.x / v, uy = speed.y / v;
  const along = x * ux + y * uy, ahead = -along + Math.sqrt(Math.max(0, along * along + 1 - x * x - y * y));
  const hit = { x: x + ux * ahead, y: y + uy * ahead }, land = turnOf(hit.x, hit.y);
  // Between the path and the line to the middle, the angle is the same at every bounce.
  const lean = Math.atan2(ux * hit.y - uy * hit.x, ux * hit.x + uy * hit.y);
  const d = Math.min(960, Math.max(40, Math.round(wrap(0.5 + lean / Math.PI) * 1000)));
  const cross = 2 * Math.cos(lean), want = cross / v;
  const gap = GAPS.reduce((best, g) => (Math.abs(Math.log(g / want)) < Math.abs(Math.log(best / want)) ? g : best));
  const next = Math.max(Math.ceil(tick), Math.round(tick + gap * Math.min(1, ahead / cross))), o = next % gap, n = Math.round((next - o) / gap);
  return { a: Math.round(wrap(land - (n * d) / 1000) * 1000) % 1000, d, gap, o };
}
