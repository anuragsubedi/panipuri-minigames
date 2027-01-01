/** The frame around the pool: top row, dock, sheet, lesson card and messages. */
import { el } from '../../../../shared/js/dom.js';
import { icon } from './icons.js';
import { panel } from './panels.js';
import { button, choices } from './parts.js';

const DOCK = [['rings', 'Rings'], ['mood', 'Mood'], ['space', 'Space'], ['pad', 'Pad']];

export function createHud(root, app) {
  const fog = el('canvas', { class: 'fog', attrs: { 'aria-hidden': 'true' } });
  const canvas = el('canvas', { class: 'pool', attrs: { tabindex: 0, role: 'application', 'aria-label': 'The pool. Up and Down choose a ring, Left and Right a step, Enter adds or removes a note, plus and minus change its pitch.' } });
  const play = el('button', { class: 'hub', attrs: { type: 'button', 'aria-label': 'Play' }, on: { click: () => app.toggle() } });
  const hint = el('p', { class: 'hint', attrs: { role: 'status' } }), say = el('p', { class: 'sr', attrs: { 'aria-live': 'polite' } });
  const undo = button('', () => app.undo(), { ic: 'undo', name: 'Undo', cls: 'undo' }), padBar = el('div', { class: 'padbar' });
  const edges = ['Bright', 'Calm', 'Ambient', 'Rhythmic'].map((t, i) => el('span', { class: `edge edge--${i}`, attrs: { 'aria-hidden': 'true' } }));
  const water = el('div', { class: 'water' }, [canvas, play, ...edges]), stage = el('section', { class: 'stage', attrs: { 'aria-label': 'Pool' } }, [water, undo, hint, padBar, say]);
  const sheet = el('section', { class: 'sheet', attrs: { hidden: '', 'aria-label': 'Controls' } }), card = el('section', { class: 'card', attrs: { hidden: '', 'aria-label': 'Lesson' } });
  const dock = Object.fromEntries(DOCK.map(([id, name]) => [id, button(name, () => app.dock(id), { ic: id, cls: 'dock__btn', pressed: false })]));
  const lessons = button('Lessons', () => app.open('lessons'), { cls: 'btn--top' }), share = button('', () => app.open('share'), { ic: 'share', name: 'Share', cls: 'btn--top btn--round' }), more = button('', () => app.open('more'), { ic: 'more', name: 'Pieces and settings', cls: 'btn--top btn--round' });
  const top = el('header', { class: 'top' }, [el('a', { class: 'top__home', attrs: { href: '../../', 'aria-label': 'Back to panipuri' } }, [icon('back')]), el('h1', { text: 'Eddy' }), lessons, share, more]);
  root.append(fog, top, card, el('div', { class: 'middle' }, [stage, sheet]), el('nav', { class: 'dock', attrs: { 'aria-label': 'Tools' } }, Object.values(dock)));
  let open = null, timer = 0;

  function drawSheet() {
    sheet.hidden = !open; root.classList.toggle('has-sheet', Boolean(open));
    for (const [id, b] of Object.entries(dock)) b.setAttribute('aria-pressed', id === 'pad' ? Boolean(app.pad) : open?.name === id);
    if (!open) return;
    const at = sheet.querySelector('.sheet__body')?.scrollTop ?? 0, key = sheet.contains(document.activeElement) ? document.activeElement.dataset.key : null, same = sheet.dataset.name === `${open.name}/${open.name === 'mood' ? '' : open.extra ?? ''}`, v = panel(app, open.name, open.extra);
    sheet.replaceChildren(el('header', { class: 'sheet__head' }, [v.back && button('', v.back, { ic: 'back', name: 'Back', cls: 'btn--round' }), el('h2', { text: v.title }), button('', () => app.open(null), { ic: 'close', name: 'Close', cls: 'btn--round', key: 'close' })]), el('div', { class: 'sheet__body' }, v.body));
    sheet.dataset.name = `${open.name}/${open.name === 'mood' ? '' : open.extra ?? ''}`; if (same) sheet.querySelector('.sheet__body').scrollTop = at;
    if (key) sheet.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
  }
  return {
    fog, canvas, water, sheet,
    get open() { return open; },
    show(name, extra) { open = name ? { name, extra } : null; drawSheet(); },
    redraw: drawSheet,
    /** Play button, undo and which tools are on offer. */
    update({ playing, needsTap, canUndo, tools }) {
      if (play.dataset.on !== String(playing)) { play.dataset.on = playing; play.replaceChildren(icon(playing ? 'pause' : 'play')); play.setAttribute('aria-label', playing ? 'Pause' : 'Play'); }
      undo.hidden = !canUndo; for (const [id, b] of Object.entries(dock)) b.hidden = tools ? !tools.includes(id) : false;
      root.classList.toggle('is-lost', needsTap); root.classList.toggle('no-tools', Boolean(tools && !tools.length));
      share.hidden = Boolean(tools); more.hidden = Boolean(tools);
      dock.pad.setAttribute('aria-pressed', Boolean(app.pad));
    },
    hub: (size) => root.style.setProperty('--hub', `${Math.round(size * 2)}px`),
    hint(text, ms = 0) { clearTimeout(timer); hint.textContent = text ?? ''; hint.classList.toggle('is-on', Boolean(text)); if (text && ms) timer = setTimeout(() => hint.classList.remove('is-on'), ms); },
    say(text) { say.textContent = text; },
    pad(mode) {
      root.classList.toggle('is-pad', Boolean(mode)); padBar.replaceChildren(); edges.forEach((e, i) => { e.textContent = mode === 'shape' ? ['Bright', 'Calm', 'Ambient', 'Rhythmic'][i] : mode === 'echo' ? ['More echo', 'Less echo', 'Closed', 'Open'][i] : mode === 'play' ? ['Louder', '', '', ''][i] : ''; });
      if (mode) padBar.append(choices('Pad', [{ id: 'shape', name: 'Shape' }, { id: 'echo', name: 'Echo' }, { id: 'play', name: 'Play' }], mode, app.setPad, { cls: 'choices--even' }));
    },
    /** @param {null | {index, total, level, done, of, won}} l */
    lesson(l) {
      card.hidden = !l; if (!l) return;
      card.classList.toggle('is-won', l.won);
      card.replaceChildren(...[el('div', { class: 'card__head' }, [el('h2', { text: l.level.title }), el('span', { class: 'marks', attrs: { role: 'img', 'aria-label': `${l.done} of ${l.of} done` } }, Array.from({ length: l.of }, (_, i) => el('i', { class: i < l.done ? 'is-on' : '' }))), button('', () => app.leaveLesson(), { ic: 'close', name: 'Leave the lessons', cls: 'btn--round' })]),
        el('p', { text: l.won ? l.level.learned : l.level.goal, attrs: { role: 'status' } }), l.won && el('div', { class: 'row' }, [l.level.last ? button('Keep this piece', () => app.keepLesson(), { cls: 'btn--main' }) : button('Next', () => app.startLesson(l.index + 1), { cls: 'btn--main' })])].filter(Boolean));
    },
  };
}
