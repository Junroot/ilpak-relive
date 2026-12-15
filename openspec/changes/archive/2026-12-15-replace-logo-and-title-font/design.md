# Design

## Context

- 메인 페이지 로고는 `src/wordmark.svg`(`viewBox="0 0 660 321"`, 픽셀 `<rect>` 묶음)다. `tools/build.mjs`의 `SVGS.wordmark`가 이 파일을 읽어 `src/render.mjs` `renderMain()`의 `<h1 class="wordmark">` 안에 인라인으로 넣는다(`src/render.mjs:234`). 같은 `<h1>`에 시각적으로 숨긴 `ILPAK RE:LIVE 2026`이 있다. 이 구조는 `add-event-info-page` 설계 D7에서 정했고, `tests/assets.test.mjs`는 이 파일이 `visual/ILPAK_template.svg`의 `#pixel_wordmark`와 좌표까지 같은지 검사한다.
- 새 로고 원본 `2026_b_logo.svg`(사용자가 준 파일, Affinity에서 내보냄)는 `viewBox="0 0 2082 472"`이고, 그린 영역이 viewBox를 정확히 채운다(Chrome `getBBox()` 결과 `0 0 2081.1 471.6`). 윗줄 `ILPAK Year-End Party 2026`은 고정폭 윤곽 글자 22개 도형(`path` 21개, `rect` 1개)이고 색은 `fill:rgb(143,228,200)`(`#8FE4C8`)이다. 아랫줄 `Re:LIVE`는 픽셀 블록 도형 7개이고 색은 `fill:rgb(111,255,157)`(`#6FFF9D`)이다. 색은 모두 `style` 속성 안의 `rgb()`로 적혀 있고, 루트에 `<?xml?>` 선언, `<!DOCTYPE>`, `width="100%" height="100%"`, `xmlns:affinity`가 있다.
- 사이트 색 검사(`tests/helpers.mjs`의 `allowedColors`, `disallowedHex`, `colorRuleViolations`)는 가이드 5색과 템플릿 SVG 색만 허용하고 `rgb(` 같은 색 함수를 금지한다. 원본의 두 색 모두 허용 목록에 없다.
- 제목 글자는 CSS 변수 `--font-display: "Space Mono", …`(`src/styles.css:29`)를 쓰는 일곱 규칙이다: `.lock-mark`, `.date`, `.time-venue`, `.banner`, `.page-title`, `.card-name`, 그리고 900px 이상 `@media` 안의 `.page-subtitle`. 모두 `font-weight: 700`이다. 글꼴은 `src/render.mjs`의 `FONTS_URL`(Google Fonts: IBM Plex Mono 400–700, Space Mono 700)로 불러온다.
- 갈무리7(Galmuri7)은 SIL OFL 1.1 픽셀 글꼴이다. 기본 크기는 8px이고, 8px에서 대문자 높이가 7px(Chrome canvas `actualBoundingBoxAscent` 측정값)이다. 굵기는 400 하나뿐이다. 영문 대소문자·숫자·`: / [ ] ? . -`가 모두 있다(headless Chrome 렌더링으로 확인). jsDelivr의 `https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css`가 HTTP 200과 `access-control-allow-origin: *`로 응답하고, 이 CSS 안의 Galmuri7 `@font-face`는 `font-display: swap`, `src: local('Galmuri7 Regular'), url('./Galmuri7.woff2'), url('./Galmuri7.ttf')`이다. `Galmuri7.woff2`는 316,356바이트다.
- 링크 미리보기 이미지 `src/og-image.png`는 `tools/og-card.html`을 `tools/render-og.sh`(로컬 headless Chrome)로 찍은 결과를 커밋한 것이다. 카드에는 옛 워드마크 SVG가 인라인으로 복사되어 있고, 글꼴은 Google Fonts의 Space Mono 700이다. CI는 카드를 다시 찍지 않는다.
- 비주얼 가이드 `visual/ILPAK_Visual_Guide.md` 3절은 로고를 "`ILPAK` / `RE:LIVE` / `2026` 세 줄", 날짜·행동 유도 글꼴을 "Space Mono Bold 계열"로 적고 있다.

## Goals / Non-Goals

**Goals:**

- 메인 `<h1>` 로고를 새 로고로 바꾸되, 도형 좌표는 원본 그대로 두고 색만 팔레트에 맞춘다.
- Space Mono를 쓰던 제목 글자 전부를 갈무리7로 바꾸고, 픽셀이 번지지 않는 크기·자간·굵기로 맞춘다.
- 링크 미리보기 이미지와 비주얼 가이드를 새 로고·글꼴과 맞춘다.
- 로고 원본, 정리본, 미리보기 카드가 서로 어긋나면 테스트가 잡게 한다.

**Non-Goals:**

- IBM Plex Mono로 쓰는 본문·슬로건·부제·푸터·터미널·창 글자는 바꾸지 않는다.
- 카피, 페이지 구조, 잠금·공개 규칙, 색 허용 목록, 배경 애니메이션은 바꾸지 않는다.
- 갈무리7 파일을 저장소에 넣거나 글리프를 잘라 내지(서브셋) 않는다.
- `design/stitch/DESIGN.md`는 Stitch에 넣었던 당시 규칙의 기록이라 고치지 않는다.
- 파비콘이나 다른 로고 변형은 만들지 않는다.

## Decisions

### D1: 로고 원본 보관과 인라인용 정리본

원본은 `visual/2026_b_logo.svg`로 바이트 그대로 복사해 둔다(출처: `/Users/user/Downloads/2026_b_logo.svg`, 18,143바이트). 구현의 첫 작업이 이 복사이고, 파일이 없으면 진행하지 않고 사용자에게 묻는다. 이후 작업은 저장소 안의 `visual/2026_b_logo.svg`만 읽는다.

원본의 구성(직접 확인한 내용): 루트 `<svg>` 하나, `<g>` 37개, `<path>` 28개, `<rect>` 1개. 도형의 `style`에는 `fill:rgb(…)`와 `fill-rule:nonzero`만 있다. 루트 `style`은 `fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;`이다. `stroke`, `opacity`, `class`, `id`, `<defs>`, 그라디언트, 글자(`<text>`)는 없다. 따라서 아래 규칙이 원본의 모든 속성을 다룬다.

사이트가 쓰는 `src/wordmark.svg`는 이 원본을 다음 규칙으로만 바꾼 정리본이다. 손으로 고치든 짧은 스크립트로 바꾸든 상관없고, D8의 원본 비교 테스트가 판정한다.

1. `<?xml …?>` 선언과 `<!DOCTYPE …>`를 지운다. HTML 본문 안에 인라인으로 들어가는 파일이라 두 줄은 문법 오류가 된다.
2. 루트를 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2082 472" aria-hidden="true" focusable="false">`로 바꾼다. `width`, `height`, `version`, `xmlns:xlink`, `xml:space`, `xmlns:affinity`, 루트 `style`은 지운다. 크기는 CSS가 정한다(D3).
3. 모든 `path`·`rect`의 `style="fill:rgb(…);fill-rule:nonzero;"`를 `fill="#…"` 속성 하나로 바꾼다. 색은 D2의 표를 따른다. 루트 `style`의 `fill-rule:evenodd`도 함께 지우므로 모든 도형이 SVG 기본값 `nonzero`로 그려져, 원본과 결과가 같다.
4. `Re:LIVE` 픽셀 블록을 담은 두 묶음, 즉 `transform="matrix(2.057101,0,0,1.667623,-949.373383,-4301.295468)"`인 `<g>`와 `transform="matrix(1.568154,0,0,1.667623,-644.070117,-4301.295468)"`인 `<g>`에 `shape-rendering="crispEdges"`를 붙인다. 옛 워드마크처럼 블록 가장자리를 또렷하게 하려는 것이다. 곡선이 있는 윗줄 글자에는 붙이지 않는다. 계단처럼 깨지기 때문이다.
5. 그 밖의 모든 `<g transform>`과 `path`의 `d`, `rect`의 `x y width height`는 문자 하나 바꾸지 않고, 순서도 그대로 둔다. 들여쓰기와 빈 줄은 바꿔도 된다.

변환 행렬을 풀어서 좌표를 다시 계산하는 안은 버렸다. 결과가 같다는 것을 증명하기 어렵고, 원본과 비교하는 테스트(D8)가 단순 문자열 비교로 끝나지 않게 된다.

### D2: 로고 색은 팔레트 색으로 바꾼다

사용자 결정에 따라 팔레트 규칙은 그대로 두고 로고 색을 바꾼다.

| 원본 색 | 쓰인 곳 | 바꿀 색 | 이유 |
|---|---|---|---|
| `rgb(111,255,157)` = `#6FFF9D` | `Re:LIVE` 픽셀 블록 7개 | `#70FF9D` | 가이드 토큰 Phosphor Green. 한 단위 차이라 눈으로 구분되지 않는다 |
| `rgb(143,228,200)` = `#8FE4C8` | 윗줄 글자 22개 | `#D5FFE0` | 가이드 토큰 Terminal White. 옛 워드마크의 `2026`과 같은 색이다 |

원본 민트색을 허용 목록에 넣는 안과 부제 색 `#91C7A0`을 쓰는 안은 사용자가 고르지 않았다.

### D3: 로고 크기와 접근성

- `<h1 class="wordmark">` 구조와 숨김 텍스트 `ILPAK RE:LIVE 2026`은 그대로 둔다. `<title>`도 그대로다. 로고가 화면에 보이는 문구(`ILPAK Year-End Party 2026`, `Re:LIVE`)와 숨김 텍스트가 다르지만, spec이 `<h1>`의 행사명을 `ILPAK RE:LIVE 2026`으로 정하고 있다.
- `.wordmark`의 너비를 88%에서 100%로 바꾼다. 지금 `src/styles.css`에서 로고 크기를 정하는 규칙은 `.wordmark { width: 88%; margin: 0; }`와 `.wordmark svg { width: 100%; height: auto; }` 두 개뿐이고, `@media` 안의 재정의나 `max-width`는 없다. 앞 규칙의 `88%`만 `100%`로 바꾼다. 새 로고는 가로세로 비율이 약 4.4:1로 옛 로고(약 2.1:1)보다 납작해서, 윗줄 글자가 작아지기 때문이다. 너비 360px 화면에서 로고는 328×74px쯤이고 윗줄 대문자 높이는 약 11px이다. 1280px에서는 왼쪽 열 너비 약 411px을 다 쓰고 대문자 높이는 약 14px이다. `.wordmark svg { width: 100%; height: auto; }`는 그대로 둔다.
- 메인 카드 정렬(휴대폰 가운데, 데스크톱 왼쪽)은 바꾸지 않는다.

### D4: 갈무리7은 버전을 고정한 jsDelivr CSS로 불러온다

- `src/render.mjs`에 `export const GALMURI_CSS_URL = "https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css";`를 둔다.
- 지금 `head()`의 글꼴·CSS 부분은 다음 네 줄이다.
  ```
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${esc(FONTS_URL)}">
  <link rel="stylesheet" href="${esc(`${ctx.root}assets/styles.css`)}">
  ```
  셋째 줄과 넷째 줄 사이에 `<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>`과 `<link rel="stylesheet" href="${esc(GALMURI_CSS_URL)}">` 두 줄을 이 순서로 넣는다. 사이트 CSS가 마지막에 오는 순서는 그대로다. URL에는 `escapeHtml`이 바꾸는 글자가 없어서, 결과 HTML에는 `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css">`가 문자 그대로 들어간다.
- `FONTS_URL`에서 Space Mono를 뺀다: `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&display=swap`.
- `galmuri.css`는 갈무리 글꼴 열 가지의 `@font-face`를 모두 선언하지만, 브라우저는 실제로 쓰는 Galmuri7 파일만 내려받는다. 저작권 머리말이 CSS 안에 그대로 남는다.
- 고른 이유: 지금 사이트가 Google Fonts CDN으로 글꼴을 불러오는 방식과 같아서 새 구조가 없다. 버전을 박아 두면 갈무리 새 판이 나와도 사이트 모양이 바뀌지 않는다.
- 버린 안:
  - woff2를 `src/`에 두고 직접 배포하는 안. 316KB 바이너리와 OFL 원문을 저장소에 더해야 하고, 빌드의 `ASSETS` 목록도 늘어난다.
  - 영문 글리프만 잘라 낸 서브셋을 배포하는 안. OFL은 수정본에 예약 이름 "Galmuri"를 쓰지 못하게 해서, 글꼴 이름을 바꿔야 한다.
  - 버전 없는 `galmuri/dist/galmuri.css`. 배포 뒤에 글꼴이 바뀔 수 있다.

### D5: 제목 글꼴 적용 범위와 크기 규칙

`--font-display`를 `"Galmuri7", "DejaVu Sans Mono", Menlo, monospace`로 바꾼다. `font-family: var(--font-display)`를 쓰는 일곱 규칙(Context에 나열)은 그대로 이 변수를 쓰고, 다음 규칙을 따른다.

- **굵기**: `font-weight: 400`. 갈무리7에는 700이 없어서, 700을 두면 브라우저가 가짜 굵기를 만들어 픽셀이 번진다. 글꼴을 불러오지 못하면 대체 고정폭 글꼴도 400으로 보인다.
- **크기**: 8px의 배수(16, 24, 32, 40, 48, 64)만 쓴다. `clamp()`나 `vw`는 쓰지 않는다. 화면 높이가 비슷하게 보이도록 대략 지금 크기의 0.8배를 가까운 8의 배수로 맞췄다. Space Mono의 대문자 높이는 크기의 약 0.7배, 갈무리7은 0.875배라서다.
- **줄 높이**: 크기 + 8px.
- **자간**: `0`. 갈무리7 글자에는 1픽셀 간격이 이미 들어 있고, 0.5px 같은 자간은 글자를 반 픽셀씩 밀어 흐리게 만든다. 예외로 `.banner`는 지금의 넓은 자간 느낌을 살려 글꼴 픽셀 하나만큼(크기 ÷ 8) 준다.

| 규칙 | 지금 (900px 미만) | 바뀐 값 (900px 미만) | 지금 (900px 이상) | 바뀐 값 (900px 이상) |
|---|---|---|---|---|
| `.date` | 36/42, 자간 0.5 | 32/40, 자간 0 | clamp(40px, 5.2vw, 64px)/1.1, 자간 1 | 40/48 (1024px 이상 48/56), 자간 0 |
| `.time-venue` | 18/24, 자간 1 | 16/24, 자간 0 | 22/28, 자간 1.5 | 24/32, 자간 0 |
| `.banner` | 18/24, 자간 2 | 16/24, 자간 2 | 22/28, 자간 3 | 24/32, 자간 3 |
| `.lock-mark` | 18/24, 자간 1 | 16/24, 자간 0 | 22/28, 자간 1.5 | 24/32, 자간 0 |
| `.window-lock .lock-mark` | 36/42, 자간 0.5 | 32/40, 자간 0 | 64/70, 자간 1 | 64/72, 자간 0 |
| `.page-title` | 36/42, 자간 0.5 | 32/40, 자간 0 | 64/70, 자간 1 | 64/72, 자간 0 |
| `.page-subtitle` | (IBM Plex Mono, 바꾸지 않음) | 그대로 | 22/28, 자간 1.5, Space Mono | 24/32, 자간 0, 굵기 400 |
| `.card-name` | 18/24, 자간 1 | 16/24, 자간 0 | 22/28, 자간 1.5 | 24/32, 자간 0 |

(표의 `a/b`는 글자 크기/줄 높이, 단위 px)

표의 각 행이 어디에 쓰이는지:
- `.lock-mark`는 잠금·공개 표시의 기본 규칙이다. 메인 페이지 `LINEUP.EXE` 창(클래스 `window-lineup`)의 `[???]`와 `[N ACTS]`가 이 크기를 쓴다.
- `.window-lock .lock-mark`는 라인업·타임테이블 페이지 본문의 잠금 창(클래스 `window-lock`)에 있는 `[???]`만 키우는 규칙이다. `.lock-mark`가 나오는 곳은 이 두 곳뿐이다.
- `.page-subtitle`의 기본 규칙(900px 미만: IBM Plex Mono, 12px/16px, 굵기 600, 자간 1.5px)은 바꾸지 않는다. 900px `@media` 안의 `.page-subtitle` 규칙이 지금처럼 `font-family: var(--font-display)`로 글꼴을 바꾸고, 그 규칙의 크기·줄 높이·자간·굵기만 표대로 24px, 32px, 0, 400으로 바꾼다.
- 표에 없는 속성(색, 여백, `overflow-wrap`, `text-transform` 등)은 바꾸지 않는다.

대체 글꼴로 보일 때: `.date`에는 `white-space: nowrap`이 없어서, 너비가 모자라면 공백에서 `2026.12.27` / `SUN` 두 줄로 나뉜다. 지금 Space Mono 64px 날짜도 1280px에서 같은 방식으로 줄이 나뉘므로, 대체 글꼴에서의 줄바꿈은 받아들인다. 대체 글꼴(글자당 약 0.6em)에서 가장 긴 조각 `2026.12.27`은 48px에서 약 289px, 40px에서 약 241px로 각 열(388px, 336px)에 들어가므로 가로 스크롤은 생기지 않는다. 글꼴 서버를 막은 레이아웃 검사도 다섯 너비 모두에서 가로 스크롤이 없어야 통과다(D8).

- `.date`의 1024px 단계는 `src/styles.css`에서 900px `@media` 블록 바로 뒤, `prefers-reduced-motion` 블록 앞에 `@media (min-width: 1024px) { .date { font-size: 48px; line-height: 56px; } }`로 둔다. 갈무리7 `2026.12.27 SUN`의 너비는 크기의 7.625배다(8px에서 61px). 900px 화면의 왼쪽 열은 약 336px이라 48px(366px)이면 넘치고 40px(305px)이면 들어간다. 1024px 화면의 왼쪽 열은 약 388px이라 48px가 한 줄에 들어간다.
- 휴대폰(360px, 본문 너비 328px)에서의 너비: 날짜 32px 244px, 시간·장소 16px 한 줄 256px, 배너 16px 자간 포함 228px + 안쪽 여백 32px, 페이지 제목 32px `ARTIST LINEUP` 228px, 메인 창 `[12 ACTS]` 16px 78px(창 안 너비 약 98px). 모두 가로 스크롤 없이 들어간다.
- 시간·장소 줄은 휴대폰에서 한 줄로 들어가게 된다. 줄바꿈 위치를 `//` 뒤로 묶은 기존 `white-space: nowrap` 규칙은 그대로 둬서, 좁아지면 여전히 `//` 뒤에서만 줄이 바뀐다.
- 360px 메인의 날짜·시간·장소 계산 크기는 32, 16, 16px로 spec의 16px 이상 조건을 지킨다.

### D6: 링크 미리보기 카드를 새 로고와 갈무리7로 다시 찍는다

`tools/og-card.html`을 다음처럼 고친 뒤 `sh tools/render-og.sh`로 `src/og-image.png`(1200×630)를 다시 만들어 커밋한다. 스크립트 자체는 바꾸지 않는다.

카드의 짜임새는 그대로 둔다: 배경 그라디언트, 도트, 네 모서리 프레임, `.card`(세로 flex, 가운데 정렬, `gap: 14px`), `.wordmark`의 `margin-bottom: 10px`, 로고 → 날짜 → 시간·장소의 순서. 아래 목록에 적은 값만 바꾼다. 세 덩어리 높이는 약 163 + 72 + 40px에 간격을 더해 330px 안팎이라 630px 안에 가운데로 들어간다.

- Google Fonts `<link>` 두 preconnect와 Space Mono 스타일시트를 지우고, `<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>`과 D4와 같은 URL의 `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css">`를 넣는다.
- `.card`의 글꼴을 `"Galmuri7", "DejaVu Sans Mono", Menlo, monospace`, 굵기 400으로 바꾼다.
- `.wordmark` 너비를 560px에서 720px로 바꾼다. 새 로고는 납작해서 560px이면 윗줄 대문자 높이가 약 19px로 작다. 720px이면 약 25px이고 로고 높이는 약 163px이다.
- `.date`는 64px/72px, 자간 0(너비 약 488px). `.line`은 32px/40px, 자간 0(너비 약 512px). 색은 지금 그대로 `#70FF9D`, `#D5FFE0`이다.
- `<div class="wordmark">` 안의 인라인 SVG를 `src/wordmark.svg` 내용과 정확히 같게(앞뒤 공백 제외) 바꾼다.
- 맨 위 주석을 `<!-- Source of src/og-image.png (design D10; replace-logo-and-title-font D6). Render with tools/render-og.sh; needs network for the fonts. -->`로 바꾼다.
- 다시 찍은 뒤 PNG를 열어 로고, 날짜, 시간·장소가 갈무리7 픽셀 글꼴로 보이는지 눈으로 확인한다. 스크립트의 `--virtual-time-budget=5000`은 Google Fonts에서 지금까지 충분했다. 글꼴이 늦게 와서 대체 글꼴로 찍혔으면 같은 스크립트를 다시 실행한다. 세 번 해도 안 되면 멈추고 사용자에게 알린다.

### D7: 비주얼 가이드 3절을 새 로고와 글꼴에 맞춘다

spec의 Purpose가 "비주얼 가이드를 지킨다"고 하므로, 가이드와 사이트가 어긋나지 않게 `visual/ILPAK_Visual_Guide.md` 3절의 두 줄만 고친다.

- `- 로고: …` 줄을 `- 로고: \`visual/2026_b_logo.svg\`. 윗줄 \`ILPAK Year-End Party 2026\`(고정폭 윤곽 글자)과 아랫줄 픽셀 블록 \`Re:LIVE\`. 웹에서는 \`Re:LIVE\`를 Phosphor Green \`#70FF9D\`, 윗줄을 Terminal White \`#D5FFE0\`으로 쓴다. SVG 로고는 도형으로 구성되어 폰트 설치 없이 유지된다.`로 바꾼다.
- `- 날짜/행동 유도: …` 줄을 `- 날짜/행동 유도/제목: 갈무리7(Galmuri7) 픽셀 글꼴, Regular. 픽셀이 번지지 않게 8px 배수 크기로 쓴다.`로 바꾼다.

다른 절(색, 레이아웃 비율, 템플릿 설명)은 고치지 않는다. `visual/ILPAK_template.svg` 안의 옛 워드마크도 그대로 둔다. 템플릿은 색 허용 목록의 출처이기도 해서 건드리면 허용 색이 바뀔 수 있다.

### D8: 테스트와 레이아웃 검사

`node --test tests/*.test.mjs`(CI)에 다음을 반영한다.

- `tests/assets.test.mjs`
  - `SVGS`의 `src/wordmark.svg` viewBox를 `"0 0 2082 472"`로 바꾼다. 같은 반복문의 "palette colors" 검사가 그대로 새 로고에 적용되어 `rgb(`와 허용 밖 색을 잡는다.
  - 템플릿 `#pixel_wordmark`와 비교하던 두 테스트("as many `<rect>` pixels", "coordinate for coordinate")를 지우고, 원본과 비교하는 두 테스트로 바꾼다.
    - "wordmark shapes are the source logo's shapes, in order": 두 파일에서 `transform="…"`, `d="…"`, `<rect` 태그의 `x y width height` 값을 문서 순서대로 뽑아 배열이 같은지 본다.
    - "wordmark colors are the source colors mapped to the palette": 원본에서 도형 순서대로 뽑은 `fill:rgb(r,g,b)`를 D2 표(`rgb(111,255,157)`→`#70FF9D`, `rgb(143,228,200)`→`#D5FFE0`)로 바꾼 배열이, 정리본에서 뽑은 `fill="#…"` 배열과 같은지 본다. 표에 없는 원본 색이 나오면 실패한다.
  - "wordmark root is decorative and inline-safe": 정리본에 `<?xml`, `<!DOCTYPE`, `style=`가 없고, 루트에 `aria-hidden="true"`와 `focusable="false"`가 있으며, `shape-rendering="crispEdges"`가 정확히 두 번 나온다.
  - "og-card carries the same logo and font": `tools/og-card.html`에 `src/wordmark.svg` 내용(trim)이 그대로 들어 있고, `GALMURI_CSS_URL`(`src/render.mjs`에서 import)이 문자열로 들어 있으며, `Space Mono`와 `fonts.googleapis.com`이 없다.
- `tests/site.test.mjs`
  - "fonts: Galmuri7 from the pinned CDN, no Space Mono": 세 페이지 HTML에 `<link rel="stylesheet" href="${GALMURI_CSS_URL}">`가 문자 그대로 있고, `dist/` 전체에 `Space Mono`와 `Space+Mono`가 없다.
  - "css: title rules use Galmuri7 at whole-pixel sizes": `--font-display` 값이 `"Galmuri7"`로 시작한다. `.lock-mark`, `.date`, `.time-venue`, `.banner`, `.page-title`, `.card-name` 기본 규칙과 900px `@media` 안의 `.page-subtitle` 규칙이 `font-family: var(--font-display)`를 선언한다. 그리고 아래 조건에 맞는 모든 규칙(어느 `@media` 안이든)을 검사 대상으로 삼는다.
    - 대상: 선택자를 쉼표로 나눈 각 부분의 마지막 클래스가 위 여섯 클래스 중 하나인 규칙(예: `.window-lock .lock-mark`는 대상, `.time-venue span`은 대상 아님), 또는 본문에 `var(--font-display)`가 있는 규칙(900px `@media` 안의 `.page-subtitle`). 900px 미만 `.page-subtitle` 기본 규칙은 두 조건 모두에 맞지 않아 대상이 아니다.
    - 대상 규칙이 선언한 속성만 검사하고, 선언하지 않은 속성은 통과로 본다: `font-size`는 `Npx`이고 N은 8의 배수, `line-height`는 정수 px, `font-weight`는 `400`, `letter-spacing`은 `0` 또는 정수 px.
    - 규칙 목록은 기존 `cssRules()`로 뽑는다(`@media` 안 규칙도 선택자 그대로 함께 나온다). 900px `@media` 안의 규칙을 가를 때는 기존 `splitMedia(css, "(min-width: 900px)")`를 쓴다.
- `tests/layout/harness.html`과 `tools/layout-check.sh`(로컬 전용)
  - `WIDTHS`를 `[360, 390, 900, 1024, 1280]`로 늘린다. 배경 검사와 이음매 검사는 지금처럼 1280px에서만 한다.
  - `measure()` 결과에 `dateLines`를 더한다. 날짜 요소는 이미 있는 `HOOKS.date`(`[data-check="date"]`)로 찾고, `Range.selectNodeContents()`로 그 요소의 글자를 감싼 뒤 `getClientRects()`의 사각형 중 `top` 값(소수 첫째 자리 반올림)이 서로 다른 개수를 센다. 요소가 없는 페이지(라인업, 타임테이블)는 `null`이다.
  - `fontsLoaded`는 이미 있는 필드다. 지금 `measure()`가 `[...doc.fonts]` 중 `status === "loaded"`인 글꼴의 `family` 이름을 중복 없이 모은 배열이고, `galmuri.css`가 `font-family: Galmuri7;`로 선언하므로 불러왔으면 `"Galmuri7"`이 들어 있다.
  - `pass` 조건에 하나를 더한다: 메인 페이지 결과 중 `fontsLoaded`에 `"Galmuri7"`이 있는 모든 결과에서 `dateLines === 1`. `"Galmuri7"`이 없는 결과(글꼴 차단 검사)는 이 조건을 건너뛴다. 기존의 가로 스크롤, 360px 글자 크기, 배경 조건은 그대로다.
  - `tools/layout-check.sh`는 지금 결과마다 `ok/FAIL 페이지 너비 scroll a/b 글자크기 [time/venue …]` 한 줄을 찍는다. `dateLines`가 `null`이 아니면 그 줄 끝(`time/venue` 설명 뒤)에 ` date: N line(s)`를 붙인다. 머리 주석의 글꼴 차단 예시를 `MAP fonts.googleapis.com ~NOTFOUND,MAP fonts.gstatic.com ~NOTFOUND,MAP cdn.jsdelivr.net ~NOTFOUND`로 바꾼다.
  - 완료 조건으로 두 번 실행한다: 평소대로 한 번, `CHROME_FLAGS='--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND,MAP fonts.gstatic.com ~NOTFOUND,MAP cdn.jsdelivr.net ~NOTFOUND'`로 한 번. 둘 다 `pass`여야 한다.
- 눈으로 하는 확인: 360px과 1280px에서 세 페이지를 headless Chrome으로 찍어 로고, 제목 글자, 배너가 번지지 않고 겹치지 않는지 본다.

## Impact Map

| Entry point | State touched | Relation to this change | Action | Decisions |
|---|---|---|---|---|
| 메인 페이지 `/` (`tools/build.mjs` → `renderMain`) | `src/wordmark.svg`(인라인 로고), `src/styles.css` 제목 규칙, `<head>` 글꼴 링크 | 로고와 제목 글꼴이 바뀐다 | 정리본 로고로 교체, 글꼴 변수·크기 변경, 갈무리 CSS 링크 추가 | D1, D2, D3, D4, D5 |
| 라인업 페이지 `/lineup/` (`renderLineup`) | `src/styles.css`의 `.page-title`, `.page-subtitle`, `.lock-mark`, `.card-name`, `<head>` | 제목·잠금 표시·카드 이름 글꼴이 바뀐다 | 글꼴 변수·크기 변경, 갈무리 CSS 링크 추가 | D4, D5 |
| 타임테이블 페이지 `/timetable/` (`renderTimetable`) | `src/styles.css`의 `.page-title`, `.page-subtitle`, `.lock-mark`, `<head>` | 제목·잠금 표시 글꼴이 바뀐다 | 글꼴 변수·크기 변경, 갈무리 CSS 링크 추가 | D4, D5 |
| 링크 미리보기 (`og:image` → `assets/og-image.png`, 원본 `tools/og-card.html`, `tools/render-og.sh`) | `tools/og-card.html`, `src/og-image.png` | 옛 로고와 Space Mono로 찍혀 있다 | 카드 수정 후 다시 찍어 커밋 | D6 |
| CI 테스트 (`.github/workflows/pages.yml`의 `node --test tests/*.test.mjs`) | `tests/assets.test.mjs`, `tests/site.test.mjs` | 템플릿 워드마크 비교 테스트가 새 로고에서 실패한다 | 원본 로고 비교와 글꼴 검사로 교체·추가 | D8 |
| 로컬 레이아웃 검사 (`tools/layout-check.sh` → `tests/layout/harness.html`) | `dist/` 세 페이지 | 제목 크기가 바뀌고 900–1279px 구간이 검사 밖이다 | 너비 900·1024 추가, 날짜 줄 수 검사 추가 | D5, D8 |
| 비주얼 가이드 독자 (`visual/ILPAK_Visual_Guide.md`) | 가이드 3절 | 옛 로고와 Space Mono를 적고 있다 | 두 줄 수정 | D7 |
| 색 허용 목록 (`tests/helpers.mjs`의 `allowedColors`가 읽는 `visual/ILPAK_template.svg`) | 템플릿 SVG | 로고 색을 허용 색으로 바꾸므로 영향 없음 | — | — |
| Stitch 디자인 규칙 (`design/stitch/DESIGN.md`) | 당시 글꼴 규칙 기록 | Space Mono를 적고 있지만 사이트 빌드가 읽지 않는다 | — | — |

How found: `grep -rn -E 'wordmark|font-display|FONTS_URL|Space Mono|Space\+Mono|og-image|og-card|Plex' --include=*.mjs --include=*.css --include=*.html --include=*.sh --include=*.yml src tools tests .github`로 로고·글꼴·미리보기를 읽는 곳을 모두 찾았다. `src/wordmark.svg`는 `tools/build.mjs:20`(`SVGS.wordmark`)에서 읽혀 `src/render.mjs:234`의 `<h1>`에만 들어가고, `tools/og-card.html:55`에 인라인 사본이 있다. `var(--font-display)`는 `src/styles.css`의 776, 867, 876, 899, 927, 1026, 1400행 일곱 규칙에서 쓰인다(`.lock-mark`, `.date`, `.time-venue`, `.banner`, `.page-title`, `.card-name`, `.page-subtitle`). `FONTS_URL`은 `src/render.mjs`의 `head()` 한 곳에서 쓰이고 `head()`는 `page()`를 거쳐 세 렌더 함수가 모두 쓴다. `grep -n -E 'Space Mono|로고' visual/ILPAK_Visual_Guide.md`로 가이드 21, 23행을 찾았다. 색 검사 경로는 `tests/helpers.mjs`의 `allowedColors()`를 따라가 확인했다.

## Reuse Map

| Existing code | How it is reused |
|---|---|
| `tools/build.mjs`의 `SVGS` 인라인 방식 | 정리본을 같은 경로 `src/wordmark.svg`에 두므로 빌드 코드는 바꾸지 않는다 |
| `src/render.mjs`의 `head()` preconnect + stylesheet 줄 | 갈무리 CSS 링크를 같은 모양으로 한 쌍 더한다 |
| `tests/assets.test.mjs`의 `SVGS` 반복문과 `tests/helpers.mjs`의 `allowedColors`, `disallowedHex`, `colorRuleViolations` | 새 로고의 색 검사를 따로 쓰지 않고 그대로 적용한다 |
| `tests/site.test.mjs`의 `cssRules()`, `splitMedia()`, `declaredProperties()` | 제목 규칙의 글꼴·크기·굵기·자간 검사에 쓴다 |
| `tools/render-og.sh` | 바꾸지 않고 미리보기 이미지를 다시 찍는다 |
| `tools/layout-check.sh`의 `CHROME_FLAGS` 호스트 차단 | 글꼴을 못 불러올 때의 대체 글꼴 배치를 검사한다 |

## Risks / Trade-offs

- [jsDelivr가 막히거나 느린 환경] → `font-display: swap`이라 대체 고정폭 글꼴로 먼저 보인다. 글꼴 서버를 막은 레이아웃 검사(D8)로 가로 스크롤이 없음을 확인한다.
- [Galmuri7.woff2가 316KB라 휴대폰 첫 방문이 무거워진다] → 한자·가나·한글까지 든 파일이라 크다. 서브셋은 OFL 예약 이름 문제로 버렸다(D4). jsDelivr가 1년 캐시(`max-age=31536000, immutable`)를 주므로 두 번째 페이지부터는 다시 받지 않는다. 받아들인다.
- [출연자 이름에 갈무리7에 없는 글자(악센트 문자 등)가 들어올 수 있다] → 브라우저가 그 글자만 대체 글꼴로 그린다. 한글은 이미 검증(`src/validate.mjs`)에서 막는다. 받아들인다.
- [윗줄 `ILPAK Year-End Party 2026`이 휴대폰에서 대문자 높이 약 11px로 작다] → 로고 너비를 100%로 늘렸다(D3). 로고 원본 비율이 정한 한계라 받아들인다.
- [카카오톡 등이 옛 미리보기 이미지를 캐시해 둔다] → 이미지 URL은 그대로라 이미 공유된 링크는 한동안 옛 이미지를 보일 수 있다. 필요하면 카카오 공유 디버거에서 캐시를 지운다. 받아들인다.
- [갈무리 판 고정 때문에 이후 글꼴 수정이 자동으로 들어오지 않는다] → 의도한 동작이다. 올릴 때는 `GALMURI_CSS_URL`과 `tools/og-card.html`의 버전을 함께 바꾸고, D8의 og-card 테스트가 둘이 어긋나면 실패한다.

## Review Focus

- RF1: 제목 규칙 하나라도 `font-weight: 700`이 남은 경우 → 브라우저가 가짜 굵기를 만들어 픽셀이 번지지 않도록 모든 제목 규칙이 400이어야 한다
- RF2: 제목 규칙에 8의 배수가 아닌 크기, `clamp()`·`vw` 크기, 소수 px 자간이 남은 경우(특히 지금 `clamp()`를 쓰는 데스크톱 `.date`) → 어느 화면 너비에서도 글자 픽셀이 반 픽셀로 갈라져 흐려지지 않아야 한다
- RF3: 900–1023px의 좁은 데스크톱 화면 → 갈무리7을 불러온 상태에서 날짜 `2026.12.27 SUN`이 왼쪽 열 안에 한 줄로 들어가야 한다
- RF4: 로고 정리 중에 도형이 빠지거나 `transform`·`d` 값이 바뀐 경우 → 정리본이 원본과 도형·순서·좌표가 같아야 하고 색만 D2 표대로 달라야 한다
- RF5: 나중에 `src/wordmark.svg`나 글꼴 URL만 바꾸고 미리보기 카드를 잊은 경우 → `tools/og-card.html`의 로고와 글꼴 URL이 사이트와 같아야 한다
