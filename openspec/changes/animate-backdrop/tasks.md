# Tasks

## Global Constraints

- Node.js: CI는 Node 22(`.github/workflows/pages.yml`), 로컬은 Node 18 이상. 빌드와 테스트는 Node 내장 모듈과 `node:test`만 쓰고 npm 패키지를 더하지 않는다.
- 전체 테스트는 `node --test tests/*.test.mjs`, 빌드는 `node tools/build.mjs`로 돌린다. 각 그룹을 마칠 때 둘 다 통과해야 한다.
- 페이지에 `<script>`를 넣지 않는다. 움직임은 CSS 애니메이션만으로 만든다.
- 색은 허용 팔레트의 hex 값만 쓴다(`tests/helpers.mjs`의 `allowedColors`). `rgba()` 같은 색 함수와 색 이름을 쓰지 않는다. 반투명은 `opacity` 계열로만 낸다.
- `@keyframes` 안에서 `var()`를 쓰지 않는다(design D3: WebKit 버그). 반복 애니메이션은 `transform`만 바꾼다.
- `src/styles.css`의 `@media (prefers-reduced-motion: reduce)` 블록은 파일 맨 끝에 두고, 그 안에는 규칙을 하나만 둔다.
- 브라우저 확인은 로컬 Chrome(`/Applications/Google Chrome.app`)으로 한다. 확인용 임시 파일은 scratchpad에 두고 커밋하지 않는다.

## 1. 바닥 격자 가로선

- [x] 1.1 `tests/assets.test.mjs`에 `src/icons/grid.svg` 구조 테스트를 먼저 더한다: `M540 0L<x> 540` 경로 15개의 x가 −1200부터 2160까지 240 간격, `<path d="M0 0H1080"/>`이 `mask=` 그룹 바깥(앞), `class="floor-row floor-row-<k>"` 경로 13개가 모두 `<g mask="url(#floor-mask)">` 안. 실패를 확인한 뒤 `src/icons/grid.svg`를 design D2의 구조로 다시 쓴다: 가로선 8개를 지우고, `<defs>`에 `linearGradient#floor-fade`(userSpaceOnUse, y 0→150, `#030E0A`→`#D5FFE0`)와 `mask#floor-mask`(userSpaceOnUse, 0 0 1080 540)를 두고, D2 표의 y 13개로 `floor-row` 경로를 마스크 그룹 안에 둔다. 루트 `<svg>` 속성과 방사선·지평선 경로는 그대로다. 증명: `node --test tests/assets.test.mjs` 통과(기존 viewBox·팔레트 검사 포함) (implements: D2, D4, D8; pins: RF5)
- [x] 1.2 `tests/site.test.mjs`를 먼저 고친다. (a) `css: prefers-reduced-motion turns the animation off`에서 `infinite` 금지 검사를 지우고 design D8의 세 검사를 넣는다: `infinite`가 든 규칙의 선택자는 `.floor-row` 또는 `.dots::before, .dots::after`뿐, 움직임 줄이기 블록 선택자 목록에 `.boot`·`.floor-row`·`.dots::before`·`.dots::after`가 모두 있고 블록이 `css.lastIndexOf(".floor-row-12")`보다 뒤, 반복 키프레임(`floor-row-*`, `dots-near`, `dots-far`)의 선언은 모두 `transform`. (b) 새 테스트 `css: backdrop loops without a seam`의 격자 부분: 빌드된 `index.html`에서 선 13개의 y, `assets/styles.css`에서 `@keyframes floor-row-<k>`의 `translateY` 값과 `.floor-row-<k> { animation-name: floor-row-<k>; }`를 읽어 k ≥ 1에서 `|y_k + d_k − y_{k−1}| < 0.001`, `y_0 + d_0 > 540`, `1.39 < y_{k−1}/y_k < 1.41`을 검사한다. 실패를 확인한 뒤 `src/styles.css`의 backdrop 구역에 `.floor-row`(2s, `cubic-bezier(0.333, 0.28, 0.667, 0.607)`, `infinite`)와 선마다 `.floor-row-<k>` 규칙·`@keyframes floor-row-<k> { to { transform: translateY(<d_k>px); } }`(D2 표의 d)를 더하고, 맨 끝 움직임 줄이기 블록의 선택자를 `.boot, .floor-row, .dots::before, .dots::after`로 넓힌다. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과 (implements: D1, D3, D6, D7, D8; pins: RF1, RF3)

## 2. 배경 도트 흐름

- [x] 2.1 `tests/site.test.mjs`의 `css: backdrop loops without a seam`에 도트 부분을 먼저 더한다: `.dots::after`의 `background-size`가 `48px 48px`(900px 미만)·`64px 64px`(900px 이상)이고 `@keyframes dots-near`의 이동 거리 192px가 두 타일의 배수, `.dots::before`의 `72px 72px`·`96px 96px`와 `@keyframes dots-far`의 288px도 같은 관계. 실패를 확인한 뒤 `src/styles.css`를 design D5대로 바꾼다: `.dots`에서 배경 세 속성을 빼고 `overflow: hidden`을 더하고, 공통 규칙 `.dots::before, .dots::after`(content, absolute, top/right/left 0, linear, infinite, `will-change: transform`), 뒤 겹 `.dots::before`(`var(--surface-container-high)`, 72px, `31px 41px`, `bottom: -288px`, `dots-far` 216s), 앞 겹 `.dots::after`(`var(--outline-variant)`, 48px, `8px 14px`, `bottom: -192px`, `dots-near` 96s), 두 키프레임을 둔다. 900px 이상 미디어 쿼리의 `.dots` 규칙은 두 가상 요소의 `background-size`(96px, 64px)와 `background-position`(`44px 52px`, `12px 18px`) 규칙으로 바꾼다. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과 (implements: D1, D5, D8; pins: RF2)

## 3. 브라우저 확인

- [x] 3.1 `tests/layout/harness.html`에 배경 검사를 더하고 `tools/layout-check.sh`가 그 결과를 출력하고 통과 조건에 넣게 한다(design D8). 이음매: 1280px 메인 iframe에서 `.floor-row`마다 `getAnimations()[0]`을 멈추고 `currentTime` 0과 1999에서 `getBoundingClientRect().top`을 재어, k ≥ 1에서 1999ms의 선 k와 0ms의 선 k−1의 차가 0.5px 이하. 움직임 줄이기: 세 페이지 1280px iframe에서 `matchMedia("(prefers-reduced-motion: reduce)").matches`와 `.floor-row`·`.dots::before`·`.dots::after`의 계산된 `animationName`을 재어, 켜져 있으면 모두 `none`, 꺼져 있으면 모두 `none`이 아님. 증명: `node tools/build.mjs` 뒤 `tools/layout-check.sh`와 `CHROME_FLAGS=--force-prefers-reduced-motion tools/layout-check.sh`가 둘 다 `PASS`를 출력하고, 360·390·1280px 세 페이지에서 가로 스크롤이 없다 (implements: D3, D6, D8; pins: RF1, RF3, RF4)
- [x] 3.2 눈으로 확인한다. 빌드 결과를 scratchpad에 복사하고, 확인용 HTML에서 `.floor-row`와 두 도트 가상 요소에 `animation-play-state: paused`와 음수 `animation-delay`(0s, 1s, 1.999s)를 걸어 1280×900으로 찍는다. 가로선이 선명하고(번짐 없음), 지평선 쪽이 흐리며, 0s와 1.999s의 배치가 같고, 도트 두 겹이 보이는지(앞 겹 `#38754D` 도트가 위) 확인한다. 세 페이지 모두 본문이 그대로인지도 본다. 증명: 스크린숏 경로와 관찰 결과를 verification.md에 적는다 (implements: D1, D2, D4, D5)
