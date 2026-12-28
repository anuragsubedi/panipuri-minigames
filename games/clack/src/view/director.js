/**
 * Decides where the camera looks while dominoes fall. It follows one falling front, picks angles
 * like a film crew would, and hands over to the player's own shots when the front reaches them. Pure.
 */
import { CAMERA } from '../config.js';
import { ease, turnTo } from './camera-rig.js';

export const VIEWS = ['auto', 'chase', 'top', 'free'];

/** Angles for the automatic camera, relative to the direction of travel. `turn` is slow drift per second. */
const ANGLES = [
  { yaw: Math.PI - 0.5, pitch: 0.36, distance: 7.5, ahead: 1.6, turn: 0.05, seconds: 5 },
  { yaw: -Math.PI / 2 - 0.25, pitch: 0.3, distance: 8.5, ahead: 0.8, turn: 0.06, seconds: 5 },
  { yaw: 0.62, pitch: 0.24, distance: 8, ahead: 2.6, turn: -0.05, seconds: 4 },
  { yaw: -2.2, pitch: 0.95, distance: 17, ahead: 0.5, turn: 0.04, seconds: 5 },
];

export function createDirector() {
  let focus = null, heading = 0, size = 1, quiet = 0, angle = 0, onAir = 0, shot = -1, drift = 0, picture = null;

  return {
    get focus() { return focus; },
    get shot() { return shot; },
    reset(at) {
      focus = at ? { x: at.x, y: at.y, z: at.z } : null;
      heading = at?.yaw ?? 0; size = at?.s ?? 1;
      quiet = 0; angle = 0; onAir = 0; shot = -1; drift = 0; picture = null;
    },

    /**
     * @param {number} dt real seconds
     * @param {{x, y, z, s, piece}[]} fell  dominoes that toppled since the last call
     * @param {{shots, mode, frames, wide}} set  shots: player's cameras; frames: piece id → view that shows a picture whole
     * @returns {{view: object, cut: boolean} | null}
     */
    update(dt, fell, { shots = [], mode = 'auto', frames, narrow = 1 }) {
      if (!focus && !fell.length) return null;
      let jumped = false;
      const close = focus ? fell.filter((f) => Math.hypot(f.x - focus.x, f.y - focus.y, f.z - focus.z) < 5 + f.s * 2) : fell;
      if (close.length) {
        const mean = { x: 0, y: 0, z: 0, s: 0 };
        for (const f of close) for (const k of ['x', 'y', 'z', 's']) mean[k] += f[k] / close.length;
        if (!focus) focus = { ...mean };
        const dx = mean.x - focus.x, dz = mean.z - focus.z;
        if (Math.hypot(dx, dz) > 0.12) heading = turnTo(heading, heading + (turnTo(heading, Math.atan2(dx, dz)) - heading) * ease(dt, 0.3));
        const k = ease(dt, 0.09);
        for (const a of ['x', 'y', 'z']) focus[a] += (mean[a] - focus[a]) * k;
        size += (Math.max(1, mean.s) - size) * k;
        quiet = 0;
      } else {
        quiet += dt;
        // This front died out. If others are still running, go to the latest one.
        if (fell.length && quiet > 0.5) {
          const f = fell[fell.length - 1];
          focus = { x: f.x, y: f.y, z: f.z }; size = Math.max(1, f.s);
          jumped = true; quiet = 0;
        }
      }
      onAir += dt;
      drift += dt;

      if (mode === 'top') return { cut: jumped, view: { x: focus.x, y: focus.y, z: focus.z, yaw: 0, pitch: 1.42, distance: 20 * narrow * Math.max(1, size * 0.6) } };
      if (mode === 'chase') {
        return { cut: jumped, view: { x: focus.x + Math.sin(heading) * 2 * size, y: focus.y + 0.35 * size, z: focus.z + Math.cos(heading) * 2 * size, yaw: heading + Math.PI, pitch: 0.3, distance: 6.2 * size * narrow } };
      }

      let near = -1, best = CAMERA.shotRange;
      shots.forEach((s, i) => {
        const d = Math.hypot(s.x - focus.x, s.z - focus.z) * (i === shot ? 0.7 : 1);
        if (d < best) { best = d; near = i; }
      });
      const settled = onAir > CAMERA.minShotSeconds || jumped;
      if (near !== shot && settled) { shot = near; onAir = 0; drift = 0; jumped = true; }
      if (shot >= 0 && shots[shot]) return { cut: jumped, view: { ...shots[shot] } };

      const frame = close.length ? frames?.get(close[close.length - 1].piece) : picture;
      if (frame && frame !== picture && settled) { picture = frame; onAir = 0; jumped = true; }
      else if (!frame && close.length && picture && settled) { picture = null; onAir = 0; jumped = true; }
      if (picture) return { cut: jumped, view: { ...picture, yaw: picture.yaw + drift * 0.015 } };

      if (onAir > ANGLES[angle].seconds) { angle = (angle + 1) % ANGLES.length; onAir = 0; drift = 0; jumped = true; }
      const a = ANGLES[angle];
      return {
        cut: jumped,
        view: {
          x: focus.x + Math.sin(heading) * a.ahead * size, y: focus.y + 0.3 * size, z: focus.z + Math.cos(heading) * a.ahead * size,
          yaw: heading + a.yaw + a.turn * drift, pitch: a.pitch, distance: a.distance * size * narrow,
        },
      };
    },
  };
}
