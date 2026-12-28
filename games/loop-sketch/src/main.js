import { DEFAULT_COUNT, MAX_COUNT, SAMPLES, SECONDS } from './config.js';
import { circleCount, circleStop, circleStops } from './state/circles.js';
import { analyze, approximate } from './state/fourier.js';
import { trace } from './state/trace.js';
import { photoEdges } from './state/photo-edges.js';
import { paint } from './ui/draw.js';
import { nepal, pixels } from './source.js';
const $ = (id) => document.getElementById(id);
const canvas = document.querySelector('canvas');
const exactCount = $('count');
const countSlider = $('count-slider');
const countButtons = [
  [$('halve'), (n) => n / 2],
  [$('subtract'), (n) => n - 1],
  [$('add'), (n) => n + 1],
  [$('double'), (n) => n * 2],
];
let photo = null,
  paths = [],
  spectra = [],
  models = [],
  count = DEFAULT_COUNT,
  progress = 0,
  playing = false,
  last = 0,
  request = 0;
function draw() {
  paint(canvas, paths, models, progress, $('preview').checked, $('arms').checked);
}
function refresh() {
  $('position').value = progress;
  $('play').textContent = playing ? 'Pause' : 'Play';
  draw();
}
function reconstruct() {
  models = spectra.map((s) => approximate(s, count));
  draw();
}
function syncCount(keepText = false) {
  if (!keepText) exactCount.value = count;
  countSlider.value = circleStop(count);
  countSlider.setAttribute('aria-valuetext', count + (count === 1 ? ' circle' : ' circles'));
  for (const [button, adjust] of countButtons)
    button.setAttribute('aria-disabled', circleCount(adjust(count)) === count);
}
function changeCount(value, keepText = false) {
  const next = circleCount(value, count);
  const changed = count !== next;
  count = next;
  syncCount(keepText);
  if (changed) reconstruct();
}
function load(outlines, message) {
  paths = outlines;
  spectra = paths.map(({ points, closed }) => analyze(points, SAMPLES, closed));
  $('strokes').textContent = paths.length + ' stroke' + (paths.length === 1 ? '' : 's');
  $('source').textContent = photo ? 'Your image' : 'Nepal';
  $('example').setAttribute('aria-pressed', !photo);
  $('cleanup').hidden = !photo;
  $('status').textContent = message;
  $('play').disabled = $('replay').disabled = $('position').disabled = !paths.length;
  playing = !!paths.length;
  progress = 0;
  last = performance.now();
  reconstruct();
  refresh();
}
let job;
function cancelIllustration() {
  job?.terminate();
  job = null;
}
function clean() {
  cancelIllustration();
  const { gray, w, h } = photo;
  const smoothing = +$('smooth').value;
  const mode = $('trace-mode').value;

  if (mode === 'illustration') {
    $('status').textContent = 'Drawing on this device… Switch modes to cancel.';
    playing = false;
    refresh();
    const fallback = () => {
      cancelIllustration();
      $('trace-mode').value = 'edges';
      clean();
      $('status').textContent = 'Illustration unavailable. Showing Photo edges.';
    };
    try {
      const worker = new Worker(new URL('./illustration-worker.js', import.meta.url), { type: 'module' });
      job = worker;
      worker.onerror = () => {
        if (job === worker) fallback();
      };
      worker.onmessage = ({ data }) => {
        if (job !== worker) return;
        cancelIllustration();
        photo.box = data.box;
        load(
          data.result.strokes,
          data.result.strokes.length
            ? 'Illustration follows fine contours and frontal faces. Try 64 circles for detail.'
            : 'No clear contours. Try Photo edges or a sharper image.',
        );
      };
      worker.postMessage({ gray, w, h, smoothing, box: photo.box });
    } catch {
      fallback();
    }
    return;
  }
  const silhouette = $('trace-mode').value === 'silhouette';
  const result = silhouette ? trace(gray, w, h, smoothing) : photoEdges(gray, w, h, smoothing);
  const strokes = silhouette ? result.paths.map((points) => ({ points, closed: true })) : result.strokes;
  load(
    strokes,
    !strokes.length
      ? 'No clear lines. Lower Simplify, switch trace mode, or try a sharper photo.'
      : result.busy
        ? 'Showing the strongest lines. Raise Simplify or crop the photo around your subject.'
        : 'Pale lines preview the trace. Use Simplify to remove small details.',
  );
}
async function source(file) {
  cancelIllustration();
  const id = ++request;
  $('status').textContent = file ? 'Tracing on this device…' : 'Loading Nepal…';
  try {
    const data = file ? await pixels(file) : await nepal();
    if (id !== request) return;
    photo = file ? data : null;
    if (photo) clean();
    else
      load(
        data.map((points) => ({ points, closed: true })),
        'Add circles to bring the blue line closer to Nepal’s outline.',
      );
  } catch {
    if (id === request)
      $('status').textContent = file
        ? 'Could not read this photo. Try a JPEG or PNG.'
        : 'Map unavailable. Choose a photo to start.';
  }
}
for (const [button, input] of [
  ['choose', 'library'],
  ['camera', 'capture'],
]) {
  $(button).onclick = () => $(input).click();
  $(input).onchange = (e) => {
    const file = e.target.files[0];
    if (file) source(file);
    e.target.value = '';
  };
}
$('example').onclick = () => source();
$('trace-mode').onchange = () => {
  if (photo) clean();
};
exactCount.max = MAX_COUNT;
countSlider.max = circleStops.length - 1;
exactCount.oninput = () => {
  if (exactCount.validity.valid && Number.isFinite(exactCount.valueAsNumber))
    changeCount(exactCount.valueAsNumber, true);
};
exactCount.onchange = () => changeCount(exactCount.valueAsNumber);
exactCount.onblur = () => syncCount();
exactCount.onkeydown = (e) => {
  if (e.key === 'Enter') exactCount.blur();
};
countSlider.oninput = () => changeCount(circleStops[+countSlider.value]);
for (const [button, adjust] of countButtons)
  button.onclick = () => {
    const next = circleCount(adjust(count));
    if (next === count) return;
    changeCount(next);
    $('count-announcement').value = countSlider.getAttribute('aria-valuetext');
  };
syncCount();
for (const id of ['smooth', 'speed'])
  $(id).oninput = (e) => {
    const control = e.target;
    control.labels[0].querySelector('output').value = control.value + (id === 'speed' ? '×' : '');
  };
$('smooth').onchange = () => {
  if (photo) clean();
};
$('play').onclick = () => {
  if (progress === 1) progress = 0;
  playing = !playing;
  refresh();
};
$('replay').onclick = () => {
  progress = 0;
  playing = true;
  refresh();
};
$('position').oninput = (e) => {
  playing = false;
  progress = +e.target.value;
  refresh();
};
$('preview').onchange = $('arms').onchange = draw;
new ResizeObserver(() => {
  const d = Math.min(devicePixelRatio || 1, 2.5);
  canvas.width = Math.round(canvas.clientWidth * d);
  canvas.height = Math.round(canvas.clientHeight * d);
  draw();
}).observe(canvas);
function frame(now) {
  if (playing) {
    progress = Math.min(
      1,
      progress + (Math.max(0, Math.min(now - last, 100)) * $('speed').value) / (SECONDS * 1000),
    );
    if (progress === 1) playing = false;
    refresh();
  }
  last = now;
  requestAnimationFrame(frame);
}
source();
requestAnimationFrame(frame);
