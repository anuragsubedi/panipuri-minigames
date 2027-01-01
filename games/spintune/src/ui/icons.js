/** Small inline icons, drawn in the text colour. */
const line = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
const SHAPES = {
  close: line('M6 6l12 12M18 6L6 18'),
  large: line('M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7'),
  list: line('M4 7h16M4 12h16M4 17h10'),
  plus: line('M12 5v14M5 12h14'),
  minus: line('M5 12h14'),
  follow: line('M12 3v4M12 17v4M3 12h4M17 12h4') + '<circle cx="12" cy="12" r="3" fill="currentColor"/>',
  fit: line('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'),
  play: '<path d="M7 4.5v15l13-7.5z" fill="currentColor"/>',
  pause: '<path d="M6 4.5h4v15H6zM14 4.5h4v15h-4z" fill="currentColor"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  muted: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="m16.5 9.5 5 5m0-5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
};
/** @returns {HTMLElement} */
export function icon(name) { const s = document.createElement('span'); s.className = 'icon'; s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SHAPES[name]}</svg>`; return s; }
