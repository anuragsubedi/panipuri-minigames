/** The main picture: circles on the left turn a pen, and the line it draws moves away to the right on a strip of paper. */
import { MAX_CIRCLES, PICTURE } from '../config.js';
import { armsAt, curveOf, pathOf } from '../wave/series.js';
import { isRight } from '../wave/tuning.js';
import { pitchTicks, timeStep } from '../wave/axis.js';
import { colorsOf, dot, drawArms, fitCanvas, pitchLines } from './paint.js';

const TOP = 10, BOTTOM = 24, NAMES = 38;

/** @param {HTMLCanvasElement} canvas */
export function createStage(canvas) {
  let g, w = 0, h = 0, colors = {}, fit = null, table = null, tableKey = '', last = '';
  const look = () => { colors = colorsOf(canvas); last = ''; }, size = () => { ({ g, w, h } = fitCanvas(canvas)); fit = null; last = ''; };
  new ResizeObserver(size).observe(canvas); size(); look();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', look);

  /** One scale for every number of circles, so that the line can be seen closing in on the notes. */
  function measure(spun) {
    const zone = Math.round(w * PICTURE.circlesShare), end = w - NAMES, { whole, low, high, tune } = spun, base = h - BOTTOM;
    const room = base - TOP, xs = pathOf(whole, MAX_CIRCLES, 256).map((p) => p.x).sort((a, b) => a - b), [left, right] = [xs[18], xs[237]]; // the far ends are reached only for a moment
    const scale = Math.min(room / (high - low + 2 * PICTURE.spare), (zone - 16) / Math.max(2, right - left)), middle = (low + high) / 2, mid = TOP + room / 2;
    fit = { spun, zone, end, base, scale, cx: zone / 2 - ((left + right) / 2) * scale, perSecond: Math.max(38, (end - zone) / tune.seconds), y: (midi) => mid - (midi - middle) * scale, ticks: pitchTicks(tune.notes, 14 / scale) };
  }
  function paper(turn, { tune }) {
    const { zone, end, base, perSecond, ticks, y } = fit, step = timeStep(perSecond, 34), per = tune.seconds * perSecond;
    g.fillStyle = colors.paper; g.fillRect(zone, TOP, end - zone, base - TOP);
    pitchLines(g, colors, { ticks, flats: tune.flats, y, from: 0, to: end, x: end + 6 });
    g.textBaseline = 'alphabetic'; g.textAlign = 'center'; g.fillStyle = colors.text;
    for (let i = 1, x; (x = zone + i * step * perSecond) < end - 6; i++) { g.fillRect(x, base, 1, 4); const late = x + step * perSecond >= end - 6; g.fillText(`${+(i * step).toFixed(2)}${late ? ' s ago' : ''}`, late ? Math.min(x + 12, w - 24) : x, base + 16); }
    g.fillText('now', zone, base + 16);
    g.fillStyle = colors.edge; for (let x = zone + turn * per; x < end; x += per) { g.globalAlpha = 0.5; g.fillRect(x, TOP, 1.5, base - TOP); g.globalAlpha = 1; if (x < end - 34) { g.textAlign = 'left'; g.fillStyle = colors.text; g.fillText('start', x + 5, TOP + 12); g.fillStyle = colors.edge; } } g.globalAlpha = 1;
  }
  function punches(turn, { tune }, tuned) {
    const { zone, end, perSecond, scale, y } = fit, now = turn * tune.seconds, tall = Math.max(5, Math.min(14, scale * 0.9));
    tune.notes.forEach((n, i) => {
      for (let lap = 0; lap < 3; lap++) {
        const right = zone + (now - n.at + lap * tune.seconds) * perSecond, left = right - n.length * perSecond; if (right < zone || left > end) continue;
        const from = Math.max(zone, left + 1); g.fillStyle = isRight(tuned[i]) ? colors.hit : colors.punch;
        g.beginPath(); g.roundRect(from, y(n.midi) - tall / 2, Math.max(1, right - from), tall, Math.min(tall / 2, 4)); g.fill();
      }
    });
  }

  return {
    /** @param {{spun: object, count: number, turn: number, notes: boolean, picked: number | null}} p count may be between two numbers while circles grow in */
    draw({ spun, count, turn, notes, picked }) {
      if (!w || !spun) return;
      const key = `${count}:${turn}:${notes}:${picked}`; if (key === last && fit?.spun === spun) return; last = key;
      if (tableKey !== String(count) || fit?.spun !== spun) { table = curveOf(spun.series, count, PICTURE.table); tableKey = String(count); if (fit?.spun !== spun) measure(spun); }
      const { zone, end, base, scale, perSecond, cx, y } = fit, { arms, x, y: up } = armsAt(spun.series, count, turn), oy = y(spun.series.centre), penY = oy - up * scale;
      g.clearRect(0, 0, w, h); paper(turn, spun);
      g.save(); g.beginPath(); g.rect(0, 0, zone, base); g.clip(); drawArms(g, colors, { arms, tip: { x, y: up }, k: scale, picked, place: (p) => ({ x: cx + p.x * scale, y: oy - p.y * scale }) }); g.restore();
      g.save(); g.beginPath(); g.rect(zone, TOP, end - zone, base - TOP); g.clip();
      if (notes) punches(turn, spun, spun.tuned(Math.round(count)));
      g.strokeStyle = colors.line; g.lineWidth = 2.6; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
      const size = PICTURE.table, per = spun.tune.seconds * perSecond;
      for (let d = 0; d <= end - zone + 2; d += 0.75) { const at = ((((turn - d / per) % 1) + 1) % 1) * size, i = Math.floor(at), f = at - i; g.lineTo(zone + d, y(table[i % size] * (1 - f) + table[(i + 1) % size] * f)); }
      g.stroke(); g.restore();
      const penX = Math.max(6, Math.min(zone - 4, cx + x * scale));
      g.fillStyle = colors.edge; g.fillRect(zone, TOP, 1.5, base - TOP);
      g.strokeStyle = colors.pen; g.lineWidth = 1.4; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(penX, penY); g.lineTo(zone, penY); g.stroke(); g.setLineDash([]);
      dot(g, colors.pen, penX, penY, 5); dot(g, colors.pen, zone, penY, 5);
    },
  };
}
