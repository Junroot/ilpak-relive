# Verification

## Test Runs

<!-- Written by the osp helper's `test` command. Do not write these lines by hand. -->
- 1.3 fail: `node --test '--test-name-pattern=carry the event name|titles and Open Graph tags|every visible string comes from design D8' tests/site.test.mjs` → exit 1 at 2026-12-15T11:03:57Z
  > # fail 3
  > # cancelled 0
  > # skipped 32
  > # todo 0
  > # duration_ms 435.966125
- 1.1 pass: `node tools/build.mjs --out /private/tmp/claude-501/s/356730018728/scratchpad/before` → exit 0 at 2026-12-15T11:04:07Z
  > built 3 pages
- 1.2 fail: `node --test '--test-name-pattern=carry the event name|titles and Open Graph tags|every visible string comes from design D8' tests/site.test.mjs` → exit 1 at 2026-12-15T11:04:08Z
  > # fail 3
  > # cancelled 0
  > # skipped 32
  > # todo 0
  > # duration_ms 160.263
- 1.2 pass: `node --test '--test-name-pattern=carry the event name|titles and Open Graph tags|every visible string comes from design D8' tests/site.test.mjs` → exit 0 at 2026-12-15T11:04:15Z
  > # fail 0
  > # cancelled 0
  > # skipped 32
  > # todo 0
  > # duration_ms 330.508375
- 1.3 pass: `node --test '--test-name-pattern=carry the event name|titles and Open Graph tags|every visible string comes from design D8' tests/site.test.mjs` → exit 0 at 2026-12-15T11:04:16Z
  > # fail 0
  > # cancelled 0
  > # skipped 32
  > # todo 0
  > # duration_ms 194.256667
- 2.1 pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-15T11:04:17Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 548.071667
- 3.1 pass: `node --test tests/validate.test.mjs` → exit 0 at 2026-12-15T11:04:17Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 219.2805
- 3.2 pass: `node tools/build.mjs --out /private/tmp/claude-501/s/356730018728/scratchpad/after` → exit 0 at 2026-12-15T11:04:18Z
  > built 3 pages
- 3.3 pass: `git grep -n RE:LIVE -- src tests tools content` → exit 0 at 2026-12-15T11:04:23Z
  > src/styles.css:1:/* ILPAK RE:LIVE 2026 event site (design D5, D6, D7, D11).
  > tools/og-card.html:5:<title>ILPAK RE:LIVE 2026</title>
- full pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-15T11:04:46Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 430.597625

## No RED

- 1.1: 기준 결과물을 만드는 빌드일 뿐 테스트를 더하지 않는다. 고치기 전 상태에서 `--expect pass`로 한 번 기록했다.
- 2.1: 1.2에서 바꾼 테스트를 통과시키는 구현 task다. 실패 실행은 1.2·1.3에 기록돼 있다.
- 3.1: 기존 `tests/validate.test.mjs`를 그대로 돌려 바뀌지 않은 동작을 확인하는 task라 실패 실행이 없다.
- 3.2: 빌드 전후 결과물 비교 확인이라 테스트를 더하지 않는다. `diff -r` 결과는 아래 Callers Evidence에 적었다.
- 3.3: 남은 `RE:LIVE` 표기를 찾는 `git grep` 확인이라 테스트를 더하지 않는다.

## Reuse Check

None. 이 change는 문자열 상수 하나만 바꾸고 범용 코드를 더하지 않는다.

## Scenarios

| Scenario | Test |
|---|---|
| 날짜·시간·장소 확인 | `tests/site.test.mjs` "main: time, venue and invite lines", "main: layout-check hooks wrap the date, time and venue" |
| 행사명의 텍스트 제공 | `tests/site.test.mjs` "main: <h1> and <title> carry the event name" (기대값 `EVENT_NAME = "ILPAK Re:LIVE 2026"`) |
| JavaScript 없이도 정보 표시 | `tests/site.test.mjs` "all pages: no <script>" |
| 새 행사 로고 표시 | `tests/site.test.mjs` "main: <h1> and <title> carry the event name" (`<h1>` 안의 `<svg>`), `tests/assets.test.mjs` "wordmark shapes are the source logo's shapes, in order" |

## Callers Evidence

| Caller | Evidence |
|---|---|
| `renderMain()` (메인 `index.html`) | "main: <h1> and <title> carry the event name", "all pages: titles and Open Graph tags" 통과. 3.2의 `diff -r`에서 `index.html`은 6행 `<title>`, 9행 `og:title`, 34행 `<h1>` 숨김 텍스트만 다르다. |
| `renderLineup()` (`lineup/index.html`) | "all pages: titles and Open Graph tags" 통과. 3.2의 `diff -r`에서 6행 `<title>`, 9행 `og:title`만 다르다. |
| `renderTimetable()` (`timetable/index.html`) | "all pages: titles and Open Graph tags" 통과. 3.2의 `diff -r`에서 6행 `<title>`, 9행 `og:title`만 다르다. |
| `page()`·`head()` (세 페이지 공통) | 3.2의 `diff -r`에서 제목 문자열 말고는 `<head>`의 태그 구성과 순서가 같다. "all pages: robots noindex, nofollow", "all pages: one SVG favicon link, relative to the page (add-favicon)" 통과. |
| `build()` (CLI `node tools/build.mjs`, 배포 워크플로) | 3.2의 빌드가 `built 3 pages`로 끝났고, `diff -r`에서 `assets/` 아래 파일은 차이가 없다. |
| `build()` (테스트 `buildInto`, `tests/validate.test.mjs`) | 3.1의 `node --test tests/validate.test.mjs` 29개 통과(잘못된 입력에서 실패하는 묶음 포함). |
| `EVENT_NAME`·`TITLES` (`tests/helpers.mjs`) | 1.2·1.3에서 세 테스트가 고치기 전 실패, 고친 뒤 통과. 2.1의 전체 실행 98개 통과. |
| `tools/layout-check.sh`·`tests/layout/harness.html` | 행사명이나 `<title>`을 읽지 않는다(`grep -n "title\|RE:LIVE\|EVENT_NAME"`에서 레이아웃 도구 자체의 제목과 주석만 나옴). 숨김 텍스트는 배치에 영향이 없어 돌리지 않았다. |

## Decisions Made For You

None. 설계 단계에서 정한 사항(`<h1>` 숨김 텍스트와 `og:title`도 함께 바꾸기, 비주얼 가이드 7절과 `tools/og-card.html`은 그대로 두기)은 design.md의 Fix 절에 있고, 구현 중 새로 정한 것은 없다.

## Deferred

- main spec(`openspec/specs/event-info-page/spec.md`) Purpose 문단의 `ILPAK RE:LIVE 2026`은 OpenSpec delta로 바뀌지 않는다. 표기를 맞추려면 아카이브할 때 손으로 고친다.
