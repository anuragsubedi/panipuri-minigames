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

/** A view that fits everything in a box, for any screen shape. */
export function frameBox({ x0, x1, z0, z1, top = 1 }, aspect, { yaw = 0.6, pitch = 0.72, fov = CAMERA.fov, margin = 1.12 } = {}) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const w = Math.abs((x1 - x0) * c) + Math.abs((z1 - z0) * s), d = Math.abs((x1 - x0) * s) + Math.abs((z1 - z0) * c);
  const half = Math.tan((fov * Math.PI) / 360);
  const tall = d * Math.sin(pitch) + top * Math.cos(pitch);
  const distance = Math.max(w / (2 * half * aspect), tall / (2 * half)) * margin + d * Math.cos(pitch) * 0.5 + 1.5;
  return limitView({ x: (x0 + x1) / 2, y: Math.min(top * 0.35, 4), z: (z0 + z1) / 2, yaw, pitch, distance });
}
