# Proposal

## Why

세 페이지 모두 `<head>`에 파비콘 링크가 없어서, 브라우저 탭과 북마크에 기본 아이콘이 뜬다. 사이트를 하위 경로(`/ilpak-relive/`)에 배포하므로 브라우저가 기본으로 찾는 도메인 루트의 `/favicon.ico`도 이 사이트의 파일이 아니다. 메인 CRT 바탕화면의 `CHIIKAWA.BMP` 아이콘(`src/icons/mascot.svg`)을 파비콘으로 연결해 탭에서도 행사 사이트임을 알아보게 한다.

## What Changes

- 빌드가 `src/icons/mascot.svg`를 고치지 않고 그대로 `dist/assets/favicon.svg`로 복사한다. 새 그림을 그리거나 모양·색을 바꾸지 않는다.
- 세 페이지의 `<head>`에 `<link rel="icon" type="image/svg+xml" href="<상대 경로>assets/favicon.svg">`를 넣는다. 다른 링크처럼 상대 경로를 써서 하위 경로 배포에서도 깨지지 않게 한다.
- PNG·ICO 대체 파일과 `apple-touch-icon`은 만들지 않는다. 주요 브라우저(Chrome, Edge, Firefox, Safari 26 이상)가 SVG 파비콘을 지원한다.

## Capabilities

### New Capabilities

(없음)

### Modified Capabilities

- `event-info-page`: 세 페이지가 `CHIIKAWA.BMP` 아이콘을 파비콘으로 가진다는 요구사항을 더한다.

## Impact

- 바뀌는 파일: `src/render.mjs`(`head()`에 파비콘 링크), `tools/build.mjs`(`ASSETS`에 복사 항목 하나), `tests/site.test.mjs`(파비콘 링크와 복사본 검사).
- 확인한 호출자: `head()`는 `page()`를 거쳐 `renderMain`·`renderLineup`·`renderTimetable`에서만 불리고, 이 셋은 `tools/build.mjs`의 `build()`에서만 불린다. `build()`를 부르는 곳은 CLI(`node tools/build.mjs`, 배포 워크플로 `.github/workflows/pages.yml`이 실행)와 테스트(`tests/helpers.mjs`의 `buildInto`, `tests/validate.test.mjs`)뿐이다.
- 바뀌지 않는 것: CRT 바탕화면에 인라인으로 들어가는 `CHIIKAWA.BMP` 아이콘, `src/icons/mascot.svg` 자체, 카피·페이지 구조, 링크 미리보기(`og:*`), 배포 워크플로, 색 허용 목록.
