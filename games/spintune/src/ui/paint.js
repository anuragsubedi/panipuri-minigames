/** Small drawing jobs that both pictures of the circles share. */
import { noteName } from '../wave/axis.js';

const NAMES = ['paper', 'edge', 'ring', 'arm', 'pen', 'line', 'punch', 'hit', 'grid', 'text'];

/** The colours of the picture, from the stylesheet. Call again when light and dark change. */
export function colorsOf(node) { const css = getComputedStyle(node); return { ...Object.fromEntries(NAMES.map((n) => [n, css.getPropertyValue(`--s-${n}`).trim()])), font: `600 11px ${css.fontFamily}` }; }

/** Matches a canvas to its size on the page. @returns {{g: CanvasRenderingContext2D, w: number, h: number}} */
export function fitCanvas(canvas) {
  const box = canvas.getBoundingClientRect(), dpr = Math.min(3, window.devicePixelRatio || 1), g = canvas.getContext('2d');
  canvas.width = Math.round(box.width * dpr); canvas.height = Math.round(box.height * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { g, w: box.width, h: box.height };
}

/** A faint line for each named pitch. @param {(midi: number) => number} y */
export function pitchLines(g, colors, { ticks, flats, y, from, to, x, align = 'left' }) {
  g.font = colors.font; g.textAlign = align; g.textBaseline = 'middle';
  for (const midi of ticks) { const at = Math.round(y(midi)) + 0.5; g.strokeStyle = colors.grid; g.lineWidth = 1; g.beginPath(); g.moveTo(from, at); g.lineTo(to, at); g.stroke(); g.fillStyle = colors.text; g.fillText(noteName(midi, flats), x, at); }
}

/** Every circle, then the arm through their centres. @param {(p: {x: number, y: number}) => {x: number, y: number}} place */
export function drawArms(g, colors, { arms, tip, place, k, picked }) {
  arms.forEach((a, i) => {
    const r = a.r * k, mine = i + 1 === picked; if (r < 0.7 && !mine) return; const c = place(a);
    g.strokeStyle = mine ? colors.pen : colors.ring; g.lineWidth = mine ? 3 : i ? 1.3 : 2; g.globalAlpha = mine ? 1 : Math.max(0.34, 0.95 - i * 0.05);
    g.beginPath(); g.arc(c.x, c.y, Math.max(r, 1), 0, 7); g.stroke();
  });
  g.globalAlpha = 1; g.strokeStyle = colors.arm; g.lineWidth = 1.7; g.lineJoin = 'round'; g.beginPath();
  for (const a of [...arms, tip]) { const c = place(a); g.lineTo(c.x, c.y); } g.stroke();
  const c = place({ x: 0, y: 0 }); dot(g, colors.arm, c.x, c.y, 3);
}
export function dot(g, color, x, y, r) { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
