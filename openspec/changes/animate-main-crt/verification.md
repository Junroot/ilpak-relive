# Verification

## Test Runs

<!-- Written by the osp helper's `test` command. Do not write these lines by hand. -->
- 1.1 fail: `sh -c '! grep -n "Static by default" design/stitch/DESIGN.md && grep -n "Motion lives in two places" design/stitch/DESIGN.md'` → exit 1 at 2026-12-15T08:14:04Z
  > 207:Static by default. At most, the terminal lines appear one after another when the page loads. No glitch, flicker or shake. All motion stops under reduced-motion settings.
- 1.1 pass: `sh -c '! grep -n "Static by default" design/stitch/DESIGN.md && grep -n "Motion lives in two places" design/stitch/DESIGN.md'` → exit 0 at 2026-12-15T08:14:12Z
  > 207:Motion lives in two places. The backdrop loops calmly: the floor rows glide toward the viewer and the dots drift up. The main CRT boots once when the page opens: the screen powers on from a thin line, the terminal lines type out with a caret, the progress segments fill to seven and `70%` appears. After that a block cursor blinks after `70%`, the activity LED flickers like a disk light and a faint bright band rolls down inside the screen. Nothing blinks more than three times per second, and heavy glitch effects stay out. All motion stops under reduced-motion settings, which show the finished screen at once.
- 2.1 fail: `node --test '--test-name-pattern=main: CRT boot timeline|main: progress bar has 7' tests/site.test.mjs` → exit 1 at 2026-12-15T08:14:34Z
  > # fail 2
  > # cancelled 0
  > # skipped 26
  > # todo 0
  > # duration_ms 173.47025
- 2.1 pass: `node --test '--test-name-pattern=main: CRT boot timeline|main: progress bar has 7' tests/site.test.mjs` → exit 0 at 2026-12-15T08:14:57Z
  > # fail 0
  > # cancelled 0
  > # skipped 26
  > # todo 0
  > # duration_ms 284.125083
- 3.1 fail: `node --test '--test-name-pattern=css: CRT typing' tests/site.test.mjs` → exit 1 at 2026-12-15T08:16:04Z
  > # fail 1
  > # cancelled 0
  > # skipped 28
  > # todo 0
  > # duration_ms 194.974458
- 3.2 fail: `node --test '--test-name-pattern=css: CRT typing|main: CRT boot timeline' tests/site.test.mjs` → exit 1 at 2026-12-15T08:16:05Z
  > # fail 2
  > # cancelled 0
  > # skipped 27
  > # todo 0
  > # duration_ms 106.923667
- 3.1 pass: `node --test '--test-name-pattern=css: CRT typing' tests/site.test.mjs` → exit 0 at 2026-12-15T08:16:34Z
  > # fail 0
  > # cancelled 0
  > # skipped 28
  > # todo 0
  > # duration_ms 140.569625
- 3.2 pass: `node --test '--test-name-pattern=css: CRT typing|main: CRT boot timeline' tests/site.test.mjs` → exit 0 at 2026-12-15T08:16:34Z
  > # fail 0
  > # cancelled 0
  > # skipped 27
  > # todo 0
  > # duration_ms 160.445667
- 4.1 fail: `node --test '--test-name-pattern=css: only idle CRT|css: blinking stays|css: CRT typing|css: prefers-reduced-motion' tests/site.test.mjs` → exit 1 at 2026-12-15T08:17:32Z
  > # fail 3
  > # cancelled 0
  > # skipped 27
  > # todo 0
  > # duration_ms 106.986292
- 4.1 pass: `node --test '--test-name-pattern=css: only idle CRT|css: blinking stays|css: CRT typing|css: prefers-reduced-motion' tests/site.test.mjs` → exit 0 at 2026-12-15T08:17:51Z
  > # fail 0
  > # cancelled 0
  > # skipped 27
  > # todo 0
  > # duration_ms 92.677042
- 5.1 fail: `node --test '--test-name-pattern=css: prefers-reduced-motion' tests/site.test.mjs` → exit 1 at 2026-12-15T08:18:04Z
  > # fail 1
  > # cancelled 0
  > # skipped 30
  > # todo 0
  > # duration_ms 121.744667
- 5.1 pass: `node --test '--test-name-pattern=css: prefers-reduced-motion' tests/site.test.mjs` → exit 0 at 2026-12-15T08:18:11Z
  > # fail 0
  > # cancelled 0
  > # skipped 30
  > # todo 0
  > # duration_ms 82.075333
- 6.1 fail: `sh -c 'cd /private/tmp/claude-501/s/039323189181/scratchpad/head && PORT=8771 tools/layout-check.sh'` → exit 1 at 2026-12-15T08:20:09Z
  > FAIL  /dist/index.html               900px terminal: 0 typed lines, text lines each []
  > FAIL  /dist/index.html              1024px terminal: 0 typed lines, text lines each []
  > FAIL  /dist/index.html              1280px terminal: 0 typed lines, text lines each []
  > fonts loaded: IBM Plex Mono, Galmuri7
  > FAIL
- 6.1 pass: `sh -c 'tools/layout-check.sh && CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh && CHROME_FLAGS="--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND,MAP fonts.gstatic.com ~NOTFOUND,MAP cdn.jsdelivr.net ~NOTFOUND" tools/layout-check.sh'` → exit 0 at 2026-12-15T08:20:26Z
  > ok    /dist/index.html               900px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > ok    /dist/index.html              1024px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > ok    /dist/index.html              1280px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > fonts loaded: none (fallback fonts)
  > PASS
- 6.1 pass: `sh -c 'tools/layout-check.sh && CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh && CHROME_FLAGS="--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND,MAP fonts.gstatic.com ~NOTFOUND,MAP cdn.jsdelivr.net ~NOTFOUND" tools/layout-check.sh'` → exit 0 at 2026-12-15T08:21:15Z
  > ok    /dist/index.html               900px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > ok    /dist/index.html              1024px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > ok    /dist/index.html              1280px terminal: 7 typed lines, text lines each [1, 1, 1, 1, 1, 1, 1]
  > fonts loaded: none (fallback fonts)
  > PASS
- 6.2 pass: `python3 -I -c '
import glob, struct, sys
shots = sorted(glob.glob(sys.argv[1] + "/crt-*.png"))
want = {"crt-%s-%dms.png" % (s, t) for s in ("1280x900", "390x844") for t in (0, 50, 200, 1500, 4500, 7000)}
got = {p.rsplit("/", 1)[1]: struct.unpack(">II", open(p, "rb").read(24)[16:24]) for p in shots}
assert want <= set(got), sorted(want - set(got))
for name, size in sorted(got.items()):
    assert "%dx%d" % size in name, (name, size)
    print(name, size)
' /private/tmp/claude-501/s/039323189181/scratchpad/visual/shots` → exit 0 at 2026-12-15T08:24:37Z
  > crt-390x844-1500ms.png (390, 844)
  > crt-390x844-200ms.png (390, 844)
  > crt-390x844-4500ms.png (390, 844)
  > crt-390x844-50ms.png (390, 844)
  > crt-390x844-7000ms.png (390, 844)
- 6.2 pass: `python3 -I /private/tmp/claude-501/s/039323189181/scratchpad/check_shots.py /private/tmp/claude-501/s/039323189181/scratchpad/visual/shots` → exit 0 at 2026-12-15T08:26:03Z
  > crt-390x844-1500ms.png (390, 844)
  > crt-390x844-200ms.png (390, 844)
  > crt-390x844-4500ms.png (390, 844)
  > crt-390x844-50ms.png (390, 844)
  > crt-390x844-7000ms.png (390, 844)
- full pass: `node --test tests/assets.test.mjs tests/site.test.mjs tests/unlock.test.mjs tests/validate.test.mjs` → exit 0 at 2026-12-15T08:31:35Z
  > # fail 0
  > # cancelled 0
  > # skipped 0
  > # todo 0
  > # duration_ms 233.208916

## No RED

<!-- One line per task that adds no test: `- <task>: <why it has no failing run>`, or `None`. -->

- 6.1: 실패 실행은 있지만 명령이 다르다. 새 하니스가 애니메이션 없는 CRT를 잡는지는 변경 전 코드(HEAD `3b1c9b5`)의 빌드에서만 볼 수 있어, scratchpad에 꺼낸 HEAD 디렉터리에서 돌렸다(`## Test Runs`의 6.1 fail: CRT·부팅 배치·줄 넘침 검사 FAIL). 통과 실행은 같은 하니스를 이 저장소의 빌드에 세 방식으로 돌린 것이다.
- 6.2: 눈 확인 작업이라 실패하는 테스트가 없다. 통과 실행은 스크린숏 12장이 이름의 크기대로 있는지 확인하는 명령이고, 관찰 결과는 아래 `## Visual Check`에 적었다.

## Reuse Check

<!-- For each piece of general-purpose code the tasks add: what you searched, what you found, and what you used. `None` if there is none. -->

- 인라인 `style` 속성 문자열 만들기(`bootStyle()`): `grep -rn 'style="' src tools/*.mjs`로 찾았다. `src/render.mjs`와 `tools/build.mjs`에 HTML `style` 속성을 만드는 코드가 없어 새로 만든다. 값은 숫자뿐이라 `escapeHtml()`을 거칠 필요가 없다.
- 글자 수 세기(`bootTimeline()`의 `steps`): `grep -rn '\.length\|\[\.\.\.' src tools/*.mjs`로 찾았다. `src/validate.mjs`의 `checkText()`가 `trimmed.length`(UTF-16 단위)를 쓰지만 문자열 검증용이고, 설계 D2는 코드 포인트 수(`[...text].length`)를 정했다. 한 줄 식이라 공용 함수로 빼지 않는다.
- ms 시각 계산: `src/validate.mjs`의 `toMinutes()`는 `HH:MM`을 분으로 바꾸는 함수라 쓸 데가 없다. 정수 덧셈뿐이라 새 도우미를 두지 않는다.
- 테스트의 CSS 읽기: `tests/site.test.mjs`의 `cssRules()`, `splitMedia()`와 `tests/helpers.mjs`의 `decodeEntities()`를 그대로 쓴다. 설계의 Reuse Map에 있던 `declaredProperties()`는 이 change가 지운 `transform` 한정 검사에서만 쓰여 함께 지웠고, 새 검사는 값까지 읽는 `declarationsOf()`를 쓴다. `@keyframes` 본문을 꺼내는 일은 `splitMedia()`의 괄호 세기와 같아서, 그 부분을 `atRuleBlock()`으로 빼고 `splitMedia()`와 새 키프레임 읽기가 함께 쓴다.
- 하니스: `tests/layout/harness.html`의 `load()`, `measure()`, `dateLines`의 `range.getClientRects()` 계산 방식을 그대로 쓴다.

## Browser Checks

작업 6.1의 세 실행(`node tools/build.mjs` 뒤). 출력 전문은 `/private/tmp/claude-501/s/039323189181/scratchpad/layout-default.txt`, `/private/tmp/claude-501/s/039323189181/scratchpad/layout-reduced.txt`, `/private/tmp/claude-501/s/039323189181/scratchpad/layout-nofonts.txt`에 있다.

| 실행 | 결과 | CRT 1280px | 부팅 배치 360·1280px | 줄 넘침 | 라인업·타임테이블 |
|---|---|---|---|---|---|
| `tools/layout-check.sh` | `PASS`, ok 27줄, FAIL 0줄, 글꼴 IBM Plex Mono·Galmuri7 | 애니메이션 꺼짐 0/8, 반복 3/3, 부팅 끝 4926ms | 최대 이동 0.00px(0/1500/4500/6000ms), 0ms에 글자 가림 7/7, 6000ms에 글자 7/7·칸 7/7·진행률과 70% 2/2·캐럿 숨김 7/7·덮개 숨김 | 다섯 너비 모두 7줄이 각각 1줄 | 가로 스크롤 없음 10/10, 배경 ok |
| `CHROME_FLAGS=--force-prefers-reduced-motion` | `PASS`, ok 27줄, FAIL 0줄 | 애니메이션 꺼짐 8/8, 유한 애니메이션 없음 | 최대 이동 0.00px, 6000ms 완성 화면 검사 모두 통과(멈출 애니메이션 0개) | 다섯 너비 모두 1줄 | 가로 스크롤 없음 10/10, 배경 정지 15/15, 격자 이음매 검사 건너뜀 |
| 글꼴 차단 `CHROME_FLAGS='--host-resolver-rules=…'` | `PASS`, ok 27줄, FAIL 0줄, 대체 글꼴 | 꺼짐 0/8, 반복 3/3, 부팅 끝 4926ms | 최대 이동 0.00px, 완성 화면 검사 모두 통과 | 다섯 너비 모두 1줄 | 가로 스크롤 없음 10/10, 배경 ok |

검사가 애니메이션 없는 CRT를 잡아내는지: 새 하니스와 출력 스크립트를 HEAD(`3b1c9b5`)의 빌드에 돌렸다(`## Test Runs`의 6.1 fail). CRT 검사는 "animation off on 4/8, looping 0/3, boot ends at 1850ms", 부팅 배치는 "text shown 0/0", 줄 넘침은 "0 typed lines"로 FAIL이었다.

## Visual Check

작업 6.2. 확인용 페이지 `/private/tmp/claude-501/s/039323189181/scratchpad/visual/check.html`이 메인 페이지를 iframe으로 열고 `getAnimations()`를 모두 멈춘 뒤 `currentTime`을 맞춘다. 스크린숏은 `/private/tmp/claude-501/s/039323189181/scratchpad/visual/shots/crt-<너비>x<높이>-<시각>ms.png`(1280x900과 390x844, 0·50·200·1500·4500·7000ms, 12장)이다.

| 시각 | 1280×900과 390×844에서 본 것 |
|---|---|
| 0ms | 화면 세로 가운데에 밝은 가로 한 줄. 두 LED가 모두 밝다(작동 LED가 0ms에 켜짐) |
| 50ms | 밝은 띠가 위아래로 화면 높이의 절반쯤까지 펼쳐짐 |
| 200ms | 덮개가 화면 전체를 덮고 흐려지는 중. 테두리와 화면 밖은 덮지 않음 |
| 1500ms | 두 줄이 다 나오고 세 번째 줄 `> MOUNTIN`을 타이핑 중, 캐럿이 마지막 글자 바로 뒤 |
| 4500ms | 일곱 줄이 모두 보이고 칸 3개가 참, 나머지 7개는 빈 칸 모양, `70%` 없음 |
| 7000ms | 완성 화면: 일곱 줄, 칸 7개, `70%`와 블록 커서. 390px에서도 커서가 화면 안에 들어감 |

스캔라인 띠는 1500ms에 화면 위쪽, 4500ms에 진행률 줄 근처, 7000ms에 첫 줄 근처에서 희미하게 밝은 영역으로 보이고, 지나는 자리의 글자도 읽힌다. 어느 프레임에서도 띠와 덮개가 CRT 테두리나 화면 밖에 그려지지 않았다.

처음 찍은 390×844 스크린숏은 헤드리스 Chrome이 좁은 창을 더 넓게 배치해 오른쪽이 잘렸다. 확인용 페이지가 iframe 크기를 쿼리(`?w=390&h=844`)로 직접 정하게 고쳐 다시 찍었고, 위 관찰은 다시 찍은 것 기준이다.

## Scenarios

<!-- One row per spec scenario: the test that checks it. -->

| Scenario | Test |
|---|---|
| 세 페이지에서 배경이 움직임 | `tests/site.test.mjs` `css: backdrop loops without a seam`, `css: only idle CRT motion and the backdrop loop (animate-main-crt D6)`(`.floor-row`·`.dots` 반복 허용); `tools/layout-check.sh` 세 페이지 1280px `backdrop` 줄 |
| 이음매 없는 반복 | `tests/site.test.mjs` `css: backdrop loops without a seam`; `tools/layout-check.sh` `floor seam` 줄 |
| 본문은 그대로 | `tools/layout-check.sh` 세 페이지 다섯 너비 `scroll` 줄과 `boot layout` 줄(애니메이션을 0–6000ms로 옮겨도 `.computer`·`.windows`·`.files`·`.date-block`·`.crt-screen` 이동 0.00px) |
| prefers-reduced-motion | `tests/site.test.mjs` `css: prefers-reduced-motion turns the animation off`; `CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh`의 `CRT`·`boot layout` 줄 |
| 움직임 줄이기에서 배경 정지 | `tests/site.test.mjs` `css: prefers-reduced-motion turns the animation off`(`.floor-row`, `.dots::before`, `.dots::after`); 움직임 줄이기 실행의 `backdrop` 줄(꺼짐 15/15) |
| 움직임 줄이기에서 CRT 정지 | `tests/site.test.mjs` `css: prefers-reduced-motion turns the animation off`(CRT 선택자 8개), `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`(캐럿·덮개·띠 기본 `opacity: 0`); 움직임 줄이기 실행의 `CRT`(꺼짐 8/8)·`boot layout`(완성 화면) 줄 |
| 부팅 순서 | `tests/site.test.mjs` `main: CRT boot timeline (animate-main-crt D2)`, `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`; `## Visual Check` 0–7000ms |
| 6초 안에 부팅 완료 | `tests/site.test.mjs` `main: CRT boot timeline (animate-main-crt D2)`(`70% delay + boot-in ≤ 6000`); `tools/layout-check.sh` `CRT` 줄(부팅 끝 4926ms)과 `boot layout` 줄(6000ms 완성 화면) |
| 부팅은 한 번만 | `tests/site.test.mjs` `css: only idle CRT motion and the backdrop loop (animate-main-crt D6)`(부팅 규칙에 `infinite` 없음); `tools/layout-check.sh` `CRT` 줄(유한 애니메이션의 끝 4926ms) |
| 부팅 중 레이아웃 고정 | `tools/layout-check.sh` 360·1280px `boot layout` 줄(최대 이동 0.00px)과 `scroll` 줄 |
| 부팅 뒤 계속 움직임 | `tests/site.test.mjs` `css: only idle CRT motion and the backdrop loop (animate-main-crt D6)`; `tools/layout-check.sh` `CRT` 줄(반복 3/3) |
| 띠는 화면 안에만 | `tests/site.test.mjs` `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`(`.crt-screen`의 `overflow: hidden`, 띠의 `top`·`translateY`); `## Visual Check` |
| 커서와 LED의 깜빡임 횟수 | `tests/site.test.mjs` `css: blinking stays at three times a second or less (animate-main-crt D7)` |

## Impact Map Evidence

<!-- One row per Impact Map entry point: the test or code location that shows its action is done. -->

| Entry point | Evidence |
|---|---|
| HTTP GET `/` (GitHub Pages, `dist/index.html`) | `src/render.mjs`의 `bootTimeline()`·`bootStyle()`·`terminal()`·`computer()`, `src/styles.css`의 "main CRT boot and idle motion" 구역; `tests/site.test.mjs`의 `main: CRT boot timeline (animate-main-crt D2)`, `main: progress bar has 7 of 10 segments filled`, `css:` CRT 테스트 넷; `tools/layout-check.sh` 세 실행 |
| HTTP GET `/lineup/` (`dist/lineup/index.html`) | `tools/layout-check.sh` 세 실행의 라인업 `scroll`(10/10 ok)·`backdrop` 줄; `tests/site.test.mjs` `lineup:` 테스트 통과 |
| HTTP GET `/timetable/` (`dist/timetable/index.html`) | `tools/layout-check.sh` 세 실행의 타임테이블 `scroll`·`backdrop` 줄; `tests/site.test.mjs` `timetable:` 테스트 통과 |
| `node tools/build.mjs` (CI의 Build 단계, 로컬 빌드) | 코드 변경 없음; 각 작업 뒤 `node tools/build.mjs`가 `built 3 pages`로 끝남 |
| `node --test tests/*.test.mjs` (CI의 Test 단계) | `tests/site.test.mjs`를 D10대로 바꿈; `## Test Runs`의 full 실행 |
| `tests/unlock.test.mjs` (라인업·시간표 공개 빌드) | 바꾸지 않음; full 실행에서 그대로 통과 |
| `tools/layout-check.sh` (로컬 전용, `tests/layout/harness.html`을 연다) | `tests/layout/harness.html`의 `crt()`, `bootLayout()`, `terminalLines()`와 `tools/layout-check.sh`의 출력·판정; `## Browser Checks` |
| `tools/render-og.sh` (로컬 전용) | 바꾸지 않음; `git status`에 `tools/og-card.html`, `src/og-image.png` 변경 없음 |
| `design/stitch/DESIGN.md` (디자인 규칙 문서, 사람이 읽음) | `design/stitch/DESIGN.md:207`을 D1의 문단으로 바꿈; `## Test Runs`의 1.1 fail·pass |

## Decisions

<!-- One row per decision id: the tasks that implement it and the tests that prove it. -->

| Decision | Tasks | Tests |
|---|---|---|
| D1 | 1.1, 4.1 | 1.1의 문구 검사 명령; `css: prefers-reduced-motion turns the animation off`(배경 한정 검사 삭제), `css: only idle CRT motion and the backdrop loop (animate-main-crt D6)` |
| D2 | 2.1 | `main: CRT boot timeline (animate-main-crt D2)`, `main: progress bar has 7 of 10 segments filled` |
| D3 | 3.1, 6.1, 6.2 | `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`; 하니스 `bootLayout()`, `terminalLines()`; `## Visual Check` |
| D4 | 3.2, 6.2 | `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`, `main: CRT boot timeline (animate-main-crt D2)`(첫 줄이 켜짐 뒤); `## Visual Check` 0·50·200ms |
| D5 | 2.1, 3.2, 6.2 | `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`, `main: CRT boot timeline (animate-main-crt D2)`; `## Visual Check` 4500ms |
| D6 | 4.1, 6.2 | `css: only idle CRT motion and the backdrop loop (animate-main-crt D6)`, `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`; 하니스 `crt()` |
| D7 | 4.1 | `css: blinking stays at three times a second or less (animate-main-crt D7)` |
| D8 | 5.1, 6.1 | `css: prefers-reduced-motion turns the animation off`; 하니스 `crt()`, `bootLayout()`의 움직임 줄이기 실행 |
| D9 | 3.1 | `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`(키프레임에 `var()` 없음, 900px 이상에 애니메이션 규칙 없음) |
| D10 | 2.1, 3.1, 3.2, 4.1, 5.1, 6.1 | 위 Node 테스트 전부; `tools/layout-check.sh` 세 실행 |

## Final Review

<!-- One row per finding. Handling: fixed (test), rebutted (evidence), deferred (proposal), or `Open: needs a design change`. -->

| Finding | Handling |
|---|---|
| 지적 없음(`.openspec-powers/reviews/animate-main-crt/final.md`: `Verdict: pass`) | 처리할 것 없음 |

## Decisions Made For You

<!-- Each choice made without the user's answer, with its reason, or `None`. -->

- tasks.md 3.2에 `.boot`의 세부 속성 검사를 더했다. design D10은 새 CSS 테스트가 `.boot`의 D5 세부 속성 값도 본다고 정했는데, 작업 목록에는 `.boot`가 빠져 있었다(2.1이 `.boot` 규칙을 바꾸지만 2.1의 테스트는 HTML만 읽는다).
- tasks.md 6.2의 눈 확인 시각을 0, 50, 200, 1500, 4500, 7000ms로 바꾸고 200ms의 기대를 "화면 전체를 덮고 흐려지는 덮개"로 고쳤다. design D4의 키프레임(`40%`에서 `scaleY(1)`, 길이 450ms)이면 줄은 180ms에 이미 화면 높이까지 펼쳐져, design D10과 원래 작업이 말한 "200ms에 가운데 밝은 가로 띠"는 나올 수 없다. 동작을 정한 D4를 따르고, 가는 줄은 0ms와 50ms 프레임에서 확인했다.
- 하니스 `bootLayout()`은 design D10이 말한 0ms와 6000ms에 더해 1500ms와 4500ms에도 상자를 잰다. 타이핑 중간과 칸 채우기 중간의 배치도 함께 확인하려는 것으로, 검사를 넓힐 뿐 설계와 어긋나지 않는다. 또 0ms에 `.term-text` 7개가 모두 가려져 있는지(시각을 실제로 옮겼는지)와 6000ms에 `.boot` 두 요소의 `opacity`가 1인지도 본다.
- 하니스는 메인 페이지 360·1280px iframe의 애니메이션 목록을 iframe이 열리자마자, 글꼴을 기다리기 전에 받아 멈춘다. 끝난 애니메이션은 `getAnimations()`에서 빠지므로, 글꼴을 기다리는 동안 부팅이 끝나 검사가 빈 목록으로 그냥 통과하는 일을 막으려는 것이다.

## Deferred

<!-- Refactoring proposals (with what they would touch) and follow-ups, or `None`. -->

- 배포 뒤 iPhone 카카오톡 인앱 브라우저에서 부팅 연출, 커서·LED·띠, 움직임 줄이기에서의 정지를 한 번 확인한다(design Risks 첫 항목, tasks.md Workflow follow-up). 로컬에는 iOS Safari가 없어 Chrome으로만 확인했다.
