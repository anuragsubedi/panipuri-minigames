import { scenes, palettes, scales, hz, lengthSec } from './config.js';
import { integrate, toggleRhythm } from './state/physics.js';
import { sphere } from './ui/sphere.js';
import { synthesize } from './sound.js';
const voice = (ctx, i) => synthesize(ctx, i, scene, count, notes);
const steps = lengthSec * hz;
const $ = (s) => document.querySelector(s),
  canvas = $('canvas'),
  g = canvas.getContext('2d', { alpha: false }),
  slider = $('input'),
  tau = 2 * Math.PI;
let count = 22,
  lift = 1,
  angle = 0,
  vol = 0.65,
  notes = [0, 3, 5, 7, 10];
let stops = palettes[0];
function color(x) {
  const k = x * (stops.length - 1),
    i = Math.min(stops.length - 2, Math.floor(k));
  return [1, 3, 5].map((j) => {
    const channel = (n) => parseInt(stops[n].slice(j, j + 2), 16);
    return Math.round(channel(i) + (channel(i + 1) - channel(i)) * (k - i));
  });
}
// Cache shaded sphere textures. Every center is projected and depth-sorted in 3D.
let balls = [],
  rings;
function build() {
  balls = [];
  rings = Array.from({ length: count }, (_, i) => {
    const r = (i + 1) / count,
      rgb = color(i / (count - 1)),
      tile = sphere(rgb);
    for (let j = 0; j < 6 * (i + 1); j++) {
      const a = (tau * j) / (6 * (i + 1)) + i * 0.018;
      balls.push({ x: r * Math.cos(a), z: r * Math.sin(a), i, tile });
    }
    const base = [16, 11, 9, 13, 8, 16][scene] + count - 1 - i;
    return { r, rgb, tile, base, n: base };
  });
}
let scene = 0,
  tilt = 0,
  roll = 0,
  zoom = 1,
  px = 0,
  py = 0,
  auto = false,
  S,
  X,
  Y,
  d;
const { sin, cos, PI } = Math;
let basis;
const axes = $('#axes');
const arms = ['#f89a90', '#93ddbd', '#96b9ff'].map((color, i) => {
  const node = document.createElementNS(axes.namespaceURI, 'g');
  node.innerHTML =
    '<path stroke="' +
    color +
    '" stroke-width="1.3" opacity=".8"/><circle r="1.9" fill="' +
    color +
    '"/><text fill="' +
    color +
    '">' +
    'XYZ'[i] +
    '</text>';
  axes.prepend(node);
  return node.children;
});
const guides = $('#guides');
guides.onchange = () => {
  document.body.classList.toggle('bare', !!guides.selectedIndex);
  try {
    localStorage.phaseGuides = guides.value;
  } catch {}
};
try {
  if (localStorage.phaseGuides === 'Off') {
    guides.selectedIndex = 1;
    guides.onchange();
  }
} catch {}
let orientation = '';
function orient() {
  const key = [angle, tilt, roll].join();
  if (key === orientation) return;
  orientation = key;
  const labels = [];
  // Project unit vectors with the same rotation as the scene, independent of zoom and pan.
  for (let i = 0; i < 3; i++) {
    const p = project(+(i === 0), +(i === 1), +(i === 2));
    const x = (p.x - X) / p.k,
      y = (p.y - Y) / p.k;
    const [line, tip, label] = arms[i];
    line.setAttribute('d', 'M0 0L' + 22 * x + ' ' + 22 * y);
    tip.setAttribute('cx', 22 * x);
    tip.setAttribute('cy', 22 * y);
    // At edge-on views keep the foreshortened axis legible.
    let u = x * 31,
      v = y * 31;
    const valid = () => Math.hypot(u, v) > 10 && labels.every(([a, b]) => Math.hypot(u - a, v - b) > 14);
    for (let n = 0; !valid() && n < 16; n++) {
      const t = Math.atan2(y, x) + (Math.ceil(n / 2) * (n % 2 ? 1 : -1) * Math.PI) / 6;
      u = 15 * cos(t);
      v = 15 * sin(t);
    }
    labels.push([u, v]);
    label.setAttribute('x', u);
    label.setAttribute('y', v);
  }
}
function resetCamera() {
  angle = scene === 1 ? -0.55 : scene === 3 ? 0.38 : 0;
  tilt = scenes[scene][4];
  roll = 0;
  zoom = 1;
  px = py = 0;
  spin(false);
  draw(position());
}
function spin(v) {
  auto = v;
  $('#spin').setAttribute('aria-pressed', v);
}
function resize() {
  d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(innerWidth * d);
  canvas.height = Math.round(innerHeight * d);
  draw(position());
}
function project(x, y, z) {
  const [a, b, c, e, h, j] = basis;
  const u = x * a - z * b,
    w = x * b + z * a,
    v = w * c - y * e,
    depth = w * e + y * c,
    k = (S * 5.3) / (5.3 - depth);
  return { x: X + k * (u * h - v * j), y: Y + k * (u * j + v * h), depth, k };
}
function line(list, color, width = 1, fill = null) {
  g.beginPath();
  for (const p of list) g.lineTo(p.x, p.y);
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  g.strokeStyle = color;
  g.lineWidth = d * width;
  g.stroke();
}
// Equal masses, rigid 1 m rods. Angles measured clockwise from downward vertical.
let pathDP = [],
  hits = [],
  nextHit = 0;
// Every path is integrated independently. Keep only positions for secondary voices.
let angleTimer,
  population = 2,
  spread = 0.06,
  trailSeconds = 3.6,
  family = [],
  lastSeed = '';
function seedFamily() {
  clearTimeout(angleTimer);
  const a = +$('#armA').value,
    b = +$('#armB').value;
  const key = [a, b, spread, population].join();
  if (key === lastSeed) return;
  lastSeed = key;
  family = [];
  for (let i = 0; i < population; i++) {
    const result = integrate(a, b + i * spread, i === 0),
      states = result.states;
    if (!i) {
      pathDP = states;
      hits = result.hits;
    }
    const points = new Float32Array(4 * states.length);
    for (let j = 0; j < states.length; j++) {
      const [p, q] = states[j],
        o = j * 4;
      points[o] = -0.46 * sin(p);
      points[o + 1] = -0.46 * cos(p);
      points[o + 2] = points[o] - 0.46 * sin(q);
      points[o + 3] = points[o + 1] - 0.46 * cos(q);
    }
    family.push(points);
  }
}
const pendulum = $('#mechanism');
function svgPart(tag, attrs, parent = pendulum) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  parent.appendChild(node);
  return node;
}
const sky = svgPart('defs', {});
function halo(id, c) {
  const gradient = svgPart('radialGradient', { id }, sky);
  for (const [offset, alpha] of [
    [0, 0.88],
    [0.24, 0.36],
    [1, 0],
  ])
    svgPart('stop', { offset, 'stop-color': c, 'stop-opacity': alpha }, gradient);
}
halo('night', '#202045');
const atmosphere = svgPart('circle', { fill: 'url(#night)', opacity: 0.55 });
const field = svgPart('g', { opacity: 0.33 });
for (let i = 0; i < 225; i++) {
  const a = i * 2.39996,
    r = Math.sqrt(i / 225);
  svgPart(
    'circle',
    { cx: r * cos(a), cy: r * sin(a), r: i % 5 ? 0.0016 : 0.003, fill: '#968cca' },
    field,
  );
}
const strands = Array.from({ length: 25 }, (_, i) => {
  const layer = svgPart('g', {}),
    arm = svgPart('path', { 'stroke-width': 1, 'stroke-opacity': 0.27 }, layer);
  const tails = Array.from({ length: 9 }, (_, j) =>
    svgPart(
      'path',
      { 'stroke-opacity': 0.87 * (1 - j / 9) ** 1.8, 'stroke-width': 2.3 - j * 0.18 },
      layer,
    ),
  );
  const light = svgPart('circle', { r: 12, opacity: 0.17 }, layer);
  const tip = svgPart('circle', { r: 3, stroke: '#ffffffb0', 'stroke-width': 0.6 }, layer);
  return { layer, arm, tails, light, tip };
});
const lead = svgPart('g', {});
const rods = [0, 1].map(() => svgPart('path', { 'stroke-width': 2.3, fill: 'none' }, lead));
const halos = [0, 1].map(() =>
  svgPart('circle', { r: 16, fill: 'none', stroke: '#ffffff88', 'stroke-dasharray': '2 4' }, lead),
);
const pivots = [0, 1, 2].map(() => svgPart('circle', { stroke: '#fff', 'stroke-width': 1.1 }, lead));
function doubleFrame(t, clean) {
  const k = (t % 48) * hz,
    n = Math.min(steps - 1, Math.floor(k)),
    a = pathDP[n],
    b = pathDP[n + 1];
  const q = grab?.angles || a.map((x, i) => x + (k - n) * (b[i] - x));
  const P = (x, y) => {
    const p = project(x, y, 0);
    return [p.x / d, p.y / d];
  };
  const coord = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
  const center = P(0, 0),
    origin = coord(center);
  atmosphere.setAttribute('cx', center[0]);
  atmosphere.setAttribute('cy', center[1]);
  atmosphere.setAttribute('r', (1.26 * S) / d);
  field.setAttribute('transform', 'translate(' + origin + ') scale(' + S / d + ')');
  const block = Math.round((trailSeconds * hz) / 9),
    stride = Math.max(2, Math.round(block / 19));
  for (let i = 24; i >= 0; i--) {
    const { layer, arm, tails, light, tip } = strands[i];
    layer.style.display = (!grab || !i) && i < population ? '' : 'none';
    if (i >= population || (grab && i)) continue;
    const points = family[i],
      idx = 4 * n;
    const val = (j) => points[idx + j] + (k - n) * (points[idx + j + 4] - points[idx + j]);
    const elbow = i ? P(val(0), val(1)) : P(-0.46 * sin(q[0]), -0.46 * cos(q[0]));
    const endpoint = i
      ? P(val(2), val(3))
      : P(-0.46 * (sin(q[0]) + sin(q[1])), -0.46 * (cos(q[0]) + cos(q[1])));
    if (!i) handles = [center, elbow, endpoint];
    const mid = coord(elbow),
      end = coord(endpoint);
    const fraction = i / Math.max(1, population - 1);
    const twin = i === 1 && population === 2;
    arm.setAttribute('stroke-opacity', twin ? 0.72 : 0.27);
    arm.setAttribute('stroke-width', twin ? 1.8 : 1);
    tip.setAttribute('r', twin ? 6 : 3);
    const colorString = twin
      ? '#80caff'
      : 'rgb(' +
        color(fraction)
          .map((x) => Math.round(36 + 0.85 * x))
          .join(',') +
        ')';
    layer.setAttribute('stroke', colorString);
    layer.setAttribute('fill', 'none');
    arm.setAttribute('d', 'M' + origin + 'L' + mid + 'L' + end);
    for (const node of [tip, light]) {
      node.setAttribute('transform', 'translate(' + end + ')');
      node.setAttribute('fill', colorString);
    }
    tails.forEach((node, j) => {
      if (grab) {
        node.setAttribute('d', '');
        return;
      }
      const head = n - block * j,
        stop = Math.max(0, head - block);
      let path = j === 0 ? 'M' + end : '';
      if (head > 0)
        for (let m = head; ; m = Math.max(stop, m - stride)) {
          path += (path ? 'L' : 'M') + coord(P(points[4 * m + 2], points[4 * m + 3]));
          if (m === stop) break;
        }
      node.setAttribute('d', path);
    });
    if (i === 0) {
      rods[0].setAttribute('d', 'M' + origin + 'L' + mid);
      rods[1].setAttribute('d', 'M' + mid + 'L' + end);
      rods[0].setAttribute('stroke', '#fff7ed');
      rods[1].setAttribute('stroke', colorString);
      halos.forEach((node, j) => {
        node.setAttribute('transform', 'translate(' + [mid, end][j] + ')');
        node.style.display = clean ? 'none' : '';
      });
      pivots.forEach((node, j) => {
        node.setAttribute('transform', 'translate(' + [origin, mid, end][j] + ')');
        node.setAttribute('r', [4, 9, 11][j]);
        node.setAttribute('fill', j === 2 ? colorString : j === 1 ? '#b987ff' : '#18152b');
      });
    }
  }
  const degrees = (v) => Math.round(((180 + (v * 180) / PI) % 360) + 360) % 360;
  $('#angles').textContent = 'A  ' + degrees(q[0]) + '°    ·    B  ' + degrees(q[1]) + '°';
}
function scheduleDP(t) {
  if (!hits.length) return;
  const end = t + 0.14 * rate;
  nextHit = Math.max(nextHit, Math.floor(t / 48) * hits.length);
  while (true) {
    const event = hits[nextHit % hits.length],
      when = 48 * Math.floor(nextHit / hits.length) + event.t;
    if (when > end) break;
    if (when >= t - 0.035) {
      const src = ac.createBufferSource();
      src.buffer = buffers[Math.round((count - 1) * (event.j ? 0.3 : 0.7))];
      src.connect(bus);
      src.start(Math.max(ac.currentTime, epoch + (when - offset) / rate));
    }
    nextHit++;
  }
}

function draw(t) {
  if (!d) return;
  if (![px, py, angle, tilt, roll, zoom].every(Number.isFinite)) {
    px = py = angle = tilt = roll = 0;
    zoom = 1;
  }
  const W = canvas.width,
    H = canvas.height,
    clean = document.body.classList.contains('clean');
  S =
    zoom *
    Math.min(
      W * (scene === 1 ? 0.397 : 0.433),
      Math.max(H * 0.38, H - (clean ? 10 : innerHeight < 500 ? 120 : 220) * d) * 0.458,
    );
  X = W * (0.5 + px);
  Y = H * (0.5 + py) - (clean ? 0 : innerHeight < 500 ? 0 : innerWidth > 760 ? 36 * d : 10 * d);
  basis = [cos(angle), sin(angle), sin(tilt), cos(tilt), cos(roll), sin(roll)];
  orient();
  g.fillStyle = '#030306';
  g.fillRect(0, 0, W, H);
  if (scene === 5) {
    if (!clean) {
      S = Math.min(S, zoom * Math.max(78, innerHeight - (innerWidth < 761 ? 375 : 310)) * d * 0.51);
      Y = H * (0.5 + py) + (innerWidth < 761 ? 10 : -20) * d;
    }
    doubleFrame(t, clean);
    return;
  }
  const sprites = [];
  bodies = sprites;
  function dot(i, x, y, z, size, alpha = 1, glow = 0) {
    const p = project(x, y, z);
    p.tile = rings[i].tile;
    p.size = size * p.k * (rings[i].n !== rings[i].base ? 1.55 : 1);
    p.alpha = alpha;
    p.glow = glow;
    p.i = i;
    sprites.push(p);
    return p;
  }
  const orbit = (t * tau) / 48;
  for (const ring of rings) {
    const phase = ((t * ring.n) / 48 + 0.5) % 1;
    ring.phase = phase;
    ring.flash = Math.exp(((-phase * 48) / ring.n) * 8);
    ring.y = 0.47 / count + 0.69 * lift * 4 * phase * (1 - phase) - 0.34 * lift;
  }
  if (scene === 0) {
    const circle = (r) =>
      Array.from({ length: 97 }, (_, i) =>
        project(r * cos((i * tau) / 96), -0.34 * lift, r * sin((i * tau) / 96)),
      );
    line(circle(1.035), '#afafbe', 1.5, '#16161b');
    for (const r of rings)
      line(circle(r.r), 'rgba(' + r.rgb + ',' + (0.105 + 0.89 * r.flash) + ')', 0.7 + r.flash * 2);
    for (const b of balls) dot(b.i, b.x, rings[b.i].y, b.z, 0.474 / count);
  }
  rings.forEach((r, i) => {
    const u = i / (count - 1),
      q = 2 * u - 1,
      A = tau * r.phase,
      f = r.flash,
      ink = 'rgba(' + r.rgb + ',';
    if (scene === 1) {
      const row = [];
      for (let j = 0; j < 2 * count; j++) {
        const v = (j / (2 * count - 1)) * 2 - 1;
        const y = 0.33 * lift * (cos(A + v * 4.5) * 0.68 + sin(v * 5 + q * 3 + orbit * 6) * 0.32);
        row.push(
          dot(i, 0.84 * v, y, q * 0.76, (0.367 / count) * (1 + 0.25 * f), 1, j === count ? f : 0),
        );
      }
      line(row, ink + (0.25 + 0.65 * f) + ')', 0.8 + f);
    }
    if (scene === 2) {
      const path = [];
      for (let j = 0; j < 72; j++) {
        const a = tau * u + orbit * 2 - j * 0.009 * lift + 0.1 * sin(A),
          b = a * 3 + orbit * 3;
        const radius = 0.68 + 0.263 * cos(b) + 0.055 * cos(A);
        const p = dot(
          i,
          radius * cos(2 * a),
          0.38 * sin(b),
          radius * sin(2 * a),
          j ? 0.024 * (1 - j / 75) : 0.047 + f * 0.02,
          1 - j / 78,
          j ? 0 : 0.28 + f,
        );
        path.push(p);
      }
      line(path, ink + '.24)', 1);
    }
    if (scene === 3) {
      const a = sin(A) * 0.72 * lift,
        L = 1.06 - 0.29 * u;
      const x = 0.83 * q,
        z = L * sin(a),
        y = 0.46 - L * cos(a);
      const anchor = dot(i, x, 0.46, 0, 0.015);
      const bob = dot(i, x, y, z, 0.76 / count, 1, f);
      line([anchor, bob], ink + (0.45 + 0.55 * f) + ')', 1 + f);
      const arc = [];
      for (let j = 0; j <= 36; j++) {
        const v = (j / 18 - 1) * 0.72 * lift;
        arc.push(project(x, 0.46 - L * cos(v), L * sin(v)));
      }
      line(arc, ink + (0.1 + 0.6 * f) + ')', 0.75);
    }
    if (scene === 4) {
      const a = (tau * i) / count + orbit,
        curve = [];
      for (let j = 0; j < 66; j++) {
        const b = (tau * j) / 65,
          rad = (0.62 + 0.26 * lift * cos(A)) * (0.62 + 0.38 * cos(b));
        const v = a + 0.52 * sin(b) + 0.19 * sin(A);
        const p = dot(
          i,
          rad * cos(v),
          0.47 * sin(b + 0.65 * sin(A)) + 0.12 * sin(5 * a + orbit),
          rad * sin(v),
          0.012 + 0.012 * (1 + cos(b)) * 0.5,
          1,
          j === 0 ? f : 0,
        );
        curve.push(p);
      }
      line(curve, ink + '.29)', 0.8);
    }
  });
  sprites.sort((a, b) => a.depth - b.depth);
  for (const p of sprites) {
    const r = p.size;
    if (p.glow > 0.02) {
      const light = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
      const ink = 'rgba(' + rings[p.i].rgb + ',';
      light.addColorStop(0, ink + Math.min(0.9, p.glow) + ')');
      light.addColorStop(1, ink + '0)');
      g.fillStyle = light;
      g.fillRect(p.x - 5 * r, p.y - 5 * r, 10 * r, 10 * r);
    }
    if (rings[p.i].n !== rings[p.i].base) {
      g.strokeStyle = '#fff9';
      g.lineWidth = d;
      g.beginPath();
      g.arc(p.x, p.y, r + 1, 0, tau);
      g.stroke();
    }
    g.globalAlpha = p.alpha;
    g.drawImage(p.tile, p.x - r, p.y - r, 2 * r, 2 * r);
  }
  g.globalAlpha = 1;
}
let ac,
  buffers,
  bus,
  active = false,
  playing = true,
  drag = false,
  rate = 1,
  offset = 0,
  epoch = performance.now() / 1000;
const clock = () => (active ? ac.currentTime : performance.now() / 1000);
function position() {
  return offset + (playing && !drag ? (clock() - epoch) * rate : 0);
}
function update(change) {
  const t = position();
  offset = t;
  change();
  epoch = clock();
  if (bus) {
    const old = bus;
    old.gain.setTargetAtTime(0, ac.currentTime, 0.006);
    setTimeout(() => old.disconnect(), 60);
    bus = null;
  }
  if (active && playing && !drag) {
    bus = ac.createGain();
    bus.gain.value = vol;
    bus.connect(ac.destination);
    for (const r of rings) r.next = Math.ceil((offset * r.n) / lengthSec - 0.5) + 0.5;
    nextHit = Math.floor(offset / 48) * hits.length;
    schedule();
  }
  $('#play path').setAttribute('d', playing ? 'M5 4h5v16H5zm9 0h5v16h-5z' : 'M6 3v18l15-9Z');
  $('#play').title = (playing ? 'Pause' : 'Play') + ' (Space)';
  $('#play').setAttribute('aria-label', playing ? 'Pause' : 'Play');
  render();
}
function schedule() {
  if (!bus) return;
  const t = position();
  if (scene === 5) return scheduleDP(t);
  rings.forEach((r, i) => {
    const period = lengthSec / r.n;
    if (r.next * period < t - 0.04) r.next = Math.ceil((t - 0.04) / period - 0.5) + 0.5;
    while (r.next * period < t + 0.14 * rate) {
      const src = ac.createBufferSource();
      src.buffer = buffers[i];
      src.connect(bus);
      src.start(Math.max(ac.currentTime, epoch + (r.next * period - offset) / rate));
      r.next++;
    }
  });
}
setInterval(schedule, 32);
$('#sound').onclick = async () => {
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    await ac.resume();
    buffers ??= rings.map((_, i) => voice(ac, i));
    update(() => (active = !active));
    $('#sound span').textContent = active ? 'Sound on' : 'Sound off';
    $('#waves').setAttribute('d', active ? 'M16 8q4 4 0 8m3-11q7 7 0 14' : 'M16 10l5 5m0-5-5 5');
  } catch (e) {
    $('#sound span').textContent = 'Audio unavailable';
    console.error(e);
  }
};
$('#play').onclick = () => update(() => (playing = !playing));
$('#reset').onclick = () => update(() => (offset = 0));
$('#speed').onclick = () =>
  update(() => {
    rate = { 1: 1.5, 1.5: 2, 2: 0.5, 0.5: 0.75, 0.75: 1 }[rate];
    $('#speed').textContent = rate + '×';
  });
slider.onpointerdown = () => update(() => (drag = true));
function release() {
  if (drag) update(() => (drag = false));
}
window.addEventListener('pointerup', release);
window.addEventListener('pointercancel', release);
slider.oninput = () => update(() => (offset = +slider.value));

const panel = $('aside');

$('#close').onclick = () => (panel.hidden = true);
for (const el of document.querySelectorAll('aside input'))
  el.oninput = () => {
    el.previousElementSibling.querySelector('output').value = el.value + (el.id === 'number' ? '' : '%');
    if (el.id === 'armA' || el.id === 'armB') {
      el.previousElementSibling.querySelector('output').value = el.value + '°';
      clearTimeout(angleTimer);
      angleTimer = setTimeout(() => {
        if (scene === 5)
          update(() => {
            seedFamily();
            offset = 0;
          });
      }, 95);
      return;
    }
    if (el.id === 'number') {
      count = +el.value;
      build();
      buffers = null;
      update(() => {
        if (ac) buffers = rings.map((_, i) => voice(ac, i));
      });
      resize();
    }
    if (el.id === 'lift') {
      lift = el.value / 100;
      resize();
    }
    if (el.id === 'vol') {
      vol = el.value / 100;
      if (bus) bus.gain.setTargetAtTime(vol, ac.currentTime, 0.01);
    }
  };
$('#notes').onchange = (e) =>
  update(() => {
    notes = scales[e.target.selectedIndex];
    if (ac) buffers = rings.map((_, i) => voice(ac, i));
  });
$('#colors').onchange = (e) => {
  const beats = rings.map((r) => r.n);
  stops = palettes[e.target.selectedIndex];
  build();
  rings.forEach((r, i) => (r.n = beats[i]));
  update(() => {});
  resize();
};
function showMode() {
  $('#cue').textContent =
    'Drag either joint and release' + (population > 1 ? ' · ' + spread + '° apart' : '');
  for (const btn of document.querySelectorAll('#modes button'))
    btn.setAttribute('aria-pressed', +btn.dataset.n === population);
}
for (const btn of document.querySelectorAll('#modes button'))
  btn.onclick = () => {
    population = +btn.dataset.n;
    showMode();
    update(() => {
      seedFamily();
      offset = 0;
    });
  };
$('#spacing').onchange = (e) => {
  spread = +e.target.value;
  showMode();
  update(() => {
    seedFamily();
    offset = 0;
  });
};
$('#duration').onchange = (e) => {
  trailSeconds = +e.target.value;
  showMode();
  render();
};
const menu = $('#menu');
const url = (i) => './?scene=' + (scenes[i][0] || 'resonance');
$('#share').onclick = async () => {
  const link = new URL(url(scene), location.href).href;
  try {
    if (navigator.share) await navigator.share({ url: link, title: document.title });
    else {
      await navigator.clipboard.writeText(link);
      $('#share').textContent = 'Copied';
      setTimeout(() => ($('#share').textContent = 'Share'), 1700);
    }
  } catch (error) {
    if (error.name !== 'AbortError') prompt('Scene link', link);
  }
};
function go(i, push = true) {
  scene = (i + scenes.length) % scenes.length;
  canvas.setAttribute('aria-label', scenes[scene][1] + ' · Drag to orbit. Tap to hide controls.');
  const [, name, units, height, , palette, scale, start] = scenes[scene];
  document.body.classList.toggle('double', scene === 5);
  if (scene === 5) seedFamily();
  if (push) {
    const suffix = document.documentElement.classList.contains('browser-zoom') ? '&zoom=browser' : '';
    history.pushState({}, '', url(scene) + suffix);
  }
  menu.hidden = panel.hidden = true;
  $('#cue').textContent =
    [
      'Tap a ring to double its beat',
      'Tap a wave to shift its rhythm',
      'Tap a comet to double its pulse',
      'Tap a pendulum to double its swing rate',
      'Tap a petal to double its pulse',
    ][scene] || '';
  if (scene === 5) showMode();
  document.title = 'Phase · ' + name;
  $('#title').innerHTML = '<span>0' + (scene + 1) + '</span> ' + name + ' ⌄';
  menu.innerHTML = scenes
    .map(
      (s, k) =>
        '<a aria-current="' +
        (scene === k) +
        '" href="' +
        url(k) +
        '"><span>0' +
        (k + 1) +
        '</span>　' +
        s[1] +
        '</a>',
    )
    .join('');
  $('label[for=number]').firstChild.textContent = units + ' ';
  $('label[for=lift]').firstChild.textContent = height + ' ';
  $('#colors').selectedIndex = palette;
  $('#notes').selectedIndex = scale;
  stops = palettes[palette];
  notes = scales[scale];
  build();
  resetCamera();
  update(() => {
    offset = start;
    buffers = null;
    if (ac) buffers = rings.map((_, i) => voice(ac, i));
  });
}
function route() {
  go(
    Math.max(
      0,
      scenes.findIndex((s) => s[0] === new URLSearchParams(location.search).get('scene')),
    ),
    false,
  );
}
window.onpopstate = route;
menu.onclick = (e) => {
  const a = e.target.closest('a');
  if (a && !e.metaKey && !e.ctrlKey) {
    e.preventDefault();
    go([...menu.children].indexOf(a));
  }
};
$('#title').onclick = () => {
  panel.hidden = true;
  menu.hidden = !menu.hidden;
};
$('#prev').onclick = () => go(scene - 1);
$('#next').onclick = () => go(scene + 1);
$('#settings').onclick = () => {
  menu.hidden = true;
  panel.hidden = !panel.hidden;
};
$('#home').onclick = resetCamera;
$('#spin').onclick = () => spin(!auto);
$('#focusMode').onclick = () => {
  panel.hidden = menu.hidden = true;
  document.body.classList.toggle('clean');
  resize();
};
// Pick the nearest visible body in screen space, independent of camera rotation.
let bodies = [],
  handles = [],
  grab = null;
function near(e, p) {
  return Math.hypot(e.clientX - p[0], e.clientY - p[1]);
}
function playBody(e) {
  let min = 34,
    index = -1;
  for (const p of bodies) {
    const distance = near(e, [p.x / d, p.y / d]) - p.size / d;
    if (distance < min) {
      min = distance;
      index = p.i;
    }
  }
  if (index < 0) return false;
  const r = rings[index];
  update(() => {
    r.n = toggleRhythm(r.base, r.n);
    $('#cue').textContent =
      scenes[scene][2] +
      ' · ' +
      (index + 1) +
      ' of ' +
      count +
      ' · ' +
      (r.n === r.base ? 'Original rhythm' : 'Double rhythm');
  });
  if (active) {
    const src = ac.createBufferSource();
    src.buffer = buffers[index];
    const gain = ac.createGain();
    gain.gain.value = vol;
    gain.connect(ac.destination);
    src.connect(gain);
    src.onended = () => gain.disconnect();
    src.start();
  }
  return true;
}
function startGrab(e) {
  if (scene !== 5 || !panel.hidden || !menu.hidden) return false;
  const which = near(e, handles[2]) < 29 ? 2 : near(e, handles[1]) < 29 ? 1 : 0;
  if (!which) return false;
  const state = pathDP[Math.floor((position() % 48) * hz)];
  grab = { pointer: e, resume: playing, id: e.pointerId, which, angles: state.slice(0, 2) };
  spin(false);
  update(() => (playing = false));
  return true;
}
function moveGrab(e) {
  // Search the projected circle. Also works edge-on without an unstable matrix inverse.
  const { angles, which } = grab;
  const x = which === 2 ? -0.46 * sin(angles[0]) : 0,
    y = which === 2 ? -0.46 * cos(angles[0]) : 0;
  let best = Infinity;
  for (let deg = 0; deg < 360; deg++) {
    const a = ((deg - 180) * PI) / 180,
      p = project(x - 0.46 * sin(a), y - 0.46 * cos(a), 0);
    const distance = near(e, [p.x / d, p.y / d]);
    if (distance < best) {
      best = distance;
      angles[which - 1] = a;
    }
  }
  render();
}
function drop() {
  if (!grab) return;
  for (const [i, id] of ['#armA', '#armB'].entries()) {
    const el = $(id);
    el.value = Math.round((((grab.angles[i] * 180) / PI + 180) % 360) + 360) % 360;
    el.labels[0].querySelector('output').value = el.value + '°';
  }
  grab = null;
  update(() => {
    seedFamily();
    offset = 0;
    playing = true;
  });
}

const hands = new Map(),
  clamp = (v) => Math.max(0.25, Math.min(6, v));
let tap;
function pair() {
  const [a, b] = hands.values();
  return [
    (a.clientX + b.clientX) / 2,
    (a.clientY + b.clientY) / 2,
    Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY),
    Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX),
  ];
}
canvas.onpointerdown = (e) => {
  if (hands.size >= 2) return;
  canvas.setPointerCapture(e.pointerId);
  if (grab) {
    // A second finger turns a tentative handle drag into a camera gesture.
    hands.set(grab.id, grab.pointer);
    cancelGrab();
  }
  if (!hands.size && startGrab(e)) return;
  hands.set(e.pointerId, e);
  tap = hands.size === 1 ? e : null;
};
canvas.onpointermove = (e) => {
  if (grab?.id === e.pointerId) {
    grab.pointer = e;
    moveGrab(e);
    return;
  }
  const old = hands.get(e.pointerId);
  if (!old) return;
  if (tap && Math.hypot(e.clientX - tap.clientX, e.clientY - tap.clientY) < 4) return;
  tap = null;
  spin(false);
  if (hands.size === 2) {
    const [x, y, r, a] = pair();
    hands.set(e.pointerId, e);
    const [u, v, s, b] = pair();
    // Apply the similarity transform about the old midpoint, using the
    // actual projected origin (Double Pendulum has a different offset).
    const ox = X / d - x, oy = Y / d - y;
    const before = zoom;
    px += (u - x) / innerWidth;
    py += (v - y) / innerHeight;
    if (r > 4 && s > 4) {
      zoom = clamp((zoom * s) / r);
      const turn = b - a;
      roll += turn;
      const scale = zoom / before;
      px += (scale * (ox * cos(turn) - oy * sin(turn)) - ox) / innerWidth;
      py += (scale * (ox * sin(turn) + oy * cos(turn)) - oy) / innerHeight;
    }
  } else {
    const dx = e.clientX - old.clientX,
      dy = e.clientY - old.clientY;
    hands.set(e.pointerId, e);
    if (e.shiftKey || e.buttons === 2) {
      px += dx / innerWidth;
      py += dy / innerHeight;
    } else if (e.altKey) roll += dx * 0.01;
    else {
      angle += (dx * cos(roll) + dy * sin(roll)) * 0.009;
      tilt += (dy * cos(roll) - dx * sin(roll)) * 0.009;
    }
  }
  draw(position());
};
canvas.onpointerup = (e) => {
  if (grab?.id === e.pointerId) {
    drop();
    return;
  }
  if (!hands.delete(e.pointerId)) return;
  if (tap) {
    if (!panel.hidden || !menu.hidden) panel.hidden = menu.hidden = true;
    else if (document.body.classList.contains('clean') || scene === 5 || !playBody(e))
      $('#focusMode').click();
  }
  tap = null;
};
function cancelGrab() {
  const { resume } = grab;
  grab = null;
  update(() => (playing = resume));
}
canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
  if (grab?.id === e.pointerId) cancelGrab();
  if (!hands.delete(e.pointerId)) return;
  tap = null;
};
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onwheel = (e) => {
  e.preventDefault();
  zoom = clamp(zoom * Math.exp(-0.0015 * e.deltaY));
  draw(position());
};
window.addEventListener('blur', clearPointers);
window.addEventListener('orientationchange', clearPointers);
function clearPointers() {
  for (const id of [...hands.keys(), grab?.id]) {
    if (id != null && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }
  hands.clear();
  tap = null;
  if (grab) cancelGrab();
  release();
}
window.onkeydown = (e) => {
  if (e.target.matches('select,input')) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const key = { ' ': 'play', m: 'sound', h: 'focusMode', r: 'reset' }[e.key.toLowerCase()];
  if (key) {
    e.preventDefault();
    if (!e.repeat) $('#' + key).click();
  }
};
function render() {
  const t = position() % lengthSec;
  draw(t);
  if (!drag) slider.value = t;
  slider.style.setProperty('--p', (100 * t) / lengthSec + '%');
}
let prevTime = 0;
function frame(now) {
  if (auto) angle += Math.min(60, now - prevTime) * 0.00027;
  prevTime = now;
  if ((playing && !drag) || auto) render();
  requestAnimationFrame(frame);
}
window.addEventListener('resize', resize);
route();
resize();
frame(performance.now());
