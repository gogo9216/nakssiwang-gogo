#!/bin/sh
# Bundles the game into dist/ and copies it into the Android app's assets.
set -e
cd "$(dirname "$0")"
mkdir -p dist
npx esbuild src/main.js --bundle --minify --format=iife --target=es2019 --outfile=dist/game.js
cp index.html dist/index.html
ASSETS=../android/app/src/main/assets/game
mkdir -p "$ASSETS"
cp dist/index.html dist/game.js "$ASSETS/"
echo "built: $(du -h dist/game.js | cut -f1)"
