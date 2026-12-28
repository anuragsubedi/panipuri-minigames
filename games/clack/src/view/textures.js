/** Surfaces painted once on a canvas at start-up: planks, table wood and the rug. No image files. */
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from '../../vendor/three.js';

/** Same picture every time, so the room never changes between visits. */
function dice(seed) {
  let a = seed;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function sheet(size, paint, smoothness) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  paint(c.getContext('2d'), size);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = smoothness;
  return t;
}

/**
 * Wood with the grain running down the picture.
 * @param {{planks: number, tones: number[][], seed: number, seam: number, joints: boolean}} o tones as [h, s, l]
 */
export function wood(size, smoothness, { planks, tones, seed, seam = 0.35, joints = true }) {
  return sheet(size, (g) => {
    const r = dice(seed), w = size / planks;
    for (let i = 0; i < planks; i++) {
      const cut = joints ? r() * size : 0;
      for (const [y0, y1] of joints ? [[cut - size, cut], [cut, cut + size]] : [[0, size]]) {
        const [h, s, l] = tones[Math.floor(r() * tones.length)], tone = l + (r() - 0.5) * 7;
        g.save();
        g.beginPath(); g.rect(i * w, y0, w, y1 - y0); g.clip();
        g.fillStyle = `hsl(${h} ${s}% ${tone}%)`;
        g.fillRect(i * w, y0, w, y1 - y0);
        const heart = i * w + w * (0.2 + r() * 0.6), lines = Math.round(w / 1.6);
        for (let k = 0; k < lines; k++) {
          const x = i * w + (k / lines) * w + (r() - 0.5) * 3, pull = Math.exp(-(((x - heart) / (w * 0.3)) ** 2)) * w * 0.18 * (x < heart ? -1 : 1);
          g.strokeStyle = r() < 0.72 ? `hsl(${h - 4} ${s}% ${tone - 6 - r() * 14}% / ${0.05 + r() * 0.2})` : `hsl(${h + 4} ${s}% ${tone + 9}% / ${0.05 + r() * 0.16})`;
          g.lineWidth = 0.6 + r() * 2;
          g.beginPath(); g.moveTo(x, y0);
          const a = (y1 - y0) * (0.25 + r() * 0.05), b = (y1 - y0) * (0.7 + r() * 0.05);
          g.bezierCurveTo(x + pull, y0 + a, x + pull + (r() - 0.5) * 5, y0 + b, x + (r() - 0.5) * 3, y1);
          g.stroke();
        }
        // Pores: short dark flecks along the grain.
        for (let k = 0; k < w * 5; k++) {
          g.fillStyle = `hsl(${h - 6} ${s}% ${tone - 22}% / ${0.08 + r() * 0.16})`;
          g.fillRect(i * w + r() * w, y0 + r() * (y1 - y0), 0.8 + r(), 4 + r() * 22);
        }
        g.restore();
        if (joints) { g.fillStyle = `rgb(20 10 4 / ${seam + 0.2})`; g.fillRect(i * w, cut - 1, w, 2); }
      }
      g.fillStyle = `rgb(20 10 4 / ${seam})`; g.fillRect(i * w - 1.2, 0, 2.4, size);
      g.fillStyle = 'rgb(255 240 215 / 0.12)'; g.fillRect(i * w + 1.4, 0, 1.2, size);
    }
  }, smoothness);
}

/** A woven rug: border bands, a ring of puffs in the middle and visible threads. */
export function rug(size, smoothness) {
  const t = sheet(size, (g) => {
    const r = dice(8), S = size;
    const bands = [['#8f2f2a', 0], ['#e9dcc2', 0.045], ['#27506a', 0.07], ['#e9dcc2', 0.135], ['#b8452f', 0.155]];
    for (const [c, k] of bands) { g.fillStyle = c; g.fillRect(k * S, k * S, S * (1 - 2 * k), S * (1 - 2 * k)); }
    g.fillStyle = '#e9b04a';
    const n = 22;
    for (let i = 0; i <= n; i++) for (const [x, y] of [[i / n, 0], [i / n, 1], [0, i / n], [1, i / n]]) {
      const px = (0.1025 + x * 0.795) * S, py = (0.1025 + y * 0.795) * S, d = S * 0.013;
      g.beginPath(); g.moveTo(px, py - d); g.lineTo(px + d, py); g.lineTo(px, py + d); g.lineTo(px - d, py); g.fill();
    }
    for (const [ring, count, rad, colour] of [[0.29, 24, 0.024, '#e9b04a'], [0.21, 16, 0.03, '#e9dcc2'], [0.115, 8, 0.036, '#27506a'], [0, 1, 0.06, '#e9b04a']]) {
      g.fillStyle = colour;
      for (let i = 0; i < count; i++) { const a = (i / count) * Math.PI * 2; g.beginPath(); g.arc((0.5 + Math.cos(a) * ring) * S, (0.5 + Math.sin(a) * ring) * S, rad * S, 0, 7); g.fill(); }
    }
    for (let y = 0; y < S; y += 3) { g.fillStyle = `rgb(0 0 0 / ${0.05 + r() * 0.1})`; g.fillRect(0, y, S, 1); }
    for (let x = 0; x < S; x += 4) { g.fillStyle = `rgb(255 240 220 / ${r() * 0.07})`; g.fillRect(x, 0, 1.5, S); }
    for (let k = 0; k < S * 14; k++) { g.fillStyle = r() < 0.5 ? 'rgb(0 0 0 / 0.1)' : 'rgb(255 255 255 / 0.07)'; g.fillRect(r() * S, r() * S, 2, 1.4); }
  }, smoothness);
  return t;
}
