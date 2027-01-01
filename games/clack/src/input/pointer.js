/**
 * Fingers, mouse and pen → intents. One finger (or the left button) uses the current mode. Two fingers
 * always move the camera: slide, pinch and twist at once, with the room held under the fingertips.
 * Right-drag or Shift-drag turns, middle-drag slides, the wheel zooms.
 */
const TAP_MOVE = 9, TAP_MS = 450;

/**
 * @param {HTMLElement} surface
 * @param {{down, move, up, cancel, tap, turn, hold, slide, pinch, release, zoom}} on
 *   down(x, y) → truthy if the mode wants this drag; otherwise it slides the camera.
 *   hold(x, y) takes hold of the room, slide(x, y) carries it along, release(vx, vy) lets go at a speed in px/s.
 */
export function listen(surface, on) {
  const live = new Map();
  let drag = null, two = null, trail = [];

  // The page can be zoomed by the browser while the controls are scaled back, so measure both.
  const at = (e) => {
    const r = surface.getBoundingClientRect(), k = surface.offsetWidth / r.width || 1;
    return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
  };
  const pair = () => {
    const [a, b] = [...live.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, gap: Math.hypot(b.x - a.x, b.y - a.y), angle: Math.atan2(b.y - a.y, b.x - a.x) };
  };
  const follow = (p) => { const t = performance.now(); trail.push({ ...p, t }); while (trail.length > 2 && t - trail[0].t > 90) trail.shift(); };
  function letGo() {
    const a = trail[0], b = trail[trail.length - 1], dt = a && b ? (b.t - a.t) / 1000 : 0;
    const fresh = b && performance.now() - b.t < 60 && dt > 0.015;
    on.release(fresh ? (b.x - a.x) / dt : 0, fresh ? (b.y - a.y) / dt : 0);
    trail = [];
  }

  surface.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && live.size) return;
    const p = at(e);
    try { surface.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    live.set(e.pointerId, p);
    if (live.size === 2) {
      if (drag?.mode === 'tool') on.cancel();
      drag = null;
      two = pair();
      trail = [];
      on.hold(two.x, two.y);
      return;
    }
    if (live.size > 2) return;
    trail = [];
    let mode = 'slide';
    if (e.button === 2 || (e.button === 0 && e.shiftKey)) mode = 'turn';
    else if (e.button === 0 && on.down(p.x, p.y)) mode = 'tool';
    if (mode === 'slide') on.hold(p.x, p.y);
    drag = { id: e.pointerId, start: p, last: p, time: performance.now(), mode, moved: false, button: e.button };
    e.preventDefault();
  });

  surface.addEventListener('pointermove', (e) => {
    if (!live.has(e.pointerId)) return;
    const p = at(e);
    live.set(e.pointerId, p);
    if (two && live.size >= 2) {
      const next = pair();
      const twist = Math.atan2(Math.sin(next.angle - two.angle), Math.cos(next.angle - two.angle));
      on.pinch(two.gap > 20 && next.gap > 20 ? two.gap / next.gap : 1, Math.abs(twist) < 0.5 ? twist : 0, next.x, next.y);
      two = next;
      return;
    }
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved && Math.hypot(p.x - drag.start.x, p.y - drag.start.y) > (e.pointerType === 'mouse' ? 4 : TAP_MOVE)) {
      drag.moved = true;
      // Take hold again here, so the room doesn't jump by the distance that told a drag from a tap.
      if (drag.mode === 'slide') on.hold(p.x, p.y);
    }
    if (drag.moved) {
      if (drag.mode === 'tool') {
        // Fast strokes arrive bundled; use every point so curves stay round.
        const all = e.getCoalescedEvents?.() ?? [];
        for (const c of all.length ? all : [e]) { const q = at(c); on.move(q.x, q.y); }
      } else if (drag.mode === 'slide') { follow(p); on.slide(p.x, p.y); }
      else on.turn(p.x - drag.last.x, p.y - drag.last.y);
    }
    drag.last = p;
  });

  const end = (e, cancelled) => {
    if (!live.delete(e.pointerId)) return;
    if (two) {
      if (live.size === 1) {
        // One finger is still down: it carries on sliding the view, never the mode it started in.
        const [[id, p]] = live;
        two = null;
        on.hold(p.x, p.y);
        drag = { id, start: p, last: p, time: 0, mode: 'slide', moved: true, button: 0 };
      } else if (!live.size) { two = null; on.release(0, 0); }
      else two = pair();
      return;
    }
    if (!drag || drag.id !== e.pointerId) return;
    const d = drag;
    drag = null;
    if (d.mode === 'slide') { if (d.moved && !cancelled) letGo(); else on.release(0, 0); }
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
