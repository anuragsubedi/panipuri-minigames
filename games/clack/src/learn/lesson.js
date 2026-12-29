/** One stage being played: what stands, what may be touched, and how it is going. Pure. */
import { startHistory } from '../layout/history.js';
import { fallen, judge } from './check.js';
import { STAGES } from './stages.js';

/** @param {number} k  which stage */
export function createLesson(k) {
  const stage = STAGES[k], made = stage.make();
  return { k, stage, made, history: startHistory({ pieces: made.pieces, shots: [], theme: '' }), misses: 0, result: null };
}

const LOOSE = ['path', 'one'];
/** Goals, trees and whatever must stand can't be changed, so no stage can be spoiled. */
export function mayTouch({ made, stage }, piece, tool) {
  if (!piece || !stage.tools.includes(tool) || !LOOSE.includes(piece.type)) return false;
  return tool !== 'select' || !made.free || made.free.includes(piece.id);
}

/** @returns {'won' | 'fell' | 'missed' | null} null while the run could still go either way */
export function verdict({ made }, built, toppled, settled) {
  const { won, lost } = judge(made, built, toppled);
  if (lost) return 'fell';
  // Something that has to stand may still go, so wait until everything is quiet.
  if (won && (settled || !made.keep)) return 'won';
  return settled ? 'missed' : null;
}

/** Where stars hang: over each goal and each thing to protect. @returns {{x, y, z, kind, id}[]} */
export function starsOf({ made }, built) {
  return [...made.goals.map((id) => [id, 'goal']), ...(made.keep ?? []).map((id) => [id, 'keep'])].map(([id, kind]) => {
    const mine = built.dominoes.filter((d) => d.piece === id), mean = (key) => mine.reduce((n, d) => n + d[key], 0) / (mine.length || 1);
    return { id, kind, x: mean('x'), z: mean('z'), y: Math.max(0, ...mine.map((d) => d.y + 1)) };
  });
}
/** Which goals are down, for lighting up their stars. */
export const starsLit = (lesson, built, toppled) => { const share = fallen(built, toppled); return new Set([...lesson.made.goals.filter((id) => share.get(id) >= 0.9), ...(lesson.made.keep ?? []).filter((id) => share.get(id) > 0.12)]); };

/** The fix a finger should show: the only one, or after a miss the one nearest to where the run broke. */
export function fixFor({ made, misses }, at) {
  if (made.fix) return made.fix;
  if (!misses || !made.fixes || !at) return null;
  return made.fixes.reduce((a, f) => (Math.hypot(f.from[0] - at.x, f.from[1] - at.z) < Math.hypot(a.from[0] - at.x, a.from[1] - at.z) ? f : a));
}
