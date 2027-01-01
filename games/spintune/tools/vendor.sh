#!/usr/bin/env bash
# Rebuilds games/spintune/vendor/. Needs Node and network. Run by hand, never by the site.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
cp "$here/tools/basic-pitch-entry.mjs" "$here/tools/tf.mjs" "$work/"
cd "$work"
npm init -y >/dev/null
npm install --no-audit --no-fund @spotify/basic-pitch@1.0.1 esbuild@0.28.2
mkdir -p "$here/vendor/model"
npx esbuild basic-pitch-entry.mjs --bundle --minify --format=esm --legal-comments=none \
  --alias:@tensorflow/tfjs=./tf.mjs --outfile="$here/vendor/basic-pitch.js"
cp node_modules/@spotify/basic-pitch/model/* "$here/vendor/model/"
cp node_modules/@spotify/basic-pitch/LICENSE "$here/vendor/basic-pitch.LICENSE"
echo "Done. Temporary files are in $work"
