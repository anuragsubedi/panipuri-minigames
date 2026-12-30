/** The machine: circles on the left turn a pen, and the line it draws rolls away on a paper strip like a music box's. */
import { PICTURE } from '../config.js';
import { armsAt, curveOf } from '../wave/series.js';
import { isRight } from '../wave/tuning.js';

const NAMES = ['paper', 'edge', 'hole', 'ring', 'arm', 'pen', 'line', 'punch', 'hit'];

/** @param {HTMLCanvasElement} canvas */
export function createStage(canvas) {
  const g = canvas.getContext('2d'); let w = 0, h = 0, colors = {}, fit = null, table = null, tableKey = '', last = '';
  function look() { const css = getComputedStyle(canvas); colors = Object.fromEntries(NAMES.map((n) => [n, css.getPropertyValue(`--s-${n}`).trim()])); last = ''; }
  function size() {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(3, window.devicePixelRatio || 1); w = box.width; h = box.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); fit = null; last = '';
  }
  new ResizeObserver(size).observe(canvas); size(); look();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', look);

  /**
   * Fill the stage at any count: one small circle is drawn large, and the view eases out as more join. With
   * many circles the widest tenth may spill over, since a jump between notes throws the arm far out for a moment.
   */
  function measure(spun, count, notes) {
    const zone = w * PICTURE.circlesShare, room = h - 72, { series, low, high, tune } = spun;
    let bottom = notes ? low : Infinity, top = notes ? high : -Infinity; for (const v of table) { bottom = Math.min(bottom, v); top = Math.max(top, v); }
    const wide = curveOf({ ...series, centre: 0, phase: series.phase.map((p) => p + Math.PI / 2) }, count, 256).map(Math.abs).sort();
    const reach = Math.max(top - series.centre, series.centre - bottom), scale = Math.min(room / Math.max(1, reach * 2), (zone / 2 - 10) / Math.max(0.5, wide[count > 20 ? 230 : 255]));
    fit = { spun, zone, scale, perSecond: Math.max(38, (w - zone) / tune.seconds), cx: zone / 2, y: (pitch) => h / 2 - (pitch - series.centre) * scale };
  }
  function strip(turn, spun) {
    const { zone, perSecond } = fit, gap = 16, shift = (turn * spun.tune.seconds * perSecond) % gap;
    g.fillStyle = colors.paper; g.fillRect(zone, 14, w - zone, h - 28);
    g.fillStyle = colors.hole;
    for (let x = zone + shift; x < w + gap; x += gap) for (const y of [22, h - 22]) { g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill(); }
    g.fillStyle = colors.edge; g.fillRect(zone, 14, 1.5, h - 28);
  }
  function punches(turn, spun, tuned) {
    const { tune } = spun, { zone, perSecond, scale } = fit, now = turn * tune.seconds, tall = Math.max(5, Math.min(14, scale * 0.9));
    tune.notes.forEach((n, i) => {
      for (let lap = 0; lap < 3; lap++) {
        const right = zone + (now - n.at + lap * tune.seconds) * perSecond, left = right - n.length * perSecond;
        if (right < zone || left > w) continue;
        const from = Math.max(zone, left + 1); g.fillStyle = isRight(tuned[i]) ? colors.hit : colors.punch;
        g.beginPath(); g.roundRect(from, fit.y(n.midi) - tall / 2, Math.max(1, right - from), tall, Math.min(tall / 2, 4)); g.fill();
      }
    });
  }

  return {
    /** @param {{spun: object, count: number, turn: number, notes: boolean}} p count may be between two numbers while circles grow in */
    draw({ spun, count, turn, notes }) {
      if (!w || !spun) return;
      const key = `${spun.tune.id}:${count}:${turn}:${notes}`; if (key === last && fit?.spun === spun) return; last = key;
      const view = `${spun.tune.id}:${count}:${notes}`;
      if (tableKey !== view || fit?.spun !== spun) { table = curveOf(spun.series, count, PICTURE.table); tableKey = view; measure(spun, count, notes); }
      const { zone, scale, perSecond, cx, y } = fit, { arms, x: px, y: py } = armsAt(spun.series, count, turn), oy = y(spun.series.centre);
      g.clearRect(0, 0, w, h);
      g.save(); g.beginPath(); g.rect(0, 0, zone, h); g.clip();
      g.strokeStyle = colors.ring;
      arms.forEach((a, i) => { const r = a.r * scale; if (r < 0.8) return; g.lineWidth = i ? 1.2 : 2; g.globalAlpha = Math.max(0.3, 0.95 - i * 0.05); g.beginPath(); g.arc(cx + a.x * scale, oy - a.y * scale, r, 0, 7); g.stroke(); });
      g.globalAlpha = 1; g.strokeStyle = colors.arm; g.lineWidth = 1.6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(cx, oy);
      for (const a of arms.slice(1)) g.lineTo(cx + a.x * scale, oy - a.y * scale);
      g.lineTo(cx + px * scale, oy - py * scale); g.stroke();
      g.fillStyle = colors.arm; g.beginPath(); g.arc(cx, oy, 3, 0, 7); g.fill();
      g.restore();
      strip(turn, spun);
      g.save(); g.beginPath(); g.rect(zone, 14, w - zone, h - 28); g.clip();
      if (notes) punches(turn, spun, spun.tuned(Math.round(count)));
      g.strokeStyle = colors.line; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath();
      const size = PICTURE.table, per = spun.tune.seconds * perSecond, step = 0.75;
      for (let x = 0; x <= w - zone + 2; x += step) { const at = ((((turn - x / per) % 1) + 1) % 1) * size, i = Math.floor(at), f = at - i, v = table[i % size] * (1 - f) + table[(i + 1) % size] * f; g.lineTo(zone + x, y(v)); }
      g.stroke(); g.restore();
      const penX = Math.max(6, Math.min(zone - 4, cx + px * scale)), penY = oy - py * scale;
      g.strokeStyle = colors.pen; g.lineWidth = 1.4; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(penX, penY); g.lineTo(zone, penY); g.stroke(); g.setLineDash([]);
      g.fillStyle = colors.pen; for (const x of [penX, zone]) { g.beginPath(); g.arc(x, penY, 5, 0, 7); g.fill(); }
    },
  };
}
