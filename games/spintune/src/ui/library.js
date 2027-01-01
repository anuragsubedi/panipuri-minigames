/** Every tune, in groups, as strips of paper. Your own come first. */
import { findTunes } from '../tune/search.js';
import { strip } from './strip.js';
import { icon } from './icons.js';
import { el } from '../../../../shared/js/dom.js';

/**
 * @param {{groups: {id: string, name: string}[], tunes: object[], current: string, message: string, find: {text: string, group: string},
 *   onOpen: (id: string) => void, onRemove: (id: string) => void, onFile: (file: File) => void, onClose: () => void}} p find is kept up to date
 */
export function libraryScreen({ groups, tunes, current, message, find, onOpen, onRemove, onFile, onClose }) {
  const list = el('div', { class: 'groups' }), chips = el('div', { class: 'chips', attrs: { role: 'group', 'aria-label': 'Groups' } });
  // No "accept" here: on iPhones, asking for audio greys out MP3 files (WebKit bug 242110). The file is checked once it is open.
  const file = el('input', { attrs: { type: 'file', hidden: '', 'aria-label': 'Choose a file' }, on: { change: () => { if (file.files[0]) onFile(file.files[0]); file.value = ''; } } });
  const mine = (t) => t.pack === 'mine';
  const card = (t) => el('li', { class: 'tune' }, [
    el('button', { class: 'tune__open', attrs: { type: 'button', ...(t.id === current ? { 'aria-current': 'true' } : {}) }, on: { click: () => onOpen(t.id) } }, [
      el('span', { class: 'tune__strip' }, [strip(t)]), el('span', { class: 'tune__name', text: t.title }), el('span', { class: 'tune__by', text: mine(t) ? `${t.notes.length} notes` : t.by }),
    ]),
    mine(t) && remover(t),
  ]);
  function remover(t) {
    const b = el('button', { class: 'tune__remove', text: 'Remove', attrs: { type: 'button', 'aria-label': `Remove ${t.title}` }, on: { click: () => {
      if (b.dataset.sure) { onRemove(t.id); return; } b.dataset.sure = '1'; b.textContent = 'Tap again to remove'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Remove'; }, 3000);
    } } }); return b;
  }
  const own = { id: 'mine', name: 'Your own tunes' }, all = tunes.some(mine) ? [own, ...groups] : [...groups, own];
  function show() {
    const found = findTunes(tunes, find.text), asked = Boolean(find.text.trim());
    chips.replaceChildren(...[{ id: 'all', name: 'All' }, ...all].map((g) => el('button', { class: 'chip', text: g.name, attrs: { type: 'button', 'aria-pressed': find.group === g.id }, on: { click: () => { find.group = g.id; show(); chips.querySelector('[aria-pressed=true]').scrollIntoView({ block: 'nearest', inline: 'center' }); } } })));
    const parts = all.filter((g) => find.group === 'all' || find.group === g.id).map((g) => {
      const some = found.filter((t) => t.pack === g.id); if (!some.length && (asked || g.id !== 'mine')) return null;
      return el('section', { class: 'group' }, [el('h2', { class: 'group__name', text: g.name }), g.id === 'mine' && !asked ? adder : null, some.length > 0 && el('ul', { class: 'tunes' }, some.map(card))]);
    }).filter(Boolean);
    list.replaceChildren(...(parts.length ? parts : [el('p', { class: 'message message--calm', text: `No tune matches “${find.text.trim()}”${find.group === 'all' ? '' : ' in this group'}. Try a composer, or a film or game it is in.` })]));
  }
  const adder = el('div', { class: 'adder' }, [el('p', { class: 'hint', text: 'Turn a MIDI file, an MP3 or another recording into circles. It never leaves this device.' }), el('button', { class: 'btn btn--ghost', text: 'Choose a file', attrs: { type: 'button' }, on: { click: () => file.click() } })]);
  const search = el('input', { class: 'search', attrs: { type: 'search', value: find.text, placeholder: 'Title, composer, film or game', 'aria-label': 'Search tunes', autocomplete: 'off', enterkeyhint: 'search' }, on: { input: () => { find.text = search.value; show(); }, keydown: (e) => { if (e.key === 'Enter') search.blur(); } } });
  show();
  return el('div', { class: 'library' }, [
    el('div', { class: 'library__top' }, [el('div', { class: 'head' }, [el('h1', { class: 'title', text: 'Tunes' }), el('button', { class: 'round', attrs: { type: 'button', 'aria-label': 'Close the list' }, on: { click: onClose } }, [icon('close')])]), search, chips]),
    message ? el('p', { class: 'message', text: message, attrs: { role: 'alert' } }) : false, file, list,
  ]);
}
