/** Cache one shaded sprite for an RGB color. */
export function sphere(rgb) {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 80;
  const c = tile.getContext('2d'),
    grad = c.createRadialGradient(30, 25, 0, 38, 36, 42);
  for (const [p, v, w] of [
    [0, 1, 0.99],
    [0.065, 1, 0.84],
    [0.17, 1, 0.39],
    [0.43, 1, 0.05],
    [0.7, 0.62, 0],
    [0.88, 0.29, 0],
    [1, 0.45, 0.06],
  ])
    grad.addColorStop(p, 'rgb(' + rgb.map((a) => Math.round(a * v * (1 - w) + 255 * w)) + ')');
  c.fillStyle = grad;
  c.beginPath();
  c.arc(40, 40, 39, 0, Math.PI * 2);
  c.fill();
  return tile;
}
