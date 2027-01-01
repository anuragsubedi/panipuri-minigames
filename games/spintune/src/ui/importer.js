/** Choose the part of a file to keep, hear it, name it and save it. */
import { IMPORT } from '../config.js';
import { overview } from './overview.js';
import { el } from '../../../../shared/js/dom.js';

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * @param {{draft: object, bars: Function, on: {start: Function, length: Function, part: Function, clip: Function, convert: Function, save: Function, cancel: Function}}} p
 *   draft: {kind: 'midi' | 'audio', title, seconds, start, length, parts, part, loop, busy, note, clipping}
 */
export function importScreen({ draft, bars, on }) {
  const audio = draft.kind === 'audio', name = el('input', { attrs: { type: 'text', id: 'name', maxlength: IMPORT.titleLength, value: draft.title, autocomplete: 'off' }, on: { input: () => { draft.title = name.value; save.disabled = !ready(); } } });
  const strip = overview({ seconds: draft.seconds, bars, start: draft.start, length: draft.length, onStart: (s) => { start.value = s; slide(); } });
  const start = el('input', { attrs: { type: 'range', id: 'start', min: 0, max: Math.max(0, draft.seconds - IMPORT.shortest), step: 0.1, value: draft.start }, on: { input: () => slide() } });
  const length = el('input', { attrs: { type: 'range', id: 'length', min: Math.min(IMPORT.shortest, draft.seconds), max: Math.min(IMPORT.longest, draft.seconds), step: 0.5, value: draft.length }, on: { input: () => { on.length(Number(length.value)); refresh(); } } });
  const startText = el('output'), lengthText = el('output'), note = el('p', { class: 'message message--calm', attrs: { role: 'status' } });
  const save = el('button', { class: 'btn btn--primary', text: 'Save and open', attrs: { type: 'button' }, on: { click: on.save } });
  const clip = el('button', { class: 'btn btn--ghost', attrs: { type: 'button' }, on: { click: on.clip } });
  const convert = el('button', { class: 'btn btn--primary', attrs: { type: 'button' }, on: { click: on.convert } });
  const after = el('div', { class: 'after' }, [el('p', { class: 'read' }), el('label', { class: 'field', attrs: { for: 'name' } }, [el('span', { class: 'field__name', text: 'Name' }), name])]);
  const ready = () => Boolean(draft.loop && draft.title.trim() && draft.busy === null);
  const slide = () => { on.start(Number(start.value)); refresh(); };
  function refresh() {
    strip.show(draft.start, draft.length); start.value = draft.start; length.value = draft.length;
    startText.textContent = clock(draft.start); lengthText.textContent = `${draft.length} s`;
    note.textContent = draft.note; note.hidden = !draft.note; after.hidden = !draft.loop;
    after.firstChild.textContent = draft.loop ? `${draft.loop.notes.length} notes. Press play to hear them.` : '';
    save.disabled = !ready(); save.hidden = audio && !draft.loop; clip.textContent = draft.clipping ? 'Stop' : 'Hear this part';
    convert.hidden = Boolean(draft.loop); convert.disabled = draft.busy !== null; convert.textContent = draft.busy === null ? 'Turn into circles' : draft.busy;
    for (const c of [start, length, clip]) c.disabled = draft.busy !== null; strip.node.inert = draft.busy !== null;
  }
  const part = draft.parts?.length > 1 && el('label', { class: 'field', attrs: { for: 'part' } }, [el('span', { class: 'field__name', text: 'Part' }),
    el('select', { class: 'pick', attrs: { id: 'part' }, on: { change: (e) => { on.part(Number(e.target.value)); refresh(); } } }, draft.parts.map((p, i) => el('option', { text: p.name, attrs: { value: i, ...(i === draft.part ? { selected: '' } : {}) } })))]);
  const node = el('div', { class: 'import' }, [
    el('div', { class: 'import__head' }, [el('h1', { class: 'title', text: 'Pick the best part' }), el('button', { class: 'quiet', text: 'Cancel', attrs: { type: 'button' }, on: { click: on.cancel } })]),
    strip.node,
    el('div', { class: 'sliders' }, [
      el('label', { attrs: { for: 'start' } }, [el('span', {}, ['Start ', startText]), start]), el('label', { attrs: { for: 'length' } }, [el('span', {}, ['Length ', lengthText]), length]),
    ]),
    part, note, after,
    el('div', { class: 'pair' }, audio ? [convert, save, clip] : [save]),
  ]);
  refresh();
  return { node, refresh };
}
