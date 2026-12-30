/** The end of a game. */
import { STAGES, VERDICTS } from '../config.js';
import { total } from '../game/quiz.js';
import { el } from '../../../../shared/js/dom.js';
import { verdictFor } from '../../../../shared/js/verdict.js';

/** @param {{game: object, tunes: Map<string, object>, onAgain: () => void, onPacks: () => void, onHear: (id: string) => void}} p */
export function summaryScreen({ game, tunes, onAgain, onPacks, onHear }) {
  const points = total(game), most = game.rounds.length * STAGES[0].worth;
  return el('div', { class: 'summary' }, [
    el('div', { class: 'summary__top' }, [
      el('h1', { class: 'title', text: verdictFor((points / most) * 500, VERDICTS) }),
      el('p', { class: 'summary__score', attrs: { role: 'status' } }, [el('strong', { text: points }), ` of ${most}`]),
    ]),
    el('ul', { class: 'rows' }, game.rounds.map((r) => el('li', {}, [el('button', { class: 'row', attrs: { type: 'button', 'aria-label': `Open ${tunes.get(r.tune).title} in Explore` }, on: { click: () => onHear(r.tune) } }, [
      el('span', { class: 'row__name', text: tunes.get(r.tune).title }), el('span', { class: 'row__sub', text: r.points ? `${STAGES[r.stage].circles} ${r.stage ? 'circles' : 'circle'}` : 'Missed' }), el('b', { text: r.points }),
    ])]))),
    el('div', { class: 'pair' }, [
      el('button', { class: 'btn btn--primary', text: 'Play again', attrs: { type: 'button' }, dataset: { main: '' }, on: { click: onAgain } }),
      el('button', { class: 'btn btn--ghost', text: 'Change pack', attrs: { type: 'button' }, on: { click: onPacks } }),
    ]),
  ]);
}
