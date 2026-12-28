/**
 * Fingers, mouse and pen → intents. One finger (or left button) uses the current tool; two fingers
 * move the camera: drag to slide, pinch to zoom, twist to turn. Right-drag orbits, middle- or
 * Shift-drag slides, the wheel zooms.
 */
const TAP_MOVE = 9, TAP_MS = 450;

/**
 * @param {HTMLElement} surface
 * @param {{down, move, up, cancel, tap, orbit, slide, zoom, hover}} on
 *   down(x, y) → truthy if the tool wants this drag; otherwise it orbits the camera
 */
export function listen(surface, on) {
  const live = new Map();
  let drag = null, two = null;

  const at = (e) => { const r = surface.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const pair = () => {
    const [a, b] = [...live.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, gap: Math.hypot(b.x - a.x, b.y - a.y), angle: Math.atan2(b.y - a.y, b.x - a.x) };
  };

  surface.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && live.size) return;
    const p = at(e);
    try { surface.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    live.set(e.pointerId, p);
    if (live.size === 2) {
      if (drag?.mode === 'tool') on.cancel();
      drag = null;
      two = pair();
      return;
    }
    if (live.size > 2) return;
    let mode = 'orbit';
    if (e.button === 1 || (e.button === 0 && e.shiftKey)) mode = 'slide';
    else if (e.button === 0 && on.down(p.x, p.y)) mode = 'tool';
    drag = { id: e.pointerId, start: p, last: p, time: performance.now(), mode, moved: false, button: e.button };
    e.preventDefault();
  });

  surface.addEventListener('pointermove', (e) => {
    const p = at(e);
    if (!live.has(e.pointerId)) { if (e.pointerType === 'mouse') on.hover?.(p.x, p.y); return; }
    live.set(e.pointerId, p);
    if (two && live.size >= 2) {
      const next = pair();
      on.slide(two.x, two.y, next.x, next.y);
      if (two.gap > 20 && next.gap > 20) on.zoom(two.gap / next.gap, next.x, next.y);
      const twist = Math.atan2(Math.sin(next.angle - two.angle), Math.cos(next.angle - two.angle));
      if (Math.abs(twist) < 0.5) on.orbit(twist, 0);
      two = next;
      return;
    }
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved && Math.hypot(p.x - drag.start.x, p.y - drag.start.y) > (e.pointerType === 'mouse' ? 4 : TAP_MOVE)) drag.moved = true;
    if (drag.moved) {
      const k = 0.0062;
      if (drag.mode === 'tool') {
        // Fast strokes arrive bundled; use every point so curves stay round.
        const all = e.getCoalescedEvents?.() ?? [];
        for (const c of all.length ? all : [e]) { const q = at(c); on.move(q.x, q.y); }
      } else if (drag.mode === 'slide') on.slide(drag.last.x, drag.last.y, p.x, p.y);
      else on.orbit(-(p.x - drag.last.x) * k, (p.y - drag.last.y) * k);
    }
    drag.last = p;
  });

  const end = (e, cancelled) => {
    if (!live.delete(e.pointerId)) return;
    if (two) { if (live.size < 2) two = null; drag = null; return; }
    if (!drag || drag.id !== e.pointerId) return;
    const d = drag;
    drag = null;
    if (cancelled) { if (d.mode === 'tool') on.cancel(); return; }
    if (d.mode === 'tool') on.up(d.moved);
    if (!d.moved && d.button === 0 && performance.now() - d.time < TAP_MS) on.tap(d.start.x, d.start.y);
  };
  surface.addEventListener('pointerup', (e) => end(e, false));
  surface.addEventListener('pointercancel', (e) => end(e, true));
  surface.addEventListener('contextmenu', (e) => e.preventDefault());
  surface.addEventListener('wheel', (e) => {
    e.preventDefault();
    const p = at(e), unit = e.deltaMode === 1 ? 18 : 1;
    // Trackpad pinches arrive as ctrl+wheel with small steps.
    on.zoom(Math.exp(Math.max(-90, Math.min(90, e.deltaY * unit)) * (e.ctrlKey ? 0.011 : 0.0016)), p.x, p.y);
  }, { passive: false });
}
