// Branch Pages serves raw files (.nojekyll). Identify what this origin serves,
// even when the repository has moved on or the site is mounted under a prefix.
const root = new URL('../../', import.meta.url);
const app = 'games/' + location.pathname.split('/').at(-2);
const output = document.querySelector('#build-info');

async function load(path) {
  const response = await fetch(new URL(path, root), { cache: 'no-cache' });
  if (!response.ok) throw new Error(path);
  return response;
}

async function fingerprint() {
  const files = await (await load('shared/build-files.json')).json();
  const paths = [...files.shared, ...files[app]];
  const contents = await Promise.all(paths.map(async path => [path, await (await load(path)).text()]));
  const bytes = new TextEncoder().encode(JSON.stringify(contents));
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const id = Array.from(digest.slice(0, 6), byte => byte.toString(16).padStart(2, '0')).join('');
  output.textContent = app.slice(6) + ' · ' + id;
}

// Don't download an app (especially map data) just to read help.
const details = output.closest('details');
function checkBuild() {
  if (!details.open) return;
  details.removeEventListener('toggle', checkBuild);
  fingerprint().catch(() => {
    output.textContent = 'Build unavailable';
  });
}
details.addEventListener('toggle', checkBuild);
checkBuild();
