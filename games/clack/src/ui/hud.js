/** All buttons and sheets around the 3D view. Shows what it is told and reports taps through `on`. */
import { el } from '../../../../shared/js/dom.js';
import { CAMERA, FINISHES, LIMITS, PALETTE, PATH, SPEEDS } from '../config.js';
import { PLACES } from '../room.js';
import { SCHEMES } from '../layout/color.js';
import { MURALS, PICTURES } from '../layout/pictures.js';
import { PRESETS } from '../layout/presets.js';
import { SHAPES } from '../layout/shapes.js';
import { STACKS } from '../layout/stacks.js';
import { SOUNDS } from '../audio/sound.js';
import { THEMES } from '../view/themes.js';
import { MODES, TOOLS } from '../input/modes.js';
import * as P from '../layout/pieces.js';
import { drawThumb } from './thumbs.js';
import { icon } from './icons.js';
import { createLearn } from './learn.js';

const VIEW_NAMES = { auto: 'Auto', chase: 'Chase', top: 'Above', free: 'Free' };
const SCHEME_NAMES = { solid: 'One', stripe: 'Stripes', fade: 'Fade', rainbow: 'Rainbow' };
const SOUND_NAMES = { real: 'Real', chimes: 'Chimes', off: 'Off' };
const SPEED_NAMES = { 0.25: '¼×', 0.5: '½×', 1: '1×', 2: '2×' };

const button = (label, name, click, cls = 'tool') => el('button', { class: cls, attrs: { type: 'button', 'aria-label': label, title: label }, on: { click } }, [icon(name)]);
const labelled = (label, name, click) => el('button', { class: 'tool tool--named', attrs: { type: 'button' }, on: { click } }, [icon(name), el('span', { text: label })]);

/** A row of choices where one is pressed. */
function choice(title, options, pick) {
  const buttons = options.map(([value, text]) => el('button', { class: 'seg__item', text, attrs: { type: 'button' }, on: { click: () => pick(value) } }));
  const node = el('div', { class: 'seg', attrs: { role: 'group', 'aria-label': title } }, buttons);
  return { node, set: (v) => buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === v))) };
}

function slider(title, { min, max, step }, show, input) {
  const out = el('output', { class: 'row__value' });
  const range = el('input', { class: 'range', attrs: { type: 'range', min, max, step, 'aria-label': title } });
  range.addEventListener('input', () => { out.textContent = show(+range.value); input(+range.value, false); });
  range.addEventListener('change', () => input(+range.value, true));
  return { node: el('label', { class: 'row' }, [el('span', { class: 'row__name', text: title }), range, out]), set: (v) => { range.value = v; out.textContent = show(v); } };
}

function toggle(title, note, change) {
  const box = el('input', { class: 'switch', attrs: { type: 'checkbox', role: 'switch' } });
  box.addEventListener('change', () => change(box.checked));
  return { node: el('label', { class: 'row' }, [el('span', { class: 'row__name' }, [title, el('small', { text: note })]), box]), set: (v) => { box.checked = v; } };
}

/** Minus, a reading and plus. */
function stepper(name, less, more, change) {
  const out = el('output', { class: 'step__value' }), down = button(less, 'minus', () => change(-1)), up = button(more, 'plus', () => change(1));
  return { node: el('div', { class: 'step', attrs: { role: 'group', 'aria-label': name } }, [down, out, up]), down, up, set: (text) => { if (out.textContent !== text) out.textContent = text; } };
}
const heightText = (h) => `Height ${Math.round(h * 10) / 10}`;

export function createHud(root, on, stages) {
  const surface = el('canvas', { class: 'view', attrs: { tabindex: '0', role: 'application', 'aria-label': 'Room full of dominoes. Arrow keys turn the view, plus and minus zoom, Space topples.' } });
  const toast = el('p', { class: 'toast', attrs: { role: 'status', 'aria-live': 'polite' } });
  const count = el('span', { class: 'count' });
  const undo = button('Undo', 'undo', on.undo), redo = button('Redo', 'redo', on.redo);
  const top = el('div', { class: 'corner' }, [count, undo, redo, button('Go to', 'fit', () => open('places')), button('Menu', 'menu', () => open('menu'))]);

  // Build dock
  const modeButtons = Object.fromEntries(Object.entries(MODES).map(([id, m]) => [id, el('button', { class: 'mode', attrs: { type: 'button' }, on: { click: () => on.mode(id) } }, [icon(m.icon), el('span', { text: m.name })])]));
  const modes = el('div', { class: 'modes', attrs: { role: 'group', 'aria-label': 'Mode' } }, Object.values(modeButtons));
  const topple = () => el('button', { class: 'go', attrs: { type: 'button' }, on: { click: on.topple } }, [icon('tip'), el('span', { text: 'Topple' })]);
  const goes = [topple(), topple(), topple()];
  const remix = labelled('Edit a copy', 'remix', on.remix);
  const toolButtons = Object.fromEntries(Object.entries(TOOLS).map(([id, t]) => [id, labelled(t.name, t.icon, () => on.tool(id))]));
  const shapes = labelled('Shapes', 'add', () => open('add'));
  const tools = el('div', { class: 'dock tools', attrs: { role: 'group', 'aria-label': 'Tools' } }, [...Object.values(toolButtons), shapes]);
  const buildDock = el('div', { class: 'dock dock--build' }, [labelled('Style', 'style', () => open('style')), labelled('Builds', 'folder', () => open('builds')), goes[0]]);
  const viewDock = el('div', { class: 'dock dock--view' }, [labelled('Builds', 'folder', () => open('builds')), remix, goes[1]]);

  // What the tool in hand does, and how high it builds
  const says = el('p', { class: 'bar__text', attrs: { role: 'status' } });
  const height = stepper('Height of new dominoes', 'Lower', 'Higher', on.height);
  const here = el('button', { class: 'mini mini--main', text: 'Here', attrs: { type: 'button' }, on: { click: on.here } });
  const bar = el('div', { class: 'bar' }, [says, here, height.node]);

  // An empty sandbox offers a first step instead of a blank floor.
  const big = (text, name, click) => el('button', { class: 'first', attrs: { type: 'button' }, on: { click } }, [icon(name), el('span', { text })]);
  const firstSteps = el('div', { class: 'firsts', attrs: { hidden: '' } }, [
    el('b', { text: 'Your own room. How do you want to start?' }),
    el('div', { class: 'firsts__row' }, [big('Draw a line', 'draw', on.draw), big('One by one', 'one', () => on.tool('place')), big('Add a shape', 'add', () => open('add')), big('Surprise me', 'stack', on.surprise)]),
  ]);

  // Play dock
  const views = choice('Camera', Object.entries(VIEW_NAMES), on.view);
  const speeds = choice('Speed', SPEEDS.map((s) => [s, SPEED_NAMES[s]]), on.speed);
  const reset = el('button', { class: 'go go--quiet', attrs: { type: 'button' }, on: { click: on.reset } }, [icon('stand'), el('span', { text: 'Reset' })]);
  const tally = el('p', { class: 'tally', attrs: { role: 'status' } });
  const fill = el('button', { class: 'go go--fill', attrs: { type: 'button' }, on: { click: on.fill } }, [icon('fill'), el('span', { text: 'Fill the gap' })]);
  const playDock = el('div', { class: 'dock dock--play' }, [views.node, speeds.node, reset, fill]);

  // Selected piece
  const size = stepper('Size', 'Smaller', 'Bigger', on.resize), rise = stepper('Height', 'Lower', 'Higher', on.height);
  size.set('Size');
  const starts = button('Push this domino first', 'flag', on.starts);
  const pickedHint = el('p', { class: 'bar__text' });
  const picked = el('div', { class: 'picked' }, [
    pickedHint,
    el('div', { class: 'picked__row' }, [size.node, rise.node]),
    el('div', { class: 'picked__row' }, [button('Turn left', 'left', () => on.turn(-1)), button('Turn right', 'right', () => on.turn(1)), starts,
      button('Copy', 'copy', on.copy), button('Delete', 'bin', on.remove), button('Done', 'done', on.done, 'tool tool--done')]),
  ]);

  // Grab points along a picked line. Drag one to bend the line, tap it to set its height.
  const grips = el('div', { class: 'grips' }), dots = [];
  function dot(k) {
    const b = el('button', { class: 'grip', attrs: { type: 'button', 'aria-label': `Grab point ${k + 1}` } });
    let id = null, from = null, moved = false;
    const at = (e) => { const q = grips.getBoundingClientRect(), z = grips.offsetWidth / q.width || 1; return [(e.clientX - q.left) * z, (e.clientY - q.top) * z]; };
    b.addEventListener('pointerdown', (e) => { if (id !== null) return; e.preventDefault(); b.setPointerCapture(e.pointerId); id = e.pointerId; from = at(e); moved = false; on.handle(k, 'down', ...from); });
    b.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; const p = at(e); if (!moved && Math.hypot(p[0] - from[0], p[1] - from[1]) < 6) return; moved = true; on.handle(k, 'move', ...p); });
    b.addEventListener('pointerup', (e) => { if (e.pointerId === id) { id = null; on.handle(k, 'up'); } });
    b.addEventListener('pointercancel', (e) => { if (e.pointerId === id) { id = null; on.handle(k, 'cancel'); } });
    b.addEventListener('click', (e) => { if (!e.detail) { on.handle(k, 'down', 0, 0); on.handle(k, 'up'); } });
    return b;
  }

  // A thumb-sized handle that turns and tilts the view, for those who never find the two-finger twist.
  const turner = el('button', { class: 'turner', attrs: { type: 'button', 'aria-label': 'Turn the view. Drag, or use the arrow keys' } }, [icon('turn'), el('span', { text: 'Turn' })]);
  let from0 = null, turned = false;
  turner.addEventListener('pointerdown', (e) => { turner.setPointerCapture(e.pointerId); from0 = { x: e.clientX, y: e.clientY }; turned = false; });
  turner.addEventListener('pointermove', (e) => {
    if (!from0) return;
    const dx = e.clientX - from0.x, dy = e.clientY - from0.y;
    if (!turned && Math.hypot(dx, dy) < 5) return;
    turned = true;
    from0 = { x: e.clientX, y: e.clientY };
    on.turnView(dx * 1.5, dy * 1.5);
  });
  for (const type of ['pointerup', 'pointercancel']) turner.addEventListener(type, () => { from0 = null; });
  turner.addEventListener('click', () => { if (!turned) say('Drag this button to turn and tilt the view'); turned = false; });
  turner.addEventListener('keydown', (e) => { const step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] }[e.key]; if (step) { e.preventDefault(); e.stopPropagation(); on.turnView(...step); } });

  // Sheets
  const words = el('input', { class: 'field', attrs: { type: 'text', maxlength: LIMITS.textLength, placeholder: 'HAPPY BIRTHDAY', 'aria-label': 'Words', autocomplete: 'off', enterkeyhint: 'done' } });
  const wordForm = el('form', { class: 'inline' }, [words, el('button', { class: 'mini mini--main', text: 'Add', attrs: { type: 'submit' } })]);
  wordForm.addEventListener('submit', (e) => { e.preventDefault(); if (words.value.trim()) { const text = words.value; words.value = ''; words.blur(); close(); on.addWords(text); } });
  const file = el('input', { attrs: { type: 'file', accept: 'image/*', hidden: '' } });
  file.addEventListener('change', () => { if (file.files[0]) { close(); on.addPhoto(file.files[0]); } file.value = ''; });
  const chip = (text, click, extra = '') => el('button', { class: `chip ${extra}`, text, attrs: { type: 'button' }, on: { click } });
  // Pictures of everything that can be added, drawn the first time the sheet opens.
  const look = { ...P.DEFAULT_STYLE }, plain = { ...look, color: { scheme: 'solid', a: 0, b: 1 } }, thumbs = [];
  const names = {};
  const tile = (kind, id, name, make) => {
    const art = el('canvas', { class: 'tile__art', attrs: { 'aria-hidden': 'true' } });
    names[`${kind}:${id}`] = name.toLowerCase();
    thumbs.push(() => drawThumb(art, make()));
    return el('button', { class: 'tile', attrs: { type: 'button' }, on: { click: () => { close(); on.add(kind, id); } } }, [art, el('span', { text: name })]);
  };
  const tiles = (title, list, note) => el('div', { class: 'group' }, [el('h3', { text: title }), note && el('p', { class: 'hint', text: note }), el('div', { class: 'tiles' }, list)]);
  const photo = el('button', { class: 'tile', attrs: { type: 'button' }, on: { click: () => file.click() } }, [el('span', { class: 'tile__art tile__art--icon' }, [icon('camera')]), el('span', { text: 'Your photo' })]);
  const dotsTile = el('button', { class: 'tile', attrs: { type: 'button' }, on: { click: () => { close(); on.add('mark'); } } }, [el('span', { class: 'tile__art tile__art--icon' }, [icon('marks')]), el('span', { text: 'Dots' })]);
  const addSheet = sheet('Shapes', [
    tiles('Lines', Object.entries(SHAPES).map(([id, q]) => tile('shape', id, q.name, () => P.makeShape(id, 0, 14, look)))),
    tiles('Stacks and extras', [...Object.entries(STACKS).map(([id, q]) => tile('stack', id, q.name, () => P.makeStack(id, 0, 14, look))), tile('tower', 0, 'Tower', () => P.makeTower(0, 14, look.color)),
      tile('tree', 0, 'Tree', () => P.makeTree(0, 14, look)), tile('ball', 0, 'Ball', () => P.makeBall(0, 14, plain.color))], 'A tree splits one push into many.'),
    tiles('Marks', [dotsTile], 'Guides to build along. Dominoes and balls never touch them.'),
    el('div', { class: 'group' }, [el('h3', { text: 'Words' }), el('p', { class: 'hint', text: 'They stand blank and spell themselves out as they fall.' }), wordForm]),
    tiles('Pictures', [...Object.entries({ ...PICTURES, ...MURALS }).map(([id, q]) => tile('picture', id, q.name, () => P.makePicture(id, 0, 14))), photo], 'Photos stay on this device.'),
    file,
  ]);

  const schemes = choice('Colours', SCHEMES.map((s) => [s, SCHEME_NAMES[s]]), (scheme) => on.style({ color: { scheme } }, true));
  const swatches = (key, name) => {
    const items = PALETTE.map((c, i) => el('button', { class: 'swatch', style: { '--c': c.hex }, attrs: { type: 'button', 'aria-label': `${name}: ${c.name}`, title: c.name }, on: { click: () => on.style({ color: { [key]: i } }, true) } }));
    const node = el('div', { class: 'swatches', attrs: { role: 'group', 'aria-label': name } }, items);
    return { node, set: (v) => items.forEach((b, i) => b.setAttribute('aria-pressed', String(i === v))) };
  };
  const first = swatches('a', 'First colour'), second = swatches('b', 'Second colour');
  const scale = slider('Size', { min: PATH.size.min, max: PATH.size.max, step: 0.1 }, (v) => `${v.toFixed(1)}×`, (v, done) => on.style({ size: v }, done));
  const spacing = slider('Gap', { min: PATH.spacing.min, max: PATH.spacing.max, step: 0.05 }, (v) => (v < 0.45 ? 'Tight' : v > 0.6 ? 'Wide' : 'Normal'), (v, done) => on.style({ spacing: v }, done));
  const grow = toggle('Growing', 'Each domino is bigger than the last', (v) => on.style({ grow: v }, true));
  const bridge = toggle('Bridges', 'Climb over lines already there', (v) => on.style({ bridge: v }, true));
  const joining = toggle('Join ends', 'New lines connect to nearby ends', (v) => on.joins(v));
  const finishes = choice('Finish', FINISHES.map((f) => [f.id, f.name]), (finish) => on.style({ finish }, true));
  const repeats = choice('Repeat', [1, 2, 4, 6, 8, 12].map((n) => [n, n === 1 ? 'Once' : `×${n}`]), on.repeat);
  const repeatRow = el('div', { class: 'group' }, [el('h3', { text: 'Repeat drawing' }), el('p', { class: 'hint', text: 'Copies your line in a ring around the middle of the table or rug.' }), repeats.node]);
  const styleNote = el('p', { class: 'hint' });
  const styleSheet = sheet('Style', [styleNote, finishes.node, schemes.node, first.node, second.node, scale.node, spacing.node, grow.node, bridge.node, joining.node, repeatRow]);

  const shotList = el('div', { class: 'list' });
  const addShot = el('button', { class: 'mini mini--main', text: 'Add a camera here', attrs: { type: 'button' }, on: { click: on.addShot } });
  const shotSheet = sheet('Shots', [el('p', { class: 'hint', text: 'Frame a view, then add it. When the falling dominoes get near what it looks at, the film cuts to it.' }), addShot, shotList]);

  const buildName = el('input', { class: 'field', attrs: { type: 'text', maxlength: 30, placeholder: 'Name this build', 'aria-label': 'Name this build', autocomplete: 'off' } });
  const saveForm = el('form', { class: 'inline' }, [buildName, el('button', { class: 'mini mini--main', text: 'Save', attrs: { type: 'submit' } })]);
  saveForm.addEventListener('submit', (e) => { e.preventDefault(); if (on.save(buildName.value.trim())) { buildName.value = ''; buildName.blur(); } });
  const saved = el('div', { class: 'list' });
  const themes = choice('Light', Object.entries(THEMES).map(([id, t]) => [id, t.name]), on.theme);
  const sounds = choice('Sound', SOUNDS.map((s) => [s, SOUND_NAMES[s]]), on.sound);
  const saveGroup = el('div', { class: 'group' }, [saveForm]);
  const buildsSheet = sheet('Builds', [
    el('div', { class: 'group' }, [el('button', { class: 'idea idea--mine', attrs: { type: 'button' }, on: { click: () => { on.mine(); close(); } } }, [el('b', { text: 'My sandbox' }), el('small', { text: 'The room you’re building' })]), saveGroup, saved]),
    el('div', { class: 'group' }, [el('h3', { text: 'Ready-made, to watch or copy' }), el('div', { class: 'ideas' }, PRESETS.map((p) => el('button', { class: 'idea', attrs: { type: 'button' }, on: { click: () => { on.preset(p.id); close(); } } }, [el('b', { text: p.name }), el('small', { text: p.note })])))]),
  ]);
  const clear = el('button', { class: 'clear', attrs: { type: 'button' }, on: { click: () => { on.clear(); close(); } } }, [icon('bin'), el('span', { text: 'Clear room' })]);
  const echo = el('button', { class: 'clear', attrs: { type: 'button' }, on: { click: on.echo } }, [icon('eye'), el('span', { text: 'Last fall' })]);
  const aside = el('div', { class: 'aside' }, [echo, clear]);
  const menuSheet = sheet('Menu', [
    el('div', { class: 'group' }, [el('h3', { text: 'Light' }), themes.node]),
    el('div', { class: 'group' }, [el('h3', { text: 'Sound' }), sounds.node]),
    el('div', { class: 'group sandbox-only' }, [el('h3', { text: 'Film' }), el('button', { class: 'mini', text: 'Place cameras', attrs: { type: 'button' }, on: { click: () => open('shots') } })]),
    el('div', { class: 'group group--end' }, [el('button', { class: 'mini mini--main', text: 'Share a link', attrs: { type: 'button' }, on: { click: on.share } })]),
  ]);

  const placesSheet = sheet('Go to', [
    el('div', { class: 'chips' }, [chip('Everything here', () => { on.fit(); close(); }, 'chip--main'), ...PLACES.map((p) => chip(p.name, () => { on.visit(p.id); close(); }))]),
    el('p', { class: 'hint', text: 'Double-tap any table or the floor to go there.' }),
  ]);
  const statsRow = toggle('Show numbers', 'Frames per second and domino counts, for feedback', on.stats);
  const qualities = choice('Graphics', [['auto', 'Auto'], ['low', 'Light'], ['medium', 'Medium'], ['high', 'Full']], on.quality);
  menuSheet.lastChild.insertBefore(el('div', { class: 'group' }, [el('h3', { text: 'Graphics' }), qualities.node, statsRow.node]), menuSheet.lastChild.lastChild);
  // The tutorial has its own dock: only the tools a stage needs
  const learn = createLearn(stages, on.learn);
  const learnUndo = button('Undo', 'undo', on.undo), learnTools = Object.fromEntries(Object.entries(TOOLS).map(([id, t]) => [id, labelled(t.name, t.icon, () => on.tool(id))]));
  const learnDock = el('div', { class: 'dock dock--learn' }, [learnUndo, ...Object.values(learnTools), goes[2]]);
  const learnSheet = sheet('Tutorial', [learn.list]);
  const sheets = { learn: learnSheet, places: placesSheet, builds: buildsSheet, add: addSheet, style: styleSheet, shots: shotSheet, menu: menuSheet };
  const docks = el('div', { class: 'docks' }, [bar, picked, tools, el('div', { class: 'main' }, [modes, viewDock, buildDock]), learnDock, playDock]);
  const stats = el('pre', { class: 'stats', attrs: { 'aria-hidden': 'true', hidden: '' } });
  root.append(surface, top, aside, tally, stats, grips, toast, turner, firstSteps, ...learn.nodes, docks, ...Object.values(sheets));

  // Everything else keeps clear of the docks, however many rows they need.
  new ResizeObserver(() => root.style.setProperty('--dock', `${docks.offsetHeight}px`)).observe(docks);

  function group(title, items, note) {
    return el('div', { class: 'group' }, [el('h3', { text: title }), note && el('p', { class: 'hint', text: note }), el('div', { class: 'chips' }, items)]);
  }
  function sheet(title, content) {
    return el('section', { class: 'sheet', attrs: { hidden: '', 'aria-label': title } }, [
      el('header', { class: 'sheet__head' }, [el('h2', { text: title }), button('Close', 'close', () => close())]), el('div', { class: 'sheet__body' }, content),
    ]);
  }
  let opened = null, from = null, toastTimer = 0;
  function open(name) {
    const again = opened === name;
    close();
    if (again) return;
    from = document.activeElement;
    opened = name;
    sheets[name].hidden = false;
    root.classList.add('has-sheet');
    if (name === 'add') for (const draw of thumbs.splice(0)) draw();
  }
  function close() {
    if (!opened) return;
    const inside = sheets[opened].contains(document.activeElement);
    sheets[opened].hidden = true;
    opened = null;
    root.classList.remove('has-sheet');
    if (inside) (from?.isConnected ? from : surface).focus?.({ preventScroll: true });
  }

  function say(text, ms = 2600) {
    toast.textContent = text;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), ms);
  }
  const press = (b, v) => b.setAttribute('aria-pressed', String(Boolean(v)));
  return {
    surface, open, close,
    get opened() { return opened; },
    say,
    nameOf: (kind, id) => names[`${kind}:${id ?? 0}`] ?? 'piece',
    /** Pixels at the bottom that controls cover. */
    covered: () => docks.offsetHeight,
    /** @param {{x, y, behind}[]} spots screen places of the grab points */
    handles(spots, chosen) {
      if (!spots.length && !dots.length) return;
      while (dots.length < spots.length) { dots.push(dot(dots.length)); grips.append(dots[dots.length - 1]); }
      dots.forEach((b, i) => { const q = spots[i]; b.hidden = !q || q.behind; if (q) { b.style.transform = `translate(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px)`; press(b, i === chosen); } });
    },
    learn,
    tally(text) { if (tally.textContent !== text) tally.textContent = text; },
    stats(text) { stats.textContent = text; },
    /** @param {object} s everything the controls show */
    update(s) {
      root.dataset.mode = s.playing ? 'play' : s.mode;
      root.dataset.ink = THEMES[s.theme].ink;
      count.textContent = `${s.count.toLocaleString('en')} ${s.count === 1 ? 'domino' : 'dominoes'}`;
      undo.disabled = !s.canUndo; redo.disabled = !s.canRedo;
      for (const [id, b] of Object.entries(modeButtons)) press(b, s.mode === id);
      for (const [id, b] of Object.entries(toolButtons)) press(b, s.tool === id);
      press(shapes, s.tool === 'shape' || s.tool === 'mark');
      root.dataset.tool = s.tool;
      root.toggleAttribute('data-tools', s.mode === 'sandbox');
      root.toggleAttribute('data-learn', Boolean(s.learn));
      learn.tiles(s.stages);
      if (s.learn) {
        learnUndo.hidden = !s.learn.tools.length; learnUndo.disabled = !s.canUndo;
        for (const [id, b] of Object.entries(learnTools)) { b.hidden = !s.learn.tools.includes(id); press(b, s.tool === id); }
        goes[2].toggleAttribute('data-ready', s.learn.ready);
        learn.update(s.learn);
      }
      fill.hidden = !s.fill;
      for (const go of goes) { go.disabled = !s.count || s.loading; go.lastChild.textContent = s.loading ? 'Loading…' : 'Topple'; }
      firstSteps.hidden = !s.first;
      saveGroup.hidden = s.mode !== 'sandbox';
      clear.hidden = s.mode !== 'sandbox' || s.playing || !s.count;
      echo.hidden = !s.echo.any; press(echo, s.echoOn); echo.lastChild.textContent = s.echo.stale ? 'Old fall' : 'Last fall'; echo.title = s.echo.stale ? 'The build has changed since this fall' : 'Show where things landed';
      remix.lastChild.textContent = s.showing ? 'Edit a copy' : 'Edit';
      views.set(s.view); speeds.set(s.speed);
      picked.hidden = s.playing || !s.selected || Boolean(s.learn);
      bar.hidden = s.playing || s.mode !== 'sandbox' || Boolean(s.selected) || (!s.hint && !s.canRaise);
      says.textContent = s.hint; here.hidden = !s.armed;
      height.node.hidden = !s.canRaise; height.set(heightText(s.height ?? 0));
      if (s.selected) {
        const t = s.selected.type;
        size.down.disabled = size.up.disabled = t === 'field' || t === 'mark';
        rise.node.hidden = !s.canRaise; rise.set(heightText(s.height ?? 0));
        pickedHint.hidden = t !== 'path';
        pickedHint.textContent = s.grip !== null ? 'Height now moves this point only' : 'Drag a dot to bend the line, tap it for its height';
        starts.hidden = t === 'ball' || t === 'mark';
        press(starts, s.selectedStarts);
      }
      styleNote.textContent = s.selected && s.selected.type !== 'field' ? 'Changing the piece you picked, and new ones.' : 'For the next things you add.';
      finishes.set(s.style.finish); repeats.set(s.repeat); schemes.set(s.style.color.scheme); first.set(s.style.color.a); second.set(s.style.color.b);
      first.node.hidden = s.style.color.scheme === 'rainbow';
      second.node.hidden = !['stripe', 'fade'].includes(s.style.color.scheme);
      scale.set(s.style.size); joining.set(s.joins); spacing.set(s.style.spacing); grow.set(s.style.grow); bridge.set(s.style.bridge);
      themes.set(s.theme); qualities.set(s.quality); statsRow.set(s.stats); stats.hidden = !s.stats; sounds.set(s.sound);
      addShot.disabled = s.shots >= CAMERA.maxShots;
      shotList.replaceChildren(...Array.from({ length: s.shots }, (_, i) => el('div', { class: 'item' }, [
        el('button', { class: 'item__main', text: `Camera ${i + 1}`, attrs: { type: 'button' }, on: { click: () => on.goShot(i) } }), button(`Remove camera ${i + 1}`, 'bin', () => on.removeShot(i)),
      ])));
    },
    /** @param {{at: number, name: string, undo: Function} | null} gone  a build just deleted, which can still come back */
    builds(list, gone = null) {
      const rows = list.map((b, i) => el('div', { class: 'item' }, [
        el('button', { class: 'item__main', attrs: { type: 'button' }, on: { click: () => { on.load(i); close(); } } }, [el('span', { text: b.name }), el('small', { text: `${(b.count ?? 0).toLocaleString('en')} dominoes` })]),
        button(`Delete ${b.name}`, 'bin', () => on.forget(i)),
      ]));
      if (gone) rows.splice(gone.at, 0, el('div', { class: 'item item--gone' }, [el('span', { text: `Deleted ${gone.name}` }), el('button', { class: 'mini', text: 'Undo', attrs: { type: 'button' }, on: { click: gone.undo } })]));
      saved.replaceChildren(...rows);
    },
  };
}
