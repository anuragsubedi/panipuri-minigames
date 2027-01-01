/**
 * Moving around the large picture of the circles. A view is {x, y, k}: the point in the middle of the screen,
 * in semitones from the first circle's centre (y up), and pixels per semitone. Pure.
 */

/** @param {{x: number, y: number}[]} path points that must fit @returns {{x: number, y: number, k: number}} */
export function fitView(path, width, height, margin) {
  const xs = path.map((p) => p.x), ys = path.map((p) => p.y), box = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min((width - 2 * margin) / Math.max(1, box[1] - box[0]), (height - 2 * margin) / Math.max(1, box[3] - box[2]));
  return { x: (box[0] + box[1]) / 2, y: (box[2] + box[3]) / 2, k };
}
export const toScreen = ({ x, y, k }, p, width, height) => ({ x: width / 2 + (p.x - x) * k, y: height / 2 - (p.y - y) * k });
export const toWorld = ({ x, y, k }, p, width, height) => ({ x: x + (p.x - width / 2) / k, y: y - (p.y - height / 2) / k });

/** Zooms by `by` and keeps what is under screen point `at` in its place. */
export function zoomAt(view, by, at, width, height, [least, most]) {
  const k = Math.max(least, Math.min(most, view.k * by)), still = toWorld(view, at, width, height), moved = toWorld({ ...view, k }, at, width, height);
  return { x: view.x + still.x - moved.x, y: view.y + still.y - moved.y, k };
}

/**
 * The circle whose rim is nearest to a point, within `reach` (all in semitones). Inside a circle counts as well,
 * as long as no rim is near.
 * @param {{x: number, y: number, r: number}[]} arms @returns {number | null} the circle's number, from 1
 */
export function hitCircle(arms, { x, y }, reach) {
  let best = null, near = reach, inside = null, small = Infinity;
  arms.forEach((a, i) => {
    const d = Math.hypot(x - a.x, y - a.y), rim = Math.abs(d - a.r);
    if (rim < near && a.r > reach / 8) { near = rim; best = i + 1; }
    if (d < a.r && a.r < small) { small = a.r; inside = i + 1; }
  });
  return best ?? inside;
}
