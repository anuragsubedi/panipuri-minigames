import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildIn, shouldUpdate } from '../../shared/js/fresh.js';
import { stamped } from '../../games/clack/tools/stamp.mjs';

const page = readFileSync('games/clack/index.html', 'utf8');

test('index.html names the current version of every file Clack loads', () => {
  assert.equal(page, stamped(), 'Run node games/clack/tools/stamp.mjs after changing Clack or the shared files it loads');
});

test('the page names its build, and pages without one are left alone', () => {
  assert.match(buildIn(page), /^[0-9a-f]{10}$/);
  assert.equal(buildIn('<html></html>'), null);
});

test('every file the worker loads is checked against the page', () => {
  const list = readFileSync('games/clack/src/physics/client.js', 'utf8').match(/WORKER_FILES = \[(.*?)\]/)[1];
  const seen = new Set();
  const walk = (url) => {
    if (seen.has(url.href)) return;
    seen.add(url.href);
    if (!url.href.includes('/vendor/')) for (const [, to] of readFileSync(url, 'utf8').matchAll(/^import\b[^'\n]*'(\.[^']+)'/gm)) walk(new URL(to, url));
  };
  const client = new URL('../../games/clack/src/physics/client.js', import.meta.url);
  walk(new URL('./worker.js', client));
  assert.deepEqual([...list.matchAll(/'([^']+)'/g)].map((m) => new URL(m[1], client).href).sort(), [...seen].sort());
});

test('a page reloads for a newer build, once, and never loops', () => {
  const now = 1e9;
  assert.equal(shouldUpdate({ mine: 'a', latest: 'b', tried: null, now }), true);
  assert.equal(shouldUpdate({ mine: 'a', latest: 'a', tried: null, now }), false);
  assert.equal(shouldUpdate({ mine: 'a', latest: null, tried: null, now }), false);
  assert.equal(shouldUpdate({ mine: 'a', latest: 'b', tried: { build: 'b', at: now - 1000 }, now }), false);
  assert.equal(shouldUpdate({ mine: 'a', latest: 'c', tried: { build: 'b', at: now - 1000 }, now }), true);
  assert.equal(shouldUpdate({ mine: 'a', latest: 'b', tried: { build: 'b', at: now - 700_000 }, now }), true);
});
