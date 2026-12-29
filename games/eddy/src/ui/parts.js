/** Small controls every panel is made of. Each reports through a callback and keeps no state of its own. */
import { el } from '../../../../shared/js/dom.js';
import { icon } from './icons.js';

export const button = (label, onClick, { cls = '', name, pressed, ic, key, disabled, dot } = {}) => {
  const b = el('button', { class: `btn ${cls}`, attrs: { type: 'button', ...(name ? { 'aria-label': name } : {}), ...(pressed === undefined ? {} : { 'aria-pressed': pressed }), ...(key ? { 'data-key': key } : {}) }, on: { click: onClick } }, [dot && el('i', { class: 'dot', dataset: { kin: dot } }), ic && icon(ic), label && el('span', { text: label })]);
  b.disabled = Boolean(disabled); return b;
};

/** A labelled slider, 0–100 unless told otherwise. onEnd: the finger lifted. */
export function slider(label, value, onInput, onEnd, { min = 0, max = 100, show = (v) => v, hint, key = label } = {}) {
  const out = el('output', { text: show(value) }), input = el('input', { attrs: { type: 'range', min, max, step: 1, value, 'aria-label': label, 'data-key': key } });
  const paint = () => input.style.setProperty('--fill', `${((input.value - min) / (max - min)) * 100}%`); paint();
  input.addEventListener('input', () => { out.textContent = show(+input.value); paint(); onInput(+input.value); }); input.addEventListener('change', onEnd);
  return el('label', { class: 'slider' }, [el('span', { class: 'slider__name', text: label }), out, input, hint && el('small', { text: hint })]);
}

/** A row of choices, one of them on. @param {{id, name, about?, kin?}[]} list */
export const choices = (label, list, on, pick, { cls = '' } = {}) => el('div', { class: `choices ${cls}`, attrs: { role: 'group', 'aria-label': label } },
  list.map((c) => { const b = button(c.name, () => pick(c.id), { pressed: c.id === on, key: `${label}/${c.id}`, dot: c.kin }); if (c.about) b.append(el('small', { text: c.about })); return b; }));

export const stepper = (label, text, less, more, { min, max } = {}) => el('div', { class: 'stepper' }, [
  el('span', { class: 'stepper__name', text: label }), button('', less, { ic: 'minus', name: `${label}: less`, key: `${label}-`, disabled: min }), el('output', { text }), button('', more, { ic: 'plus', name: `${label}: more`, key: `${label}+`, disabled: max })]);
export const field = (label, ...children) => el('div', { class: 'field' }, [el('h3', { text: label }), ...children]);
