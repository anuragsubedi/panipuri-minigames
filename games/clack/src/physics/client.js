/** The page's side of the physics: starts a run, asks for the next slice of time, hands back what moved. */
import { PHYSICS } from '../config.js';
import { packScene, startPoses } from './world.js';

/** What the worker loads. It can't see the page's import map, so it asks for these without a version. */
const WORKER_FILES = ['./worker.js', './runner.js', './world.js', '../config.js', '../room.js', '../layout/math.js', '../../vendor/rapier.js'];
const CHECKED = 'panipuri:clack:worker';

/**
 * After an update, refreshes the worker's files and makes sure they are the ones this page was built with.
 * @returns {Promise<boolean>} false: they aren't, so run the physics on the page instead
 */
async function sameBuild() {
  const build = document.querySelector('meta[name=build]')?.content;
  try {
    if (!build || !import.meta.resolve || !crypto.subtle || localStorage.getItem(CHECKED) === build) return true;
    const same = await Promise.all(WORKER_FILES.map(async (file) => {
      const wanted = import.meta.resolve(file).split('?v=')[1], url = new URL(file, import.meta.url);
      if (!wanted) return true;
      const digest = await crypto.subtle.digest('SHA-256', await (await fetch(url, { cache: 'no-cache' })).arrayBuffer());
      return Array.from(new Uint8Array(digest, 0, 5), (b) => b.toString(16).padStart(2, '0')).join('') === wanted;
    }));
    if (!same.every(Boolean)) return false;
    localStorage.setItem(CHECKED, build);
  } catch { /* Offline or storage off: use what's here. */ }
  return true;
}

/** A worker that behaves the same whether it is a real one or, where those fail, the page itself. */
async function openPort() {
  const same = await sameBuild();
  const local = async () => {
    const RAPIER = await import('../../vendor/rapier.js');
    await RAPIER.init();
    const { createRunner } = await import('./runner.js');
    let runner = null;
    const port = {
      postMessage(m) {
        if (m.type === 'start') { runner?.dispose(); runner = createRunner(RAPIER, m.packed, m.pushes); port.onmessage({ data: { type: 'started', id: m.id } }); }
        else if (m.type === 'stop') { runner?.dispose(); runner = null; }
        else if (m.type === 'push') runner?.push(m.i, m.dir);
        else if (runner) { const out = runner.advance(m.dt, 13); queueMicrotask(() => port.onmessage({ data: { type: 'frame', id: m.id, ...out } })); }
      },
    };
    return port;
  };
  return new Promise((resolve, reject) => {
    let worker;
    const fall = () => { worker?.terminate(); local().then(resolve, reject); };
    if (!same) { fall(); return; }
    try { worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); } catch { fall(); return; }
    worker.onerror = fall;
    worker.onmessage = ({ data }) => { if (data.type === 'ready') { worker.onerror = null; resolve(worker); } else if (data.type === 'failed') fall(); };
  });
}

let port = null, runs = 0;
/** Fetches the physics engine. Safe to call early and often. */
export function loadPhysics() {
  port ??= openPort().catch((e) => { port = null; throw e; });
  return port;
}

/**
 * Starts a run.
 * @param {object} scene expanded layout
 * @param {{i: number, dir: number}[]} pushes
 */
export async function startRun(scene, pushes) {
  const pipe = await loadPhysics(), id = ++runs;
  const packed = packScene(scene), start = startPoses(packed);
  const n = scene.dominoes.length, total = n + scene.balls.length;
  let busy = true, owed = 0, arrived = [], open = true;
  const run = {
    n, total, start, now: start.slice(), toppled: new Uint8Array(total),
    count: 0, awake: 0, bodies: 0, time: 0, settled: false, coarse: false, ms: 0,
    push(i, dir) { run.settled = false; pipe.postMessage({ type: 'push', i, dir }); },
    /** Asks for `dt` more seconds. While a slice is still being worked out, time is owed, up to a limit. */
    advance(dt) {
      owed = Math.min(owed + dt, PHYSICS.maxFrame);
      if (busy || owed <= 0) return;
      busy = true;
      pipe.postMessage({ type: 'advance', id, dt: owed });
      owed = 0;
    },
    /** @returns {object[]} slices that arrived since the last call */
    take() { const list = arrived; arrived = []; return list; },
    dispose() { open = false; pipe.postMessage({ type: 'stop' }); },
  };
  pipe.onmessage = ({ data }) => {
    if (data.id !== id || !open) return;
    busy = false;
    if (data.type !== 'frame') return;
    for (const key of ['count', 'awake', 'bodies', 'time', 'settled', 'coarse', 'ms']) run[key] = data[key];
    for (let k = 0; k < data.poses.length; k += 8) run.now.set(data.poses.subarray(k + 1, k + 8), data.poses[k] * 7);
    for (let k = 0; k < data.falls.length; k += 5) run.toppled[data.falls[k]] = 1;
    arrived.push(data);
  };
  pipe.postMessage({ type: 'start', id, packed, pushes });
  return run;
}
