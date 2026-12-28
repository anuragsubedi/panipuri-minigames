/** Ready-made builds. The first one greets new players. Pure. */
import { FIELD } from '../config.js';
import { rotate } from './math.js';
import { DEFAULT_STYLE, makeBall, makePath, makePicture, makeShape, makeTower, makeWords } from './pieces.js';

const style = (over = {}) => ({ ...DEFAULT_STYLE, ...over, color: { ...DEFAULT_STYLE.color, ...over.color } });
const solid = (a) => ({ scheme: 'solid', a, b: 1 });
const stripe = (a, b) => ({ scheme: 'stripe', a, b });
const fade = (a, b) => ({ scheme: 'fade', a, b });

/** Where a line should end to set off a picture or words, and the point just before it. */
export function fieldEntry(p, back = 1.4) {
  const z = -(p.cols * FIELD.step) / 2 - (p.rows - 1) * FIELD.step - 0.5;
  return [back, 0].map((b) => { const [dx, dz] = rotate(0, z - b, p.rot); return [p.x + dx, p.z + dz]; });
}

/** Spiral from the middle outwards, then off towards the point `exit`. */
function spiralOut(cx, cz, r0, r1, turns, exit) {
  const pts = [], n = Math.ceil(turns * 26);
  for (let i = 0; i <= n; i++) {
    const u = i / n, a = u * turns * Math.PI * 2, r = r0 + (r1 - r0) * u;
    pts.push([cx + Math.sin(a) * r, cz - Math.cos(a) * r]);
  }
  return [...pts, ...exit];
}

export const PRESETS = [
  {
    id: 'hello', name: 'Hello', note: 'A spiral that spells something',
    make() {
      const words = makeWords('HELLO!', 0, 14, 0);
      const [a, b] = fieldEntry(words, 1.6);
      const line = makePath(spiralOut(0, -14.5, 1.2, 5.6, 4.5, [[-2.8, -8.2], [-3.4, -5.4], [-1.6, -2.8], a, b]), style());
      return [line, words];
    },
  },
  {
    id: 'giants', name: 'Giants', note: 'Each one knocks over a bigger one',
    make: () => [makePath([[-15, 6], [-9, 1], [-2, 1], [6, -3], [18, -8], [44, -18]], style({ size: 0.6, grow: true, color: fade(1, 0) }))],
  },
  {
    id: 'flyover', name: 'Flyover', note: 'Four lines, bridges everywhere',
    make: () => [
      makeShape('knot', 0, 0, style()),
      makePath([[-17, -4.5], [-8, -5.2], [0, -4.4], [8, -5.2], [17, -4.4]], style({ color: stripe(4, 8) })),
      makePath([[17, 5], [6, 4.4], [-6, 5.4], [-17, 4.6]], style({ color: stripe(7, 8) })),
      makePath([[0, -17], [0.4, -9], [-0.4, 0], [0.4, 9], [0, 17]], style({ color: fade(1, 2) })),
    ].map((p) => ({ ...p, starts: true })),
  },
  {
    id: 'puri', name: 'Panipuri', note: 'A picture hides in plain sight',
    make() {
      const picture = { ...makePicture('puri', 0, 4) };
      const [a, b] = fieldEntry(picture, 1.6);
      return [makePath([[-9, -10], [-7, -14], [-2, -15], [1.5, -13.6], a, b], style({ color: fade(1, 0) })), picture];
    },
  },
  {
    id: 'summit', name: 'Summit', note: 'Down the ramp and into the tower',
    make() {
      const ramp = makeShape('helix', 0, 0, style({ color: fade(6, 4) }));
      const tower = { ...makeTower(4, 5.3, stripe(0, 8)), levels: 10 };
      return [ramp, tower];
    },
  },
  {
    id: 'relay', name: 'Ball relay', note: 'A ball carries the push across the gap',
    make() {
      const c = solid(5);
      return [
        makePath([[-14, 0], [-12, -2], [-9, -2], [-6.95, -2]], style({ color: stripe(3, 8) })), makeBall(-6, -2, c),
        makePath([[-1, -2], [2, -1.8], [4, 0], [4, 2.95]], style({ color: stripe(1, 8) })), makeBall(4, 3.9, solid(0)),
        makeShape('spiral', 4.2 - 7, 9.6, style({ color: { scheme: 'rainbow', a: 0, b: 1 } })),
      ];
    },
  },
];
