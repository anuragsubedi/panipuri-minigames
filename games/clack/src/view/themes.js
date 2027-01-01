/**
 * Light through the day. `from` points at the key light; `sky` is what shines in through the windows.
 * Colours are sRGB hex, powers are relative.
 */
export const THEMES = {
  day: {
    name: 'Morning', ink: 'dark', backdrop: '#dfe3e2', exposure: 1.02,
    from: [-0.8, 0.66, -0.34], key: '#fff0d6', keyPower: 4.2, lamps: 0,
    sky: '#dcebff', skyPower: 9, bounce: '#f3e7d6', ground: '#a88462', fill: 0.62, env: 0.78, glass: '#eaf4ff',
  },
  golden: {
    name: 'Golden hour', ink: 'dark', backdrop: '#e5c4a0', exposure: 1,
    from: [-0.82, 0.42, -0.5], key: '#ffb765', keyPower: 5.2, lamps: 0.25,
    sky: '#ffcf9a', skyPower: 8, bounce: '#ffd9b0', ground: '#8a5a3c', fill: 0.46, env: 0.66, glass: '#ffd9a6',
  },
  evening: {
    name: 'Evening', ink: 'light', backdrop: '#262a3e', exposure: 1.32,
    from: [-0.22, 1, 0.16], key: '#ffdcb0', keyPower: 3.3, lamps: 1,
    sky: '#31436e', skyPower: 1.1, bounce: '#8a7a78', ground: '#4a3a34', fill: 0.62, env: 0.75, glass: '#22335c',
  },
};
export const themeOr = (id, fallback) => (Object.hasOwn(THEMES, id) ? id : fallback);
