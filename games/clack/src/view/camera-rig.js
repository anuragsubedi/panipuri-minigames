/** An orbit camera that glides: every move sets a goal and the view eases to it. Pure maths, no DOM. */
import { CAMERA, LIMITS } from '../config.js';
import { clamp } from '../layout/math.js';

/** Fraction of the remaining distance to cover in dt so that half is gone every `halfLife` seconds. */
export const ease = (dt, halfLife) => 1 - 2 ** (-dt / halfLife);
export const turnTo = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from));

/** @returns {[number, number, number]} camera position for a view */
export function eyeOf(v) {
  const c = Math.cos(v.pitch) * v.distance;
  return [v.x + Math.sin(v.yaw) * c, v.y + Math.sin(v.pitch) * v.distance, v.z + Math.cos(v.yaw) * c];
}

export function limitView(v) {
  const t = LIMITS.table;
  return {
    x: clamp(v.x, -t, t), y: clamp(v.y, 0, 30), z: clamp(v.z, -t, t), yaw: v.yaw,
    pitch: clamp(v.pitch, CAMERA.pitch.min, CAMERA.pitch.max), distance: clamp(v.distance, CAMERA.distance.min, CAMERA.distance.max),
  };
}

export function createRig(view) {
  let live = limitView(view), goal = { ...live };
  return {
    get view() { return live; },
    get goal() { return goal; },
    get eye() { return eyeOf(live); },
    get target() { return [live.x, live.y, live.z]; },
    get distance() { return live.distance; },
    aim(next) { goal = limitView({ ...goal, ...next }); goal.yaw = turnTo(live.yaw, goal.yaw); },
    /** Jumps there at once: a film cut. */
    cut(next) { goal = limitView({ ...goal, ...next }); live = { ...goal }; },
    orbit(dYaw, dPitch) { goal = limitView({ ...goal, yaw: goal.yaw + dYaw, pitch: goal.pitch + dPitch }); },
    /** Slides the view over the table; dx and dz are in world units. */
    pan(dx, dz) { goal = limitView({ ...goal, x: goal.x + dx, z: goal.z + dz }); },
    zoom(factor, about) {
      const distance = clamp(goal.distance * factor, CAMERA.distance.min, CAMERA.distance.max);
      const k = 1 - distance / goal.distance;
      goal = limitView({ ...goal, distance, ...(about ? { x: goal.x + (about.x - goal.x) * k, z: goal.z + (about.z - goal.z) * k } : {}) });
    },
    update(dt, halfLife) {
      const k = ease(dt, halfLife);
      const next = {};
      for (const key of Object.keys(live)) next[key] = live[key] + (goal[key] - live[key]) * k;
      live = next;
    },
  };
}

/**
 * A view that fits a set of points on any screen shape, clear of the controls.
 * @param {[number, number, number][]} points
 * @param {{aspect: number, fov: number, pitch: number, yaws: number[], top: number, bottom: number}} o
 *   yaws are candidates and the closest fit wins; top and bottom are the shares of the screen under controls
 */
export function framePoints(points, { aspect, fov, pitch = 0.72, yaws = [0], top = 0.1, bottom = 0.14, margin = 1.06 }) {
  const half = Math.tan((fov * Math.PI) / 360), tx = (half * aspect) / margin, ty = (half * (1 - top - bottom)) / margin;
  let best = null;
  for (const yaw of yaws) {
    const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // Screen axes for this angle: right, up, and towards the camera.
    const on = points.map(([x, y, z]) => [x * c - z * s, y * cp - (x * s + z * c) * sp, y * sp + (x * s + z * c) * cp]);
    let mx = 0, my = 0, distance = 0;
    for (let pass = 0; pass < 6; pass++) {
      const d = distance || 1e6;
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const [x, y, w] of on) {
        const k = d / Math.max(0.2, d - w); // nearer points spread further from the middle
        const px = mx + (x - mx) * k, py = my + (y - my) * k;
        x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
      }
      mx = (x0 + x1) / 2; my = (y0 + y1) / 2;
      distance = 0;
      for (const [x, y, w] of on) distance = Math.max(distance, w + Math.abs(x - mx) / tx, w + Math.abs(y - my) / ty);
    }
    if (best && best.distance <= distance) continue;
    // Slide the middle up the screen to clear the bottom controls, then find that spot on the table.
    const up = my - ((bottom - top) * half * distance);
    const f = -up / sp;
    best = { x: mx * c + f * s, y: 0, z: -mx * s + f * c, yaw, pitch, distance: distance + (up * cp) / sp };
  }
  return limitView(best);
}
