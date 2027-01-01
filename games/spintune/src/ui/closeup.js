/** The circles alone, as large as the screen. Pinch or scroll to zoom, drag to move, tap a circle to look at it. */
import { PICTURE } from '../config.js';
import { armsAt, pathOf, pitchAt } from '../wave/series.js';
import { noteName, pitchTicks } from '../wave/axis.js';
import { fitView, hitCircle, toScreen, toWorld, zoomAt } from '../wave/view.js';
import { colorsOf, dot, drawArms, fitCanvas, pitchLines } from './paint.js';

/** @param {HTMLCanvasElement} canvas @param {{onPick: (circle: number | null) => void, onView: () => void}} on */
export function createCloseup(canvas, { onPick, onView }) {
  let g, w = 0, h = 0, colors = {}, view = null, home = null, tune = null, scene = null, follow = false, framing = true, path = null, pathKey = '', moved = 0;
  const fingers = new Map(), limits = () => PICTURE.zoom.map((z) => z * home.k);
  const look = () => { colors = colorsOf(canvas); }, size = () => { ({ g, w, h } = fitCanvas(canvas)); home = null; framing = true; };
  new ResizeObserver(size).observe(canvas); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', look);

  /** The view that holds every turning circle. It is kept while circles come and go, until someone moves the picture. */
  function whole(spun, count) { const r = spun.whole.r[0]; return fitView([...pathOf(spun.series, count, 256), { x: -r, y: -r }, { x: r, y: r }], w, h, 52); }
  const spot = (e) => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  function zoom(by, at = { x: w / 2, y: h / 2 }) { if (!home) return; framing = false; view = zoomAt(view, by, at, w, h, limits()); onView(); }

  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); if (!fingers.size) moved = 0; fingers.set(e.pointerId, spot(e)); });
  canvas.addEventListener('pointermove', (e) => {
    const was = fingers.get(e.pointerId); if (!was || !home) return; const now = spot(e), other = [...fingers].find(([id]) => id !== e.pointerId)?.[1];
    moved += Math.hypot(now.x - was.x, now.y - was.y); fingers.set(e.pointerId, now);
    const share = other ? 0.5 : 1; if (moved < 6 && !other) return; framing = false;
    if (!follow) view = { ...view, x: view.x - ((now.x - was.x) * share) / view.k, y: view.y + ((now.y - was.y) * share) / view.k };
    else if (!other) { follow = false; onView(); }
    if (other) { moved = 99; zoom(Math.hypot(now.x - other.x, now.y - other.y) / Math.max(1, Math.hypot(was.x - other.x, was.y - other.y)), { x: (now.x + other.x) / 2, y: (now.y + other.y) / 2 }); }
  });
  const lift = (e) => {
    if (!fingers.delete(e.pointerId) || e.type === 'pointercancel' || moved >= 6 || !scene || !home) return;
    onPick(hitCircle(armsAt(scene.spun.series, scene.count, scene.turn).arms, toWorld(view, spot(e), w, h), 18 / view.k));
  };
  canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(-e.deltaY / 400), spot(e)); }, { passive: false });
  canvas.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key];
    if (step && home) { e.preventDefault(); follow = framing = false; view = { ...view, x: view.x + step[0] / view.k, y: view.y + step[1] / view.k }; onView(); } else if (e.key === '+' || e.key === '=') zoom(1.4); else if (e.key === '-') zoom(1 / 1.4);
  });

  return {
    open() { size(); look(); follow = false; tune = null; fingers.clear(); },
    zoom, get following() { return follow; },
    follow(on) { follow = on; framing = false; if (on && view.k < home.k * 3) view = { ...view, k: home.k * 3 }; onView(); },
    fit() { follow = false; framing = true; onView(); },
    /** @param {{spun: object, count: number, turn: number, picked: number | null}} next */
    draw(next) {
      scene = next; const { spun, count, turn, picked } = next; if (!w || !spun) return;
      const n = Math.round(count), key = String(n), first = !home || tune !== spun.tune; tune = spun.tune;
      if (pathKey !== key || path?.spun !== spun || first) {
        home = whole(spun, n); if (first) view = { ...home }; path = { spun, points: pathOf(spun.series, n, Math.min(4096, 256 + 24 * n)) }; pathKey = key;
      }
      if (framing) for (const k of ['x', 'y', 'k']) view[k] += (home[k] - view[k]) * 0.14;
      const { arms, x, y } = armsAt(spun.series, count, turn), { centre } = spun.series; if (follow) view = { ...view, x, y };
      const place = (p) => toScreen(view, p, w, h), level = (midi) => place({ x: 0, y: midi - centre }).y;
      g.clearRect(0, 0, w, h);
      pitchLines(g, colors, { ticks: pitchTicks(spun.tune.notes, 15 / view.k), flats: spun.tune.flats, y: level, from: 40, to: w, x: 8 });
      g.strokeStyle = colors.line; g.globalAlpha = 0.45; g.lineWidth = 1.5; g.lineJoin = 'round'; g.beginPath(); for (const p of path.points) { const s = place(p); g.lineTo(s.x, s.y); } g.closePath(); g.stroke(); g.globalAlpha = 1;
      drawArms(g, colors, { arms, tip: { x, y }, place, k: view.k, picked });
      const pen = place({ x, y }); g.strokeStyle = colors.pen; g.lineWidth = 1.4; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(44, pen.y); g.lineTo(pen.x, pen.y); g.stroke(); g.setLineDash([]); dot(g, colors.pen, pen.x, pen.y, 6);
      const name = noteName(pitchAt(spun.series, count, turn), spun.tune.flats), at = Math.max(12, Math.min(h - 12, pen.y)); g.font = colors.font; g.fillStyle = colors.pen; g.beginPath(); g.roundRect(4, at - 10, 36, 20, 6); g.fill(); g.fillStyle = colors.paper; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, 22, at);
    },
  };
}
