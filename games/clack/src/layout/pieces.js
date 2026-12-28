/** Making, moving and checking pieces. Every function returns new objects. Pure. */
import { BALL, FINISHES, LIMITS, PALETTE, PATH, STACK, TOWER, TREE } from '../config.js';
import { clampX, clampZ } from '../room.js';
import { SCHEMES } from './color.js';
import { cleanText, textCells } from './font.js';
import { pieceCentre } from './expand.js';
import { clamp, rotate, round2 } from './math.js';
import { MURALS, PICTURES } from './pictures.js';
import { SHAPES } from './shapes.js';
import { simplify } from './path.js';
import { STACKS } from './stacks.js';

export const DEFAULT_STYLE = { size: PATH.size.default, spacing: PATH.spacing.default, grow: false, bridge: true, finish: 'plastic', color: { scheme: 'rainbow', a: 0, b: 1 } };

let counter = 0;
const newId = () => `p${++counter}`;

export const makePath = (pts, style) => ({ id: newId(), type: 'path', pts: simplify(pts), climb: 0, ...style, color: { ...style.color } });

export function makeShape(kind, x, z, style) {
  const shape = SHAPES[kind];
  const pts = shape.points(shape.size).map(([px, pz]) => [x + px, z + pz]);
  return { ...makePath(pts, style), ...(shape.options ?? {}), pts: simplify(pts, 0.03) };
}

export function makeWords(text, x, z, color, dark = false) {
  const { cols, rows, cells } = textCells(cleanText(text, LIMITS.textLength) || 'HI');
  return { id: newId(), type: 'field', x, z, rot: 0, cols, rows, cells, colors: [PALETTE[color].hex], dark, lead: true };
}

export const makePicture = (kind, x, z) => {
  const { cols, rows, cells, colors } = PICTURES[kind] ?? MURALS[kind];
  return { id: newId(), type: 'field', x, z, rot: 0, cols, rows, cells, colors: [...colors], dark: false, lead: true };
};

export const makePhoto = (photo, x, z) => ({ id: newId(), type: 'field', x, z, rot: 0, dark: false, lead: true, ...photo });
export const makeTower = (x, z, color) => ({ id: newId(), type: 'tower', x, z, rot: 0, levels: TOWER.default, color: { ...color } });
export const makeStack = (kind, x, z, style, levels = STACKS[kind].levels) => ({ id: newId(), type: 'stack', kind, x, z, rot: 0, levels, finish: style.finish, color: { ...style.color } });
export const makeTree = (x, z, style, levels = 4, spread = 1.5) => ({ id: newId(), type: 'tree', x, z, rot: 0, levels, spread, finish: style.finish, color: { ...style.color } });
export const makeBall = (x, z, color) => ({ id: newId(), type: 'ball', x, z, r: BALL.default, color: { ...color } });

const inX = (v) => round2(clampX(v)), inZ = (v) => round2(clampZ(v));

export function movePiece(p, dx, dz) {
  if (p.type === 'path') return { ...p, pts: p.pts.map(([x, z]) => [inX(x + dx), inZ(z + dz)]) };
  return { ...p, x: inX(p.x + dx), z: inZ(p.z + dz) };
}

/** Turns a piece about its own middle. */
export function turnPiece(p, angle) {
  if (p.type === 'ball') return p;
  if (p.type !== 'path') return { ...p, rot: round4(wrap(p.rot + angle)) };
  const [cx, cz] = pieceCentre(p);
  return { ...p, pts: p.pts.map(([x, z]) => { const [a, b] = rotate(x - cx, z - cz, angle); return [inX(cx + a), inZ(cz + b)]; }) };
}
const round4 = (v) => Math.round(v * 1e4) / 1e4;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** Grows or shrinks the outline of a line. Domino size stays as it is. */
export function stretchPiece(p, factor) {
  if (p.type !== 'path') return p;
  const [cx, cz] = pieceCentre(p);
  return { ...p, pts: p.pts.map(([x, z]) => [inX(cx + (x - cx) * factor), inZ(cz + (z - cz) * factor)]) };
}

/** The same line `times` over, turned evenly around a point. All of them start together. */
export function repeatAround(p, times, cx, cz) {
  return Array.from({ length: times }, (_, k) => {
    const a = (k / times) * Math.PI * 2;
    return { ...p, id: newId(), pts: p.pts.map(([x, z]) => { const [u, v] = rotate(x - cx, z - cz, a); return [inX(cx + u), inZ(cz + v)]; }), ...(times > 1 ? { starts: true } : {}) };
  });
}

export const copyPiece = ({ starts, ...p }) => movePiece({ ...structuredClone(p), id: newId() }, 1.6, 1.6);

/** Pieces that Topple sets off: the marked ones, or the first piece that can fall. */
export function starters(pieces) {
  const marked = pieces.filter((p) => p.starts && p.type !== 'ball');
  return marked.length ? marked : pieces.filter((p) => p.type !== 'ball').slice(0, 1);
}

const num = (v, lo, hi, fallback) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : fallback);
const hex = (v) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : '#888888');

function cleanColor(c) {
  const index = (v, d) => Math.round(num(v, 0, PALETTE.length - 1, d));
  return { scheme: SCHEMES.includes(c?.scheme) ? c.scheme : 'solid', a: index(c?.a, 0), b: index(c?.b, 1) };
}

/** Rebuilds a piece from untrusted data (a link or storage). @returns {object | null} */
export function cleanPiece(p) {
  const piece = rebuild(p);
  if (piece && FINISHES.some((f) => f.id === p.finish)) piece.finish = p.finish;
  return piece && p.starts === true ? { ...piece, starts: true } : piece;
}

function rebuild(p) {
  if (!p || typeof p !== 'object') return null;
  const at = { x: inX(num(p.x, -99, 99, 0)), z: inZ(num(p.z, -99, 99, 0)), rot: num(p.rot, -7, 7, 0) };
  switch (p.type) {
    case 'path': {
      if (!Array.isArray(p.pts)) return null;
      const pts = p.pts.slice(0, 2000).filter((q) => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite)).map(([x, z]) => [inX(x), inZ(z)]);
      if (pts.length < PATH.minPoints) return null;
      return {
        id: newId(), type: 'path', pts, climb: num(p.climb, 0, 12, 0),
        size: num(p.size, PATH.size.min, PATH.size.max, 1), spacing: num(p.spacing, PATH.spacing.min, PATH.spacing.max, PATH.spacing.default),
        grow: p.grow === true, bridge: p.bridge !== false, color: cleanColor(p.color),
      };
    }
    case 'field': {
      const cols = Math.round(num(p.cols, 1, 200, 0)), rows = Math.round(num(p.rows, 1, 80, 0));
      if (!cols || !rows || typeof p.cells !== 'string' || p.cells.length !== cols * rows || !/^[0-9a-z]*$/.test(p.cells)) return null;
      const colors = (Array.isArray(p.colors) ? p.colors : []).slice(0, 35).map(hex);
      if (!colors.length) return null;
      const top = '0123456789abcdefghijklmnopqrstuvwxyz'[colors.length];
      return { id: newId(), type: 'field', ...at, cols, rows, cells: [...p.cells].map((c) => (c > top ? top : c)).join(''), colors, dark: p.dark === true, lead: p.lead !== false, ...(p.flip === true ? { flip: true } : {}) };
    }
    case 'tower': return { id: newId(), type: 'tower', ...at, levels: Math.round(num(p.levels, TOWER.min, TOWER.max, TOWER.default)), color: cleanColor(p.color) };
    case 'stack': return Object.hasOwn(STACKS, p.kind) ? { id: newId(), type: 'stack', kind: p.kind, ...at, levels: Math.round(num(p.levels, STACK.min, STACK.max, 5)), color: cleanColor(p.color) } : null;
    case 'tree': return { id: newId(), type: 'tree', ...at, levels: Math.round(num(p.levels, TREE.min, TREE.max, 4)), spread: num(p.spread, 1.2, 9, 1.5), color: cleanColor(p.color) };
    case 'ball': return { id: newId(), type: 'ball', x: at.x, z: at.z, r: num(p.r, BALL.min, BALL.max, BALL.default), color: cleanColor(p.color) };
    default: return null;
  }
}
