/** What the sheet shows for each button. Every function returns {title, body, back?} from the piece and the app's actions. */
import { el } from '../../../../shared/js/dom.js';
import { AIRS, HOLDS, LIMITS, PLAYS, SOUNDS, soundOf } from '../config.js';
import { LEVELS } from '../learn/levels.js';
import { MOODS, chordName, degreeName, moodOf, rootName } from '../music/scales.js';
import { addPebble, addRing, inOrder, layerOf, loopTicks, removeLayer, setLayer, setValue } from '../piece/piece.js';
import { PRESETS } from '../piece/presets.js';
import { LOOKS } from '../view/looks.js';
import { button, choices, field, slider, stepper } from './parts.js';

const PLAY_NAMES = { note: 'One note', chord: 'Chord', run: 'Run' };
const SPEEDS = [{ id: 8, name: 'Slow' }, { id: 4, name: 'Even' }, { id: 2, name: 'Quick' }, { id: 1, name: 'Fast' }];
const beats = (ticks) => { const b = ticks / 4; return `${Number.isInteger(b) ? b : b.toFixed(1)} beats`; };

function rings(app) {
  const p = app.piece, full = p.rings.length >= LIMITS.rings, row = (l, name, about) => el('li', { class: 'layer' }, [
    button('', () => app.open('rings', l.id), { cls: 'layer__open', name: `Change ${name}`, key: `open${l.id}` }), el('i', { class: 'dot', dataset: { kin: soundOf(l.sound).kin } }), el('span', { class: 'layer__name', text: name }), el('span', { class: 'layer__about', text: about }),
    button('', () => app.edit(setLayer(p, l.id, { mute: !l.mute })), { cls: 'layer__mute', ic: l.mute ? 'off' : 'on', name: `${l.mute ? 'Unmute' : 'Mute'} ${name}`, key: `mute${l.id}` })]);
  return { title: 'Rings', body: [
    p.rings.length + p.pebbles.length > 0 && el('ul', { class: 'layers' }, [...inOrder(p.rings).reverse().map((r) => row(r, soundOf(r.sound).name, beats(loopTicks(r)))), ...p.pebbles.map((q) => row(q, `${soundOf(q.sound).name} pebble`, `every ${beats(q.gap)}`))]),
    field(full ? 'Five rings is the most a pool can hold' : 'Add a ring', !full && choices('Add a ring', SOUNDS.map((s) => ({ id: s.id, name: s.name, kin: s.kin })), null, (id) => app.edit(addRing(p, id)))),
    p.pebbles.length < LIMITS.pebbles && field('Or throw something in', button('Add a pebble', () => app.edit(addPebble(p, ['glass', 'drop', 'keys'][p.pebbles.length])), { ic: 'plus', key: 'pebble' }), el('p', { class: 'note', text: 'A pebble bounces around the pool and plays a note at each bounce. Drag and let go to throw it.' })),
  ] };
}

function layer(app, id) {
  const p = app.piece, l = layerOf(p, id); if (!l) return rings(app);
  const s = soundOf(l.sound), ring = Boolean(l.notes), set = (change, key) => app.edit(setLayer(app.piece, id, change), key), list = SOUNDS.filter((q) => ring || (!q.drum && !q.bass));
  return { title: ring ? s.name : `${s.name} pebble`, back: () => app.open('rings'), body: [
    slider('Level', l.level, (level) => set({ level }, 'level'), app.seal), slider('Echo', l.echo, (echo) => set({ echo }, 'layer echo'), app.seal, { hint: p.echo < 15 && l.echo > 0 ? 'The echo itself is down. Turn it up in Space.' : null }),
    ring && stepper('Steps', String(l.steps), () => set({ steps: l.steps - 1 }), () => set({ steps: l.steps + 1 }), { min: l.steps <= LIMITS.steps[0], max: l.steps >= LIMITS.steps[1] }),
    ring && field('Speed', choices('Speed', SPEEDS, l.pace, (pace) => set({ pace }), { cls: 'choices--even' }), el('p', { class: 'note', text: `Comes round every ${beats(loopTicks(l))}` })),
    ring && !s.drum && !s.bass && field('Each note plays', choices('Each note plays', PLAYS.map((q) => ({ id: q, name: PLAY_NAMES[q] })), l.play, (play) => set({ play }), { cls: 'choices--even' })),
    field('Sound', choices('Sound', list.map((q) => ({ id: q.id, name: q.name, kin: q.kin })), l.sound, (sound) => set({ sound }))),
    el('div', { class: 'row' }, [button(l.mute ? 'Unmute' : 'Mute', () => set({ mute: !l.mute }), { ic: l.mute ? 'off' : 'on', key: 'mute' }), button('Remove', () => { app.edit(removeLayer(app.piece, id)); app.open('rings'); }, { cls: 'btn--quiet', key: 'remove' })]),
  ] };
}

function mood(app, slot = 0) {
  const p = app.piece, at = Math.min(slot, p.chords.length - 1), chords = (list) => app.edit(setValue(p, 'chords', list)), label = (d) => chordName(p.mood, p.root, d);
  const scale = [0, 1, 2, 3, 4, 5, 6].map((d) => degreeName(p.mood, p.root, d)).join(' ');
  return { title: 'Mood', body: [
    choices('Mood', MOODS.map((m) => ({ id: m.id, name: m.name, about: m.theory })), p.mood, (id) => { const walk = moodOf(p.mood).paths.findIndex((q) => String(q) === String(p.chords)); let next = setValue(p, 'mood', id); if (walk >= 0) next = setValue(next, 'chords', moodOf(id).paths[walk]); app.edit(next); }, { cls: 'choices--big' }),
    stepper('Key', rootName(p.mood, p.root), () => app.edit(setValue(p, 'root', (p.root + 11) % 12)), () => app.edit(setValue(p, 'root', (p.root + 1) % 12))), el('p', { class: 'note', text: `The notes are ${scale}` }),
    field('Chords, in turn', el('div', { class: 'walk' }, [
      ...p.chords.map((d, i) => { const b = button(label(d).name, () => app.open('mood', i), { pressed: i === at, key: `slot${i}`, name: `Chord ${i + 1}: ${label(d).name}` }); b.append(el('small', { text: label(d).roman })); return b; }),
      p.chords.length < LIMITS.chords && button('', () => { app.edit(setValue(p, 'chords', [...p.chords, moodOf(p.mood).paths[2][p.chords.length] ?? 0])); app.open('mood', p.chords.length); }, { ic: 'plus', name: 'Add a chord', key: 'addchord' })])),
    field(p.chords.length > 1 ? `Chord ${at + 1} is` : 'The chord is', choices('Chord', [0, 1, 2, 3, 4, 5, 6].map((d) => ({ id: d, name: label(d).name, about: label(d).roman })), p.chords[at], (d) => chords(p.chords.map((c, i) => (i === at ? d : c)))),
      p.chords.length > 1 && button('Take this chord out', () => chords(p.chords.filter((_, i) => i !== at)), { cls: 'btn--quiet', key: 'dropchord' })),
    p.chords.length > 1 && field('Each lasts', choices('Each lasts', HOLDS.map((h) => ({ id: h, name: h === 1 ? '1 bar' : `${h} bars` })), p.hold, (h) => app.edit(setValue(p, 'hold', h)), { cls: 'choices--even' })),
  ] };
}

function space(app) {
  const p = app.piece, bar = (label, key, more) => slider(label, p[key], (v) => app.edit(setValue(app.piece, key, v), key), app.seal, more);
  return { title: 'Space', body: [
    bar('Echo', 'echo'), bar('Room', 'space'), bar('Drift', 'drift', { hint: 'How far the piece wanders by itself' }), bar('Tempo', 'tempo', { min: LIMITS.tempo[0], max: LIMITS.tempo[1], show: (v) => `${v} bpm` }),
    field('Air', choices('Air', AIRS, p.air, (id) => app.edit(setValue(app.piece, 'air', id)))), p.air !== 'none' && bar('Air level', 'airLevel'),
  ] };
}

function more(app) {
  const { prefs } = app, name = el('input', { class: 'name', attrs: { type: 'text', maxlength: 30, 'aria-label': 'Name for this piece', value: app.suggestName(), 'data-key': 'name' } });
  return { title: 'Pieces and settings', body: [
    el('div', { class: 'row' }, [button('Just listen', () => app.listen(), { cls: 'btn--main', key: 'listen' }), button('Empty pool', () => app.empty(), { key: 'empty' })]),
    field('Fade out after', choices('Fade out after', [{ id: 0, name: 'Never' }, { id: 15, name: '15 min' }, { id: 30, name: '30 min' }, { id: 60, name: '1 hour' }], app.sleep, app.setSleep, { cls: 'choices--even' })),
    field('Start from', el('ul', { class: 'pieces' }, PRESETS.map((q) => el('li', {}, [button(q.name, () => app.load(q.piece), { key: `preset${q.id}` }), el('small', { text: q.about })])))),
    field('Your pieces', el('div', { class: 'row row--save' }, [name, button('Save', () => app.save(name.value), { key: 'save' })]), app.pieces.length > 0 && el('ul', { class: 'pieces pieces--own' }, app.pieces.map((q, i) => el('li', {}, [button(q.name, () => app.loadSaved(i), { key: `own${i}` }), button('', () => app.forget(i), { ic: 'close', cls: 'btn--quiet', name: `Delete ${q.name}`, key: `del${i}` })])))),
    field('Look', choices('Look', LOOKS, prefs.look, (look) => app.setPref('look', look), { cls: 'choices--big' })),
    field('Time of day', choices('Time of day', [{ id: 'now', name: 'Now' }, { id: 7, name: 'Morning' }, { id: 13, name: 'Midday' }, { id: 19.5, name: 'Dusk' }, { id: 1, name: 'Night' }], prefs.hour, (hour) => app.setPref('hour', hour)), el('p', { class: 'note', text: 'Changes the colour of the water and how bright the piece sounds' })),
    el('p', { class: 'note' }, [el('a', { text: 'How it works', attrs: { href: './how.html' } })]),
  ] };
}

function lessons(app) {
  return { title: 'Lessons', body: [el('ol', { class: 'lessons' }, LEVELS.map((l, i) => { const done = app.finished.includes(l.id); return el('li', {}, [button(l.title, () => app.startLesson(i), { key: `lesson${i}`, ic: done ? 'tick' : null, cls: done ? 'is-done' : '' })]); })), el('p', { class: 'note', text: 'Your own piece is kept while you’re in a lesson.' })] };
}

function share(app) {
  const c = app.clip;
  return { title: 'Share', body: [
    el('p', { class: 'note', text: 'The link opens this exact piece, ready to play and change.' }),
    button(c.state === 'working' ? 'Making the sound clip…' : 'Share', () => app.share(), { cls: 'btn--main', ic: 'share', key: 'share', disabled: c.state === 'working' }),
    el('div', { class: 'row' }, [button('Copy link', () => app.copyLink(), { key: 'copy' }), button('Save sound clip', () => app.saveClip(), { key: 'clip', disabled: c.state !== 'ready' })]),
    c.state === 'failed' && el('p', { class: 'note', text: 'This browser couldn’t make a clip, so only the link will be shared.' }),
  ] };
}

const PANELS = { rings: (app, id) => (id ? layer(app, id) : rings(app)), mood, space, more, lessons, share };
export const panel = (app, name, extra) => PANELS[name](app, extra);
