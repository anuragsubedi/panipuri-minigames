/**
 * Turns fingers on the pool into simple intents. Knows nothing about music.
 *   tap: down and up in place · hold: kept still · drag: moved, with its start · throw: a pebble let go
 */
import { VIEW } from '../config.js';

/**
 * @param {HTMLElement} surface
 * @param {{down(p), tap(p, start), hold(start), drag(p, start), drop(p, start), cancel()}} on
 *   down returns what was touched; it is handed back as `start`
 */
export function listenTouch(surface, on) {
  let finger = null;
  const at = (e) => { const b = surface.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top, t: performance.now() }; };
  const end = () => { clearTimeout(finger?.timer); finger = null; };
  surface.addEventListener('pointerdown', (e) => {
    if (e.button || finger) return;
    // A synthetic or already lifted pointer can't be captured; the gesture still works without it.
    try { surface.setPointerCapture(e.pointerId); } catch { /* Fine. */ }
    const p = at(e); finger = { id: e.pointerId, from: p, trail: [p], moved: false, held: false, start: on.down(p) };
    finger.timer = setTimeout(() => { if (finger && !finger.moved) { finger.held = true; on.hold(finger.start, finger.from); } }, VIEW.hold);
  });
  surface.addEventListener('pointermove', (e) => {
    if (finger?.id !== e.pointerId || finger.held) return;
    const p = at(e), f = finger;
    f.trail.push(p); while (f.trail.length > 2 && p.t - f.trail[0].t > 90) f.trail.shift();
    if (!f.moved && Math.hypot(p.x - f.from.x, p.y - f.from.y) > VIEW.slop) { f.moved = true; clearTimeout(f.timer); }
    if (f.moved) on.drag(p, f.start, f.from);
  });
  surface.addEventListener('pointerup', (e) => {
    if (finger?.id !== e.pointerId) return;
    const p = at(e), f = finger, first = f.trail[0], dt = Math.max(16, p.t - first.t); end();
    if (f.held) return;
    if (f.moved) on.drop(p, f.start, { x: (p.x - first.x) / dt, y: (p.y - first.y) / dt }); else on.tap(p, f.start);
  });
  surface.addEventListener('pointercancel', (e) => { if (finger?.id === e.pointerId) { end(); on.cancel(); } });
  surface.addEventListener('contextmenu', (e) => e.preventDefault());
}
