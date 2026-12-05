#!/bin/sh
# Rebuild the small Monocraft subsets from the full fonts in src/fonts.
# Needs fonttools + brotli:  python3 -m venv .venv && .venv/bin/pip install fonttools brotli
# Usage: PYFTSUBSET=.venv/bin/pyftsubset sh scripts/subset-fonts.sh
# Keep UNICODES in sync with the unicode-range of the "-core" faces in
# src/styles/tokens.css (test/fonts.test.mjs checks it).
set -eu
PYFTSUBSET="${PYFTSUBSET:-pyftsubset}"
UNICODES="U+0000-00FF,U+2010-205E,U+20AC,U+2122,U+2190-21FF,U+2500-25FF"
cd "$(dirname "$0")/../src/fonts"
for name in Monocraft Monocraft-Bold; do
  "$PYFTSUBSET" "$name.woff2" --unicodes="$UNICODES" --flavor=woff2 \
    --layout-features='*' --output-file="$name-core.woff2"
done
