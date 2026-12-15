# Verification

## Test Runs

<!-- Written by the osp helper's `test` command. Do not write these lines by hand. -->
- 1.1 fail: `node --test --test-name-pattern=favicon tests/site.test.mjs` → exit 1 at 2026-12-15T08:50:30Z
  > # fail 3
  > # cancelled 0
  > # skipped 31
  > # todo 0
  > # duration_ms 120.054541
- 1.2 pass: `node --test --test-name-pattern=favicon tests/site.test.mjs` → exit 0 at 2026-12-15T08:50:48Z
  > # fail 0
  > # cancelled 0
  > # skipped 31
  > # todo 0
  > # duration_ms 88.652208
- 2.1 pass: `node --test tests/` → exit 0 at 2026-12-15T08:50:54Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 345.141167
- 2.2 pass: `sh -c 'node tools/build.mjs && test -z "$(git diff --stat -- src/icons/mascot.svg)" && cmp src/icons/mascot.svg dist/assets/favicon.svg && echo mascot-unchanged-and-copied'` → exit 0 at 2026-12-15T08:51:11Z
  > built 3 pages
  > mascot-unchanged-and-copied
- full pass: `node --test tests/` → exit 0 at 2026-12-15T08:52:44Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 231.119958
- 1.1 pass: `node --test --test-name-pattern=favicon tests/site.test.mjs` → exit 0 at 2026-12-15T08:52:49Z
  > # fail 0
  > # cancelled 0
  > # skipped 31
  > # todo 0
  > # duration_ms 95.504
- full pass: `node --test tests/` → exit 0 at 2026-12-15T08:52:49Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 176.5225

## No RED

<!-- One line per task that adds no test: `- <task>: <why it has no failing run>`, or `None`. -->
- 1.2: 1.1이 더한 세 테스트를 통과시키는 구현 작업이라 새 테스트가 없다. 같은 명령의 실패 실행은 1.1에 기록했다.
- 2.1: 기존 테스트 전체를 다시 돌리는 확인 작업이라 새 테스트가 없다.
- 2.2: 빌드, 원본 파일 무변경, 브라우저 확인 작업이라 새 테스트가 없다.

## Reuse Check

<!-- For each piece of general-purpose code the tasks add: what you searched, what you found, and what you used. `None` if there is none. -->
None. 서식·파싱·검증 같은 범용 코드를 더하지 않는다. 파일 복사는 기존 `ASSETS` 복사 루프(`tools/build.mjs`의 `build()`)를, 링크 주소는 `head()`의 스타일시트 링크가 쓰는 `escapeHtml`과 `ctx.root` 방식을 그대로 썼다.

## Scenarios

<!-- One row per spec scenario: the test that checks it. -->

| Scenario | Test |
|---|---|
| 탭 아이콘 | `tests/site.test.mjs`의 "all pages: one SVG favicon link, relative to the page (add-favicon)"(세 페이지에 SVG 아이콘 링크가 정확히 하나)와 "assets: favicon.svg is src/icons/mascot.svg byte for byte (add-favicon)"(CRT 아이콘과 같은 파일). Chrome에서 세 페이지의 아이콘 링크가 같은 SVG로 풀리고 그림으로 디코딩되는 것을 확인(167×150). 탭 바 자체는 스크린샷에 잡히지 않아 Deferred에 적었다 |
| 하위 경로 배포에서 파비콘 | `tests/site.test.mjs`의 "all pages: every favicon link resolves to the same built assets/favicon.svg (add-favicon)". `dist/`를 로컬 서버의 `/ilpak-relive/` 아래에 두고 세 페이지의 링크를 요청해 모두 `/ilpak-relive/assets/favicon.svg`, 200 `image/svg+xml` 확인 |

## Callers Evidence

<!-- One row per caller checked: the test or check that shows its output is as intended. -->

| Caller | Evidence |
|---|---|
| `head()` (`page()`를 거쳐 `renderMain`·`renderLineup`·`renderTimetable`) | "all pages: one SVG favicon link…"가 링크 한 줄을 확인. "all pages: titles and Open Graph tags", "all pages: robots noindex, nofollow", "fonts: Galmuri7 from the pinned CDN…"가 기존 태그 유지를 확인. "all pages: internal links are relative and resolve inside the site (RF4)"가 새 링크도 사이트 안 파일로 풀리는 것을 확인 |
| `ASSETS` (`build()`) | "assets: favicon.svg is src/icons/mascot.svg byte for byte"가 새 복사본을, "assets: og-image.png in the build is a 1200x630 PNG"와 `assets/styles.css`를 읽는 css 테스트들이 기존 두 항목을 확인 |
| `SVGS.mascot` (`renderMain`의 CRT 바탕화면 인라인) | 2.2 실행에서 `git diff --stat -- src/icons/mascot.svg`가 비어 있고 `cmp`가 같음을 확인. 빌드한 `dist/index.html`에 mascot 경로가 그대로 한 번 들어 있음. "main: guide section 7 copy is present verbatim"이 `CHIIKAWA.BMP` 라벨을 확인. Chrome 스크린샷에서 CRT 바탕화면의 아이콘이 그대로 보임 |
| `build()` (CLI, `.github/workflows/pages.yml`) | 2.2 실행의 `node tools/build.mjs`가 "built 3 pages"를 내고 `dist/assets/favicon.svg`를 만듦. 워크플로 파일은 바뀌지 않음(`git status`) |
| `build()` (테스트 `tests/helpers.mjs`의 `buildInto`, `tests/validate.test.mjs`) | `node --test tests/` 97개 전부 통과, "build() and the CLI on bad input" 묶음 포함 |
| `tools/layout-check.sh` | 새 빌드로 `sh tools/layout-check.sh` 실행, 세 페이지·다섯 너비의 가로 스크롤, 배경 애니메이션, CRT 부팅 점검 모두 `ok`, 마지막 줄 `PASS` |

## Decisions Made For You

<!-- Each choice made without the user's answer, with its reason, or `None`. -->
None

## Deferred

<!-- Refactoring proposals (with what they would touch) and follow-ups, or `None`. -->
- 탭 바 눈 확인: Chrome 확장의 스크린샷은 페이지 영역만 찍어서 탭 바에 뜬 아이콘은 직접 보지 못했다. 브라우저가 세 페이지의 아이콘 링크를 받아 그림으로 디코딩하는 것까지는 확인했다. `dist/index.html`이나 로컬 서버로 페이지를 열어 탭을 한 번 보면 끝난다.
- 밝은 탭 바 대비: design.md의 결정대로 배경 없이 원본을 쓴다. 옅은 민트색 몸통(`#C7F6D1`)이 밝은 탭 바에서 잘 안 보이면 후속 변경에서 다룬다.
