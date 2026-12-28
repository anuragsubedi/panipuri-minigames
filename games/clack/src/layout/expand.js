/**
 * Pieces → dominoes. A layout is a short list of pieces (lines, pictures, towers, balls); this turns
 * it into every single domino, support block and ball, in a fixed order. Pure.
 */
import { BRIDGE, DOMINO, FIELD, LIMITS } from '../config.js';
import { liftOverCrossings, supportsFor } from './bridge.js';
import { colorAt, paletteHex } from './color.js';
import { rotate } from './math.js';
import { createOccupancy } from './occupancy.js';
import { spotsAlong } from './path.js';
import { cellAt } from './pictures.js';

/**
 * @typedef {{x, y, z, yaw, s, flat: boolean, c1: string, c2: string, piece: string}} Domino
 *   (x, y, z) is the middle of its base; c2 is the face that ends up on top after it falls.
 */

const EXPANDERS = { path: expandPath, field: expandField, tower: expandTower, ball: expandBall };

/** @returns an empty expansion that pieces can be added to */
export function emptyScene() {
  return { dominoes: [], boxes: [], balls: [], first: new Map(), skipped: 0, occ: createOccupancy() };
}

/** Adds one piece. With `commit: false` the scene is left alone and only the new parts are returned. */
export function addPiece(scene, piece, { commit = true } = {}) {
  const part = { dominoes: [], boxes: [], balls: [], skipped: 0 };
  EXPANDERS[piece.type](piece, scene, part, Math.max(0, LIMITS.dominoes - scene.dominoes.length));
  if (commit) {
    if (part.dominoes.length) scene.first.set(piece.id, scene.dominoes.length + (part.start ?? 0));
    for (const d of part.dominoes) { scene.dominoes.push(d); scene.occ.add(d); }
    scene.boxes.push(...part.boxes);
    scene.balls.push(...part.balls);
    scene.skipped += part.skipped;
  }
  return part;
}

/** @returns the whole layout, expanded */
export function expandLayout(pieces) {
  const scene = emptyScene();
  for (const piece of pieces) addPiece(scene, piece);
  return scene;
}

function expandPath(piece, scene, part, room) {
  const { size, spacing, grow, bridge, climb = 0, color } = piece;
  const spots = spotsAlong(piece.pts, { size, spacing, grow, limit: room });
  for (const d of spots) d.y = 0;
  if (climb) {
    const last = Math.max(1, spots.length - 8);
    spots.forEach((d, i) => { d.y = Math.max(0, climb * (1 - i / last)); });
  } else if (bridge) {
    liftOverCrossings(spots, scene.occ);
  }
  const own = createOccupancy();
  const kept = [];
  spots.forEach((d, i) => {
    Object.assign(d, { flat: false, c1: colorAt(color, i, spots.length), piece: piece.id });
    d.c2 = d.c1;
    if (scene.occ.hit(d) || own.hit(d)) { part.skipped++; return; }
    own.add(d);
    kept.push(d);
  });
  part.dominoes = kept;
  part.boxes = supportsFor(kept, spacing, (d) => {
    let under = false;
    const look = (o) => { if (o !== d && o.y < d.y - 0.5 && Math.hypot(o.x - d.x, o.z - d.z) < 0.62 * d.s + 0.3 * o.s) under = true; };
    scene.occ.near(d.x, d.z, d.s, look);
    own.near(d.x, d.z, d.s, look);
    return under;
  });
}

/** Lanes run along the travel direction, so the picture is read from the side, left to right. */
function expandField(piece, scene, part, room) {
  const { cols, rows, cells, colors, dark } = piece;
  const blank = dark ? FIELD.dark : FIELD.blank;
  const put = (lane, along, c2) => {
    if (part.dominoes.length >= room) return;
    const [dx, dz] = rotate(lane, along, piece.rot);
    const d = { x: piece.x + dx, y: 0, z: piece.z + dz, yaw: piece.rot, s: 1, flat: false, c1: blank, c2, piece: piece.id };
    if (scene.occ.hit(d)) { part.skipped++; return; }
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
      const v = cellAt(cells, r * cols + c);
      put(((rows - 1) / 2 - r) * FIELD.lane, -half + c * FIELD.step, v > 0 ? colors[v - 1] : blank);
    }
  }
}

/** A thin tower: each storey is two standing dominoes with one laid across the top. */
function expandTower(piece, scene, part, room) {
  const storey = DOMINO.h + DOMINO.t;
  for (let l = 0; l < piece.levels && part.dominoes.length + 3 <= room; l++) {
    const y = l * storey;
    const add = (lx, dy, flat, k) => {
      const [dx, dz] = rotate(lx, 0, piece.rot);
      const c = colorAt(piece.color, piece.color.scheme === 'stripe' ? l * 5 : l * 3 + k, piece.levels * 3);
      part.dominoes.push({ x: piece.x + dx, y: y + dy, z: piece.z + dz, yaw: piece.rot + (flat ? Math.PI / 2 : 0), s: 1, flat, light: true, c1: c, c2: c, piece: piece.id });
    };
    add(-0.26, 0, false, 0);
    add(0.26, 0, false, 1);
    add(0, DOMINO.h, true, 2);
  }
  if (part.dominoes.slice(0, 2).some((d) => scene.occ.hit(d))) { part.skipped += part.dominoes.length; part.dominoes = []; }
}

function expandBall(piece, scene, part) {
  part.balls.push({ x: piece.x, y: piece.r, z: piece.z, r: piece.r, color: paletteHex(piece.color.a), piece: piece.id });
}

/** Rough middle of a piece on the table, for the camera and the rotate/scale handles. */
export function pieceCentre(piece) {
  if (piece.type !== 'path') return [piece.x, piece.z];
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const [x, z] of piece.pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  return [(x0 + x1) / 2, (z0 + z1) / 2];
}

export { BRIDGE };
