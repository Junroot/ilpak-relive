// Checks the built site with the real content/event.json and a locked program (design D14).
// Test names start with the page they check ("main:", "lineup:", ...) so one page can be run
// alone with --test-name-pattern.

import { test, after } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { join, dirname, resolve, relative, sep } from "node:path";

import { build } from "../tools/build.mjs";
import { validateProgram } from "../src/validate.mjs";
import * as render from "../src/render.mjs";
import {
  repoPath,
  buildInto,
  GUIDE_COPY,
  NAV,
  TIME_VENUE,
  INVITE,
  FOOTER,
  STAGE_LABELS,
  EVENT_NAME,
  OG_DESCRIPTION,
  TITLES,
  PAGE_PATHS,
  TIME_RANGE,
  pageText,
  textNodes,
  innerOf,
  metaContent,
  allowedColors,
  disallowedHex,
  colorRuleViolations,
  pngInfo,
} from "./helpers.mjs";

const eventPath = repoPath("content/event.json");
const event = JSON.parse(await readFile(eventPath, "utf8"));
const site = await buildInto(build, {
  eventPath,
  programPath: repoPath("tests/fixtures/program-locked.json"),
});
after(() => site.cleanup());

const PAGES = Object.keys(TITLES);
const text = Object.fromEntries(PAGES.map((p) => [p, pageText(site.pages[p])]));

async function filesUnder(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await filesUnder(full)));
    else out.push(full);
  }
  return out;
}

const PAGE_FILES = { main: "index.html", lineup: "lineup/index.html", timetable: "timetable/index.html" };

const withoutComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");

/**
 * Innermost CSS rules as { selector, body } (animate-backdrop D8). Comments go first, or a comment
 * above a rule would become part of its selector. Rules inside @media and @keyframes come out with
 * their own selector (".dots::before", "to"). Selector whitespace is collapsed to single spaces.
 */
function cssRules(css) {
  return [...withoutComments(css).matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
    selector: m[1].replace(/\s+/g, " ").trim(),
    body: m[2],
  }));
}

/** Property names declared in a block of CSS text. */
const declaredProperties = (text) => [...text.matchAll(/([\w-]+)\s*:/g)].map((m) => m[1]);

/** Splits CSS into the inside of `@media <query> { … }` (braces counted) and everything else. */
function splitMedia(css, query) {
  const clean = withoutComments(css);
  const at = clean.indexOf(`@media ${query} {`);
  assert.ok(at > -1, `@media ${query} present`);
  const open = clean.indexOf("{", at);
  let depth = 0;
  for (let i = open; i < clean.length; i += 1) {
    if (clean[i] === "{") depth += 1;
    else if (clean[i] === "}" && (depth -= 1) === 0) {
      return { inside: clean.slice(open + 1, i), outside: clean.slice(0, at) + clean.slice(i + 1) };
    }
  }
  assert.fail(`@media ${query} is not closed`);
}

// ---------------------------------------------------------------- main page

test("main: guide section 7 copy is present verbatim", () => {
  const missing = GUIDE_COPY.filter((copy) => !text.main.includes(copy));
  assert.deepEqual(missing, []);
});

test("main: progress bar has 7 of 10 segments filled", () => {
  const bar = innerOf(site.pages.main, '<div class="progress-bar"[^>]*>', "div");
  assert.ok(bar, "progress bar present");
  assert.equal(bar.match(/class="seg seg-on"/g)?.length, 7);
  assert.equal(bar.match(/class="seg seg-off"/g)?.length, 3);
  assert.match(site.pages.main, /role="progressbar" aria-valuenow="70"/);
});

test("main: time, venue and invite lines", () => {
  assert.ok(text.main.includes(TIME_VENUE));
  assert.ok(text.main.includes(INVITE));
});

test("main: <h1> and <title> carry the event name", () => {
  const h1 = innerOf(site.pages.main, "<h1[^>]*>", "h1");
  assert.ok(h1, "<h1> present");
  assert.equal(pageText(h1), EVENT_NAME);
  assert.match(h1, /<svg\b/, "the wordmark is drawn inside <h1>");
  assert.equal(pageText(innerOf(site.pages.main, "<title>", "title")), EVENT_NAME);
});

test("main: layout-check hooks wrap the date, time and venue", () => {
  const hook = (name) => {
    const m = site.pages.main.match(new RegExp(`<(\\w+)[^>]*data-check="${name}"[^>]*>([^<]*)</\\1>`));
    return m ? m[2].trim() : null;
  };
  assert.equal(hook("date"), "2026.12.27 SUN");
  assert.equal(hook("time"), "19:00 KST //");
  assert.equal(hook("venue"), "ONLINE ON DISCORD");
});

test("main: desktop columns hold brand and date on the left, CRT, windows and files on the right", () => {
  const html = site.pages.main;
  const left = html.indexOf('<div class="col-left">');
  const right = html.indexOf('<div class="col-right">');
  assert.ok(left > -1 && right > left, "col-left comes before col-right");
  const at = (needle) => html.indexOf(needle);
  for (const block of ['class="brand"', 'class="wordmark"', 'class="date-block"', 'class="banner"']) {
    assert.ok(at(block) > left && at(block) < right, `${block} in the left column`);
  }
  for (const block of ['class="computer"', 'class="windows"', 'class="files"']) {
    assert.ok(at(block) > right, `${block} in the right column`);
  }
});

test("main: LINEUP.EXE stays locked", () => {
  assert.ok(text.main.includes("[???]"));
  assert.ok(text.main.includes("ACCESS LOCKED"));
  assert.ok(!text.main.includes("ACCESS GRANTED"));
});

test("main: terminal lines and progress bar appear one after another (D11)", () => {
  const steps = [...site.pages.main.matchAll(/class="[^"]*\bboot boot-(\d)\b[^"]*"/g)].map((m) => Number(m[1]));
  assert.deepEqual(steps, [1, 2, 3, 4, 5, 6, 7, 8]);
});

// ---------------------------------------------------------------- lineup page

test("lineup: title, stages and locked window", () => {
  for (const copy of ["ARTIST LINEUP", `${event.stages.length} DISCORD STAGES`, ...STAGE_LABELS, "LINEUP.EXE", "×", "[???]", "ACCESS LOCKED"]) {
    assert.ok(text.lineup.includes(copy), copy);
  }
  assert.equal(`${event.stages.length} DISCORD STAGES`, "2 DISCORD STAGES");
});

test("lineup: no performer cards while locked", () => {
  assert.doesNotMatch(site.pages.lineup, /class="card\b/);
  assert.ok(!text.lineup.includes("ACCESS GRANTED"));
});

// ---------------------------------------------------------------- timetable page

test("timetable: title, subtitle, stage heads and locked window", () => {
  for (const copy of ["TIMETABLE", FOOTER[1], ...STAGE_LABELS, "TIMETABLE.SYS", "×", "[???]", "ACCESS LOCKED"]) {
    assert.ok(text.timetable.includes(copy), copy);
  }
  assert.ok(!text.timetable.includes("TIME (KST)"), "time column head only when published");
});

test("timetable: no session rows or time ranges while locked", () => {
  for (const page of PAGES) assert.doesNotMatch(text[page], TIME_RANGE, page);
  assert.doesNotMatch(site.pages.timetable, /<table\b|class="tt-list"/);
});

// ---------------------------------------------------------------- every page

test("all pages: navigation marks only the current page", () => {
  for (const page of PAGES) {
    const nav = innerOf(site.pages[page], "<nav[^>]*>", "nav");
    assert.ok(nav, `${page} has <nav>`);
    assert.deepEqual(pageText(nav).split(" "), NAV);
    const current = [...nav.matchAll(/<a\b[^>]*aria-current="page"[^>]*>([^<]*)</g)].map((m) => m[1].trim());
    assert.deepEqual(current, [NAV[PAGES.indexOf(page)]], page);
  }
});

test("all pages: footer copy", () => {
  for (const page of PAGES) {
    const footer = innerOf(site.pages[page], "<footer[^>]*>", "footer");
    assert.ok(footer, `${page} has <footer>`);
    for (const copy of FOOTER) assert.ok(pageText(footer).includes(copy), `${page}: ${copy}`);
  }
});

test("all pages: titles and Open Graph tags", () => {
  for (const page of PAGES) {
    const html = site.pages[page];
    const title = pageText(innerOf(html, "<title>", "title"));
    assert.equal(title, TITLES[page]);
    assert.equal(metaContent(html, "property", "og:title"), title);
    assert.equal(metaContent(html, "property", "og:description"), OG_DESCRIPTION);
    assert.equal(metaContent(html, "property", "og:type"), "website");
    assert.equal(metaContent(html, "property", "og:url"), event.siteUrl + PAGE_PATHS[page]);
    const image = metaContent(html, "property", "og:image");
    assert.equal(image, `${event.siteUrl}assets/og-image.png`);
    assert.match(image, /^https:\/\/.*\.png$/);
  }
});

test("all pages: robots noindex, nofollow", () => {
  for (const page of PAGES) {
    assert.equal(metaContent(site.pages[page], "name", "robots"), "noindex, nofollow", page);
  }
});

test("fonts: Galmuri7 from the pinned CDN, no Space Mono (replace-logo-and-title-font D4)", async () => {
  assert.equal(render.GALMURI_CSS_URL, "https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css");
  for (const page of PAGES) {
    assert.ok(site.pages[page].includes(`<link rel="stylesheet" href="${render.GALMURI_CSS_URL}">`), `${page} links the Galmuri CSS`);
  }
  for (const file of await filesUnder(site.outDir)) {
    const body = await readFile(file, "latin1");
    assert.ok(!body.includes("Space Mono") && !body.includes("Space+Mono"), `${file} has no Space Mono`);
  }
});

test("all pages: no <script>", () => {
  for (const page of PAGES) assert.doesNotMatch(site.pages[page], /<script\b/i, page);
});

test("all pages: no Korean characters", () => {
  for (const page of PAGES) {
    assert.doesNotMatch(site.pages[page], /[ᄀ-ᇿ㄰-㆏가-힯]/, page);
  }
});

test("all pages: every visible string comes from design D8", () => {
  const allowed = new Set([
    ...GUIDE_COPY,
    ...NAV,
    "19:00 KST //",
    "ONLINE ON DISCORD",
    INVITE,
    ...FOOTER,
    EVENT_NAME,
    "ARTIST LINEUP",
    "2 DISCORD STAGES",
    ...STAGE_LABELS,
    "TIMETABLE",
    "TIMETABLE.SYS",
  ]);
  for (const page of PAGES) {
    const extra = textNodes(site.pages[page]).filter((t) => !allowed.has(t));
    assert.deepEqual(extra, [], page);
  }
});

test("all pages: internal links are relative and resolve inside the site (RF4)", async () => {
  for (const page of PAGES) {
    const html = site.pages[page];
    const refs = [...html.matchAll(/\b(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
    assert.ok(refs.length > 0);
    for (const ref of refs.filter((r) => !/^https:\/\//.test(r))) {
      assert.ok(!ref.startsWith("/"), `${page}: ${ref} must be relative`);
      assert.ok(!/^[a-z]+:/i.test(ref), `${page}: unexpected scheme in ${ref}`);
      const target = resolve(dirname(join(site.outDir, PAGE_FILES[page])), ref);
      assert.ok(!relative(site.outDir, target).startsWith(`..${sep}`), `${page}: ${ref} leaves the site`);
      const file = ref.endsWith("/") || ref === "" ? join(target, "index.html") : target;
      await stat(file).catch(() => assert.fail(`${page}: ${ref} -> ${file} does not exist`));
    }
  }
});

test("all pages: no Discord invite URL in any built file", async () => {
  for (const file of await filesUnder(site.outDir)) {
    if (file.endsWith(".png")) continue;
    const body = await readFile(file, "utf8");
    assert.doesNotMatch(body, /discord\.gg|discord\.com\/invite/i, file);
  }
});

// ---------------------------------------------------------------- styles and assets

test("css: every color in HTML, CSS and inline SVG is a palette color", async () => {
  const allowed = await allowedColors();
  for (const file of await filesUnder(site.outDir)) {
    if (!/\.(html|css)$/.test(file)) continue;
    const body = await readFile(file, "utf8");
    assert.deepEqual(disallowedHex(body, allowed), [], file);
    assert.deepEqual(colorRuleViolations(body), [], file);
  }
});

test("css: prefers-reduced-motion turns the animation off", async () => {
  const css = await site.read("assets/styles.css");
  const block = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*?\}\s*)\}/);
  assert.ok(block, "reduced-motion block present");
  assert.match(block[1], /animation:\s*none/);
  assert.match(css, /animation-fill-mode:\s*backwards|animation:[^;]*\bbackwards\b/);

  // animate-backdrop D7: repeating animation only on the backdrop, never on the page body.
  const looping = cssRules(css).filter((r) => /\binfinite\b/.test(r.body)).map((r) => r.selector);
  const backdropOnly = [".floor-row", ".dots::before, .dots::after"];
  assert.deepEqual(looping.filter((s) => !backdropOnly.includes(s)), [], "infinite only on the backdrop");

  // animate-backdrop D6: one rule stops the boot lines and the backdrop, after every .floor-row-<k>.
  const selectors = block[1].slice(0, block[1].indexOf("{")).split(",").map((s) => s.trim());
  for (const s of [".boot", ".floor-row", ".dots::before", ".dots::after"]) {
    assert.ok(selectors.includes(s), `reduced-motion rule covers ${s}`);
  }
  assert.ok(block.index > css.lastIndexOf(".floor-row-12"), "reduced-motion block comes after .floor-row-12");

  // animate-backdrop D7: repeating keyframes only move things (no flicker through opacity or color).
  for (const m of css.matchAll(/@keyframes\s+(floor-row-\d+|dots-near|dots-far)\s*\{([\s\S]*?\}\s*)\}/g)) {
    const props = declaredProperties(m[2]);
    assert.ok(props.length > 0, `@keyframes ${m[1]} declares something`);
    assert.deepEqual(props.filter((p) => p !== "transform"), [], `@keyframes ${m[1]} changes only transform`);
  }
});

test("css: backdrop loops without a seam", async () => {
  const html = await site.read("index.html");
  const css = await site.read("assets/styles.css");
  const rules = cssRules(css);

  // Floor rows (animate-backdrop D2, D3): row k ends one cycle where row k-1 began.
  const rows = [...html.matchAll(/class="floor-row floor-row-(\d+)" d="M0 ([\d.]+)H1080"/g)];
  assert.deepEqual(rows.map((m) => Number(m[1])), Array.from({ length: 13 }, (_, k) => k), "13 floor rows");
  const y = rows.map((m) => Number(m[2]));

  const d = [];
  for (const m of css.matchAll(/@keyframes floor-row-(\d+)\s*\{\s*to\s*\{\s*transform:\s*translateY\(([\d.]+)px\);\s*\}\s*\}/g)) {
    assert.equal(d[Number(m[1])], undefined, `one @keyframes floor-row-${m[1]}`);
    d[Number(m[1])] = Number(m[2]);
  }
  for (let k = 0; k < 13; k += 1) {
    assert.equal(typeof d[k], "number", `@keyframes floor-row-${k} moves by translateY(<n>px)`);
    const own = rules.filter((r) => r.selector === `.floor-row-${k}`).map((r) => r.body.trim());
    assert.deepEqual(own, [`animation-name: floor-row-${k};`], `.floor-row-${k} names its keyframes`);
  }
  for (let k = 1; k < 13; k += 1) {
    assert.ok(Math.abs(y[k] + d[k] - y[k - 1]) < 0.001, `row ${k} ends at row ${k - 1}: ${y[k]} + ${d[k]} vs ${y[k - 1]}`);
    const ratio = y[k - 1] / y[k];
    assert.ok(ratio > 1.39 && ratio < 1.41, `rows ${k - 1}/${k} keep the 1.4 ratio the curve assumes (${ratio})`);
  }
  assert.ok(y[0] + d[0] > 540, "row 0 leaves the floor at the end of a cycle");

  const shared = rules.filter((r) => r.selector === ".floor-row").map((r) => r.body).join("");
  assert.match(shared, /animation-duration:\s*2s;/);
  assert.match(shared, /animation-timing-function:\s*cubic-bezier\(0\.333,\s*0\.28,\s*0\.667,\s*0\.607\);/);
  assert.match(shared, /animation-iteration-count:\s*infinite;/);

  // Dot layers (animate-backdrop D1, D5): one loop moves a whole number of tiles below and above 900px,
  // both layers keep drifting at a constant speed, the near layer faster than the far one.
  const desktop = splitMedia(css, "(min-width: 900px)");
  const narrowRules = cssRules(desktop.outside);
  const wideRules = cssRules(desktop.inside);
  const common = narrowRules
    .filter((r) => r.selector === ".dots::before, .dots::after")
    .map((r) => r.body)
    .join("");
  assert.match(common, /animation-timing-function:\s*linear;/, "dots drift at a constant speed");
  assert.match(common, /animation-iteration-count:\s*infinite;/, "dots never stop");
  const LAYERS = [
    { el: ".dots::after", keyframes: "dots-near", tiles: ["48px 48px", "64px 64px"], speed: 2 },
    { el: ".dots::before", keyframes: "dots-far", tiles: ["72px 72px", "96px 96px"], speed: 4 / 3 },
  ];
  for (const layer of LAYERS) {
    const tile = (list) =>
      list
        .filter((r) => r.selector === layer.el)
        .map((r) => r.body.match(/background-size:\s*([^;]+);/)?.[1].trim())
        .filter(Boolean);
    assert.deepEqual(tile(narrowRules), [layer.tiles[0]], `${layer.el} tile below 900px`);
    assert.deepEqual(tile(wideRules), [layer.tiles[1]], `${layer.el} tile from 900px`);

    const kf = css.match(
      new RegExp(`@keyframes ${layer.keyframes}\\s*\\{\\s*to\\s*\\{\\s*transform:\\s*translate3d\\(0,\\s*-(\\d+)px,\\s*0\\);\\s*\\}\\s*\\}`),
    );
    assert.ok(kf, `@keyframes ${layer.keyframes} moves up by translate3d(0, -<n>px, 0)`);
    const shift = Number(kf[1]);
    for (const t of layer.tiles) {
      assert.equal(shift % parseInt(t, 10), 0, `${layer.keyframes} ${shift}px is a whole number of ${t} tiles`);
    }
    const own = narrowRules.filter((r) => r.selector === layer.el).map((r) => r.body).join("");
    assert.match(own, new RegExp(`animation-name:\\s*${layer.keyframes};`), `${layer.el} runs ${layer.keyframes}`);
    assert.match(own, new RegExp(`bottom:\\s*-${shift}px;`), `${layer.el} reaches ${shift}px below the screen`);
    assert.doesNotMatch(own, /animation(?:-iteration-count|-timing-function)?:/, `${layer.el} keeps the shared loop and curve`);
    const duration = own.match(/animation-duration:\s*([\d.]+)s;/);
    assert.ok(duration, `${layer.el} sets animation-duration in seconds`);
    const speed = shift / Number(duration[1]);
    assert.ok(Math.abs(speed - layer.speed) < 0.01, `${layer.el} drifts ${layer.speed.toFixed(2)}px/s (D1), got ${speed}`);
  }
});

test("css: title rules use Galmuri7 at whole-pixel sizes (replace-logo-and-title-font D5)", async () => {
  const css = await readFile(repoPath("src/styles.css"), "utf8");
  const rules = cssRules(css);
  const TITLE_CLASSES = ["lock-mark", "date", "time-venue", "banner", "page-title", "card-name"];
  const DISPLAY = /font-family:\s*var\(--font-display\)/;

  const root = rules.filter((r) => r.selector === ":root").map((r) => r.body).join("");
  assert.match(root, /--font-display:\s*"Galmuri7"/, "--font-display starts with Galmuri7");

  const desktop = splitMedia(css, "(min-width: 900px)");
  const narrow = cssRules(desktop.outside);
  for (const cls of TITLE_CLASSES) {
    assert.ok(
      narrow.some((r) => r.selector === `.${cls}` && DISPLAY.test(r.body)),
      `.${cls} uses var(--font-display)`,
    );
  }
  assert.ok(
    cssRules(desktop.inside).some((r) => r.selector === ".page-subtitle" && DISPLAY.test(r.body)),
    ".page-subtitle from 900px uses var(--font-display)",
  );

  // Every rule whose selector ends in a title class, or that sets the display font, in any @media.
  const endsInTitleClass = (selector) =>
    selector.split(",").some((part) => TITLE_CLASSES.includes(part.trim().match(/\.([\w-]+)$/)?.[1]));
  const targets = rules.filter((r) => endsInTitleClass(r.selector) || /var\(--font-display\)/.test(r.body));
  assert.ok(targets.length > TITLE_CLASSES.length, "title rules found in and outside @media");
  for (const { selector, body } of targets) {
    for (const [, prop, raw] of body.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) {
      const value = raw.trim();
      if (prop === "font-size") {
        const px = value.match(/^(\d+)px$/);
        assert.ok(px && Number(px[1]) % 8 === 0, `${selector} font-size ${value} is a multiple of 8px`);
      } else if (prop === "line-height") {
        assert.match(value, /^\d+px$/, `${selector} line-height ${value} is whole px`);
      } else if (prop === "font-weight") {
        assert.equal(value, "400", `${selector} font-weight`);
      } else if (prop === "letter-spacing") {
        assert.match(value, /^(?:0|\d+px)$/, `${selector} letter-spacing ${value} is 0 or whole px`);
      }
    }
  }
});

test("assets: og-image.png in the build is a 1200x630 PNG", async () => {
  const info = pngInfo(await readFile(join(site.outDir, "assets/og-image.png")));
  assert.equal(info.signature, true);
  assert.deepEqual([info.width, info.height], [1200, 630]);
});

// ---------------------------------------------------------------- real content

test("content: the real program.json passes validation", async () => {
  const program = JSON.parse(await readFile(repoPath("content/program.json"), "utf8"));
  assert.deepEqual(validateProgram(program, event), []);
});
