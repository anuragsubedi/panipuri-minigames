/** Ready-made builds, from a hello on the rug to runs that use the whole room. Pure. */
import { FIELD } from '../config.js';
import { rotate } from './math.js';
import { DEFAULT_STYLE, makeBall, makePath, makePicture, makeShape, makeStack, makeTower, makeTree, makeWords, movePiece, repeatAround } from './pieces.js';

const style = (over = {}) => ({ ...DEFAULT_STYLE, ...over, color: { ...DEFAULT_STYLE.color, ...over.color } });
const solid = (a) => ({ scheme: 'solid', a, b: 1 });
const stripe = (a, b) => ({ scheme: 'stripe', a, b });
const fade = (a, b) => ({ scheme: 'fade', a, b });
const QUARTER = Math.PI / 2;

/** A point just outside a picture, `out` past its first (−) or last (+) column, along its middle lane. */
export function fieldEnd(p, side, out) {
  const half = (p.cols * FIELD.step) / 2, z = side < 0 ? -half - (p.lead ? (p.rows - 1) * FIELD.step : 0) - out : half + out;
  const [dx, dz] = rotate(0, z, p.rot);
  return [p.x + dx, p.z + dz];
}
/** Where a line should end to set off a picture or words, and the point just before it. */
export const fieldEntry = (p, back = 1.4) => [fieldEnd(p, -1, 0.5 + back), fieldEnd(p, -1, 0.5)];

/** Turned half round, so it reads the right way up from the other side. */
const flipped = (p) => ({ ...p, flip: true });

/** Spiral from the middle outwards, then off through the points in `exit`. */
function spiralOut(cx, cz, r0, r1, turns, exit) {
  const pts = [], n = Math.ceil(turns * 26);
  for (let i = 0; i <= n; i++) {
    const u = i / n, a = u * turns * Math.PI * 2, r = r0 + (r1 - r0) * u;
    pts.push([cx + Math.sin(a) * r, cz - Math.cos(a) * r]);
  }
  return [...pts, ...exit];
}

/**
 * In along one spiral and out along another that lies between its turns.
 * Enters from angle `a0` and leaves on the opposite side.
 */
export function inAndOut(cx, cz, r, turns, a0) {
  const arm = (flip) => Array.from({ length: turns * 24 + 1 }, (_, i) => {
    const u = i / (turns * 24), a = a0 + flip * Math.PI + u * turns * Math.PI * 2, d = r - (r - 1.5) * u;
    return [cx + Math.sin(a) * d, cz + Math.cos(a) * d];
  });
  return [...arm(0), [cx, cz], ...arm(1).reverse()];
}

const moved = (list, dx, dz) => list.map((p) => movePiece(p, dx, dz));

/** A preset is staged: it starts where it says, or at its first piece. */
const staged = (pieces) => (pieces.some((p) => p.starts) ? pieces : pieces.map((p, i) => (i ? p : { ...p, starts: true })));

const BUILDS = [
  {
    id: 'tour', name: 'Grand tour', note: 'Along the sideboard, over two tables, into a sunset',
    make() {
      const words = { ...makeWords('PANIPURI', -24, -33, 1), rot: QUARTER };
      const lead = makePath([[-44, -33], ...fieldEntry(words, 1)], style({ color: solid(1) }));
      const [ex, ez] = fieldEnd(words, 1, 0.5);
      // Off the sideboard, across a high bridge and onto the big table for a double spiral.
      const across = makePath([[ex, ez], [-5, -33], [2, -31.6], [6.5, -26], [9.2, -20], [9.3, -10], [12, -5.9], [15, -5.2], ...inAndOut(19.5, -13, 7.6, 3, 0), [24, -20.8], [27, -20.8]], style({ color: { scheme: 'rainbow', a: 0, b: 1 } }));
      // One domino tips two: the first runs on and down to the floor, the second fells the pyramid.
      const down = makePath([[27.5, -21.1], [30, -21.6], [36, -21.7], [43, -21.6], [48, -20], [49.6, -15], [49.6, 0], [49, 8], [47, 10], [44.9, 10]], style({ color: stripe(6, 8) }));
      const side = makePath([[27.5, -20.5], [28, -20.48], [30, -20.2], [33.4, -19.2], [35, -17], [35, -15.9]], style({ color: solid(2), bridge: false }));
      const pyramid = makeStack('pyramid', 35, -7.8, style({ color: fade(2, 0) }), 4);
      const picture = { ...flipped(makePicture('bay', 0, 10)), rot: -QUARTER, x: 44.4 - 21.5 - 18 - 0.25 };
      const [px, pz] = fieldEnd(picture, 1, 0.5);
      const home = makePath([[px, pz], [px - 1.4, pz + 0.6], [px - 2.1, 14], [-15.2, 24], [-17, 31], [-24, 33.5], [-30, 31], [-31, 24], [-31, 19.5], ...inAndOut(-31, 13, 6, 2, 0).slice(4)], style({ color: fade(5, 7), finish: 'glass' }));
      return [lead, words, across, down, side, pyramid, picture, home];
    },
  },
  {
    id: 'house', name: 'Full house', note: 'Nine thousand dominoes, every surface, three pushes',
    make() {
      const tour = BUILDS.find((p) => p.id === 'tour').make();
      const bloom = { ...makePicture('bloom', -18.6, -14.4), rot: QUARTER, starts: true };
      const words = { ...makeWords('ONE BIG CLACK', 8.6, 28.6, 5), rot: QUARTER, starts: true };
      const [wx, wz] = fieldEnd(words, 1, 0.5), [bx, bz] = fieldEnd(bloom, 1, 0.5);
      return [
        { ...tour[0], starts: true }, ...tour.slice(1), bloom,
        makePath([[bx, bz], [-4, bz], [0, -14], [3, -10]], style({ color: fade(3, 4), bridge: false })),
        words,
        makePath([[wx, wz], [wx + 1.5, wz], [wx + 3, 31], [wx + 1, 34.6], [10, 35], [-8, 35]], style({ color: fade(5, 3) })),
      ];
    },
  },
  {
    id: 'galaxy', name: 'Galaxy', note: 'Six small arms wind out from one middle',
    make() {
      const turns = 3.1, arm = Array.from({ length: 90 }, (_, i) => { const u = i / 89, a = u * turns * Math.PI * 2, r = 2 + u * 17; return [4 + Math.sin(a) * r, 17.6 - Math.cos(a) * r]; });
      const base = makePath(arm, style({ size: 0.7, finish: 'glass' }));
      return repeatAround(base, 6, 4, 17.6).map((p, i) => ({ ...p, starts: true, color: [fade(6, 7), fade(5, 4), fade(7, 1)][i % 3] }));
    },
  },
  {
    id: 'hello', name: 'Hello', note: 'A spiral that spells something',
    make() {
      const words = makeWords('HELLO!', 2, 20, 0);
      const [a, b] = fieldEntry(words, 1.6);
      const line = makePath(spiralOut(1, -8.5, 1.2, 5.6, 4.5, [[-1.8, -2.2], [-2.4, 0.6], [0.4, 3.2], a, b]), style());
      return [line, words];
    },
  },
  {
    id: 'mandala', name: 'Mandala', note: 'Twenty-four arms open at once',
    make() {
      const arm = Array.from({ length: 30 }, (_, i) => { const u = i / 29, a = u * 2.3, r = 3.4 + u * 15; return [2 + Math.sin(a) * r, 16 - Math.cos(a) * r]; });
      const arms = repeatAround(makePath(arm, style({ color: fade(0, 2), finish: 'metal' })), 24, 2, 16);
      return arms.map((p, i) => ({ ...p, starts: true, color: i % 2 ? fade(6, 7) : fade(4, 3) }));
    },
  },
  {
    id: 'bay', name: 'Sunset bay', note: 'Four thousand dominoes, one picture',
    make() {
      const picture = { ...makePicture('bay', 27.5, 10), rot: QUARTER };
      return [makePath([[-46, 27], [-38, 33], [-26, 33], [-19, 28], [-15.9, 21], [-15.6, 15], [-14.8, 11.2], ...fieldEntry(picture, 0.6)], style({ color: fade(2, 5) })), picture];
    },
  },
  {
    id: 'skyline', name: 'Skyline', note: 'One push splits in four and levels a city',
    make() {
      const tree = makeTree(2, 9, style({ color: fade(8, 5) }), 2, 6.6), end = 19.46;
      const wood = (a, b) => style({ finish: 'wood', color: fade(a, b) });
      const put = (kind, k, levels, deep, look) => makeStack(kind, 2 + (k - 1.5) * 6.6, end + deep, look, levels);
      return [tree, put('pyramid', 0, 3, 5.96, wood(1, 0)), put('wall', 1, 9, 7, wood(8, 4)), put('wall', 2, 7, 5.96, wood(5, 8)), put('pyramid', 3, 3, 5.96, wood(2, 3))];
    },
  },
  {
    id: 'giants', name: 'Giants', note: 'Each one knocks over a bigger one',
    make: () => [makePath([[-46, 31], [-38, 25], [-30, 26], [-20, 30], [-6, 32], [22, 31]], style({ size: 0.6, grow: true, finish: 'wood', color: fade(1, 0) }))],
  },
  {
    id: 'flyover', name: 'Flyover', note: 'Four lines, bridges everywhere',
    make: () => moved([
      makeShape('knot', 0, 0, style()),
      makePath([[-17, -4.5], [-8, -5.2], [0, -4.4], [8, -5.2], [17, -4.4]], style({ color: stripe(4, 8) })),
      makePath([[17, 5], [6, 4.4], [-6, 5.4], [-17, 4.6]], style({ color: stripe(7, 8) })),
      makePath([[0, -17], [0.4, -9], [-0.4, 0], [0.4, 9], [0, 17]], style({ color: fade(1, 2) })),
    ], 3, 15).map((p) => ({ ...p, starts: true })),
  },
  {
    id: 'summit', name: 'Summit', note: 'Down the ramp and into the tower',
    make() {
      const ramp = makeShape('helix', 0, 0, style({ color: fade(6, 4) }));
      const tower = { ...makeTower(4, 5.3, stripe(0, 8)), levels: 10 };
      return moved([ramp, tower], 0, 10);
    },
  },
  {
    id: 'relay', name: 'Ball relay', note: 'A ball carries the push across the gap',
    make() {
      const c = solid(5);
      return moved([
        makePath([[-14, 0], [-12, -2], [-9, -2], [-6.95, -2]], style({ color: stripe(3, 8) })), makeBall(-6, -2, c),
        makePath([[-1, -2], [2, -1.8], [4, 0], [4, 2.95]], style({ color: stripe(1, 8) })), makeBall(4, 3.9, solid(0)),
        makeShape('spiral', 4.2 - 7, 9.6, style({ color: { scheme: 'rainbow', a: 0, b: 1 } })),
      ], 6, 8);
    },
  },
];

export const PRESETS = BUILDS.map((b) => ({ ...b, make: () => staged(b.make()) }));
