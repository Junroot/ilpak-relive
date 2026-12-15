# Tasks

## Global Constraints

- Node.js: CI는 Node 22(`.github/workflows/pages.yml`), 로컬은 Node 18 이상. 빌드와 테스트는 Node 내장 모듈과 `node:test`만 쓰고 npm 패키지를 더하지 않는다.
- 전체 테스트는 `node --test tests/*.test.mjs`, 빌드는 `node tools/build.mjs`로 돌린다. 각 그룹을 마칠 때 둘 다 통과해야 한다.
- 테스트를 먼저 고치거나 더하고, 실패하는 것을 확인한 뒤 제품 코드를 바꾼다.
- 페이지에 `<script>`를 넣지 않는다. 움직임은 CSS 애니메이션만으로 만든다.
- HTML에 새 보이는 글자를 넣지 않는다(`all pages: every visible string comes from design D8`). 커서·캐럿·덮개·띠는 `content: ""` 가상 요소로 그린다.
- 색은 허용 팔레트의 hex 값과 `transparent`만 쓴다(`tests/helpers.mjs`의 `allowedColors`, `colorRuleViolations`). `rgba()` 같은 색 함수와 색 이름을 쓰지 않는다. 반투명은 `opacity`로만 낸다.
- `@keyframes` 안에서 `var()`를 쓰지 않는다. `var()`는 요소 규칙의 `animation-duration`, `animation-timing-function`, `animation-delay`에만 쓰고, `animation` 단축 속성에는 넣지 않는다(design D9).
- `src/styles.css`의 `@media (prefers-reduced-motion: reduce)` 블록은 파일 맨 끝에 두고, 그 안에는 규칙을 하나만 둔다(design D8).
- 고치지 않는 파일: `openspec/changes/archive/` 아래 전부, `design/stitch/export/` 아래 전부, `visual/ILPAK_Visual_Guide.md`, `tools/og-card.html`, `src/og-image.png`.
- 브라우저 확인은 로컬 Chrome(`/Applications/Google Chrome.app`)으로 한다. 확인용 임시 파일은 scratchpad에 두고 커밋하지 않는다.

## 1. 디자인 규칙 문서

- [x] 1.1 `design/stitch/DESIGN.md` 207행 한 줄("Static by default. … All motion stops under reduced-motion settings.")을 design D1의 영어 문단으로 바꾼다. 205행 제목과 그 밖의 줄(특히 "Don't use … heavy glitch effects")은 그대로 둔다. 증명: `grep -n "Static by default" design/stitch/DESIGN.md`가 아무것도 찾지 않고, `grep -n "Motion lives in two places" design/stitch/DESIGN.md`가 206–208행 근처의 한 줄을 찾으며, `git diff --stat design/stitch/DESIGN.md`가 한 줄 바뀜만 보인다 (implements: D1)

## 2. 부팅 마크업과 시각표

- [x] 2.1 `tests/site.test.mjs`의 `main: terminal lines and progress bar appear one after another (D11)`를 `main: CRT boot timeline (animate-main-crt D2)`로 바꾼다. design D10 첫 항목의 정규식으로 일곱 줄을 읽어, `decodeEntities()`로 푼 텍스트가 `GUIDE_COPY.slice(7, 14)`와 같고, `steps`가 글자 수, `duration`이 `steps × 18`, 줄마다 `delay`가 앞줄 `delay + duration`보다 크다. `<div class="progress boot" style="--boot-delay: (\d+)ms">`의 값이 마지막 줄 끝보다 크고, `<span class="seg seg-on" style="--boot-delay: (\d+)ms">` 7개가 차례로 커지며 첫 값이 진행률 값보다 크고, `<span class="term progress-value boot" style="--boot-delay: (\d+)ms">70%</span>`의 값이 마지막 칸보다 크며, `class="[^"]*\bboot-\d` 꼴의 클래스가 없다. 같은 파일의 `main: progress bar has 7 of 10 segments filled`에 LED 마크업 `<span class="led led-activity"></span><span class="led led-on"></span>` 검사를 더한다. 실패를 확인한 뒤 `src/render.mjs`에 `BOOT` 상수, 모듈 안 함수 `bootTimeline(lines = TERMINAL, filled = PROGRESS_FILLED)` → `{ lines: [{ delay, steps, duration }], progress, segments, value }`, 도우미 `bootStyle(vars)`를 더하고, `terminal()`이 design D2의 마크업을 그대로 내도록, `computer()`의 LED 마크업이 위 꼴이 되도록 바꾼다. `src/styles.css`에서 `.boot-2`…`.boot-8` 규칙을 지우고, `.boot` 규칙을 design D5의 세부 속성(`animation-delay: var(--boot-delay)` 포함)으로 바꾼다. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과, 빌드된 `dist/index.html`의 값이 design D2 표와 같음 (implements: D2, D5, D10)

## 3. 부팅 CSS: 타이핑, 화면 켜짐, 칸 채우기

- [x] 3.1 `tests/site.test.mjs`에 새 테스트 `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`를 만들고 타이핑 부분을 먼저 넣는다. `cssRules()`로 `.term-typed`(`position: relative`, `align-self: flex-start`), `.term-text`(`display: inline-block`, `animation-name: type-in`, `animation-duration: var(--boot-duration)`, `animation-timing-function: steps(var(--boot-steps), end)`, `animation-delay: var(--boot-delay)`, `animation-fill-mode: backwards`), `.term-typed::after`(`opacity: 0`, `position: absolute`, `animation-name: caret-run`과 같은 세 변수, `animation-fill-mode` 없음), `@keyframes type-in`(`clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)`), `@keyframes caret-run`(`left: 0` → `left: 100%`, 두 단계 모두 `opacity: 1`), `.term-gap`이 `margin-top`을 쓰고 `padding-top`을 쓰지 않음, 모든 `@keyframes` 본문에 `var(`가 없음을 검사한다. 실패를 확인한 뒤 `src/styles.css`의 boot 구역(구역 주석은 design D9대로 바꿈)에 이 규칙들을 넣는다. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과 (implements: D3, D9, D10)
- [x] 3.2 3.1의 테스트에 켜짐 덮개와 칸 채우기 검사를 더한다: `.crt-screen`에 `position: relative`, `overflow: hidden`, `isolation: isolate`. `.crt-screen::before`에 `inset: 0`, `z-index: 2`, `opacity: 0`, `animation: crt-power-on 450ms ease-out`. `@keyframes crt-power-on`의 세 단계 값이 design D4와 같음. `.boot`에 design D5의 세부 속성(`boot-in`, `100ms`, `steps(2, end)`, `var(--boot-delay)`, `backwards`), `.seg-on`에 design D5의 세부 속성(`seg-fill`, `100ms`, `step-end`, `var(--boot-delay)`, `backwards`), `@keyframes seg-fill`의 두 단계가 `background-color: #103924; box-shadow: inset 0 0 0 1px #38754D;`. 2.1의 시각표 테스트에 CSS 교차 검사를 더한다: 첫 줄 `delay`가 `crt-power-on` 길이 이상, `70%` `delay`가 마지막 칸 `delay + seg-fill 길이` 이상, `70% delay + .boot의 animation-duration ≤ 6000`. 실패를 확인한 뒤 CSS를 넣는다. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과 (implements: D4, D5, D10)

## 4. 부팅 뒤 반복 움직임과 깜빡임 한도

- [x] 4.1 `tests/site.test.mjs`를 먼저 고친다. (a) `css: prefers-reduced-motion turns the animation off`에서 `infinite`를 배경에만 허용하는 검사와 반복 키프레임이 `transform`만 바꾸게 하는 검사를 지운다(design D1). (b) 새 테스트 `css: only idle CRT motion and the backdrop loop (animate-main-crt D6)`: `infinite`가 든 규칙의 선택자가 `.floor-row`, `.dots::before, .dots::after`, `.progress-value::after`, `.led-activity`, `.crt-screen::after` 가운데 하나이고 뒤의 셋이 모두 있으며, `.boot`, `.term-text`, `.term-typed::after`, `.seg-on`, `.crt-screen::before` 규칙에 `infinite`가 없다. (c) 새 테스트 `css: blinking stays at three times a second or less (animate-main-crt D7)`: `infinite` 규칙이 쓰는 키프레임 가운데 `transform` 말고 다른 속성 값이 단계마다 달라지는 것이 정확히 `cursor-blink`, `led-activity`이고, 둘 다 `0%`·`100%` 단계가 있으며 규칙이 `step-end`이고, design D7의 의사코드로 계산한 1초 구간 최대 켜짐 수가 3 이하다(지금 값으로 1과 2). (d) 3.1의 테스트에 띠 검사를 더한다: `.crt-screen::after`의 `top`이 `-<h>%`, `height`가 `<h>%`, `z-index: 1`, `opacity: 0`, `crt-scan`의 `translateY`가 `(100 + h) / h × 100`%이고 두 단계 `opacity`가 같은 값. 실패를 확인한 뒤 `src/styles.css`에 design D6의 커서·LED·띠 규칙과 키프레임을 넣는다. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과 (implements: D1, D6, D7, D10)

## 5. 움직임 줄이기

- [x] 5.1 `css: prefers-reduced-motion turns the animation off`를 먼저 고친다: 블록의 규칙 선택자 목록에 design D8의 11개가 모두 있고, 블록 끝 뒤에는 공백밖에 없으며(`css.slice(블록 끝).trim() === ""`), `animation: none`과 `backwards` 검사는 그대로다. 실패를 확인한 뒤 `src/styles.css` 맨 끝 블록의 선택자를 D8의 목록으로 넓힌다. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과 (implements: D8, D10; pins: RF2)

## 6. 브라우저 검사와 눈 확인

- [x] 6.1 `tests/layout/harness.html`에 design D10의 세 검사를 더하고 `tools/layout-check.sh`가 각 결과를 한 줄씩 출력하고 통과 조건에 넣게 한다. `crt(frame)`: 메인 1280px에서 CRT 선택자 8개의 계산된 `animationName`(움직임 줄이기 켜짐이면 모두 `none`, 꺼짐이면 모두 `none` 아님), 반복 세 개의 `animationIterationCount`가 `infinite`, 꺼짐일 때 유한 애니메이션의 최대 `endTime`이 4000–6000ms. `bootLayout(frame)`: 메인 360px과 1280px에서 모든 애니메이션을 멈추고 `currentTime` 0과 6000일 때 `.computer`, `.windows`, `.files`, `.date-block`, `.crt-screen`의 상자 차가 0.5px 이하이고, 6000일 때 `.term-text`의 `clipPath`가 `none`, `.seg-on`의 `backgroundColor`가 `rgb(112, 255, 157)`, `.term-typed::after`와 `.crt-screen::before`의 `opacity`가 `0`. 줄 넘침: 메인의 다섯 너비에서 `.term-text`마다 글자 줄 수가 1. 검사를 넣은 하니스를 커밋 전 HEAD의 빌드에 한 번 돌려 `FAIL`이 나는 것을 확인한다(애니메이션이 없는 CRT를 잡아내는지). 증명: `node tools/build.mjs` 뒤 `tools/layout-check.sh`, `CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh`, 스크립트 주석의 글꼴 차단 `CHROME_FLAGS`로 돌린 `tools/layout-check.sh`가 모두 `PASS`, 라인업·타임테이블 페이지의 가로 스크롤 없음과 배경 검사 줄이 모두 `ok`이고, 세 실행의 출력 요약을 verification.md에 적는다 (implements: D3, D8, D10; pins: RF1, RF2, RF3, RF4)
- [x] 6.2 눈으로 확인한다. 빌드 결과를 scratchpad에 복사하고, 메인 페이지를 iframe으로 열어 `getAnimations()`를 모두 멈추고 `currentTime`을 0, 50, 200, 1500, 4500, 7000ms로 맞추는 확인용 HTML을 만들어 1280×900과 390×844로 찍는다. 0ms에 화면 가운데의 밝은 가로 한 줄, 50ms에 위아래로 펼쳐지는 띠, 200ms에 화면 전체를 덮고 흐려지는 덮개(design D4의 키프레임은 180ms에 화면 높이까지 펼쳐진다), 1500ms에 세 번째 줄을 타이핑 중이고 캐럿이 마지막 글자 바로 뒤, 4500ms에 칸이 일부만 찬 막대(나머지는 빈 칸 모양), 7000ms에 완성 화면과 `70%` 뒤 커서가 보이는지, 스캔라인 띠가 글자를 읽기 어렵게 하지 않는지, CRT 밖에 띠나 덮개가 그려지지 않는지 본다. 증명: 스크린숏 경로와 관찰 결과를 verification.md에 적는다 (implements: D3, D4, D5, D6)

## Workflow follow-up

- 배포 뒤 iPhone 카카오톡 인앱 브라우저에서 메인 페이지를 열어 부팅 연출, 커서·LED·띠, 움직임 줄이기에서의 정지를 한 번 확인한다(design Risks 첫 항목).
- 구현과 검증이 끝나면 OpenSpec 절차대로 change를 아카이브해 메인 spec에 반영한다.
