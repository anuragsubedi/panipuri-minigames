/** Did the run do what the stage asks? Only what fell counts, never how it was fixed. Pure. */

/** Shares of a piece's dominoes: enough down to have fallen, and so few that it still stands. */
const DOWN = 0.9, STANDS = 0.12;

/** @returns {Map<string, number>} share of each piece that has toppled */
export function fallen(built, toppled) {
  const all = new Map(), down = new Map();
  built.dominoes.forEach((d, i) => { all.set(d.piece, (all.get(d.piece) ?? 0) + 1); if (toppled[i]) down.set(d.piece, (down.get(d.piece) ?? 0) + 1); });
  return new Map([...all].map(([id, n]) => [id, (down.get(id) ?? 0) / n]));
}

/**
 * @param {{goals: string[], keep?: string[]}} stage
 * @param {{dominoes: object[]}} built
 * @param {ArrayLike<number>} toppled  1 for every domino that fell
 * @returns {{won: boolean, down: number, lost: boolean}} down: goals that fell; lost: something that had to stand didn't
 */
export function judge({ goals, keep = [] }, built, toppled) {
  const share = fallen(built, toppled), down = goals.filter((id) => (share.get(id) ?? 0) >= DOWN).length;
  const lost = keep.some((id) => (share.get(id) ?? 1) > STANDS);
  return { won: down === goals.length && !lost, down, lost };
}

/** What a browser remembers of the tutorial, made safe. @returns {{v: 1, done: string[], skipped: boolean}} */
export function cleanProgress(raw, ids) {
  const done = Array.isArray(raw?.done) ? ids.filter((id) => raw.done.includes(id)) : [];
  return { v: 1, done, skipped: raw?.skipped === true };
}
/** Stages open in order: the first unsolved one, and all before it. */
export const nextStage = ({ done }, ids) => { const i = ids.findIndex((id) => !done.includes(id)); return i < 0 ? ids.length : i; };
