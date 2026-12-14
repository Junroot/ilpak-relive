// Checks the built site with the real content/event.json and a locked program (design D14).
// Test names start with the page they check ("main:", "lineup:", ...) so one page can be run
// alone with --test-name-pattern.

import { test, after } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { join, dirname, resolve, relative, sep } from "node:path";

import { build } from "../tools/build.mjs";
import { validateProgram } from "../src/validate.mjs";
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
  assert.doesNotMatch(css, /animation[^;]*\binfinite\b/);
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
