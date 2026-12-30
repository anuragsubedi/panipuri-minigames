/** One round: what the answer is worth now, four titles, and more circles. Then the reveal. */
import { STAGES, WRONG_COST } from '../config.js';
import { isOver, roundOf, total, worthNow } from '../game/quiz.js';
import { el } from '../../../../shared/js/dom.js';

function ladder(round) {
  return el('ol', { class: 'ladder', attrs: { 'aria-label': 'Points by number of circles' } }, STAGES.map((s, i) =>
    el('li', { class: `rung${i < round.stage ? ' rung--gone' : i === round.stage ? ' rung--now' : ''}`, attrs: i === round.stage ? { 'aria-current': 'step' } : {} }, [el('b', { text: s.circles }), el('span', { text: s.worth })])));
}
const status = (game) => el('div', { class: 'status' }, [
  el('span', { class: 'round-badge', text: `Round ${game.at + 1} of ${game.rounds.length}` }), el('span', { class: 'status__total', text: `${total(game)} points` }),
]);

/** @param {{game: object, tunes: Map<string, object>, onGuess: (id: string) => void, onMore: () => void, onGiveUp: () => void, onNext: () => void}} p */
export function guessScreen({ game, tunes, onGuess, onMore, onGiveUp, onNext }) {
  const round = roundOf(game);
  if (isOver(round)) return reveal({ game, round, tune: tunes.get(round.tune), onNext });
  const next = STAGES[round.stage + 1], lost = round.wrong.length * WRONG_COST;
  return el('div', { class: 'guess' }, [
    status(game), ladder(round),
    el('p', { class: 'worth', attrs: { role: 'status' } }, [
      lost ? el('span', { class: 'worth__miss', text: `Not that one, −${WRONG_COST}. ` }) : false, 'Name it now for ', el('strong', { text: `${worthNow(round)} points` }),
    ]),
    el('div', { class: 'choices' }, round.choices.map((id, i) => {
      const wrong = round.wrong.includes(id);
      return el('button', { class: `choice${wrong ? ' choice--wrong' : ''}`, attrs: { type: 'button', ...(wrong ? { disabled: '' } : {}) }, dataset: { choice: i }, on: { click: () => onGuess(id) } }, [el('span', { text: tunes.get(id).title })]);
    })),
    next
      ? el('button', { class: 'btn btn--ghost wide', text: `Add circles: ${next.circles} for ${Math.max(0, next.worth - lost)}`, attrs: { type: 'button' }, dataset: { more: '' }, on: { click: onMore } })
      : el('button', { class: 'btn btn--ghost wide', text: 'Show me the answer', attrs: { type: 'button' }, dataset: { more: '' }, on: { click: onGiveUp } }),
  ]);
}

function reveal({ game, round, tune, onNext }) {
  const circles = STAGES[round.stage].circles, won = round.points > 0, named = won || round.wrong.length < round.choices.length - 1 && round.stage < STAGES.length - 1;
  return el('div', { class: 'guess guess--reveal' }, [
    status(game),
    el('div', { class: 'reveal', attrs: { role: 'status' } }, [
      el('p', { class: `reveal__points${won ? '' : ' reveal__points--none'}`, text: won ? `+${round.points}` : '0' }),
      el('div', {}, [
        el('p', { class: 'reveal__how', text: won ? `Named with ${circles} ${circles === 1 ? 'circle' : 'circles'}` : named ? 'Named, but too late for points' : 'It was' }),
        el('h1', { class: 'title title--tune', text: tune.title }), el('p', { class: 'by', text: tune.by }),
      ]),
    ]),
    tune.clue ? el('p', { class: 'clue', text: tune.clue }) : false,
    el('button', { class: 'btn btn--primary wide', text: game.at + 1 < game.rounds.length ? 'Next tune' : 'See the score', attrs: { type: 'button' }, dataset: { main: '' }, on: { click: onNext } }),
  ]);
}
