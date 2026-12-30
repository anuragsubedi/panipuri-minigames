/** Everything that can be tuned. */
export const ROUNDS = 5;
export const CHOICES = 4;
/** A round starts with the first stage. Naming the tune at a stage earns what it is worth. */
export const STAGES = [
  { circles: 1, worth: 100 }, { circles: 5, worth: 90 }, { circles: 12, worth: 75 }, { circles: 20, worth: 60 },
  { circles: 40, worth: 40 }, { circles: 80, worth: 25 }, { circles: 300, worth: 10 },
];
export const WRONG_COST = 15;
export const VERDICTS = [
  { min: 400, label: 'Perfect pitch' }, { min: 300, label: 'Sharp ears' }, { min: 180, label: 'Nicely tuned' },
  { min: 80, label: 'Warming up' }, { min: 0, label: 'Tough set' },
];

export const MAX_CIRCLES = 300;
/** Half a semitone: closer than this and a note counts as in tune. */
export const IN_TUNE = 0.5;

export const SOUND = {
  /** Loudness of each harmonic, the fundamental first. */
  harmonics: [1, 0.42, 0.2, 0.1, 0.05, 0.03],
  level: 0.42,
  /** Samples between two readings of the pitch curve. */
  step: 64,
  attack: 0.012, release: 0.03, decay: 0.5, sustain: 0.5, smooth: 0.004,
  crossfade: 0.08, fade: 0.06,
  /** Imported tunes are moved by octaves until their middle note is in this range. */
  comfort: [60, 78],
};

export const PICTURE = { table: 2048, grow: 0.7, circlesShare: 0.42, demo: [1, 3, 5, 12, 20, 40, 80], demoEvery: 4.5 };

export const IMPORT = {
  seconds: 12, shortest: 4, longest: 16, minNotes: 3, keep: 40, titleLength: 40, maxBytes: 80e6,
  rate: 22050, lead: 0.4,
  /** Basic Pitch: how sure it must be that a note starts, that it is sounding, and its shortest length in frames of 11.6 ms. */
  onset: 0.5, frame: 0.3, frames: 9,
  worker: './listen-worker.js?v=e448be4c6a',
  library: '../../vendor/basic-pitch.js?v=1.0.1', model: '../../vendor/model/model.json',
};
/** Choosing one line out of many notes. Higher costs make the line jump less. */
export const LINE = { grid: 0.02, high: 0.35, change: 1.2, leap: 0.12, rest: 0.12, shortest: 0.07 };
