# Proposal

## Why

브라우저 탭과 창의 제목 표시줄에 행사명이 `ILPAK RE:LIVE 2026`으로 전부 대문자로 뜬다. 메인 페이지 로고와 비주얼 가이드 3절은 이미 `Re:LIVE`로 적고 있어서, 화면의 로고와 제목 표시줄의 표기가 서로 다르다. 행사명 표기를 `ILPAK Re:LIVE 2026`으로 바꿔 로고와 맞춘다.

## What Changes

- 세 페이지의 `<title>`이 다음과 같이 바뀐다.
  - 메인: `ILPAK RE:LIVE 2026`에서 `ILPAK Re:LIVE 2026`으로
  - 라인업: `LINEUP // ILPAK RE:LIVE 2026`에서 `LINEUP // ILPAK Re:LIVE 2026`으로
  - 타임테이블: `TIMETABLE // ILPAK RE:LIVE 2026`에서 `TIMETABLE // ILPAK Re:LIVE 2026`으로
- 각 페이지의 `og:title`은 `<title>`과 같은 값을 쓰므로 함께 바뀐다. 단톡방 링크 미리보기의 제목도 새 표기로 보인다.
- 메인 페이지 `<h1>` 안의 시각적으로 숨긴 행사명도 `ILPAK Re:LIVE 2026`이 된다. spec이 `<h1>`과 `<title>`에 같은 행사명을 요구하기 때문이다.
- 화면에 보이는 로고, 다른 카피, 페이지 구조, 링크 미리보기 이미지(`src/og-image.png`)는 그대로다.

## Capabilities

### New Capabilities

(없음)

### Modified Capabilities

- `event-info-page`: "확정 행사 정보 표시" 요구사항과 "행사명의 텍스트 제공" 시나리오의 행사명을 `ILPAK Re:LIVE 2026`으로 바꾼다.

## Impact

- 바뀌는 파일: `src/render.mjs`(`EVENT_NAME` 상수), `tests/helpers.mjs`(`EVENT_NAME`, `TITLES`).
- 확인한 호출자: `EVENT_NAME`은 `renderMain`·`renderLineup`·`renderTimetable`이 읽고, 세 함수는 `page()`와 `head()`를 거쳐 `<title>`과 `og:title`을 만든다. `renderMain`은 같은 값을 `<h1>`의 숨김 텍스트에도 넣는다. 세 함수를 부르는 곳은 `tools/build.mjs`의 `build()`뿐이고, `build()`는 CLI `node tools/build.mjs`(배포 워크플로 `.github/workflows/pages.yml`이 실행)와 테스트에서만 불린다.
- 바뀌지 않는 것: 비주얼 가이드 7절의 1차 티저 카피, `tools/og-card.html`, `design/stitch/`, 보관된 change 기록. 이유는 design.md의 Fix 절에 적었다.
