/** The water: one full-screen shader. Drawn small and seldom, because it is soft and slow. */
import { VIEW } from '../config.js';
import { KINS } from './looks.js';

const RIPPLES = 8;
const VERT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
const FRAG = `precision highp float;
uniform vec2 size; uniform float t, ink, still; uniform vec3 base, touch; uniform vec3 hue[5]; uniform float amount[5]; uniform vec4 ripple[${RIPPLES}]; uniform vec2 mid;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.03 + 7.) * .3 + noise(p * 4.1 + 3.) * .15; }
void main() {
  float unit = min(size.x, size.y);
  vec2 uv = gl_FragCoord.xy / unit, q = uv;
  float glint = 0.;
  for (int i = 0; i < ${RIPPLES}; i++) {
    vec4 r = ripple[i]; if (r.w <= 0.) continue;
    vec2 d = uv - r.xy; float l = length(d), w = l - r.z * .16, g = exp(-w * w * 900.) * r.w;
    q += d / max(l, .01) * g * .05; glint += g;
  }
  vec2 warp = vec2(fbm(q * 1.4 + t * .021), fbm(q * 1.4 + 9.2 - t * .017));
  float n = fbm(q * 1.1 + warp * 1.7 + t * .012);
  vec3 col = base * mix(.72 + .5 * n, .95 + .08 * n, ink);
  vec3 sum = vec3(0.); float all = 0.;
  for (int i = 0; i < 5; i++) {
    float k = float(i), d = smoothstep(.42, .95, .5 + .5 * sin(6.283 * (n * 1.35 + k * .2 + warp.x * .45) + t * .035 * (1. + k * .17)));
    d *= amount[i]; sum += hue[i] * d; all += d;
  }
  float away = length(uv - mid);
  if (ink > .5) {
    // Floating ink: thin lines of colour around the pool, pushed about by the water.
    float bands = away * 9. + n * 3.2 + warp.y * 1.6 - t * .02, line = smoothstep(.30, .02, abs(fract(bands) - .5));
    vec3 tint = all > .001 ? sum / all : base; float k = clamp(all * (.20 + .30 * line), 0., .5);
    col = mix(col, tint, k);
    col += glint * .05;
  } else {
    col += sum * .34 * (1. - .25 * smoothstep(.1, .9, away)) + glint * .06 * (sum + .3);
  }
  col += touch.z * exp(-dot(uv - touch.xy, uv - touch.xy) * 22.) * mix(.22, -.14, ink);
  // A grain of noise hides colour bands in the dark.
  col += (hash(gl_FragCoord.xy + fract(t)) - .5) / 90.;
  gl_FragColor = vec4(col, 1.);
}`;

/** @param {HTMLCanvasElement} canvas @returns {{draw, splash, resize, ok}} */
export function createFog(canvas, { calm = false } = {}) {
  let gl = null, at = {}, width = 1, height = 1, last = -1, time = 40, scale = VIEW.fogScale, slow = 0;
  const amounts = Object.fromEntries(KINS.map((k) => [k, 0])), ripples = [];
  function setup() {
    gl = canvas.getContext('webgl', { antialias: false, depth: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const shader = (type, text) => { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.warn(gl.getShaderInfoLog(s)); return s; };
    const program = gl.createProgram(); gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(program); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    at = Object.fromEntries(['size', 't', 'ink', 'base', 'touch', 'hue', 'amount', 'ripple', 'mid'].map((n) => [n, gl.getUniformLocation(program, n)]));
  }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); gl = null; });
  canvas.addEventListener('webglcontextrestored', setup);
  setup();
  const size = () => { canvas.width = Math.max(1, Math.round(width * scale)); canvas.height = Math.max(1, Math.round(height * scale)); };
  const place = (x, y) => { const u = Math.min(width, height); return [x / u, (height - y) / u]; };
  return {
    get ok() { return Boolean(gl); },
    resize(w, h) { width = w; height = h; size(); last = -1; },
    /** A note lands: its colour blooms and, where it is, the water moves. */
    splash(kin, strength, x, y) { amounts[kin] = Math.min(1, amounts[kin] + 0.3 * strength); if (!calm) { ripples.unshift({ x, y, born: time, strength }); ripples.length = Math.min(ripples.length, RIPPLES); } },
    /** @param {number} now seconds @param {{levels: object, playing: boolean, mid: {x, y}, touch?: {x, y}}} scene levels: resting amount per family */
    draw(now, palette, { levels, playing, mid, touch }) {
      if (last >= 0 && now - last < 1 / (playing || touch ? VIEW.fogFps : 10) - 0.004) return;
      const dt = last < 0 ? 0 : Math.min(0.2, now - last); last = now; time += dt * (calm ? 0.4 : 1);
      for (const k of KINS) amounts[k] += ((levels[k] ?? 0) - amounts[k]) * Math.min(1, dt * 0.9);
      if (!gl) { canvas.style.background = `rgb(${palette.base.map(Math.round)})`; return; }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.size, canvas.width, canvas.height); gl.uniform1f(at.t, time); gl.uniform1f(at.ink, palette.ink ? 1 : 0);
      gl.uniform3fv(at.base, palette.base.map((v) => v / 255)); gl.uniform3fv(at.hue, KINS.flatMap((k) => palette.kins[k].map((v) => v / 255))); gl.uniform1fv(at.amount, KINS.map((k) => amounts[k]));
      gl.uniform2fv(at.mid, place(mid.x, mid.y)); gl.uniform3f(at.touch, ...(touch ? [...place(touch.x, touch.y), 1] : [0, 0, 0]));
      const list = new Float32Array(RIPPLES * 4); ripples.forEach((r, i) => { const age = time - r.born; list.set([...place(r.x, r.y), age, r.strength * Math.max(0, 1 - age / 3.2)], i * 4); });
      gl.uniform4fv(at.ripple, list); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    /** Called with each frame's length (s): a device that struggles gets an even smaller picture. */
    pace(frame) { slow = frame > 0.028 && frame < 0.2 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 90 && scale > 0.12) { scale *= 0.65; slow = 0; size(); } },
  };
}
