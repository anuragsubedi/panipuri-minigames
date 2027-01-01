/** Every tunable for Clack. One world unit = the height of a standard domino. */

/** Real domino proportions (48 × 24 × 7.5 mm), standing on the short edge. */
export const DOMINO = { h: 1, w: 0.5, t: 0.16 };

export const LIMITS = {
  dominoes: 40000,
  undo: 60,
  textLength: 24,
  photoCols: 48,
};

/** How a path is laid out. `spacing` is in domino heights, so it scales with size. */
export const PATH = {
  spacing: { min: 0.4, max: 0.75, default: 0.5 },
  size: { min: 0.6, max: 3, default: 1 },
  /** Each domino in a growing line is this much bigger than the last, up to maxScale. */
  growRate: 1.045,
  maxScale: 7,
  minPoints: 2,
  /** A drawn loop shorter than this has no room to climb over itself, so it is taken out. */
  loop: 10,
  /** Half-width of the average that steadies a drawn stroke. */
  steady: 1,
  /** Half-width of the average that rounds corners, for a standard domino. */
  corner: 1.05,
};

/** Building by hand. */
export const BUILD = {
  /** Height above the floor or table, in dominoes. */
  height: { min: 0, max: 12 },
  /** Highest anything may stand: a line can leave the tallest table and be carried on from there. */
  top: 24,
  /** Radii tried for the loop of stairs that brings a line down to the floor, or up from it. */
  coil: [4, 5, 6.5, 3],
  /** How far a new domino or line end reaches for an old one to join. */
  join: 1.4,
  /** Longest hole the Fill button closes. */
  gap: 12,
  /** Dominoes between the handles of a picked line. */
  handleEvery: 14,
  pieces: 4000,
};

/** What stays visible of the last run. `drop` and `away` are in domino heights. */
export const TRACE = { step: 0.4, points: 900, paths: 40, drop: 1, away: 0.95, ghosts: 2500 };
/** Space between the dots of a dotted guide line. */
export const MARK = { step: 0.7, points: 2000 };

/** Stairs onto furniture, and bridges where one line crosses another. */
export const BRIDGE = {
  /** Deck height above whatever it crosses. */
  clearance: 1.42,
  /** Height gained per domino on the way up, and lost on the way down. Steeper stairs break the chain. */
  up: 0.17,
  down: 0.3,
  /** Flat dominoes on each side of the crossing. */
  flat: 1,
  deck: 0.16,
  width: 0.78,
  pillarEvery: 4,
};

export const FIELD = { lane: 0.56, step: 0.5, dark: '#2b2724', blank: '#f6efe2' };

export const TOWER = { min: 2, max: 12, default: 6 };
export const STACK = { min: 2, max: 12 };
/** Times a tree splits in two. */
export const TREE = { min: 1, max: 5 };
export const BALL = { min: 0.35, max: 1.2, default: 0.55 };

export const PHYSICS = {
  /** Units per second². Real gravity at this scale is about 204; lower reads as "big and heavy". */
  gravity: 70,
  step: 1 / 120,
  /** Longest slice of real time simulated in one frame, so a slow phone slows down instead of freezing. */
  maxFrame: 1 / 20,
  friction: { domino: 0.32, floor: 0.75, ball: 0.5 },
  density: { domino: 1, ball: 0.55 },
  /**
   * Dominoes in stacks are lighter, more so higher up. Weight on top is what stops a wall from
   * falling, so this is what lets one ordinary domino bring one down.
   */
  stack: { mass: 0.12, storey: 0.75, least: 0.012 },
  restitution: { domino: 0.02, ball: 0.25 },
  /** Speed given to the top edge of a pushed domino. */
  push: 3.2,
  /** A domino counts as toppled past this tilt (cosine of 25°). */
  toppledCos: 0.906,
  /** Fallen dominoes that stay this slow for this long are frozen in place. */
  /** Builds with a ball, or up to this many dominoes, always run in equal steps, so every run is the same. */
  exact: 3000,
  /** Fallen bodies kept in the simulation; older ones only come back if something returns to them. */
  keepResting: 700,
  /** Smallest jolt that makes a sound, and the pause before the same domino can sound again. */
  knock: { least: 1.1, gap: 0.05 },
  /** Below `speed` a ball rolls out quickly instead of creeping on for half a minute. */
  roll: { speed: 1.6, damping: 2.2, free: 0.25 },
  freeze: { speed: 0.22, spin: 0.35, seconds: 0.45 },
};

/** Surface of the dominoes: how they shine and how they sound. Order is the number stored per domino. */
export const FINISHES = [
  { id: 'plastic', name: 'Glossy' },
  { id: 'wood', name: 'Wood' },
  { id: 'metal', name: 'Metal' },
  { id: 'glass', name: 'Glass' },
];

export const SPEEDS = [0.25, 0.5, 1, 2];

export const PALETTE = [
  { id: 'chili', name: 'Chili', hex: '#e8432f' },
  { id: 'mango', name: 'Mango', hex: '#f59a23' },
  { id: 'lemon', name: 'Lemon', hex: '#f7cf3d' },
  { id: 'mint', name: 'Mint', hex: '#35b574' },
  { id: 'lagoon', name: 'Lagoon', hex: '#19a7b8' },
  { id: 'cobalt', name: 'Cobalt', hex: '#2f6fe4' },
  { id: 'grape', name: 'Grape', hex: '#8a4fdc' },
  { id: 'rose', name: 'Rose', hex: '#ef6a9a' },
  { id: 'milk', name: 'Milk', hex: '#f6efe2' },
  { id: 'cocoa', name: 'Cocoa', hex: '#3a2f2a' },
];

export const CAMERA = {
  fov: 42,
  /** Pitch above the table, radians. */
  pitch: { min: 0.09, max: 1.5 },
  distance: { min: 2.5, max: 170 },
  halfLife: { held: 0.018, build: 0.05, follow: 0.28, blend: 0.4 },
  /** Shots placed by the player take over when the falling front is this close to what they look at. */
  shotRange: 9,
  /** Shortest time a shot stays up, so the view doesn't flicker between cameras. */
  minShotSeconds: 1.6,
  maxShots: 12,
};
