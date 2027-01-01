/**
 * Updates an open or cached game when a newer version has been published.
 *
 * The page's HTML names one build: `<meta name="build">`, with every script and stylesheet addressed
 * by its content (`?v=`), so files of two versions never mix. This asks the server for the HTML when the page
 * loads and whenever the player comes back to it. If the build differs, the page reloads.
 *
 * A game can delay that: it gets a cancelable `panipuri:update` event on window, where it saves what is
 * open or calls preventDefault() while a reload would interrupt. The next return tries again.
 */

/** @returns {string | null} the build a page's HTML names. Pure. */
export const buildIn = (html) => html.match(/<meta name="build" content="([0-9a-f]+)"/)?.[1] ?? null;

/**
 * Whether to reload. One try per build in ten minutes, so a server that still hands out the old page
 * can't cause a loop. Pure.
 * @param {{mine: string | null, latest: string | null, tried: {build: string, at: number} | null, now: number}} s
 */
export function shouldUpdate({ mine, latest, tried, now }) {
  if (!mine || !latest || mine === latest) return false;
  return !(tried?.build === latest && now - tried.at < 600_000);
}

const TRIED = 'panipuri:fresh';
let asked = -Infinity, touched = false, busy = false;

async function check() {
  if (busy || document.hidden || performance.now() - asked < 5000) return;
  busy = true;
  asked = performance.now();
  touched = false;
  try {
    // 'reload' also replaces the copy the browser keeps, so the page that comes back is the new one.
    const response = await fetch(location.pathname + location.search, { cache: 'reload' });
    if (!response.ok) return;
    const latest = buildIn(await response.text()), mine = document.querySelector('meta[name=build]')?.content ?? null;
    const tried = JSON.parse(sessionStorage.getItem(TRIED)), now = Date.now();
    // Someone already playing again is left alone until they next come back.
    if (touched || document.hidden || !shouldUpdate({ mine, latest, tried, now })) return;
    if (!dispatchEvent(new CustomEvent('panipuri:update', { cancelable: true, detail: { build: latest } }))) return;
    sessionStorage.setItem(TRIED, JSON.stringify({ build: latest, at: now }));
    location.reload();
  } catch { /* Offline, or storage is off: keep playing what's here. */ } finally { busy = false; }
}

if (typeof document !== 'undefined') {
  for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { touched = true; }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', check);
  addEventListener('pageshow', (e) => { if (e.persisted) check(); });
  addEventListener('online', check);
  check();
}
