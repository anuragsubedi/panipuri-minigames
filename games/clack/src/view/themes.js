/** Looks for the table and light. Colours are sRGB hex. */
export const THEMES = {
  studio: { name: 'Studio', table: '#e9dcc7', sky: '#fff6e6', ground: '#cdb595', sun: '#fff1d8', sunPower: 2.5, fill: 1.55, dots: '#8a745a', block: '#d8b78c', ink: 'dark' },
  mint: { name: 'Mint', table: '#bfe0d3', sky: '#f3fffa', ground: '#86b5a4', sun: '#fff7e2', sunPower: 2.4, fill: 1.5, dots: '#4f8472', block: '#f3ead9', ink: 'dark' },
  dusk: { name: 'Dusk', table: '#d98f7c', sky: '#ffd9c2', ground: '#8a4a5a', sun: '#ffd2a0', sunPower: 2.7, fill: 1.25, dots: '#8c4a43', block: '#f1cfae', ink: 'dark' },
  night: { name: 'Night', table: '#343a4d', sky: '#aab6e0', ground: '#2a2430', sun: '#fff0dc', sunPower: 2.4, fill: 1.0, dots: '#7d88ad', block: '#4a4f63', ink: 'light' },
};
export const themeOr = (id, fallback) => (Object.hasOwn(THEMES, id) ? id : fallback);
