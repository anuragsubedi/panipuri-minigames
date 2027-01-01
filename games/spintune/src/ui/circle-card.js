/** What one circle does, and a way to hear the tune without it. */
import { el } from '../../../../shared/js/dom.js';
import { icon } from './icons.js';

const times = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);

/** @param {{spun: object, count: number, picked: number | null, out: Set<number>}} s @param {{onOut: () => void, onAdd: () => void, onClose: () => void}} on @returns {HTMLElement} */
export function circleCard({ spun, count, picked, out }, { onOut, onAdd, onClose }) {
  if (!picked) return el('p', { class: 'hint', text: 'Tap a bar or a circle to see what it does.' });
  const size = spun.whole.r[picked - 1], text = size < 0.05 ? 'less than a tenth of a semitone' : `up to ${size.toFixed(1)} semitones`, on = picked <= count;
  return el('div', { class: 'about' }, [
    el('div', { class: 'head' }, [el('h2', { class: 'about__name', text: `Circle ${picked}` }), el('button', { class: 'round', attrs: { type: 'button', 'aria-label': 'Stop looking at this circle' }, on: { click: onClose } }, [icon('close')])]),
    el('p', { text: `Turns ${times(picked)} in each loop and moves the pitch ${text} up and down.` }),
    on ? el('button', { class: 'btn btn--ghost', text: out.has(picked) ? 'Put it back' : 'Leave it out', attrs: { type: 'button' }, on: { click: onOut } })
      : el('button', { class: 'btn btn--ghost', text: `Add circles up to ${picked}`, attrs: { type: 'button' }, on: { click: onAdd } }),
  ]);
}
