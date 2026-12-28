/** Decides which of a burst of knocks are worth a voice, and how loud and where each one is. Pure. */
import { clamp } from '../layout/math.js';

export const MIX = {
  /** New sounds allowed per second of real time, and how many may be saved up for a sudden burst. */
  rate: 130, burst: 14,
  /** Everything inside this distance is at full strength; past it, sound falls off like 1/distance. */
  near: 5,
  silent: 0.012,
};

/**
 * @param {{power, x, y, z, size}} k
 * @param {{eye: number[], yaw: number}} ear
 * @returns {{gain: number, pan: number, far: number}} far runs 0–1 and means duller and more echo
 */
export function placeSound(k, { eye, yaw }) {
  const dx = k.x - eye[0], dy = k.y - eye[1], dz = k.z - eye[2], d = Math.hypot(dx, dy, dz);
  // Harder knocks are louder, but the ear hears energy, not speed.
  const hit = clamp((k.power - 0.7) / 9, 0, 1.4) ** 1.15, big = k.size ** 0.55;
  const gain = hit * big * (MIX.near / Math.max(MIX.near, d)) ** 0.8;
  const right = dx * Math.cos(yaw) - dz * Math.sin(yaw);
  return { gain, pan: clamp((right / Math.max(4, d)) * 1.15, -0.85, 0.85), far: clamp((d - 8) / 60, 0, 1) };
}

/**
 * Loudest first, up to the allowance; the rest are summed into the crowd.
 * @returns {{play: object[], crowd: number}} crowd is the combined loudness of what didn't fit
 */
export function chooseVoices(list, allowance) {
  const heard = list.filter((k) => k.gain > MIX.silent).sort((a, b) => b.gain - a.gain);
  const play = heard.slice(0, Math.max(0, Math.floor(allowance)));
  let energy = 0;
  for (const k of heard.slice(play.length)) energy += k.gain * k.gain;
  return { play, crowd: Math.sqrt(energy) };
}
