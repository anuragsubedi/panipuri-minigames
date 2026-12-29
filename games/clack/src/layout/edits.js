/**
 * Editing by hand: one domino at a time, rubbing out, joining ends, bending lines and closing gaps.
 * Everything takes pieces and their expansion (`built`) and returns new pieces. Pure.
 */
import { BRIDGE, BUILD, DOMINO, PATH } from '../config.js';
import { clampX, clampZ, groundAt } from '../room.js';
import { clamp, headingOf, round2 } from './math.js';
import { addPiece } from './expand.js';
import { roundCorners, simplify, smooth } from './path.js';
import { makeOne, makePath } from './pieces.js';

const turnOf = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const heightOf = (d) => Math.max(0, d.y - (d.floor ?? d.y));

/** Dominoes that stand close enough to `d` to be its neighbours in a line. */
function neighbours(built, d) {
  const out = [];
  built.occ.near(d.x, d.z, 1.1 * d.s, (o) => {
    if (o !== d && !o.flat && Math.abs(o.y - d.y) < 0.6 * d.s && Math.hypot(o.x - d.x, o.z - d.z) < 0.85 * Math.max(d.s, o.s)) out.push(o);
  });
  return out;
}

/** Follows a line from one of its dominoes to the end it faces. */
function chainEnd(built, from) {
  const seen = new Set([from]), near = neighbours(built, from);
  if (near.length < 2) return from;
  let way = from.yaw, at = from;
  for (;;) {
    const next = neighbours(built, at).filter((o) => !seen.has(o) && Math.abs(turnOf(headingOf(o.x - at.x, o.z - at.z), way)) < 1.2)[0];
    if (!next) return at;
    way = headingOf(next.x - at.x, next.z - at.z);
    seen.add(next);
    at = next;
  }
}

/**
 * Stands one more domino up. Next to another it joins the chain: right distance, turned to be hit
 * squarely, and no further up or down than a stair. Elsewhere it stands where it was asked to.
 * @param {{x, z, from?: object}} spot  from: the domino it should follow, if the finger was near one
 * @param {{height: number, heading: number}} o
 * @returns {{pieces: object[], id: string} | null} null when something is in the way
 */
export function placeOne(pieces, built, { x, z, from }, style, { height = 0, heading = 0 } = {}) {
  const count = pieces.reduce((n, p) => n + (p.type === 'one'), 0);
  if (!from) return put(pieces, built, makeOne(x, z, heading, height, style, count));
  if (Math.hypot(x - from.x, z - from.z) < 0.22 * from.s) { from = chainEnd(built, from); x = from.x; z = from.z; }
  const near = neighbours(built, from), dx = x - from.x, dz = z - from.z, away = Math.hypot(dx, dz);
  const behind = near.length === 1 ? near[0] : null;
  const ahead = behind ? headingOf(from.x - behind.x, from.z - behind.z) : from.yaw;
  let way = away < 0.22 * from.s ? ahead : headingOf(dx, dz), list = pieces;
  const single = pieces.find((p) => p.id === from.piece && p.type === 'one');
  if (single && near.length < 2) {
    // A loose domino turns to face the bend, so the chain can carry on in any direction but back.
    if (behind) way = ahead + clamp(turnOf(way, ahead), -1, 1);
    const rot = behind ? ahead + turnOf(way, ahead) / 2 : way;
    list = pieces.map((p) => (p === single ? { ...p, rot: round2(rot) } : p));
  } else if (!from.flat) {
    // Part of a line can't turn, so follow the way it faces, on whichever side was tapped.
    const face = Math.abs(turnOf(way, from.yaw)) <= Math.PI / 2 ? from.yaw : from.yaw + Math.PI;
    way = face + clamp(turnOf(way, face), -0.6, 0.6);
  }
  // Into a gap: aim for the domino on the far side, or a slightly crooked tap would miss it.
  const over = built.dominoes.find((d) => { const far = Math.hypot(d.x - from.x, d.z - from.z) / from.s; return d !== from && far > 1.05 && far < 2.3 && Math.abs(d.y - from.y) < 0.3 && Math.abs(turnOf(headingOf(d.x - from.x, d.z - from.z), way)) < 0.75 && !near.some((o) => Math.abs(turnOf(headingOf(o.x - from.x, o.z - from.z), way)) < 1); });
  if (over) way = headingOf(over.x - from.x, over.z - from.z);
  const reach = (style.spacing * (from.s + style.size)) / 2, nx = from.x + Math.sin(way) * reach, nz = from.z + Math.cos(way) * reach;
  const floor = groundAt(nx, nz), y = clamp(floor + height, from.y - BRIDGE.down * style.size, from.y + BRIDGE.up * style.size);
  return put(list, built, makeOne(nx, nz, way, Math.max(0, y - floor), style, single ? single.tint[0] + 1 : count), from);
}

function put(pieces, built, one, from) {
  const floor = groundAt(one.x, one.z), d = { x: one.x, z: one.z, y: floor + one.up, yaw: one.rot, s: one.size };
  if (built.occ.hit(d) && built.occ.hit(d) !== from) return null;
  return { pieces: [...pieces, one], id: one.id };
}

/** Which dominoes would be left hanging in a stack if those in `lost` went. Adds them to `lost`. */
function dropUnsupported(mine, lost) {
  const base = Math.min(...mine.map((d) => d.y)), top = (d) => d.y + (d.flat ? DOMINO.t : DOMINO.h) * d.s;
  for (let more = true; more;) {
    more = false;
    for (const d of mine) {
      if (lost.has(d) || d.y < base + 0.05) continue;
      if (mine.some((o) => lost.has(o) && Math.abs(top(o) - d.y) < 0.06 && Math.hypot(o.x - d.x, o.z - d.z) < 0.62)) { lost.add(d); more = true; }
    }
  }
}

function addRanges(ranges = [], ks) {
  const all = [...ks].map((k) => [k, k]);
  for (let i = 0; i < ranges.length; i += 2) all.push([ranges[i], ranges[i + 1]]);
  all.sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [a, b] of all) { if (out.length && a <= out[out.length - 1] + 1) out[out.length - 1] = Math.max(out[out.length - 1], b); else out.push(a, b); }
  return out;
}

/** The dominoes from `list` as a line that stands exactly where they stand now. */
function lineFrom(p, list, total) {
  const { climb, exact, starts, startAt, tint, join = 0, ...rest } = p;
  const offset = tint?.[0] ?? 0, of = tint?.[1] ?? total;
  const asked = (d) => (climb ? heightOf(d) : d.h ?? 0);
  if (list.length === 1) {
    const [d] = list;
    return { ...makeOne(d.x, d.z, d.yaw, asked(d), { size: d.s, finish: p.finish ?? 'plastic', color: p.color }), tint: [offset + d.k, of] };
  }
  const fresh = makePath([[0, 0], [1, 1]], { size: 1, spacing: 0.5, grow: false, bridge: true, finish: 'plastic', color: p.color });
  const kept = (join & 1 && list[0].k === 0 ? 1 : 0) | (join & 2 && list[list.length - 1].k === total - 1 ? 2 : 0);
  return { ...rest, ...(kept ? { join: kept } : {}), id: fresh.id, climb: 0, exact: true, size: list[0].s, tint: [offset + list[0].k, of], pts: simplify(list.map((d) => [d.x, d.z, asked(d)]), 0.012) };
}

/**
 * Rubs dominoes out. Lines come apart into separate lines; stacks lose whatever stood on top as well.
 * @param {Set<number>} gone  indexes into built.dominoes
 */
export function erase(pieces, built, gone) {
  const out = [];
  for (const p of pieces) {
    const first = built.first.get(p.id);
    if (first === undefined) { out.push(p); continue; }
    const mine = [];
    for (let i = first; built.dominoes[i]?.piece === p.id; i++) mine.push(built.dominoes[i]);
    const lost = new Set(mine.filter((_, j) => gone.has(first + j)));
    if (!lost.size) { out.push(p); continue; }
    if (p.type === 'one') continue;
    if (p.type !== 'path') {
      if (p.type === 'stack' || p.type === 'tower') dropUnsupported(mine, lost);
      if (lost.size < mine.length) out.push(trimStart({ ...p, gone: addRanges(p.gone, [...lost].map((d) => d.k)) }, mine, lost));
      continue;
    }
    const total = mine[mine.length - 1].k + 1, runs = [];
    let run = null;
    for (const d of mine) {
      if (lost.has(d)) { run = null; continue; }
      if (!run || d.k !== run[run.length - 1].k + 1) runs.push(run = []);
      run.push(d);
    }
    const pushed = p.starts ? mine[p.startAt ?? 0] : null;
    for (const r of runs) {
      const q = lineFrom(p, r, total), at = r.indexOf(pushed);
      out.push(at >= 0 ? { ...q, starts: true, ...(at ? { startAt: at } : {}) } : q);
    }
  }
  return out;
}

/** Keeps the push on the same domino after some before it were erased, or drops it if it went. */
function trimStart(p, mine, lost) {
  if (!p.starts) return p;
  const at = mine[p.startAt ?? 0], { starts, startAt, ...rest } = p;
  if (!at || lost.has(at)) return rest;
  return { ...rest, starts: true, startAt: mine.filter((d) => !lost.has(d)).indexOf(at) };
}

/**
 * Every loose end that a line can join: both ends of lines, and single dominoes.
 * @returns {{x, z, h, s, piece, out: number | null, yaw}[]} out: the way leading off it, null if either will do
 */
export function looseEnds(pieces, built) {
  const ends = [];
  for (const p of pieces) {
    if (p.type !== 'path' && p.type !== 'one') continue;
    const first = built.first.get(p.id);
    if (first === undefined) continue;
    let last = first;
    while (built.dominoes[last + 1]?.piece === p.id) last++;
    for (const [i, side] of last === first ? [[first, 0]] : [[first, -1], [last, 1]]) {
      const d = built.dominoes[i], near = neighbours(built, d);
      if (near.length > 1) continue; // Already joined on both sides
      const from = near[0];
      ends.push({ x: d.x, z: d.z, y: d.y, h: heightOf(d), s: d.s, piece: p.id, yaw: d.yaw, out: from ? headingOf(d.x - from.x, d.z - from.z) : side ? d.yaw + (side < 0 ? Math.PI : 0) : null });
    }
  }
  return ends;
}

export function nearestEnd(ends, x, z, reach = BUILD.join) {
  let best = null, near = reach;
  for (const e of ends) {
    const far = Math.hypot(e.x - x, e.z - z) / Math.max(1, e.s * 0.8);
    if (far < near) { near = far; best = e; }
  }
  return best;
}

/** Leads the start of a line squarely off a loose end. Leaves it alone if it heads back the other way. */
function leadFrom(pts, end, style) {
  const rest = pts.filter(([x, z]) => Math.hypot(x - end.x, z - end.z) > 1.3 * end.s);
  if (!rest.length) return pts;
  const on = rest[Math.min(rest.length - 1, 5)], way = headingOf(on[0] - end.x, on[1] - end.z);
  const out = end.out ?? (Math.abs(turnOf(way, end.yaw)) <= Math.PI / 2 ? end.yaw : end.yaw + Math.PI);
  if (Math.abs(turnOf(way, out)) > 1.9) return pts;
  const reach = (style.spacing * (end.s + style.size)) / 2, at = (d) => { const x = end.x + Math.sin(out) * d, z = end.z + Math.cos(out) * d; return [x, z, Math.max(0, end.y - groundAt(x, z))]; };
  const firstOn = pts.indexOf(rest[0]);
  return [at(reach), at(reach + 0.55), ...pts.slice(firstOn)];
}

/**
 * Joins a drawn or bent line to loose ends. `from` and `to` name them; left out, they are looked for
 * under the line's own ends.
 @returns {{pts, join: number, met: object[]}} met: the ends it joins; join as in settleHeights */
export function joinLine(pts, ends, style, { from, to } = {}) {
  const z = pts[pts.length - 1], a = from !== undefined ? from : nearestEnd(ends, pts[0][0], pts[0][1]);
  const b = to !== undefined ? to : nearestEnd(ends.filter((e) => e !== a), z[0], z[1]);
  let line = pts;
  let join = 0;
  const met = [];
  if (a) { const next = leadFrom(line, a, style); if (next !== line) { join |= 1; met.push(a); line = next; } }
  if (b) { const back = [...line].reverse(), next = leadFrom(back, b, style); if (next !== back) { join |= 2; met.push(b); line = next.reverse(); } }
  return { pts: line, join, met };
}

/** Sets the height of a new stroke, leaving joined ends at the height of what they join. */
export const raise = (pts, height, join = 0) => (height || join ? pts.map((q) => [q[0], q[1], q[2] ?? height]) : pts);

/**
 * A line that ends in the air, say because it left a table and stopped too soon, gets a loop of
 * stairs down to the floor. The same at its start, if it would begin in the air.
 * @returns {{piece: object, high: boolean}} high: an end still hangs, because there was no room for the loop
 */
export function reachFloor(piece, built) {
  let high = false;
  for (const side of [2, 1]) {
    if ((piece.join ?? 0) & side || piece.grow) continue;
    const over = overhang(piece, built, side);
    if (!over || over.by < 0.4) continue;
    high = true;
    const step = piece.spacing * piece.size, slope = (side === 2 ? BRIDGE.down : BRIDGE.up) * piece.size * Math.min(1, piece.spacing / 0.5) ** 1.6;
    const length = (over.by / slope + 5) * step, line = side === 2 ? piece.pts : [...piece.pts].reverse();
    search: for (const radius of [...BUILD.coil, Infinity]) for (const lead of radius === Infinity ? [0] : [0, 1.5, 4, 8]) for (const turn of [1, -1]) {
      if (side === 1 && radius < 4) continue; // Climbing needs a gentler bend than coming down
      const loop = coil(over.at, over.way, radius * piece.size, turn, length, lead);
      if (loop.some(([x, z]) => clampX(x) !== x || clampZ(z) !== z || groundAt(x, z, 0.6) !== over.at.floor)) continue;
      const pts = [...line, ...loop.map(([x, z]) => (over.want ? [x, z, over.want] : [x, z]))], next = { ...piece, pts: simplify(side === 2 ? pts : pts.reverse(), 0.03) };
      const left = overhang(next, built, side);
      if (left && left.by < 0.4 && !left.skipped) { piece = next; high = false; break search; }
    }
  }
  return { piece, high };
}
function overhang(piece, built, side) {
  const { dominoes: list, skipped } = addPiece(built, piece, { commit: false });
  if (list.length < 3) return null;
  const at = side === 2 ? list[list.length - 1] : list[0], from = side === 2 ? list[list.length - 2] : list[1];
  const want = (side === 2 ? piece.pts[piece.pts.length - 1] : piece.pts[0])[2] ?? 0;
  return { at, want, by: at.y - at.floor - want, way: headingOf(at.x - from.x, at.z - from.z), skipped };
}
/** Points that leave `at` heading `way`, straight for `lead` and then round a circle; an endless radius never turns. */
function coil(at, way, radius, turn, length, lead) {
  const n = Math.ceil(length / 0.6);
  return Array.from({ length: n }, (_, i) => {
    const far = ((i + 1) / n) * length;
    if (far <= lead || radius === Infinity) return [at.x + Math.sin(way) * far, at.z + Math.cos(way) * far];
    const a = (far - lead) / radius, on = lead + Math.sin(a) * radius, off = turn * (1 - Math.cos(a)) * radius;
    return [at.x + Math.sin(way) * on + Math.cos(way) * off, at.z + Math.cos(way) * on - Math.sin(way) * off];
  });
}

// ————— Bending

/** Points along a line close enough together to bend it anywhere, with the fraction of the length at each. */
function dense(p, mine) {
  // Ramps that come down by themselves are taken as they stand.
  const base = p.climb ? mine.map((d) => [d.x, d.z, heightOf(d)]) : p.exact ? p.pts : p.pts.length > 40 ? p.pts : smooth(p.pts, 0.5);
  let length = 0;
  for (let i = 1; i < base.length; i++) length += Math.hypot(base[i][0] - base[i - 1][0], base[i][1] - base[i - 1][1]);
  const line = roundCorners(base, 0, Math.max(0.25, length / 1200));
  return line.map((q, i) => [q, i / (line.length - 1)]);
}

/** Where to hold a picked line: its ends and evenly between. @returns {{f, x, y, z, s}[]} */
export function handlesOf(mine) {
  if (mine.length < 3) return [];
  const n = clamp(Math.round(mine.length / BUILD.handleEvery), 2, 8);
  return Array.from({ length: n + 1 }, (_, i) => { const d = mine[Math.round((i / n) * (mine.length - 1))]; return { f: i / n, x: d.x, y: d.y, z: d.z, s: d.s }; });
}

/**
 * Pulls a line at one place. What is near follows, fading out towards the next handles.
 * @param {number} f place along the line, 0–1
 * @param {number} span how far the pull reaches, as a fraction
 * @param {[number, number, number]} by  x, z and height
 */
export function bend(p, mine, f, span, [dx, dz, dh = 0]) {
  const pts = dense(p, mine).map(([[x, z, h], at]) => {
    const u = Math.abs(at - f) / span, w = u < 1 ? 0.5 + 0.5 * Math.cos(Math.PI * u) : 0;
    return [clampX(x + dx * w), clampZ(z + dz * w), clamp((h ?? 0) + dh * w, 0, Math.max(h ?? 0, BUILD.height.max))];
  });
  const { exact, ...rest } = p;
  return { ...rest, climb: 0, pts: simplify(pts, 0.03) };
}

/**
 * Puts a bent line back among the others. One that now joins something goes last: lines are laid in order,
 * and whatever comes later climbs over what is already there. The push stays where it was.
 */
export function putBack(pieces, next) {
  if (!next.join) return pieces.map((q) => (q.id === next.id ? next : q));
  const first = pieces[0]?.id === next.id && !pieces.some((q) => q.starts);
  return [...pieces.filter((q) => q.id !== next.id), first ? { ...next, starts: true } : next];
}

/** Raises or lowers a whole line or a single domino. */
export function lift(p, mine, dh) {
  const to = (h) => round2(clamp((h ?? 0) + dh, 0, Math.max(h ?? 0, BUILD.height.max)));
  if (p.type === 'one') return { ...p, up: to(p.up) };
  if (p.type !== 'path') return p;
  const pts = p.climb ? simplify(mine.map((d) => [d.x, d.z, heightOf(d)])) : p.pts;
  return { ...p, climb: 0, pts: pts.map(([x, z, h]) => { const up = to(h); return up ? [x, z, up] : [x, z]; }) };
}

/** Greatest height asked for in a piece, or null if its height can't be set. */
export const heightIn = (p) => (p?.type === 'one' ? p.up : p?.type === 'path' ? (p.climb ? p.climb : Math.max(0, ...p.pts.map((q) => q[2] ?? 0))) : null);

// ————— Gaps

/**
 * Bridges the hole between the last domino that fell and the one still standing.
 * @returns {object | null} the new line, or null if they are already in reach or too far apart
 */
export function fillGap(pieces, built, fell, stands) {
  const a = built.dominoes[fell], b = built.dominoes[stands];
  if (!a || !b) return null;
  const dx = b.x - a.x, dz = b.z - a.z, far = Math.hypot(dx, dz);
  if (far < 0.95 * Math.max(a.s, b.s) || far > BUILD.gap) return null;
  const way = headingOf(dx, dz), side = (d, to) => (Math.abs(turnOf(d.yaw, to)) <= Math.PI / 2 ? d.yaw : d.yaw + Math.PI);
  // Too steep for stairs: a line there would only end in the air.
  const steps = far / (PATH.spacing.default * Math.min(a.s, b.s)), rise = b.y - a.y;
  if (rise > BRIDGE.up * steps || -rise > BRIDGE.down * steps) return null;
  const ya = side(a, way), yb = side(b, way), pull = Math.min(1.2, far / 3);
  const style = pieces.find((p) => p.id === a.piece), size = Math.min(a.s, PATH.size.max);
  const at = (d, yaw, r) => [d.x + Math.sin(yaw) * r, d.z + Math.cos(yaw) * r, heightOf(d)];
  const pts = far < 2 ? [at(a, 0, 0), at(b, 0, 0)] : [at(a, 0, 0), at(a, ya, pull), at(b, yb, -pull), at(b, 0, 0)];
  return { ...makePath(pts, { size, spacing: PATH.spacing.default, grow: false, bridge: true, finish: style?.finish ?? 'plastic', color: style?.color ?? { scheme: 'solid', a: 0, b: 1 } }), join: 3 };
}
