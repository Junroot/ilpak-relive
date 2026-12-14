# Design

## Context

세 페이지는 `src/render.mjs`의 `backdrop()`이 만든 같은 배경 세 겹을 쓴다. 지금은 셋 다 멈춰 있다.

- `.dots`(`src/styles.css`): `position: fixed`로 화면 전체를 덮고 `opacity: 0.45`를 가진 요소다. 배경 이미지 두 겹(`radial-gradient`)으로 도트를 그린다. 앞 겹은 `var(--outline-variant)`(`#38754D`) 도트, 뒤 겹은 `var(--surface-container-high)`(`#103924`) 도트다. 타일 크기와 위치는 900px 미만에서 48px·72px, `8px 14px`·`31px 41px`이고, 900px 이상에서 64px·96px, `12px 18px`·`44px 52px`이다.
- `.floor`: `body` 아래쪽에 `position: absolute`로 붙는 높이 320px(900px 이상 420px) 상자다. 안에 `src/icons/grid.svg`가 인라인으로 들어간다. 이 SVG(`viewBox="0 0 1080 540"`, `preserveAspectRatio="xMidYMin slice"`)는 `(540,0)`에서 퍼지는 방사선 15개, 지평선 `M0 0H1080`, 가로선 8개(y 18, 45, 85, 140, 215, 310, 430, 540)를 선 `#245437`, 굵기 2, `opacity=".8"`로 그린다.
- `.frame`: 네 모서리 프레임. 이번 변경과 무관하다.

애니메이션은 메인 CRT 터미널의 한 번 나타나기(`.boot`)뿐이다. 지난 change(`openspec/changes/archive/2026-12-15-add-event-info-page/design.md` D11)는 "반복 애니메이션, 글리치, 깜빡임은 넣지 않는다"고 정했고, `tests/site.test.mjs`의 `css: prefers-reduced-motion turns the animation off` 테스트가 `assert.doesNotMatch(css, /animation[^;]*\binfinite\b/)`로 이를 검사한다.

지켜야 할 제약은 다음과 같다.

- 페이지에 `<script>`가 없다(기존 테스트가 검사). 움직임은 CSS만으로 만든다.
- 모든 색은 허용 팔레트의 hex 값이어야 하고, 색 함수(`rgba()` 등)와 색 이름을 쓰지 않는다(`tests/helpers.mjs`의 `disallowedHex`, `colorRuleViolations`). 반투명은 `opacity` 계열로만 낸다.
- 주 사용 환경은 휴대폰의 카카오톡 인앱 브라우저다. iPhone에서는 Safari 엔진(WKWebView)이 그린다.
- 로컬 확인 도구는 headless Chrome이다. 최소 창 너비가 약 500px이라, 그보다 좁은 화면은 `tests/layout/harness.html`의 iframe으로 잰다.

## Goals / Non-Goals

**Goals:**

- 세 페이지의 바닥 격자 가로선이 화면 쪽으로 끝없이 다가오고, 도트 두 겹이 서로 다른 속도로 위로 흐른다.
- 반복 이음매가 보이지 않는다. 위치도 속도도 주기 경계에서 튀지 않는다.
- 움직임 줄이기 설정에서는 배경이 첫 프레임 그대로 멈춘다.
- Chrome과 iOS Safari에서 같은 방식으로 동작한다. Safari에서 알려진 버그가 있는 기능에 기대지 않는다.

**Non-Goals:**

- 본문(텍스트, 창, CRT), 모서리 프레임, 배경 그라디언트의 움직임
- 링크 미리보기 이미지(`src/og-image.png`)와 그 원본(`tools/og-card.html`)의 변경. PNG는 정지 이미지로 둔다.
- 광원 맥동, 스캔라인, 글리치, 깜빡임
- 사용자가 직접 움직임을 끄는 버튼(JavaScript가 필요하다)

## Decisions

### D1: 움직이는 대상과 속도

바닥 격자의 가로선과 배경 도트 두 겹만 움직인다. 방사선, 지평선, 모서리 프레임, 배경 그라디언트는 그대로 둔다. 속도는 "잔잔하게"다. 격자는 가로선 하나가 다음 가로선 자리까지 가는 데 2초가 걸리고, 도트 앞 겹은 초당 2px, 뒤 겹은 초당 약 1.33px로 위로 흐른다.

사용자가 인터뷰에서 "격자 전진 + 도트 흐름"과 "잔잔하게"를 골랐다. 격자가 다가오면 지평선 위에 있는 것들은 위로 벌어져 보이므로, 도트가 위로 흐르는 방향이 전진하는 느낌과 맞는다. 도트 두 겹의 속도를 다르게 두면 시차가 생겨 깊이감이 난다.

고르지 않은 안: 격자만 움직이기(사용자가 고르지 않음), 도트만 움직이기(정적인 인상이 남음), 광원 맥동 추가(비주얼 가이드의 "절제된 밀도"와 부딪침), 더 빠른 속도(본문에서 시선을 빼앗음).

### D2: 격자 가로선을 반복 가능한 배치로 다시 그린다

`src/icons/grid.svg`의 가로선 8개를 지우고, 지평선(y=0)에서 거리가 공비 1.4인 등비수열을 이루는 가로선 13개로 바꾼다. 각 선의 y는 `540 / 1.4^k`(k = 0…12)를 소수 한 자리로 반올림한 값이다.

| k | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| y | 540 | 385.7 | 275.5 | 196.8 | 140.6 | 100.4 | 71.7 | 51.2 | 36.6 | 26.1 | 18.7 | 13.3 | 9.5 |
| 이동 거리 d | 216 | 154.3 | 110.2 | 78.7 | 56.2 | 40.2 | 28.7 | 20.5 | 14.6 | 10.5 | 7.4 | 5.4 | 3.8 |

한 주기(2초) 동안 선 k는 `d_k`만큼 아래로 움직여, 주기 끝에 선 k−1이 주기 처음에 있던 자리(`y_k + d_k = y_{k−1}`)에 닿는다. 선 0은 540에서 756으로 가며 SVG 아래로 사라진다. 다음 주기 처음에는 모든 선이 원래 자리로 돌아가므로 화면의 선 배치는 주기 끝과 같다. 달라지는 곳은 맨 위 y=9.5의 선 하나가 새로 생기는 것뿐인데, D4의 페이드로 그 자리는 거의 보이지 않는다. `d_k`는 반올림한 y끼리의 차이(`d_0`만 756 − 540)라서 등식이 정확히 맞는다.

방사선 15개와 지평선은 지금 파일의 경로를 그대로 둔다. 지금 파일은 바깥 `<g fill="none" stroke="#245437" stroke-width="2" opacity=".8">` 하나 안에 경로를 하나씩 따로 둔 `<path d="M540 0L-1200 540"/>`, `<path d="M540 0L-960 540"/>`, … `<path d="M540 0L2160 540"/>`(끝 x가 −1200부터 2160까지 240 간격, 15개)와 지평선 `<path d="M0 0H1080"/>`, 가로선 8개 `<path d="M0 18H1080"/>` … `<path d="M0 540H1080"/>`로 되어 있다. 이 중 가로선 8개만 지운다. 따라서 지난 change D7의 "격자는 템플릿 경로를 좌표 그대로 옮긴다"는 규칙은 방사선과 지평선에만 남고, 가로선은 이 결정을 따른다. 등비 배치는 실제 원근(조화수열)과 다르지만, 모양이 한 칸씩 자기 자신과 겹쳐야 이음매 없는 반복이 되고, 화면에서는 원근처럼 보인다.

새 `grid.svg`의 구조는 다음과 같다. 루트 `<svg>`의 속성(`viewBox`, `preserveAspectRatio`, `aria-hidden`, `focusable`)은 그대로다.

```
<defs>
  <linearGradient id="floor-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="150">
    <stop offset="0" stop-color="#030E0A"/><stop offset="1" stop-color="#D5FFE0"/>
  </linearGradient>
  <mask id="floor-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="540">
    <rect width="1080" height="540" fill="url(#floor-fade)"/>
  </mask>
</defs>
<g fill="none" stroke="#245437" stroke-width="2" opacity=".8">
  방사선 15개, 지평선 <path d="M0 0H1080"/>
  <g mask="url(#floor-mask)">
    <path class="floor-row floor-row-0" d="M0 540H1080"/> … <path class="floor-row floor-row-12" d="M0 9.5H1080"/>
  </g>
</g>
```

고르지 않은 안:
- CSS 3D 평면(`perspective` + `rotateX`)에 격자 무늬를 깔고 미는 방식: 진짜 원근이 나오지만, 지평선 근처의 얇은 선이 계단·물결무늬로 번쩍이고 템플릿의 방사선 모양을 버린다.
- 가로선 묶음 전체를 `scaleY`로 키우는 방식: 키프레임 하나로 끝나지만 선 굵기도 함께 1.4배까지 커졌다가 주기마다 원래대로 줄어들어 깜빡여 보인다.
- 선마다 y 배율로 키운 그룹 안에 얇은 사각형을 두고 같은 키프레임으로 옮기는 방식: 시제품에서 Chrome이 움직이는 요소를 작은 배율로 래스터화한 뒤 늘려, 선이 번진 상자로 그려졌다.
- SVG SMIL(`<animateTransform>`): Safari에서 잘 돌지만 CSS의 `prefers-reduced-motion`으로 끌 수 없다.

### D3: 가로선 애니메이션은 선마다 숫자를 적은 키프레임과 공통 곡선으로 만든다

`src/styles.css`에 다음을 둔다.

```
.floor-row {
  animation-duration: 2s;
  animation-timing-function: cubic-bezier(0.333, 0.28, 0.667, 0.607);
  animation-iteration-count: infinite;
}
.floor-row-0 { animation-name: floor-row-0; }
@keyframes floor-row-0 { to { transform: translateY(216px); } }
.floor-row-1 { animation-name: floor-row-1; }
@keyframes floor-row-1 { to { transform: translateY(154.3px); } }
… (k = 2…12도 같은 모양, 값은 D2 표의 d)
```

선마다 `.floor-row-<k>` 규칙 하나(`animation-name`만)와 `@keyframes floor-row-<k>` 하나(`to`만)를 둔다. 시작은 변형 없는 상태라 `from`을 쓰지 않는다. 13개를 한 규칙으로 묶지 않는다. 선에는 `will-change`를 주지 않는다. Chrome은 SVG 안의 요소를 따로 합성하지 않으므로 얻는 것이 없고, 시제품에서 SVG 안의 움직이는 요소가 별도 레이어로 래스터화되면 번져 보였다. `transform-box`와 `transform-origin`도 정하지 않는다. 평행 이동은 기준점과 무관하다.

SVG 요소에 걸린 CSS `transform`의 `px`는 그 요소 좌표계의 사용자 단위다. 그래서 `translateY(216px)`는 viewBox 기준 216만큼 움직이고, 화면 크기에 따른 SVG 배율이 그대로 적용된다(시제품에서 1280px 화면의 1.185배 배율로 확인).

키프레임 안에서 CSS 변수(`var()`)를 쓰면 키프레임 하나로 줄일 수 있지만, WebKit 버그 트래커에는 Safari(데스크톱·iOS)에서 `@keyframes` 안의 `var()`가 제대로 풀리지 않는다는 보고가 아직 열려 있다(2026-12 검색 기준). iPhone 카카오톡 사용자가 주 대상이라 이 기능을 쓰지 않고 숫자를 직접 적는다.

곡선 `cubic-bezier(0.333, 0.28, 0.667, 0.607)`은 `f(x) = (1.4^x − 1) / 0.4`에 맞춘 것이다. 두 제어점의 x를 1/3, 2/3에 두고 y를 양 끝 기울기(`f'(0) ≈ 0.841`, `f'(1) ≈ 1.178`)에서 구했다. 중간값은 0.458로 `f(0.5)`와 같다. 이 곡선이면 선 k의 주기 끝 속도(`0.4·y_k·1.178/2초`)와, 그 자리를 이어받는 선 k−1의 주기 처음 속도(`0.4·1.4·y_k·0.841/2초`)가 같아져 주기 경계에서 속도도 튀지 않는다. 직선(`linear`)으로 두면 경계마다 모든 선의 속도가 1.4배씩 한꺼번에 바뀌어 2초마다 "울컥"하는 느낌이 난다.

### D4: 지평선 쪽 가로선을 흐리게 한다

D2의 마스크(`#floor-mask`)를 가로선 묶음에만 건다. 마스크는 y 0에서 150까지 `#030E0A`(밝기 약 0)에서 `#D5FFE0`(밝기 약 0.91)로 밝아지는 휘도 마스크라서, 지평선에 가까운 선일수록 흐리고 y 150 아래 선은 약 91% 세기로 그려진다. 방사선과 지평선에는 걸지 않아 지금 모양을 지킨다. 마스크는 움직이지 않는 부모 그룹에 걸리므로 바닥 상자에 고정된다. 선은 그 안을 지나가며 지평선 쪽에서 흐렸다가 내려올수록 밝아진다.

등비 배치는 지평선 근처에 선이 몰려 밝은 띠가 생기고, 맨 위 선(y 9.5)이 주기마다 새로 생긴다. 페이드가 이 두 가지를 가린다. 색 `#030E0A`와 `#D5FFE0`은 둘 다 가이드 다섯 토큰(`tests/helpers.mjs`의 `GUIDE_COLORS`)에 든 값이고, `fill="url(#floor-fade)"`의 `#floor-fade`는 `#f` 다음 글자가 `l`이라 테스트의 hex 정규식(`#[0-9a-fA-F]{3,8}\b`)에 걸리지 않는다. 격자 SVG는 페이지마다 한 번만 들어가므로 id가 겹치지 않는다.

고르지 않은 안: `.floor` 전체에 CSS `mask-image`를 거는 방식은 방사선과 지평선까지 흐려진다. 알파 마스크(`mask-type="alpha"`와 `stop-opacity`)는 선을 100% 세기로 그리지만, 휘도 마스크와 차이가 9%뿐이라 속성을 하나 더 쓸 이유가 약하다.

### D5: 도트 두 겹을 가상 요소로 나눠 각각 위로 흘린다

지금 규칙은 다음 두 개다.

```
.dots {
  position: fixed; inset: 0; z-index: 0; pointer-events: none; opacity: 0.45;
  background-image: radial-gradient(var(--outline-variant) 1px, transparent 1px),
    radial-gradient(var(--surface-container-high) 1px, transparent 1px);
  background-size: 48px 48px, 72px 72px;
  background-position: 8px 14px, 31px 41px;
}
@media (min-width: 900px) {
  .dots { background-size: 64px 64px, 96px 96px; background-position: 12px 18px, 44px 52px; }
}
```

배경 이미지 여러 겹은 먼저 적은 겹이 위에 그려지므로, 지금은 `#38754D` 도트(앞 겹)가 `#103924` 도트(뒤 겹) 위에 있다. 가상 요소는 `::after`가 `::before` 위에 그려지므로, 앞 겹을 `::after`, 뒤 겹을 `::before`에 둔다.

`.dots`에서 `background-image`, `background-size`, `background-position`을 빼고 `overflow: hidden`을 더한다. `position: fixed`, `inset: 0`, `z-index: 0`, `pointer-events: none`, `opacity: 0.45`는 그대로다. 900px 이상 미디어 쿼리의 `.dots` 규칙은 지우고, 같은 자리에 `.dots::before`와 `.dots::after`의 `background-size`, `background-position`만 바꾸는 규칙 두 개를 둔다.

| 겹 | 요소 | 도트 색 | 타일(900px 미만 / 이상) | 위치(900px 미만 / 이상) | 아래로 늘린 길이 | 키프레임 | 주기 |
|---|---|---|---|---|---|---|---|
| 뒤(아래에 그림) | `.dots::before` | `var(--surface-container-high)` | 72px / 96px | `31px 41px` / `44px 52px` | 288px | `dots-far`: `to { transform: translate3d(0, -288px, 0); }` | 216s |
| 앞(위에 그림) | `.dots::after` | `var(--outline-variant)` | 48px / 64px | `8px 14px` / `12px 18px` | 192px | `dots-near`: `to { transform: translate3d(0, -192px, 0); }` | 96s |

공통 규칙 `.dots::before, .dots::after`는 `content: ""`, `position: absolute`, `top: 0`, `right: 0`, `left: 0`, `animation-timing-function: linear`, `animation-iteration-count: infinite`, `will-change: transform`을 가진다. 각 가상 요소 규칙은 `bottom`(늘린 길이의 음수, `-288px`·`-192px`), `background-image: radial-gradient(<도트 색> 1px, transparent 1px)`, `background-size`, `background-position`, `animation-name`, `animation-duration`을 가진다. 도트 모양(반지름 1px 원, 바깥은 `transparent`)은 지금 그라디언트와 같다. `transparent`는 지금도 쓰는 값이고, 테스트의 색 이름 목록(`white|black|red|green|blue|gray|grey|purple|pink|orange|yellow|cyan|magenta`)에 없다.

이동 거리 192px는 앞 겹의 두 타일 크기 48과 64의 최소공배수이고, 288px는 뒤 겹의 72와 96의 최소공배수다. 그래서 화면 폭이 900px를 넘나들어도 한 주기 이동이 타일의 정수배여서 이음매가 생기지 않고, 키프레임에 변수가 필요 없다. 속도는 192/96 = 초당 2px, 288/216 = 초당 약 1.33px다.

고르지 않은 안: `background-position`을 애니메이션하면 요소 하나로 끝나지만 화면 전체를 매 프레임 다시 그린다. `transform`은 합성 단계에서만 바뀐다. 타일 크기를 변수로 받아 키프레임에서 쓰는 방식은 D3의 Safari 문제 때문에 버린다.

### D6: 움직임 줄이기에서 모든 반복 애니메이션을 끈다

`src/styles.css` 맨 끝의 `@media (prefers-reduced-motion: reduce)` 블록에 있는 규칙 하나의 선택자를 `.boot, .floor-row, .dots::before, .dots::after`로 넓히고 `animation: none`을 유지한다. 이 블록은 파일 맨 끝에 두어, 같은 명시도(클래스 하나)를 가진 `.floor-row-<k> { animation-name: … }`보다 뒤에서 이긴다. 애니메이션이 꺼지면 선과 도트는 첫 프레임(D2 표의 y, D5의 위치)에 멈춘다. 블록 안에는 규칙을 하나만 둔다. 기존 테스트의 정규식이 블록 안의 첫 `}`까지만 읽기 때문이다.

### D7: 반복 애니메이션은 배경에만 허용한다

지난 change D11의 "반복 애니메이션은 넣지 않는다"를 다음으로 바꾼다. `infinite` 애니메이션은 `.floor-row`, `.dots::before`, `.dots::after` 세 선택자에만 두고, 반복 키프레임(`floor-row-0`…`floor-row-12`, `dots-near`, `dots-far`)은 `transform`만 바꾼다. 글리치와 깜빡임(`opacity`, `visibility`, `color`를 반복해 바꾸는 키프레임)은 계속 넣지 않는다. 터미널 부팅 애니메이션(`.boot`)은 그대로다.

### D8: 테스트와 확인 방법

Node 테스트(CI에서 돎)는 빌드 결과의 숫자와 규칙 구조를 보고, 실제 브라우저에서만 알 수 있는 것은 로컬 전용 레이아웃 검사(`tools/layout-check.sh`)에 더한다.

CSS를 읽을 때는 정규식 `/([^{}]+)\{([^{}]*)\}/g`로 가장 안쪽 규칙(선택자, 본문)을 뽑는다. `[^{}]+`가 `{`를 넘지 못하므로 `@media`·`@keyframes` 안의 규칙도 자기 선택자(`.dots::before`, `to` 등)로 잡힌다. 선택자는 공백을 한 칸으로 줄여 비교한다. 파일은 기존 픽스처의 `site.read(<dist 안 경로>)`로 읽는다.

- `tests/site.test.mjs`의 `css: prefers-reduced-motion turns the animation off` 테스트에서 `assert.doesNotMatch(css, /animation[^;]*\binfinite\b/)`를 지우고, 대신 다음을 검사한다.
  - 본문에 `infinite`가 든 규칙의 선택자는 `.floor-row` 또는 `.dots::before, .dots::after`뿐이다(D7). 본문(`.shell` 아래) 요소에 반복 애니메이션이 없다는 spec 시나리오 "본문은 그대로"를 이 검사가 맡는다.
  - 움직임 줄이기 블록(기존 정규식으로 찾은 블록)의 선택자 목록에 `.boot`, `.floor-row`, `.dots::before`, `.dots::after`가 모두 있고, 블록의 시작 위치가 `css.lastIndexOf(".floor-row-12")`보다 뒤다(D6).
  - `/@keyframes\s+(floor-row-\d+|dots-near|dots-far)\s*\{([\s\S]*?\}\s*)\}/g`로 찾은 반복 키프레임마다, 안쪽 선언의 속성 이름이 모두 `transform`이다(D7).
- 새 테스트 `css: backdrop loops without a seam`(`tests/site.test.mjs`):
  - `site.read("index.html")`에서 `/class="floor-row floor-row-(\d+)" d="M0 ([\d.]+)H1080"/g`로 선 번호와 y를 읽는다. 13개(k = 0…12)여야 한다.
  - `site.read("assets/styles.css")`에서 `/@keyframes floor-row-(\d+)\s*\{\s*to\s*\{\s*transform:\s*translateY\(([\d.]+)px\);\s*\}\s*\}/g`로 d를 읽는다. k마다 하나씩 있고, `.floor-row-<k>` 규칙의 본문이 `animation-name: floor-row-<k>;`다.
  - k ≥ 1에서 `|y_k + d_k − y_{k−1}| < 0.001`, 그리고 `y_0 + d_0 > 540`(D2, D3). k ≥ 1에서 `y_{k−1} / y_k`가 1.39와 1.41 사이다(D3 곡선이 공비 1.4를 전제하므로).
  - `.dots::after`의 `background-size`가 `48px 48px`(900px 미만)와 `64px 64px`(900px 이상)이고 `dots-near` 이동 거리 192가 두 값의 배수인지, `.dots::before`의 `72px 72px`·`96px 96px`와 `dots-far` 288도 같은 관계인지 본다(D5).
- `tests/assets.test.mjs`에 `src/icons/grid.svg` 검사를 더한다: `M540 0L<x> 540` 경로 15개의 x가 −1200부터 2160까지 240 간격이고, `<path d="M0 0H1080"/>`이 `mask=` 그룹보다 앞(바깥)에 있으며, `floor-row` 경로 13개가 모두 `<g mask="url(#floor-mask)">` 그룹 안에 있다(D2, D4). 기존 viewBox·팔레트 검사는 그대로 통과해야 한다(RF5).
- `tests/layout/harness.html`에 배경 검사를 더하고 `tools/layout-check.sh`가 결과를 출력·판정하게 한다. 하니스는 이미 같은 출처 iframe으로 페이지를 열므로 안을 읽을 수 있다.
  - 이음매: 1280px 메인 페이지 iframe에서 `.floor-row` 요소마다 `el.getAnimations()[0]`을 `pause()`하고 `currentTime`을 0과 1999로 바꿔 가며 `getBoundingClientRect().top`을 잰다. k ≥ 1에서 1999ms의 선 k 위치와 0ms의 선 k−1 위치 차가 0.5px 이하이면 통과다. 화면 배율이 실제로 사용자 단위로 적용되는지를 이 검사가 확인한다(D3).
  - 움직임 줄이기: 세 페이지의 1280px iframe마다 `matchMedia("(prefers-reduced-motion: reduce)").matches`와, 모든 `.floor-row` 및 `.dots`의 `::before`·`::after` 계산된 `animationName`을 잰다. 움직임 줄이기가 켜져 있으면 모두 `none`, 꺼져 있으면 모두 `none`이 아니어야 통과다. 켠 상태는 `CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh`로 돌린다(D6).
  - 기존 가로 스크롤 검사(360, 390, 1280px, 세 페이지)는 그대로이며, 커진 가상 요소와 움직이는 선이 스크롤을 만들지 않는지 이 검사로 본다(spec 시나리오 "본문은 그대로", RF4).
- 레이아웃 검사는 CI에서 돌지 않는다(지금과 같음). 구현 단계에서 두 번(기본, 움직임 줄이기) 돌리고 결과를 verification.md에 남긴다.

## Impact Map

| Entry point | State touched | Relation to this change | Action | Decisions |
|---|---|---|---|---|
| HTTP GET `/` (GitHub Pages, `dist/index.html`) | 읽기: `assets/styles.css`, 인라인 `grid.svg` | 배경 도트와 격자가 움직인다 | CSS와 SVG만 바꾼다. `render.mjs`의 `backdrop()` 마크업은 그대로 | D1, D2, D3, D4, D5, D6 |
| HTTP GET `/lineup/` (`dist/lineup/index.html`) | 읽기: 같은 CSS와 인라인 `grid.svg` | 같은 배경이라 같이 움직인다 | 위와 같음 | D1, D2, D3, D4, D5, D6 |
| HTTP GET `/timetable/` (`dist/timetable/index.html`) | 읽기: 같은 CSS와 인라인 `grid.svg` | 같은 배경이라 같이 움직인다 | 위와 같음 | D1, D2, D3, D4, D5, D6 |
| `node tools/build.mjs` (CI의 Build 단계, 로컬 빌드) | 읽기: `src/icons/grid.svg`, `src/styles.css` / 쓰기: `dist/` | 새 SVG를 인라인하고 새 CSS를 복사한다 | 코드 변경 없음 | — |
| `node --test tests/*.test.mjs` (CI의 Test 단계) | 읽기: `dist/`, `src/icons/grid.svg` | 기존 `infinite` 금지 검사가 실패하게 된다 | 검사를 D8대로 바꾸고 새 검사를 더한다 | D6, D7, D8 |
| `tools/layout-check.sh` (로컬 전용, `tests/layout/harness.html`을 연다) | 읽기: `dist/` | 가상 요소가 커져도 가로 스크롤이 없어야 하고, 브라우저에서만 볼 수 있는 이음매·움직임 줄이기 확인이 필요하다 | 하니스에 배경 검사를 더하고, 기본과 움직임 줄이기 두 번 실행 | D5, D6, D8 |
| `tools/render-og.sh` (로컬 전용) | 읽기: `tools/og-card.html` / 쓰기: `src/og-image.png` | `og-card.html`은 자체 `.dots` CSS를 가져 이 변경과 무관하다 | 없음 | — |

How found: `grep -rn "dots\|floor\|grid.svg\|frame-corner" src tools tests .github`로 배경을 읽는 곳을 찾았다. `tools/build.mjs:24`가 `src/icons/grid.svg`를 `svgs.grid`로 읽고, `src/render.mjs`의 `backdrop()`이 `ctx.svgs.grid`를 `.floor` 안에 넣으며, `page()`가 세 `render*` 함수 모두에서 `backdrop()`을 부른다. `grep -rn "animation\|infinite\|reduced-motion" src tests tools`로 애니메이션 규칙과 검사 위치(`src/styles.css`의 boot 블록과 맨 끝 미디어 쿼리, `tests/site.test.mjs`의 reduced-motion 테스트)를 찾았다. `tools/og-card.html`의 `.dots`는 같은 이름이지만 별도 파일의 자체 CSS다. `.github/workflows/pages.yml`에서 CI가 Test 다음 Build를 돌리는 것을 확인했다.

## Reuse Map

| Existing code | How it is reused |
|---|---|
| `src/render.mjs`의 `backdrop()` | `.dots`, `.floor` 마크업을 그대로 쓴다. 도트 두 겹은 CSS 가상 요소로 만들어 HTML을 바꾸지 않는다 |
| `src/icons/grid.svg`의 방사선 15개와 지평선 경로 | 새 SVG에 그대로 옮긴다(D2) |
| `src/styles.css`의 색 토큰 `--outline-variant`, `--surface-container-high`와 현재 도트 타일 크기·위치 값 | 두 가상 요소의 도트 색과 위치에 그대로 쓴다(D5) |
| `src/styles.css` 맨 끝의 `@media (prefers-reduced-motion: reduce)` 블록 | 선택자만 넓힌다(D6) |
| `tests/helpers.mjs`의 `allowedColors`, `disallowedHex`, `colorRuleViolations`와 `tests/site.test.mjs`의 빌드 픽스처(`site.read`) | 새 SVG와 CSS의 색 검사, 새 테스트의 파일 읽기에 쓴다(D8) |
| `tools/layout-check.sh`와 `tests/layout/harness.html` | 가로 스크롤 확인은 그대로 쓰고, 같은 iframe 로딩(`load()`)과 결과 출력 방식에 배경 검사를 덧붙인다(D8) |

## Risks / Trade-offs

- [iOS Safari에서 SVG 요소의 CSS `transform` 애니메이션이 다르게 그려질 수 있다. 로컬 확인은 Chrome뿐이다] → 변수와 3D를 쓰지 않는 가장 기본적인 `translateY`만 쓴다. 지원되지 않아도 선이 제자리에 멈출 뿐 깨지지 않는다. 배포 뒤 iPhone 카카오톡에서 한 번 열어 보도록 사용자에게 요청한다.
- [Chrome은 SVG 안의 `transform` 애니메이션을 합성 단계가 아닌 메인 스레드에서 다시 그려, 휴대폰 배터리를 더 쓴다] → 다시 그리는 범위가 화면 아래쪽 바닥(320–420px 높이)뿐이고 선 13개다. 도트는 합성 단계에서만 움직인다.
- [도트 가상 요소가 화면보다 192px, 288px 길어 합성 레이어 메모리가 는다] → 최소공배수 이동 거리 중 가장 짧은 값을 골랐다. 576px 하나로 맞추는 방식보다 작다.
- [등비 배치는 실제 원근과 달라 바닥 아래쪽 칸이 조금 성기다] → 시제품에서 지금 격자와 비슷한 밀도로 보였다. 이음매 없는 반복을 위해 받아들인다.
- [`cubic-bezier`는 지수 곡선의 근사라 주기 경계의 속도 차이가 남는다] → 양 끝 기울기를 맞췄으므로 경계 속도는 같고, 중간 위치 오차도 1% 미만이다.
- [지난 change D11의 결정을 뒤집는다] → D7에 새 규칙을 적고, 테스트가 반복 애니메이션을 배경 선택자로 묶어 둔다.

## Review Focus

- RF1: 격자 한 주기(2초)가 끝나 처음 배치로 돌아가는 순간 → 화면의 가로선이 같은 자리에 있어 튀거나 한꺼번에 사라져 보이지 않는다
- RF2: 휴대폰을 돌리거나 창 너비가 900px를 넘나들어 도트 타일 크기가 바뀐 상태 → 도트 흐름이 주기마다 튀지 않는다
- RF3: 움직임 줄이기 설정 → 선마다 있는 `.floor-row-<k>` 규칙이 `animation: none`을 덮어쓰지 않아 격자와 도트가 모두 멈춘다
- RF4: 화면 너비 360px 휴대폰에서 커진 도트 가상 요소와 움직이는 가로선 → 가로 스크롤이 생기지 않고 본문 위로 배경이 올라오지 않는다
- RF5: 새 SVG의 마스크와 그라디언트 → 허용 팔레트 밖의 색이나 색 함수가 들어가지 않는다
