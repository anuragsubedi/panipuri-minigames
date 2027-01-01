/**
 * The lessons. Pure. Each starts from its own piece and is won by any change that meets the goal.
 * tools: which buttons are shown, so a lesson never offers more than it needs.
 * check(piece, seen) → how many of `of` parts are done. seen: {moods, chords, low, high, throws}
 */
import { cleanPiece, loopTicks } from '../piece/piece.js';

const n = (...list) => list.map(([s, p]) => ({ s, p }));
const calm = { tempo: 72, mood: 'dark', root: 9, chords: [0], x: 35, y: 50, echo: 50, space: 50, drift: 0 };
const make = (more) => cleanPiece({ ...calm, ...more });
const most = (piece) => Math.max(0, ...piece.rings.map((r) => r.notes.length));
const all = (piece) => piece.rings.flatMap((r) => r.notes);

export const LEVELS = [
  { id: 'drop', title: 'Drop a note', goal: 'Tap the ring in two more places.', of: 2, tools: [],
    piece: make({ rings: [{ sound: 'stab', steps: 8, pace: 2, notes: n([0, 1]) }] }), check: (p) => most(p) - 1,
    learned: 'A note sounds each time the ring carries it past the light. A pattern that comes round again is a loop.' },
  { id: 'higher', title: 'Higher and lower', goal: 'Drag one note out to the edge of its ring, and another in towards the middle.', of: 2, tools: [],
    piece: make({ rings: [{ sound: 'drop', steps: 8, pace: 2, level: 95, notes: n([0, 3], [3, 4], [5, 3]) }] }), check: (p) => all(p).some((q) => q.p >= 6) + all(p).some((q) => q.p <= 1),
    learned: 'Further out is higher. Nothing sounds wrong because every note comes from one scale, here A minor.' },
  { id: 'drift', title: 'Two rings adrift', goal: 'Open Rings and add a second sound.', of: 1, tools: ['rings'],
    piece: make({ rings: [{ sound: 'keys', steps: 7, pace: 2, level: 85, notes: n([0, 1], [3, 4]) }] }),
    check: (p) => Number(new Set(p.rings.filter((r) => r.notes.length).map(loopTicks)).size > 1),
    learned: 'The two loops have different lengths, so they line up in a new way each time round. This is how a few notes can last an hour.' },
  { id: 'echo', title: 'Less is more', goal: 'Keep only one or two notes, then turn the Echo up past 60 in Space.', of: 2, tools: ['space'],
    piece: make({ echo: 0, tempo: 80, rings: [{ sound: 'stab', steps: 8, pace: 2, echo: 75, notes: n([0, 1], [1, 3], [3, 2], [4, 4], [6, 1], [7, 5]) }] }),
    check: (p) => Number(all(p).length > 0 && all(p).length <= 2) + Number(p.echo > 60),
    learned: 'This is the heart of dub techno: one chord, and an echo that does the playing. The repeats fall every three sixteenths, across the beat.' },
  { id: 'chords', title: 'Home and away', goal: 'Tap the outer edge, add a second chord, and wait to hear both.', of: 2, tools: ['mood'],
    piece: make({ hold: 1, tempo: 84, rings: [{ sound: 'stab', steps: 8, pace: 2, notes: n([0, 1], [3, 2]) }, { sound: 'sub', steps: 4, pace: 4, notes: n([0, 0]) }] }),
    check: (p, seen) => { const two = new Set(p.chords).size > 1; return Number(two) + Number(two && p.chords.every((c) => seen.chords.has(c))); },
    learned: 'The outer ring is the harmony, and every other ring follows it. Leaving the home chord and coming back is what makes music feel like it goes somewhere.' },
  { id: 'mood', title: 'Change the light', goal: 'Listen to three different moods.', of: 3, tools: ['mood'],
    piece: make({ chords: [0, 1], hold: 1, tempo: 80, rings: [{ sound: 'swell', steps: 4, pace: 4, notes: n([0, 2]) }, { sound: 'drop', steps: 7, pace: 2, notes: n([0, 1], [2, 3], [4, 5]) }] }),
    check: (p, seen) => seen.moods.size,
    learned: 'A mood is a scale. Dark and Warm differ by a single note, the sixth, and it changes the whole room.' },
  { id: 'pulse', title: 'A pulse and a push', goal: 'The pale inner ring is a heartbeat. Fill all four of its steps. Then give the red bass ring two notes that never land on a beat.', of: 2, tools: [],
    piece: make({ x: 70, tempo: 108, rings: [{ sound: 'kick', steps: 4, pace: 4, notes: n([0, 3]) }, { sound: 'sub', steps: 8, pace: 2, level: 90, notes: n([0, 0]) }] }),
    check: (p) => { const kick = p.rings.find((r) => r.sound === 'kick'), sub = p.rings.find((r) => r.sound === 'sub'); return Number(kick?.notes.length === 4) + Number(sub?.notes.length >= 2 && sub.notes.every((q) => (q.s * sub.pace) % 4)); },
    learned: 'Four even beats are the floor. Bass that lands between them, on the offbeat, is what makes people move.' },
  { id: 'pad', title: 'One finger', goal: 'Open the Pad and slide all the way left, then all the way right.', of: 2, tools: ['pad'],
    piece: make({ x: 50, tempo: 104, hold: 2, chords: [0, 5], rings: [{ sound: 'kick', steps: 4, pace: 4, notes: n([0, 3], [1, 3], [2, 3], [3, 3]) }, { sound: 'stab', steps: 10, pace: 2, echo: 70, notes: n([1, 1], [4, 2]) }, { sound: 'swell', steps: 6, pace: 8, notes: n([0, 1]) }] }),
    check: (p, seen) => Number(seen.low <= 12) + Number(seen.high >= 88),
    learned: 'The same notes can be a mist or a machine. On the left they swell and the drums sink; on the right everything tightens.' },
  { id: 'pebble', title: 'Skip a pebble', goal: 'Drag the pebble and let go while your finger is still moving. Do it twice.', of: 2, tools: [],
    piece: make({ mood: 'dreamy', root: 7, chords: [0, 1], tempo: 84, space: 65, rings: [{ sound: 'swell', steps: 4, pace: 8, notes: n([0, 1]) }], pebbles: [{ sound: 'glass', a: 0, d: 382, gap: 6, level: 85 }] }),
    check: (p, seen) => seen.throws,
    learned: 'It plays a note at every bounce, higher near the top. In a circle each bounce turns by the same angle, so the tune draws a star.' },
  { id: 'own', title: 'Your own piece', goal: 'Build something with three rings and at least two chords.', of: 2, tools: ['rings', 'mood', 'space', 'pad'], last: true,
    piece: make({ drift: 20, rings: [{ sound: 'swell', steps: 5, pace: 8, notes: n([0, 1]) }] }),
    check: (p) => Number(p.rings.filter((r) => r.notes.length).length >= 3) + Number(new Set(p.chords).size > 1),
    learned: 'Everything here is yours to use. Keep this piece and carry on with it.' },
];

export const freshEyes = () => ({ moods: new Set(), chords: new Set(), low: 100, high: 0, throws: 0 });
/** @returns {{done: number, of: number, won: boolean}} */
export function judge(level, piece, seen) { const done = Math.max(0, Math.min(level.of, level.check(piece, seen))); return { done, of: level.of, won: done === level.of }; }
/** The first lesson not yet finished, or the last. */
export const nextLevel = (finished) => Math.max(0, LEVELS.findIndex((l) => !finished.includes(l.id)));
