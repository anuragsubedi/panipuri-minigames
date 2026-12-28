#!/usr/bin/env bash
# Rebuilds games/clack/vendor/*.js. Needs Node and network. Run by hand, never by the site.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
cp "$here/tools/three-entry.mjs" "$here/tools/rapier-entry.mjs" "$work/"
cd "$work"
npm init -y >/dev/null
npm install --no-audit --no-fund three@0.188.0 @dimforge/rapier3d-compat@0.21.0 esbuild@0.28.2
for name in three rapier; do
  npx esbuild "$name-entry.mjs" --bundle --minify --format=esm --legal-comments=none --outfile="$here/vendor/$name.js"
done
cp node_modules/three/LICENSE "$here/vendor/three.LICENSE"
cp node_modules/@dimforge/rapier3d-compat/LICENSE "$here/vendor/rapier.LICENSE"
echo "Done. Temporary files are in $work"
