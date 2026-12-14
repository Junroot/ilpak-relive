import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { repoPath, allowedColors, disallowedHex, colorRuleViolations, pngInfo } from "./helpers.mjs";

// Design D7: each graphic copied from visual/ILPAK_template.svg, with its viewBox.
const SVGS = {
  "src/wordmark.svg": "0 0 660 321",
  "src/icons/file.svg": "0 0 32 38",
  "src/icons/mascot.svg": "0 0 40 36",
  "src/icons/cursor.svg": "-2 -2 50 56",
  "src/icons/grid.svg": "0 0 1080 540",
};

function rootViewBox(svg) {
  const open = svg.match(/<svg\b[^>]*>/);
  assert.ok(open, "file has an <svg> root");
  const vb = open[0].match(/\bviewBox="([^"]*)"/);
  return vb ? vb[1] : null;
}

describe("graphics copied from the template", () => {
  let allowed;
  let template;
  before(async () => {
    allowed = await allowedColors();
    template = await readFile(repoPath("visual/ILPAK_template.svg"), "utf8");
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

  test("wordmark has as many <rect> pixels as the template's #pixel_wordmark", async () => {
    const group = template.match(/<g id="pixel_wordmark"[^>]*>([\s\S]*?)<\/g>/);
    assert.ok(group, "template has #pixel_wordmark");
    const expected = group[1].match(/<rect\b/g).length;
    const svg = await readFile(repoPath("src/wordmark.svg"), "utf8");
    assert.equal(svg.match(/<rect\b/g)?.length ?? 0, expected);
  });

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

  test("wordmark pixels are the template's pixels, coordinate for coordinate", async () => {
    const pixels = (text) =>
      [...text.matchAll(/<rect\b([^>]*)\/?>/g)]
        .map((m) => {
          const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]]));
          return `${Number(a.x)},${Number(a.y)},${a.width},${a.height},${a.fill.toUpperCase()}`;
        })
        .sort();
    const group = template.match(/<g id="pixel_wordmark"[^>]*>([\s\S]*?)<\/g>/)[1];
    const svg = await readFile(repoPath("src/wordmark.svg"), "utf8");
    assert.deepEqual(pixels(svg), pixels(group));
  });
});
