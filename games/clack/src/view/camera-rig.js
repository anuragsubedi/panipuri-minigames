/** An orbit camera that glides: every move sets a goal and the view eases to it. Pure maths, no DOM. */
import { CAMERA } from '../config.js';
import { clamp } from '../layout/math.js';
import { clampX, clampZ, rayToSolid } from '../room.js';

/** Fraction of the remaining distance to cover in dt so that half is gone every `halfLife` seconds. */
export const ease = (dt, halfLife) => 1 - 2 ** (-dt / halfLife);
export const turnTo = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from));

/** @returns {[number, number, number]} camera position for a view */
export function eyeOf(v) {
  const c = Math.cos(v.pitch) * v.distance;
  return [v.x + Math.sin(v.yaw) * c, v.y + Math.sin(v.pitch) * v.distance, v.z + Math.cos(v.yaw) * c];
}

/**
 * Where the ray through a screen point meets the level plane at height y. Rays near or above the
 * horizon are bent down a little, so there is always an answer.
 * @param {{x, y, z, yaw, pitch, distance}} v
 * @param {{width, height, fov}} lens  fov in degrees, up and down
 */
export function pointUnder(v, { width, height, fov }, px, py, y) {
  const eye = eyeOf(v), half = Math.tan((fov * Math.PI) / 360), sy = Math.sin(v.yaw), cy = Math.cos(v.yaw), sp = Math.sin(v.pitch), cp = Math.cos(v.pitch);
  const a = ((px / width) * 2 - 1) * half * (width / height), b = (1 - (py / height) * 2) * half;
  // Forward + right·a + up·b
  const dx = -sy * cp + cy * a - sy * sp * b, dz = -cy * cp - sy * a - cy * sp * b;
  const dy = Math.min(-0.16, -sp + cp * b), t = Math.max(0, (y - eye[1]) / dy);
  return { x: eye[0] + dx * t, y, z: eye[2] + dz * t };
}

export function limitView(v) {
  return {
    x: clampX(v.x), y: clamp(v.y, 0, 30), z: clampZ(v.z), yaw: v.yaw,
    pitch: clamp(v.pitch, CAMERA.pitch.min, CAMERA.pitch.max), distance: clamp(v.distance, CAMERA.distance.min, CAMERA.distance.max),
  };
}

/** Extra pitch that lifts the eye over any furniture standing between it and what it looks at. */
export function liftOver(v) {
  for (let extra = 0; extra < 1.45; extra += 0.07) {
    const pitch = Math.min(CAMERA.pitch.max, v.pitch + extra), [x, y, z] = eyeOf({ ...v, pitch });
    if (rayToSolid([v.x, v.y + 0.6, v.z], [x - v.x, y - v.y - 0.6, z - v.z], 1, 0.3) === Infinity) return pitch - v.pitch;
    if (pitch === CAMERA.pitch.max) break;
  }
  return 0;
}

export function createRig(view) {
  let live = limitView(view), goal = { ...live }, lift = 0;
  const seen = () => ({ ...live, pitch: Math.min(CAMERA.pitch.max, live.pitch + lift) });
  return {
    get view() { return live; },
    get goal() { return goal; },
    get eye() { return eyeOf(seen()); },
    get target() { return [live.x, live.y, live.z]; },
    get distance() { return live.distance; },
    aim(next) { goal = limitView({ ...goal, ...next }); goal.yaw = turnTo(live.yaw, goal.yaw); },
    /** Jumps there at once: a film cut. */
    cut(next) { goal = limitView({ ...goal, ...next }); live = { ...goal }; lift = liftOver(live); },
    orbit(dYaw, dPitch) { goal = limitView({ ...goal, yaw: goal.yaw + dYaw, pitch: goal.pitch + dPitch }); },
    /** Turns about a spot in the room instead of the middle of the view. */
    orbitAbout(dYaw, { x, z }) {
      const c = Math.cos(dYaw), s = Math.sin(dYaw), ax = goal.x - x, az = goal.z - z;
      goal = limitView({ ...goal, yaw: goal.yaw + dYaw, x: x + ax * c + az * s, z: z - ax * s + az * c });
    },
    /** The spot under a finger, seen from where the camera is heading. */
    under: (lens, px, py, y = goal.y) => pointUnder({ ...goal, pitch: Math.min(CAMERA.pitch.max, goal.pitch + lift) }, lens, px, py, y),
    /** Slides the view until `held` is under the finger again. */
    carry(held, lens, px, py) {
      const p = this.under(lens, px, py, held.y), cap = goal.distance * 0.6;
      goal = limitView({ ...goal, x: goal.x + clamp(held.x - p.x, -cap, cap), z: goal.z + clamp(held.z - p.z, -cap, cap) });
    },
    /**
     * After a slide the view may be centred on a different surface, such as a tabletop. Makes that
     * surface the thing looked at without moving the picture. `find(eye, direction)` gives the spot.
     */
    settle(find) {
      const v = { ...goal, pitch: Math.min(CAMERA.pitch.max, goal.pitch + lift) }, eye = eyeOf(v);
      const d = [v.x - eye[0], v.y - eye[1], v.z - eye[2]], hit = find(eye, d);
      if (!hit || Math.abs(hit.y - goal.y) < 0.1) return;
      const distance = Math.hypot(hit.x - eye[0], hit.y - eye[1], hit.z - eye[2]);
      if (distance < CAMERA.distance.min || distance > CAMERA.distance.max) return;
      goal = limitView({ ...hit, yaw: v.yaw, pitch: v.pitch, distance });
      live = { ...goal };
      lift = 0;
    },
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
      lift += (liftOver(live) - lift) * ease(dt, 0.14);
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
  // Everything is worked out on the level the build stands on.
  const base = Math.max(0, Math.min(...points.map((q) => q[1])));
  for (const yaw of yaws) {
    const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // Screen axes for this angle: right, up, and towards the camera.
    const on = points.map(([x, h, z]) => [x, h - base, z]).map(([x, y, z]) => [x * c - z * s, y * cp - (x * s + z * c) * sp, y * sp + (x * s + z * c) * cp]);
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
    best = { x: mx * c + f * s, y: base, z: -mx * s + f * c, yaw, pitch, distance: distance + (up * cp) / sp };
  }
  return limitView(best);
}
