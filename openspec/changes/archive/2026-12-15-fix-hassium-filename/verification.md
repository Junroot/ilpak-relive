# Verification

## Test Runs

<!-- Written by the osp helper's `test` command. Do not write these lines by hand. -->
- 1.1 fail: `node --test '--test-name-pattern=main: guide section 7 copy is present verbatim' tests/site.test.mjs` → exit 1 at 2026-12-15T10:52:28Z
  > # fail 1
  > # cancelled 0
  > # skipped 33
  > # todo 0
  > # duration_ms 104.068584
- 1.2 fail: `node --test '--test-name-pattern=main: 2026_ARCHIVE window' tests/site.test.mjs` → exit 1 at 2026-12-15T10:52:39Z
  > # fail 1
  > # cancelled 0
  > # skipped 34
  > # todo 0
  > # duration_ms 117.356584
- 1.3 fail: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 1 at 2026-12-15T10:52:40Z
  > # fail 4
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 368.56475
- 2.1 fail: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 1 at 2026-12-15T10:52:51Z
  > # fail 4
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 289.908792
- 2.1 pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-15T10:52:51Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 199.132792
- 1.1 pass: `node --test '--test-name-pattern=main: guide section 7 copy is present verbatim' tests/site.test.mjs` → exit 0 at 2026-12-15T10:52:52Z
  > # fail 0
  > # cancelled 0
  > # skipped 34
  > # todo 0
  > # duration_ms 85.567666
- 1.2 pass: `node --test '--test-name-pattern=main: 2026_ARCHIVE window' tests/site.test.mjs` → exit 0 at 2026-12-15T10:52:52Z
  > # fail 0
  > # cancelled 0
  > # skipped 34
  > # todo 0
  > # duration_ms 85.309458
- 1.3 pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-15T10:52:52Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 266.907625
- 2.2 fail: `sh -c '! grep -q HASHUM visual/ILPAK_Visual_Guide.md && grep -q "\`DR_HASSIUM.PHD\`" visual/ILPAK_Visual_Guide.md'` → exit 1 at 2026-12-15T10:53:00Z
- 2.3 fail: `sh -c '! grep -q HASHUM visual/ILPAK_template.svg && grep -q ">DR_HASSIUM.PHD</text>" visual/ILPAK_template.svg'` → exit 1 at 2026-12-15T10:53:00Z
- 2.2 pass: `sh -c '! grep -q HASHUM visual/ILPAK_Visual_Guide.md && grep -q "\`DR_HASSIUM.PHD\`" visual/ILPAK_Visual_Guide.md'` → exit 0 at 2026-12-15T10:53:00Z
- 2.3 pass: `sh -c '! grep -q HASHUM visual/ILPAK_template.svg && grep -q ">DR_HASSIUM.PHD</text>" visual/ILPAK_template.svg'` → exit 0 at 2026-12-15T10:53:01Z
- 3.1 pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-15T10:53:08Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 192.316209
- 3.2 pass: `sh -c '! git grep -n DR_HASHUM -- src tests visual tools content'` → exit 0 at 2026-12-15T10:53:18Z
- 3.3 pass: `sh -c 'node tools/build.mjs && sh tools/layout-check.sh'` → exit 0 at 2026-12-15T10:53:52Z
  > ok    /dist/index.html               900px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > ok    /dist/index.html              1024px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > ok    /dist/index.html              1280px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > fonts loaded: IBM Plex Mono, Galmuri7
  > PASS
- full pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-15T10:54:17Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 222.086958

## No RED

<!-- One line per task that adds no test: `- <task>: <why it has no failing run>`, or `None`. -->

- 3.1: 새 테스트를 더하지 않고 기존 전체 테스트를 수정 뒤에 다시 돌리는 확인이다. 수정 전 실패는 1.3과 2.1의 fail 실행(4개 실패)에 남아 있다.
- 3.2: 2.1~2.3이 오타를 모두 고친 뒤에 남은 것이 없는지 찾는 확인이다. 수정 전에는 `src/render.mjs`, `tests/helpers.mjs`, `visual/` 두 파일에서 `DR_HASHUM`이 나왔다.
- 3.3: 기존 레이아웃 검사를 다시 돌리는 확인이다. 새 파일명은 같은 창의 다른 두 파일명과 같은 14글자라 레이아웃이 바뀌지 않아야 하므로, 실패하는 실행이 있을 수 없다.

## Reuse Check

<!-- For each piece of general-purpose code the tasks add: what you searched, what you found, and what you used. `None` if there is none. -->
None: 이 수정은 문자열 하나를 바꾸고 기존 테스트 도우미(`pageText`)로 테스트 하나를 더할 뿐, 범용 코드를 새로 쓰지 않는다.

## Scenarios

<!-- One row per spec scenario: the test that checks it. -->

None: 이 change에는 spec delta가 없다(`skip_specs: true`). 기존 `event-info-page` spec의 "카피 철자 일치" 시나리오는 가이드 7절 목록을 기준으로 하며, 새 철자로 고친 `GUIDE_COPY`로 `tests/site.test.mjs`의 "main: guide section 7 copy is present verbatim" 테스트가 계속 확인한다(1.1 pass, 3.1 pass).

## Callers Evidence

<!-- One row per caller checked: the test or check that shows its output is as intended. -->

| Caller | Evidence |
|---|---|
| `archiveWindow()` (메인 페이지), direct | `tests/site.test.mjs` "main: 2026_ARCHIVE window lists its three files": 창 텍스트가 `2026_ARCHIVE × RAMGAK_ERR.LOG DR_HASSIUM.PHD ROOT_NOMAT.EXE 3 FILES // RESTRICTED`이고 페이지에 `HASHUM`이 없다 (1.2 pass) |
| `renderMain()` (메인 페이지), through `archiveWindow()` | 같은 테스트와 "main:"으로 시작하는 나머지 메인 페이지 테스트 전부 통과 (3.1 pass). 레이아웃 검사에서 메인 페이지가 360~1280px 모두 가로 스크롤 없음, 부팅 레이아웃 이동 0px (3.3 pass) |
| `build()` (`node tools/build.mjs`, 배포 워크플로), through `renderMain()` | 3.3에서 `node tools/build.mjs`가 3페이지를 만들고 검사 통과. 전체 테스트가 `buildInto(build, ...)`로 빌드한 결과를 검사해 통과 (3.1 pass) |
| `renderLineup()`·`renderTimetable()` (라인업·시간표 페이지), unchanged | "lineup:"·"timetable:" 테스트와 `tests/unlock.test.mjs`의 공개 상태 테스트 전부 통과 (3.1 pass). 레이아웃 검사에서 두 페이지 모두 모든 너비 통과 (3.3 pass) |
| 링크 미리보기 이미지 (`tools/og-card.html` → `src/og-image.png`), unchanged | 이 change가 두 파일을 고치지 않음(`git diff --stat`에 없음). "assets: og-image.png in the build is a 1200x630 PNG" 통과 (3.1 pass) |
| `GUIDE_COPY` (테스트 기준 목록), direct | 새 철자로 고친 뒤 "guide section 7 copy is present verbatim", "every visible string comes from design D8", unlock "the rest of the guide copy on the main page is unchanged" 통과. 부팅 줄 테스트(`GUIDE_COPY.slice(7, 14)`)도 통과 (3.1 pass) |
| `allowedColors()` (`visual/ILPAK_template.svg`의 색 허용 목록), unchanged | SVG는 `<text>` 내용만 바뀌었고(`git diff --word-diff`로 확인) `xmllint --noout` 통과. 색 규칙 테스트(`tests/assets.test.mjs`) 통과 (3.1 pass) |

## Decisions Made For You

<!-- Each choice made without the user's answer, with its reason, or `None`. -->

- Task 3.2의 검색어를 `HASHUM`에서 `DR_HASHUM`으로 좁혔다. 1.2에서 더한 테스트가 "메인 페이지에 `HASHUM`이 없다"를 확인하려고 그 문자열을 코드에 담고 있어, 원래 검색어로는 그 테스트 줄이 걸린다. 파일명 전체로 찾아도 고칠 대상(오타 난 파일명)은 빠짐없이 잡힌다. `tasks.md`의 3.2 문장도 같이 고쳤다.
- `design/stitch/`(Stitch 입력 키트와 내보낸 화면)와 보관된 change 기록은 고치지 않았다. 설계 단계에서 design.md의 Fix 절에 적은 결정을 그대로 따랐다.

## Deferred

<!-- Refactoring proposals (with what they would touch) and follow-ups, or `None`. -->
- `design/stitch/prompt.md`와 내보낸 `code.html` 두 개, `reference.png`에는 아직 `DR_HASHUM.PHD`가 남아 있다. Stitch를 다시 돌릴 일이 생기면 그때 함께 고친다(`reference.png`는 고친 `visual/ILPAK_template.svg`로 다시 렌더링).
