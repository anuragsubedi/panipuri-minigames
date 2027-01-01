/** Wires the tune, its circles, the sound, the pictures and the screens together. */
import { FIRST, IMPORT, MAX_CIRCLES, PICTURE, SETTINGS, TONES } from './config.js';
import { PACKS, TUNES } from './tune/tunes.js';
import { readTune } from './tune/parse.js';
import { arrange, canCut } from './tune/arrange.js';
import { spin } from './tune/spin.js';
import { SLIDER, circlesAt, sliderAt } from './wave/scale.js';
import { createPlayer } from './audio/player.js';
import { createDrafting } from './import/drafting.js';
import { createStage } from './ui/stage.js';
import { createCloseup } from './ui/closeup.js';
import { sizesControl } from './ui/sizes.js';
import { wavesPanel } from './ui/waves.js';
import { settingsPanel } from './ui/settings.js';
import { circleCard } from './ui/circle-card.js';
import { libraryScreen } from './ui/library.js';
import { importScreen } from './ui/importer.js';
import { strip } from './ui/strip.js';
import { icon } from './ui/icons.js';
import { loadMine, saveMine } from './storage.js';
import { el } from '../../../shared/js/dom.js';

const $ = (id) => document.getElementById(id), now = () => performance.now() / 1000;
const builtIn = TUNES.map(readTune), calm = matchMedia('(prefers-reduced-motion: reduce)'), find = { text: '', group: 'all' };
let mine = loadMine(), view = 'bench', panel = 'waves', message = '', importer = null;
/** What is on the bench. `spun` is the tune as set up now, with its circles. */
const s = { id: FIRST.tune, count: FIRST.circles, notes: true, picked: null, out: new Set(), settings: { ...SETTINGS }, spun: null };
let grow = { from: FIRST.circles, since: 0 }, build = null, preview = null, idle = calm.matches ? null : now();

const tunes = () => [...mine, ...builtIn], tuneOf = (id) => tunes().find((t) => t.id === id) ?? builtIn[0];
const player = createPlayer({ onState: controls }), stage = createStage($('stage')), closeup = createCloseup($('large'), { onPick: (n) => pick(n), onView: () => $('follow').setAttribute('aria-pressed', closeup.following) });
const sizes = sizesControl({ onCount: (n) => { stopBuild(); setCount(n); }, onPick: pick }), waves = wavesPanel({ onPick: pick });
const settings = settingsPanel({ get: () => s.settings, allowed: (part) => canCut(tuneOf(s.id), part), seconds: () => s.spun.tune.seconds, onChange: change });

/* The tune and its circles */

function respin() { s.spun = spin(arrange(tuneOf(s.id), s.settings), s.out); }
function openTune(id, count = s.count) {
  stopBuild(); s.id = tuneOf(id).id; s.out = new Set(); s.picked = null; if (!canCut(tuneOf(id), s.settings.part)) s.settings.part = 1;
  respin(); s.count = count; grow = { from: count, since: 0 }; player.load(s.spun, count); render();
}
function setCount(n) { if (n === s.count) return; grow = { from: level(), since: now() }; s.count = n; player.circles(n); render(); }
/** The count on screen, on its way from the old one to the new one. */
function level() { const t = calm.matches ? 1 : Math.min(1, (now() - grow.since) / PICTURE.grow); return t >= 1 ? s.count : grow.from + (s.count - grow.from) * t * t * (3 - 2 * t); }
function pick(n) { s.picked = n === s.picked ? null : n; render(); }
let soon = 0;
function change(next) {
  Object.assign(s.settings, next); player.tone(TONES.find((t) => t.id === s.settings.tone)); settings.show(); clearTimeout(soon);
  // A dragged slider asks for many speeds. Only the one it rests on is worth computing.
  soon = setTimeout(() => { respin(); player.swap(s.spun, s.count); render(); }, 70);
}
function leaveOut() { if (!s.out.delete(s.picked)) s.out.add(s.picked); s.out = new Set(s.out); respin(); player.swap(s.spun, s.count); render(); }

/* The build-up: from one circle to all of them */

function startBuild() { build = { step: 0, next: now() + PICTURE.every }; setCount(PICTURE.build[0]); play(); render(); }
function stopBuild() { if (build) { build = null; render(); } }
function buildOn() {
  if (!build || now() < build.next) return; if (!player.playing) { build.next = now() + PICTURE.every; return; }
  build.step++; build.next = now() + PICTURE.every; setCount(PICTURE.build[build.step]); if (build.step === PICTURE.build.length - 1) stopBuild();
}

/* Pictures */

function turnNow() {
  if (idle === null) return player.turn();
  // Before the first press of Play the circles turn once, without sound.
  const t = (now() - idle) / s.spun.tune.seconds; if (t >= 1) { idle = null; return 0; } return t;
}
function play() { if (idle !== null) { player.seek(turnNow()); idle = null; } player.play(); }
function frame() {
  requestAnimationFrame(frame); buildOn(); const turn = turnNow();
  if (view === 'add') { if (preview) stage.draw({ spun: preview, count: MAX_CIRCLES, turn: player.turn(), notes: true, picked: null }); return; }
  const scene = { spun: s.spun, count: level(), turn, notes: s.notes, picked: s.picked };
  if (view === 'large') closeup.draw(scene); else if (view === 'bench') { stage.draw(scene); if (panel === 'waves') waves.draw({ ...scene, count: s.count }); }
}

/* What the page says */

const label = (button, name, text) => { if (button.dataset.now === name) return; button.dataset.now = name; button.replaceChildren(icon(name)); button.setAttribute('aria-label', text); };
function controls() {
  for (const b of [$('play'), $('large-play')]) label(b, player.playing ? 'pause' : 'play', player.playing ? 'Pause' : 'Play');
  label($('mute'), player.muted ? 'muted' : 'sound', player.muted ? 'Turn sound on' : 'Turn sound off'); $('tap').hidden = !player.needsTap || player.muted;
  const draft = drafting?.draft; if (draft && draft.clipping !== player.clipping) { draft.clipping = player.clipping; importer?.refresh(); }
}
function card(into) {
  const had = into.contains(document.activeElement); into.replaceChildren(circleCard(s, { onOut: leaveOut, onAdd: () => { stopBuild(); setCount(s.picked); }, onClose: () => pick(null) })); if (had) into.querySelector('.btn')?.focus({ preventScroll: true });
}
let named = '';
function render() {
  const tune = tuneOf(s.id), { count, spun } = s, many = `${count} ${count === 1 ? 'circle' : 'circles'}`, left = [...s.out].filter((n) => n <= count).length, rest = `${spun.right(count)} of ${spun.tune.notes.length} in tune${left ? `, ${left} left out` : ''}`;
  if (named !== tune.id) { named = tune.id; $('tune').replaceChildren(el('span', { class: 'tunebar__strip' }, [strip(tune)]), el('span', { class: 'tunebar__text' }, [el('strong', { text: tune.title }), el('span', { text: tune.by })]), el('span', { class: 'tunebar__all' }, [icon('list'), 'All tunes'])); $('tune').setAttribute('aria-label', `${tune.title}. Choose another tune`); }
  for (const node of [$('read'), $('large-read')]) node.replaceChildren(el('strong', { text: many }), ' ', el('span', { text: rest }));
  $('notes').setAttribute('aria-pressed', s.notes); $('build').textContent = build ? 'Stop' : 'Build it up';
  sizes.show(s); card($('card')); card($('large-card')); $('large-count').value = sliderAt(count, MAX_CIRCLES); $('large-count').setAttribute('aria-valuetext', many); settings.show();
  for (const b of document.querySelectorAll('[data-panel]')) b.setAttribute('aria-pressed', b.dataset.panel === panel);
  const body = panel === 'waves' ? waves.node : settings.node; if ($('panel').firstChild !== body) $('panel').replaceChildren(body);
  controls();
}

/* Screens. Each one is a step in the browser's history, so the phone's back gesture closes it. */

function open(next) { if (view === next) return; history[view === 'bench' ? 'pushState' : 'replaceState']({ view: next }, ''); enter(next); }
const close = () => history.back();
function enter(next) {
  const was = view; if (was === next) return; view = next; document.body.dataset.view = next;
  if (was === 'add') { drafting.drop(); preview = null; importer = null; player.load(s.spun, s.count); }
  if (next === 'add') { stopBuild(); player.pause(); idle = null; }
  $('library').hidden = next !== 'library'; $('add').hidden = next !== 'add'; $('bench').hidden = next === 'library';
  if (next === 'large') { $('closeup').showModal(); closeup.open(); } else if ($('closeup').open) $('closeup').close();
  if (next === 'library') renderLibrary(); else $('library').replaceChildren();
  if (next !== 'large' && was !== 'large') scrollTo(0, 0); if (next === 'bench') { render(); ({ library: $('tune'), add: $('tune'), large: $('enlarge') })[was]?.focus({ preventScroll: true }); }
}
addEventListener('popstate', (e) => enter(['library', 'large'].includes(e.state?.view) ? e.state.view : 'bench'));
function renderLibrary() {
  $('library').replaceChildren(libraryScreen({ groups: PACKS, tunes: tunes(), current: s.id, message, find, onClose: close, onFile: (f) => drafting.open(f),
    onOpen: (id) => { openTune(id); close(); play(); },
    onRemove: (id) => { mine = mine.filter((t) => t.id !== id); saveMine(mine); message = ''; if (s.id === id) openTune(FIRST.tune); renderLibrary(); } })); message = '';
}

/* Adding a tune from a file */

const renderAdd = () => { importer = importScreen({ draft: drafting.draft, bars: drafting.bars, on: drafting }); $('add').replaceChildren(importer.node); };
const drafting = createDrafting({ player, onCancel: close, onRefresh: () => importer?.refresh(), onRebuild: () => { if (view === 'add') renderAdd(); },
  onMessage(text) { message = text; if (view === 'library') { renderLibrary(); scrollTo(0, 0); } },
  onDraft() { if (view !== 'library') { drafting.drop(); return; } message = ''; open('add'); preview = null; document.body.toggleAttribute('data-preview', false); renderAdd(); },
  onLoop(loop, start) { preview = loop ? spin(arrange({ id: 'draft', ...loop })) : null; document.body.toggleAttribute('data-preview', Boolean(loop)); if (!loop) { player.pause(); return; } player.load(preview, MAX_CIRCLES); if (start) player.play(); },
  onSave(tune) {
    if (mine.length >= IMPORT.keep) return `You have ${IMPORT.keep} tunes, which is the most that fit. Remove one first.`;
    if (!saveMine([tune, ...mine])) return 'This browser wouldn’t store it. Storage may be full or turned off.';
    mine = [tune, ...mine]; openTune(tune.id); close(); return '';
  } });

/* Buttons that are always there */

const press = (id, run) => $(id).addEventListener('click', run), toggle = () => { if (player.playing) player.pause(); else if (view === 'add') player.play(); else play(); };
press('play', toggle); press('large-play', toggle); press('mute', () => player.mute(!player.muted)); press('tune', () => open('library'));
press('enlarge', () => open('large')); press('shrink', close); press('in', () => closeup.zoom(1.6)); press('out', () => closeup.zoom(1 / 1.6)); press('fit', () => closeup.fit()); press('follow', () => closeup.follow(!closeup.following));
press('notes', () => { s.notes = !s.notes; render(); }); press('build', () => (build ? stopBuild() : startBuild()));
for (const b of document.querySelectorAll('[data-panel]')) b.addEventListener('click', () => { panel = b.dataset.panel; render(); });
Object.assign($('large-count'), { min: 0, max: SLIDER, step: 0.5 }); $('large-count').addEventListener('input', (e) => { stopBuild(); setCount(circlesAt(Number(e.target.value), MAX_CIRCLES)); });
$('closeup').addEventListener('cancel', (e) => { e.preventDefault(); close(); });
for (const [id, name] of [['shrink', 'close'], ['in', 'plus'], ['out', 'minus'], ['fit', 'fit'], ['follow', 'follow']]) $(id).append(icon(name));
$('enlarge').append(icon('large')); $('sizes').append(sizes.node);
for (const type of ['pointerup', 'keyup']) addEventListener(type, () => player.tap(), { passive: true });
addEventListener('panipuri:update', (e) => { if (view !== 'bench' || player.playing) e.preventDefault(); });

history.replaceState(null, ''); respin(); player.load(s.spun, s.count); render(); requestAnimationFrame(frame);
