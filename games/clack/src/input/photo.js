/** Photo file → a small grid of palette cells. Everything happens in this browser tab. */
import { LIMITS } from '../config.js';
import { quantize } from '../layout/pictures.js';

/** @returns {Promise<{cols, rows, cells, colors}>} */
export async function photoToCells(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const long = LIMITS.photoCols, ratio = img.naturalWidth / img.naturalHeight;
    const tallest = 36;
    let cols = long, rows = Math.round((long / ratio) * (0.5 / 0.56));
    if (rows > tallest) { cols = Math.max(8, Math.round((cols * tallest) / rows)); rows = tallest; }
    rows = Math.max(6, rows);
    const canvas = document.createElement('canvas');
    canvas.width = cols; canvas.height = rows;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff';
    g.fillRect(0, 0, cols, rows);
    g.imageSmoothingQuality = 'high';
    // Shrink in halves first: one big jump would skip most of the photo's pixels.
    let source = img, w = img.naturalWidth, h = img.naturalHeight;
    while (w > cols * 3) {
      const half = document.createElement('canvas');
      half.width = w = Math.round(w / 2); half.height = h = Math.max(1, Math.round(h / 2));
      half.getContext('2d').drawImage(source, 0, 0, w, h);
      source = half;
    }
    g.drawImage(source, 0, 0, cols, rows);
    return { cols, rows, ...quantize(g.getImageData(0, 0, cols, rows).data, 20) };
  } finally { URL.revokeObjectURL(url); }
}
