/**
 * The tutorial: eight domino runs, all but the first broken in one way. Pure data plus the builds.
 * Every distance leaves a wide margin, because a fix is made by hand: dominoes up to 1.2 apart carry the
 * fall on, 1.5 and more stop it.
 */
import { erase } from '../layout/edits.js';
import { expandLayout } from '../layout/expand.js';
import * as P from '../layout/pieces.js';
import { fieldEnd, fieldEntry, inAndOut } from '../layout/presets.js';

const QUARTER = Math.PI / 2;
const style = (color, more = {}) => ({ ...P.DEFAULT_STYLE, ...more, color });
const solid = (a) => ({ scheme: 'solid', a, b: 1 });
const fade = (a, b) => ({ scheme: 'fade', a, b });
const rainbow = { scheme: 'rainbow', a: 0, b: 1 };
/** What the player adds. No stage uses this green for anything else, so a fix always shows. */
export const MINE = style(solid(3));

/** Pictures and words turned to read from the front of the room. */
const facing = (p) => ({ ...p, rot: QUARTER });
/** Takes `count` dominoes out of a line, which leaves two lines and a gap. */
function cut(line, from, count) {
  const built = expandLayout([line]);
  return erase([line], built, new Set(Array.from({ length: count }, (_, i) => from + i)));
}

/**
 * @typedef {object} Stage
 * @property {string} id       saved in the browser, so never rename one
 * @property {string} text     all the player is told
 * @property {string} cheer    said once it falls
 * @property {string[]} tools  what can be used, the first one in hand
 * @property {{yaw: number, tall?: number, pitch: number}} look  how the camera first sees it; `tall` is the angle on an upright phone
 * @property {() => {pieces: object[], goals: string[], keep?: string[], fix?: object, fixes?: object[], free?: string[]}} make
 *   goals must fall, keep must stand. fix: where a finger shows what to do. fixes: the same, but only after a miss.
 *   free: the only ids Select may pick
 */

/** @type {Stage[]} */
export const STAGES = [
  {
    id: 'push', name: 'Push', cheer: 'Hi there!', text: 'Give it a push', tools: [], look: { yaw: 0, pitch: 0.95 },
    make() {
      const words = facing(P.makeWords('HI', 3, 7, 0));
      return { pieces: [P.makePath([[8, 18], [4, 21], [-3, 20], [-7.6, 15.5], [-8.6, 10], [-7.4, 7.1], ...fieldEntry(words, 0.5)], style(fade(1, 0))), words], goals: [words.id] };
    },
  },
  {
    id: 'gap', name: 'One short', cheer: 'Love it!', text: 'Tap the gap to add a domino', tools: ['place'], look: { yaw: 0, pitch: 0.95 },
    make() {
      const heart = facing(P.makePicture('heart', 4, 5));
      const line = P.makePath([[9, 16], [9, 21], [6.5, 23], [-3, 23], [-6.4, 20.6], [-7.4, 14], [-8.4, 8], [-7.6, 5.2], ...fieldEntry(heart, 0.2)], style(fade(7, 6)));
      const [a, b] = cut(line, 21, 2), end = b.pts[0];
      return { pieces: [a, b, heart], goals: [heart.id], fix: { from: [end[0] + 0.75, end[1] + 0.1] } };
    },
  },
  {
    id: 'join', name: 'Join up', cheer: 'Boom!', text: 'Drag from one end to the other', tools: ['draw'], look: { yaw: 0, pitch: 0.95 },
    make() {
      const pyramid = { ...P.makeStack('pyramid', 0, 0, style(fade(2, 0)), 5), rot: Math.PI };
      const a = P.makePath([[-8, 25], [-3, 28], [4, 27.5], [7, 24], [6, 20.5]], style(fade(5, 4)));
      const b = P.makePath([[0, 13.4], [0, 10.1]], style(solid(4)));
      return { pieces: [a, b, pyramid], goals: [pyramid.id], fix: { from: [6, 20.5], to: [0, 13.4] } };
    },
  },
  {
    id: 'behind', name: 'Look behind', cheer: 'Found it!', text: 'The gap hides behind the stool. Drag Turn to look', tools: ['place'], look: { yaw: -QUARTER, pitch: 0.62 },
    make() {
      const smile = P.makePicture('smile', 24, 27);
      const line = P.makePath([[33, 36], [47, 36.2], [50, 33], [50, 22], [47, 18.6], [36, 17.4], [30, 12.4], [25.4, 11.4], ...fieldEntry(smile, 0.6)], style(fade(5, 6)));
      const [a, b] = cut(line, 47, 2), end = b.pts[0];
      return { pieces: [a, b, smile], goals: [smile.id], fix: { from: [end[0], end[1] + 0.75], hidden: true } };
    },
  },
  {
    id: 'save', name: 'Save the tower', cheer: 'Tower saved!', text: 'Rub out a few, so the glass tower survives', tools: ['erase'], look: { yaw: 0, pitch: 0.85 },
    make() {
      const tree = { ...P.makeTree(1, 19, style(fade(8, 1)), 1, 8), rot: Math.PI, starts: true };
      const words = facing(P.makeWords('YES!', 1, 1, 1));
      const left = P.makePath([[-3, 14.3], [-4, 11.5], [-9, 9], [-12.4, 5.5], [-11.7, 1.8], ...fieldEntry(words, 0.4)], style(fade(1, 0)));
      const right = P.makePath([[5, 14.3], [5.6, 12], [9, 10.6], [11.4, 11.6], [12, 14.6], [12, 17.2]], style(fade(1, 2)));
      const tower = { ...P.makeTower(12, 18, solid(4)), levels: 9, finish: 'glass' };
      return { pieces: [tree, left, right, words, tower], goals: [words.id], keep: [tower.id], fix: { from: [8, 11], to: [12, 13.5] } };
    },
  },
  {
    id: 'bend', name: 'Bend it', cheer: 'Wow!', text: 'Drag the last green dot to the spiral', tools: ['select'], look: { yaw: 0, pitch: 0.95 },
    make() {
      const words = facing(P.makeWords('WOW', 1.4, -5, 7));
      const spiral = P.makePath([[2, 20], ...inAndOut(2, 10.5, 6.4, 2, 0).map(([x, z]) => [4 - x, z]), [-3, 2.2], [-9, 1.4], [-11.6, -1.4], [-11, -4.6], ...fieldEntry(words, 0.4)], style(rainbow, { finish: 'glass' }));
      const line = P.makePath([[-9, 22], [-8, 26], [-2, 28.6], [6, 28], [11, 24]], style(fade(1, 2)));
      return { pieces: [line, spiral, words], goals: [words.id], free: [line.id], fix: { from: [11, 24], to: [2, 20] } };
    },
  },
  {
    id: 'down', name: 'Off the edge', cheer: 'What a drop!', text: 'Draw from the table to the floor. Steps appear by themselves', tools: ['draw'], look: { yaw: QUARTER, pitch: 0.8 },
    make() {
      const start = P.makePath([[-39, 9], [-40, 14], [-36, 18], [-29, 17], [-25, 11], [-21, 10.6], [-18.6, 13]], style(rainbow, { finish: 'metal' }));
      const lead = P.makePath([[2, 13], [5.2, 13]], style(solid(8), { finish: 'wood' }));
      const tree = { ...P.makeTree(10.4, 13, style(fade(8, 1), { finish: 'wood' }), 1, 7), rot: QUARTER };
      const wall = (z, levels, color) => ({ ...P.makeStack('wall', 15 + (levels + 4) * 0.5, z, style(color, { finish: 'wood' }), levels), rot: QUARTER });
      const one = wall(9.5, 8, fade(1, 0)), two = wall(16.5, 6, fade(5, 6));
      return { pieces: [start, lead, tree, one, two], goals: [one.id, two.id], fix: { from: [-18.6, 13], to: [2, 13] } };
    },
  },
  {
    id: 'all', name: 'One push', cheer: 'You did it!', text: 'Three breaks, one push. Fix them all', tools: ['place', 'draw', 'erase', 'select'], look: { yaw: 0, tall: QUARTER, pitch: 0.9 },
    make() {
      const tree = { ...P.makeTree(0, 28, style(fade(8, 2)), 1, 8), rot: Math.PI, starts: true };
      const bloom = facing(P.makePicture('bloom', 30, 10.6));
      const words = facing(P.makeWords('CLACK!', -21, -13, 0));
      const pyramid = { ...P.makeStack('pyramid', -12, -22, style(fade(5, 7)), 5), rot: -QUARTER };
      const [ex, ez] = fieldEnd(words, 1, 0.5);
      const west = P.makePath([[-4, 23.3], [-5, 21], [-10, 20.4], [-14.6, 18]], style(fade(1, 0)));
      const north = P.makePath([[-15, 8.6], [-15.4, 3.6], [-19, 1.4], [-34, 1], [-41, -3], [-42, -9], [-39.6, -12.8], ...fieldEntry(words, 0.4)], style(fade(0, 7)));
      const east = P.makePath([[4, 23.3], [4.6, 20.6], [1, 18.4], [-4, 17.8], [-8.6, 16], [-10.6, 12.4], [-10.4, 8.4]], style(fade(1, 2)));
      const stub = P.makePath([[-4.4, 10.6], ...fieldEntry(bloom, 0.4)], style(solid(2)));
      const [far, near] = cut(P.makePath([[ex, ez], [-6, -13], [-1, -14.4], [1.6, -17.6], [1, -21], [-1.9, -22]], style(fade(7, 5))), 9, 2);
      return { pieces: [tree, west, north, words, far, near, pyramid, east, stub, bloom], goals: [bloom.id, words.id, pyramid.id], fixes: [
        { from: [-14.6, 18], to: [-15, 8.6] }, { from: [-10.4, 8.4], to: [-4.4, 10.6] }, { from: [near.pts[0][0] - 0.75, near.pts[0][1]] },
      ] };
    },
  },
];
