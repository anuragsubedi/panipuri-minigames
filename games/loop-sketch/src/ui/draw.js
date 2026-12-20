import { tip, timeline } from '../state/fourier.js';
/** Draw pale source outlines and separate reconstructed strokes, in model coordinates. */
export function paint(canvas, paths, models, fraction, preview, showCircles) {
  const g = canvas.getContext('2d'),
    w = canvas.width,
    h = canvas.height,
    d = w / canvas.clientWidth;
  g.clearRect(0, 0, w, h);
  if (!paths.length) return;
  let left = Infinity,
    right = -Infinity,
    top = Infinity,
    bottom = -Infinity;
  for (const { points } of paths) {
    for (const [x, y] of points) {
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  const scale = Math.min(
    (0.79 * w) / (right - left || 1),
    Math.max(1, h - 84 * d) / (bottom - top || 1),
  );
  const unit = d / scale;
  g.save();
  g.translate(w / 2, h / 2);
  g.scale(scale, scale);
  g.translate(-(left + right) / 2, -(top + bottom) / 2);
  g.lineJoin = 'round';
  g.lineCap = 'round';
  function stroke(points, color, width, closed) {
    g.beginPath();
    g.moveTo(...points[0]);
    for (let j = 1; j < points.length; j++) g.lineTo(...points[j]);
    if (closed) g.closePath();
    g.lineWidth = unit * width;
    g.strokeStyle = color;
    g.stroke();
  }
  if (preview) for (const { points, closed } of paths) stroke(points, '#8daac578', 1.3, closed);
  const clocks = timeline(models, fraction);
  models.forEach((model, i) => {
    const { progress, active } = clocks[i];
    if (!active && !progress) return;
    const points = model.points.slice(0, Math.ceil(progress * model.points.length));
    const pen = tip(
      model,
      progress,
      active && showCircles
        ? (x, y, r, u, v) => {
            if (r < 1.4 * unit) return;
            g.beginPath();
            g.arc(x, y, r, 0, Math.PI * 2);
            g.strokeStyle = '#c0d5f04d';
            g.lineWidth = unit;
            g.stroke();
            stroke(
              [
                [x, y],
                [u, v],
              ],
              '#e0ecff90',
              0.9,
              false,
            );
          }
        : null,
    );
    points.push(pen);
    if (points.length > 1) {
      stroke(points, '#44bbff28', 8, false);
      stroke(points, '#88daff', 2.4, false);
    }
    if (active) {
      g.fillStyle = '#ffe197';
      g.beginPath();
      g.arc(...pen, 4.2 * unit, 0, Math.PI * 2);
      g.fill();
    }
  });
  g.restore();
}
