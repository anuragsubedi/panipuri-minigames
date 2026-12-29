/**
 * Writes the version of every file a game loads into its index.html, so a browser can never mix two builds
 * (D-046). Run after changing anything the game loads:
 *   node shared/tools/stamp.mjs games/eddy
 * The page needs <meta name="build">, an importmap and src/main.js. Clack has its own, older copy.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../../', import.meta.url)), read = (path) => readFileSync(repo + path);
const hash = (data) => createHash('sha256').update(data).digest('hex').slice(0, 10);

/** Every module reachable from `path`. */
function reach(path, found = new Set()) {
  if (found.has(path)) return found;
  found.add(path);
  for (const [, to] of read(path).toString().matchAll(/^(?:import|export)\b[^'"\n]*?['"](\.[^'"]+)['"]/gm)) reach(posix.join(posix.dirname(path), to), found);
  return found;
}

/** @param {string} game e.g. "games/eddy" @returns {string} its index.html as it should be */
export function stamped(game) {
  const link = (path) => { const to = posix.relative(game, path); return to.startsWith('.') ? to : './' + to; };
  const html = read(`${game}/index.html`).toString().replace(/(<(?:link|script)[^>]*?(?:href|src)=")([^"?]+)(?:\?v=\w+)?"/g, (_, start, url) => `${start}${url}?v=${hash(read(posix.join(game, url)))}"`);
  const imports = Object.fromEntries([...reach(`${game}/src/main.js`)].sort().map((p) => [link(p), `${link(p)}?v=${hash(read(p))}`]));
  const mapped = html.replace(/(<script type="importmap">).*?(<\/script>)/s, (_, a, b) => a + JSON.stringify({ imports }) + b);
  return mapped.replace(/(<meta name="build" content=")\w*"/, (_, a) => `${a}${hash(mapped.replace(/<meta name="build"[^>]*>/, ''))}"`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) { const game = (process.argv[2] ?? '').replace(/\/$/, ''); writeFileSync(`${repo}${game}/index.html`, stamped(game)); }
