# Tasks

## Global Constraints

- Node.js: CI는 Node 22(`.github/workflows/pages.yml`), 로컬은 Node 18 이상. 빌드와 테스트는 Node 내장 모듈과 `node:test`만 쓰고 npm 패키지를 더하지 않는다.
- 전체 테스트는 `node --test tests/*.test.mjs`, 빌드는 `node tools/build.mjs`로 돌린다. 각 그룹을 마칠 때 둘 다 통과해야 한다.
- 페이지에 `<script>`를 넣지 않는다. 표시 텍스트는 영어만 쓴다.
- 색은 허용 팔레트의 hex 값만 쓴다(`tests/helpers.mjs`의 `allowedColors`). `rgb()` 같은 색 함수와 색 이름을 쓰지 않는다.
- 갈무리 글꼴은 `https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css` 한 URL로만 불러온다. 사이트(`src/render.mjs`)와 미리보기 카드(`tools/og-card.html`)의 버전이 같아야 한다.
- `visual/ILPAK_template.svg`와 `design/stitch/` 아래 파일은 고치지 않는다. 템플릿은 색 허용 목록의 출처다.
- 브라우저 확인은 로컬 Chrome(`/Applications/Google Chrome.app`)으로 한다. 확인용 임시 파일은 scratchpad에 두고 커밋하지 않는다.

## 1. 새 로고

- [x] 1.1 `/Users/user/Downloads/2026_b_logo.svg`를 `visual/2026_b_logo.svg`로 바이트 그대로 복사한다. 원본이 없으면 멈추고 사용자에게 묻는다. 증명: `cmp /Users/user/Downloads/2026_b_logo.svg visual/2026_b_logo.svg`가 아무것도 출력하지 않고, 파일 크기가 18,143바이트다 (implements: D1)
- [x] 1.2 `tests/assets.test.mjs`를 먼저 고친다(design D8). `SVGS`의 `src/wordmark.svg` viewBox를 `"0 0 2082 472"`로 바꾸고, 템플릿 `#pixel_wordmark`와 비교하던 두 테스트를 지운다. 그 자리에 세 테스트를 넣는다: "wordmark shapes are the source logo's shapes, in order"(두 파일의 `transform`, `d`, `rect`의 `x y width height`를 문서 순서대로 비교), "wordmark colors are the source colors mapped to the palette"(원본 `fill:rgb(…)`를 D2 표로 바꾼 배열이 정리본 `fill="#…"` 배열과 같고, 표에 없는 색이 있으면 실패), "wordmark root is decorative and inline-safe"(`<?xml`, `<!DOCTYPE`, `style=` 없음, 루트에 `aria-hidden="true"`와 `focusable="false"`, `shape-rendering="crispEdges"` 정확히 두 번). 실패를 확인한 뒤 design D1의 다섯 규칙과 D2의 색 표대로 `src/wordmark.svg`를 원본 정리본으로 바꾼다. 증명: `node --test tests/assets.test.mjs` 통과(기존 viewBox·팔레트 반복문 포함) (implements: D1, D2, D8; pins: RF4)
- [x] 1.3 `src/styles.css`의 `.wordmark { width: 88%; margin: 0; }`에서 너비만 `100%`로 바꾼다(design D3). `<h1>`의 숨김 텍스트와 `<title>`은 그대로 둔다. 증명: `node --test tests/*.test.mjs`(기존 "main: `<h1>` and `<title>` carry the event name" 포함)와 `node tools/build.mjs` 통과 (implements: D3)

## 2. 제목 글꼴

- [x] 2.1 `tests/site.test.mjs`에 "fonts: Galmuri7 from the pinned CDN, no Space Mono"를 먼저 더한다: `src/render.mjs`에서 `GALMURI_CSS_URL`을 import하고, 세 페이지 HTML에 `<link rel="stylesheet" href="${GALMURI_CSS_URL}">`가 문자 그대로 있으며 `dist/` 전체에 `Space Mono`와 `Space+Mono`가 없는지 본다. 실패를 확인한 뒤 `src/render.mjs`를 design D4대로 바꾼다: `export const GALMURI_CSS_URL = "https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css"`, `FONTS_URL`에서 Space Mono 제거, `head()`의 Google Fonts 스타일시트 줄과 사이트 CSS 줄 사이에 jsDelivr preconnect와 갈무리 스타일시트 두 줄 추가. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과 (implements: D4, D8)
- [x] 2.2 `tests/site.test.mjs`에 "css: title rules use Galmuri7 at whole-pixel sizes"를 먼저 더한다(design D8의 대상 규칙과 판정 조건 그대로, `cssRules()`와 `splitMedia()` 재사용). 실패를 확인한 뒤 `src/styles.css`를 design D5대로 바꾼다: `--font-display`를 `"Galmuri7", "DejaVu Sans Mono", Menlo, monospace`로, D5 표의 일곱 규칙(`.date`, `.time-venue`, `.banner`, `.lock-mark`, `.window-lock .lock-mark`, `.page-title`, `.card-name`)과 900px `@media` 안 `.page-subtitle`의 크기·줄 높이·자간·굵기를 표대로 바꾸고, `.date`의 `clamp()`를 40px/48px로 바꾼 뒤 900px `@media` 블록 바로 뒤에 `@media (min-width: 1024px) { .date { font-size: 48px; line-height: 56px; } }`를 둔다. 900px 미만 `.page-subtitle` 기본 규칙과 표에 없는 속성은 건드리지 않는다. 증명: `node --test tests/*.test.mjs`와 `node tools/build.mjs` 통과 (implements: D5, D8; pins: RF1, RF2)

## 3. 미리보기 카드와 가이드

- [x] 3.1 `tests/assets.test.mjs`에 "og-card carries the same logo and font"를 먼저 더한다: `tools/og-card.html`에 `src/wordmark.svg` 내용(trim)이 그대로 있고, `GALMURI_CSS_URL` 문자열이 있으며, `Space Mono`와 `fonts.googleapis.com`이 없다. 실패를 확인한 뒤 `tools/og-card.html`을 design D6대로 고친다: 맨 위 주석, 글꼴 링크 교체, `.card` 글꼴과 굵기 400, `.wordmark` 너비 720px, `.date` 64px/72px 자간 0, `.line` 32px/40px 자간 0, 인라인 SVG를 `src/wordmark.svg` 내용으로 교체. 그다음 `sh tools/render-og.sh`로 `src/og-image.png`를 다시 찍고, PNG를 열어 새 로고와 갈무리7 날짜·시간·장소가 보이는지 확인한다(대체 글꼴로 찍혔으면 최대 세 번 다시 실행, 그래도 안 되면 멈추고 알린다). 증명: `node --test tests/assets.test.mjs` 통과(기존 1200×630 PNG 검사 포함), 확인한 PNG 관찰 내용을 verification.md에 적는다 (implements: D6, D8; pins: RF5)
- [x] 3.2 `visual/ILPAK_Visual_Guide.md` 3절의 `- 로고:` 줄과 `- 날짜/행동 유도:` 줄을 design D7의 문장으로 바꾼다. 다른 줄은 고치지 않는다. 증명: `grep -n -E 'Space Mono|2026_b_logo|Galmuri7' visual/ILPAK_Visual_Guide.md`에서 Space Mono가 나오지 않고 새 두 줄이 나온다 (implements: D7)

## 4. 브라우저 확인

- [x] 4.1 `tests/layout/harness.html`과 `tools/layout-check.sh`를 design D8대로 고친다: `WIDTHS`를 `[360, 390, 900, 1024, 1280]`로, `measure()`에 `dateLines`(`HOOKS.date` 요소를 `Range.selectNodeContents()`로 감싸 `getClientRects()`의 서로 다른 `top` 수, 날짜 요소가 없으면 `null`)를 더하고, `pass`에 "`fontsLoaded`에 `Galmuri7`이 있는 메인 결과는 모두 `dateLines === 1`" 조건을 더한다. `layout-check.sh`는 `dateLines`가 있으면 결과 줄 끝에 ` date: N line(s)`를 붙이고, 머리 주석의 글꼴 차단 예시에 `MAP cdn.jsdelivr.net ~NOTFOUND`를 더한다. 증명: `node tools/build.mjs` 뒤 `sh tools/layout-check.sh`가 `PASS`와 `fonts loaded:`에 `Galmuri7`을 출력하고, `CHROME_FLAGS='--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND,MAP fonts.gstatic.com ~NOTFOUND,MAP cdn.jsdelivr.net ~NOTFOUND' sh tools/layout-check.sh`도 `PASS`를 출력한다. 두 실행 모두 다섯 너비 세 페이지에서 가로 스크롤이 없다 (implements: D5, D8; pins: RF3)
- [x] 4.2 눈으로 확인한다. 빌드 결과를 로컬 서버로 띄워 headless Chrome으로 메인·라인업·타임테이블을 360px과 1280px에서 찍는다. 새 로고가 `<h1>` 자리에 보이고 윗줄이 `#D5FFE0`, `Re:LIVE`가 `#70FF9D`인지, 날짜·시간·장소·배너·`[???]`·페이지 제목이 갈무리7로 번지지 않고 보이는지, 슬로건·터미널·창 목록·푸터는 IBM Plex Mono 그대로인지, 겹치거나 잘린 곳이 없는지 본다. 증명: 스크린숏 경로와 관찰 결과를 verification.md에 적는다 (implements: D3, D5)
