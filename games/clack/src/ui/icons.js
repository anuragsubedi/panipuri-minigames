/** Line icons, 24 × 24, drawn with currentColor. */
const paths = {
  eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  stack: '<rect x="4" y="13" width="4" height="7" rx="1"/><rect x="10" y="13" width="4" height="7" rx="1"/><rect x="16" y="13" width="4" height="7" rx="1"/><rect x="7" y="4" width="4" height="6.500" rx="1"/><rect x="13" y="4" width="4" height="6.500" rx="1"/>',
  folder: '<path d="M3.500 7.500a2 2 0 0 1 2-2H10l2 2.500h6.500a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  remix: '<path d="M5 19h4L19.500 8.500a2.500 2.500 0 0 0-4-4L5 15z"/><path d="m14 6 4 4"/>',
  turn: '<ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M12 3c2.300 0 4 4 4 9s-1.700 9-4 9M14.500 18.500 12 21l2.500 2"/>',
  done: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  move: '<path d="M12 3v18M3 12h18M9.500 5.500 12 3l2.500 2.500M9.500 18.500 12 21l2.500-2.500M5.500 9.500 3 12l2.500 2.500M18.500 9.500 21 12l-2.500 2.500"/>',
  select: '<path d="M6 4.500 18.500 11l-5.300 1.700L11 18z"/>',
  one: '<rect x="9" y="3.500" width="6" height="12" rx="1.500"/><path d="M9 9.500h6M5 20h14"/>',
  erase: '<path d="M9.500 19 4.700 14.200a1.500 1.500 0 0 1 0-2.100L12.600 4.200a1.500 1.500 0 0 1 2.100 0l4.800 4.800a1.500 1.500 0 0 1 0 2.100L11.600 19zM8.500 8.300l6.900 6.900M9.500 19H20"/>',
  fill: '<path d="M4 19V8M8 19V8M16 19V8M20 19V8M12 5v6M9 8h6"/>',
  marks: '<circle cx="5" cy="17" r="1.600"/><circle cx="10" cy="12.500" r="1.600"/><circle cx="15.500" cy="11" r="1.600"/><circle cx="19.500" cy="6.500" r="1.600"/>',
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
