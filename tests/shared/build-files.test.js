import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Only the list of paths is stored. Changes to existing files require no stamp.
const inventory = {};
for (const dir of ['shared', ...readdirSync('games').map(name => 'games/' + name)]) {
  inventory[dir] = readdirSync(dir, { recursive: true })
    .map(file => file.replaceAll('\\', '/'))
    .filter(file => !file.startsWith('tools/') && /\.(css|js|html|json)$/.test(file))
    .map(file => dir + '/' + file)
    .filter(path => path !== 'shared/build-files.json')
    .sort();
}
const file = 'shared/build-files.json';
if (process.argv.includes('--refresh')) writeFileSync(file, JSON.stringify(inventory, null, 2) + '\n');
test('help fingerprints cover current app and shared files', () => {
  assert.deepEqual(JSON.parse(readFileSync(file)), inventory,
    'Run node tests/shared/build-files.test.js --refresh after adding or removing files');
});
