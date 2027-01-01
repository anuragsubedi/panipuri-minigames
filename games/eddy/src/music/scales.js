/** Moods (scales), chords and note names. Pure. Pitch classes are 0–11 from C; notes are MIDI numbers. */

/** APPEND ONLY: links store the position in this list. `paths` are chord walks that suit the mood. `marks`: the degree that gives the mode its flavour, shown on its numeral. */
export const MOODS = [
  { id: 'dark', name: 'Dark', theory: 'natural minor', steps: [0, 2, 3, 5, 7, 8, 10], paths: [[0], [0, 5], [0, 3, 5, 6]] },
  { id: 'warm', name: 'Warm', theory: 'Dorian', steps: [0, 2, 3, 5, 7, 9, 10], paths: [[0], [0, 3], [0, 1, 3, 2]] },
  { id: 'dreamy', name: 'Dreamy', theory: 'Lydian', marks: { 3: '♯' }, steps: [0, 2, 4, 6, 7, 9, 11], paths: [[0], [0, 1], [0, 1, 5, 4]] },
  { id: 'open', name: 'Open', theory: 'major', steps: [0, 2, 4, 5, 7, 9, 11], paths: [[0], [0, 3], [0, 5, 3, 1]] },
  { id: 'uneasy', name: 'Uneasy', theory: 'Phrygian', marks: { 1: '♭' }, steps: [0, 1, 3, 5, 7, 8, 10], paths: [[0], [0, 1], [0, 1, 5, 3]] },
];
export const moodOf = (id) => MOODS.find((m) => m.id === id) ?? MOODS[0];

const LETTERS = 'CDEFGAB', NATURAL = [0, 2, 4, 5, 7, 9, 11];
// Keys are spelled the way musicians write them: C♯ minor, but D♭ major.
const MINOR_ROOTS = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B'];
const MAJOR_ROOTS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
const mod = (n, m) => ((n % m) + m) % m;

/** @returns {string} the key's name, e.g. "F♯" */
export const rootName = (mood, root) => (moodOf(mood).steps[2] === 3 ? MINOR_ROOTS : MAJOR_ROOTS)[mod(root, 12)];

/** @returns {number} pitch class of a scale degree (0 is home; any whole number) */
export const degreePc = (mood, root, degree) => mod(root + moodOf(mood).steps[mod(degree, 7)], 12);

/** A degree spelled with its own letter, so a scale never repeats one. @returns {string} */
export function degreeName(mood, root, degree) {
  const home = rootName(mood, root), i = mod(LETTERS.indexOf(home[0]) + degree, 7);
  let off = mod(degreePc(mood, root, degree) - NATURAL[i], 12);
  if (off > 6) off -= 12;
  return LETTERS[i] + (off > 0 ? '♯'.repeat(off) : '♭'.repeat(-off));
}

/** @returns {string} name of any MIDI note in this key */
export function noteName(mood, root, midi) {
  for (let d = 0; d < 7; d++) if (degreePc(mood, root, d) === mod(midi, 12)) return degreeName(mood, root, d);
  return MAJOR_ROOTS[mod(midi, 12)];
}

const interval = (mood, from, up) => mod(degreePc(mood, 0, from + up) - degreePc(mood, 0, from), 12);

/** @returns {{name: string, roman: string}} the seventh chord on a degree, e.g. Am7 and i7 */
export function chordName(mood, root, degree) {
  const third = interval(mood, degree, 2), fifth = interval(mood, degree, 4), seventh = interval(mood, degree, 6);
  const minor = third === 3, dim = fifth === 6;
  const tail = dim ? 'm7♭5' : minor ? 'm7' : seventh === 11 ? 'maj7' : '7';
  const numeral = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][mod(degree, 7)];
  return {
    name: degreeName(mood, root, degree) + tail,
    roman: (moodOf(mood).marks?.[mod(degree, 7)] ?? '') + (minor ? numeral.toLowerCase() : numeral) + (dim ? 'ø7' : minor ? '7' : tail),
  };
}

/** Root, third, fifth and seventh as pitch classes. */
export const chordPcs = (mood, root, degree) => [0, 2, 4, 6].map((up) => degreePc(mood, root, degree + up));

/** The five notes that sit well on a chord: its own four, plus the ninth, or the eleventh where a ninth would clash. */
export function friendlyPcs(mood, root, degree) {
  return [...chordPcs(mood, root, degree), degreePc(mood, root, degree + (interval(mood, degree, 1) === 1 ? 3 : 1))];
}

/** The nth note at or above `base` whose pitch class is in `pcs`. */
export function climb(pcs, base, n) {
  for (let midi = base; ; midi++) if (pcs.includes(mod(midi, 12)) && n-- <= 0) return midi;
}

/** One melody note: place 0–7 on a chord. Always in the scale, and moves little when the chord changes. */
export const tuneNote = (mood, root, degree, base, place) => climb(friendlyPcs(mood, root, degree), base, place);

/** A bass note: place 0 is the chord's root, then up through the chord. */
export function bassNote(mood, root, degree, base, place) {
  const pcs = chordPcs(mood, root, degree);
  return climb(pcs, climb([pcs[0]], base, 0), place);
}

/** The whole chord, close together. Higher places lift the lowest notes over the top (inversions). */
export function voicing(mood, root, degree, base, place) {
  const pcs = chordPcs(mood, root, degree), first = Math.round(place * 0.7);
  return [0, 1, 2, 3].map((i) => climb(pcs, base, first + i));
}
