/** Everything tunable in Eddy. Times inside the music are counted in sixteenth notes ("ticks"). */

/** A piece's numbers are whole, so a shared link brings back exactly the same piece. */
export const LIMITS = {
  tempo: [50, 132], level: [0, 100], steps: [3, 16], pitch: [0, 7], root: [0, 11],
  rings: 5, pebbles: 3, chords: 4,
};
/** Ticks per step: how fast a ring's steps go by. */
export const PACES = [1, 2, 4, 8];
/** Bars each chord lasts. */
export const HOLDS = [1, 2, 4, 8];
/** Ticks between a pebble's bounces. */
export const GAPS = [2, 3, 4, 6, 8, 12, 16];
export const TICKS_PER_BAR = 16;

/**
 * The sounds a ring can have. APPEND ONLY: links store the position in this list.
 * base: lowest MIDI note. play: note, chord or run. kin: colour family. gain: balance between sounds.
 */
export const SOUNDS = [
  { id: 'stab', name: 'Dub chord', kin: 'chord', base: 50, play: 'chord', gain: 0.34, echo: 60 },
  { id: 'swell', name: 'Slow pad', kin: 'pad', base: 48, play: 'chord', gain: 0.24, echo: 20 },
  { id: 'drop', name: 'Water drop', kin: 'tune', base: 62, play: 'note', gain: 0.42, echo: 45 },
  { id: 'glass', name: 'Glass bell', kin: 'tune', base: 69, play: 'note', gain: 0.26, echo: 50 },
  { id: 'keys', name: 'Soft keys', kin: 'chord', base: 57, play: 'note', gain: 0.4, echo: 35 },
  { id: 'sub', name: 'Deep bass', kin: 'low', base: 29, play: 'note', gain: 0.62, echo: 0, bass: true },
  { id: 'kick', name: 'Heartbeat', kin: 'low', base: 36, play: 'note', gain: 0.85, echo: 0, drum: true },
  { id: 'tick', name: 'Tick', kin: 'air', base: 60, play: 'note', gain: 0.24, echo: 15, drum: true },
  { id: 'knock', name: 'Knock', kin: 'air', base: 60, play: 'note', gain: 0.36, echo: 55, drum: true },
];
export const PLAYS = ['note', 'chord', 'run'];
/** APPEND ONLY, like SOUNDS. */
export const AIRS = [
  { id: 'none', name: 'None' }, { id: 'rain', name: 'Rain' }, { id: 'wind', name: 'Wind' },
  { id: 'waves', name: 'Waves' }, { id: 'tape', name: 'Tape' },
];

export const soundOf = (id) => SOUNDS.find((s) => s.id === id) ?? SOUNDS[0];

export const AUDIO = {
  /** Notes are handed to the audio clock this far ahead (s), so a busy page can't make them late. */
  ahead: 0.28, aheadHidden: 2.5, every: 60,
  voices: 30,
  /** Dotted eighth: the classic dub echo. */
  echoTicks: 3,
  roomSeconds: 3.4,
};
/** A sound clip for sharing. */
export const CLIP = { seconds: 24, tail: 4, rate: 44100 };

export const VIEW = {
  hub: 0.2, harmony: 22, maxBand: 54,
  /** Finger travel (px) that raises a note one place, and how long a hold is (ms). */
  pitchTravel: 11, hold: 420, slop: 9,
  /** The fog is soft, so it is drawn small and stretched. */
  fogScale: 0.3, fogFps: 30,
};
