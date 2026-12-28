/** Undo and redo over whole layouts. Layouts are never mutated, so a step is just a reference. Pure. */
import { LIMITS } from '../config.js';

export const startHistory = (now) => ({ past: [], now, future: [] });
export const record = (h, next) => ({ past: [...h.past, h.now].slice(-LIMITS.undo), now: next, future: [] });
/** Swaps the present without a new step, e.g. while a slider is moving. */
export const amend = (h, next) => ({ ...h, now: next });
export const undo = (h) => (h.past.length ? { past: h.past.slice(0, -1), now: h.past[h.past.length - 1], future: [h.now, ...h.future] } : h);
export const redo = (h) => (h.future.length ? { past: [...h.past, h.now], now: h.future[0], future: h.future.slice(1) } : h);
