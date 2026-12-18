#!/bin/sh
# Bundles the game twice: dist/ is the dev build (test coins, dev buttons, "dev build" mark),
# dist-release/ the release build. Each goes into its Android build type's assets.
set -e
cd "$(dirname "$0")"
VER=$(sed -n "s/.*versionName '\(.*\)'.*/\1/p" ../android/app/build.gradle)
bundle() {
  mkdir -p "$1"
  npx esbuild src/main.js --bundle --minify --format=iife --target=es2019 --log-level=warning \
    --define:__DEV__=$2 --define:__VERSION__="\"$VER\"" --outfile="$1/game.js"
  cp index.html "$1/index.html"
}
bundle dist true
bundle dist-release false
for t in debug:dist release:dist-release; do
  A=../android/app/src/${t%%:*}/assets/game
  mkdir -p "$A"
  cp "${t#*:}/index.html" "${t#*:}/game.js" "$A/"
done
echo "built v$VER: dev $(du -h dist/game.js | cut -f1), release $(du -h dist-release/game.js | cut -f1)"
