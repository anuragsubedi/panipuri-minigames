/**
 * Keeps one working audio context (D-049). iPhones can leave a context "interrupted", or "running" with a
 * stopped clock, where resume() does nothing for as long as the page lives. So its clock is watched, it is
 * nudged a few times, and if that fails the next tap replaces it.
 */

/**
 * @param {{open: () => AudioContext, build: (ctx) => void, clock?: () => number, session?: object}} p
 *   build is called with each new context; clock is in ms
 */
export function createKeeper({ open, build, clock = () => performance.now(), session = globalThis.navigator?.audioSession }) {
  let ctx = null, born = 0, seen = 0, read = 0, failed = 0, stale = false, tries = 0, wanted = false, late = 0;
  const YOUNG = 400;

  const resume = () => ctx?.resume?.()?.catch(() => {});
  function renew() {
    const old = ctx; ctx = null;
    try { old?.close?.()?.catch(() => {}); } catch { /* Already closed. */ }
    seen = failed = late = 0; read = 0; stale = false; born = clock();
    try {
      // "playback" ignores the silent switch, but can be refused during a call; then every other try asks for the default.
      if (session) session.type = tries++ % 2 ? 'auto' : 'playback';
      ctx = open(); build(ctx);
    } catch { ctx = null; return; }
    resume();
  }
  return {
    get ctx() { return ctx; },
    /** True while the context's clock can be trusted. */
    get alive() { return Boolean(ctx) && ctx.state === 'running' && failed < 2; },
    /** Sound is wanted but only a tap can bring it back. */
    get needsTap() { return wanted && (!ctx || failed >= 3); },
    /** Call when a finger lifts (iOS doesn't count touching down). @returns {boolean} whether a new context was made */
    tap() {
      if (!wanted) return false;
      if (!ctx) { renew(); return true; }
      if (clock() - born < YOUNG) { if (ctx.state !== 'running') resume(); return false; }
      if (stale || ctx.state !== 'running') { renew(); return true; }
      return false;
    },
    want(on) { wanted = on; if (on && ctx && ctx.state !== 'running') resume(); },
    sleep() { if (!wanted && ctx?.state === 'running') ctx.suspend?.()?.catch(() => {}); },
    /** Call about twice a second. @returns {'ok' | 'lost' | 'slow' | 'idle'} slow: the phone can't keep up */
    watch() {
      if (!ctx || !wanted) return 'idle';
      const now = ctx.currentTime, wall = clock(), moved = now - seen, passed = (wall - read) / 1000, first = !read;
      seen = now; read = wall;
      if (ctx.state === 'running' && (first || moved > 0)) {
        failed = tries = 0;
        // An overloaded audio thread falls behind the real clock.
        late = !first && passed > 0.2 && passed < 1.5 && moved < passed * 0.9 && wall - born > 3000 ? late + 1 : Math.max(0, late - 0.1);
        return late > 3 ? 'slow' : 'ok';
      }
      if (++failed < 2) return 'ok';
      stale = true;
      if (failed <= 8) { if (ctx.state === 'running') ctx.suspend?.()?.catch(() => {}); resume(); }
      return 'lost';
    },
    /** Back on screen. Whatever the context claims, the next tap replaces it. */
    wake() { read = 0; failed = 0; if (ctx) { stale = true; if (wanted) resume(); } },
    renew,
  };
}
