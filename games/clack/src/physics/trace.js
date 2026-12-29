/** Remembers how a run went: where balls and dropped dominoes travelled, and where things ended up. Pure. */
import { TRACE } from '../config.js';

/**
 * @param {{dominoes: object[], balls: object[]}} built what was standing when the run began
 */
export function createTrace(built) {
  const paths = new Map(), n = built.dominoes.length;
  return {
    /** @param {Float32Array} poses id, x, y, z, quaternion for each body that moved */
    feed(poses) {
      for (let k = 0; k < poses.length; k += 8) {
        const i = poses[k], x = poses[k + 1], y = poses[k + 2], z = poses[k + 3];
        let path = paths.get(i);
        if (!path) {
          // Balls always; dominoes only once they drop off something.
          if (i < n && (paths.size >= TRACE.paths || built.dominoes[i].y - y < TRACE.drop)) continue;
          paths.set(i, path = []);
        }
        const last = path[path.length - 1];
        if (path.length < TRACE.points && (!last || Math.hypot(x - last[0], y - last[1], z - last[2]) > TRACE.step)) path.push([x, y, z]);
      }
    },
    /**
     * @param {Float32Array} now   final poses, 7 numbers each
     * @param {Float32Array} start where they stood
     * @returns {{paths, ends, dominoes, balls}} `ends` are landing spots; only dominoes that left their place are kept
     */
    finish(now, start) {
      const far = [], ends = [];
      for (let i = 0; i < n; i++) {
        const k = i * 7, away = Math.hypot(now[k] - start[k], now[k + 1] - start[k + 1], now[k + 2] - start[k + 2]);
        if (away > TRACE.away * built.dominoes[i].s) far.push([away, i]);
      }
      if (far.length > TRACE.ghosts) far.sort((a, b) => b[0] - a[0]);
      const pose = (i) => Array.from(now.subarray(i * 7, i * 7 + 7));
      const dominoes = far.slice(0, TRACE.ghosts).map(([, i]) => ({ ...built.dominoes[i], pose: pose(i) }));
      const balls = built.balls.map((b, j) => ({ r: b.r, color: b.color, pose: pose(n + j) })).filter((_, j) => paths.get(n + j)?.length > 1);
      for (const [i, path] of paths) if (path.length > 1) ends.push({ at: pose(i).slice(0, 3), ball: i >= n });
      return { paths: [...paths.values()].filter((p) => p.length > 1), ends, dominoes, balls };
    },
  };
}
