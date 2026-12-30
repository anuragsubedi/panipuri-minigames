/** Choose a pack and start. */
import { el } from '../../../../shared/js/dom.js';

/** @param {{packs: {id: string, name: string}[], pack: string, onPack: (id: string) => void, onStart: () => void}} p */
export function homeScreen({ packs, pack, onPack, onStart }) {
  return el('div', { class: 'home' }, [
    el('h1', { class: 'title', text: 'Name the tune' }),
    el('p', { class: 'lede', text: 'Start with one turning circle and add more until you know the tune. Fewer circles score more.' }),
    el('div', { class: 'chips', attrs: { role: 'group', 'aria-label': 'Which tunes' } }, packs.map((p) =>
      el('button', { class: 'chip', text: p.name, attrs: { type: 'button', 'aria-pressed': p.id === pack }, on: { click: () => onPack(p.id) } }))),
    el('button', { class: 'btn btn--primary wide', text: 'Start', attrs: { type: 'button' }, dataset: { main: '' }, on: { click: onStart } }),
    el('p', { class: 'hint', text: 'Turn the sound on. Five tunes, about two minutes.' }),
  ]);
}
