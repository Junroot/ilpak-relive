import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { repoPath, allowedColors, disallowedHex, colorRuleViolations, pngInfo } from "./helpers.mjs";
import { GALMURI_CSS_URL } from "../src/render.mjs";

// Design D7: each graphic copied from visual/ILPAK_template.svg, with its viewBox. The wordmark is
// the cleaned copy of visual/2026_b_logo.svg instead (replace-logo-and-title-font D1).
const SVGS = {
  "src/wordmark.svg": "0 0 2082 472",
  "src/icons/file.svg": "0 0 32 38",
  "src/icons/mascot.svg": "0 0 40 36",
  "src/icons/cursor.svg": "-2 -2 50 56",
  "src/icons/grid.svg": "0 0 1080 540",
};

// replace-logo-and-title-font D2: each source logo color and the palette color the site uses for it.
const LOGO_COLORS = { "rgb(111,255,157)": "#70FF9D", "rgb(143,228,200)": "#D5FFE0" };

/** Attributes of an opening tag's attribute text, as { name: value }. */
const attributes = (text) => Object.fromEntries([...text.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

/** Shape geometry in document order: every transform, path d, and rect x y width height. */
function shapeGeometry(svg) {
  return [...svg.matchAll(/<(\w+)\b([^>]*)>/g)].flatMap(([, tag, text]) => {
    const a = attributes(text);
    const out = [];
    if (a.transform !== undefined) out.push(`transform ${a.transform}`);
    if (a.d !== undefined) out.push(`d ${a.d}`);
    if (tag === "rect") out.push(`rect ${a.x} ${a.y} ${a.width} ${a.height}`);
    return out;
  });
}

/** Fill of each path and rect in document order, read from its attributes by pick. */
const shapeFills = (svg, pick) => [...svg.matchAll(/<(?:path|rect)\b([^>]*)>/g)].map((m) => pick(attributes(m[1])));

function rootViewBox(svg) {
  const open = svg.match(/<svg\b[^>]*>/);
  assert.ok(open, "file has an <svg> root");
  const vb = open[0].match(/\bviewBox="([^"]*)"/);
  return vb ? vb[1] : null;
}

describe("graphics copied from the template", () => {
  let allowed;
  before(async () => {
    allowed = await allowedColors();
  });

  for (const [file, viewBox] of Object.entries(SVGS)) {
    test(`${file} has viewBox "${viewBox}"`, async () => {
      const svg = await readFile(repoPath(file), "utf8");
      assert.equal(rootViewBox(svg), viewBox);
    });

    test(`${file} uses only palette colors`, async () => {
      const svg = await readFile(repoPath(file), "utf8");
      assert.deepEqual(disallowedHex(svg, allowed), []);
      assert.deepEqual(colorRuleViolations(svg), []);
    });
  }

  test("src/og-image.png is a 1200x630 PNG (design D10)", async () => {
    const info = pngInfo(await readFile(repoPath("src/og-image.png")));
    assert.equal(info.signature, true, "PNG signature");
    assert.equal(info.ihdr, true, "IHDR chunk first");
    assert.deepEqual([info.width, info.height], [1200, 630]);
  });

  test("grid.svg keeps the template rays and horizon outside the masked floor rows (animate-backdrop D2, D4)", async () => {
    const svg = await readFile(repoPath("src/icons/grid.svg"), "utf8");
    const rays = [...svg.matchAll(/<path d="M540 0L(-?\d+) 540"\/>/g)].map((m) => Number(m[1]));
    assert.deepEqual(rays, Array.from({ length: 15 }, (_, i) => -1200 + 240 * i), "15 rays, end x -1200..2160 step 240");

    const maskOpen = svg.indexOf('<g mask="url(#floor-mask)">');
    assert.ok(maskOpen > -1, "floor rows sit in a <g mask=\"url(#floor-mask)\"> group");
    const maskClose = svg.indexOf("</g>", maskOpen);
    const horizon = svg.indexOf('<path d="M0 0H1080"/>');
    assert.ok(horizon > -1 && horizon < maskOpen, "horizon comes before (outside) the masked group");
    assert.equal(svg.match(/\smask="/g).length, 1, "only the floor-row group is masked");

    const rows = [...svg.matchAll(/class="floor-row floor-row-(\d+)"/g)];
    assert.deepEqual(rows.map((m) => Number(m[1])), Array.from({ length: 13 }, (_, k) => k), "13 floor rows, k = 0..12");
    for (const row of rows) {
      assert.ok(row.index > maskOpen && row.index < maskClose, `floor-row-${row[1]} inside the masked group`);
    }
    assert.doesNotMatch(svg, /<path d="M0 (?!0H)[\d.]+H1080"\/>/, "no unanimated horizontal lines left");
  });
});

describe("wordmark from visual/2026_b_logo.svg (replace-logo-and-title-font D1, D2)", () => {
  let source;
  let wordmark;
  before(async () => {
    source = await readFile(repoPath("visual/2026_b_logo.svg"), "utf8");
    wordmark = await readFile(repoPath("src/wordmark.svg"), "utf8");
  });

  test("wordmark shapes are the source logo's shapes, in order", () => {
    const expected = shapeGeometry(source);
    assert.ok(expected.length > 0, "source logo has shapes");
    assert.deepEqual(shapeGeometry(wordmark), expected);
  });

  test("wordmark colors are the source colors mapped to the palette", () => {
    const expected = shapeFills(source, (a) => {
      const rgb = a.style?.match(/fill:(rgb\(\d+,\d+,\d+\))/)?.[1];
      assert.ok(rgb in LOGO_COLORS, `source color ${rgb} is in the D2 table`);
      return LOGO_COLORS[rgb];
    });
    assert.ok(expected.length > 0, "source logo has filled shapes");
    assert.deepEqual(shapeFills(wordmark, (a) => a.fill?.toUpperCase()), expected);
  });

  test("wordmark root is decorative and inline-safe", () => {
    assert.doesNotMatch(wordmark, /<\?xml/);
    assert.doesNotMatch(wordmark, /<!DOCTYPE/i);
    assert.doesNotMatch(wordmark, /\sstyle=/);
    const root = attributes(wordmark.match(/<svg\b([^>]*)>/)[1]);
    assert.equal(root["aria-hidden"], "true");
    assert.equal(root.focusable, "false");
    assert.equal(wordmark.match(/shape-rendering="crispEdges"/g)?.length ?? 0, 2, "crispEdges on the two Re:LIVE groups only");
  });

  test("og-card carries the same logo and font (replace-logo-and-title-font D6)", async () => {
    const card = await readFile(repoPath("tools/og-card.html"), "utf8");
    assert.ok(card.includes(wordmark.trim()), "og-card inlines src/wordmark.svg as it is");
    assert.ok(card.includes(GALMURI_CSS_URL), "og-card loads the same Galmuri CSS as the site");
    assert.ok(!card.includes("Space Mono"), "no Space Mono");
    assert.ok(!card.includes("fonts.googleapis.com"), "no Google Fonts");
  });
});
