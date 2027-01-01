/** Simplify a polyline while preserving its endpoints, or its seam for loops. */
export function simplify(points, tol, closed = true) {
  const pts = closed ? [...points, points[0]] : points;
  const keep = new Set([0, pts.length - 1]);
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(),
      [x, y] = pts[a],
      dx = pts[b][0] - x,
      dy = pts[b][1] - y;
    let far = -1,
      err = tol ** 2;
    for (let i = a + 1; i < b; i++) {
      const u = pts[i][0] - x,
        v = pts[i][1] - y;
      const t = Math.max(0, Math.min(1, (u * dx + v * dy) / (dx * dx + dy * dy || 1)));
      const d = (u - t * dx) ** 2 + (v - t * dy) ** 2;
      if (d > err) {
        far = i;
        err = d;
      }
    }
    if (far >= 0) {
      keep.add(far);
      stack.push([a, far], [far, b]);
    }
  }
  return points.filter((_, i) => keep.has(i));
}
