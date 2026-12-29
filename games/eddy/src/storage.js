/** What Eddy remembers in this browser. Storage can be off or full, so every access is guarded. */
const KEY = 'panipuri:eddy:';
const read = (name, or) => { try { return JSON.parse(localStorage.getItem(KEY + name)) ?? or; } catch { return or; } };
const write = (name, value) => { try { localStorage.setItem(KEY + name, JSON.stringify(value)); return true; } catch { return false; } };

/** Pieces are kept as link texts, so old ones stay readable the same way old links do. */
export const loadCurrent = () => read('current', null);
export const saveCurrent = (text) => write('current', text);
/** Saved pieces, newest first: {name, text}. */
export const loadPieces = () => { const l = read('pieces', []); return Array.isArray(l) ? l.filter((p) => p && typeof p.name === 'string' && typeof p.text === 'string') : []; };
export const savePieces = (list) => write('pieces', list.slice(0, 40));
export const loadPrefs = () => { const p = read('prefs', {}); return p && typeof p === 'object' ? p : {}; };
export const savePrefs = (prefs) => write('prefs', prefs);
