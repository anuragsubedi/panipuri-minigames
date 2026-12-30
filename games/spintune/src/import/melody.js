/** Finds the tune among many notes. Pure. */
import { LINE } from '../config.js';

const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];

/** The part most likely to carry the tune: named like one, high, one note at a time, and playing for much of the piece. */
export function likelyPart(parts, seconds) {
  const score = ({ name, notes }) => {
    const starts = new Set(notes.map((n) => n.at.toFixed(2))).size, single = starts / notes.length, middle = median(notes.map((n) => n.midi));
    const busy = Math.min(1, notes.reduce((s, n) => s + n.length, 0) / seconds);
    return (/melod|vocal|voice|lead|sing|sopran/i.test(name) ? 1.5 : 0) + (/bass|drum|pad|chord/i.test(name) ? -1 : 0) + single + busy * 0.8 + Math.min(1, notes.length / 24) * 0.8 - Math.abs(middle - 72) / 20;
  };
  return parts.reduce((best, part, i) => (score(part) > score(parts[best]) ? i : best), 0);
}

/**
 * One note at a time. Every small moment is given to one of the notes sounding then, or to silence. Loud and high
 * notes are preferred, and moving costs a little, more for a leap, so the line doesn't hop between voices.
 * @param {{midi: number, at: number, length: number, loud: number}[]} notes
 * @returns {{midi: number, at: number, length: number}[]}
 */
export function oneLine(notes, cost = LINE) {
  if (!notes.length) return [];
  const { grid } = cost, begin = Math.min(...notes.map((n) => n.at)), top = Math.max(...notes.map((n) => n.midi)), loudest = Math.max(...notes.map((n) => n.loud)) || 1;
  const cells = Math.ceil((Math.max(...notes.map((n) => n.at + n.length)) - begin) / grid) + 1, sounding = Array.from({ length: cells }, () => []);
  for (const n of notes) for (let c = Math.round((n.at - begin) / grid); c < Math.max(Math.round((n.at - begin) / grid) + 1, Math.round((n.at + n.length - begin) / grid)); c++) sounding[c]?.push(n);
  const gain = (n) => (n.loud / loudest) * (1 - cost.high * Math.min(1, (top - n.midi) / 24));
  // Each state remembers the last note played, so a leap across a rest is still a leap.
  let states = [{ note: null, last: null, score: 0, path: null }];
  sounding.forEach((active, cell) => {
    const next = [];
    for (const note of [...active, null]) {
      const options = new Map();
      for (const s of states) {
        const last = note ?? s.last;
        const move = note === s.note ? 0 : note === null ? 0.1 : cost.change + (s.last ? cost.leap * Math.max(0, Math.abs(note.midi - s.last.midi) - 2) : 0);
        // Joining a note after it has begun is worse than starting with it.
        const late = note && note !== s.note ? Math.min(1.5, (cell * grid + begin - note.at) * 6) : 0;
        const score = s.score + (note ? gain(note) : active.length ? 0 : cost.rest) - move - late;
        if (!options.has(last) || options.get(last).score < score) options.set(last, { note, last, score, path: note === s.note ? s.path : { note, cell, back: s.path } });
      }
      next.push(...options.values());
    }
    states = next.sort((a, b) => b.score - a.score).slice(0, 24);
  });
  const line = [];
  for (let p = states[0].path, end = cells - 1; p; end = p.cell, p = p.back) if (p.note) {
    const at = Math.max(p.note.at, begin + (p.cell - 0.5) * grid), stop = Math.min(p.note.at + p.note.length, begin + end * grid);
    if (stop - at >= Math.min(cost.shortest, p.note.length * 0.9)) line.unshift({ midi: p.note.midi, at, length: stop - at });
  }
  return line;
}
