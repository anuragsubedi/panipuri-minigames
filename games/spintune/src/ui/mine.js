/** The player's own tunes. */
import { el } from '../../../../shared/js/dom.js';

/** @param {{tunes: object[], message: string, onFile: (file: File) => void, onHear: (id: string) => void, onRemove: (id: string) => void, onPlay: () => void}} p */
export function mineScreen({ tunes, message, onFile, onHear, onRemove, onPlay }) {
  const file = el('input', { attrs: { type: 'file', hidden: '', accept: '.mid,.midi,audio/midi,audio/x-midi,audio/*', 'aria-label': 'Choose a file' }, on: { change: () => { if (file.files[0]) onFile(file.files[0]); file.value = ''; } } });
  const remove = (t) => { const b = el('button', { class: 'row__remove', text: 'Remove', attrs: { type: 'button', 'aria-label': `Remove ${t.title}` }, on: { click: () => { if (b.dataset.sure) onRemove(t.id); else { b.dataset.sure = '1'; b.textContent = 'Sure?'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Remove'; }, 3000); } } } }); return b; };
  return el('div', { class: 'mine' }, [
    el('h1', { class: 'title', text: 'My tunes' }),
    el('p', { class: 'lede', text: 'Add a tune from a MIDI file, an MP3 or another recording. It joins the quiz, and it never leaves this device.' }),
    message ? el('p', { class: 'message', text: message, attrs: { role: 'alert' } }) : false,
    file, el('button', { class: 'btn btn--primary wide', text: 'Choose a file', attrs: { type: 'button' }, dataset: { main: '' }, on: { click: () => file.click() } }),
    tunes.length
      ? el('ul', { class: 'rows' }, tunes.map((t) => el('li', { class: 'row-wrap' }, [el('button', { class: 'row', attrs: { type: 'button', 'aria-label': `Open ${t.title} in Explore` }, on: { click: () => onHear(t.id) } }, [el('span', { class: 'row__name', text: t.title }), el('span', { class: 'row__sub', text: `${t.notes.length} notes` })]), remove(t)])))
      : el('p', { class: 'hint', text: 'MIDI files give exact notes. In recordings, one voice or instrument works best. A full mix comes out rough.' }),
    tunes.length ? el('button', { class: 'btn btn--ghost wide', text: 'Play a game with my tunes', attrs: { type: 'button' }, on: { click: onPlay } }) : false,
  ]);
}
