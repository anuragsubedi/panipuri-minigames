/**
 * Keeps the game exactly filling what can be seen. Phones sometimes zoom a page by themselves, often
 * when a text box gets focus, and remember it after a reload. A game that uses pinching for its own
 * camera then leaves no way back. So the page asks for normal size, and if it is zoomed anyway the
 * whole game is scaled the other way until it looks right.
 */

/**
 * Where to put the game inside a page that may be zoomed or pushed around by the keyboard. Pure.
 * @param {{width, height}} page  the page at normal size
 * @param {{scale, offsetLeft, offsetTop, height}} seen  the visual viewport
 * @returns {{x, y, scale, keyboard}} keyboard: how much of the bottom is covered, in the game's own pixels
 */
export function placeInView(page, seen) {
  const zoom = seen.scale > 0 ? seen.scale : 1;
  const keyboard = page.height - seen.height * zoom;
  // Browser bars coming and going change the height a little; only a keyboard takes this much.
  return { x: seen.offsetLeft, y: seen.offsetTop, scale: 1 / zoom, keyboard: keyboard > 90 ? Math.round(keyboard) : 0 };
}

/** The page view never changes size here: not by pinch, double tap, trackpad or keyboard (D-044). */
function blockZoom() {
  const stop = (e) => { if (e.cancelable) e.preventDefault(); };
  const many = (e) => { if (e.touches.length > 1) stop(e); };
  const hard = { passive: false, capture: true };
  for (const type of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(type, stop, hard);
  for (const type of ['touchstart', 'touchmove']) document.addEventListener(type, many, hard);
  document.addEventListener('dblclick', stop, hard);
  // Trackpad pinches arrive as ctrl+wheel. The 3D view still hears them and moves its camera.
  addEventListener('wheel', (e) => { if (e.ctrlKey || e.metaKey) stop(e); }, hard);
  // Ctrl or Cmd with 0 stays free: it is the way back for a browser that was zoomed before the game opened.
  addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && ['+', '=', '-', '_'].includes(e.key)) stop(e); }, hard);
}

const NORMAL = 'width=device-width, initial-scale=1, viewport-fit=cover';

export function fitPage(root) {
  const view = window.visualViewport, meta = document.querySelector('meta[name=viewport]');
  blockZoom();
  if (!view) return;
  let asked = 0;
  const askNormal = () => {
    if (performance.now() - asked < 600) return;
    asked = performance.now();
    // Changing the limits is what makes a browser look at them again.
    meta.content = `${NORMAL}, minimum-scale=1, maximum-scale=1.0001`;
    requestAnimationFrame(() => { meta.content = `${NORMAL}, minimum-scale=1, maximum-scale=1`; });
  };
  const place = () => {
    const page = document.documentElement, p = placeInView({ width: page.clientWidth, height: page.clientHeight }, view);
    const level = Math.abs(p.scale - 1) < 0.005;
    const move = level && Math.abs(p.x) < 0.5 && Math.abs(p.y) < 0.5 ? '' : `translate(${p.x}px, ${p.y}px) scale(${p.scale})`;
    document.body.style.transform = move;
    root.style.setProperty('--keyboard', `${p.keyboard}px`);
    root.classList.toggle('has-keyboard', p.keyboard > 0);
    if (!level) askNormal();
  };
  view.addEventListener('resize', place);
  view.addEventListener('scroll', place);
  addEventListener('pageshow', place);
  root.addEventListener('focusout', () => setTimeout(() => {
    if (!root.contains(document.activeElement) || !document.activeElement.matches('input[type=text]')) { scrollTo(0, 0); place(); }
  }, 60));
  place();
}
