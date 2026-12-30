/** Free play: any tune, any number of circles. */
import { MAX_CIRCLES } from '../config.js';
import { SLIDER, circlesAt, sliderAt } from '../wave/scale.js';
import { el } from '../../../../shared/js/dom.js';

/** Circle count with a slider and single steps. `update` shows a new count without rebuilding the controls. */
export function circleControl({ count, onCount }) {
  const slider = el('input', { attrs: { type: 'range', min: 0, max: SLIDER, step: 0.5, value: sliderAt(count, MAX_CIRCLES), 'aria-label': 'Number of circles' }, on: { input: () => set(circlesAt(Number(slider.value), MAX_CIRCLES), true) } });
  const step = (by, text, label) => el('button', { class: 'step', text, attrs: { type: 'button', 'aria-label': label }, on: { click: () => set(Math.max(1, Math.min(MAX_CIRCLES, count + by))) } });
  function set(next, sliding) { if (next === count) return; count = next; if (!sliding) slider.value = sliderAt(count, MAX_CIRCLES); slider.setAttribute('aria-valuetext', `${count} circles`); onCount(count); }
  slider.setAttribute('aria-valuetext', `${count} circles`);
  return el('div', { class: 'circles' }, [step(-1, '−', 'One circle fewer'), slider, step(1, '+', 'One circle more')]);
}

/** @param {{groups: {name: string, tunes: object[]}[], spun: object, count: number, notes: boolean, onTune: Function, onCount: Function, onNotes: Function}} p */
export function exploreScreen({ groups, spun, count, notes, onTune, onCount, onNotes }) {
  const { tune } = spun, read = el('p', { class: 'read', attrs: { role: 'status' } });
  const show = (n) => { read.replaceChildren(el('strong', { text: `${n} ${n === 1 ? 'circle' : 'circles'}` }), `, ${spun.right(n)} of ${tune.notes.length} notes in tune`); };
  show(count);
  const pick = el('select', { attrs: { id: 'tune' }, on: { change: () => onTune(pick.value) } }, groups.filter((g) => g.tunes.length).map((g) =>
    el('optgroup', { attrs: { label: g.name } }, g.tunes.map((t) => el('option', { text: t.title, attrs: { value: t.id, ...(t.id === tune.id ? { selected: '' } : {}) } })))));
  const box = el('input', { attrs: { type: 'checkbox', ...(notes ? { checked: '' } : {}) }, on: { change: () => onNotes(box.checked) } });
  return el('div', { class: 'explore' }, [
    el('label', { class: 'field', attrs: { for: 'tune' } }, [el('span', { class: 'field__name', text: 'Tune' }), pick]),
    el('p', { class: 'by', text: tune.by }), tune.clue ? el('p', { class: 'clue', text: tune.clue }) : false,
    read, circleControl({ count, onCount: (n) => { show(n); onCount(n); } }),
    el('label', { class: 'check' }, [box, 'Show the real notes']),
  ]);
}
