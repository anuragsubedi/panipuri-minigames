/** The whole file at a glance, with the chosen stretch marked. Tap or drag to move it. */
import { el } from '../../../../shared/js/dom.js';

/**
 * @param {{seconds: number, bars: (columns: number) => {x: number, low: number, high: number}[], start: number, length: number, onStart: (seconds: number) => void}} p
 *   bars gives marks to draw, all 0 to 1
 */
export function overview({ seconds, bars, start, length, onStart }) {
  const canvas = el('canvas', { class: 'overview__marks', attrs: { 'aria-hidden': 'true' } }), frame = el('div', { class: 'overview__frame' }), box = el('div', { class: 'overview' }, [canvas, frame]);
  function place() { frame.style.left = `${(start / seconds) * 100}%`; frame.style.width = `${Math.min(100, (length / seconds) * 100)}%`; }
  function paint() {
    const { width, height } = box.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; if (!width) return;
    canvas.width = width * dpr; canvas.height = height * dpr; const g = canvas.getContext('2d'); g.scale(dpr, dpr); g.fillStyle = getComputedStyle(canvas).color;
    for (const b of bars(Math.floor(width / 3))) g.fillRect(b.x * width, (1 - b.high) * (height - 8) + 4, 2, Math.max(2, (b.high - b.low) * (height - 8)));
  }
  const move = (e) => { const r = box.getBoundingClientRect(); onStart(Math.max(0, Math.min(seconds - Math.min(length, seconds), ((e.clientX - r.left) / r.width) * seconds - length / 2))); };
  box.addEventListener('pointerdown', (e) => { box.setPointerCapture(e.pointerId); move(e); });
  box.addEventListener('pointermove', (e) => { if (box.hasPointerCapture(e.pointerId)) move(e); });
  new ResizeObserver(paint).observe(box); place();
  return { node: box, show(s, l) { start = s; length = l; place(); }, repaint: paint };
}
