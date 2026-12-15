# Design

## Context

`src/render.mjs`의 `head()`는 세 페이지가 함께 쓰는 `<head>`를 만들지만, 파비콘 링크는 넣지 않는다. 그래서 브라우저는 도메인 루트의 `/favicon.ico`를 찾는다. 사이트는 GitHub Pages 하위 경로(`/ilpak-relive/`)에 배포되므로 그 주소는 이 사이트의 파일이 아니고, 탭에는 기본 아이콘이 뜬다.

`CHIIKAWA.BMP`는 실제 BMP 파일이 아니다. 메인 CRT 바탕화면에 나오는 파일 라벨이고(`src/render.mjs`의 `<li class="file">…CHIIKAWA.BMP</li>`), 옆의 아이콘은 `src/icons/mascot.svg`(viewBox `0 0 40 36`, 색 `#C7F6D1`·`#173922`)를 빌드가 인라인으로 넣은 것이다.

## Fix

1. `tools/build.mjs`의 `ASSETS`에 `{ from: "src/icons/mascot.svg", to: "assets/favicon.svg" }`를 더한다. 빌드는 이미 `ASSETS`를 `copyFile`로 바이트 그대로 복사하므로, 파비콘은 CRT 아이콘과 같은 파일 하나에서 나온다. 새 그림을 그리거나 모양·색·viewBox를 바꾸지 않는다.
2. `head()`의 스타일시트 링크 앞, `og:*` 메타 태그 뒤에 `<link rel="icon" type="image/svg+xml" href="${esc(`${ctx.root}assets/favicon.svg`)}">`를 넣는다. `ctx.root`는 메인에서 `""`, 라인업·타임테이블에서 `"../"`라서, 스타일시트(`${ctx.root}assets/styles.css`)와 같은 방식으로 하위 경로 배포에서도 맞는 주소가 된다.

결정한 것:

- **SVG 하나만 쓴다.** PNG·ICO 대체 파일과 `apple-touch-icon`은 만들지 않는다. Chrome·Edge·Firefox는 오래전부터, Safari는 26.0(2025년 9월)부터 SVG 파비콘을 지원한다. PNG를 더하려면 래스터화 도구와 커밋되는 바이너리가 늘어나는데, 그만큼 얻는 지원 범위가 작다.
- **배경 없이 원본 그대로 쓴다.** 아이콘 몸통이 옅은 민트색(`#C7F6D1`)이라 밝은 탭 바에서는 대비가 약할 수 있다. 그래도 요청이 "CRT의 그 아이콘"이고 원본 파일을 바꾸지 않는 편이 출처를 하나로 유지하므로 배경 타일은 더하지 않는다. 밝은 탭 바에서 잘 안 보이면 후속 변경에서 다룬다.
- **파일 이름은 `assets/favicon.svg`로 한다.** 다른 정적 자산(`assets/styles.css`, `assets/og-image.png`)과 같은 폴더에 두고, 이름만 보고 용도를 알 수 있게 한다.

## Callers checked

- `head()` (빌드 도구 `node tools/build.mjs`), `page()`를 거쳐 `renderMain`·`renderLineup`·`renderTimetable`에서 호출: changes, 세 페이지의 `<head>`에 파비콘 링크 한 줄이 더해진다. 다른 태그와 순서는 그대로다.
- `ASSETS` (빌드 도구 `node tools/build.mjs`), `build()`에서 직접 사용: changes, `dist/assets/favicon.svg` 파일 하나가 늘어난다. 기존 두 항목(`styles.css`, `og-image.png`)의 복사는 그대로다.
- `SVGS.mascot` (빌드 도구 `node tools/build.mjs`), `build()`가 읽어 `renderMain`의 CRT 바탕화면에 인라인: unchanged, 같은 원본 파일을 읽기만 하고 원본은 바꾸지 않는다.
- `build()` (배포 워크플로 `.github/workflows/pages.yml`), CLI `main()`을 거쳐 호출: changes, 배포되는 `dist/`에 파비콘이 함께 올라간다. 워크플로 자체는 그대로다.
- `build()` (테스트 `tests/helpers.mjs`의 `buildInto`, `tests/validate.test.mjs`), 직접 호출: unchanged, 잘못된 입력에서 실패하는 동작과 세 페이지 생성은 그대로다. 파비콘 검사는 `tests/site.test.mjs`에 더한다.
- `tools/layout-check.sh` (레이아웃 점검 도구): unchanged, 이미 만든 `dist/`의 화면 배치만 보며 `<head>`의 아이콘 링크는 배치에 영향이 없다.
