# Verification

## Test Runs

<!-- Written by the osp helper's `test` command. Do not write these lines by hand. -->
- 1.1 pass: `sh -c 'cmp /Users/user/Downloads/2026_b_logo.svg visual/2026_b_logo.svg && test "$(wc -c < visual/2026_b_logo.svg)" -eq 18143 && echo same-18143'` → exit 0 at 2026-12-15T07:23:07Z
  > same-18143
- 1.2 fail: `node --test tests/assets.test.mjs` → exit 1 at 2026-12-15T07:23:26Z
  > # fail 4
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 90.659667
- 1.2 pass: `node --test tests/assets.test.mjs` → exit 0 at 2026-12-15T07:23:30Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 75.14925
- 1.3 pass: `sh -c 'node --test tests/*.test.mjs && node tools/build.mjs'` → exit 0 at 2026-12-15T07:23:38Z
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 181.279292
  > built 3 pages
- 2.1 fail: `node --test '--test-name-pattern=^fonts:' tests/site.test.mjs` → exit 1 at 2026-12-15T07:23:53Z
  > # fail 1
  > # cancelled 0
  > # skipped 26
  > # todo 0
  > # duration_ms 116.620875
- 2.2 fail: `node --test '--test-name-pattern=^css: title rules' tests/site.test.mjs` → exit 1 at 2026-12-15T07:24:15Z
  > # fail 1
  > # cancelled 0
  > # skipped 27
  > # todo 0
  > # duration_ms 128.953417
- 2.1 pass: `node --test '--test-name-pattern=^fonts:' tests/site.test.mjs` → exit 0 at 2026-12-15T07:24:31Z
  > # fail 0
  > # cancelled 0
  > # skipped 27
  > # todo 0
  > # duration_ms 85.454292
- 2.2 pass: `node --test '--test-name-pattern=^css: title rules' tests/site.test.mjs` → exit 0 at 2026-12-15T07:24:31Z
  > # fail 0
  > # cancelled 0
  > # skipped 27
  > # todo 0
  > # duration_ms 99.857125
- 3.1 fail: `node --test tests/assets.test.mjs` → exit 1 at 2026-12-15T07:24:44Z
  > # fail 1
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 84.767292
- 3.1 pass: `node --test tests/assets.test.mjs` → exit 0 at 2026-12-15T07:24:56Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 77.939125
- 3.2 pass: `sh -c 'grep -n -E "Space Mono|2026_b_logo|Galmuri7" visual/ILPAK_Visual_Guide.md && ! grep -q "Space Mono" visual/ILPAK_Visual_Guide.md'` → exit 0 at 2026-12-15T07:25:06Z
  > 21:- 로고: `visual/2026_b_logo.svg`. 윗줄 `ILPAK Year-End Party 2026`(고정폭 윤곽 글자)과 아랫줄 픽셀 블록 `Re:LIVE`. 웹에서는 `Re:LIVE`를 Phosphor Green `#70FF9D`, 윗줄을 Terminal White `#D5FFE0`으로 쓴다. SVG 로고는 도형으로 구성되어 폰트 설치 없이 유지된다.
  > 23:- 날짜/행동 유도/제목: 갈무리7(Galmuri7) 픽셀 글꼴, Regular. 픽셀이 번지지 않게 8px 배수 크기로 쓴다.
- 4.1 pass: `sh -c 'sh tools/layout-check.sh && CHROME_FLAGS="--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND,MAP fonts.gstatic.com ~NOTFOUND,MAP cdn.jsdelivr.net ~NOTFOUND" sh tools/layout-check.sh'` → exit 0 at 2026-12-15T07:25:46Z
  > ok    /dist/index.html              1280px floor seam: max gap 0.108px at 1999ms (limit 0.5px), row 1 travels 182.8px
  > ok    /dist/lineup/index.html       1280px backdrop: reduced motion off, 13 floor rows, animation off on 0/15, looping on 15/15
  > ok    /dist/timetable/index.html    1280px backdrop: reduced motion off, 13 floor rows, animation off on 0/15, looping on 15/15
  > fonts loaded: none (fallback fonts)
  > PASS
- 4.2 pass: `sh /private/tmp/claude-501/s/466221208831/scratchpad/scripts/shoot.sh /Users/user/orca/projects/ilpak-relive /private/tmp/claude-501/s/466221208831/scratchpad/verify` → exit 0 at 2026-12-15T07:26:35Z
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/index-360.png
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/lineup-1280.png
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/lineup-360.png
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/timetable-1280.png
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/timetable-360.png
- 4.2 pass: `sh /private/tmp/claude-501/s/466221208831/scratchpad/scripts/shoot.sh /Users/user/orca/projects/ilpak-relive /private/tmp/claude-501/s/466221208831/scratchpad/verify` → exit 0 at 2026-12-15T07:27:29Z
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/index-360.png
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/lineup-1280.png
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/lineup-360.png
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/timetable-1280.png
  > /private/tmp/claude-501/s/466221208831/scratchpad/verify/timetable-360.png
- full pass: `sh -c 'node --test tests/*.test.mjs'` → exit 0 at 2026-12-15T07:33:16Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 195.929708
- full pass: `sh -c 'node --test tests/*.test.mjs'` → exit 0 at 2026-12-15T07:33:24Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 150.531791

## No RED

<!-- One line per task that adds no test: `- <task>: <why it has no failing run>`, or `None`. -->

- 1.1: 파일 복사 작업이라 테스트를 더하지 않는다. `cmp`와 크기 확인으로 통과만 기록했다.
- 1.3: design D3가 기존 테스트(`main: <h1> and <title> carry the event name`)로 증명하도록 정했다. 너비 값 하나만 바꾸고, 전체 테스트와 빌드 통과를 기록했다.
- 3.2: 비주얼 가이드 문서 두 줄을 고치는 작업이라 테스트가 없다. `grep`으로 새 두 줄이 있고 Space Mono가 없음을 확인했다.
- 4.1: `node --test`에 들지 않는 로컬 Chrome 검사(`tools/layout-check.sh`)의 측정 항목을 넓히는 작업이다. 새 조건(날짜 한 줄)이 재는 CSS는 2.2에서 이미 바뀌어서, 2.2를 되돌리지 않고는 실패 상태를 만들 수 없다. 평소 실행과 글꼴 서버 차단 실행이 모두 `PASS`인 것을 기록했다.
- 4.2: 스크린숏을 찍어 눈으로 보는 작업이라 실패 실행이 없다.

## Reuse Check

<!-- For each piece of general-purpose code the tasks add: what you searched, what you found, and what you used. `None` if there is none. -->

- SVG 속성 읽기(로고 비교 테스트): `tests/assets.test.mjs`와 `tests/helpers.mjs`에서 `matchAll(/([\w-]+)="([^"]*)"/g)` 같은 속성 정규식을 찾았다. 옛 테스트 "wordmark pixels are the template's pixels"가 `<rect>` 속성을 같은 방식으로 읽었고, 그 방식을 `attributes()` 한 함수로 옮겨 새 로고 세 테스트가 함께 쓴다. 외부 XML 파서는 Global Constraints(npm 패키지 금지)로 쓰지 않는다.
- 색 검사: 새 로고 색 검사를 따로 쓰지 않고 기존 `SVGS` 반복문의 `disallowedHex`, `colorRuleViolations`(`tests/helpers.mjs`)를 그대로 적용했다.
- CSS 규칙 읽기(제목 규칙 테스트): `tests/site.test.mjs`의 `cssRules()`, `splitMedia()`를 그대로 썼다. 선언 값을 읽는 기존 함수는 없어서(`declaredProperties()`는 이름만 돌려준다) 테스트 안에서 `prop: value;` 정규식 한 줄로 읽었다.
- 빌드 결과 파일 훑기(Space Mono 검사): 기존 `filesUnder()`와 `buildInto()`가 만든 `site.outDir`를 썼다.
- 로컬 검사: `tests/layout/harness.html`의 `HOOKS.date`, `fontsLoaded`와 `tools/layout-check.sh`의 `CHROME_FLAGS` 호스트 차단을 그대로 썼다.

## Scenarios

<!-- One row per spec scenario: the test that checks it. -->

| Scenario | Test |
|---|---|
| 날짜·시간·장소 확인 | `tests/site.test.mjs` "main: guide section 7 copy is present verbatim", "main: time, venue and invite lines" |
| 행사명의 텍스트 제공 | `tests/site.test.mjs` "main: <h1> and <title> carry the event name" |
| JavaScript 없이도 정보 표시 | `tests/site.test.mjs` "all pages: no <script>" |
| 새 행사 로고 표시 | `tests/assets.test.mjs` "wordmark shapes are the source logo's shapes, in order", "wordmark colors are the source colors mapped to the palette", `src/wordmark.svg has viewBox "0 0 2082 472"`; `tests/site.test.mjs` "main: <h1> and <title> carry the event name"(`<h1>` 안의 `<svg>`); task 4.2 스크린숏 |
| 메인 제목 글자 | `tests/site.test.mjs` "css: title rules use Galmuri7 at whole-pixel sizes (replace-logo-and-title-font D5)", "fonts: Galmuri7 from the pinned CDN, no Space Mono (replace-logo-and-title-font D4)"; `tools/layout-check.sh`(360px 계산 크기 32/16/16, `fonts loaded: IBM Plex Mono, Galmuri7`) |
| 하위 페이지 제목 글자 | `tests/site.test.mjs` "css: title rules use Galmuri7 at whole-pixel sizes (replace-logo-and-title-font D5)"(900px `@media` 안 `.page-subtitle` 포함); task 4.2 스크린숏 `lineup-360.png`, `timetable-1280.png` |
| 본문 글자는 그대로 | `tests/site.test.mjs` "css: title rules use Galmuri7 at whole-pixel sizes (replace-logo-and-title-font D5)"(제목 규칙만 `var(--font-display)`); task 4.2 스크린숏 `index-360.png` |
| 글꼴을 불러오지 못할 때 | `tools/layout-check.sh`를 `CHROME_FLAGS='--host-resolver-rules=…cdn.jsdelivr.net ~NOTFOUND'`로 실행해 다섯 너비 세 페이지 모두 가로 스크롤 없음(`PASS`), task 4.1 기록 |
| 미리보기 이미지의 로고와 글꼴 | `tests/assets.test.mjs` "og-card carries the same logo and font (replace-logo-and-title-font D6)", "src/og-image.png is a 1200x630 PNG (design D10)"; 다시 찍은 `src/og-image.png`를 열어 확인 |

## Impact Map Evidence

<!-- One row per Impact Map entry point: the test or code location that shows its action is done. -->

| Entry point | Evidence |
|---|---|
| 메인 페이지 `/` (`tools/build.mjs` → `renderMain`) | `src/wordmark.svg`(정리본), `src/styles.css:513`(`.wordmark` 100%), `src/render.mjs`의 `GALMURI_CSS_URL`과 `head()`; 테스트 "fonts: Galmuri7 from the pinned CDN, no Space Mono", "css: title rules use Galmuri7 at whole-pixel sizes", 로고 세 테스트 |
| 라인업 페이지 `/lineup/` (`renderLineup`) | 같은 두 site 테스트(세 페이지 `<link>` 검사, `.page-title`·`.page-subtitle`·`.lock-mark`·`.card-name` 규칙 검사); layout-check 다섯 너비 `ok` |
| 타임테이블 페이지 `/timetable/` (`renderTimetable`) | 같은 두 site 테스트; layout-check 다섯 너비 `ok`; 스크린숏 `timetable-1280.png` |
| 링크 미리보기 (`og:image` → `assets/og-image.png`, 원본 `tools/og-card.html`, `tools/render-og.sh`) | 테스트 "og-card carries the same logo and font"; `sh tools/render-og.sh`로 다시 찍은 1200×630 PNG에서 새 로고와 갈무리7 날짜·시간·장소를 확인 |
| CI 테스트 (`.github/workflows/pages.yml`의 `node --test tests/*.test.mjs`) | 템플릿 워드마크 비교 테스트 두 개를 지우고 원본 로고 비교 세 테스트, og-card 테스트, 글꼴 두 테스트를 더했다. 전체 실행 통과(아래 full 기록) |
| 로컬 레이아웃 검사 (`tools/layout-check.sh` → `tests/layout/harness.html`) | `WIDTHS` `[360, 390, 900, 1024, 1280]`, `dateLines`, `datesOk` 조건; 평소 실행에서 메인 날짜가 다섯 너비 모두 `date: 1 line(s)`, 두 실행 모두 `PASS` |
| 비주얼 가이드 독자 (`visual/ILPAK_Visual_Guide.md`) | 21행 로고 줄, 23행 날짜/행동 유도/제목 줄 (task 3.2 기록) |
| 색 허용 목록 (`tests/helpers.mjs`의 `allowedColors`가 읽는 `visual/ILPAK_template.svg`) | 바꾸지 않음. `git diff --stat`에 없다 |
| Stitch 디자인 규칙 (`design/stitch/DESIGN.md`) | 바꾸지 않음. `git diff --stat`에 없다 |

## Decisions

<!-- One row per decision id: the tasks that implement it and the tests that prove it. -->

| Decision | Tasks | Tests |
|---|---|---|
| D1 | 1.1, 1.2 | "wordmark shapes are the source logo's shapes, in order", "wordmark root is decorative and inline-safe", `src/wordmark.svg has viewBox "0 0 2082 472"` |
| D2 | 1.2 | "wordmark colors are the source colors mapped to the palette", `src/wordmark.svg uses only palette colors` |
| D3 | 1.3, 4.2 | "main: <h1> and <title> carry the event name"; 스크린숏 `index-360.png`, `index-1280.png` |
| D4 | 2.1 | "fonts: Galmuri7 from the pinned CDN, no Space Mono (replace-logo-and-title-font D4)" |
| D5 | 2.2, 4.1, 4.2 | "css: title rules use Galmuri7 at whole-pixel sizes (replace-logo-and-title-font D5)"; `tools/layout-check.sh` 두 실행 |
| D6 | 3.1 | "og-card carries the same logo and font (replace-logo-and-title-font D6)", "src/og-image.png is a 1200x630 PNG (design D10)" |
| D7 | 3.2 | task 3.2 `grep` 기록 |
| D8 | 1.2, 2.1, 2.2, 3.1, 4.1 | 위 테스트 전부와 `tools/layout-check.sh` |

## Final Review

<!-- One row per finding. Handling: fixed (test), rebutted (evidence), deferred (proposal), or `Open: needs a design change`. -->

| Finding | Handling |
|---|---|
| 지적 없음 (최종 리뷰 판정 `Verdict: pass`, `.openspec-powers/reviews/replace-logo-and-title-font/final.md`) | 처리할 항목 없음 |

## Decisions Made For You

<!-- Each choice made without the user's answer, with its reason, or `None`. -->

- Task 2.1과 2.2를 묶어 진행했다. 2.1의 테스트는 `dist/` 전체에 Space Mono가 없어야 통과하는데, 남은 Space Mono는 `src/styles.css`의 `--font-display`에 있고 이 값은 2.2가 바꾼다. 그래서 2.1 실패 기록, 2.2 실패 기록, 두 작업 구현, 두 통과 기록 순서로 했다.
- Task 2.1 테스트는 `GALMURI_CSS_URL`을 이름으로 import하지 않고 `import * as render`로 읽었다. 이름 import는 구현 전에 모듈 연결 오류로 파일 전체가 멈춰, 실패 이유가 assertion이 아니게 되기 때문이다. 테스트는 URL 값도 design D4의 문자열과 같은지 본다.
- Task 4.2 스크린숏은 360px을 같은 출처의 360px iframe 안에서 찍었다. headless Chrome 창은 약 500px보다 좁아지지 않고, 다른 출처(file://) iframe은 글꼴을 받기 전에 찍혀서다. 스크린숏 경로: `/private/tmp/claude-501/s/466221208831/scratchpad/verify/{index,lineup,timetable}-{360,1280}.png`.
- `tools/layout-check.sh` 머리 주석의 너비 목록(`360/390/1280px`)도 새 너비에 맞게 고치고, 날짜 한 줄 조건을 한 줄로 적었다. design D8이 적은 주석 변경(글꼴 차단 예시) 외의 주석 수정이다.

## Deferred

<!-- Refactoring proposals (with what they would touch) and follow-ups, or `None`. -->

- 900px과 1024px 화면에서 공지 배너 `MORE INFO COMING SOON`이 두 줄로 나뉜다. 바뀌기 전 사이트(Space Mono 22px)도 같은 너비에서 두 줄이라 이번 변경이 만든 문제는 아니다. 한 줄로 만들려면 배너 크기나 자간 결정(D5)을 바꿔야 하므로 따로 제안한다. 바꿀 곳: `src/styles.css` 900px `@media` 안 `.banner`.
