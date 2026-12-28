/** A box with softly rounded edges in 24 vertices and 44 triangles, cheap enough to draw thousands. */
import { BufferAttribute, BufferGeometry } from '../../vendor/three.js';

/** @returns {BufferGeometry} centred on the origin; bevel edges borrow the flat faces' normals, so they shade round */
export function softBox(w, h, t, bevel) {
  const half = [w / 2, h / 2, t / 2];
  const pos = [], nor = [], index = [], at = new Map();
  for (let axis = 0; axis < 3; axis++) for (const side of [-1, 1]) for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const u = (axis + 1) % 3, v = (axis + 2) % 3;
    const p = [0, 0, 0], n = [0, 0, 0], corner = [0, 0, 0];
    p[axis] = side * half[axis]; p[u] = a * (half[u] - bevel); p[v] = b * (half[v] - bevel);
    n[axis] = side; corner[axis] = side; corner[u] = a; corner[v] = b;
    at.set(axis + '|' + corner.join(), pos.length / 3);
    pos.push(...p); nor.push(...n);
  }
  const vert = (axis, c) => at.get(axis + '|' + c.join());
  const sub = (i, j) => [0, 1, 2].map((k) => pos[i * 3 + k] - pos[j * 3 + k]);
  const tri = (a, b, c) => {
    const [e, f] = [sub(b, a), sub(c, a)];
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const out = n[0] * (pos[a * 3] + pos[b * 3] + pos[c * 3]) + n[1] * (pos[a * 3 + 1] + pos[b * 3 + 1] + pos[c * 3 + 1]) + n[2] * (pos[a * 3 + 2] + pos[b * 3 + 2] + pos[c * 3 + 2]);
    index.push(...(out > 0 ? [a, b, c] : [a, c, b]));
  };
  const quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
  const set = (axis, side, u, a, v, b) => { const c = [0, 0, 0]; c[axis] = side; c[u] = a; c[v] = b; return c; };
  for (let axis = 0; axis < 3; axis++) {
    const u = (axis + 1) % 3, v = (axis + 2) % 3;
    for (const s of [-1, 1]) quad(...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => vert(axis, set(axis, s, u, a, v, b))));
    // The edge running along `axis`, between the faces of the other two axes.
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const lo = set(axis, -1, u, a, v, b), hi = set(axis, 1, u, a, v, b);
      quad(vert(u, lo), vert(u, hi), vert(v, hi), vert(v, lo));
    }
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri(vert(0, [x, y, z]), vert(1, [x, y, z]), vert(2, [x, y, z]));
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(index);
  return g;
}
