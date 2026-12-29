/** Line icons, 24 × 24. */
const P = {
  play: '<path d="M8 5.2v13.6L19 12z" fill="currentColor"/>', pause: '<path d="M8 5.5v13M16 5.5v13" stroke-width="3.4"/>',
  rings: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="18.4" cy="5.6" r="2.2" fill="currentColor" stroke="none"/>',
  mood: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M8 15a4 4 0 0 1 8 0"/><path d="M3 19h18"/>',
  space: '<path d="M4 9v6M8.5 6v12M13 8.5v7M17 10v4M20.5 11.2v1.6"/>',
  pad: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="14" cy="10" r="2.6" fill="currentColor" stroke="none"/>',
  share: '<path d="M12 15V4M8 7.5 12 3.6l4 3.9M6 11.5H5v8.5h14v-8.5h-1"/>', more: '<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>', back: '<path d="m14.5 5-7 7 7 7"/>', undo: '<path d="M8 5 4 9l4 4M4.5 9H14a5.5 5.5 0 0 1 0 11h-3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', on: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', off: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',
  tick: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', next: '<path d="m9.5 5 7 7-7 7"/>',
};
export function icon(name) {
  const s = document.createElement('span'); s.className = 'icon'; s.setAttribute('aria-hidden', 'true');
  s.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[name]}</svg>`;
  return s;
}
