/** Runs the physics off the main thread, so the camera and buttons stay smooth however busy it gets. */
import { PHYSICS } from '../config.js';
import * as RAPIER from '../../vendor/rapier.js';
import { createRunner } from './runner.js';

const ready = RAPIER.init();
let runner = null;

onmessage = async ({ data }) => {
  await ready;
  if (data.type === 'start') { runner?.dispose(); runner = createRunner(RAPIER, data.packed, data.pushes); postMessage({ type: 'started', id: data.id }); }
  else if (data.type === 'stop') { runner?.dispose(); runner = null; }
  else if (!runner) return;
  else if (data.type === 'push') runner.push(data.i, data.dir);
  else if (data.type === 'advance') {
    const out = runner.advance(Math.min(data.dt, PHYSICS.maxFrame * 2), 24);
    postMessage({ type: 'frame', id: data.id, ...out }, [out.poses.buffer, out.falls.buffer, out.knocks.buffer]);
  }
};
ready.then(() => postMessage({ type: 'ready' }), () => postMessage({ type: 'failed' }));
