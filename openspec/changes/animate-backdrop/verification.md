# Verification

## Test Runs

<!-- Written by the osp helper's `test` command. Do not write these lines by hand. -->
- 1.1 fail: `node --test tests/assets.test.mjs` → exit 1 at 2026-12-14T17:43:04Z
  > # fail 1
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 121.392458
- 1.1 pass: `node --test tests/assets.test.mjs` → exit 0 at 2026-12-14T17:43:35Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 73.617042
- 1.2 fail: `node --test '--test-name-pattern=^css: (prefers-reduced-motion|backdrop loops)' tests/site.test.mjs` → exit 1 at 2026-12-14T17:44:28Z
  > # fail 2
  > # cancelled 0
  > # skipped 24
  > # todo 0
  > # duration_ms 125.212583
- 1.2 pass: `node --test '--test-name-pattern=^css: (prefers-reduced-motion|backdrop loops)' tests/site.test.mjs` → exit 0 at 2026-12-14T17:44:47Z
  > # fail 0
  > # cancelled 0
  > # skipped 24
  > # todo 0
  > # duration_ms 119.226041
- 2.1 fail: `node --test '--test-name-pattern=^css: backdrop loops' tests/site.test.mjs` → exit 1 at 2026-12-14T17:45:32Z
  > # fail 1
  > # cancelled 0
  > # skipped 25
  > # todo 0
  > # duration_ms 103.463458
- 2.1 pass: `node --test '--test-name-pattern=^css: backdrop loops' tests/site.test.mjs` → exit 0 at 2026-12-14T17:45:49Z
  > # fail 0
  > # cancelled 0
  > # skipped 25
  > # todo 0
  > # duration_ms 97.970208
- 3.1 pass: `sh -c 'node tools/build.mjs && tools/layout-check.sh && CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh'` → exit 0 at 2026-12-14T17:47:16Z
  > ok    /dist/index.html              1280px floor seam: skipped (reduced motion), 13 rows not animated
  > ok    /dist/lineup/index.html       1280px backdrop: reduced motion on, 13 floor rows, animation off on 15/15
  > ok    /dist/timetable/index.html    1280px backdrop: reduced motion on, 13 floor rows, animation off on 15/15
  > fonts loaded: IBM Plex Mono, Space Mono
  > PASS
- 3.2 pass: `/private/tmp/claude-501/s/533573146520/scratchpad/visual-check.sh /Users/user/orca/projects/ilpak-relive` → exit 0 at 2026-12-14T17:50:19Z
  > zoom-dots-0.png
  > zoom-dots-1.png
  > zoom-floor-0.png
  > zoom-floor-1.png
  > zoom-floor-1999.png
- 1.2 pass: `node --test '--test-name-pattern=^css: (prefers-reduced-motion|backdrop loops)' tests/site.test.mjs` → exit 0 at 2026-12-14T17:56:08Z
  > # fail 0
  > # cancelled 0
  > # skipped 24
  > # todo 0
  > # duration_ms 113.150583
- 2.1 pass: `node --test '--test-name-pattern=^css: backdrop loops' tests/site.test.mjs` → exit 0 at 2026-12-14T17:56:09Z
  > # fail 0
  > # cancelled 0
  > # skipped 25
  > # todo 0
  > # duration_ms 127.989792
- 3.1 pass: `sh -c 'node tools/build.mjs && tools/layout-check.sh && CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh'` → exit 0 at 2026-12-14T17:56:14Z
  > ok    /dist/index.html              1280px floor seam: skipped (reduced motion), 13 rows not animated
  > ok    /dist/lineup/index.html       1280px backdrop: reduced motion on, 13 floor rows, animation off on 15/15, looping on 0/15
  > ok    /dist/timetable/index.html    1280px backdrop: reduced motion on, 13 floor rows, animation off on 15/15, looping on 0/15
  > fonts loaded: IBM Plex Mono, Space Mono
  > PASS
- 3.2 pass: `/private/tmp/claude-501/s/533573146520/scratchpad/visual-check.sh /Users/user/orca/projects/ilpak-relive` → exit 0 at 2026-12-14T17:57:23Z
  > screenshots in /private/tmp/claude-501/s/533573146520/scratchpad/visual/shots
  > rows 0s vs 1.999s (dots fixed): 1893 pixels over 8/255 in 2 pixel rows, max channel diff 14
  > main 0s vs 1s: 29539 pixels over 8/255 in 117 pixel rows, max channel diff 53
  > seam frames match: True, backdrop moves mid-cycle: True
- full pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-14T17:57:24Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 511.605459

## No RED

<!-- One line per task that adds no test: `- <task>: <why it has no failing run>`, or `None`. -->

- 3.1: 1.2와 2.1에서 이미 만든 동작을 브라우저에서 재는 검사만 더하는 작업이라, 검사 뒤에 쓸 제품 코드가 없다. 대신 커밋된 HEAD를 `git archive`로 scratchpad(`/private/tmp/claude-501/s/533573146520/scratchpad/head-site`)에 풀고 새 하니스와 `layout-check.sh`만 복사해 돌렸다. 결과는 `FAIL /dist/index.html 1280px backdrop: reduced motion off, 0 floor rows, animation off on 2/2`, `FAIL ... floor seam: 0 rows, 0 animated`, 마지막 줄 `FAIL`이었다. 새 검사가 배경이 멈춘 사이트를 잡아낸다.
- 3.2: 눈으로 보는 확인이라 실패시킬 테스트가 없다. scratchpad의 `visual-check.sh`가 멈춘 프레임 스크린숏과 픽셀 비교를 다시 만들고 판정한다(관찰 결과는 아래 `Decisions` 아래 "3.2 관찰"에 적었다).

## Reuse Check

<!-- For each piece of general-purpose code the tasks add: what you searched, what you found, and what you used. `None` if there is none. -->

- CSS 규칙 파싱(`tests/site.test.mjs`의 `cssRules()`, `splitMedia()`, `declaredProperties()`): `tests/*.mjs`, `tools/*.mjs`, `src/*.mjs`에서 `matchAll`, `\{`, `@keyframes`, `lastIndexOf`, `cubic-bezier`를 찾았다. 나온 것은 기존 움직임 줄이기 블록 정규식(`tests/site.test.mjs`의 `css: prefers-reduced-motion …` 테스트)과 색 규칙 정규식(`tests/helpers.mjs`의 `colorRuleViolations`)뿐이고, 규칙 단위로 선택자와 본문을 나누는 코드는 없었다. 그래서 D8이 정한 정규식으로 새로 썼다. 기존 움직임 줄이기 블록 정규식은 그대로 쓴다.
- 브라우저 측정(`tests/layout/harness.html`의 `motion()`, `seam()`): `tests`, `tools`에서 `getAnimations`, `getComputedStyle`, `matchMedia`를 찾았다. `measure()`의 글꼴 크기 측정(`getComputedStyle`)만 있었다. iframe 로딩은 기존 `load()`와 `measure()`가 연 프레임을, 결과 출력은 기존 JSON(`results`, `pass`)과 `layout-check.sh`의 출력·판정 방식을 그대로 쓴다.
- 파일 읽기와 색 검사: 기존 `site.read()` 빌드 픽스처, `allowedColors`·`disallowedHex`·`colorRuleViolations`(기존 팔레트 테스트가 새 SVG와 CSS를 그대로 검사)를 쓴다.

## Scenarios

<!-- One row per spec scenario: the test that checks it. -->

| Scenario | Test |
|---|---|
| 세 페이지에서 배경이 움직임 | `tools/layout-check.sh`(`tests/layout/harness.html:36` `motion()`): 세 페이지 1280px에서 가로선 13개와 도트 두 겹, 15개 모두 계산된 애니메이션이 `infinite`이고 길이가 0보다 큼(`looping on 15/15`). `tests/site.test.mjs:318` `css: backdrop loops without a seam`(격자 2s·`infinite`, 도트 `linear`·`infinite`·초당 2px·1.33px). `visual-check.sh`: 메인 0s와 1s 프레임 픽셀 차 29539개 |
| 이음매 없는 반복 | `tests/site.test.mjs:318`(k ≥ 1에서 `y_k + d_k = y_{k−1}`, 도트 이동 거리가 타일의 배수). `tests/layout/harness.html:58` `seam()`: 1999ms와 0ms 최대 차 0.108px. `visual-check.sh`: 0s와 1.999s 프레임 최대 채널 차 14/255 |
| 본문은 그대로 | `tests/site.test.mjs:291`(`infinite`는 `.floor-row`, `.dots::before, .dots::after`에만). `tools/layout-check.sh` 세 페이지 360·390·1280px 가로 스크롤 없음. 3.2 스크린숏 |
| prefers-reduced-motion | `tests/site.test.mjs:291`(블록 선택자에 `.boot`, `animation: none`) |
| 움직임 줄이기에서 배경 정지 | `tests/site.test.mjs:291`(선택자에 `.floor-row`, `.dots::before`, `.dots::after`, 블록이 `.floor-row-12` 뒤). `CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh`: 세 페이지에서 15/15 `none` |

## Impact Map Evidence

<!-- One row per Impact Map entry point: the test or code location that shows its action is done. -->

| Entry point | Evidence |
|---|---|
| HTTP GET `/` (GitHub Pages, `dist/index.html`) | `tests/site.test.mjs:318`이 빌드된 `index.html`의 선 13개와 `assets/styles.css`의 키프레임을 읽음. `layout-check.sh` 메인 1280px backdrop·seam `ok`. `src/render.mjs` 변경 없음 |
| HTTP GET `/lineup/` (`dist/lineup/index.html`) | `layout-check.sh` lineup 1280px backdrop `ok`(두 모드). 3.2 `lineup-*.png` |
| HTTP GET `/timetable/` (`dist/timetable/index.html`) | `layout-check.sh` timetable 1280px backdrop `ok`(두 모드). 3.2 `timetable-*.png` |
| `node tools/build.mjs` (CI의 Build 단계, 로컬 빌드) | `tools/build.mjs` 변경 없음. 빌드 성공(`built 3 pages`), `tests/site.test.mjs`가 임시 폴더로 빌드 |
| `node --test tests/*.test.mjs` (CI의 Test 단계) | `tests/site.test.mjs:291` 검사 교체, `tests/site.test.mjs:318` 새 테스트, `tests/assets.test.mjs:59` 새 테스트. 아래 전체 실행 |
| `tools/layout-check.sh` (로컬 전용, `tests/layout/harness.html`을 연다) | `tests/layout/harness.html:36` `motion()`, `:58` `seam()`, `:128` `backdropOk`. `tools/layout-check.sh`가 backdrop·floor seam 줄을 출력. 3.1 실행 기록 |
| `tools/render-og.sh` (로컬 전용) | 변경 없음: `tools/og-card.html`, `src/og-image.png`는 git diff에 없음 |

## Decisions

<!-- One row per decision id: the tasks that implement it and the tests that prove it. -->

| Decision | Tasks | Tests |
|---|---|---|
| D1 | 1.2, 2.1, 3.1, 3.2 | `tests/site.test.mjs:318`(격자 2s 주기, 도트 초당 2px·1.33px), `tests/layout/harness.html:36` `motion()`(looping), 3.2 관찰 |
| D2 | 1.1 | `tests/assets.test.mjs:59`, `tests/site.test.mjs:318`(y 13개와 공비) |
| D3 | 1.2, 3.1 | `tests/site.test.mjs:318`(선마다 키프레임, 곡선, 2s, infinite), `tests/layout/harness.html:58` `seam()` |
| D4 | 1.1, 3.2 | `tests/assets.test.mjs:59`(마스크 그룹 안팎), 기존 팔레트 테스트(`tests/assets.test.mjs` `uses only palette colors`, `tests/site.test.mjs:281`), 3.2 `zoom-floor-*.png` |
| D5 | 2.1 | `tests/site.test.mjs:318` 도트 부분(타일, 이동 거리, `bottom`, `animation-name`, `linear`, `infinite`, 길이) |
| D6 | 1.2, 3.1 | `tests/site.test.mjs:291`, `layout-check.sh` 움직임 줄이기 실행 |
| D7 | 1.2 | `tests/site.test.mjs:291`(`infinite` 선택자, 반복 키프레임은 `transform`만) |
| D8 | 1.1, 1.2, 2.1, 3.1 | 위 테스트 전부 |

3.2 관찰(1280×900, 스크린숏은 `/private/tmp/claude-501/s/533573146520/scratchpad/visual/shots/`):

- 가로선: `zoom-floor-0.png`(2배 확대)에서 선이 2px 굵기 그대로 선명하고 번짐이 없다. 지평선 가까운 선은 흐리고 아래로 갈수록 밝아진다(D4 페이드).
- 이음매: 도트를 0초에 고정하고 가로선만 0s와 1.999s로 찍은 `rows-0.png`, `rows-1999.png`는 픽셀 1893개가 다르지만 모두 두 픽셀 행(y 748, 844)에 몰려 있고 최대 채널 차가 14/255다. 아래쪽 선의 0.1px 수준 안티에일리어싱 차이다. 맨 위에 새로 생기는 선은 페이드로 보이지 않는다.
- 움직임: `main-1.png`(1s)는 가로선 배치가 0s와 다르다(픽셀 29539개, 117행). 주기 중간에 선이 움직인다.
- 도트: `zoom-dots-0.png`(4배)에서 64px 간격의 밝은 앞 겹(`#38754D`, 첫 도트 x 44 y 50)과 96px 간격의 어두운 뒤 겹(`#103924`, 첫 도트 x 92 y 100)이 둘 다 보이고, 위치가 바꾸기 전 `background-position`과 같다.
- 본문: 메인, 라인업, 타임테이블 세 페이지에서 텍스트, 창, CRT, 내비게이션, 푸터가 그대로다.

## Final Review

<!-- One row per finding. Handling: fixed (test), rebutted (evidence), deferred (proposal), or `Open: needs a design change`. -->

| Finding | Handling |
|---|---|
| 1. [High] 도트 쪽 테스트가 반복(`infinite`), 길이, 곡선을 보지 않아, 공통 규칙에서 `animation-iteration-count: infinite;`를 지우고 `.dots::after`를 `0s`로 바꾸거나 두 겹의 길이를 맞바꿔도 Node 테스트와 `layout-check.sh`가 통과한다(시나리오 "세 페이지에서 배경이 움직임", D1 도트 속도) | fixed: `tests/site.test.mjs:318` `css: backdrop loops without a seam`에 공통 규칙의 `linear`·`infinite`, 각 겹이 이를 덮어쓰지 않음, 이동 거리/길이 = 초당 2px·1.33px 단언 추가. `tests/layout/harness.html:36` `motion()`이 계산된 `animationIterationCount`가 `infinite`이고 `animationDuration`이 0보다 큰지("looping")도 본다. 지적된 변조를 scratchpad 복사본(`/private/tmp/claude-501/s/533573146520/scratchpad/mutation/`)에 적용해 확인: 멈춤 변조는 Node `not ok … dots never stop`(86 pass / 1 fail)과 layout-check `FAIL … looping on 13/15`, 맞바꿈 변조는 `not ok … .dots::after drifts 2.00px/s (D1), got 0.888…`. 실제 코드에서는 1.2, 2.1, 3.1 재실행 통과(`looping on 15/15`). 지금 CSS 값은 원래 맞았으므로 동작 수정은 없다 |

## Decisions Made For You

<!-- Each choice made without the user's answer, with its reason, or `None`. -->

- CSS 주석을 먼저 지운다: D8의 규칙 추출 정규식 `/([^{}]+)\{([^{}]*)\}/g`는 규칙 앞의 주석까지 선택자로 잡는다(예: `/* --- backdrop (D5) */ .dots`). 그래서 `cssRules()`가 `/* … */`를 지운 뒤 규칙을 뽑는다. D8 안의 구현 세부다.
- 900px 기준을 가르는 방법: D8은 `.dots::after`의 900px 미만·이상 `background-size`를 보라고만 정했다. `splitMedia()`가 `@media (min-width: 900px)` 블록을 괄호 수를 세어 떼어 내고, 블록 안과 밖의 규칙을 따로 본다. 이 파일에 그 미디어 쿼리가 하나뿐이라 충분하다.
- 테스트에 더한 검사: 1.2의 이음매 테스트에 `.floor-row`의 `2s`, 곡선, `infinite`를 확인하는 단언을, 2.1의 도트 부분에 각 가상 요소의 `animation-name`과 `bottom: -<이동 거리>px`를 확인하는 단언을 더했다. D3과 D5가 정한 값이고, 이음매가 없으려면 이 값들도 맞아야 해서다.
- 3.1 움직임 줄이기 모드의 이음매 항목: 애니메이션이 없어 위치를 잴 수 없으므로 `skipped`로 두되, 선 13개가 있고 애니메이션이 하나도 없어야 `ok`다. 처음엔 선이 0개여도 `ok`가 나와(HEAD 실행에서 발견) 조건을 더했다.
- 3.2 판정 기준: 0s와 1.999s 비교에서는 도트를 0초에 고정해 도트 이동(1.999초 동안 약 4px)이 차이에 섞이지 않게 했다. "같은 배치"는 최대 채널 차 16/255 이하, "움직임"은 0s와 1s에서 8/255 넘게 다른 픽셀이 1000개 넘음으로 정했다.

## Deferred

<!-- Refactoring proposals (with what they would touch) and follow-ups, or `None`. -->

- iPhone 카카오톡 인앱 브라우저(WKWebView) 확인: 로컬 확인은 Chrome뿐이다. 배포 뒤 iPhone에서 세 페이지를 열어 가로선과 도트가 움직이는지, 움직임 줄이기에서 멈추는지 한 번 봐야 한다(design Risks 첫 항목).
