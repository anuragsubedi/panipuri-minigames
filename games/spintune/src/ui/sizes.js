/** How big each circle is, drawn over the slider: a bar stands exactly above the slider's place for that circle. */
import { MAX_CIRCLES } from '../config.js';
import { SLIDER, circlesAt, sliderAt } from '../wave/scale.js';
import { fitCanvas, colorsOf } from './paint.js';
import { el } from '../../../../shared/js/dom.js';

/** Half the slider's thumb, which keeps it from reaching the very ends. */
const THUMB = 14;

/** @param {{onCount: (n: number) => void, onPick: (circle: number) => void}} on */
export function sizesControl({ onCount, onPick }) {
  let count = 1, spun = null, picked = null, out = new Set(), colors = {};
  const canvas = el('canvas', { class: 'sizes__bars', attrs: { 'aria-hidden': 'true' } });
  const slider = el('input', { attrs: { type: 'range', min: 0, max: SLIDER, step: 0.5, 'aria-label': 'Number of circles' }, on: { input: () => onCount(circlesAt(Number(slider.value), MAX_CIRCLES)) } });
  const step = (by, text, label) => el('button', { class: 'step', text, attrs: { type: 'button', 'aria-label': label }, on: { click: () => onCount(Math.max(1, Math.min(MAX_CIRCLES, count + by))) } });
  const most = el('span');
  function paint() {
    if (!spun) return; const { g, w, h } = fitCanvas(canvas); if (!w) return;
    const room = w - 2 * THUMB, at = (n) => THUMB + Math.max(0, sliderAt(n, MAX_CIRCLES) / SLIDER) * room, r = spun.whole.r, top = Math.max(...r);
    g.clearRect(0, 0, w, h); g.fillStyle = colors.grid; g.fillRect(THUMB, h - 1, room, 1);
    for (let n = 1; n <= MAX_CIRCLES; n++) {
      const left = at(n - 0.5), wide = Math.min(w - THUMB, at(n + 0.5)) - left, tall = Math.max(1.5, (r[n - 1] / top) * (h - 4));
      g.fillStyle = n === picked ? colors.pen : colors.line; g.strokeStyle = g.fillStyle; g.lineWidth = 1.5; g.globalAlpha = n === picked || n <= count ? 1 : 0.24;
      if (out.has(n)) g.strokeRect(left + 1, h - tall, Math.max(1, wide - 3), tall); else g.fillRect(left, h - tall, Math.max(0.8, wide - (wide > 4 ? 2 : 0)), tall);
    }
    g.globalAlpha = 1;
  }
  canvas.addEventListener('click', (e) => { const b = canvas.getBoundingClientRect(); onPick(circlesAt(((e.clientX - b.left - THUMB) / (b.width - 2 * THUMB)) * SLIDER, MAX_CIRCLES)); });
  new ResizeObserver(paint).observe(canvas); const look = () => { colors = colorsOf(canvas); paint(); };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', look);
  const node = el('div', { class: 'sizes' }, [
    el('p', { class: 'sizes__title' }, [el('span', { text: 'Size of each circle' }), most]),
    canvas, step(-1, '−', 'One circle fewer'), slider, step(1, '+', 'One circle more'),
  ]);
  requestAnimationFrame(look);
  return {
    node,
    show(next) {
      ({ count, spun, picked, out } = next); slider.setAttribute('aria-valuetext', `${count} circles`);
      if (circlesAt(Number(slider.value), MAX_CIRCLES) !== count || !slider.dataset.set) { slider.value = sliderAt(count, MAX_CIRCLES); slider.dataset.set = '1'; }
      most.textContent = `largest ${Math.max(...spun.whole.r).toFixed(1)} semitones`; paint();
    },
  };
}
