import { ILLUSTRATION_STROKES, FACE_SHARE } from '../config.js';
import { fineContours } from './photo-edges.js';
/** Select coherent global contours and shorter interior marks for a detected frontal face. */
export function illustration(gray, w, h, s = 2, box = null) {
  const trace = fineContours(gray, w, h, s);
  const budget = ILLUSTRATION_STROKES - 6 * s;
  if (!box || box[2] < Math.min(w, h) * 0.15) return trace(null, budget);
  const [x, y, d] = box;
  // Clip only the detail pass. Keep long contours crossing the face intact.
  const inside = ([a, b]) => ((a - x) / (0.425 * d)) ** 2 + ((b - y) / (0.45 * d)) ** 2 < 1;
  const details = trace(inside, Math.floor(budget * FACE_SHARE));
  if (!details.strokes.length) return trace(null, budget);
  const global = trace(null, budget * 3);
  const outside = global.strokes.filter((t) => t.points.filter(inside).length < t.points.length * 0.35);
  const slots = budget - details.strokes.length;
  return {
    strokes: outside.slice(0, slots).concat(details.strokes),
    busy: global.busy || outside.length > slots || details.busy,
  };
}
