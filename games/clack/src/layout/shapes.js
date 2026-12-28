/** Ready-made lines, as points around (0, 0). Pure. */
const TAU = Math.PI * 2;
const ring = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

/** Each shape: name, points for a given size (about its half-width), and any path options it needs. */
export const SHAPES = {
  line: { name: 'Line', size: 6, points: (r) => [[-r, 0], [r, 0]] },
  wave: { name: 'Wave', size: 8, points: (r) => ring(48, (u) => [(u * 2 - 1) * r, Math.sin(u * TAU * 2) * r * 0.28]) },
  ring: { name: 'Ring', size: 5, points: (r) => ring(48, (u) => [Math.cos(u * TAU * 0.985) * r, Math.sin(u * TAU * 0.985) * r]) },
  spiral: {
    name: 'Spiral', size: 7,
    points: (r) => {
      const turns = Math.max(1, (r - 1.4) / 1.15);
      const n = Math.ceil(turns * 24);
      return ring(n, (u) => { const a = u * turns * TAU, d = r - (r - 1.4) * u; return [Math.cos(a) * d, Math.sin(a) * d]; });
    },
  },
  heart: {
    name: 'Heart', size: 6,
    points: (r) => ring(64, (u) => {
      const a = 0.2 + u * (TAU - 0.4);
      return [(16 * Math.sin(a) ** 3 * r) / 16, (-(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * r) / 16];
    }),
  },
  knot: { name: 'Knot', size: 8, points: (r) => ring(96, (u) => { const a = 0.2 + u * TAU * 0.965; return [(Math.sin(a) + 2 * Math.sin(2 * a)) * r / 3, (Math.cos(a) - 2 * Math.cos(2 * a)) * r / 3]; }) },
  helix: {
    name: 'Tower ramp', size: 4, options: { climb: 6.4 },
    points: (r) => {
      const turns = 4;
      const run = ring(turns * 24, (u) => [Math.cos(u * turns * TAU) * r, Math.sin(u * turns * TAU) * r]);
      return [...run, [r, r * 0.5], [r, r * 1.2]];
    },
  },
};
