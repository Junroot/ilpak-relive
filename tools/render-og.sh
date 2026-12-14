#!/bin/sh
# Renders tools/og-card.html into src/og-image.png (1200x630) with local headless Chrome (design D10).
# Needs network access for Google Fonts. CI does not run this; the PNG is committed.
set -eu
cd "$(dirname "$0")/.."
REPO="$(pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --virtual-time-budget=5000 --window-size=1200,630 \
  --screenshot="$REPO/src/og-image.png" "file://$REPO/tools/og-card.html"
