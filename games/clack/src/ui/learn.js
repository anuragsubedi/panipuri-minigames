/** The tutorial's own controls: progress, one line of text, stars over the goals, a finger that shows the way, and the result. */
import { el } from '../../../../shared/js/dom.js';
import { icon } from './icons.js';

const press = (text, click, cls, name) => el('button', { class: cls, attrs: { type: 'button' }, on: { click } }, [name && icon(name), el('span', { text })]);

/**
 * @param {{name: string}[]} stages
 * @param {{stage: Function, skip: Function, next: Function, retry: Function, sandbox: Function, watch: Function}} on
 */
export function createLearn(stages, on) {
  const pips = stages.map(() => el('i', { class: 'pip' }));
  const where = el('span', { class: 'pips', attrs: { role: 'img' } }, pips);
  const skip = press('Skip', on.skip, 'learn__skip');
  const head = el('div', { class: 'learn__head' }, [where, skip]);
  const text = el('p', { class: 'learn__say', attrs: { role: 'status' } });
  const stars = el('div', { class: 'stars', attrs: { 'aria-hidden': 'true' } });
  const finger = el('div', { class: 'finger', attrs: { 'aria-hidden': 'true', hidden: '' } });
  finger.innerHTML = '<svg viewBox="0 0 48 60" width="48" height="60"><path d="M17 56c-3-7-13-13-13-19 0-4 5-5 8-1l4 5V9a4.500 4.500 0 0 1 9 0v17c2-3 8-3 8 1 2-3 8-2 8 2 2-2 6-1 6 3v11c0 6-3 8-4 13z" fill="#fff" stroke="#1d1a17" stroke-width="2.500" stroke-linejoin="round"/></svg>';

  const title = el('b', { class: 'learn__title' }), note = el('span', { class: 'learn__note' });
  const main = press('Next', () => act?.(), 'go go--next'), other = press('', () => more?.(), 'mini');
  const result = el('div', { class: 'learn__result', attrs: { hidden: '', role: 'status' } }, [el('div', { class: 'learn__words' }, [title, note]), other, main]);
  let act = null, more = null, at = '';

  const tiles = stages.map((s, k) => el('button', { class: 'stage', attrs: { type: 'button' }, on: { click: () => on.stage(k) } }, [el('b', { text: String(k + 1) }), el('span', { text: s.name })]));
  const list = el('div', { class: 'stages' }, tiles);
  const starAt = new Map();

  return {
    nodes: [stars, finger, head, text, result], list,
    /** The list of stages, which also opens outside the tutorial. */
    tiles({ open, done, k = -1 }) { tiles.forEach((t, i) => { t.disabled = i > open; t.dataset.done = done.includes(stages[i].id); t.setAttribute('aria-current', String(i === k)); }); },
    /** @param {{k: number, done: string[], text: string, result: null | 'won' | 'fell' | 'missed' | 'end'}} s */
    update(s) {
      pips.forEach((p, i) => { p.dataset.is = i === s.k ? 'now' : s.done.includes(stages[i].id) ? 'done' : ''; });
      where.setAttribute('aria-label', `Stage ${s.k + 1} of ${stages.length}`);
      if (text.textContent !== s.text) text.textContent = s.text;
      skip.lastChild.textContent = s.done.length === stages.length ? 'Close' : 'Skip';
      const key = `${s.k}${s.result}`;
      if (key === at) return;
      at = key;
      text.hidden = Boolean(s.result);
      result.hidden = !s.result;
      result.dataset.is = s.result ?? '';
      if (!s.result) return;
      const end = s.result === 'end', won = s.result === 'won';
      title.textContent = end ? 'The room is yours' : won ? stages[s.k].cheer : s.result === 'fell' ? 'The tower fell' : 'So close';
      note.textContent = end ? 'Build anything you like' : won ? '' : s.result === 'fell' ? 'It has to stay up' : 'It stopped at the arrow';
      other.hidden = !end;
      other.lastChild.textContent = 'Watch a big one';
      main.lastChild.textContent = end ? 'Start building' : won ? 'Next' : 'Try again';
      act = end ? on.sandbox : won ? on.next : on.retry;
      more = on.watch;
    },
    /** @param {{x, y, behind, kind, lit}[]} spots  where each star is on the screen */
    stars(spots) {
      spots.forEach((s, i) => {
        let node = starAt.get(i);
        if (!node) { node = el('span', { class: 'star' }); starAt.set(i, node); stars.append(node); }
        node.hidden = s.behind;
        node.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`;
        node.dataset.kind = s.kind; node.dataset.lit = s.lit;
        const mark = s.kind === 'keep' ? (s.lit ? '✕' : 'Keep') : '★';
        if (node.textContent !== mark) node.textContent = mark;
      });
      for (const [i, node] of starAt) if (i >= spots.length) node.hidden = true;
    },
    /** @param {{x, y, down: boolean} | null} p  where the finger is, and whether it touches */
    finger(p) {
      finger.hidden = !p;
      if (p) { finger.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`; finger.dataset.down = p.down; }
    },
  };
}
