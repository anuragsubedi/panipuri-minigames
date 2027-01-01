/** Ready-made pieces. Pure data; the names are Eddy's own. */
import { cleanPiece } from './piece.js';

const notes = (text) => text.trim().split(/\s+/).map((n) => { const [s, p] = n.split(':'); return { s: +s, p: +p }; });
const ring = (sound, steps, pace, text, more = {}) => ({ sound, steps, pace, notes: notes(text), ...more });

/** What a new player meets: one ring, one chord and its echo. */
export const FIRST = cleanPiece({ tempo: 72, mood: 'dark', root: 9, chords: [0, 5], hold: 2, x: 30, y: 45, echo: 62, space: 60, drift: 15, rings: [ring('stab', 8, 2, '0:1', { level: 85, echo: 70 })] });

export const PRESETS = [
  { id: 'first', name: 'One ring', about: 'A chord, its echo, and room for you', piece: FIRST },
  { id: 'harbour', name: 'Harbour fog', about: 'Dub techno, half asleep', piece: cleanPiece({
    tempo: 112, mood: 'dark', root: 5, chords: [0, 5], hold: 4, x: 74, y: 38, echo: 70, space: 55, air: 'tape', airLevel: 35, drift: 30,
    rings: [ring('kick', 4, 4, '0:3 1:3 2:3 3:3'), ring('tick', 8, 2, '1:2 3:3 5:2 7:4', { level: 55 }), ring('sub', 10, 2, '1:0 4:0 7:2', { level: 75 }), ring('stab', 12, 2, '1:1 4:1', { level: 80, echo: 75 }), ring('swell', 6, 8, '0:0', { level: 45 })] }) },
  { id: 'eaves', name: 'Under the eaves', about: 'Slow pads and rain, no drums', piece: cleanPiece({
    tempo: 60, mood: 'warm', root: 2, chords: [0, 3], hold: 4, x: 6, y: 42, echo: 50, space: 78, air: 'rain', airLevel: 50, drift: 45,
    rings: [ring('drop', 7, 4, '0:2 3:4 5:1', { level: 60 }), ring('keys', 11, 4, '0:1 4:3 9:2', { level: 60 }), ring('swell', 5, 8, '0:1 3:3', { level: 80 })] }) },
  { id: 'signal', name: 'Last signal', about: 'Glass over a soft pulse', piece: cleanPiece({
    tempo: 92, mood: 'dreamy', root: 3, chords: [0, 1, 5, 1], hold: 2, x: 52, y: 62, echo: 60, space: 62, drift: 30,
    rings: [ring('kick', 4, 4, '0:3 2:3', { level: 60 }), ring('sub', 8, 4, '0:0 5:2', { level: 65 }), ring('glass', 5, 2, '0:1 2:3 3:5', { level: 55 }), ring('swell', 4, 8, '0:1', { level: 60 })],
    pebbles: [{ sound: 'drop', a: 100, d: 382, gap: 6, level: 55 }] }) },
  { id: 'well', name: 'Two in the well', about: 'Pebbles play the tune by themselves', piece: cleanPiece({
    tempo: 80, mood: 'open', root: 7, chords: [0, 3], hold: 4, x: 28, y: 58, echo: 58, space: 70, air: 'waves', airLevel: 30, drift: 25,
    rings: [ring('sub', 6, 8, '0:0 3:2', { level: 55 }), ring('swell', 7, 8, '0:0 4:2', { level: 60 })],
    pebbles: [{ sound: 'glass', a: 0, d: 382, gap: 4, level: 60 }, { sound: 'keys', a: 400, d: 291, gap: 6, level: 60 }] }) },
  { id: 'platform', name: 'Night platform', about: 'Faster and tighter, with runs', piece: cleanPiece({
    tempo: 124, mood: 'uneasy', root: 4, chords: [0, 0, 1, 0], hold: 2, x: 92, y: 55, echo: 58, space: 38, drift: 25,
    rings: [ring('kick', 4, 4, '0:3 1:3 2:3 3:3', { level: 90 }), ring('knock', 7, 2, '3:3', { level: 55 }), ring('sub', 8, 2, '1:0 3:0 6:1', { level: 80 }), ring('drop', 5, 4, '0:1 3:3', { play: 'run', level: 60 }), ring('stab', 11, 2, '0:0 3:1', { level: 75, echo: 70 })] }) },
];
