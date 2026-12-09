#!/usr/bin/env bash
# Builds the DITA sample in dita/ to HTML5 and PDF with DITA-OT (Phase 6, ADR-0011).
# Needs Java 17 or later. Downloads DITA-OT into .cache/ on the first run.
# Output goes to static/dita/, which the Docusaurus build copies to /dita/.
set -euo pipefail

DITA_OT_VERSION="4.4.2"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CACHE="$ROOT/.cache"
DITA="$CACHE/dita-ot-$DITA_OT_VERSION/bin/dita"
OUT="$ROOT/static/dita"

if [ ! -x "$DITA" ]; then
  mkdir -p "$CACHE"
  curl -sSL -o "$CACHE/dita-ot.zip" \
    "https://github.com/dita-ot/dita-ot/releases/download/$DITA_OT_VERSION/dita-ot-$DITA_OT_VERSION.zip"
  unzip -q -o "$CACHE/dita-ot.zip" -d "$CACHE"
fi

rm -rf "$OUT"
mkdir -p "$OUT"

"$DITA" --input="$ROOT/dita/api-guide.ditamap" --format=html5 --output="$OUT/html5" \
  --args.css=site.css --args.cssroot="$ROOT/dita/css" --args.copycss=yes \
  --nav-toc=full --processing-mode=strict

"$DITA" --input="$ROOT/dita/api-guide.ditamap" --format=pdf --output="$OUT/pdf" \
  --processing-mode=strict

mv "$OUT/pdf/api-guide.pdf" "$OUT/api-guide.pdf"
rm -rf "$OUT/pdf"
echo "DITA build done: $OUT/html5/index.html and $OUT/api-guide.pdf"
