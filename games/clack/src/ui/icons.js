/** Line icons, 24 × 24, drawn with currentColor. */
const paths = {
  move: '<path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-.5V6a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L3.6 15a1.6 1.6 0 0 1 2.4-2L8 15v-4"/>',
  draw: '<path d="M4 20c5 0 3-6 7-6s2 4 5 4"/><path d="m13 9 5-5 3 3-5 5-4 1z"/>',
  add: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',
  style: '<path d="M12 3.5c3.5 4 5.5 6.8 5.5 9.5a5.500 5.500 0 0 1-11 0c0-2.700 2-5.500 5.500-9.500z"/>',
  camera: '<rect x="3" y="7" width="12.500" height="10.500" rx="2.500"/><path d="m15.500 11 5-2.500v7.500l-5-2.500z"/>',
  menu: '<path d="M5 7h14M5 12h14M5 17h14"/>',
  undo: '<path d="M8 5 4 9l4 4"/><path d="M4 9h9.500a5.500 5.500 0 0 1 0 11H9"/>',
  redo: '<path d="m16 5 4 4-4 4"/><path d="M20 9h-9.500a5.500 5.500 0 0 0 0 11H15"/>',
  fit: '<path d="M4 9V5.500A1.500 1.500 0 0 1 5.500 4H9M15 4h3.500A1.500 1.500 0 0 1 20 5.500V9M20 15v3.500a1.500 1.500 0 0 1-1.500 1.500H15M9 20H5.500A1.500 1.500 0 0 1 4 18.500V15"/>',
  left: '<path d="M4 5v5h5"/><path d="M4.600 10a8 8 0 1 1-.4 4"/>',
  right: '<path d="M20 5v5h-5"/><path d="M19.400 10a8 8 0 1 0 .4 4"/>',
  minus: '<path d="M6 12h12"/>', plus: '<path d="M12 6v12M6 12h12"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 5.500A1.500 1.500 0 0 0 14.500 4h-9A1.500 1.500 0 0 0 4 5.500v9A1.500 1.500 0 0 0 5.500 16"/>',
  bin: '<path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 12.500h9l1-12.500"/>',
  flag: '<path d="M6 21V4M6 5c4-2.500 7 2.500 12 0v8.500c-5 2.500-8-2.500-12 0"/>',
  tip: '<rect x="4" y="5" width="3.400" height="14" rx="1"/><path d="m11.500 6.500 3.200-1 4 12.500-3.200 1z"/>',
  stand: '<path d="M5 19V6M10 19V6M15 19V6M20 19V6"/>',
  close: '<path d="m7 7 10 10M17 7 7 17"/>',
};

/** @param {keyof typeof paths} name */
export function icon(name) {
  const box = document.createElement('span');
  box.className = 'icon';
  box.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  return box;
}
