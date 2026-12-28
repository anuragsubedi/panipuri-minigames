/** Decides where the push lands. Only physics carries it on from there. Pure. */

/**
 * The dominoes Topple pushes: the ones marked by the builder, or the very first domino placed.
 * Pieces that don't touch are never started for the player, just like on a real floor.
 * @param {object[]} pieces  `starts` marks a piece, `startAt` says which of its dominoes
 * @param {{dominoes: object[], first: Map<string, number>}} scene the same pieces, expanded
 * @returns {number[]} indexes into scene.dominoes
 */
export function pushes(pieces, scene) {
  const able = pieces.filter((p) => scene.first.has(p.id)), marked = able.filter((p) => p.starts);
  return (marked.length ? marked : able.slice(0, 1)).map((p) => {
    const first = scene.first.get(p.id), at = first + (p.startAt ?? 0);
    return scene.dominoes[at]?.piece === p.id ? at : first;
  });
}

/** Moves the push to one domino. @returns {object[]} new pieces */
export function pushAt(pieces, scene, index) {
  const id = scene.dominoes[index]?.piece;
  return pieces.map(({ starts, startAt, ...p }) => (p.id === id ? { ...p, starts: true, startAt: index - scene.first.get(id) } : p));
}

/** Where a chain broke: the standing domino nearest to the last one that fell, or -1. */
export function stoppedAt(dominoes, toppled, last, reach = 10) {
  let best = -1, near = reach;
  if (last) dominoes.forEach((d, i) => {
    if (toppled[i]) return;
    const far = Math.hypot(d.x - last.x, d.y - last.y, d.z - last.z);
    if (far < near) { near = far; best = i; }
  });
  return best;
}

/** Somewhere to begin: a few small builds that always work, picked by `roll` (0–1 each). */
export function surprise(make, roll) {
  const { DEFAULT_STYLE, makePath, makeShape, makeStack, makeTree } = make;
  const style = (color, more = {}) => ({ ...DEFAULT_STYLE, ...more, color });
  const a = Math.floor(roll() * 8), b = (a + 2 + Math.floor(roll() * 4)) % 8, finish = ['plastic', 'plastic', 'wood', 'glass', 'metal'][Math.floor(roll() * 5)];
  const fade = { scheme: 'fade', a, b }, rainbow = { scheme: 'rainbow', a, b };
  const kind = Math.floor(roll() * 3), x = 4, z = 15;
  if (kind === 0) return [makeTree(x, z - 2, style(fade, { finish }), 4, 1.5)];
  if (kind === 1) return [makeShape('spiral', x, z, style(rainbow, { finish }))];
  const line = makePath([[x - 9, z + 8], [x - 10, z], [x - 4, z - 7], [x + 1, z - 3], [x + 1, z - 0.4]], style(rainbow));
  return [line, { ...makeStack('pyramid', x + 1, z + 7.8, style(fade, { finish }), 4) }];
}

