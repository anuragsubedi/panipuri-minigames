import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHOICES, ROUNDS, STAGES, WRONG_COST } from '../../games/spintune/src/config.js';
import { PACKS, TUNES } from '../../games/spintune/src/tune/tunes.js';
import { addCircles, circlesOf, giveUp, guess, isOver, newGame, nextRound, roundOf, total, worthNow } from '../../games/spintune/src/game/quiz.js';
import { cleanTunes, packTunes } from '../../games/spintune/src/storage.js';
import { createRng } from '../../shared/js/rng.js';

const game = (seed = 1, pack = 'all') => newGame(TUNES, pack, createRng(seed)), wrongOf = (g) => roundOf(g).choices.find((id) => id !== roundOf(g).tune && !roundOf(g).wrong.includes(id));

test('a seed gives the same game, and tunes do not repeat', () => {
  assert.deepEqual(game(42), game(42)); assert.notDeepEqual(game(42), game(43));
  for (let s = 0; s < 50; s++) assert.equal(new Set(game(s).rounds.map((r) => r.tune)).size, ROUNDS);
});
test('answers come from the same pack and never sound alike', () => {
  const byId = new Map(TUNES.map((t) => [t.id, t]));
  for (const pack of ['all', ...PACKS.map((p) => p.id)]) for (let s = 0; s < 60; s++) for (const r of game(s, pack).rounds) {
    const t = byId.get(r.tune); assert.equal(new Set(r.choices).size, CHOICES); assert.ok(r.choices.includes(r.tune));
    for (const id of r.choices) { assert.equal(byId.get(id).pack, t.pack); assert.ok(!t.like?.includes(id)); }
    if (pack !== 'all') assert.equal(t.pack, pack);
  }
});
test('the right answer turns up in every place', () => {
  const places = [0, 0, 0, 0]; for (let s = 0; s < 200; s++) for (const r of game(s).rounds) places[r.choices.indexOf(r.tune)]++;
  for (const p of places) assert.ok(p > 180 && p < 320, places);
});
test('tunes already heard wait until the rest have been played', () => {
  const pool = TUNES.filter((t) => t.pack === 'rhymes'), heard = new Set(pool.slice(0, 6).map((t) => t.id)), picked = newGame(TUNES, 'rhymes', createRng(3), heard).rounds.map((r) => r.tune);
  assert.equal(picked.filter((id) => heard.has(id)).length, Math.max(0, ROUNDS - (pool.length - 6)));
});
test('fewer circles earn more', () => {
  let g = game(); assert.equal(circlesOf(roundOf(g)), 1); assert.equal(total(guess(g, roundOf(g).tune)), 100);
  for (const s of STAGES) { assert.equal(worthNow(roundOf(g)), s.worth); g = addCircles(g); } assert.equal(circlesOf(roundOf(g)), 300);
});
test('a wrong answer costs points, adds circles and is crossed out', () => {
  let g = game(); const w = wrongOf(g); g = guess(g, w);
  assert.equal(circlesOf(roundOf(g)), 5); assert.equal(worthNow(roundOf(g)), 90 - WRONG_COST); assert.equal(guess(g, w), g); assert.equal(guess(g, 'not-a-choice'), g);
  g = guess(g, roundOf(g).tune); assert.equal(total(g), 75); assert.ok(isOver(roundOf(g))); assert.equal(guess(g, wrongOf(g)), g); assert.equal(addCircles(g), g); assert.equal(giveUp(g), g);
});
test('three wrong answers end the round with nothing, and points never go below zero', () => {
  let g = game(); for (let i = 0; i < 3; i++) g = guess(g, wrongOf(g)); assert.equal(roundOf(g).points, 0);
  g = game(); for (let i = 0; i < 9; i++) g = addCircles(g); g = guess(g, wrongOf(g)); assert.equal(worthNow(roundOf(g)), 0); assert.equal(giveUp(g).rounds[0].points, 0);
});
test('a game ends after its last round', () => { let g = game(), n = 1; while ((g = nextRound(g))) n++; assert.equal(n, ROUNDS); });

const mine = (n) => Array.from({ length: n }, (_, i) => ({ id: `m${i}`, pack: 'mine', title: `Mine ${i}`, notes: [], seconds: 5 }));
test('one tune of your own is enough: other packs fill the answers', () => {
  const g = newGame([...TUNES, ...mine(1)], 'mine', createRng(1)); assert.equal(g.rounds.length, 1); assert.equal(new Set(g.rounds[0].choices).size, 4);
  const same = newGame([...TUNES, { ...mine(1)[0], title: 'Für Elise ' }], 'mine', createRng(1)); assert.ok(!same.rounds[0].choices.includes('fur-elise'));
});
test('stored tunes come back the same, and damaged ones are dropped', () => {
  const t = { id: 'a', pack: 'mine', title: 'Mine', by: 'Your tune', clue: '', seconds: 4, notes: [60, 62, 64].map((midi, i) => ({ midi, at: i, length: 1 })) };
  assert.deepEqual(cleanTunes(JSON.parse(JSON.stringify(packTunes([t])))), [t]);
  for (const bad of [null, 'x', [null], [{ id: 'a' }], [{ id: 'a', title: 'x', seconds: 4, notes: [null, [60], [60, 0, 1]] }], [{ id: 'a', title: 'x', seconds: 1e9, notes: [[60, 0, 1], [60, 1, 1], [60, 2, 1]] }]]) assert.deepEqual(cleanTunes(bad), []);
});
