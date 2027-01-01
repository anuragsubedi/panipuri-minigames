/** Everything that can be tuned. */
/** What the page opens on. */
export const FIRST = { tune: 'fur-elise', circles: 12 };

export const MAX_CIRCLES = 300;
/** Half a semitone: closer than this and a note counts as in tune. */
export const IN_TUNE = 0.5;

export const SOUND = {
  level: 0.42,
  /** Samples between two readings of the pitch curve. */
  step: 64,
  attack: 0.012, release: 0.03, decay: 0.5, sustain: 0.5, smooth: 0.004,
  crossfade: 0.08, fade: 0.06,
  /** Imported tunes are moved by octaves until their middle note is in this range. */
  comfort: [60, 78],
};

/** Loudness of each harmonic, the fundamental first. */
export const TONES = [
  { id: 'warm', name: 'Warm', harmonics: [1, 0.42, 0.2, 0.1, 0.05, 0.03] },
  { id: 'soft', name: 'Pure', harmonics: [1] },
  { id: 'hollow', name: 'Hollow', harmonics: [1, 0, 0.45, 0, 0.24, 0, 0.12] },
  { id: 'bright', name: 'Bright', harmonics: [1, 0.7, 0.5, 0.38, 0.28, 0.2, 0.14, 0.1] },
];
/** How a tune is played. Speed 1 is as written, key is in semitones, part is how much of the tune loops. */
export const SETTINGS = { speed: 1, key: 0, octave: 0, tone: 'warm', part: 1 };
export const RANGES = { speed: [0.2, 2], key: [-11, 11], octave: [-2, 2], parts: [1, 0.5, 0.25] };

export const PICTURE = {
  table: 2048, grow: 0.7, circlesShare: 0.46,
  /** Semitones of room above and below the tune, for the curve to overshoot into. */
  spare: 1.6,
  /** The build-up adds circles in these steps, one every `every` seconds. */
  build: [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 32, 40, 50, 65, 80, 110, 150, 200, 300], every: 1.5,
  /** Waves drawn one by one before the rest are only summed. */
  waves: 6,
  /** Closest and furthest zoom of the large view, next to the view that fits everything. */
  zoom: [0.6, 60],
};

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
