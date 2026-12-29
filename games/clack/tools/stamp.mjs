/**
 * Writes the version of every file Clack loads into index.html, so a browser can never mix two builds.
 * Run after changing anything the game loads: node games/clack/tools/stamp.mjs
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = 'games/clack/', PAGE = HOME + 'index.html', repo = fileURLToPath(new URL('../../../', import.meta.url));
const read = (path) => readFileSync(repo + path);
const hash = (data) => createHash('sha256').update(data).digest('hex').slice(0, 10);
const link = (path) => { const to = posix.relative(HOME, path); return to.startsWith('.') ? to : './' + to; };

/** Every module reachable from `path`, workers included. */
function reach(path, found = new Set()) {
  if (found.has(path)) return found;
  found.add(path);
  if (path.includes('/vendor/')) return found;
  for (const [, a, b, c] of read(path).toString().matchAll(/^(?:import|export)\b[^'"\n]*?['"](\.[^'"]+)['"]|import\(['"](\.[^'"]+)['"]\)|new URL\(['"](\.[^'"]+\.js)['"]/gm)) reach(posix.join(posix.dirname(path), a ?? b ?? c), found);
  return found;
}

/** @returns {string} index.html as it should be */
export function stamped() {
  const html = read(PAGE).toString()
    .replace(/(<(?:link|script)[^>]*?(?:href|src)=")([^"?]+)(?:\?v=\w+)?"/g, (_, start, url) => `${start}${url}?v=${hash(read(posix.join(HOME, url)))}"`);
  const imports = Object.fromEntries([...reach(HOME + 'src/main.js')].sort().map((p) => [link(p), `${link(p)}?v=${hash(read(p))}`]));
  const mapped = html.replace(/(<script type="importmap">).*?(<\/script>)/s, (_, a, b) => a + JSON.stringify({ imports }) + b);
  return mapped.replace(/(<meta name="build" content=")\w*"/, (_, a) => `${a}${hash(mapped.replace(/<meta name="build"[^>]*>/, ''))}"`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(repo + PAGE, stamped());
