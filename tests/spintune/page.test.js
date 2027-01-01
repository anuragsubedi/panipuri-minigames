import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { IMPORT } from '../../games/spintune/src/config.js';
import { stamped } from '../../shared/tools/stamp.mjs';

test('the page names exactly the files it loads', () => {
  assert.equal(readFileSync('games/spintune/index.html', 'utf8'), stamped('games/spintune'), 'Run node shared/tools/stamp.mjs games/spintune after changing Spintune or the shared files it loads');
});
test('the note finder is where the page looks for it, with its licence', () => {
  const from = new URL('../../games/spintune/src/import/audio.js', import.meta.url);
  for (const path of [IMPORT.library, IMPORT.model]) assert.ok(existsSync(new URL(new URL(path, from).pathname, 'file://')), path);
  assert.match(readFileSync('games/spintune/vendor/basic-pitch.LICENSE', 'utf8'), /Apache License/);
});
test('a changed worker gets a new address', () => {
  const [path, version] = IMPORT.worker.split('?v='), now = createHash('sha256').update(readFileSync(`games/spintune/src/import/${path}`)).digest('hex').slice(0, 10);
  assert.equal(version, now, 'Put this version in IMPORT.worker in config.js');
});
test('the file picker shows every file, because iPhones grey out MP3s when asked for audio (D-066)', () => {
  assert.doesNotMatch(readFileSync('games/spintune/src/ui/library.js', 'utf8'), /accept:/);
});
