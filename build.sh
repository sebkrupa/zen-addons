#!/bin/sh
# Packs every add-on folder (one with a manifest.json) into dist/<folder>.xpi.
set -e
cd "$(dirname "$0")"
mkdir -p dist
for manifest in */manifest.json; do
  addon=$(dirname "$manifest")
  rm -f "dist/$addon.xpi"
  (cd "$addon" && zip -qr "../dist/$addon.xpi" . -x 'README.md' 'test.js' '*.css' '.*')
  echo "dist/$addon.xpi"
done
