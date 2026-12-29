/**
 * A short sound clip of a piece. It is worked out offline, not recorded, so a busy phone can't make it
 * stutter and Safari's recorder (WebKit bug 299164) isn't involved.
 */
import { CLIP } from '../config.js';
import { notesBetween } from '../play/sequence.js';
import { shapeOf } from '../play/shape.js';
import { startAt, tickAt, timeOf } from '../play/transport.js';
import { createDesk } from './desk.js';

/** 16-bit WAV. Pure. @param {Float32Array[]} channels @returns {ArrayBuffer} */
export function toWav(channels, rate) {
  const n = channels[0].length, wide = channels.length, bytes = n * wide * 2, view = new DataView(new ArrayBuffer(44 + bytes));
  const text = (at, s) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + bytes, true); text(8, 'WAVEfmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, wide, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate * wide * 2, true); view.setUint16(32, wide * 2, true); view.setUint16(34, 16, true); text(36, 'data'); view.setUint32(40, bytes, true);
  for (let i = 0, at = 44; i < n; i++) for (const c of channels) { view.setInt16(at, Math.round(Math.max(-1, Math.min(1, c[i])) * 32767), true); at += 2; }
  return view.buffer;
}

/** @returns {Promise<AudioBuffer>} the piece from a tick on, with a fade at both ends */
export function renderPiece(piece, bank, { from = 0, hour = 12, seconds = CLIP.seconds, tail = CLIP.tail, rate = CLIP.rate } = {}) {
  const total = seconds + tail, ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, Math.round(total * rate), rate);
  const desk = createDesk(ctx, bank), t = startAt(from, 0.05, piece.tempo), layers = new Map([...piece.rings, ...piece.pebbles].map((l) => [l.id, l]));
  desk.set(piece, shapeOf(piece, hour), 0.001);
  desk.plan([[0, 0], [1, 0.06], [1, seconds - 1], [0, total]]);
  for (const n of notesBetween(piece, from, tickAt(t, seconds))) desk.play(n, timeOf(t, n.tick), layers.get(n.id));
  return ctx.startRendering();
}
export const clipFile = (audio, name) => new File([toWav([0, 1].map((c) => audio.getChannelData(c)), audio.sampleRate)], name, { type: 'audio/wav' });
