/** The circles as waves: the first few one under another, each with the sum so far, then all of them together. */
import { PICTURE } from '../config.js';
import { curveOf } from '../wave/series.js';
import { colorsOf, fitCanvas } from './paint.js';
import { el } from '../../../../shared/js/dom.js';

const POINTS = 360, TEXT = 30;

/** @param {{onPick: (circle: number) => void}} on */
export function wavesPanel({ onPick }) {
  let scene = null, colors = {}, lines = [], key = '', size = null;
  const canvas = el('canvas', { class: 'waves__canvas', attrs: { role: 'img', 'aria-label': 'Each circle drawn as a wave over one loop, and the waves added up' } });
  /** The first circles, and the picked one wherever it is. */
  const shown = () => { const first = Array.from({ length: Math.min(PICTURE.waves, scene.count) }, (_, i) => i + 1), { picked, count } = scene; return picked > first.length && picked <= count ? [...first, picked] : first; };
  let rows = []; const sumTall = 92, rowTall = 44;
  const only = (series, n) => ({ ...series, centre: 0, r: series.r.map((r, i) => (i === n - 1 ? r : 0)) });
  function build() {
    const { spun, count } = scene; lines = []; rows = shown();
    for (const n of rows) lines.push({ wave: curveOf(only(spun.series, n), n, POINTS), sum: curveOf({ ...spun.series, centre: 0 }, n, POINTS) });
    lines.reach = 2 * Math.max(1, ...lines.flatMap((l) => [...l.sum, ...l.wave].map(Math.abs))); lines.push({ sum: curveOf(spun.series, count, POINTS * 4) }); canvas.style.height = `${rows.length * rowTall + sumTall}px`; size = null;
  }
  function trace(g, values, x, y) { g.beginPath(); for (let i = 0; i <= values.length; i++) g.lineTo(x(i / values.length), y(values[i % values.length])); g.stroke(); }
  function paint() {
    if (!scene || !canvas.isConnected) return; const now = `${scene.count}:${shown()}`; if (key !== now || lines.spun !== scene.spun) { key = now; build(); lines.spun = scene.spun; }
    size ??= fitCanvas(canvas); const { g, w } = size; if (!w) { size = null; return; }
    const { spun, turn, picked } = scene, reach = spun.high - spun.low + 3, x = (t) => TEXT + t * (w - TEXT); g.clearRect(0, 0, w, 9999); g.lineJoin = 'round'; g.font = colors.font; g.textBaseline = 'middle'; g.textAlign = 'left';
    lines.forEach((l, i) => {
      const last = !l.wave, top = i * rowTall, tall = last ? sumTall : rowTall, scale = (tall - 8) / (last ? reach : lines.reach), mid = top + tall / 2;
      g.fillStyle = colors.grid; g.fillRect(0, top, w, 1); g.fillStyle = !last && rows[i] === picked ? colors.pen : colors.text; g.fillText(last ? 'All' : String(rows[i]), 4, mid);
      if (last) { const y = (m) => mid - (m - (spun.low + spun.high) / 2) * scale; g.fillStyle = colors.punch; for (const n of spun.tune.notes) g.fillRect(x(n.at / spun.tune.seconds), y(n.midi) - 2, (n.length / spun.tune.seconds) * (w - TEXT) - 1, 4); g.strokeStyle = colors.line; g.lineWidth = 2; trace(g, l.sum, x, y); return; }
      const y = (v) => mid - v * scale; g.strokeStyle = colors.line; g.globalAlpha = 0.35; g.lineWidth = 1.5; trace(g, l.sum, x, y); g.globalAlpha = 1; g.strokeStyle = rows[i] === picked ? colors.pen : colors.ring; g.lineWidth = 2; trace(g, l.wave, x, y);
    });
    g.fillStyle = colors.pen; g.fillRect(x(turn) - 0.75, 0, 1.5, rows.length * rowTall + sumTall);
  }
  canvas.addEventListener('click', (e) => { const n = rows[Math.floor((e.clientY - canvas.getBoundingClientRect().top) / rowTall)]; if (n) onPick(n); });
  new ResizeObserver(() => { size = null; paint(); }).observe(canvas); const look = () => { colors = colorsOf(canvas); paint(); };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', look); requestAnimationFrame(look);
  return {
    node: el('div', { class: 'waves' }, [el('p', { class: 'hint', text: 'A turning circle seen from the side is a wave. Each row is one circle over one loop. The faint line is the sum so far, and the last row adds every circle that is turning.' }), canvas]),
    /** @param {{spun: object, count: number, turn: number, picked: number | null}} next count is whole here */
    draw(next) { scene = next; paint(); },
  };
}
