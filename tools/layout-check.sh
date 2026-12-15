#!/bin/sh
# Local-only layout check (design D14): no horizontal scroll at 360/390/900/1024/1280px on the three pages,
# and the main page date/time/venue at 16px or more at 360px. Build first: node tools/build.mjs
# With Galmuri7 loaded, the main page date fits on one line at every width (replace-logo-and-title-font D8).
# Also the animated backdrop (animate-backdrop D8): at 1280px the floor rows loop without a seam, and
# the floor rows and dot layers animate, or all stop when reduced motion is on.
# Needs local Chrome; CI does not run this. Extra Chrome flags can go in CHROME_FLAGS, e.g. to block
# the font hosts and check the fallback fonts:
#   CHROME_FLAGS='--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND,MAP fonts.gstatic.com ~NOTFOUND,MAP cdn.jsdelivr.net ~NOTFOUND'
# or to check the backdrop with reduced motion on:
#   CHROME_FLAGS=--force-prefers-reduced-motion
set -eu
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT="${PORT:-8765}"
CHROME_FLAGS="${CHROME_FLAGS:-}"

[ -f dist/index.html ] || { echo "dist/ is missing: run node tools/build.mjs first" >&2; exit 1; }

python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null || true' EXIT INT TERM

python3 -I -c '
import socket, sys, time
port = int(sys.argv[1])
for _ in range(100):
    try:
        socket.create_connection(("127.0.0.1", port), timeout=0.2).close()
        sys.exit(0)
    except OSError:
        time.sleep(0.1)
sys.exit("http server did not start")
' "$PORT"

"$CHROME" --headless=new --disable-gpu --hide-scrollbars --dump-dom --virtual-time-budget=10000 ${CHROME_FLAGS:+"$CHROME_FLAGS"} \
  "http://127.0.0.1:$PORT/tests/layout/harness.html" 2>/dev/null | python3 -I -c '
import html, json, re, sys
dom = sys.stdin.read()
m = re.search(r"<pre id=\"result\">(.*?)</pre>", dom, re.S)
if not m:
    sys.exit("layout-check: no result in the harness output")
data = json.loads(html.unescape(m.group(1)))
if "error" in data:
    sys.exit("layout-check: harness error: " + data["error"])
for r in data["results"]:
    ok = r["scrollWidth"] <= r["clientWidth"]
    fonts = " ".join("%s=%s" % (k, v) for k, v in r["fonts"].items() if v is not None)
    extra = ""
    if r["timeVenueBreak"] is not None:
        extra = " time/venue: %s line(s) + %s line(s), %s" % (r["timeLines"], r["venueLines"], "breaks after //" if r["timeVenueBreak"] else "one line")
    if r.get("dateLines") is not None:
        extra += " date: %d line(s)" % r["dateLines"]
    print("%-5s %-28s %5dpx scroll %d/%d%s%s" % ("ok" if ok else "FAIL", r["page"], r["width"], r["scrollWidth"], r["clientWidth"], (" " + fonts) if fonts else "", extra))
    if not ok:
        print("      overflowing: " + ", ".join(r["overflowing"]))
for r in data["results"]:
    b = r.get("backdrop")
    if b:
        print("%-5s %-28s %5dpx backdrop: reduced motion %s, %d floor rows, animation off on %d/%d, looping on %d/%d" % ("ok" if b["ok"] else "FAIL", r["page"], r["width"], "on" if b["reduced"] else "off", b["rows"], b["off"], b["total"], b["looping"], b["total"]))
    s = r.get("seam")
    if s:
        if s["skipped"]:
            detail = "skipped (reduced motion), 13 rows not animated" if s["ok"] else "reduced motion on, but rows are missing or still animated"
        elif "error" in s:
            detail = s["error"]
        else:
            detail = "max gap %.3fpx at 1999ms (limit 0.5px), row 1 travels %.1fpx" % (s["maxGap"], s["travel"])
        print("%-5s %-28s %5dpx floor seam: %s" % ("ok" if s["ok"] else "FAIL", r["page"], r["width"], detail))
print("fonts loaded: " + ", ".join(data["results"][0]["fontsLoaded"]) if data["results"][0]["fontsLoaded"] else "fonts loaded: none (fallback fonts)")
print("PASS" if data["pass"] else "FAIL")
sys.exit(0 if data["pass"] else 1)
'
