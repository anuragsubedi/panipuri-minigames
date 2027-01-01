/** Cuts a loop out of a longer line of notes. Pure. */

/**
 * The stretch starts on a note and ends where another begins, so the loop comes round in time.
 * @param {{midi: number, at: number, length: number}[]} line one note at a time, in order
 * @returns {{notes: object[], seconds: number} | null} null if there aren't enough notes
 */
export function cutLoop(line, start, length, { shortest, minNotes }) {
  const first = line.find((n) => n.at >= start - 0.03); if (!first) return null;
  const goal = first.at + length, after = line.filter((n) => n.at > first.at + shortest * 0.75), last = line.at(-1);
  const ends = [...after.map((n) => n.at), last.at + last.length];
  const end = ends.reduce((best, e) => (Math.abs(e - goal) < Math.abs(best - goal) ? e : best), ends.at(-1)), seconds = Math.min(end - first.at, length * 1.25);
  const notes = line.filter((n) => n.at >= first.at && n.at < first.at + seconds - 0.01).map((n) => {
    const at = n.at - first.at; return { midi: n.midi, at, length: Math.min(n.length, seconds - at) };
  });
  return notes.length >= minNotes && seconds >= 1 ? { notes, seconds } : null;
}
