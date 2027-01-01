/** Takes a file from being opened to being saved as a tune. Knows nothing about the page: it reports through callbacks. */
import { IMPORT } from '../config.js';
import { decode, notesIn, stopListening } from './audio.js';
import { isMidi, readMidi } from './midi.js';
import { likelyPart, oneLine } from './melody.js';
import { cutLoop } from './stretch.js';

/**
 * @param {{player: object, onMessage: (text: string) => void, onDraft: () => void, onLoop: (loop: object | null, play: boolean) => void, onRefresh: () => void, onRebuild: () => void, onSave: (tune: object) => string, onCancel: () => void}} on
 *   onSave returns why the tune couldn't be kept, or nothing
 */
export function createDrafting({ player, onMessage, onDraft, onLoop, onRefresh, onRebuild, onSave, onCancel }) {
  let draft = null, job = 0, soon = 0;
  const fail = (text) => { job++; draft = null; onMessage(text); };
  const useLoop = (loop, play = false) => { draft.loop = loop; onLoop(loop, play); };
  function recut() { const loop = cutLoop(draft.line, draft.start, draft.length, IMPORT); draft.note = loop ? '' : 'There aren’t enough notes here. Move the start, or make it longer.'; useLoop(loop); }
  function usePart(i) { draft.part = i; draft.line = oneLine(draft.parts[i].notes); draft.start = Math.min(draft.line[0]?.at ?? 0, Math.max(0, draft.seconds - IMPORT.shortest)); recut(); }

  const api = {
    get draft() { return draft; },
    async open(file) {
      const mine = ++job; draft = null;
      if (file.size > IMPORT.maxBytes) { fail('That file is too big. Try one under 80 MB.'); return; }
      const title = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim().slice(0, IMPORT.titleLength), base = { title, start: 0, length: IMPORT.seconds, loop: null, busy: null, note: '', clipping: false };
      onMessage('Reading the file…');
      try {
        const bytes = await file.arrayBuffer(); if (job !== mine) return;
        if (isMidi(new Uint8Array(bytes))) {
          const { parts, seconds } = readMidi(new Uint8Array(bytes)), part = likelyPart(parts, seconds);
          draft = { ...base, kind: 'midi', parts, part, seconds: Math.max(1, seconds), line: null }; draft.length = Math.min(draft.length, draft.seconds); onDraft(); usePart(part); onRebuild();
        } else {
          const sound = await decode(bytes); if (job !== mine) return;
          if (sound.seconds < 2) throw new Error('That recording is too short. It needs at least two seconds.');
          draft = { ...base, kind: 'audio', sound, seconds: sound.seconds, length: Math.min(IMPORT.seconds, Math.floor(sound.seconds * 2) / 2), note: 'Move the window to the part people would know. One clear voice or instrument works best. A full band comes out rough.' }; onDraft();
        }
      } catch (e) { if (job === mine) fail(e.message || 'That file couldn’t be read.'); }
    },
    /** Marks for the strip that shows the whole file, all 0 to 1. */
    bars(columns) {
      if (draft.kind === 'midi') {
        const { notes } = draft.parts[draft.part], pitches = notes.map((n) => n.midi), low = Math.min(...pitches), span = Math.max(6, Math.max(...pitches) - low), step = Math.max(1, Math.ceil(notes.length / columns / 2));
        return notes.filter((_, i) => i % step === 0).map((n) => ({ x: n.at / draft.seconds, low: (n.midi - low) / span - 0.04, high: (n.midi - low) / span + 0.04 }));
      }
      const { data } = draft.sound, size = data.length / columns, out = []; let most = 0.001;
      for (let c = 0; c < columns; c++) { let top = 0; const end = Math.floor((c + 1) * size); for (let i = Math.floor(c * size); i < end; i += 8) top = Math.max(top, Math.abs(data[i])); most = Math.max(most, top); out.push(top); }
      return out.map((v, c) => ({ x: c / columns, low: 0.5 - v / most / 2, high: 0.5 + v / most / 2 }));
    },
    start(s) { draft.start = s; api.moved(); }, length(s) { draft.length = s; draft.start = Math.min(draft.start, Math.max(0, draft.seconds - s)); api.moved(); },
    moved() {
      player.endClip();
      if (draft.kind === 'audio') { if (draft.loop) useLoop(null); draft.note = ''; return; }
      clearTimeout(soon); soon = setTimeout(() => { if (draft?.kind === 'midi') { recut(); onRefresh(); } }, 120);
    },
    part(i) { usePart(i); onRebuild(); },
    clip() { if (player.clipping) player.endClip(); else player.clip(draft.sound, draft.start, draft.length); },
    async convert() {
      player.endClip(); const mine = ++job, own = draft; own.busy = 'Getting ready…'; own.note = ''; onRefresh();
      try {
        const notes = await notesIn(own.sound, own.start, own.length, (done) => { if (job === mine) { own.busy = `Listening… ${Math.round(done * 100)}%`; onRefresh(); } }); if (job !== mine) return;
        own.busy = null; const loop = cutLoop(oneLine(notes), 0, own.length, IMPORT); own.note = loop ? '' : 'No clear tune was found here. Try another part.'; useLoop(loop, true);
      } catch (e) { if (job !== mine) return; own.busy = null; own.note = e.message; }
      onRefresh();
    },
    save() { const problem = onSave({ id: `mine-${Date.now().toString(36)}`, pack: 'mine', title: draft.title.trim(), by: 'Your tune', clue: '', ...draft.loop }); if (problem) { draft.note = problem; onRefresh(); } },
    cancel() { onCancel(); },
    drop() { if (!draft && !job) return; job++; if (draft?.busy) stopListening(); player.endClip(); draft = null; },
  };
  return api;
}
