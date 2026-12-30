/** Wires the game, the sound, the picture and the screens together. */
import { IMPORT, MAX_CIRCLES, PICTURE, STAGES } from './config.js';
import { PACKS, TUNES } from './tune/tunes.js';
import { readTune } from './tune/parse.js';
import { spin } from './tune/spin.js';
import { addCircles, circlesOf, giveUp, guess, isOver, newGame, nextRound, roundOf } from './game/quiz.js';
import { createPlayer } from './audio/player.js';
import { createStage } from './ui/stage.js';
import { icon } from './ui/icons.js';
import { homeScreen } from './ui/home.js';
import { guessScreen } from './ui/guess.js';
import { summaryScreen } from './ui/summary.js';
import { exploreScreen } from './ui/explore.js';
import { mineScreen } from './ui/mine.js';
import { importScreen } from './ui/importer.js';
import { decode, notesIn, stopListening } from './import/audio.js';
import { isMidi, readMidi } from './import/midi.js';
import { likelyPart, oneLine } from './import/melody.js';
import { cutLoop } from './import/stretch.js';
import { loadMine, saveMine } from './storage.js';
import { createRng, seedFromQuery } from '../../../shared/js/rng.js';

const $ = (id) => document.getElementById(id);
const panel = $('panel'), badge = $('badge'), playButton = $('play'), muteButton = $('mute'), tapNote = $('tap');
const builtIn = TUNES.map(readTune), rng = createRng(seedFromQuery(location.search)), heard = new Set(), spuns = new Map();
let mine = loadMine(), tab = 'guess', pack = 'all', game = null, finished = false;
let demo = null; // the silent picture behind the first screen
let shown = { spun: null, count: 1, from: 1, since: 0, notes: false };
const explore = { id: 'fur-elise', count: 5, notes: false };
let message = '', draft = null, importer = null, job = 0;

const tunes = () => [...builtIn, ...mine], byId = () => new Map(tunes().map((t) => [t.id, t]));
const spunOf = (id) => { const tune = byId().get(id); if (spuns.get(id)?.tune !== tune) spuns.set(id, spin(tune)); return spuns.get(id); };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const player = createPlayer({ onState: controls }), stage = createStage($('stage'));

/* The picture */

/** Put a tune on the stage. The sound follows, unless this is the silent demo. */
function show(spun, count, { notes = false, silent = false } = {}) {
  const fresh = shown.spun !== spun;
  shown = { spun, count, from: fresh ? count : level(), since: performance.now(), notes };
  if (!silent) { demo = null; if (fresh) player.load(spun, count); else player.circles(count); }
  badge.textContent = `${count} ${count === 1 ? 'circle' : 'circles'}`; controls();
}
/** The count on screen, on its way from the old one to the new one. */
function level() {
  const t = calm.matches ? 1 : Math.min(1, (performance.now() - shown.since) / 1000 / PICTURE.grow);
  return t >= 1 ? shown.count : shown.from + (shown.count - shown.from) * t * t * (3 - 2 * t);
}
function startDemo() {
  player.pause(); const spun = spunOf(['ode-to-joy', 'mountain-king', 'jingle-bells', 'korobeiniki'][Math.floor(Math.random() * 4)]);
  demo = { began: performance.now(), step: 2 }; show(spun, PICTURE.demo[2], { silent: true });
}
function frame() {
  requestAnimationFrame(frame);
  let turn = player.turn();
  if (demo) {
    const t = calm.matches ? 2 : (performance.now() - demo.began) / 1000, step = calm.matches ? 2 : (2 + Math.floor(t / PICTURE.demoEvery)) % PICTURE.demo.length;
    if (step !== demo.step) { demo.step = step; show(shown.spun, PICTURE.demo[step], { silent: true }); }
    turn = (t / shown.spun.tune.seconds) % 1;
  }
  stage.draw({ spun: shown.spun, count: level(), turn, notes: shown.notes });
}
function controls() {
  const label = (button, name, text) => { if (button.dataset.now === name) return; button.dataset.now = name; button.replaceChildren(icon(name)); button.setAttribute('aria-label', text); };
  playButton.hidden = Boolean(demo); muteButton.hidden = Boolean(demo);
  label(playButton, player.playing ? 'pause' : 'play', player.playing ? 'Pause' : 'Play');
  label(muteButton, player.muted ? 'muted' : 'sound', player.muted ? 'Turn sound on' : 'Turn sound off');
  tapNote.hidden = !player.needsTap || player.muted;
  if (draft && draft.clipping !== player.clipping) { draft.clipping = player.clipping; importer?.refresh(); }
}

/* Screens */

function put(node) {
  const had = panel.contains(document.activeElement); panel.replaceChildren(node); panel.scrollTop = 0;
  // Someone using a keyboard shouldn't be thrown back to the top of the page.
  if (had) (panel.querySelector('[data-main]') ?? panel.querySelector('button:not(:disabled)'))?.focus({ preventScroll: true });
}
function render() {
  for (const b of document.querySelectorAll('[data-tab]')) b.setAttribute('aria-pressed', b.dataset.tab === tab);
  document.body.dataset.tab = tab;
  if (tab === 'guess') renderGuess(); else if (tab === 'explore') renderExplore(); else renderMine();
}
function go(next) { if (draft && next !== 'mine') dropDraft(); if (next !== tab) { tab = next; message = ''; render(); scrollTo(0, 0); } }

function renderGuess() {
  if (!game) {
    if (pack === 'mine' && !mine.length) pack = 'all';
    if (!demo) startDemo();
    put(homeScreen({ packs: [{ id: 'all', name: 'Everything' }, ...PACKS, ...(mine.length ? [{ id: 'mine', name: 'My tunes' }] : [])], pack, onPack: (id) => { pack = id; render(); }, onStart: start })); return;
  }
  const round = roundOf(game), over = isOver(round);
  show(spunOf(round.tune), over ? MAX_CIRCLES : circlesOf(round), { notes: over });
  if (finished) put(summaryScreen({ game, tunes: byId(), onAgain: start, onPacks: () => { game = null; render(); }, onHear: hear }));
  else put(guessScreen({ game, tunes: byId(), onGuess: (id) => step(guess(game, id)), onMore: () => step(addCircles(game)), onGiveUp: () => step(giveUp(game)), onNext: next }));
}
function step(to) { game = to; player.play(); render(); }
function start() {
  game = newGame(tunes(), pack, rng, heard); finished = false; for (const r of game.rounds) heard.add(r.tune);
  shown.spun = null; renderGuess(); player.play(); scrollTo(0, 0);
}
function next() { const to = nextRound(game); if (to) { game = to; shown.spun = null; render(); player.play(); } else { finished = true; render(); } }

function hear(id) { explore.id = id; explore.count = 40; if (tab === 'explore') render(); else go('explore'); player.play(); }
function renderExplore() {
  if (!byId().has(explore.id)) explore.id = 'fur-elise';
  const spun = spunOf(explore.id); show(spun, explore.count, { notes: explore.notes });
  put(exploreScreen({ spun, count: explore.count, notes: explore.notes, groups: [...PACKS, { id: 'mine', name: 'My tunes' }].map((p) => ({ name: p.name, tunes: tunes().filter((t) => t.pack === p.id) })),
    onTune: (id) => { explore.id = id; render(); $('tune').focus({ preventScroll: true }); player.play(); },
    onCount: (n) => { explore.count = n; show(spun, n, { notes: explore.notes }); }, onNotes: (on) => { explore.notes = on; shown.notes = on; } }));
}

/* The player's own tunes */

function renderMine() {
  if (draft) { importer = importScreen({ draft, bars: draft.bars, on: drafting }); put(importer.node); return; }
  importer = null; if (!demo) startDemo();
  put(mineScreen({ tunes: mine, message, onFile: open, onHear: hear, onRemove: (id) => { mine = mine.filter((t) => t.id !== id); saveMine(mine); heard.delete(id); if (game?.rounds.some((r) => r.tune === id || r.choices.includes(id))) game = null; render(); }, onPlay: () => { pack = 'mine'; game = null; go('guess'); start(); } }));
}
function fail(text) { job++; draft = null; message = text; if (tab === 'mine') render(); }
function dropDraft() { job++; if (draft?.busy) stopListening(); player.endClip(); draft = null; }

async function open(file) {
  const mineJob = ++job; message = ''; draft = null;
  if (file.size > IMPORT.maxBytes) { fail('That file is too big. Try one under 80 MB.'); return; }
  const title = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim().slice(0, IMPORT.titleLength), base = { title, start: 0, length: IMPORT.seconds, loop: null, busy: null, note: '', clipping: false };
  message = 'Reading the file…'; render();
  try {
    const bytes = await file.arrayBuffer(); if (job !== mineJob) return;
    if (isMidi(new Uint8Array(bytes))) {
      const { parts, seconds } = readMidi(new Uint8Array(bytes)), part = likelyPart(parts, seconds);
      draft = { ...base, kind: 'midi', parts, part, seconds: Math.max(1, seconds), line: null, bars: noteBars }; draft.length = Math.min(draft.length, draft.seconds); usePart(part);
    } else {
      const sound = await decode(bytes); if (job !== mineJob) return;
      if (sound.seconds < 2) throw new Error('That recording is too short. It needs at least two seconds.');
      draft = { ...base, kind: 'audio', sound, seconds: sound.seconds, length: Math.min(IMPORT.seconds, Math.floor(sound.seconds * 2) / 2), bars: soundBars, note: 'Move the window to the part people would know. One clear voice or instrument works best.' };
    }
    message = ''; if (tab === 'mine') render();
  } catch (e) { if (job === mineJob) fail(e.message || 'That file couldn’t be read.'); }
}
function noteBars(columns) {
  const { notes } = draft.parts[draft.part], pitches = notes.map((n) => n.midi), low = Math.min(...pitches), span = Math.max(6, Math.max(...pitches) - low), step = Math.max(1, Math.ceil(notes.length / columns / 2));
  return notes.filter((_, i) => i % step === 0).map((n) => ({ x: n.at / draft.seconds, low: (n.midi - low) / span - 0.04, high: (n.midi - low) / span + 0.04 }));
}
function soundBars(columns) {
  const { data } = draft.sound, size = data.length / columns, out = []; let most = 0.001;
  for (let c = 0; c < columns; c++) { let top = 0; const end = Math.floor((c + 1) * size); for (let i = Math.floor(c * size); i < end; i += 8) top = Math.max(top, Math.abs(data[i])); most = Math.max(most, top); out.push(top); }
  return out.map((v, c) => ({ x: c / columns, low: 0.5 - v / most / 2, high: 0.5 + v / most / 2 }));
}
function usePart(i) { draft.part = i; draft.line = oneLine(draft.parts[i].notes); draft.start = Math.min(draft.line[0]?.at ?? 0, Math.max(0, draft.seconds - IMPORT.shortest)); recut(); }
/** Put the chosen stretch on the stage. */
function useLoop(loop) {
  draft.loop = loop; if (!loop) return;
  const spun = spin({ id: `draft-${++job}`, ...loop }); shown.spun = null; show(spun, MAX_CIRCLES, { notes: true });
}
function recut() {
  const loop = cutLoop(draft.line, draft.start, draft.length, IMPORT);
  draft.note = loop ? '' : 'There aren’t enough notes here. Move the start, or make it longer.'; useLoop(loop); if (!loop) startDemo();
}
let soon = 0;
const drafting = {
  start(s) { draft.start = s; this.moved(); }, length(s) { draft.length = s; draft.start = Math.min(draft.start, Math.max(0, draft.seconds - s)); this.moved(); },
  moved() {
    player.endClip();
    if (draft.kind === 'audio') { if (draft.loop) { draft.loop = null; startDemo(); } draft.note = ''; return; }
    clearTimeout(soon); soon = setTimeout(() => { if (draft?.kind === 'midi') { recut(); importer?.refresh(); } }, 120);
  },
  part(i) { usePart(i); importer.node.querySelector('.overview') && render(); },
  clip() { if (player.clipping) player.endClip(); else player.clip(draft.sound, draft.start, draft.length); },
  async convert() {
    player.endClip(); const mineJob = ++job, own = draft; own.busy = 'Getting ready…'; own.note = ''; importer.refresh();
    try {
      const notes = await notesIn(own.sound, own.start, own.length, (done) => { if (job === mineJob) { own.busy = `Listening… ${Math.round(done * 100)}%`; importer?.refresh(); } });
      if (job !== mineJob) return;
      own.busy = null; const loop = cutLoop(oneLine(notes), 0, own.length, IMPORT);
      own.note = loop ? '' : 'No clear tune was found here. Try another part.'; useLoop(loop); if (loop) player.play();
    } catch (e) { if (job !== mineJob) return; own.busy = null; own.note = e.message; }
    importer?.refresh();
  },
  save() {
    const { loop } = draft, tune = { id: `mine-${Date.now().toString(36)}`, pack: 'mine', title: draft.title.trim(), by: 'Your tune', clue: '', ...loop }, before = mine;
    if (mine.length >= IMPORT.keep) { draft.note = `You have ${IMPORT.keep} tunes, which is the most that fit. Remove one first.`; importer.refresh(); return; }
    mine = [tune, ...mine]; const kept = saveMine(mine); if (!kept) { mine = before; draft.note = 'This browser wouldn’t store it. Storage may be full or turned off.'; importer.refresh(); return; }
    dropDraft(); message = `Saved “${tune.title}”.`; render();
  },
  cancel() { dropDraft(); render(); },
};

/* Buttons and keys that are always there */

for (const b of document.querySelectorAll('[data-tab]')) b.addEventListener('click', () => go(b.dataset.tab));
playButton.addEventListener('click', () => (player.playing ? player.pause() : player.play()));
muteButton.addEventListener('click', () => player.mute(!player.muted));
for (const type of ['pointerup', 'keyup']) addEventListener(type, () => player.tap(), { passive: true });
addEventListener('keydown', (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || tab !== 'guess' || /^(INPUT|SELECT)$/.test(e.target.tagName)) return;
  const button = /^[1-4]$/.test(e.key) ? panel.querySelector(`[data-choice="${e.key - 1}"]`) : e.key.toLowerCase() === 'a' || e.key === '+' ? panel.querySelector('[data-more]') : null;
  if (button) { e.preventDefault(); button.click(); }
});
addEventListener('panipuri:update', (e) => { if (draft || player.playing || (game && !finished)) e.preventDefault(); });

render(); requestAnimationFrame(frame);
