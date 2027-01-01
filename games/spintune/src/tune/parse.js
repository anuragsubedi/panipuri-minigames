/** Turns written notes into timed ones. Pure. */
const STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** @param {string} name e.g. "F#4" @returns {number} MIDI number (C4 is 60) */
export function midiOf(name) {
  const [, letter, sign, octave] = /^([A-G])([#b]?)(\d)$/.exec(name) ?? [];
  if (!letter) throw new Error(`Not a note: ${name}`);
  return 12 * (Number(octave) + 1) + STEPS[letter] + (sign === '#' ? 1 : sign === 'b' ? -1 : 0);
}

/** @returns {number[]} units in each bar, for checking a tune by arithmetic */
export const barLengths = (text) =>
  text.split('|').map((bar) => bar.trim().split(/\s+/).reduce((sum, token) => sum + Number(token.split('/')[1] ?? 1), 0));

/**
 * @param {string} text see tunes.js for the notation
 * @returns {{notes: {midi: number, at: number, length: number}[], length: number}} in units; rests are the gaps
 */
export function parseTune(text) {
  const notes = [];
  let at = 0;
  for (const token of text.replaceAll('|', ' ').trim().split(/\s+/)) {
    const [name, size = '1'] = token.split('/');
    const length = Number(size);
    if (!(length > 0)) throw new Error(`Bad length: ${token}`);
    if (name === '~') notes.at(-1).length += length;
    else if (name !== 'r') notes.push({ midi: midiOf(name), at, length });
    at += length;
  }
  return { notes, length: at };
}

/** A built-in tune, ready to spin: times in seconds. */
export function readTune(tune) {
  const { notes, length } = parseTune(tune.notes), s = 60 / tune.tempo;
  return { ...tune, flats: /[A-G]b/.test(tune.notes), notes: notes.map((n) => ({ midi: n.midi, at: n.at * s, length: n.length * s })), seconds: length * s };
}
