/** Reads a Standard MIDI File. Pure. */
export const isMidi = (bytes) => startOf(bytes) >= 0;
/** Some .mid files are wrapped in a RIFF header, so the real start may be a little way in. */
function startOf(bytes) {
  for (let i = 0; i <= Math.min(64, bytes.length - 14); i++) if (bytes[i] === 0x4d && bytes[i + 1] === 0x54 && bytes[i + 2] === 0x68 && bytes[i + 3] === 0x64) return i;
  return -1;
}
const DRUMS = 9;

/**
 * @param {Uint8Array} bytes
 * @returns {{parts: {name: string, notes: {midi: number, at: number, length: number, loud: number}[]}[], seconds: number}}
 *   one part for each track and channel that has notes, without drums; times in seconds
 */
export function readMidi(bytes) {
  let p = startOf(bytes); if (p < 0) throw new Error('This isn’t a MIDI file.');
  const u16 = () => { const v = (bytes[p] << 8) | bytes[p + 1]; p += 2; return v; }, u32 = () => u16() * 65536 + u16();
  p += 4; const head = p + 4 + u32(); u16(); const tracks = u16(), division = u16(); p = head;
  const tempos = [{ tick: 0, us: 500000 }], raw = new Map(), names = [];
  for (let track = 0; track < tracks && p + 8 <= bytes.length; track++) {
    const kind = String.fromCharCode(...bytes.subarray(p, p + 4)); p += 4;
    const size = u32(), end = Math.min(bytes.length, p + size);
    if (kind !== 'MTrk') { p = end; track--; continue; }
    const number = () => { let v = 0, b; do { b = bytes[p++]; v = v * 128 + (b & 127); } while (b & 128 && p < end); return v; };
    const open = new Map(); let tick = 0, status = 0;
    const close = (key) => { const n = open.get(key)?.shift(); if (n) n.end = tick; };
    while (p < end) {
      tick += number(); if (p >= end) break;
      if (bytes[p] & 128) status = bytes[p++];
      if (status === 0xff) {
        const type = bytes[p++], length = number();
        if (type === 0x51 && length === 3) tempos.push({ tick, us: (bytes[p] << 16) | (bytes[p + 1] << 8) | bytes[p + 2] });
        if (type === 0x03 && !names[track]) names[track] = new TextDecoder().decode(bytes.subarray(p, Math.min(end, p + length))).replace(/[\0-\x1f]/g, '').trim();
        p += length; if (type === 0x2f) break; continue;
      }
      if (status === 0xf0 || status === 0xf7) { p += number(); continue; }
      if (status < 128) { p++; continue; }
      const type = status >> 4, channel = status & 15, a = bytes[p++], b = type === 12 || type === 13 ? 0 : bytes[p++], key = channel * 128 + a;
      if (type === 9 && b > 0) {
        const note = { midi: a, tick, end: null, loud: b / 127 }, part = `${track}:${channel}`;
        if (channel !== DRUMS) { if (!raw.has(part)) raw.set(part, []); raw.get(part).push(note); }
        if (!open.has(key)) open.set(key, []); open.get(key).push(note);
      } else if (type === 8 || type === 9) close(key);
    }
    for (const list of open.values()) for (const n of list) n.end = tick;
    p = end;
  }
  const time = clock(tempos, division);
  const parts = [...raw].map(([key, notes], i) => {
    const [track, channel] = key.split(':').map(Number), shared = [...raw.keys()].filter((k) => k.startsWith(`${track}:`)).length > 1;
    return { name: (names[track] || `Part ${i + 1}`) + (shared && names[track] ? ` (${channel + 1})` : ''),
      notes: notes.map((n) => ({ midi: n.midi, at: time(n.tick), length: time(n.end) - time(n.tick), loud: n.loud })).filter((n) => n.length > 0).sort((x, y) => x.at - y.at) };
  }).filter((part) => part.notes.length);
  if (!parts.length) throw new Error('This MIDI file has no notes to play.');
  return { parts, seconds: parts.reduce((top, part) => part.notes.reduce((t, n) => Math.max(t, n.at + n.length), top), 0) };
}

/** Ticks to seconds, through every change of tempo. */
function clock(tempos, division) {
  if (division & 0x8000) { const perSecond = (256 - (division >> 8)) * (division & 255); return (tick) => tick / perSecond; }
  const list = []; let at = 0, last = null;
  for (const t of tempos.map((t, i) => ({ ...t, i })).sort((a, b) => a.tick - b.tick || a.i - b.i)) {
    if (last) at += ((t.tick - last.tick) * last.us) / 1e6 / (division || 480);
    list.push(last = { ...t, at });
  }
  return (tick) => { const t = list.findLast((x) => x.tick <= tick); return t.at + ((tick - t.tick) * t.us) / 1e6 / (division || 480); };
}
