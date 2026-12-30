/** The guessing game. Pure: every change returns a new state. */
import { CHOICES, ROUNDS, STAGES, WRONG_COST } from '../config.js';

export function shuffled(list, rng) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

const alike = (a, b) => a.id === b.id || a.title.trim().toLowerCase() === b.title.trim().toLowerCase() || a.like?.includes(b.id) || b.like?.includes(a.id);

/** Four answers. Wrong ones come from the same pack while it has enough, and never sound like the right one. */
export function choicesFor(tune, tunes, rng) {
  const usable = shuffled(tunes.filter((t) => !alike(t, tune)), rng);
  const wrong = [];
  for (const t of [...usable.filter((t) => t.pack === tune.pack), ...usable.filter((t) => t.pack !== tune.pack)]) {
    if (wrong.length < CHOICES - 1 && !wrong.some((w) => w.title.trim().toLowerCase() === t.title.trim().toLowerCase())) wrong.push(t);
  }
  return shuffled([tune, ...wrong], rng).map((t) => t.id);
}

/**
 * @param {object[]} tunes every tune there is @param {string} pack a pack id, or "all"
 * @param {() => number} rng @param {Set<string>} [heard] tunes to leave for later while there are others
 */
export function newGame(tunes, pack, rng, heard = new Set()) {
  const pool = shuffled(tunes.filter((t) => pack === 'all' || t.pack === pack), rng);
  const picked = [...pool.filter((t) => !heard.has(t.id)), ...pool.filter((t) => heard.has(t.id))].slice(0, ROUNDS);
  return { at: 0, rounds: picked.map((t) => ({ tune: t.id, choices: choicesFor(t, tunes, rng), stage: 0, wrong: [], points: null })) };
}

export const roundOf = (game) => game.rounds[game.at];
export const isOver = (round) => round.points !== null;
/** What a right answer would earn now. */
export const worthNow = (round) => Math.max(0, STAGES[round.stage].worth - WRONG_COST * round.wrong.length);
export const circlesOf = (round) => STAGES[round.stage].circles;
export const total = (game) => game.rounds.reduce((sum, r) => sum + (r.points ?? 0), 0);

const change = (game, round) => ({ ...game, rounds: game.rounds.map((r, i) => (i === game.at ? round : r)) });
const further = (round) => ({ ...round, stage: Math.min(STAGES.length - 1, round.stage + 1) });

export function addCircles(game) { const round = roundOf(game); return isOver(round) ? game : change(game, further(round)); }
/** A wrong answer costs points and adds circles. With one answer left there is nothing to guess, so the round ends. */
export function guess(game, id) {
  const round = roundOf(game);
  if (isOver(round) || round.wrong.includes(id) || !round.choices.includes(id)) return game;
  if (id === round.tune) return change(game, { ...round, points: worthNow(round) });
  const next = further({ ...round, wrong: [...round.wrong, id] });
  return change(game, next.wrong.length >= round.choices.length - 1 ? { ...next, points: 0 } : next);
}
export function giveUp(game) { const round = roundOf(game); return isOver(round) ? game : change(game, { ...round, points: 0 }); }
/** @returns {object | null} null after the last round */
export const nextRound = (game) => (game.at + 1 < game.rounds.length ? { ...game, at: game.at + 1 } : null);
