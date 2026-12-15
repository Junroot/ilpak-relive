# Design

## Context

메인 CRT는 `src/render.mjs`의 `computer()`가 만들고, 그 안의 `terminal()`이 터미널 일곱 줄(`TERMINAL` 상수, `src/render.mjs:28`)과 진행률 막대를 그린다. 지금 마크업은 다음과 같다.

- 터미널 줄: `<p class="term [term-primary|term-variant|term-variant term-gap] boot boot-<k>">텍스트</p>`(k = 1…7)
- 진행률: `<div class="progress boot boot-8"><div class="progress-bar" role="progressbar" aria-valuenow="70" …>` 안에 `<span class="seg seg-on"></span>` 7개와 `<span class="seg seg-off"></span>` 3개, 그 뒤 `<span class="term progress-value">70%</span>`
- LED: `<div class="crt-leds" aria-hidden="true"><span class="led"></span><span class="led led-on"></span></div>`. 앞의 것은 어두운 `#38754D`, 뒤의 것은 밝은 `#70FF9D`다.

`src/styles.css`의 애니메이션은 두 종류다.

- 부팅(`src/styles.css:1094` 구역): `@keyframes boot-in`(opacity 0→1)을 `.boot`가 `100ms steps(2, end) backwards`로 돌리고, `.boot-2`…`.boot-8`이 0.25초씩 늦춘다. 한 번만 돈다.
- 배경(`src/styles.css:100` 구역): `.floor-row`(가로선 13개)와 `.dots::before`·`.dots::after`(도트 두 겹)가 `infinite`로 돈다(`animate-backdrop` change).
- 파일 맨 끝 `@media (prefers-reduced-motion: reduce)` 블록의 규칙 하나가 `.boot, .floor-row, .dots::before, .dots::after`에 `animation: none`을 준다.

애니메이션을 막는 규칙은 세 군데에 있다.

- 메인 spec `openspec/specs/event-info-page/spec.md`의 "반복해 움직이는 배경" 요구사항 마지막 문장과 "본문은 그대로" 시나리오
- `tests/site.test.mjs`의 `css: prefers-reduced-motion turns the animation off` 테스트: `infinite`가 든 규칙의 선택자가 `.floor-row`, `.dots::before, .dots::after`뿐인지, 반복 키프레임이 `transform`만 바꾸는지 검사한다.
- `design/stitch/DESIGN.md:205`의 "Motion & Micro-interaction" 절: "Static by default. At most, the terminal lines appear one after another when the page loads. No glitch, flicker or shake."

지켜야 할 제약은 다음과 같다.

- 페이지에 `<script>`가 없다(`tests/site.test.mjs`의 `all pages: no <script>`). 움직임은 CSS만으로 만든다.
- 보이는 텍스트 노드는 정해진 목록의 문자열뿐이다(`all pages: every visible string comes from design D8`). 새 글자를 HTML에 넣지 않는다.
- 색은 허용 팔레트의 hex 값과 `transparent`만 쓴다(`tests/helpers.mjs`의 `disallowedHex`, `colorRuleViolations`).
- 주 사용 환경은 iPhone 카카오톡 인앱 브라우저(WKWebView)다. `animate-backdrop` change는 Safari에서 `@keyframes` 안의 `var()`가 제대로 풀리지 않는다는 열린 WebKit 버그 보고 때문에 키프레임에 숫자를 직접 적었다(`src/styles.css` 176행 주석).
- 터미널 글꼴은 `.term`의 `var(--font-ui)`(IBM Plex Mono, 대체 DejaVu Sans Mono·Menlo, 모두 고정폭)이고, 글자 크기·줄 높이·자간은 900px 미만에서 11px·14px·0.5px, 900px 이상에서 13px·18px·0.5px다.
- 로컬 확인 도구는 headless Chrome과 `tests/layout/harness.html`(iframe으로 360·390·900·1024·1280px을 잼)이다.

## Goals / Non-Goals

**Goals:**

- 메인 spec과 테스트, 디자인 규칙 문서에서 본문 애니메이션과 깜빡임을 막는 문구를 걷어 낸다.
- 메인 CRT가 페이지를 열 때 한 번 부팅한다: 화면 켜짐, 한 글자씩 타이핑과 캐럿, 진행률 칸 채우기, `70%` 등장. 6초 안에 끝난다.
- 부팅 뒤에도 커서, 작동 LED, 스캔라인 띠가 계속 움직인다.
- 깜빡이는 요소는 어느 1초 구간에서도 3번 넘게 켜지지 않는다.
- 움직임 줄이기, 애니메이션이 돌지 않는 환경, 부팅이 끝난 뒤 모두 같은 완성 화면을 보여 준다.
- Chrome과 iOS Safari에서 같은 방식으로 동작한다.

**Non-Goals:**

- 메인의 로고·날짜·창·파일 아이콘·배너, 라인업·타임테이블 페이지의 애니메이션(사용자가 이번 범위로 고르지 않았다)
- 부팅을 일정 간격으로 다시 하는 것(사용자가 "한 번만"을 골랐다)
- `70%` 숫자가 0부터 올라가는 연출. 화면에 없던 글자를 그려야 해서 보이는 텍스트 규칙과 부딪친다.
- 글리치 효과. 비주얼 가이드 5절의 "과도한 글리치 금지"는 그대로 둔다.
- 배경 애니메이션, 링크 미리보기 이미지(`src/og-image.png`, `tools/og-card.html`)의 변경
- 지난 change 기록(`openspec/changes/archive/`)과 Stitch가 만든 결과물(`design/stitch/export/`)의 수정

## Decisions

### D1: 애니메이션 금지 문구를 걷어 내는 범위

- 메인 spec: "반복해 움직이는 배경" 요구사항의 마지막 문장("배경 움직임에는 깜빡임과 글리치가 없어야 하고(MUST), 텍스트·창·CRT 같은 본문은 움직이지 않아야 한다(MUST).")을 지운다. "본문은 그대로" 시나리오는 OpenSpec이 MODIFIED 블록에서 기존 시나리오를 빼는 것을 막으므로(`openspec validate`가 "omits scenario(s)" 오류를 낸다) 이름을 그대로 두고, 내용을 "배경 움직임 때문에 본문 요소의 위치와 크기가 바뀌지 않고 가로 스크롤이 생기지 않는다"로 바꾼다. 본문 자체가 움직이지 말라는 뜻은 없어진다.
- 테스트: `infinite`를 배경에만 허용하는 검사와 반복 키프레임이 `transform`만 바꾸게 하는 검사를 D10의 새 검사(반복 허용 목록, 깜빡임 한도)로 바꾼다.
- `design/stitch/DESIGN.md`의 "## Motion & Micro-interaction" 제목(205행) 아래 단락은 207행 한 줄 "Static by default. At most, the terminal lines appear one after another when the page loads. No glitch, flicker or shake. All motion stops under reduced-motion settings."뿐이다. 이 한 줄을 다음 문단으로 바꾼다. 제목과 그 밖의 줄은 그대로 둔다("Don't use … heavy glitch effects"는 비주얼 가이드의 "과도한 글리치 금지"와 같은 뜻이라 남긴다).

  > Motion lives in two places. The backdrop loops calmly: the floor rows glide toward the viewer and the dots drift up. The main CRT boots once when the page opens: the screen powers on from a thin line, the terminal lines type out with a caret, the progress segments fill to seven and `70%` appears. After that a block cursor blinks after `70%`, the activity LED flickers like a disk light and a faint bright band rolls down inside the screen. Nothing blinks more than three times per second, and heavy glitch effects stay out. All motion stops under reduced-motion settings, which show the finished screen at once.

- 고치지 않는 것: `openspec/changes/archive/` 아래 지난 설계(당시 결정의 기록), `design/stitch/export/ilpak_re_live_2026_design_system.md`(Stitch가 만든 결과물을 그대로 보관), `visual/ILPAK_Visual_Guide.md`("과도한" 글리치만 막는다).

고르지 않은 안: Stitch 결과물의 Motion 절도 함께 고치기(가져온 원본이 달라진다), "반복해 움직이는 배경"을 REMOVED 후 새 이름으로 ADDED 하기(시나리오 이름 하나 때문에 요구사항 전체가 메인 spec 끝으로 옮겨진다).

### D2: 부팅 시각표는 `render.mjs`가 글자 수로 계산해 인라인 변수로 넣는다

`src/render.mjs`에 상수 `BOOT = { startMs: 500, charMs: 18, lineGapMs: 100, stepMs: 100 }`과 모듈 안 함수 `bootTimeline(lines = TERMINAL, filled = PROGRESS_FILLED)`을 둔다(내보내지 않는다. 테스트는 빌드된 HTML을 읽는다). 반환값은 ms 정수로 된 `{ lines: [{ delay, steps, duration }], progress, segments: [delay, …], value }`다. `terminal()`이 이 함수를 한 번 부르고, 같은 파일의 작은 도우미 `bootStyle(vars)`가 `{ delay: 500, steps: 17, duration: 306 }` 같은 객체를 `style="--boot-delay: 500ms; --boot-steps: 17; --boot-duration: 306ms"`로 만든다(있는 키만, 이 순서로). `bootTimeline()`은 다음을 계산한다.

- 줄 k(0부터): `steps = [...text].length`, `duration = steps × charMs`, `delay`는 첫 줄이 `startMs`, 다음 줄부터 앞줄의 `delay + duration + lineGapMs`
- 진행률 줄 등장: 마지막 줄의 `delay + duration + lineGapMs`
- 채워지는 칸 i(1…7): `진행률 줄 delay + i × stepMs`
- `70%`: 마지막 칸의 `delay + stepMs`

지금 문구로 계산하면 다음과 같다(단위 ms).

| 대상 | 글자 수 | delay | duration | 끝 |
|---|---:|---:|---:|---:|
| `ILPAK_OS v2026.12` | 17 | 500 | 306 | 806 |
| `> SYSTEM REBOOT...` | 18 | 906 | 324 | 1230 |
| `> MOUNTING 2026 ARCHIVE...` | 26 | 1330 | 468 | 1798 |
| `> BRAINROT.DAT: LOADED` | 22 | 1898 | 396 | 2294 |
| `> POLITICAL_FILTER: DISABLED` | 28 | 2394 | 504 | 2898 |
| `> SANITY_CHECK: FAILED` | 22 | 2998 | 396 | 3394 |
| `RESTORING ANNUAL LORE...` | 24 | 3494 | 432 | 3926 |
| 진행률 줄(빈 칸 10개 등장) | | 4026 | 100 | 4126 |
| 칸 1…7 | | 4126 … 4726 | 100 | 4226 … 4826 |
| `70%`와 커서 | | 4826 | 100 | 4926 |

부팅은 4926ms에 끝나 spec의 6초 한도에 약 1초 여유가 있다. 마크업은 정확히 다음 꼴이다(속성 순서와 공백 포함, 테스트가 이 꼴을 읽는다).

```
<p class="term term-primary term-typed" style="--boot-delay: 500ms; --boot-steps: 17; --boot-duration: 306ms"><span class="term-text">ILPAK_OS v2026.12</span></p>
<p class="term term-typed" style="--boot-delay: 906ms; --boot-steps: 18; --boot-duration: 324ms"><span class="term-text">&gt; SYSTEM REBOOT...</span></p>
…(일곱 줄, 마지막 줄의 클래스는 "term term-variant term-gap term-typed")
<div class="progress boot" style="--boot-delay: 4026ms"><div class="progress-bar" role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100"><span class="seg seg-on" style="--boot-delay: 4126ms"></span><span class="seg seg-on" style="--boot-delay: 4226ms"></span><span class="seg seg-on" style="--boot-delay: 4326ms"></span><span class="seg seg-on" style="--boot-delay: 4426ms"></span><span class="seg seg-on" style="--boot-delay: 4526ms"></span><span class="seg seg-on" style="--boot-delay: 4626ms"></span><span class="seg seg-on" style="--boot-delay: 4726ms"></span><span class="seg seg-off"></span><span class="seg seg-off"></span><span class="seg seg-off"></span></div><span class="term progress-value boot" style="--boot-delay: 4826ms">70%</span></div>
```

`.progress-bar`와 그 속성, 칸의 순서(채운 칸 7개 뒤 빈 칸 3개), `.progress-value`가 `.progress` 안 마지막 자식이라는 점은 지금과 같다. `style`이 붙는 요소는 터미널 줄 7개, `.progress`, `.seg-on` 7개, `.progress-value`뿐이고 `.seg-off`와 `.progress-bar`에는 붙지 않는다. 톤 클래스(`term-primary`, `term-variant`, `term-gap`)는 지금처럼 `term` 바로 뒤에 붙고, 그 뒤에 `term-typed`가 온다. `boot-<k>` 클래스와 `src/styles.css`의 `.boot-2`…`.boot-8` 규칙은 지운다. 텍스트는 지금처럼 `escapeHtml()`을 거친다.

고르지 않은 안: CSS에 줄마다 클래스와 숫자를 손으로 적기(지금 `.boot-<k>` 방식). 글자 수와 시각 30여 개를 손으로 맞춰야 하고, 문구가 바뀌면 어긋난다. `<script>`로 타이핑하기(기존 금지와 JavaScript 없는 표시 요구를 깬다).

### D3: 타이핑은 안쪽 `span`을 글자 단위로 잘라 보이고, 캐럿은 바깥 `p`의 가상 요소로 따라간다

- `.term-typed`(바깥 `p`): `position: relative; align-self: flex-start;`. `.crt-screen`이 세로 flex라, `align-self: flex-start`로 `p`의 너비가 글자 폭만큼 줄어든다.
- `.term-text`(안쪽 `span`): `display: inline-block;`과 애니메이션 `type-in`. `@keyframes type-in { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }`. 타이밍은 `animation-duration: var(--boot-duration); animation-timing-function: steps(var(--boot-steps), end); animation-delay: var(--boot-delay); animation-fill-mode: backwards;`. 글꼴이 고정폭이고 자간이 일정해 한 단계가 정확히 한 글자다. `backwards`라 시작 전에는 모두 가려지고, 끝나면 기본값(`clip-path` 없음)으로 돌아가 글자가 모두 보인다.
- 캐럿 `.term-typed::after`: `content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 0.6em; background-color: var(--primary); opacity: 0; pointer-events: none;`와 애니메이션 `caret-run`(같은 세 변수, `fill-mode` 없음). `@keyframes caret-run { from { left: 0; opacity: 1; } to { left: 100%; opacity: 1; } }`. 같은 `steps()`를 쓰므로 캐럿이 늘 마지막으로 보인 글자 바로 뒤에 있다. 기본값이 `opacity: 0`이라 타이핑 전후와 애니메이션이 없을 때 보이지 않는다.
- `clip-path`가 가상 요소까지 자르므로 캐럿은 잘리는 `span`이 아니라 바깥 `p`에 단다.
- `.term-gap`의 `padding-top: var(--gutter-xs)`를 `margin-top: var(--gutter-xs)`로 바꾼다. 캐럿이 `p`의 위아래 끝까지 차므로, 안쪽 여백이 있으면 캐럿이 글자보다 위로 늘어난다. flex 안이라 겉 간격은 같다.
- 부팅 중 줄 상자의 크기는 처음부터 끝까지 같고(`clip-path`는 배치에 영향이 없다), 캐럿은 `position: absolute`라 배치를 바꾸지 않는다. spec의 "부팅 중 레이아웃 고정"을 이렇게 지킨다.

고르지 않은 안: `width`를 `ch` 단위로 늘리는 고전 방식(키프레임에 줄마다 다른 숫자나 `var()`가 필요하고, 줄이 넘치면 `white-space: nowrap` 때문에 글자가 잘린다), `p`에 바로 `clip-path`(캐럿까지 잘린다).

### D4: 화면 켜짐은 `.crt-screen::before` 덮개가 가로 한 줄에서 펼쳐졌다 사라진다

- `.crt-screen`(지금 `display: flex; flex-direction: column; gap: 4px; padding: 12px(900px 이상 16px); border: 1px solid var(--surface);`, 가상 요소 없음)에 `position: relative; overflow: hidden; isolation: isolate;`을 더한다. 덮개와 D6의 띠가 화면 밖으로 나가지 않고, `isolation`이 아래의 `z-index`를 화면 안에 가둔다.
- 쌓임 순서: `.term-typed`가 `position: relative`라 `z-index`가 없는 가상 요소는 그 아래에 그려진다. 그래서 켜짐 덮개 `::before`에 `z-index: 2`, 띠 `::after`에 `z-index: 1`을 준다. 덮개는 모든 것 위, 띠는 글자 위·덮개 아래다.
- `.crt-screen::before`: `content: ""; position: absolute; inset: 0; z-index: 2; background-color: var(--on-surface); opacity: 0; pointer-events: none;`와 `animation: crt-power-on 450ms ease-out;`(지연 0, 한 번). `inset: 0`은 테두리 안쪽(안쪽 여백 포함) 전체를 덮는다.
- `@keyframes crt-power-on { 0% { opacity: 1; transform: scaleY(0.02); } 40% { opacity: 0.6; transform: scaleY(1); } 100% { opacity: 0; transform: scaleY(1); } }`. 가운데의 밝은 가로 한 줄이 0.18초 동안 화면 높이로 펼쳐지고, 나머지 시간에 흐려진다. 끝나면 기본값 `opacity: 0`으로 사라진다.
- 첫 줄 타이핑(500ms)은 덮개가 사라진 뒤 시작한다.

고르지 않은 안: `.crt-screen` 자체를 `scaleY`로 늘리기(화면 테두리까지 찌그러지고, 덮개 없이는 "켜지는 빛"이 없다), `filter: brightness()`(허용 팔레트 밖의 밝은 색이 생긴다).

### D5: 진행률 칸은 빈 칸 모양에서 하나씩 채워지고, `70%`와 커서가 마지막에 나온다

- `.progress`는 `.boot`(기존 `boot-in`)로 D2의 시각에 빈 칸 10개와 함께 나타난다. `.progress-value`도 `.boot`로 마지막 칸 뒤에 나타난다.
- `.boot`의 규칙을 `animation-name: boot-in; animation-duration: 100ms; animation-timing-function: steps(2, end); animation-delay: var(--boot-delay); animation-fill-mode: backwards;`로 바꾼다.
- 지금 칸의 CSS: `.seg { display: block; height: 10px; }`(900px 이상 12px), `.seg-on { background-color: var(--primary); }`(테두리 없음), `.seg-off { border: 1px solid var(--outline-variant); background-color: var(--surface-container-high); }`. 전역 `box-sizing: border-box`이고 칸의 너비는 `.progress-bar`의 격자 열(`repeat(10, minmax(0, 1fr))`)이 정한다. 그래서 `.seg-off`의 테두리도 칸 크기를 바꾸지 않는다.
- `.seg-on`에 `animation-name: seg-fill; animation-duration: 100ms; animation-timing-function: step-end; animation-delay: var(--boot-delay); animation-fill-mode: backwards;`를 더한다. `@keyframes seg-fill { from { background-color: #103924; box-shadow: inset 0 0 0 1px #38754D; } to { background-color: #103924; box-shadow: inset 0 0 0 1px #38754D; } }`는 `.seg-off`(테두리 1px `#38754D`, 바탕 `#103924`)와 같은 모양이다. 시작 전과 100ms 동안 빈 칸으로 보이다가, 끝나면 기본값(`#70FF9D`로 꽉 참)이 된다. 빈 칸 모양을 진짜 `border`가 아니라 안쪽 `box-shadow`로 그리는 것은, 그림자가 칠하기만 하고 상자 크기와 배치를 건드리지 않아서다. 1px 안쪽 선이라 `.seg-off`의 1px 테두리와 같은 자리에 같은 색으로 그려진다.

고르지 않은 안: 채울 칸을 투명했다가 나타나게 하기(채워지기 전 자리가 비어 막대가 짧아 보인다).

### D6: 부팅 뒤 반복 움직임 세 가지

- 커서 `.progress-value::after`: `content: ""; display: inline-block; width: 0.6em; height: 1em; margin-left: 4px; vertical-align: -0.15em; background-color: var(--primary);`와 `animation: cursor-blink 1s step-end infinite;`. `@keyframes cursor-blink { 0% { opacity: 1; } 50% { opacity: 0; } 100% { opacity: 0; } }`. 0.5초 켜짐, 0.5초 꺼짐이다. `.progress-value`가 `boot-in` 전에는 투명하므로 커서도 `70%`와 함께 나타난다. 진행률 줄은 `.progress { display: flex; align-items: center; gap: 8px; }`(900px 이상 12px, 줄바꿈 없음)이고 `.progress-bar`가 `flex: 1`과 `minmax(0, 1fr)` 열이라 줄어들 수 있다. 커서(약 0.6em + 4px, 11px 글자에서 약 11px)가 붙으면 막대가 그만큼 좁아질 뿐 줄이 넘치거나 꺾이지 않는다. 커서 상자는 처음부터 있고 `opacity`만 바뀌므로 부팅 중 배치도 바뀌지 않는다. D10의 가로 스크롤 검사와 `bootLayout()`이 이를 확인한다.
- 작동 LED: `render.mjs`의 LED 마크업을 `<span class="led led-activity"></span><span class="led led-on"></span>`로 바꾼다. `.led-activity`에 `animation: led-activity 2s step-end infinite;`. `@keyframes led-activity { 0% { background-color: #70FF9D; } 5% { background-color: #38754D; } 15% { background-color: #70FF9D; } 20% { background-color: #38754D; } 60% { background-color: #70FF9D; } 67.5% { background-color: #38754D; } 100% { background-color: #38754D; } }`. 한 주기(2초)에 0ms, 300ms, 1200ms 세 번 켜져 디스크 작동등처럼 불규칙해 보인다. 전원 LED(`.led-on`)는 그대로 켜져 있다.
- 스캔라인 띠 `.crt-screen::after`: `content: ""; position: absolute; left: 0; right: 0; top: -25%; height: 25%; z-index: 1; background-image: linear-gradient(to bottom, transparent, var(--primary), transparent); opacity: 0; pointer-events: none;`와 `animation: crt-scan 6s linear infinite;`. `@keyframes crt-scan { from { opacity: 0.08; transform: translateY(0); } to { opacity: 0.08; transform: translateY(500%); } }`. 띠 높이가 화면의 25%라 500%는 화면 높이 + 띠 높이(125%)다. 띠는 화면 위 바깥에서 출발해 아래 바깥에서 끝나고, `.crt-screen`의 `overflow: hidden`이 화면 밖을 자른다. 불투명도 0.08은 11px 터미널 글자를 가리지 않을 만큼 희미하다.
- 세 애니메이션은 지연 없이 페이지를 열 때 시작한다. 부팅 중에도 돌지만 spec이 요구하는 것은 부팅 뒤에 멈추지 않는 것이다.

고르지 않은 안: 화면 전체에 촘촘한 스캔라인을 흘리기(11px 글자 위에서 물결무늬가 생긴다), 커서를 새 프롬프트 줄에 두기(줄이 하나 늘어 CRT 높이가 바뀌고 `>` 같은 새 글자가 필요하다).

### D7: 깜빡임 한도는 키프레임에서 켜지는 시각을 계산해 검사한다

spec의 "어느 1초 구간에서도 3번 이하"를 다음 규칙으로 판정한다.

- 반복(`infinite`) 규칙이 쓰는 키프레임 가운데 `transform` 말고 다른 속성의 값이 단계마다 달라지는 것을 "깜빡이는 키프레임"으로 본다. 지금은 `cursor-blink`, `led-activity` 둘이다. `crt-scan`은 `opacity`가 두 단계 모두 0.08이라 해당하지 않는다.
- 깜빡이는 키프레임은 `0%`와 `100%` 단계를 모두 퍼센트로 적고(`from`·`to`를 쓰지 않는다), 이를 쓰는 규칙의 타이밍 함수는 `step-end`다. 켜진 값은 `0%` 단계의 값이다.
- 켜지는 시각 계산(테스트가 그대로 구현한다):

  ```
  stops = 키프레임의 (퍼센트, 값) 목록, 퍼센트 오름차순. 값은 바뀌는 속성 하나(opacity 또는 background-color)의 값
  on = stops[0].값
  한 주기의 켜짐 = []
  if stops[마지막].값 != on: 한 주기의 켜짐에 0 추가     # 앞 주기가 꺼진 채 끝나 0ms에 다시 켜짐
  첫 주기의 0ms는 늘 켜짐으로 센다                         # 페이지가 열릴 때 켜진 채 시작
  for i in 1..마지막: if stops[i].값 == on and stops[i-1].값 != on: 켜짐에 (stops[i].퍼센트 / 100 × 주기ms) 추가
  세 주기 c = 0, 1, 2로 펼친다: 켜짐 시각 + c × 주기ms (첫 주기 0ms는 위 규칙대로 한 번만)
  각 켜짐 시각 t마다 [t, t + 1000) 안의 켜짐 수 ≤ 3
  ```

- 계산 결과: `cursor-blink`(100% 값이 꺼짐이라 매 주기 0ms가 켜짐)는 1초 구간마다 1번, `led-activity`(0, 300, 1200ms, 주기 2000ms)는 최대 2번이다.
- 범위: spec의 "사이트에서 깜빡이는 요소"에는 한 번만 도는 애니메이션도 들어간다. 한 번만 도는 애니메이션(`crt-power-on`, `boot-in`, `seg-fill`, `type-in`, `caret-run`)은 요소마다 많아야 한 번 켜지므로 한도를 넘을 수 없다. 그래서 테스트는 반복 키프레임만 계산하고, 한 번만 도는 쪽은 D10의 "`infinite` 없음" 검사로 반복 횟수가 1임을 확인한다.

고르지 않은 안: "초당 평균 3번 이하"(불규칙한 무늬에서 한 구간에 몰리는 것을 못 잡는다).

### D8: 움직임 줄이기와 끝난 뒤 상태는 같은 완성 화면이다

- `src/styles.css` 맨 끝의 `@media (prefers-reduced-motion: reduce)` 블록에 규칙 하나만 두고, 선택자를 `.boot, .term-text, .term-typed::after, .seg-on, .progress-value::after, .led-activity, .crt-screen::before, .crt-screen::after, .floor-row, .dots::before, .dots::after`로 넓혀 `animation: none;`을 준다. 블록이 파일 맨 끝에 있어 같은 명시도의 규칙들보다 뒤에서 이긴다.
- 모든 애니메이션 대상의 기본값이 완성 화면이 되도록 짠다. 글자는 잘리지 않고(`clip-path` 없음), 칸 7개는 채워져 있고, `.boot`는 불투명하고, 캐럿·켜짐 덮개·스캔라인 띠는 `opacity: 0`, 커서는 켜진 채, LED는 지금 색이다. 그래서 움직임 줄이기, 애니메이션을 지원하지 않는 환경, 부팅이 끝난 뒤가 모두 같은 화면이 된다.

고르지 않은 안: 움직임 줄이기에서 커서를 숨기기(spec 시나리오가 커서를 보여 주라고 한다).

### D9: CSS 작성 규칙

- `@keyframes` 안에는 `var()`를 쓰지 않는다(Safari 버그, Context 참고). 색은 키프레임 안에서 hex 값으로 직접 적는다(`#103924`, `#38754D`, `#70FF9D`).
- `var()`는 요소 규칙의 애니메이션 세부 속성(`animation-duration`, `animation-timing-function`, `animation-delay`)에만 쓴다. `animation` 단축 속성에는 `var()`를 넣지 않는다. 변수 값을 정하는 곳은 D2의 인라인 `style`뿐이다.
- 새 CSS는 `src/styles.css`의 "boot animation" 구역(지금 1094행)에 모으고, 구역 제목 주석을 `/* ---- main CRT boot and idle motion (animate-main-crt D2–D6) */`로 바꾼다. 900px 이상 미디어 쿼리 안에는 새 애니메이션 규칙을 두지 않는다(크기는 `em`과 `%`로 따라간다).

### D10: 테스트와 확인 방법

Node 테스트(`tests/site.test.mjs`, CI에서 돎)는 빌드 결과의 마크업과 CSS 규칙을 보고, 실제 브라우저에서만 알 수 있는 것은 로컬 전용 `tests/layout/harness.html`과 `tools/layout-check.sh`에 더한다. CSS 규칙은 `tests/site.test.mjs` 안의 기존 도우미로 읽는다.

- `cssRules(css)`: 주석을 뺀 CSS에서 정규식 `/([^{}]+)\{([^{}]*)\}/g`로 가장 안쪽 규칙을 뽑아 `[{ selector, body }]`를 돌려준다. 선택자는 공백을 한 칸으로 줄인다. `@media`·`@keyframes` 안의 규칙도 자기 선택자(`.dots::before`, `0%`, `to` 등)로 나온다.
- `splitMedia(css, query)`: `@media <query> { … }`의 안쪽과 나머지를 `{ inside, outside }`로 나눈다.
- `declaredProperties(text)`: 선언 블록 글에서 속성 이름 목록을 돌려준다.
- 터미널 문구 기준은 `tests/helpers.mjs`의 `GUIDE_COPY.slice(7, 14)`(`"ILPAK_OS v2026.12"`부터 `"RESTORING ANNUAL LORE..."`까지)다. HTML에서 읽은 줄 텍스트는 기존 `decodeEntities()`로 풀어 비교한다(`>`가 `&gt;`로 들어 있다).
- 하니스는 지금 `measure(page, width)`가 iframe 하나를 열어 결과 객체를 만들고, `motion(frame)`(배경 애니메이션 상태)과 `seam(frame)`(격자 이음매)을 1280px에서 부른다. 마지막에 `pass = noScroll && readable && backdropOk && datesOk`를 `<pre id="result">`에 JSON으로 쓰고, `tools/layout-check.sh`가 이를 읽어 검사마다 `ok`/`FAIL` 줄을 찍고 마지막에 `PASS`/`FAIL`을 찍는다. 새 검사는 같은 방식으로 결과 객체에 키를 더하고, `pass` 식과 출력 줄에 넣는다.

Node 테스트:

- `main: terminal lines and progress bar appear one after another (D11)`를 `main: CRT boot timeline (animate-main-crt D2)`로 바꾼다. 빌드된 `index.html`에서 `/<p class="term[^"]*\bterm-typed" style="--boot-delay: (\d+)ms; --boot-steps: (\d+); --boot-duration: (\d+)ms"><span class="term-text">([^<]*)<\/span><\/p>/g`로 일곱 줄을 읽는다. 풀어 쓴 텍스트가 `GUIDE_COPY.slice(7, 14)`와 같은 순서로 같고, `steps`가 글자 수, `duration`이 `steps × 18`, 첫 `delay`가 CSS의 `crt-power-on` 길이(450ms) 이상, 줄마다 `delay`가 앞줄 끝보다 뒤다. 진행률 줄 `delay`가 마지막 줄 끝보다 뒤, `seg-on` 7개의 `delay`가 차례로 커지고 첫 칸이 진행률 줄보다 뒤, `70%`의 `delay`가 마지막 칸 `delay + seg-fill 길이(CSS에서 읽음)` 이상, `70% delay + boot-in 길이(CSS에서 읽음) ≤ 6000`이다. `boot-<k>` 클래스는 없다.
- `css: prefers-reduced-motion turns the animation off`를 고친다. 블록에 `animation: none`이 있고, 선택자 목록에 D8의 11개가 모두 있으며, 블록 뒤에는 공백밖에 없다(파일 맨 끝). `backwards` 검사는 그대로 둔다. `infinite` 배경 한정 검사와 `transform` 한정 검사는 지운다(D1).
- 새 테스트 `css: only idle CRT motion and the backdrop loop (animate-main-crt D6)`: `infinite`가 든 규칙의 선택자가 `.floor-row`, `.dots::before, .dots::after`, `.progress-value::after`, `.led-activity`, `.crt-screen::after` 가운데 하나이고, 뒤의 셋이 모두 있다. `.boot`, `.term-text`, `.term-typed::after`, `.seg-on`, `.crt-screen::before`의 규칙에는 `infinite`가 없다(부팅은 한 번만).
- 새 테스트 `css: blinking stays at three times a second or less (animate-main-crt D7)`: D7의 계산을 그대로 구현한다. 깜빡이는 키프레임이 `cursor-blink`, `led-activity` 둘이고, 둘 다 최대 켜짐 수가 3 이하다.
- 새 테스트 `css: CRT typing, caret and scan band (animate-main-crt D3, D4, D6, D9)`: `.term-text`, `.term-typed::after`, `.seg-on`, `.boot`가 D3·D5의 세부 속성 값을 갖고, `.term-typed::after`·`.crt-screen::before`·`.crt-screen::after`의 기본 `opacity`가 0, `.crt-screen`에 `overflow: hidden`, 띠의 `top`이 `-height`이고 `crt-scan`의 `translateY`가 `(100% + height) / height × 100%`(25%면 500%)이다. 모든 `@keyframes` 본문에 `var(`가 없다.
- `main: progress bar has 7 of 10 segments filled`는 그대로 통과해야 한다(`class="seg seg-on"` 뒤에 `style`이 붙어도 정규식이 맞는다). LED 마크업 검사를 같은 테스트에 더한다: `<span class="led led-activity"></span><span class="led led-on"></span>`.

브라우저 검사(`tests/layout/harness.html`, `tools/layout-check.sh`가 출력하고 통과 조건에 넣음):

- `crt()`: 메인 1280px iframe에서 D8의 CRT 선택자 8개(가상 요소는 `getComputedStyle(el, "::after")` 등)의 계산된 `animationName`을 잰다. 움직임 줄이기가 켜져 있으면 모두 `none`, 꺼져 있으면 모두 `none`이 아니고, `.progress-value::after`·`.led-activity`·`.crt-screen::after`는 `animationIterationCount`가 `infinite`다. 꺼져 있을 때 `doc.getAnimations()` 가운데 반복 횟수가 유한한 것들의 `effect.getComputedTiming().endTime` 최댓값이 6000ms 이하이고 4000ms 이상이다(실제 브라우저에서 `var()`가 풀렸는지 확인).
- `bootLayout()`: 메인 360px과 1280px iframe에서 `doc.getAnimations()`를 모두 멈추고 `currentTime`을 0과 6000으로 둔 두 시점에 `.computer`, `.windows`, `.files`, `.date-block`, `.crt-screen`의 `getBoundingClientRect()`를 재어 모든 값의 차가 0.5px 이하다. 6000 시점에 `.term-text`의 계산된 `clipPath`가 `none`, `.seg-on`의 `backgroundColor`가 `rgb(112, 255, 157)`, `.term-typed::after`·`.crt-screen::before`의 `opacity`가 `0`이다(완성 화면).
- 줄 넘침: 메인의 다섯 너비 모두에서 `.term-text`마다 `range.getClientRects()`의 서로 다른 top 수가 1이다(기존 `dateLines` 계산과 같은 방식).
- 실행: `node tools/build.mjs` 뒤 `tools/layout-check.sh`, `CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh`, 글꼴 서버를 막은 `CHROME_FLAGS='--host-resolver-rules=…'`(스크립트 주석의 값) 세 번 모두 `PASS`.

눈 확인: 빌드 결과를 scratchpad에 복사하고, 메인을 iframe으로 열어 `getAnimations()`를 모두 멈추고 `currentTime`을 200, 1500, 4500, 7000ms로 맞추는 확인용 HTML을 만들어 1280×900과 390×844로 찍는다. 200ms에 가운데 밝은 가로 띠, 1500ms에 세 번째 줄을 타이핑 중이며 캐럿이 글자 끝에 있음, 4500ms에 칸이 일부만 찬 막대, 7000ms에 완성 화면과 `70%` 뒤 커서가 보여야 한다. 스크린숏 경로와 관찰 결과를 verification.md에 적는다.

## Impact Map

| Entry point | State touched | Relation to this change | Action | Decisions |
|---|---|---|---|---|
| HTTP GET `/` (GitHub Pages, `dist/index.html`) | 읽기: `assets/styles.css`, `renderMain()`의 CRT 마크업 | CRT가 부팅하고 반복해 움직인다 | `terminal()`·`computer()` 마크업에 변수와 클래스를 더하고 CSS를 더한다 | D2, D3, D4, D5, D6, D8, D9 |
| HTTP GET `/lineup/` (`dist/lineup/index.html`) | 읽기: 같은 `assets/styles.css` | CRT 요소가 없어 새 규칙이 적용될 곳이 없다. 움직임 줄이기 블록은 배경 선택자를 그대로 포함한다 | 없음. 레이아웃 검사가 가로 스크롤·배경 동작을 그대로 확인한다 | D8 |
| HTTP GET `/timetable/` (`dist/timetable/index.html`) | 읽기: 같은 `assets/styles.css` | 위와 같음 | 없음 | D8 |
| `node tools/build.mjs` (CI의 Build 단계, 로컬 빌드) | 읽기: `src/render.mjs`, `src/styles.css` / 쓰기: `dist/` | 새 마크업과 CSS를 그대로 내보낸다 | 코드 변경 없음 | — |
| `node --test tests/*.test.mjs` (CI의 Test 단계) | 읽기: `dist/`, `src/styles.css` | 기존 `boot-<k>` 순서 검사와 배경 한정 `infinite` 검사가 실패하게 된다 | D10대로 바꾸고 새 검사를 더한다 | D1, D7, D10 |
| `tests/unlock.test.mjs` (라인업·시간표 공개 빌드) | 읽기: 공개 상태의 `dist/` | `renderMain()`의 CRT는 공개 여부와 무관하다 | 없음. 기존 테스트가 그대로 통과해야 한다 | — |
| `tools/layout-check.sh` (로컬 전용, `tests/layout/harness.html`을 연다) | 읽기: `dist/` | CRT 애니메이션 상태, 부팅 중 배치, 줄 넘침을 브라우저에서 잰다 | 하니스에 검사를 더하고 세 가지 실행으로 돌린다 | D3, D8, D10 |
| `tools/render-og.sh` (로컬 전용) | 읽기: `tools/og-card.html` / 쓰기: `src/og-image.png` | `og-card.html`은 `styles.css`도 `render.mjs`도 읽지 않는다 | 없음 | — |
| `design/stitch/DESIGN.md` (디자인 규칙 문서, 사람이 읽음) | 문서 | "Static by default" 문구가 새 규칙과 어긋난다 | Motion 절을 D1의 문단으로 바꾼다 | D1 |

How found: `grep -rn "styles.css\|boot\|crt\|terminal(\|computer(\|TERMINAL\|led" --include=*.mjs --include=*.html --include=*.sh --include=*.yml --include=*.json tools src tests .github`로 CRT 마크업과 CSS를 읽는 곳을 찾았다. `computer()`(`src/render.mjs:180`)는 `renderMain()`(`src/render.mjs:249`)에서만 불리고, `terminal()`은 `computer()`에서만 불린다. `styles.css`는 `tools/build.mjs:28`이 `assets/styles.css`로 복사하고 `head()`(`src/render.mjs:74`)가 세 페이지 모두에 건다. `tools/og-card.html`의 `<link>`는 글꼴 CSS뿐이다. `grep -rn -i "animation\|motion\|움직\|깜빡\|글리치\|glitch\|flicker" openspec/specs visual design --include=*.md`로 금지 문구 세 곳(Context 참고)과 비주얼 가이드의 "과도한 글리치"를 찾았다. `.github/workflows/pages.yml`이 Test 다음 Build를 돌리는 것을 확인했다.

## Reuse Map

| Existing code | How it is reused |
|---|---|
| `src/render.mjs`의 `TERMINAL`, `PROGRESS_FILLED`, `escapeHtml()` | `bootTimeline()`이 글자 수와 칸 수를 읽고, 줄 텍스트는 지금처럼 이스케이프한다(D2) |
| `src/styles.css`의 `@keyframes boot-in`과 `.boot` | 진행률 줄과 `70%` 등장에 그대로 쓰고, 지연만 변수로 바꾼다(D5) |
| `src/styles.css` 맨 끝 움직임 줄이기 블록 | 규칙 하나의 선택자만 넓힌다(D8) |
| 색 토큰 `--primary`, `--on-surface`와 `.seg-off`의 색 | 캐럿·커서·띠·덮개 색과 빈 칸 모양에 쓴다(D3–D6) |
| `tests/site.test.mjs`의 `cssRules()`, `splitMedia()`, `declaredProperties()`, `site.read()` | 새 CSS 검사에서 규칙과 키프레임을 읽는다(D10) |
| `tests/layout/harness.html`의 `load()`, `measure()`, `motion()`, `dateLines` 계산과 `tools/layout-check.sh`의 출력·판정 | 새 CRT 검사를 같은 iframe·JSON·출력 방식으로 더한다(D10) |

## Risks / Trade-offs

- [iOS Safari에서 `steps(var(--boot-steps), end)` 같은 요소 규칙의 `var()`가 풀리지 않을 위험] → 알려진 버그는 `@keyframes` 안의 `var()`이고 요소 규칙의 `var()`는 오래 지원됐다. 그래도 풀리지 않으면 값이 무효가 되어 기본값(지연 0, 길이 0)으로 떨어지고, 애니메이션이 즉시 끝나 완성 화면이 보인다(D8). 배포 뒤 iPhone 카카오톡에서 부팅을 한 번 눈으로 확인한다.
- [부팅 중 약 5초 동안 터미널 글자를 다 읽을 수 없다] → 터미널은 분위기용 문구이고, 날짜·시간·장소·로고는 CRT 밖에 있어 처음부터 보인다.
- [웹 글꼴이 타이핑 도중 바뀌어 글자 폭이 달라짐] → `clip-path`가 `%`라 바뀐 폭을 그대로 따라간다. 캐럿도 `%`로 움직인다.
- [휴대폰에서 그리기 부담] → 부팅의 `clip-path`·`left` 변화는 작은 영역에서 5초 동안만 일어난다. 반복 움직임 중 띠는 `transform`만 바꾸고, 커서와 LED는 몇 px짜리 상자다.
- [스캔라인 띠가 글자 대비를 낮춤] → 불투명도 0.08로 둔다. 눈 확인에서 띠가 글자 위를 지날 때 읽기 어려우면 값을 낮춘다.
- [켜짐 덮개의 밝은 빛] → 한 번만 번쩍이고 최대 불투명도 0.6에서 0.27초 동안 흐려진다. 반복 깜빡임 한도(D7) 대상이 아니다.

## Review Focus

- RF1: 너비 360px이나 대체 글꼴에서 터미널 줄이 두 줄로 넘침 → 타이핑이 기둥 모양으로 드러나거나 캐럿이 엉뚱한 곳에 서지 않도록, 다섯 너비와 글꼴 차단 실행 모두에서 일곱 줄이 각각 한 줄에 들어간다.
- RF2: 움직임 줄이기 켜짐 → 캐럿·켜짐 덮개·스캔라인 띠는 보이지 않고, 칸 7개는 채워져 있으며, `70%`와 커서가 처음부터 정지한 채 보인다.
- RF3: 부팅이 끝난 뒤의 화면 → 글자 잘림, 빈 칸 모양, 남은 캐럿이나 덮개 없이 움직임 줄이기 화면과 같은 완성 화면이다.
- RF4: 라인업·타임테이블 페이지 → 새 CRT 규칙의 영향이 없고, 배경 애니메이션과 움직임 줄이기 동작, 가로 스크롤 없음이 그대로다.
