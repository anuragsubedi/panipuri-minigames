/** What to write along the edges of the picture. Pure. */
const SHARPS = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const FLATS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];

/** @returns {string} e.g. "C♯5" for 73 */
export const noteName = (midi, flats = false) => `${(flats ? FLATS : SHARPS)[((Math.round(midi) % 12) + 12) % 12]}${Math.floor(Math.round(midi) / 12) - 1}`;

/**
 * Pitches to name: the ones the tune spends most time on, left out where names would touch.
 * @param {number} gap the least distance between two names, in semitones @returns {number[]} from low to high
 */
export function pitchTicks(notes, gap) {
  const time = new Map(); for (const n of notes) time.set(n.midi, (time.get(n.midi) ?? 0) + n.length);
  const picked = []; for (const [midi] of [...time].sort((a, b) => b[1] - a[1] || a[0] - b[0])) if (picked.every((p) => Math.abs(p - midi) >= gap)) picked.push(midi);
  return picked.sort((a, b) => a - b);
}

/** @returns {number} seconds between two marks that are at least `gap` pixels apart */
export const timeStep = (perSecond, gap) => [0.1, 0.25, 0.5, 1, 2, 5, 10, 20].find((s) => s * perSecond >= gap) ?? 50;
