/**
 * Pieces → dominoes. A layout is a short list of pieces (lines, pictures, towers, balls); this turns
 * it into every single domino, support block and ball, in a fixed order. Pure.
 */
import { DOMINO, FIELD, FINISHES, LIMITS, PATH, PHYSICS } from '../config.js';
import { ROOM, groundAt } from '../room.js';
import { decksFor, postsFor, settleHeights } from './bridge.js';
import { colorAt, paletteHex } from './color.js';
import { rotate } from './math.js';
import { createOccupancy } from './occupancy.js';
import { spotsAlong } from './path.js';
import { cellAt } from './pictures.js';
import { stackOf, treeOf } from './stacks.js';

/**
 * @typedef {{x, y, z, yaw, s, flat: boolean, c1: string, c2: string, piece: string}} Domino
 *   k is its number within the piece, h the height above its surface that was asked for;
 *   (x, y, z) is the middle of its base; c2 is the face that ends up on top after it falls.
 */

const EXPANDERS = { one: expandOne, path: expandPath, field: expandField, tower: expandTower, stack: expandStack, tree: expandTree, ball: expandBall, mark: expandMark };

/** @returns an empty expansion that pieces can be added to */
export function emptyScene() {
  return { dominoes: [], boxes: [], balls: [], marks: [], first: new Map(), skipped: 0, occ: createOccupancy() };
}

/** Adds one piece. With `commit: false` the scene is left alone and only the new parts are returned. */
export function addPiece(scene, piece, { commit = true } = {}) {
  const part = { dominoes: [], boxes: [], balls: [], marks: [], skipped: 0 };
  if (piece.type === 'field' || piece.type === 'tree' || piece.gone) part.gone = isGone(piece.gone);
  EXPANDERS[piece.type](piece, scene, part, Math.max(0, LIMITS.dominoes - scene.dominoes.length));
  if (commit) {
    if (part.dominoes.length) scene.first.set(piece.id, scene.dominoes.length + (part.start ?? 0));
    for (const d of part.dominoes) { scene.dominoes.push(d); scene.occ.add(d); }
    scene.boxes.push(...part.boxes);
    scene.balls.push(...part.balls);
    scene.marks.push(...part.marks);
    scene.skipped += part.skipped;
  }
  return part;
}

/** @returns the whole layout, expanded */
export function expandLayout(pieces) {
  const scene = emptyScene();
  for (const piece of pieces) addPiece(scene, piece);
  return finishScene(scene);
}

/** Puts posts under the stairs, once everything they must avoid is in place. */
export function finishScene(scene) {
  scene.boxes = scene.boxes.filter((b) => b.kind !== 'post');
  scene.boxes.push(...postsFor(scene.boxes, scene.occ));
  return scene;
}

/** Numbers erased from a piece, kept as [first, last, first, last, …]. */
export const isGone = (ranges = []) => (k) => { for (let i = 0; i < ranges.length; i += 2) if (k >= ranges[i] && k <= ranges[i + 1]) return true; return false; };

/** A single domino, on its own little plinth if it is raised. */
function expandOne(piece, scene, part, room) {
  const floor = groundAt(piece.x, piece.z), [at, of] = piece.tint, c = colorAt(piece.color, at, of);
  const d = { x: piece.x, y: floor + piece.up, z: piece.z, yaw: piece.rot, s: piece.size, h: piece.up, k: 0, floor, flat: false, c1: c, c2: c, m: finishOf(piece), piece: piece.id };
  if (!room || scene.occ.hit(d)) { part.skipped++; return; }
  part.dominoes.push(d);
  part.boxes = decksFor([d], PATH.spacing.default);
}

function expandPath(piece, scene, part, room) {
  const { size, spacing, grow, bridge, climb = 0, color, exact, tint, join } = piece;
  const spots = spotsAlong(piece.pts, { size, spacing, grow, exact, limit: room });
  settleHeights(spots, scene.occ, { bridge, spacing, climb, join });
  const own = createOccupancy(), m = finishOf(piece);
  const kept = [];
  spots.forEach((d, i) => {
    Object.assign(d, { flat: false, c1: tint ? colorAt(color, tint[0] + i, tint[1]) : colorAt(color, i, spots.length), k: i, m, piece: piece.id });
    d.c2 = d.c1;
    if (scene.occ.hit(d) || own.hit(d)) { part.skipped++; return; }
    own.add(d);
    kept.push(d);
  });
  part.dominoes = kept;
  part.boxes = decksFor(kept, spacing);
}

const finishOf = (piece) => Math.max(0, FINISHES.findIndex((f) => f.id === piece.finish));

/** Lanes run along the travel direction, so the picture is read from the side, left to right. */
function expandField(piece, scene, part, room) {
  const { cols, rows, cells, colors, dark } = piece;
  const blank = dark ? FIELD.dark : FIELD.blank;
  const y = groundAt(piece.x, piece.z), m = finishOf(piece);
  let k = -1;
  const put = (lane, along, c2) => {
    k++;
    if (part.gone(k)) return;
    if (part.dominoes.length >= room) return;
    const [dx, dz] = rotate(lane, along, piece.rot);
    const d = { x: piece.x + dx, y, z: piece.z + dz, yaw: piece.rot, s: 1, flat: false, c1: blank, c2, m, k, piece: piece.id };
    if (!restsOn(d, y) || scene.occ.hit(d)) { part.skipped++; return; }
    part.dominoes.push(d);
  };
  const half = (cols * FIELD.step) / 2;
  // A triangle fans one push out to every lane: each domino tips two.
  if (piece.lead) {
    for (let k = 0; k < rows - 1; k++) {
      const z = -half - (rows - 1 - k) * FIELD.step;
      for (let j = 0; j <= k; j++) put((j - k / 2) * FIELD.lane, z, blank);
    }
  }
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const at = r * cols + c, v = cellAt(cells, piece.flip ? cells.length - 1 - at : at);
      put(((rows - 1) / 2 - r) * FIELD.lane, -half + c * FIELD.step, v > 0 ? colors[v - 1] : blank);
    }
  }
}

/** A thin tower: each storey is two standing dominoes with one laid across the top. */
function expandTower(piece, scene, part, room) {
  const storey = DOMINO.h + DOMINO.t, base = groundAt(piece.x, piece.z), m = finishOf(piece);
  for (let l = 0; l < piece.levels && part.dominoes.length + 3 <= room; l++) {
    const y = base + l * storey;
    const add = (lx, dy, flat, k) => {
      const [dx, dz] = rotate(lx, 0, piece.rot);
      const c = colorAt(piece.color, piece.color.scheme === 'stripe' ? l * 5 : l * 3 + k, piece.levels * 3);
      part.dominoes.push({ x: piece.x + dx, y: y + dy, z: piece.z + dz, yaw: piece.rot + (flat ? Math.PI / 2 : 0), s: 1, flat, mass: stackMass(l), c1: c, c2: c, m, k: l * 3 + k, piece: piece.id });
    };
    add(-0.26, 0, false, 0);
    add(0.26, 0, false, 1);
    add(0, DOMINO.h, true, 2);
  }
  if (part.gone) part.dominoes = part.dominoes.filter((d) => !part.gone(d.k));
  if (part.dominoes.some((d) => d.y === base && scene.occ.hit(d))) { part.skipped += part.dominoes.length; part.dominoes = []; }
}

/** How heavy a stacked domino is, compared with a loose one. */
const stackMass = (l) => Math.max(PHYSICS.stack.least, PHYSICS.stack.mass * PHYSICS.stack.storey ** l);

/** Walls, pyramids and blocks stand or fall as one, so they need a clear, level place. */
function expandStack(piece, scene, part, room) {
  const base = groundAt(piece.x, piece.z), m = finishOf(piece), list = stackOf(piece.kind, piece.levels);
  list.forEach((q, k) => {
    const [dx, dz] = rotate(q.x, q.z, piece.rot);
    const c = colorAt(piece.color, piece.color.scheme === 'stripe' ? q.l * 5 : Math.round((q.l / piece.levels) * 90 + (piece.color.scheme === 'rainbow' ? q.u * 12 : 0)), 90);
    part.dominoes.push({ x: piece.x + dx, y: base + q.y, z: piece.z + dz, yaw: piece.rot + q.yaw, s: 1, flat: q.flat, ...(q.lead ? {} : { mass: q.l || q.flat ? stackMass(q.l) : 0.99 }), c1: c, c2: c, m, k, piece: piece.id });
  });
  if (part.gone) part.dominoes = part.dominoes.filter((d) => !part.gone(d.k));
  if (list.length > room || part.dominoes.some((d) => d.y === base && (!restsOn(d, base) || scene.occ.hit(d)))) { part.skipped += list.length; part.dominoes = []; }
}

function expandTree(piece, scene, part, room) {
  const y = groundAt(piece.x, piece.z), m = finishOf(piece);
  let k = -1;
  for (const q of treeOf(piece.levels, piece.spread)) {
    if (part.gone(++k)) continue;
    const [dx, dz] = rotate(q.x, q.z, piece.rot), c = colorAt(piece.color, Math.round(q.u * 89), 90);
    const d = { x: piece.x + dx, y, z: piece.z + dz, yaw: piece.rot + q.yaw, s: 1, flat: false, c1: c, c2: c, m, k, piece: piece.id };
    if (part.dominoes.length >= room || !restsOn(d, y) || scene.occ.hit(d)) part.skipped++; else part.dominoes.push(d);
  }
}

function expandBall(piece, scene, part) {
  part.balls.push({ x: piece.x, y: groundAt(piece.x, piece.z) + piece.r, z: piece.z, r: piece.r, color: paletteHex(piece.color.a), piece: piece.id });
}

/** Guide dots. Nothing can touch them, so physics and overlaps never hear of them. */
function expandMark(piece, scene, part) {
  piece.pts.forEach(([x, z], k) => part.marks.push({ x, y: groundAt(x, z), z, k, piece: piece.id }));
}

/** Rough middle of a piece on the table, for the camera and the rotate/scale handles. */
export function pieceCentre(piece) {
  if (!piece.pts) return [piece.x, piece.z];
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const [x, z] of piece.pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  return [(x0 + x1) / 2, (z0 + z1) / 2];
}

/** True if a whole domino fits on the surface at height y, inside the room and clear of furniture. */
function restsOn(d, y) {
  return Math.abs(d.x) < ROOM.hx - 0.5 && Math.abs(d.z) < ROOM.hz - 0.5 && groundAt(d.x, d.z, -0.3) === y && groundAt(d.x, d.z, 0.3) === y;
}
