import { MAX_SIDE } from './config.js';

/** Read the bundled Survey Department boundary via Pin Drop's existing relative asset. */
export async function nepal() {
  const response = await fetch(new URL('../../pin-drop/data/maps/nepal.json', import.meta.url));
  if (!response.ok) throw Error('Map unavailable');
  const { focus } = await response.json();
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  line.setAttribute('d', focus);
  const length = line.getTotalLength();
  return [
    Array.from({ length: 2048 }, (_, i) => {
      const p = line.getPointAtLength((i * length) / 2048);
      return [p.x * Math.cos((28 * Math.PI) / 180), p.y];
    }),
  ];
}

/** Decode a local photo once and keep bounded luminance data for later simplification. */
export async function pixels(file) {
  if (!file.type.startsWith('image/') || file.type.includes('svg')) throw Error('Choose a photo');
  const src = URL.createObjectURL(file),
    img = new Image();
  try {
    img.src = src;
    await img.decode();
    const ratio = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * ratio),
      h = Math.round(img.naturalHeight * ratio);
    if (Math.min(w, h) < 8) throw Error('Too small');
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data,
      gray = new Uint8Array(w * h);
    for (let j = 0; j < gray.length; j++)
      gray[j] = Math.round(0.299 * data[4 * j] + 0.587 * data[4 * j + 1] + 0.114 * data[4 * j + 2]);
    return { gray, w, h };
  } finally {
    URL.revokeObjectURL(src);
  }
}
