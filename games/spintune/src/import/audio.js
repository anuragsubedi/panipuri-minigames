/** Turns a stretch of a recording into notes with Spotify's Basic Pitch, on this device. The library loads only here. */
import { IMPORT } from '../config.js';

/** @param {ArrayBuffer} bytes @returns {Promise<{data: Float32Array, rate: number, seconds: number}>} one channel at 22,050 Hz */
export async function decode(bytes) {
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext, { rate } = IMPORT;
  let audio;
  const read = (ctx) => new Promise((ok, no) => { ctx.decodeAudioData(bytes.slice(0), ok, no)?.catch?.(no); });
  try { audio = await read(new Offline(1, 1, rate)); }
  catch { try { audio = await read(new Offline(1, 1, 44100)); } catch { throw new Error('This browser can’t read that file. Try an MP3, M4A or WAV.'); } }
  const data = new Float32Array(audio.length);
  for (let c = 0; c < audio.numberOfChannels; c++) { const from = audio.getChannelData(c); for (let i = 0; i < data.length; i++) data[i] += from[i] / audio.numberOfChannels; }
  return { data: audio.sampleRate === rate ? data : await resample(Offline, data, audio.sampleRate, rate), rate, seconds: audio.duration };
}
async function resample(Offline, data, from, to) {
  const ctx = new Offline(1, Math.ceil((data.length * to) / from), to), buffer = ctx.createBuffer(1, data.length, from), source = ctx.createBufferSource();
  buffer.getChannelData(0).set(data); source.buffer = buffer; source.connect(ctx.destination); source.start();
  return (await ctx.startRendering()).getChannelData(0);
}

let worker = null;
const stop = () => { worker?.terminate(); worker = null; };
function ask(message, progress) {
  return new Promise((ok, no) => {
    worker ??= new Worker(new URL(IMPORT.worker, import.meta.url), { type: 'module' });
    const fail = (kind) => { stop(); no(new Error(kind)); };
    worker.onerror = () => fail('load');
    worker.onmessage = ({ data }) => { if (data.failed) fail(data.failed); else if (data.notes) ok(data.notes); else progress(data.done); };
    worker.postMessage(message);
  });
}

/** Gives up on the recording being listened to. */
export const stopListening = stop;

/** @param {(done: number) => void} progress 0 to 1 @returns {Promise<{midi: number, at: number, length: number, loud: number}[]>} times from `from` */
export async function notesIn({ data, rate }, from, length, progress) {
  // A little of what comes before helps it hear the first note begin. Before the recording there is silence.
  const { lead, onset, frame, frames } = IMPORT, first = Math.floor((from - lead) * rate), part = new Float32Array(Math.floor((lead + length) * rate));
  part.set(data.subarray(Math.max(0, first), Math.max(0, first + part.length)), Math.max(0, -first));
  if (part.every((v) => Math.abs(v) < 0.001)) return [];
  const files = { library: new URL(IMPORT.library, import.meta.url).href, model: new URL(IMPORT.model, import.meta.url).href };
  const listen = (plain) => ask({ part, onset, frame, frames, files: { ...files, plain } }, progress);
  let notes;
  try { notes = await listen(false); } catch (e) {
    if (e.message === 'load') throw new Error('The note finder didn’t load. Check your connection and try again.');
    // Some graphics chips can't run the model, so try once more without.
    try { notes = await listen(true); } catch { throw new Error('That didn’t work on this device. Try a shorter part, or a MIDI file.'); }
  }
  return notes.map((n) => ({ ...n, at: n.at - lead })).filter((n) => n.at > -0.1).map((n) => ({ ...n, at: Math.max(0, n.at) })).sort((a, b) => a.at - b.at);
}
