/** Undo for whole pieces. Pure: a history is {past, now}. */
const DEPTH = 60;

export const startHistory = (now) => ({ past: [], now, key: null });

/** @param {string | null} key changes in a row with the same key (one slider drag) undo as one */
export function change(history, now, key = null) {
  if (now === history.now) return history;
  if (key && key === history.key) return { ...history, now };
  return { past: [...history.past, history.now].slice(-DEPTH), now, key };
}
/** Ends a run of same-key changes, when the finger lifts. */
export const seal = (history) => (history.key ? { ...history, key: null } : history);
export const undo = (history) => (history.past.length ? { past: history.past.slice(0, -1), now: history.past.at(-1), key: null } : history);
