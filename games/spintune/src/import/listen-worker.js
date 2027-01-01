/**
 * Runs Basic Pitch away from the page, so that the page never freezes. It stands alone: the page tells it
 * where the library and the model are, and gets notes back.
 */
// The library asks `window` how big the screen is, to decide how much graphics memory to use. Workers have no window.
self.window ??= self; self.screen ??= { width: 1024, height: 768 }; self.devicePixelRatio ??= 1;

let tools = null;
async function open({ library, model, plain }) {
  const lib = await import(library);
  // The graphics chip is much faster. The plain processor always works.
  let ready = false; if (!plain) try { ready = await lib.setBackend('webgl'); } catch { /* No graphics here. */ }
  if (!ready) await lib.setBackend('cpu');
  await lib.ready();
  const pitch = new lib.BasicPitch(model); await pitch.model;
  return { lib, pitch };
}
self.onmessage = async ({ data: { part, files, onset, frame, frames: shortest } }) => {
  try {
    tools ??= await open(files);
  } catch (e) { self.postMessage({ failed: 'load', detail: String(e) }); return; }
  try {
    const { lib, pitch } = tools, frames = [], onsets = [];
    await pitch.evaluateModel(part, (f, o) => { frames.push(...f); onsets.push(...o); }, (done) => self.postMessage({ done }));
    const notes = lib.noteFramesToTime(lib.outputToNotesPoly(frames, onsets, onset, frame, shortest));
    self.postMessage({ backend: lib.getBackend(), notes: notes.map((n) => ({ midi: n.pitchMidi, at: n.startTimeSeconds, length: n.durationSeconds, loud: n.amplitude })) });
  } catch (e) { self.postMessage({ failed: 'listen', detail: String(e) }); }
};
