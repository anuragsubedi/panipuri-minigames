/** Speed, key, octave, tone and how much of the tune loops. */
import { RANGES, SETTINGS, TONES } from '../config.js';
import { el } from '../../../../shared/js/dom.js';

const signed = (n, one, many = `${one}s`) => (n ? `${n > 0 ? '+' : '−'}${Math.abs(n)} ${Math.abs(n) === 1 ? one : many}` : 'As written'), PARTS = { 1: 'All of it', 0.5: 'First half', 0.25: 'First quarter' };

/** @param {{get: () => object, allowed: (part: number) => boolean, seconds: () => number, onChange: (change: object) => void}} p */
export function settingsPanel({ get, allowed, seconds, onChange }) {
  const node = el('div', { class: 'settings' }), speed = el('input', { attrs: { type: 'range', id: 'speed', min: RANGES.speed[0] * 100, max: RANGES.speed[1] * 100, step: 5 }, on: { input: () => onChange({ speed: Number(speed.value) / 100 }) } }), speedText = el('output');
  const row = (name, value, control) => el('div', { class: 'setting' }, [el('span', { class: 'setting__name' }, [name, value]), control]);
  const stepper = (key, name, text) => {
    const value = el('output'), [least, most] = RANGES[key], by = (d) => el('button', { class: 'step', text: d < 0 ? '−' : '+', attrs: { type: 'button', 'aria-label': `${name} ${d < 0 ? 'down' : 'up'}` }, on: { click: () => onChange({ [key]: get()[key] + d }) } }), down = by(-1), up = by(1);
    return { node: row(name, value, el('div', { class: 'steps' }, [down, up])), show: () => { value.textContent = text(get()[key]); down.disabled = get()[key] <= least; up.disabled = get()[key] >= most; } };
  };
  const choice = (key, name, options, free = () => true) => {
    const buttons = options.map(({ id, name: text }) => el('button', { class: 'segmented__option', text, attrs: { type: 'button' }, on: { click: () => onChange({ [key]: id }) } }));
    return { node: el('div', { class: 'setting setting--wide' }, [el('span', { class: 'setting__name', text: name }), el('div', { class: 'segmented', attrs: { role: 'group', 'aria-label': name } }, buttons)]), show: () => buttons.forEach((b, i) => { b.setAttribute('aria-pressed', get()[key] === options[i].id); b.disabled = !free(options[i].id); }) };
  };
  const parts = [stepper('key', 'Key', (n) => signed(n, 'semitone')), stepper('octave', 'Octave', (n) => signed(n, 'octave')), choice('tone', 'Tone', TONES), choice('part', 'Loop', RANGES.parts.map((id) => ({ id, name: PARTS[id] })), allowed)];
  const reset = el('button', { class: 'quiet', text: 'Back to as written', attrs: { type: 'button' }, on: { click: () => onChange({ ...SETTINGS }) } });
  const slow = el('button', { class: 'quiet', text: 'Slow motion', attrs: { type: 'button' }, on: { click: () => onChange({ speed: RANGES.speed[0] }) } });
  node.append(el('div', { class: 'setting setting--wide' }, [el('label', { class: 'setting__name', attrs: { for: 'speed' } }, ['Speed', speedText]), speed]), ...parts.map((p) => p.node), el('div', { class: 'pair' }, [slow, reset]));
  return {
    node,
    show() {
      const now = get(); speed.value = now.speed * 100; speedText.textContent = `${Math.round(now.speed * 100)}%, one loop takes ${seconds().toFixed(1)} s`; parts.forEach((p) => p.show());
      reset.hidden = Object.keys(SETTINGS).every((k) => SETTINGS[k] === now[k]); slow.hidden = now.speed === RANGES.speed[0];
    },
  };
}
