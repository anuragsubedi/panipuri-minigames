# Vendored libraries (Clack only)

Prebuilt ES modules, committed so the site still has no build step or npm install.

| File | From | Licence |
|---|---|---|
| `three.js` | three 0.188.0, tree-shaken to the exports Clack uses | MIT (`three.LICENSE`) |
| `rapier.js` | @dimforge/rapier3d-compat 0.21.0, WebAssembly embedded | Apache-2.0 (`rapier.LICENSE`) |

To rebuild (new version, or an extra export), run `games/clack/tools/vendor.sh`. It installs into a temporary folder and only writes here.
