import { test, describe, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { validateProgram, validateEvent } from "../src/validate.mjs";
import { build, ProgramError, assertSafeOutDir } from "../tools/build.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

const EVENT = {
  siteUrl: "https://example.github.io/ilpak-relive/",
  stages: [
    { id: "ROOT", channel: "CH_01" },
    { id: "HASSIUM", channel: "CH_02" },
  ],
};

const ACT = { name: "TESTER_ALPHA", stage: "ROOT" };
const SLOT = { start: "19:00", end: "19:30", stage: "ROOT", title: "OPENING" };

function program({ lineup = [], timetable = [] } = {}) {
  return { lineup, timetable };
}

function expectOnly(errors, expected) {
  assert.deepEqual(errors, [expected]);
}

describe("validateProgram", () => {
  test("accepts the empty program", () => {
    assert.deepEqual(validateProgram(program(), EVENT), []);
  });

  test("accepts a full program with optional fields", () => {
    const errors = validateProgram(
      program({
        lineup: [{ name: "TESTER_ALPHA", stage: "ROOT", file: "ALPHA.EXE" }],
        timetable: [{ ...SLOT, name: "TESTER_ALPHA" }],
      }),
      EVENT,
    );
    assert.deepEqual(errors, []);
  });

  test("rejects a stage that is not in event.json", () => {
    const errors = validateProgram(
      program({ lineup: [ACT, ACT, { name: "TESTER_GAMMA", stage: "MAIN" }] }),
      EVENT,
    );
    expectOnly(errors, 'program.json lineup[2].stage: "MAIN" is not one of ROOT, HASSIUM');
  });

  test("rejects a start time that is not HH:MM", () => {
    const errors = validateProgram(program({ timetable: [{ ...SLOT, start: "7:00" }] }), EVENT);
    expectOnly(
      errors,
      'program.json timetable[0].start: "7:00" is not a valid HH:MM time between 00:00 and 23:59',
    );
  });

  test("rejects a start time of 24:00", () => {
    const errors = validateProgram(
      program({ timetable: [{ ...SLOT, start: "24:00", end: "24:00+" }] }),
      EVENT,
    );
    expectOnly(
      errors,
      'program.json timetable[0].start: "24:00" is not a valid HH:MM time between 00:00 and 23:59',
    );
  });

  test("rejects an end time past 24:00", () => {
    const errors = validateProgram(program({ timetable: [{ ...SLOT, end: "24:30" }] }), EVENT);
    expectOnly(
      errors,
      'program.json timetable[0].end: "24:30" is not a valid HH:MM time between 00:00 and 24:00 (a trailing + is allowed)',
    );
  });

  test("rejects an end that is not later than start", () => {
    const errors = validateProgram(
      program({ timetable: [{ ...SLOT, start: "19:30", end: "19:00" }] }),
      EVENT,
    );
    expectOnly(errors, 'program.json timetable[0].end: "19:00" must be later than start "19:30"');
  });

  test("rejects an end equal to start", () => {
    const errors = validateProgram(
      program({ timetable: [{ ...SLOT, start: "19:30", end: "19:30+" }] }),
      EVENT,
    );
    expectOnly(errors, 'program.json timetable[0].end: "19:30+" must be later than start "19:30"');
  });

  test("accepts 24:00+ and 23:25-24:00", () => {
    const errors = validateProgram(
      program({
        timetable: [
          { ...SLOT, start: "23:25", end: "24:00" },
          { ...SLOT, start: "23:25", end: "24:00+", stage: "HASSIUM" },
        ],
      }),
      EVENT,
    );
    assert.deepEqual(errors, []);
  });

  test("rejects an empty name, also after trimming", () => {
    const errors = validateProgram(
      program({ lineup: [{ name: "", stage: "ROOT" }, { name: "   ", stage: "ROOT" }] }),
      EVENT,
    );
    assert.deepEqual(errors, [
      "program.json lineup[0].name: must not be empty",
      "program.json lineup[1].name: must not be empty",
    ]);
  });

  test("rejects a 49-character title and accepts 48 characters", () => {
    const errors = validateProgram(
      program({
        timetable: [
          { ...SLOT, title: "X".repeat(49) },
          { ...SLOT, title: ` ${"Y".repeat(48)} ` },
        ],
      }),
      EVENT,
    );
    expectOnly(errors, "program.json timetable[0].title: must be at most 48 characters (got 49)");
  });

  test("rejects Korean characters in any string", () => {
    const errors = validateProgram(
      program({
        lineup: [{ name: "TESTER", stage: "ROOT", file: "ㄱ.EXE" }],
        timetable: [{ ...SLOT, title: "한글 TITLE" }, { ...SLOT, title: "ᄀ JAMO" }],
      }),
      EVENT,
    );
    assert.deepEqual(errors, [
      "program.json lineup[0].file: must not contain Korean characters",
      "program.json timetable[0].title: must not contain Korean characters",
      "program.json timetable[1].title: must not contain Korean characters",
    ]);
  });

  test("rejects unknown keys in items and at the top level", () => {
    const errors = validateProgram(
      {
        lineup: [{ ...ACT, title: "TALK" }],
        timetable: [{ ...SLOT, stgae: "ROOT" }],
        locked: true,
      },
      EVENT,
    );
    assert.deepEqual(errors, [
      'program.json (root): unknown key "locked"',
      "program.json lineup[0].title: unknown key",
      "program.json timetable[0].stgae: unknown key",
    ]);
  });

  test("rejects a lineup that is not an array", () => {
    const errors = validateProgram({ lineup: {}, timetable: [] }, EVENT);
    expectOnly(errors, "program.json lineup: must be an array");
  });

  test("rejects a missing timetable key and a non-object root", () => {
    expectOnly(validateProgram({ lineup: [] }, EVENT), "program.json timetable: is required");
    expectOnly(validateProgram([], EVENT), "program.json (root): must be an object");
  });

  test("rejects missing required fields and wrong types", () => {
    const errors = validateProgram(
      program({ lineup: [{ stage: "ROOT" }, "TESTER"], timetable: [{ ...SLOT, title: 7 }] }),
      EVENT,
    );
    assert.deepEqual(errors, [
      "program.json lineup[0].name: is required",
      "program.json lineup[1]: must be an object",
      "program.json timetable[0].title: must be a string",
    ]);
  });

  test("rejects performer names in the timetable while the lineup is empty", () => {
    const errors = validateProgram(
      program({ timetable: [SLOT, { ...SLOT, name: "TESTER_ALPHA" }] }),
      EVENT,
    );
    expectOnly(
      errors,
      "program.json timetable[1].name: performer names need a published lineup (lineup is empty)",
    );
  });
});

describe("validateEvent", () => {
  test("accepts a valid event", () => {
    assert.deepEqual(validateEvent(EVENT), []);
  });

  test("rejects the <login> placeholder in siteUrl", () => {
    const errors = validateEvent({ ...EVENT, siteUrl: "https://<login>.github.io/ilpak-relive/" });
    expectOnly(
      errors,
      'event.json siteUrl: "https://<login>.github.io/ilpak-relive/" is not a valid URL',
    );
  });

  test("rejects a siteUrl without https or without a trailing slash", () => {
    expectOnly(
      validateEvent({ ...EVENT, siteUrl: "http://example.github.io/ilpak-relive/" }),
      "event.json siteUrl: must start with https://",
    );
    expectOnly(
      validateEvent({ ...EVENT, siteUrl: "https://example.github.io/ilpak-relive" }),
      "event.json siteUrl: must end with /",
    );
  });

  test("rejects empty or malformed stages", () => {
    expectOnly(validateEvent({ ...EVENT, stages: [] }), "event.json stages: must be a non-empty array");
    expectOnly(
      validateEvent({ ...EVENT, stages: [EVENT.stages[0], { id: "", channel: "CH_02" }] }),
      "event.json stages[1].id: must be a non-empty string",
    );
    expectOnly(
      validateEvent({ ...EVENT, stages: [{ id: "ROOT" }] }),
      "event.json stages[0].channel: must be a non-empty string",
    );
  });
});

describe("output folder guard (pure path checks, nothing is touched)", () => {
  const repo = "/work/ilpak-relive";

  test("allows dist/ and folders outside the repository", () => {
    for (const out of [`${repo}/dist`, `${repo}/dist/sub`, "/tmp/ilpak-site-1/dist", "/work/other"]) {
      assert.doesNotThrow(() => assertSafeOutDir(out, repo), out);
    }
  });

  test("refuses the repository and its parents", () => {
    for (const out of [repo, `${repo}/`, "/work", "/"]) {
      assert.throws(() => assertSafeOutDir(out, repo), /the repository or one of its parents/, out);
    }
  });

  test("refuses source folders and anything inside them", () => {
    for (const out of [`${repo}/src`, `${repo}/content/x`, `${repo}/tests`, `${repo}/.git`, `${repo}/visual`]) {
      assert.throws(() => assertSafeOutDir(out, repo), /inside a source folder/, out);
    }
  });
});

describe("build() and the CLI on bad input", () => {
  const dirs = [];
  after(async () => {
    await Promise.all(dirs.map((d) => rm(d, { recursive: true, force: true })));
  });

  async function scratch() {
    const dir = await mkdtemp(join(tmpdir(), "ilpak-validate-"));
    dirs.push(dir);
    return dir;
  }

  async function exists(path) {
    try {
      await stat(path);
      return true;
    } catch {
      return false;
    }
  }

  async function writeJson(dir, name, value) {
    const path = join(dir, name);
    await writeFile(path, typeof value === "string" ? value : JSON.stringify(value));
    return path;
  }

  test("throws ProgramError with every message and does not create outDir", async () => {
    const dir = await scratch();
    const eventPath = await writeJson(dir, "event.json", EVENT);
    const programPath = await writeJson(dir, "program.json", {
      lineup: [{ name: "", stage: "MAIN" }],
      timetable: [],
    });
    const outDir = join(dir, "out");
    await assert.rejects(build({ eventPath, programPath, outDir }), (err) => {
      assert.ok(err instanceof ProgramError);
      assert.deepEqual(err.errors, [
        "program.json lineup[0].name: must not be empty",
        'program.json lineup[0].stage: "MAIN" is not one of ROOT, HASSIUM',
      ]);
      return true;
    });
    assert.equal(await exists(outDir), false);
  });

  test("reports a missing file", async () => {
    const dir = await scratch();
    const eventPath = await writeJson(dir, "event.json", EVENT);
    const programPath = join(dir, "nope.json");
    await assert.rejects(build({ eventPath, programPath, outDir: join(dir, "out") }), (err) => {
      assert.ok(err instanceof ProgramError);
      assert.deepEqual(err.errors, [`program.json: file not found at ${programPath}`]);
      return true;
    });
  });

  test("reports broken JSON", async () => {
    const dir = await scratch();
    const eventPath = await writeJson(dir, "event.json", EVENT);
    const programPath = await writeJson(dir, "program.json", '{ "lineup": [, }');
    await assert.rejects(build({ eventPath, programPath, outDir: join(dir, "out") }), (err) => {
      assert.ok(err instanceof ProgramError);
      assert.equal(err.errors.length, 1);
      assert.match(err.errors[0], /^program\.json: invalid JSON \(.+\)$/);
      return true;
    });
  });

  test("reports event.json problems through build()", async () => {
    const dir = await scratch();
    const eventPath = await writeJson(dir, "event.json", {
      ...EVENT,
      siteUrl: "https://<login>.github.io/ilpak-relive/",
    });
    const programPath = await writeJson(dir, "program.json", { lineup: [], timetable: [] });
    const outDir = join(dir, "out");
    await assert.rejects(build({ eventPath, programPath, outDir }), (err) => {
      assert.ok(err instanceof ProgramError);
      assert.deepEqual(err.errors, [
        'event.json siteUrl: "https://<login>.github.io/ilpak-relive/" is not a valid URL',
      ]);
      return true;
    });
    assert.equal(await exists(outDir), false);
  });

  test("CLI prints one error per line and exits with code 1", async () => {
    const dir = await scratch();
    const programPath = await writeJson(dir, "program.json", {
      lineup: [],
      timetable: [{ start: "7:00", end: "19:30", stage: "ROOT", title: "OPENING", name: "X" }],
    });
    const outDir = join(dir, "out");
    const run = spawnSync(
      process.execPath,
      ["tools/build.mjs", "--program", programPath, "--out", outDir],
      { cwd: ROOT, encoding: "utf8" },
    );
    assert.equal(run.status, 1);
    const lines = run.stderr.trim().split("\n");
    assert.deepEqual(lines, [
      'program.json timetable[0].start: "7:00" is not a valid HH:MM time between 00:00 and 23:59',
      "program.json timetable[0].name: performer names need a published lineup (lineup is empty)",
    ]);
    assert.equal(await exists(outDir), false);
  });
});
