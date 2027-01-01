/** Small pictures of the things in Add, drawn from the dominoes they are really made of. */
import { DOMINO } from '../config.js';
import { expandLayout } from '../layout/expand.js';

const PX = 128;

/**
 * @param {HTMLCanvasElement} canvas
 * @param {object} piece  made around (0, 0)
 */
export function drawThumb(canvas, piece) {
  canvas.width = canvas.height = PX;
  const g = canvas.getContext('2d'), { dominoes, balls } = expandLayout([piece]);
  if (balls.length) {
    g.fillStyle = balls[0].color;
    g.beginPath(); g.arc(PX / 2, PX / 2, PX * 0.24, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)';
    g.beginPath(); g.arc(PX * 0.42, PX * 0.41, PX * 0.06, 0, Math.PI * 2); g.fill();
    return;
  }
  // Things that rise are shown from the front, flat things from above.
  const tall = piece.type === 'stack' || piece.type === 'tower', list = piece.type === 'field' ? dominoes.filter((d) => d.c2 !== d.c1) : dominoes;
  const turn = piece.type === 'field' ? Math.PI / 2 : 0, c = Math.cos(turn), s = Math.sin(turn);
  // Look at a wall's broad side, whichever way it runs.
  const spread = (key) => Math.max(...list.map((d) => d[key])) - Math.min(...list.map((d) => d[key])), side = tall && spread('z') > spread('x') ? 'z' : 'x';
  const at = (d) => (tall ? [d[side], -(d.y + (d.flat ? DOMINO.t : DOMINO.h) / 2)] : [d.x * c + d.z * s, -d.x * s + d.z * c]);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const d of list) { const [x, y] = at(d); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const k = (PX - 14) / (Math.max(x1 - x0, y1 - y0) + 1), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  // Far ones first, so nearer dominoes cover them.
  for (const d of tall ? [...list].sort((a, b) => (side === 'x' ? a.z - b.z : b.x - a.x)) : list) {
    const [x, y] = at(d), wide = Math.abs(side === 'x' ? Math.cos(d.yaw) : Math.sin(d.yaw)) > 0.5;
    g.save();
    g.translate(PX / 2 + (x - mx) * k, PX / 2 + (y - my) * k);
    if (!tall) g.rotate(turn - d.yaw);
    const [w, h] = tall ? (d.flat ? [wide ? DOMINO.w : DOMINO.h, DOMINO.t] : [wide ? DOMINO.w : DOMINO.t, DOMINO.h]) : [DOMINO.w * d.s, Math.max(DOMINO.t * d.s, 3 / k)];
    g.fillStyle = d.c2;
    g.fillRect((-w / 2) * k, (-h / 2) * k, w * k, h * k);
    if (tall) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.5; g.strokeRect((-w / 2) * k, (-h / 2) * k, w * k, h * k); }
    g.restore();
  }
}
