/** Colours for each look and hour. Pure. Colours are [r, g, b], 0–255. */
import { daylight } from '../play/shape.js';

/** One colour per family of sounds. */
export const KINS = ['chord', 'pad', 'tune', 'low', 'air'];
export const LOOKS = [
  { id: 'auto', name: 'Auto', about: 'Ink by day, Glow after dark' }, { id: 'glow', name: 'Glow', about: 'Lights under dark water' }, { id: 'ink', name: 'Ink', about: 'Ink floating on pale water' },
];

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const GLOW = {
  kins: { chord: [255, 166, 92], pad: [126, 140, 255], tune: [116, 236, 203], low: [255, 105, 125], air: [205, 220, 240] },
  night: [13, 24, 52], day: [18, 58, 82], warm: [62, 28, 66], ink: [236, 242, 250],
};
const INK = {
  kins: { chord: [188, 72, 38], pad: [52, 72, 158], tune: [14, 112, 104], low: [150, 28, 66], air: [88, 98, 112] },
  night: [168, 184, 200], day: [222, 234, 235], warm: [234, 214, 208], ink: [24, 32, 48],
};
/** @returns {'glow' | 'ink'} */
export const resolveLook = (look, hour) => (look === 'auto' ? (daylight(hour).light > 0.5 ? 'ink' : 'glow') : look);

/** @returns {{ink: boolean, base: number[], kins: object, line: number[]}} */
export function paletteFor(look, hour) {
  const id = resolveLook(look, hour), p = id === 'ink' ? INK : GLOW, { light, warm } = daylight(hour);
  return { id, ink: id === 'ink', base: mix(mix(p.night, p.day, light), p.warm, warm * 0.38), kins: p.kins, line: p.ink };
}
export const css = ([r, g, b], a = 1) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;
