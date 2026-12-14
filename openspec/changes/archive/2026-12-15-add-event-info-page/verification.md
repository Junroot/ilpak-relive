# Verification

## Test Runs

<!-- Written by the osp helper's `test` command. Do not write these lines by hand. -->
- 1.1 pass: `sh -c 'cd design/stitch/export; for p in ilpak_re_live_2026_desktop ilpak_re_live_2026_grid_layout ilpak_re_live_2026_lineup ilpak_re_live_2026_main_nav ilpak_re_live_2026_mobile_lineup ilpak_re_live_2026_mobile_main ilpak_re_live_2026_mobile_timetable ilpak_re_live_2026_timetable_entry image_*.png reference_*.png; do git check-ignore -q "$p/screen.png" || { echo "not ignored: $p"; exit 1; }; done; for k in ilpak_re_live_2026_design_system.md ilpak_re_live_2026_mobile/code.html ilpak_re_live_2026_split_layout/code.html; do git check-ignore -q "$k" && { echo "ignored: $k"; exit 1; }; git status --short -uall -- "$k" | grep -q "^??" || { echo "not a candidate: $k"; exit 1; }; done; test -s /private/tmp/claude-501/s/656223238763/scratchpad/visual.sha256 && echo ok'` → exit 0 at 2026-12-14T16:47:22Z
  > ok
- 1.2 pass: `sh -c 'for f in content/event.json content/program.json; do node -e "JSON.parse(require(\"fs\").readFileSync(process.argv[1],\"utf8\"))" "$f" || exit 1; done; test -s content/README.md && echo ok'` → exit 0 at 2026-12-14T16:47:42Z
  > ok
- 2.1 fail: `node --test tests/validate.test.mjs` → exit 1 at 2026-12-14T16:48:19Z
  > # fail 1
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 66.240708
- 2.2 fail: `node --test tests/validate.test.mjs` → exit 1 at 2026-12-14T16:48:22Z
  > # fail 1
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 53.669
- 2.1 pass: `node --test tests/validate.test.mjs` → exit 0 at 2026-12-14T16:49:02Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 138.448834
- 2.2 pass: `node --test tests/validate.test.mjs` → exit 0 at 2026-12-14T16:49:03Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 142.759709
- 3.1 fail: `node --test tests/assets.test.mjs` → exit 1 at 2026-12-14T16:49:35Z
  > # fail 12
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 96.836875
- 3.1 pass: `node --test tests/assets.test.mjs` → exit 0 at 2026-12-14T16:49:53Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 78.173458
- 3.2 fail: `node --test tests/assets.test.mjs` → exit 1 at 2026-12-14T16:50:05Z
  > # fail 1
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 77.923292
- 3.2 pass: `node --test tests/assets.test.mjs` → exit 0 at 2026-12-14T16:50:31Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 78.546375
- 4.1 fail: `node --test tests/site.test.mjs` → exit 1 at 2026-12-14T16:52:45Z
  > # fail 1
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 69.531042
- 4.2 fail: `node --test tests/unlock.test.mjs` → exit 1 at 2026-12-14T16:52:45Z
  > # fail 0
  > # cancelled 16
  > # skipped 0
  > # todo 0
  > # duration_ms 89.159167
- 4.3 fail: `sh -c 'node --test --test-name-pattern="^main:" tests/site.test.mjs && node --test tests/validate.test.mjs && node tools/build.mjs'` → exit 1 at 2026-12-14T16:52:45Z
  > # fail 1
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 67.683625
- 4.4 fail: `node --test tests/unlock.test.mjs tests/site.test.mjs` → exit 1 at 2026-12-14T16:52:46Z
  > # fail 1
  > # cancelled 16
  > # skipped 0
  > # todo 0
  > # duration_ms 95.40225
- 4.5 fail: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 1 at 2026-12-14T16:52:46Z
  > # fail 1
  > # cancelled 16
  > # skipped 0
  > # todo 0
  > # duration_ms 269.185291
- 4.1 pass: `node --test tests/site.test.mjs` → exit 0 at 2026-12-14T16:57:25Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 97.2805
- 4.2 pass: `node --test tests/unlock.test.mjs` → exit 0 at 2026-12-14T16:57:25Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 140.037709
- 4.3 pass: `sh -c 'node --test --test-name-pattern="^main:" tests/site.test.mjs && node --test tests/validate.test.mjs && node tools/build.mjs'` → exit 0 at 2026-12-14T16:57:25Z
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 145.666833
  > built 3 pages
- 4.4 pass: `node --test tests/unlock.test.mjs tests/site.test.mjs` → exit 0 at 2026-12-14T16:57:26Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 128.43575
- 4.5 pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-14T16:57:26Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 194.706208
- 5.1 pass: `sh -c 'node tools/build.mjs && tools/layout-check.sh'` → exit 0 at 2026-12-14T16:59:29Z
  > ok    /dist/timetable/index.html     360px scroll 360/360
  > ok    /dist/timetable/index.html     390px scroll 390/390
  > ok    /dist/timetable/index.html    1280px scroll 1280/1280
  > fonts loaded: IBM Plex Mono, Space Mono
  > PASS
- 5.2 pass: `sh -c 'node --test tests/*.test.mjs && node tools/build.mjs && tools/layout-check.sh'` → exit 0 at 2026-12-14T17:02:34Z
  > ok    /dist/timetable/index.html     360px scroll 360/360
  > ok    /dist/timetable/index.html     390px scroll 390/390
  > ok    /dist/timetable/index.html    1280px scroll 1280/1280
  > fonts loaded: IBM Plex Mono, Space Mono
  > PASS
- 6.1 pass: `ruby -ryaml -e 'y = YAML.load_file(ARGV[0]); j = y["jobs"]; abort "jobs" unless j["deploy"]["needs"] == "build" && y["concurrency"]["group"] == "pages" && j["deploy"]["permissions"] == {"pages"=>"write","id-token"=>"write"}; puts "ok"' .github/workflows/pages.yml` → exit 0 at 2026-12-14T17:02:35Z
  > ok
- 6.2 pass: `shasum -a 256 -c /private/tmp/claude-501/s/656223238763/scratchpad/visual.sha256` → exit 0 at 2026-12-14T17:02:42Z
  > visual/ILPAK_template.svg: OK
  > visual/ILPAK_Visual_Guide.md: OK
  > visual/Reusable_Prompt.txt: OK
- 4.4 fail: `node --test tests/unlock.test.mjs` → exit 1 at 2026-12-14T17:07:23Z
  > # fail 1
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 146.008875
- 4.4 pass: `node --test tests/unlock.test.mjs` → exit 0 at 2026-12-14T17:07:35Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 141.909
- 4.3 pass: `sh -c 'node --test --test-name-pattern="^main:" tests/site.test.mjs && node --test tests/validate.test.mjs && node tools/build.mjs'` → exit 0 at 2026-12-14T17:08:26Z
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 216.856166
  > built 3 pages
- 4.4 pass: `node --test tests/unlock.test.mjs tests/site.test.mjs` → exit 0 at 2026-12-14T17:08:27Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 211.231708
- full pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-14T17:08:42Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 169.393208
- 6.3 pass: `python3 -I -c '
import re, urllib.request, urllib.parse
U = "https://junroot.github.io/ilpak-relive/"
def get(u):
    with urllib.request.urlopen(u, timeout=20) as r:
        return r.status, r.headers.get_content_type(), r.read()
links = set()
for page in ("", "lineup/", "timetable/"):
    url = U + page
    status, ctype, body = get(url)
    html = body.decode()
    assert status == 200 and ctype == "text/html", (url, status, ctype)
    assert "noindex, nofollow" in html, url
    og = re.search(r"property=\"og:image\" content=\"([^\"]+)\"", html).group(1)
    assert og == U + "assets/og-image.png", og
    for link in re.findall(r"(?:href|src)=\"([^\"]+)\"", html):
        full = urllib.parse.urljoin(url, link)
        if not full.startswith("https://fonts."):
            assert full.startswith(U), (url, link, full)
            links.add(full)
for full in sorted(links):
    status, ctype, body = get(full)
    assert status == 200, full
    print(status, ctype, "/" + full[len(U):])
status, ctype, png = get(U + "assets/og-image.png")
assert ctype == "image/png" and png[16:24] == bytes.fromhex("000004b000000276"), ctype
print("og-image 1200x630 ok")
'` → exit 0 at 2026-12-14T17:12:12Z
  > 200 text/html /
  > 200 text/css /assets/styles.css
  > 200 text/html /lineup/
  > 200 text/html /timetable/
  > og-image 1200x630 ok
- full pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-14T17:12:34Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 204.504167
- 6.3 pass: `python3 -I /private/tmp/claude-501/s/656223238763/scratchpad/live-check.py` → exit 0 at 2026-12-14T17:12:50Z
  > 200 text/html /
  > 200 text/css /assets/styles.css
  > 200 text/html /lineup/
  > 200 text/html /timetable/
  > og-image 1200x630 ok
- full pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-14T17:12:54Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 162.705084

## No RED

<!-- One line per task that adds no test: `- <task>: <why it has no failing run>`, or `None`. -->

- 1.1: configuration only (`.gitignore`) and a checksum file; there is no behavior to fail first. The pass run checks every ignore rule with `git check-ignore`.
- 1.2: data files and documentation only; the pass run parses both JSON files. Their content is checked later by `tests/validate.test.mjs` and `content: the real program.json passes validation` in `tests/site.test.mjs`.
- 5.1: the layout check is written after the CSS of 4.5, which already met it, so its first run passed. It also passed on builds of `program-full.json`, `program-escape.json` and a scratch program with 48-character values, and with the Google Fonts hosts blocked (fallback fonts). A deliberately broken build (`body{min-width:400px}` appended to `dist/assets/styles.css`) made it report FAIL with `scroll 400/360`, so it does detect overflow.
- 5.2: visual comparison by screenshots; the one fix it led to (wordmark at 88% of its column) is covered by the full suite and the layout check in the 5.2 pass run.
- 6.1: workflow configuration; the pass run parses the YAML and checks `deploy.needs`, the deploy permissions and the concurrency group.
- 6.2: checksum comparison of `visual/`; nothing to fail first.
- 6.3: publishing steps (commit, push, Pages setup) with no code of their own. Before the push, the commit was cloned into the scratchpad and the suite (85 pass) and build run there, so CI needs nothing outside the commit. The pass run checks the deployed site.

## Reuse Check

<!-- For each piece of general-purpose code the tasks add: what you searched, what you found, and what you used. `None` if there is none. -->

The repository had no code before this change (`git ls-files` returned 0 files), so the only reusable material was the template SVG and the Stitch screens listed in design.md's Reuse Map.

| General-purpose work | Searched | Found | Used |
|---|---|---|---|
| HTML escaping (`escapeHtml`) | `grep -rIl -i escape` over the repo outside `.git`, `.claude`, `.agents`, `openspec`, `.openspec-powers`; Node 18 core modules | Nothing in the repo; Node core has no HTML-escape API | Own 5-character escape in `src/render.mjs` |
| JSON parsing | same search for `validate`; Node core | `JSON.parse` | `JSON.parse` in `tools/build.mjs` |
| Time `HH:MM` checks and comparison | same search for `HH:MM` | Nothing | Two regexes and `toMinutes()` in `src/validate.mjs` |
| PNG size reading | same search for `IHDR` | Nothing | `Buffer#readUInt32BE` in `tests/helpers.mjs` |
| Graphics | `visual/ILPAK_template.svg` groups | `#pixel_wordmark`, `#file_dfs`, `#mascot_placeholder`, `#cursor`, `#background` grid | Copied coordinate for coordinate into `src/wordmark.svg` and `src/icons/*.svg` |

## Scenarios

<!-- One row per spec scenario: the test that checks it. -->

| Scenario | Test |
|---|---|
| 내비게이션으로 이동 | `tests/site.test.mjs` "all pages: navigation marks only the current page", "all pages: internal links are relative and resolve inside the site (RF4)" |
| 하위 경로 배포 | `tests/site.test.mjs` "all pages: internal links are relative and resolve inside the site (RF4)" (every `href`/`src` relative and resolving to a built file); task 6.3 run against `https://junroot.github.io/ilpak-relive/`: the three pages and every internal `href`/`src` on them return 200 |
| 날짜·시간·장소 확인 | `tests/site.test.mjs` "main: guide section 7 copy is present verbatim", "main: time, venue and invite lines" |
| 행사명의 텍스트 제공 | `tests/site.test.mjs` "main: <h1> and <title> carry the event name" |
| JavaScript 없이도 정보 표시 | `tests/site.test.mjs` "all pages: no <script>" plus the copy checks, which read the static HTML |
| 스테이지 확인 | `tests/site.test.mjs` "lineup: title, stages and locked window", "timetable: title, subtitle, stage heads and locked window"; `tests/unlock.test.mjs` "every stage label stays visible below 900px, where the table is hidden" (published timetable with one empty stage) |
| 둘 다 잠금 | `tests/site.test.mjs` "main: LINEUP.EXE stays locked", "lineup: no performer cards while locked", "timetable: no session rows or time ranges while locked" |
| 라인업만 공개 | `tests/unlock.test.mjs` suite "lineup published, timetable locked" |
| 시간표만 공개 | `tests/unlock.test.mjs` suite "timetable published, lineup locked" |
| 잘못된 데이터 | `tests/validate.test.mjs` (every D4 case), "throws ProgramError with every message and does not create outDir", "CLI prints one error per line and exits with code 1"; `.github/workflows/pages.yml` runs tests and build before `deploy` |
| 카피 철자 일치 | `tests/site.test.mjs` "main: guide section 7 copy is present verbatim", "all pages: every visible string comes from design D8" |
| 라인업 공개 후 메인 창 | `tests/unlock.test.mjs` "main LINEUP.EXE window shows the act count and links to the lineup", "the rest of the guide copy on the main page is unchanged" |
| 영어 전용 | `tests/site.test.mjs` "all pages: no Korean characters", "all pages: every visible string comes from design D8"; `tests/validate.test.mjs` "rejects Korean characters in any string" |
| 초대 URL 없음 | `tests/site.test.mjs` "all pages: no Discord invite URL in any built file" |
| 참여 방법 안내 | `tests/site.test.mjs` "main: time, venue and invite lines" |
| 360px 휴대폰 | `tools/layout-check.sh` (task 5.1 and 5.2 runs: scroll 360/360 on all three pages, date 36px, time 18px, venue 18px) |
| 데스크톱 메인 | `tools/layout-check.sh` (scroll 1280/1280); `tests/site.test.mjs` "main: desktop columns hold brand and date on the left, CRT, windows and files on the right"; task 5.2 screenshots |
| 허용 색상만 사용 | `tests/site.test.mjs` "css: every color in HTML, CSS and inline SVG is a palette color"; `tests/assets.test.mjs` "... uses only palette colors" |
| 메타 태그 존재 | `tests/site.test.mjs` "all pages: titles and Open Graph tags" |
| 미리보기 이미지 존재 | `tests/site.test.mjs` "assets: og-image.png in the build is a 1200x630 PNG"; `tests/assets.test.mjs` "src/og-image.png is a 1200x630 PNG (design D10)"; task 6.3 run: the live `og:image` URL returns a 1200x630 `image/png` |
| noindex 메타 | `tests/site.test.mjs` "all pages: robots noindex, nofollow" |
| prefers-reduced-motion | `tests/site.test.mjs` "css: prefers-reduced-motion turns the animation off"; task 5.2 screenshots taken with `--force-prefers-reduced-motion` show all seven lines and the bar |

## Impact Map Evidence

<!-- One row per Impact Map entry point: the test or code location that shows its action is done. -->

| Entry point | Evidence |
|---|---|
| 사람이 직접 하는 `content/program.json` 편집과 push | `content/README.md` (rules, format, unlock order); `src/validate.mjs` `validateProgram`; `tests/validate.test.mjs`; `tests/site.test.mjs` "content: the real program.json passes validation" |
| CLI `node tools/build.mjs` (이 change가 만듦) | `tools/build.mjs` `build()` calls `loadContent()` before `rm(out)`; `tests/validate.test.mjs` "throws ProgramError ... does not create outDir", "CLI prints one error per line and exits with code 1" |
| GitHub Actions `pages.yml` (`main` push, 수동 실행) | `.github/workflows/pages.yml`: `Test` and `Build` steps in `build`, `deploy` has `needs: build` (task 6.1 run). The run started by the first push (Actions run 49344437990) passed `build` (tests, build) and `deploy`; the task 6.3 run checks the deployed site |
| HTTP GET `/`, `/lineup/`, `/timetable/` (GitHub Pages) | `tests/site.test.mjs` "all pages: internal links are relative and resolve inside the site (RF4)", "all pages: no <script>" |
| 링크 미리보기 크롤러 (카카오톡 등, 외부) | `tests/site.test.mjs` "all pages: titles and Open Graph tags" (absolute `og:url` and `og:image`) |
| 검색 엔진 크롤러 (외부) | `tests/site.test.mjs` "all pages: robots noindex, nofollow" |
| `git push` (공개 저장소) | `.gitignore` (task 1.1 run with `git check-ignore`); the file list was shown to the user and confirmed before the first push; the staged list (77 files) was checked again for excluded files before `git commit` (task 6.3) |

## Decisions

<!-- One row per decision id: the tasks that implement it and the tests that prove it. -->

| Decision | Tasks | Tests |
|---|---|---|
| D1 | 4.3 | site.test "all pages: navigation marks only the current page", "all pages: internal links ..." |
| D2 | 1.2, 4.3 | validate.test (build/CLI, "output folder guard ..."), site.test (build into a temp dir) |
| D3 | 1.2, 2.2, 4.4 | unlock.test (all five suites), validate.test "rejects performer names in the timetable while the lineup is empty" |
| D4 | 2.1, 2.2 | validate.test |
| D5 | 4.3, 4.5, 5.1, 5.2 | layout-check.sh, site.test "main: layout-check hooks ...", "main: desktop columns ..." |
| D6 | 4.4, 4.5, 5.2 | site.test "lineup: ...", "timetable: ..."; unlock.test |
| D7 | 3.1, 4.3, 4.5, 5.2 | assets.test (viewBox, palette, pixel-for-pixel wordmark), site.test "main: <h1> and <title> ..." |
| D8 | 4.3, 4.4 | site.test "main: guide section 7 copy ...", "all pages: every visible string comes from design D8", "all pages: footer copy", "all pages: titles and Open Graph tags" |
| D9 | 1.1, 4.3, 6.2 | site.test "all pages: robots noindex, nofollow", "all pages: no Discord invite URL ..."; 1.1 and 6.2 runs |
| D10 | 3.2, 4.3 | assets.test "src/og-image.png is a 1200x630 PNG", site.test "all pages: titles and Open Graph tags", "assets: og-image.png in the build ..." |
| D11 | 4.3, 4.5 | site.test "main: terminal lines and progress bar appear one after another (D11)", "css: prefers-reduced-motion turns the animation off" |
| D12 | 4.3 | site.test "all pages: internal links are relative and resolve inside the site (RF4)" |
| D13 | 6.1, 6.3 | 6.1 run (workflow structure); Actions run 49344437990 (build and deploy); 6.3 run (live site) |
| D14 | 4.1, 4.2, 5.1 | site.test, unlock.test, validate.test, layout-check.sh |
| D15 | 6.3 | file list confirmed by the user before the commit; 6.3 run (live site) |

## Final Review

<!-- One row per finding. Handling: fixed (test), rebutted (evidence), deferred (proposal), or `Open: needs a design change`. -->

| Finding | Handling |
|---|---|
| 1. [High] Published timetable below 900px shows no label for a stage with no sessions: the stage row is only rendered while locked, and the table with its `<thead>` is hidden below 900px (`src/render.mjs` `renderTimetable`, `src/styles.css` `.tt-table-wrap`). Breaks "스테이지 확인" on phones. | fixed: `tests/unlock.test.mjs` "every stage label stays visible below 900px, where the table is hidden" (fixture `tests/fixtures/program-one-stage.json`; 4.4 fail run, then pass run). The published branch now renders `stageLabels(ctx, "stage-labels-narrow")` above the list, hidden from 900px where the table head shows the stages. Checked by screenshots at 390px (both labels) and 1280px (labels only in the table head). |

## Decisions Made For You

<!-- Each choice made without the user's answer, with its reason, or `None`. -->

- `siteUrl` is `https://junroot.github.io/ilpak-relive/`. `gh api user --jq .login` returned `Junroot`; GitHub Pages host names are lower case, so the URL uses `junroot`.
- tasks.md pointed at an earlier session's scratchpad for `visual.sha256` (tasks 1.1 and 6.2). Both paths now use this session's scratchpad; the checksum file was written there in 1.1 and checked in 6.2.
- Order on the lineup page: D6's frame list puts "본문 창" before "스테이지 표시", while D6's lineup bullet and D3's timetable rule put the stage labels above the body. Both pages show the stage labels above the body.
- The lineup subtitle is built from the stage count (`${stages.length} DISCORD STAGES`). With the two confirmed stages it is exactly D8's `2 DISCORD STAGES`, and it stays true if a stage is added.
- The wordmark takes 88% of its column on both layouts, matching the width of Stitch's widest line (RE:LIVE). At 100% it ran edge to edge, larger than the Stitch screens (found in 5.2).
- Desktop navigation sits right-aligned on the row below the header line, where Stitch `main_nav` had its tabs. D8 places it below the line but does not say which side.
- The main page footer shows both D8 footer lines, like the other pages. Stitch `mobile` showed only `NO GRADUATION FROM ILPAK.`.
- Desktop date size is `clamp(40px, 5.2vw, 64px)`: 64px from 1231px up (as in Stitch at 1280), smaller between 900px and 1230px so `2026.12.27` still fits the five-column side.
- Concurrency in `pages.yml` is set for the whole workflow (`group: pages`, `cancel-in-progress: false`), as in GitHub's Pages starter workflow, rather than only on the `deploy` job. One run at a time either way.
- `build()` refuses to replace `outDir` when it is the repository, one of its parents, or inside a source folder (`src`, `content`, `tools`, `tests`, `visual`, `design`, `openspec`, `.git`, `.github`). The design asks `build()` to delete `outDir`; this guards against a mistyped `--out`. The guard is `assertSafeOutDir(out, root)`, tested with made-up paths in `tests/validate.test.mjs` "output folder guard ...".
- Wording for validation problems D4 does not spell out, in the same `<file> <path>: <problem>` form: `is required`, `must be a string`, `must be an object`, `unknown key`, `must not be empty`, `must be at most 48 characters (got N)`, `must not contain Korean characters`, `is not a valid HH:MM time ...`, `must be later than start ...`, `must start with https://`, `must end with /`, `must be a non-empty array`, `must be a non-empty string`.
- On the published timetable page, the stage label row (the same row the locked page shows) appears above the session list below 900px and is hidden from 900px up, where the table head names the stages. This is the fix for final-review finding 1; D3 does not say how the narrow list shows a stage with no sessions.
- The first commit holds 77 files: the 76 shown to the user, plus `tests/fixtures/program-one-stage.json`, added for final-review finding 1 after the list was written.
- No `workflow_dispatch` run was started by hand: the first push already started the workflow, and it ran `deploy` after the Pages source was set.
- `tools/layout-check.sh` runs Chrome with `--hide-scrollbars` and takes extra flags from `CHROME_FLAGS` (used to block the font hosts and check the fallback fonts).

## Deferred

<!-- Refactoring proposals (with what they would touch) and follow-ups, or `None`. -->

- At 390px a lineup card name of 14 or more characters without spaces (for example `TESTER_CHARLIE`) wraps inside the word, because the Stitch card name size (18px) in a two-column grid leaves about 160px. Names the length of `RAMGAK` or `DR_HASHUM` fit. A fix would be a smaller name size or one column below about 420px in `src/styles.css`; it changes the Stitch card layout, so it is left for the user.
