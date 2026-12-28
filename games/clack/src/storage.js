/** What Clack remembers in this browser. Storage can be missing or full, so every access is guarded. */
const KEY = 'panipuri:clack:';

function read(name, fallback) {
  try { return JSON.parse(localStorage.getItem(KEY + name)) ?? fallback; } catch { return fallback; }
}
function write(name, value) {
  try { localStorage.setItem(KEY + name, JSON.stringify(value)); return true; } catch { return false; }
}

/** The build in progress, as packed layout data (validated by the caller). */
export const loadCurrent = () => read('current', null);
export const saveCurrent = (packed) => write('current', packed);

/** Named builds, newest first: {name, count, at, layout}. */
export const loadBuilds = () => { const list = read('builds', []); return Array.isArray(list) ? list.filter((b) => b && typeof b.name === 'string' && b.layout) : []; };
export const saveBuilds = (list) => write('builds', list.slice(0, 30));

export const loadPrefs = () => { const p = read('prefs', {}); return p && typeof p === 'object' ? p : {}; };
export const savePrefs = (prefs) => write('prefs', prefs);
